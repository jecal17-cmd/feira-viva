"""Recorta as tiras de 5 quadros do mofo e da caixa (fundo branco) em WebP transparentes.

Uso: python docs/arte/obstaculos/recortar_obstaculos.py [nomes...]   (sem nomes: mofo, caixa, engradado, sol e saveiro;
     os de Recife, quando chegarem: ciranda e galo)
Entrada: docs/arte/obstaculos/{mofo,caixa,engradado,sol}-original.jpg (Fortaleza: vento e jangada;
         Campo Grande: comitiva-original.png e boiada-original.png, em fundo magenta -> comitiva-1..5 e comitiva.webp;
         São Paulo: sacola-original.png e multidao-original.png -> sacola-1..5 e multidao.webp) (2320x464, 5 quadros de 464 px)
Saída:   versao-a-rota-das-feiras/obstaculos/{nome}-1..5.webp (192 px)
         e o saveiro do chefe de Salvador (saveiro-original.jpg -> saveiro.webp, 360 px de largura)

O fundo é o branco ligado à borda (preenchimento a partir das bordas). Nessa região,
o branco vira transparência suave (espuma, poeira e nuvens claras ficam translúcidas);
o que está dentro dos contornos continua opaco. Miolos brancos grandes (o vão da
caixa quebrada) também viram fundo.
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage
sys.path.insert(0, str(Path(__file__).parents[1] / 'itens'))
from recortar_itens import cor_fundo                 # fundo magenta/verde (chroma): Campo Grande em diante

AQUI = Path(__file__).parent
SAIDA = AQUI.parents[2] / 'versao-a-rota-das-feiras' / 'obstaculos'
LADO, TAM = 464, 192

def recortar(quadro, miolos=True, limiar=175):
    a = np.asarray(quadro.convert('RGB')).astype(float)
    claro = a.min(2) > limiar                    # candidatos a fundo (o sol e a vela são claros: limiar maior)
    rot, _ = ndimage.label(claro)
    borda = set(np.unique(np.concatenate([rot[0], rot[-1], rot[:, 0], rot[:, -1]]))) - {0}
    fundo = np.isin(rot, list(borda))
    # miolos brancos fechados (o vão da caixa quebrada) também são fundo
    if miolos:                                   # o sol e o toldo têm brancos internos que devem ficar
        branco = a.min(2) > 232
        rb, n = ndimage.label(branco)
        tam = ndimage.sum(branco, rb, range(1, n + 1))
        grandes = [k + 1 for k, t in enumerate(tam) if t > 300]
        fundo |= ndimage.binary_dilation(np.isin(rb, grandes), iterations=2) & claro
    # branco -> transparência (como "cor para alfa" do GIMP)
    alfa = np.clip((255 - a).max(2) / 255 * 1.6, 0, 1)
    alfa[alfa < .06] = 0
    alfa = np.where(fundo, alfa, 1.0)
    cor = np.where(fundo[..., None] & (alfa[..., None] > 0),
                   255 - (255 - a) / np.maximum(alfa[..., None], 1e-3), a)
    rgba = np.dstack([np.clip(cor, 0, 255), alfa * 255]).astype(np.uint8)
    return Image.fromarray(rgba, 'RGBA')

SAIDA.mkdir(parents=True, exist_ok=True)
nomes = sys.argv[1:] or ['mofo', 'caixa', 'engradado', 'sol', 'saveiro']
for nome in nomes:
    orig = AQUI / f'{nome}-original.jpg'
    if not orig.exists(): orig = AQUI / f'{nome}-original.png'     # artes novas (fundo magenta) vêm em PNG
    tira = Image.open(orig)
    if nome == 'ciranda':                        # ladrilhos opacos com espaçamento irregular: acha cada um pelas colunas não brancas
        a = np.asarray(tira.convert('RGB')).astype(int); escuro = a.min(2) < 225
        col = escuro.sum(0) > 40; lin = np.where(escuro.sum(1) > 40)[0]; xs, on = [], False
        for x, v in enumerate(list(col) + [False]):
            if v and not on: x0, on = x, True
            elif not v and on: xs.append((x0, x)); on = False
        xs = [q for q in xs if q[1] - q[0] > 200][:5]; m = 8           # m: tira a borda marrom do ladrilho
        for k, (x0, x1) in enumerate(xs):
            q = tira.crop((x0 + m, lin.min() + m, x1 - m, lin.max() - m)).resize((TAM, TAM), Image.LANCZOS)
            q.save(SAIDA / f'ciranda-{k + 1}.webp', quality=88, method=6); print(f'ciranda-{k + 1}.webp')
            if k < 2:                                # versão espelhada para as rodas que giram ao contrário
                q.transpose(Image.FLIP_LEFT_RIGHT).save(SAIDA / f'ciranda-{k + 1}i.webp', quality=88, method=6); print(f'ciranda-{k + 1}i.webp')
        continue
    if nome == 'vento':                          # Fortaleza: ladrilhos de areia opacos; acha cada um pela cor de areia
        a = np.asarray(tira.convert('RGB')).astype(int); areia = a[..., 0] - a[..., 2] > 40
        col = areia.sum(0) > 150; lin = np.where(areia.sum(1) > 150)[0]; xs, on = [], False
        for x, v in enumerate(list(col) + [False]):
            if v and not on: x0, on = x, True
            elif not v and on: xs.append((x0, x)); on = False
        xs = [q for q in xs if q[1] - q[0] > 200][:5]; m = 8
        for k, (x0, x1) in enumerate(xs):
            q = tira.crop((x0 + m, lin.min() + m, x1 - m, lin.max() - m)).resize((TAM, TAM), Image.LANCZOS)
            q.save(SAIDA / f'vento-{k + 1}.webp', quality=88, method=6); print(f'vento-{k + 1}.webp')
            if k < 2:                                # versão espelhada para o vento que sopra para a esquerda
                q.transpose(Image.FLIP_LEFT_RIGHT).save(SAIDA / f'vento-{k + 1}i.webp', quality=88, method=6); print(f'vento-{k + 1}i.webp')
        continue
    if nome == 'comitiva':                       # Campo Grande: ladrilhos de trilha opacos sobre fundo magenta (chroma)
        a = np.asarray(tira.convert('RGB')).astype(float); k = cor_fundo(tira.convert('RGB'))
        peca = np.sqrt(((a - k) ** 2).sum(2)) > 120
        col = peca.sum(0) > peca.shape[0] * .35; xs, on = [], False
        for x, v in enumerate(list(col) + [False]):
            if v and not on: x0, on = x, True
            elif not v and on: xs.append((x0, x)); on = False
        xs = [q for q in xs if q[1] - q[0] > tira.width / 12][:5]; m = 10
        for k_, (x0, x1) in enumerate(xs):
            lin = np.where(peca[:, x0:x1].sum(1) > (x1 - x0) * .6)[0]
            q = tira.convert('RGB').crop((x0 + m, lin.min() + m, x1 - m, lin.max() - m)).resize((TAM, TAM), Image.LANCZOS)
            q.save(SAIDA / f'comitiva-{k_ + 1}.webp', quality=88, method=6); print(f'comitiva-{k_ + 1}.webp')
        continue
    if nome == 'sacola':                         # São Paulo: 5 quadros da sacola em fundo magenta (mesma escala em todos)
        import recortar_itens as ri
        img = tira.convert('RGB'); a = np.asarray(img).astype(np.float32); k = ri.cor_fundo(img)
        alfa = ndimage.grey_erosion(ri.mascara_chroma(img, k), size=3); alfa[alfa < .04] = 0
        a3 = np.maximum(alfa, 1e-3)[..., None]
        cor = ri.tirar_respingo(np.where(a3 > .98, a, np.clip((a - k * (1 - a3)) / a3, 0, 255)), alfa, k)
        rgba = Image.fromarray(np.dstack([cor, alfa * 255]).astype(np.uint8), 'RGBA'); w = tira.width // 5
        for k_ in range(5):
            q = rgba.crop((k_ * w, 0, (k_ + 1) * w, tira.height))
            q.resize((TAM, TAM), Image.LANCZOS).save(SAIDA / f'sacola-{k_ + 1}.webp', quality=88, method=6); print(f'sacola-{k_ + 1}.webp')
        continue
    if nome == 'multidao':                       # chefe de São Paulo: multidão com sacolas, fundo magenta
        from recortar_itens import recortar as recortar_chroma
        q = recortar_chroma(AQUI / 'multidao-original.png'); q = q.crop(q.getbbox())
        q.resize((360, round(360 * q.height / q.width)), Image.LANCZOS).save(SAIDA / 'multidao.webp', quality=88, method=6)
        print('multidao.webp'); continue
    if nome == 'boiada':                         # chefe de Campo Grande: figura sobre fundo magenta, recorte por cor
        from recortar_itens import recortar as recortar_chroma
        q = recortar_chroma(AQUI / 'boiada-original.png'); q = q.crop(q.getbbox())
        a = np.asarray(q).astype(float); r, g, b, al = a[..., 0], a[..., 1], a[..., 2], a[..., 3]
        rosa = np.clip(b - g, 0, None) * (r > g)          # poeira tingida de magenta: B acima de G (bege tem B < G)
        a[..., 2] = np.minimum(b, g * .85); a[..., 0] = r - rosa * .6; a[..., 3] = al * np.clip(1 - rosa / 30, 0, 1)
        q = Image.fromarray(np.clip(a, 0, 255).astype(np.uint8), 'RGBA')
        q.resize((360, round(360 * q.height / q.width)), Image.LANCZOS).save(SAIDA / 'comitiva.webp', quality=88, method=6)
        print('comitiva.webp'); continue
    if nome in ('saveiro', 'galo', 'jangada'):              # uma figura só (saveiro de Salvador, Galo de Recife): recorta e corta as sobras
        q = recortar(tira, miolos=False, limiar=238); q = q.crop(q.getbbox())
        q.resize((360, round(360 * q.height / q.width)), Image.LANCZOS).save(SAIDA / f'{nome}.webp', quality=88, method=6)
        print(f'{nome}.webp'); continue
    for k in range(5):
        q = recortar(tira.crop((k * LADO, 0, (k + 1) * LADO, LADO)), miolos=nome not in ('sol', 'ciranda'), limiar=236 if nome in ('sol', 'ciranda') else 175)
        q.resize((TAM, TAM), Image.LANCZOS).save(SAIDA / f'{nome}-{k + 1}.webp', quality=88, method=6)
        print(f'{nome}-{k + 1}.webp')
