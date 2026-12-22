"""Gera no ElevenLabs (efeitos sonoros a partir de texto) um som próprio para cada um dos 16 chefes da Rota das Feiras.

O som toca quando a fase do chefe começa e sempre que a regra do chefe age (o saveiro chega, o Galo passa, o vento sopra...).
Cada chefe tem um som diferente, de 2 a 4 segundos, com a cara da festa ou do fenômeno de cada cidade.

Uso (da raiz do repositório):
    set ELEVENLABS_API_KEY=...           (Windows; no Git Bash: export ELEVENLABS_API_KEY=...)
    python docs/arte/musica/sons_chefes_elevenlabs.py               (gera só os que ainda não existem)
    python docs/arte/musica/sons_chefes_elevenlabs.py galo saveiro  (refaz esses)

A chave fica só na variável de ambiente: nunca a escreva em arquivo do repositório.
Saída: versao-a-rota-das-feiras/sons/chefe-<chefe>.mp3. Depois de ouvir e aprovar, inclua o nome do chefe em
SOM_CHEFE no versao-a-rota-das-feiras/index.html (sem isso o jogo não carrega o arquivo).
Custo aproximado: 16 sons × 3 s; veja a tabela de créditos do ElevenLabs antes de rodar.
"""
import json, os, sys, urllib.request, urllib.error
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[3]
SAIDA = RAIZ / 'versao-a-rota-das-feiras' / 'sons'
URL = 'https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128'

# chefe: (segundos, descrição em inglês; sem vozes cantando letra, para não competir com a trilha)
CHEFES = {
    'tide':      (3.0, 'Ocean tide rising at a river market: a big wave rolling in and washing over wooden planks, seagulls, bright and playful game sound'),
    'rios':      (3.0, 'Two great Amazon rivers meeting: deep rushing water from both sides merging into one swirl, a boat horn far away, playful game sound'),
    'saveiro':   (3.0, 'A wooden sailing boat arriving at a dock: sail flapping in the wind, creaking wood, rope thrown on the pier, a short cheerful whistle'),
    'galo':      (3.0, 'Carnival in Recife: a loud proud rooster crow followed by a short burst of a brass frevo band fanfare and festive drums'),
    'aracati':   (3.0, 'A warm strong evening sea wind gust sweeping through a market, fabric flapping and a straw hat tumbling, whooshing, playful game sound'),
    'cheia':     (3.0, 'Pantanal flood water rising: a gentle rushing wave, frogs croaking, a jabiru stork wings flapping, playful game sound'),
    'pico':      (3.0, 'Rush hour in a busy city market: a crowd bustling, rustling paper shopping bags, a bicycle bell and a cash register ding, playful'),
    'trem':      (3.0, 'An old steam locomotive passing: chugging, a bright steam whistle toot-toot and a hiss of steam, cheerful game sound'),
    'forro':     (3.0, 'A lively forró accordion riff with a triangle and a zabumba drum, short and joyful, instrumental only'),
    'minuano':   (3.0, 'A cold southern winter wind howling and whooshing past, a door creaking and a gourd rattling, playful game sound'),
    'arrastao':  (3.0, 'Fishermen hauling a big net full of fish onto a beach: splashing water, wet net dragging on sand, fish flapping, cheerful game sound'),
    'geada':     (3.0, 'Black frost forming: crisp crackling ice spreading, a cold wind breath and tiny sparkling chimes, magical game sound'),
    'acre':      (3.0, 'A tropical river swelling: a strong muddy current rushing, wooden canoe knocking, heavy rain starting, playful game sound'),
    'saojoao':   (3.0, 'June festival in the Brazilian Northeast: bonfire crackling, firecrackers popping, a short accordion and triangle flourish, festive'),
    'cavalhada': (3.0, 'A medieval horse parade: horses galloping on dirt, a short bright brass fanfare and small bells jingling, festive game sound'),
    'fenadoce':  (3.5, 'A grand sweets festival finale: a magical sparkling chime, a crowd cheering and a short triumphant brass fanfare, celebration game sound'),
}

def gerar(nome, seg, texto, chave):
    corpo = json.dumps({'text': texto, 'duration_seconds': seg, 'prompt_influence': 0.5, 'model_id': 'eleven_text_to_sound_v2'}).encode()
    req = urllib.request.Request(URL, data=corpo, method='POST', headers={'xi-api-key': chave, 'Content-Type': 'application/json', 'Accept': 'audio/mpeg'})
    with urllib.request.urlopen(req, timeout=120) as r:
        dados = r.read()
    (SAIDA / f'chefe-{nome}.mp3').write_bytes(dados)
    return len(dados)

if __name__ == '__main__':
    chave = os.environ.get('ELEVENLABS_API_KEY')
    if not chave:
        sys.exit('Defina a variável de ambiente ELEVENLABS_API_KEY (chave da sua conta ElevenLabs) e rode de novo.')
    pedidos = sys.argv[1:]
    desconhecidos = [n for n in pedidos if n not in CHEFES]
    if desconhecidos:
        sys.exit(f'Chefe desconhecido: {", ".join(desconhecidos)}. Opções: {", ".join(CHEFES)}')
    SAIDA.mkdir(parents=True, exist_ok=True)
    for nome, (seg, texto) in CHEFES.items():
        if pedidos and nome not in pedidos: continue
        if not pedidos and (SAIDA / f'chefe-{nome}.mp3').exists():
            print(f'{nome}: já existe (passe o nome para refazer)'); continue
        try:
            print(f'{nome}: {gerar(nome, seg, texto, chave) // 1024} KB')
        except urllib.error.HTTPError as e:
            sys.exit(f'{nome}: erro {e.code} do ElevenLabs: {e.read()[:300].decode("utf8", "replace")}')
    print('Ouça os arquivos e inclua os aprovados em SOM_CHEFE no index.html.')
