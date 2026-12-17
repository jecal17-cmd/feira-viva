# Prompts do Nano Banana · Rota das Feiras: Campo Grande (6º mercado)

Arte gerada em 17/12/2026 no Gemini (Nano Banana), pelo Chrome, **sempre em fundo magenta liso (#FF00FF)**. O fundo colorido é detectado sozinho pelos scripts, que recortam pela cor: o contorno sai limpo, sem o halo branco do recorte antigo. Verde (#00FF00) também serve, para peças que tenham rosa ou roxo.

Originais: `docs/arte/referencias/grade-rota-campo-grande.png` (itens, 1024 × 1024), `docs/arte/obstaculos/comitiva-original.png` (trilha, 2240 × 448) e `boiada-original.png` (chefe, 1024 × 1024).

- **Itens** (de dentro de `docs/arte/itens/`): `python fatiar_grade.py ../referencias/grade-rota-campo-grande.png 4 4 rota-campo-grande`.
- **Trilha e boiada:** `python docs/arte/obstaculos/recortar_obstaculos.py comitiva boiada`. Quadros 1 e 2 = trilha com pegadas (animação), 3 = reserva, 4 = poeira (casa presa), 5 = reserva. A boiada vira `comitiva.webp` (360 px de largura); o script tira o tom rosado da poeira nas bordas.
- Para tirar a imagem do Gemini em tamanho cheio sem baixar arquivo: desenhar a imagem num `<canvas>` 1:1 por cima da página e capturar a região pelo zoom do Claude in Chrome (em metades, se não couber na tela).
- **Itens de Fortaleza refeitos** na mesma leva: no chat da grade original, pedir "redraw the very first sprite sheet of this chat ... same 16 objects, same order and positions, same style, but the background must be one flat solid pure magenta color (#FF00FF)" e fatiar de novo com o lote `rota-fortaleza`.

## A · Itens de Campo Grande (grade 4 × 4)

```
A sprite sheet of 16 separate game item icons arranged in a strict grid of 4 columns by 4 rows, read left to right, top to bottom. Every cell is the same size, with generous empty space between cells, and contains exactly one object, centered. Same glossy stylized 3D style as the previous sprite sheets. Square image, 1:1. The background must be one flat solid pure magenta color (#FF00FF), no shadows, no gradients, no text.

Row 1: a few fresh chicken eggs; a bundle of fresh wheat sobá noodles; thin yellow omelette cut into strips; a pot of clear sobá broth with green onion.
Row 2: a big bowl of sobá from Campo Grande (noodles, broth, omelette strips, pork, green onion); a small sack of white tapioca starch (polvilho); a wheel of semi-cured cheese; a ball of chipa dough in a bowl.
Row 3: a golden horseshoe-shaped chipa; a straw basket full of chipas; a sprig of fresh yerba mate leaves; a pack of ground green yerba mate.
Row 4: a thermal jug of ice water with ice cubes; a guampa horn cup with yerba mate and a metal bombilla; a tereré set (guampa, bombilla and jug together); a peão's wide straw hat.
```

## B · Trilha e poeira da comitiva (tira de 5 quadros, pixel art)

```
Generate a new image: a horizontal strip of 5 square game tiles, in cute pixel art (same style as the earlier wind/sand tiles), evenly spaced, each tile opaque with a thin darker border. Theme: a reddish-brown dirt cattle trail of the Brazilian Pantanal. Tile 1: dirt trail with a column of cattle hoofprints going down. Tile 2: the same with the hoofprints slightly shifted (animation frame). Tile 3: dirt trail with hoofprints and small green grass tufts. Tile 4: the dirt tile covered by a thick swirling cloud of beige dust. Tile 5: the dust settling, thinner. The background around and between the tiles must be one flat solid pure magenta color (#FF00FF), no shadows, no gradients, no text.
```

## C · Chefe: a boiada (ilustração pintada)

```
Generate a new image, square: a single game illustration in a warm hand-painted style (like a painted storybook, not pixel art): a Pantanal cattle drive seen from the front, walking toward the viewer. A Brazilian peão pantaneiro on a horse in front, with a wide straw hat, holding a berrante (horn), followed closely by three white Nelore cattle with humps and a little dust at their feet. Everything grouped compactly in the center as one figure, filling most of the image. The background must be one flat solid pure magenta color (#FF00FF), no shadows on the background, no ground, no gradients, no text.
```
