"""Recorta as grades 2x2 do Nano Banana do tutorial (originais/*.jpg) em PNGs/WebPs com fundo transparente.

O fundo é o que tem a cor do fundo e encosta na borda de cada quadrante (por isso o branco da luva fica: a
linha verde em volta separa a luva do fundo). Rodar: python docs/arte/tutorial/recortar_tutorial.py
"""
import os
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

AQUI = os.path.dirname(os.path.abspath(__file__))
SAIDA = os.path.normpath(os.path.join(AQUI, '..', '..', '..', 'versao-b-quitanda-zen', 'tutorial'))
GRADES = {   # arquivo: (nomes na ordem da grade, lado final em px, tolerância de cor do fundo)
    'maos.jpg': (['mao-aponta', 'mao-toca', 'mao-arrasta', 'mao-joia'], 192, 26),
    'seu-ze.jpg': (['ze-acena', 'ze-explica', 'ze-comemora', 'ze-diploma'], 320, 22),
    'premios.jpg': (['medalha', 'cesto-cheio', 'moedas', 'anuncio'], 192, 30),
}

def recorta(q, tol):
    a = np.asarray(q.convert('RGB')).astype(int)
    h, w, _ = a.shape
    borda = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]])
    fundo = np.median(borda, axis=0)
    perto = np.abs(a - fundo).max(axis=2) <= tol
    rot, _ = ndimage.label(perto)
    tocam = set(np.unique(np.concatenate([rot[0], rot[-1], rot[:, 0], rot[:, -1]]))) - {0}
    bg = np.isin(rot, list(tocam))
    alfa = Image.fromarray(((~bg) * 255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
    img = q.convert('RGBA'); img.putalpha(alfa)
    caixa = img.getbbox()
    return img.crop(caixa)

for arq, (nomes, lado, tol) in GRADES.items():
    im = Image.open(os.path.join(AQUI, 'originais', arq))
    W, H = im.size
    for i, nome in enumerate(nomes):
        x, y = (i % 2) * W // 2, (i // 2) * H // 2
        r = recorta(im.crop((x, y, x + W // 2, y + H // 2)), tol)
        r.thumbnail((lado, lado), Image.LANCZOS)
        r.save(os.path.join(SAIDA, nome + '.webp'), 'WEBP', quality=88, method=6)
        print(nome, r.size)
