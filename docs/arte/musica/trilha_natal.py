"""Trilha de Natal dos dois jogos (evento Natal na Feira).

"Noite Feliz" (Franz Gruber, 1818, domínio público) em caixinha de música (sino), violão dedilhado em 6/8, um pad suave
e um ganzá bem leve, no mesmo clima "zen" das trilhas dos mercados. Loop de 24 compassos, sem emenda.

Uso:  python trilha_natal.py PASTA_SAIDA
Gera PASTA_SAIDA/natal.wav. Para o jogo: ffmpeg -i natal.wav -c:a libopus -b:a 56k natal.ogg
(copiar para versao-b-quitanda-zen/musica/ e versao-a-rota-das-feiras/musica/). Precisa de numpy.
"""
import os, sys, wave
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from trilhas_mercados import SR, sino, pluck, pad, chocalho, triangulo

# melodia em colcheias (6 por compasso); G4 = 67
G, A, E, D2, B, C2, F2, E2, F, D, C = 67, 69, 64, 74, 71, 72, 77, 76, 65, 62, 60
MEL = [(G, 3), (A, 1), (G, 2), (E, 6), (G, 3), (A, 1), (G, 2), (E, 6),
       (D2, 4), (D2, 2), (B, 6), (C2, 4), (C2, 2), (G, 6),
       (A, 4), (A, 2), (C2, 3), (B, 1), (A, 2), (G, 3), (A, 1), (G, 2), (E, 6),
       (A, 4), (A, 2), (C2, 3), (B, 1), (A, 2), (G, 3), (A, 1), (G, 2), (E, 6),
       (D2, 4), (D2, 2), (F2, 3), (D2, 1), (B, 2), (C2, 6), (E2, 6),
       (C2, 3), (G, 1), (E, 2), (G, 3), (F, 1), (D, 2), (C, 12)]
CC, GG, FF = [48, 52, 55], [43, 47, 50], [41, 45, 48]
HARM = [CC, CC, CC, CC, GG, GG, CC, CC, FF, FF, CC, CC, FF, FF, CC, CC, GG, GG, CC, CC, CC, GG, CC, CC]
COLCHEIA = 60 / 150          # colcheia a 150 → semínima pontuada a 50 (calmo)

def render():
    nb = len(HARM); L = int(round(nb * 6 * COLCHEIA * SR)); mix = np.zeros(L + SR * 4)
    def add(sig, t, g=1.0):
        i = int(round(t * SR)); j = min(i + len(sig), len(mix))
        if i < len(mix): mix[i:j] += sig[:j - i] * g
    assert sum(d for _, d in MEL) == nb * 6
    t = 0
    for m, d in MEL:                                   # caixinha de música, com uma oitava acima bem baixinha
        add(sino(m + 12, max(d * COLCHEIA, 1.2)), t, 1.15); add(sino(m + 24, 1.0), t, .18); t += d * COLCHEIA
    for b, ac in enumerate(HARM):
        t0 = b * 6 * COLCHEIA
        for k, n in enumerate([ac[0], ac[1] + 12, ac[2] + 12, ac[0] + 24, ac[2] + 12, ac[1] + 12]):
            add(pluck(n, 1.8, .85, .8), t0 + k * COLCHEIA, .45 if k else .6)
        add(pad([n + 12 for n in ac], 6 * COLCHEIA), t0, .8)
        for k in range(6): add(chocalho(v=.35 if k % 3 else .55), t0 + k * COLCHEIA)
        if b % 4 == 0: add(triangulo(True, .7), t0)
    loop = mix[:L].copy(); cauda = mix[L:]; loop[:len(cauda)] += cauda[:L]
    n = len(loop); ir_t = np.arange(int(1.6 * SR)) / SR
    ir = np.random.default_rng(7).standard_normal(len(ir_t)) * np.exp(-ir_t / .45); ir[0] = 0
    wet = np.fft.irfft(np.fft.rfft(loop) * np.fft.rfft(ir, n), n)
    out = loop + wet / np.abs(wet).max() * np.abs(loop).max() * .28
    out *= 10 ** (-24 / 20) / np.sqrt((out ** 2).mean())
    pk = np.abs(out).max()
    if pk > .85: out *= .85 / pk
    return out

if __name__ == '__main__':
    saida = sys.argv[1]; os.makedirs(saida, exist_ok=True); x = render()
    w = wave.open(os.path.join(saida, 'natal.wav'), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((x * 32767).astype(np.int16).tobytes()); w.close()
    print('natal', f'{len(x) / SR:.1f} s')
