"""Recorta arte gerada sobre fundo chapado verde (#00FF00) ou rosa (#FF00FF), o "chroma key".

Usado quando o recorte do fundo branco deixou sombra, halo ou manchas (dez/2026): o Gemini refaz a mesma
imagem sobre um fundo de cor que não existe no objeto, e aqui a cor do fundo vira transparência.

Uso:  python recortar_chroma.py CODIGO=IMAGEM.png [CODIGO=IMAGEM.png ...]
      python recortar_chroma.py rota/CODIGO=IMAGEM.png        (item da Rota das Feiras: docs/arte/itens/rota/ e versao-a-rota-das-feiras/itens/)
      python recortar_chroma.py tutorial/NOME=IMAGEM.png      (prêmios do tutorial, 192 px, sem normalizar)
      python recortar_chroma.py decoracao/NOME=IMAGEM.png     (decoração da banca: matriz 512 + WebP 128 do jogo)
  A cor do fundo é lida nas bordas da imagem (mediana), então serve para verde ou rosa.
Gera docs/arte/itens/CODIGO.png (matriz 512 px) e versao-b-quitanda-zen/itens/CODIGO.webp (como recortar_itens.py).
"""
import os, sys
import numpy as np
from PIL import Image
from scipy import ndimage

AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, AQUI)
import recortar_itens as R

RAIZ = os.path.normpath(os.path.join(AQUI, '..', '..', '..'))
TUTORIAL = os.path.join(RAIZ, 'versao-b-quitanda-zen', 'tutorial')
PERTO, LONGE = 70, 150   # distância de cor ao fundo: até PERTO é fundo, a partir de LONGE é objeto (entre: borda suave)

def tem_chroma(img):
    """True se a borda da imagem é verde (#00FF00) ou rosa (#FF00FF) chapado."""
    a = np.asarray(img.convert('RGB')).astype(np.float32)
    r, g, b = np.median(np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]]), axis=0)
    return (g > 180 and r < 110 and b < 110) or (r > 180 and b > 180 and g < 110)

def recortar(caminho, cortar=True):
    """caminho: arquivo ou imagem PIL. cortar=False mantém o tamanho do quadro (ladrilhos dos obstáculos)."""
    im = np.asarray((caminho if isinstance(caminho, Image.Image) else Image.open(caminho)).convert('RGB')).astype(np.float32)
    borda = np.concatenate([im[0], im[-1], im[:, 0], im[:, -1]])
    fundo = np.median(borda, axis=0)
    verde = fundo[1] > fundo[0] and fundo[1] > fundo[2]
    # distância à cor do fundo, olhando o "excesso" da cor-chave (robusto a sombra e brilho no fundo)
    r, g, b = im[..., 0], im[..., 1], im[..., 2]
    excesso = (g - np.maximum(r, b)) if verde else (np.minimum(r, b) - g)
    dist = np.sqrt(((im - fundo) ** 2).sum(-1))
    alfa = np.clip((LONGE - np.minimum(excesso, LONGE)) / (LONGE - PERTO), 0, 1) * np.clip(dist / PERTO, 0, 1)
    # fundo = o que tem a cor-chave e encosta na borda, mais vãos internos grandes da mesma cor
    fundo_m = alfa < 0.5
    rot, n = ndimage.label(fundo_m)
    tocam = np.unique(np.concatenate([rot[0], rot[-1], rot[:, 0], rot[:, -1]]))
    externo = np.isin(rot, tocam[tocam > 0])
    if n:
        tam = ndimage.sum(np.ones_like(alfa), rot, range(1, n + 1))
        externo |= np.isin(rot, [i + 1 for i, t in enumerate(tam) if t >= 0.0015 * alfa.size])
    alfa = np.where(externo, np.minimum(alfa, 0.0), alfa)
    alfa = np.where(ndimage.binary_dilation(externo, iterations=1) & ~externo, alfa * 0.6, alfa)  # 1 px de borda mais macia
    # fica com a peça principal e partes grandes; some com respingos
    rot, n = ndimage.label(alfa > 0.5)
    if n == 0: raise SystemExit(f'nada encontrado em {caminho}')
    tam = ndimage.sum(np.ones_like(alfa), rot, range(1, n + 1))
    manter = np.isin(rot, [i + 1 for i, t in enumerate(tam) if t >= tam.max() * 0.02])
    alfa = np.where(ndimage.binary_dilation(manter, iterations=3), alfa, 0)
    # tira a cor do fundo que respingou na borda (despill)
    cor = im.copy()
    if verde:
        cor[..., 1] = np.minimum(g, np.maximum(r, b) + 8)
    else:
        lim = g + 8
        cor[..., 0] = np.where(np.minimum(r, b) > lim, np.minimum(r, np.maximum(lim, r - (np.minimum(r, b) - lim))), r)
        cor[..., 2] = np.where(np.minimum(r, b) > lim, np.minimum(b, np.maximum(lim, b - (np.minimum(r, b) - lim))), b)
    out = Image.fromarray(np.dstack([np.clip(cor, 0, 255), alfa * 255]).astype(np.uint8), 'RGBA')
    if not cortar: return out
    out = out.crop(out.getchannel('A').point(lambda v: 255 if v > 10 else 0).getbbox())
    return out

def quadrado(out, margem=1.08):
    lado = round(max(out.size) * margem)
    q = Image.new('RGBA', (lado, lado), (0, 0, 0, 0))
    q.paste(out, ((lado - out.width) // 2, (lado - out.height) // 2))
    return q

if __name__ == '__main__':
    for arg in sys.argv[1:]:
        cod, caminho = arg.split('=', 1)
        out = recortar(caminho)
        if cod.startswith('tutorial/'):
            nome = cod.split('/', 1)[1]
            out.save(os.path.join(AQUI, '..', 'tutorial', 'originais', nome + '-chroma.png'), optimize=True)
            out.thumbnail((192, 192), Image.LANCZOS)
            out.save(os.path.join(TUTORIAL, nome + '.webp'), 'WEBP', quality=88, method=6)
        elif cod.startswith('decoracao/'):
            nome = cod.split('/', 1)[1]
            m = quadrado(out, 1.06).resize((512, 512), Image.LANCZOS)
            m.save(os.path.join(AQUI, '..', 'decoracao', nome + '.png'), optimize=True)
            m.resize((128, 128), Image.LANCZOS).save(os.path.join(RAIZ, 'versao-b-quitanda-zen', 'decoracao', nome + '.webp'), 'WEBP', quality=88, method=6)
        elif cod.startswith('rota/'):
            nome = cod.split('/', 1)[1]; os.makedirs(os.path.join(AQUI, 'rota'), exist_ok=True)
            m = quadrado(out).resize((512, 512), Image.LANCZOS); m.save(os.path.join(AQUI, 'rota', nome + '.png'), optimize=True)
            R.normalizar(m, nome).resize((256, 256), Image.LANCZOS).save(os.path.join(RAIZ, 'versao-a-rota-das-feiras', 'itens', nome + '.webp'), quality=88, method=6)
        else:
            quadrado(out).resize((512, 512), Image.LANCZOS).save(os.path.join(AQUI, cod + '.png'), optimize=True)
            R.para_jogo(cod)
        print(cod, 'ok')
