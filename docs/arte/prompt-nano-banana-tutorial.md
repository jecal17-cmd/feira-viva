# Prompts para o Nano Banana · tutorial animado (dezembro de 2026)

Imagens novas do tutorial animado da Quitanda (mockups no canvas "Quitanda Zen · Tutorial animado"). São só três pedidos; o resto do tutorial (balões, brilhos, confete, setas) é feito em código.

- Peça **2048 × 2048** e **envie como arquivo** (documento/anexo), não como foto, para o app não comprimir.
- Itens 3D e ilustração pintada vão em pedidos separados: na mesma imagem o modelo mistura os estilos.
- Depois de gerar, mande as imagens aqui: o recorte do fundo e o tamanho final ficam por minha conta.

---

## A · Mão que ensina (3D brilhante, grade 2 × 2)

```
A sprite sheet of 4 separate game UI icons arranged in a strict grid of 2 columns by 2 rows, read left to right, top to bottom. Every cell is the same size, with generous empty space between cells, and contains exactly one cartoon hand, centered. Square image, 1:1, 2048 x 2048 pixels. All four are the same friendly cartoon hand in a white glove-like style with a light warm skin tone at the wrist, seen from the same angle, so they can be swapped as animation frames.

1. Row 1, column 1: the hand pointing up and slightly to the left with the index finger extended, other fingers curled, relaxed.
2. Row 1, column 2: the same pointing hand pressing down, the fingertip slightly squashed, with three short curved motion lines around the fingertip.
3. Row 2, column 1: the same hand pinching as if holding something small between thumb and index finger, ready to drag.
4. Row 2, column 2: the same hand giving a thumbs-up.

Style for every hand: glossy stylized 3D render like a casual mobile game icon, smooth rounded chunky shapes, a thick soft dark-green outline, soft studio lighting with gentle highlights, each hand compact and fully inside its cell, no shadows on the ground. Plain pure white background everywhere. Absolutely no text, no letters, no numbers, no labels, no watermark, no borders, no grid lines.
```

| Posição | Destino | Uso |
|---|---|---|
| linha 1, col. 1 | `tutorial/mao-aponta` | Mão que mostra onde tocar |
| linha 1, col. 2 | `tutorial/mao-toca` | Quadro do toque (alterna com a anterior) |
| linha 2, col. 1 | `tutorial/mao-arrasta` | Mão que arrasta o item nas lições de fusão |
| linha 2, col. 2 | `tutorial/mao-joia` | Comemoração |

## B · Seu Zé em quatro poses (ilustração pintada, grade 2 × 2)

Anexe junto o retrato atual dele (`docs/arte/personagens/ze.png`) e diga: "use this man as the reference for the face, hat and clothes".

```
A sprite sheet of 4 separate character illustrations arranged in a strict grid of 2 columns by 2 rows, read left to right, top to bottom. Every cell is the same size, with generous empty space between cells. All four show the same man from the attached reference: a Brazilian market vendor around 60, straw hat, plaid shirt, apron, big warm smile, shown from the waist up, fully inside the cell. Square image, 1:1, 2048 x 2048 pixels.

1. Row 1, column 1: waving hello with one raised open hand, welcoming.
2. Row 1, column 2: leaning forward and pointing down and to the side with his index finger, explaining something.
3. Row 2, column 1: celebrating with both arms up and a joyful open-mouth laugh.
4. Row 2, column 2: proudly holding up a blank rolled paper diploma tied with a red ribbon, giving a thumbs-up with the other hand.

Style for every illustration: painted 2D illustration in a warm retro travel-poster style, golden light, slightly grainy brush texture, soft shading, warm reds, ochres and teal greens; friendly, dignified, natural face, no caricature or stereotype. Plain off-white background everywhere (the same flat color in all cells). Absolutely no text, no names, no letters, no labels, no watermark, no borders, no grid lines; the diploma paper is completely blank.
```

| Posição | Destino | Uso |
|---|---|---|
| linha 1, col. 1 | `tutorial/ze-acena` | Boas-vindas |
| linha 1, col. 2 | `tutorial/ze-explica` | Balões das lições no tabuleiro |
| linha 2, col. 1 | `tutorial/ze-comemora` | "Muito bem!" |
| linha 2, col. 2 | `tutorial/ze-diploma` | Diploma no fim |

## C · Prêmios do tutorial (3D brilhante, grade 2 × 2)

```
A sprite sheet of 4 separate game item icons arranged in a strict grid of 2 columns by 2 rows, read left to right, top to bottom. Every cell is the same size, with generous empty space between cells, and contains exactly one object, centered. Square image, 1:1, 2048 x 2048 pixels.

1. Row 1, column 1: a round golden medal with a small green leaf emblem in the center, hanging from a short red and green striped ribbon.
2. Row 1, column 2: a woven straw market basket overflowing with colorful fresh fruit, with a few bright sparkles above it.
3. Row 2, column 1: a small pile of shiny gold coins with a soft glow.
4. Row 2, column 2: a bright green rounded play button shaped like a small TV screen, with a burst of tiny golden sparkles.

Style for every object: glossy stylized 3D render like a casual mobile game icon, smooth rounded shapes, vivid saturated colors with soft gradients, soft studio lighting with gentle highlights, each object compact and fully inside its cell, no shadows on the ground. Plain pure white background everywhere. Absolutely no text, no letters, no numbers, no labels, no watermark, no borders, no grid lines.
```

| Posição | Destino | Uso |
|---|---|---|
| linha 1, col. 1 | `tutorial/medalha` | Diploma de feirante |
| linha 1, col. 2 | `tutorial/cesto-cheio` | Lição do cesto e do anúncio |
| linha 2, col. 1 | `tutorial/moedas` | Prêmio do fim |
| linha 2, col. 2 | `tutorial/anuncio` | Lição do anúncio com prêmio |
