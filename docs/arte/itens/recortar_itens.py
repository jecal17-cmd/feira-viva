"""Recorta a arte dos itens do tabuleiro: tira o fundo (branco ou, desde 17/12/2026, verde ou magenta liso), apaga textos soltos e deixa a peça quadrada.

Uso:  python recortar_itens.py CODIGO=IMAGEM.png [CODIGO=IMAGEM.png ...]
      python recortar_itens.py --todos      (refaz os WebP do jogo a partir das matrizes, sem recortar de novo)
  CODIGO  código do item na lista de arte (fr-1 = Frutas nível 1)
Gera docs/arte/itens/CODIGO.png (matriz: recorte de 512 px, fundo transparente, sem girar) e
versao-b-quitanda-zen/itens/CODIGO.webp (256 px, usado no jogo, já normalizado).

Normalização (para todos os itens parecerem do mesmo tamanho na casa do tabuleiro):
  - item bem comprido e deitado (peixe, milho, pimenta...) é girado para a diagonal, o maior espaço do quadrado,
    subindo pela ponta esquerda (ou pela direita, se estiver em GIRO); o que está em pé não gira;
  - a escala é escolhida para a parte visível ocupar AREA_ALVO do quadrado, sem passar de LADO_MAX.
Precisa de Pillow, numpy, scipy e rembg (pip install "rembg[cpu]" scipy).
"""
import os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.normpath(os.path.join(AQUI, '..', '..', '..'))
JOGO = os.path.join(RAIZ, 'versao-b-quitanda-zen', 'itens')

_sessao = None
def mascara_fundo_branco(img, tol=26, branco=247, buraco=0.004):
    """Alternativa sem rembg, para fundo branco liso: o fundo é o branco ligado à borda da imagem,
    mais os vãos internos grandes de branco puro (alça de cesto, entre bananas). Borda suavizada em 1 px."""
    im = np.asarray(img).astype(np.int16)
    claro = (255 - im.min(axis=2)) < tol
    rot, _ = ndimage.label(claro)
    borda = np.unique(np.concatenate([rot[0], rot[-1], rot[:, 0], rot[:, -1]]))
    fundo = np.isin(rot, borda[borda > 0])
    puro = im.min(axis=2) >= branco
    rp, n = ndimage.label(puro & ~fundo)
    if n:
        tam = ndimage.sum(np.ones(puro.shape), rp, range(1, n + 1))
        fundo |= np.isin(rp, [i + 1 for i, t in enumerate(tam) if t >= buraco * puro.size])
    alfa = ndimage.gaussian_filter((~fundo).astype(np.float32), 0.8)
    return np.clip((alfa - 0.15) / 0.7, 0, 1)

def cor_fundo(img):
    """Cor do fundo: mediana das bordas da imagem."""
    im = np.asarray(img).astype(np.float32)
    b = np.concatenate([im[:4].reshape(-1, 3), im[-4:].reshape(-1, 3), im[:, :4].reshape(-1, 3), im[:, -4:].reshape(-1, 3)])
    return np.median(b, axis=0)

def eh_chroma(k):
    """Fundo colorido liso (verde ou magenta), pedido ao gerador para o recorte ficar limpo."""
    return k.max() - k.min() > 90

def mascara_chroma(img, k, t0=40, t1=120):
    """Fundo verde ou magenta: o alfa sobe com a distância de cor até o fundo. Vãos internos da cor do fundo também saem."""
    im = np.asarray(img).astype(np.float32)
    d = np.sqrt(((im - k) ** 2).sum(2))
    return np.clip((d - t0) / (t1 - t0), 0, 1)

def tirar_respingo(cor, alfa, k):
    """Tira a cor do fundo que vazou para as bordas (verde ou magenta) perto do contorno."""
    perto = ndimage.binary_dilation(alfa < 0.98, iterations=3)
    r, g, b = cor[..., 0], cor[..., 1], cor[..., 2]
    if k[1] > k[0] and k[1] > k[2]:                 # verde: G acima de R e B
        s = np.clip(g - np.maximum(r, b), 0, None); g -= s * np.where(perto | (s > 60), 0.9, 0)
    else:                                           # magenta: R e B acima de G
        s = np.clip(np.minimum(r, b) - g, 0, None); f = np.where(perto, 1.0, np.where(s > 45, 0.85, 0)); r -= s * f; b -= s * f   # reflexo magenta no meio também
    return np.clip(cor, 0, 255)

def mascara(img):
    """Alfa da peça pelo removedor de fundo rembg (modelo isnet-general-use, baixado na 1ª vez).
    Sem o rembg instalado, usa mascara_fundo_branco."""
    global _sessao
    try:
        from rembg import new_session, remove
    except ImportError:
        return mascara_fundo_branco(img)
    if _sessao is None: _sessao = new_session('isnet-general-use')
    return np.asarray(remove(img, session=_sessao, only_mask=True), dtype=np.float32) / 255

