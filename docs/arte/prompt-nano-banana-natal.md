# Prompts do Nano Banana · Evento Natal na Feira 2026 (Quitanda e Rota)

Plano do evento em `docs/eventos/natal-2026-plano.md`. **Arte gerada e aplicada em 05/12/2026** (os fogos foram recortados à parte, pelo branco, porque o rembg cortava metade). Envie as imagens geradas como arquivo (documento), não como foto, para o app não comprimir. Guardar os originais em `docs/arte/referencias/grade-natal.jpg` e `docs/arte/obstaculos/presente-original.jpg`.

- **Itens:** `python docs/arte/itens/fatiar_grade.py docs/arte/referencias/grade-natal.jpg 4 4 natal` (de dentro de `docs/arte/itens/`; falta criar o lote `natal` no `grades.json` com os códigos da tabela abaixo).
- **Presente embrulhado:** recortar como o engradado (`recortar_obstaculos.py`, acrescentando `presente`).

## A · Itens 3D (grade 4 × 4, 2048 × 2048)

```
A sprite sheet of 16 separate game item icons arranged in a strict grid of 4 columns by 4 rows, read left to right, top to bottom. Every cell is the same size, with generous empty space between cells, and contains exactly one object, centered. Square image, 1:1, 2048 x 2048 pixels. Within the first food family the objects grow richer and more festive from the first to the last.

1. Row 1, column 1: three Brazil nuts, two still in their dark brown wrinkled shells and one shelled, pale and glossy.
2. Row 1, column 2: a small round golden bread roll with a crunchy crust.
3. Row 1, column 3: a plate with three rabanadas: thick slices of fried golden bread coated in cinnamon sugar.
4. Row 1, column 4: a tall dome-shaped panettone with a dark golden top, cut open on one side showing soft yellow crumb with red and green candied fruit and raisins, in its brown paper case.
5. Row 2, column 1: a woven wicker Christmas hamper with a big red satin bow, overflowing with a panettone, a bottle, grapes, nuts and wrapped candies.
6. Row 2, column 2: a clay bowl of golden Brazilian farofa with raisins, nuts and bits of bacon, with a wooden spoon.
7. Row 2, column 3: a small decorated Christmas tree in a terracotta pot, with red and gold baubles, warm string lights and a gold star on top.
8. Row 2, column 4: a strand of colorful Christmas string lights forming a loose loop, bulbs glowing red, green, yellow and blue.
9. Row 3, column 1: a red Santa hat with white fluffy trim and pompom, slightly tilted.
10. Row 3, column 2: a round green Christmas wreath with pine branches, red berries, small pinecones and a red bow.
11. Row 3, column 3: a small gift box wrapped in red paper with a gold ribbon and bow, closed.
12. Row 3, column 4: the same gift box with the lid lifted, golden sparkles bursting out.
13. Row 4, column 1: a small rustic nativity scene: a wooden stable roof with straw, a manger with soft light, simple clay figures, a star above.
14. Row 4, column 2: a burst of colorful New Year fireworks forming a round shape, gold, pink and blue sparks.
15. Row 4, column 3: a bright golden five-pointed Christmas star with a soft glow.
16. Row 4, column 4: a silver bell with a red bow and a small holly leaf.

Style for every object: glossy stylized 3D render like a casual mobile game icon, smooth rounded shapes, vivid saturated colors with soft gradients, soft studio lighting with gentle highlights, each object compact and fully inside its cell, no shadows on the ground. Plain pure white background everywhere. Absolutely no text, no letters, no numbers, no labels, no watermark, no borders, no grid lines.
```

| Posição | Código | Item | Uso |
|---|---|---|---|
| linha 1 | `nt-1` a `nt-4` | Castanha-do-pará, Pão, Rabanada, Panetone | linha Ceia de Natal; Rabanada e Panetone também são prêmios |
| linha 2 | `nt-5`, `ev-farofa`, `ev-arvore`, `ev-pisca` | Cesta de Natal, Farofa natalina, Árvore, Pisca-pisca | nível 5 da linha; prêmios; decoração da banca |
| linha 3 | `ev-gorro`, `ev-guirlanda`, `ev-presente`, `ev-presente-aberto` | Gorro, Guirlanda, Presente fechado e aberto | Seu Zé, tela inicial, Calendário de Natal |
| linha 4 | `ev-presepio`, `ev-fogos`, `ev-estrela`, `ev-sino` | Presépio, Fogos, Estrela, Sino | prêmios de 06/01 e 31/12, selo "Natal 2026", som do calendário |

## B · Cenário "Feira de Natal" (ilustração pintada, como os mercados)

```
A cozy Brazilian open-air street market at early evening during Christmas, seen from a slightly elevated front view. Rows of wooden stalls with striped red, white and green awnings, piled with fruit, nuts, panettones and Christmas hampers. Warm string lights zigzag above the stalls, a tall decorated Christmas tree with a gold star stands in the center, paper star lanterns hang from the awnings, tropical palm trees in the background under a deep blue sky with the first stars. Summer evening, warm air, no snow. Painted illustration style matching a cozy mobile game: soft brush texture, rich warm colors, gentle outlines. No people, no text, no letters, no watermark. Vertical image, 9:16.
```

Usado como fundo das 4 fases do evento na Rota (hoje elas mostram o fundo do último mercado) e, se ficar bom, no pop-up do evento.

## C · Presente embrulhado (tira de 5 quadros, 2320 × 464, pixel art como o caixote)

```
A horizontal pixel art animation strip of 5 frames, side by side, equal size, on a plain pure white background, 2320 x 464 pixels. Subject: a square gift box wrapped in red paper with a gold ribbon cross and a big gold bow on top, seen straight from the front. Frame 1: intact gift. Frame 2: the ribbon loosened and the lid slightly lifted, a glow peeking out. Frame 3: the lid flying up, paper tearing, golden sparkles bursting from inside. Frame 4: only torn red paper pieces and a loose ribbon falling. Frame 5: just small golden sparkles and confetti fading away. Style: clean detailed pixel art, warm festive colors, dark outlines, flat shading, same scale in every frame. No text, no grid lines, no shadows on the ground.
```

Quadro 1 = presente no tabuleiro; 2 a 5 = abertura (substitui o caixote nas fases do Natal; mesma regra: guarda um item).
