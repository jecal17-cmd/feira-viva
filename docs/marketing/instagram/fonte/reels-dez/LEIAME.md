# Reels de dezembro: como regravar

Os vídeos prontos ficam em `dez-2026/videos/`. Eles são montados aqui, sem ffmpeg: o `codificar.js` abre uma
composição HTML no Chromium (Playwright), tira um quadro por vez e codifica com WebCodecs (H.264 + AAC) e `mp4-muxer`.

Preparo, na raiz do repositório: `npm i --no-save --no-package-lock playwright mp4-muxer` e `npx playwright install chromium`.

| Reel | Gravar | Montar |
|---|---|---|
| Os 12 mercados (16/12) | – (arte de `docs/arte/referencias` e itens do jogo) | `node codificar.js mercados.html ../../pt-BR/reels/reel-mercados.mp4`; inglês: `"mercados.html?l=en"` para `../../en-US/reels/`; capa: print 1080×1920 de `mercados.html?capa=1` (e `?l=en&capa=1`) |
| R2 Do limão ao açaí (30/12) | `node grava_qz.js r2` (quadros em `raw/`) | `node codificar.js r2.html ../../dez-2026/videos/r2-limao-ao-acai.mp4` |
| Trailer 30 s (25/12) | capturas do jogo em `trailer/` (de `docs/loja-play/quitanda-zen/gerar-imagens.js`) | `node codificar.js trailer.html ../../dez-2026/videos/2-trailer-cheirinho-30s.mp4` |
| R4 A primeira historinha (31/12) | `LB=<pasta do LerBrincando> RAW=<pasta> node grava_lb.js r4` | `node codificar.js "r4.html?raw=<RAW>&lb=<LB>" ../../dez-2026/videos/r4-primeira-historinha.mp4` |

- Uma composição define `window.DUR`, `window.pose(t)` (deixa a página no tempo `t`) e `window.SONS` (trilhas e falas, com início e duração). Ela deve definir `DUR` e `pose` só depois de `SONS`.
- `raw/` não vai para o git. O R4 grava cerca de 1.200 quadros, uns 150 MB, então aponte `RAW` para um disco com espaço.
- `monta_lb.py` é a montagem antiga com ffmpeg e ficou só como referência.
- Gravação de 16/12/2026: Quitanda v1.2.2 e Ler Brincando v1.5.3. Se os jogos mudarem, confira os trechos (`TRECHOS` no r4.html e as marcas no r2.html) antes de montar.
- Narração do reel dos mercados: `python narracao.py pt ../../audio/narr-mercados-pt.mp3` (voz Thalita) e `python narracao.py en ../../audio/narr-mercados-en.mp3` (voz Jenny). Antes, rode `pip install edge-tts`. O nome do mercado vai escrito para a voz dizer "Ver-o-Pêso", com e fechado: com acento em pt e soletrado em en. Se mudar o texto, acerte as legendas em `mercados.html` com os tempos do `.json`.