def recortar(caminho):
    img = Image.open(caminho).convert('RGB')
    im = np.asarray(img).astype(np.float32)
    k = cor_fundo(img); chroma = eh_chroma(k)
    alfa = mascara_chroma(img, k) if chroma else mascara(img)
    if chroma: alfa = ndimage.grey_erosion(alfa, size=3)          # tira a franja de 1 px que mistura contorno e fundo
    # fica com a peça principal e partes grandes (ex.: duas frutas); some com textos e respingos
    rot, n = ndimage.label(alfa > 0.5)
    if n == 0: raise SystemExit(f'nada encontrado em {caminho}')
    tam = ndimage.sum(np.ones_like(alfa), rot, range(1, n + 1))
    manter = np.isin(rot, [i + 1 for i, t in enumerate(tam) if t >= tam.max() * 0.08])
    alfa = np.where(ndimage.binary_dilation(manter, iterations=4), alfa, 0)
    alfa = np.where(alfa < 0.04, 0, alfa)
    # tira o halo do fundo (branco ou a cor do chroma) das bordas semitransparentes
    bg = cor_fundo(img) if chroma else np.array([255, 255, 255], np.float32)
    a3 = np.maximum(alfa, 1e-3)[..., None]
    cor = np.where(a3 > 0.98, im, np.clip((im - bg * (1 - a3)) / a3, 0, 255))
    if chroma: cor = tirar_respingo(cor, alfa, bg)
    out = Image.fromarray(np.dstack([cor, alfa * 255]).astype(np.uint8), 'RGBA')
    out = out.crop(out.getchannel('A').point(lambda v: 255 if v > 10 else 0).getbbox())
    lado = round(max(out.size) * 1.08)
    q = Image.new('RGBA', (lado, lado), (0, 0, 0, 0))
    q.paste(out, ((lado - out.width) // 2, (lado - out.height) // 2))
    return q

AREA_ALVO, LADO_MAX = 0.36, 0.94
# Itens deitados sobem pela ponta esquerda; aqui ficam os que têm a "cabeça" à direita (sobem pela direita).
GIRO = {'pe-5': -45}

def normalizar(im, cod='', lado=512):
    a = np.asarray(im.getchannel('A')).astype(np.float64) / 255
    ys, xs = np.nonzero(a > 0.5)
    pts = np.vstack([xs - xs.mean(), ys - ys.mean()])
    ev, vec = np.linalg.eigh(np.cov(pts))
    along = (ev[1] / max(ev[0], 1e-9)) ** .5
    v = vec[:, 1]; ang = (np.degrees(np.arctan2(v[1], v[0])) + 90) % 180 - 90   # eixo maior, entre -90 e 90 (y para baixo)
    gira = along >= 2.5 and abs(ang) <= 70      # só os bem compridos; o que está em pé (garrafa, boneco) fica em pé
    if gira:
        if abs(abs(ang) - 45) <= 25: alvo = 45 if ang > 0 else -45     # já está quase na diagonal: só acerta
        else: alvo = GIRO.get(cod, 45)                                  # deitado: sobe pela ponta esquerda (45) ou direita (-45)
        im = im.rotate(-(alvo - ang), resample=Image.BICUBIC, expand=True)
    im = im.crop(im.getchannel('A').point(lambda v: 255 if v > 10 else 0).getbbox())
    area = (np.asarray(im.getchannel('A')).astype(np.float64) / 255).sum()
    esc = min((AREA_ALVO * lado * lado / area) ** .5, LADO_MAX * lado / max(im.size))
    im = im.resize((max(1, round(im.width * esc)), max(1, round(im.height * esc))), Image.LANCZOS)
    q = Image.new('RGBA', (lado, lado), (0, 0, 0, 0))
    q.paste(im, ((lado - im.width) // 2, (lado - im.height) // 2), im)
    return q

def para_jogo(cod):
    q = normalizar(Image.open(os.path.join(AQUI, cod + '.png')).convert('RGBA'), cod)
    os.makedirs(JOGO, exist_ok=True)
    q.resize((256, 256), Image.LANCZOS).save(os.path.join(JOGO, cod + '.webp'), quality=88, method=6)

if __name__ == '__main__':
    if sys.argv[1:] == ['--todos']:
        import glob
        for f in sorted(glob.glob(os.path.join(AQUI, '[a-z][a-z]-[0-9].png'))):
            para_jogo(os.path.basename(f)[:-4]); print(os.path.basename(f)[:-4], 'ok')
        sys.exit()

    for arg in sys.argv[1:]:
        cod, caminho = arg.split('=', 1)
        q = recortar(caminho)
        q.resize((512, 512), Image.LANCZOS).save(os.path.join(AQUI, cod + '.png'), optimize=True)
        para_jogo(cod)
        print(cod, 'ok')
