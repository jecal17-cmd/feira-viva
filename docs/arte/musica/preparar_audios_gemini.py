"""Prepara os áudios gerados no Gemini (dezembro de 2026) para a Quitanda.

Os MP3 originais (enviados no chat, nomes dados pelo Gemini) não ficam no repositório: são pesados. Este script
documenta de onde saiu cada som e como foi cortado. Rodar com a pasta dos originais:
    python docs/arte/musica/preparar_audios_gemini.py /caminho/dos/mp3
Saída: versao-b-quitanda-zen/sons/*.ogg (efeitos) e versao-b-quitanda-zen/musica/*.ogg (trilhas em laço).
"""
import glob, os, subprocess, sys
import numpy as np, soundfile as sf, librosa

ORIG = sys.argv[1] if len(sys.argv) > 1 else '.'
JOGO = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'versao-b-quitanda-zen'))
SR = 48000

def arq(nome):
    a = glob.glob(os.path.join(ORIG, f'*{nome}.mp3'))
    if not a: raise SystemExit(f'Falta o arquivo {nome}.mp3')
    return a[0]

def lufs(caminho):
    s = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', caminho, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(s.split('Integrated loudness:')[1].split('I:')[1].split('LUFS')[0])

def opus(y, destino, kbps, alvo_lufs=None):
    sf.write('/tmp/_a.wav', y, SR)
    ganho = f'volume={alvo_lufs - lufs("/tmp/_a.wav"):.2f}dB,alimiter=limit=0.95' if alvo_lufs is not None else 'anull'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/_a.wav', '-af', ganho, '-ac', '1', '-c:a', 'libopus', '-b:a', f'{kbps}k', destino], check=True)

# Efeitos: (nome no jogo, arquivo do Gemini, início s, duração s, fade final s, volume relativo)
EFEITOS = [
    ('fusao',     'the_tiny_release',       4.00, 0.26, .04, 1.0),   # 3a-1 pop que sobe
    ('fusao2',    None,                     0,    0,    0,   1.0),   # 3a-2 pop + nota de marimba (montado abaixo)
    ('tripla',    'small_magic',           24.00, 1.30, .60, .9),    # 3a-3 arpejo subindo
    ('cesto',     'garden_harvest',         2.60, 0.34, .06, .7),    # 3b-3 palha curta
    ('brilho',    'a_quiet_reward',         0.25, 2.00, .80, .7),    # 3a-6 cintilar
    ('balao',     'paper_prompt',           1.80, 0.79, .10, .8),    # 3b-1 papel abrindo
    ('toque',     'tap_and_confirm',       27.00, 0.23, .04, .7),    # 3b-2 clique
    ('passo',     'tap_and_confirm',       30.80, 1.82, .40, .8),    # 3b-4 sino de duas notas
    ('bonk',      'soft_contact',          15.00, 0.45, .08, .8),    # 3b-6 toque fora da área
    ('muitobem',  'sunday_morning_win',     0.30, 3.06, .30, .9),    # 3c-1 vinheta
    ('nivel',     'victory_at_the_stall',   1.00, 3.60, .90, .85),   # 3c-2 abertura com fade
    ('diploma',   'market_stall_sunshine',  0.60, 4.50, 1.0, .85),   # 3c-3 abertura com fade
]

def corta(nome, ini, dur, fo):
    y, _ = librosa.load(arq(nome), sr=SR, mono=True, offset=max(0, ini - .005), duration=dur + .01)
    fi = int(.004 * SR); f = max(1, min(int(fo * SR), len(y) // 2))
    y[:fi] *= np.linspace(0, 1, fi); y[-f:] *= np.linspace(1, 0, f) ** 2
    return y

def normaliza(y, pico):
    return y / (np.abs(y).max() + 1e-9) * pico

for k, nome, ini, dur, fo, vol in EFEITOS:
    if k == 'fusao2':
        p = normaliza(corta('the_tiny_release', 4.0, .26, .04), .8); n = normaliza(corta('bubble_and_rise', 44.1, .74, .2), .9)
        y = np.zeros(int(.12 * SR) + len(n)); y[:len(p)] += p; y[int(.12 * SR):] += n
    else:
        y = corta(nome, ini, dur, fo)
    opus(normaliza(y, .6 * vol), os.path.join(JOGO, 'sons', k + '.ogg'), 64)   # pico perto do som de moedas (-4 dBFS)
    print('efeito', k)

# Trilhas: número do mercado (ou 'tutorial') -> arquivo do Gemini. Palpite pelo nome e pelo andamento (confirmar de ouvido).
TRILHAS = {
    'tutorial': 'bel_m_market_morning',
    '01': 'market_morning_walk', '02': 'the_fruit_vendor_s_song', '03': 'midday_in_salvador', '04': 'morning_at_the_market_stall',
    '05': 'under_the_market_canopy', '06': 'fruit_stand_waltz', '07': 'morning_at_the_market_square', '08': 'sombra_da_feira',
    '09': 'morning_at_the_fruit_stand', '10': 'manh_no_mercado', '11': 'salt_breeze_market', '12': 'noon_at_the_fruit_stall',
}
XF = 1.5   # segundos de emenda cruzada no fim do laço

def laco(nome, alvo=64.0):
    y, _ = librosa.load(arq(nome), sr=SR, mono=True)
    _, beats = librosa.beat.beat_track(y=librosa.resample(y, orig_sr=SR, target_sr=22050), sr=22050, hop_length=512)
    bt = librosa.frames_to_time(beats, sr=22050, hop_length=512)
    ok = [i for i, t in enumerate(bt) if t >= 8.0]                       # pula a introdução (o Gemini começa em fade)
    i0 = ok[0]; per = float(np.median(np.diff(bt)))
    n = max(48, int(round(alvo / per / 48)) * 48)                         # múltiplo de 48 batidas: fecha compasso de 3 e de 4
    while i0 + n >= len(bt) or bt[min(i0 + n, len(bt) - 1)] + XF > len(y) / SR - 6: n -= 48
    a, b = int(bt[i0] * SR), int(bt[i0 + n] * SR); xf = int(XF * SR)
    seg = y[a:b].copy(); cauda = y[b:b + xf]
    r = np.linspace(0, 1, xf)
    seg[:xf] = seg[:xf] * np.sqrt(r) + cauda * np.sqrt(1 - r)             # o fim do laço emenda no começo sem pulo
    return seg, (b - a) / SR

for k, nome in TRILHAS.items():
    seg, d = laco(nome)
    opus(normaliza(seg, .85), os.path.join(JOGO, 'musica', k + '.ogg'), 48, alvo_lufs=-24)   # mesmo volume das trilhas antigas
    print('trilha', k, nome, f'{d:.1f}s')
