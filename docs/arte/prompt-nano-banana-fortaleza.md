# Prompts do Nano Banana · Rota das Feiras: Fortaleza (5º mercado)

Arte gerada em 17/12/2026 no Gemini (Nano Banana), pelo Chrome, e já recortada para o jogo. Originais: `docs/arte/referencias/grade-rota-fortaleza.png` (itens, 1024 × 1024), `docs/arte/obstaculos/vento-original.jpg` e `jangada-original.jpg`.

- **Itens** (de dentro de `docs/arte/itens/`): `python fatiar_grade.py ../referencias/grade-rota-fortaleza.png 4 4 rota-fortaleza`.
- **Vento e jangadas:** `python docs/arte/obstaculos/recortar_obstaculos.py vento jangada`. O vento gera os quadros 1 a 5 e as versões espelhadas `vento-1i` e `vento-2i` (faixas que sopram para a esquerda). O quadro 3 não é usado; o 4 (biruta) fica de reserva.
- Para tirar a imagem do Gemini em tamanho cheio sem baixar arquivo: desenhar a imagem num `<canvas>` em escala 1:1 por cima da página e capturar a região (foi assim nesta leva).

## A · Itens de Fortaleza (grade 4 × 4)

```
A sprite sheet of 16 separate game item icons arranged in a strict grid of 4 columns by 4 rows, read left to right, top to bottom. Every cell is the same size, with generous empty space between cells, and contains exactly one object, centered. Square image, 1:1, 2048 x 2048 pixels. Within each food family the objects grow richer and more special from the first to the last.

1. Row 1, column 1: a single ripe cashew apple, glossy red-orange fruit with the grey kidney-shaped cashew nut hanging below it.
2. Row 1, column 2: a small burlap sack spilling raw grey cashew nuts in their shells.
3. Row 1, column 3: a small clay bowl heaped with golden roasted cashew nuts.
4. Row 1, column 4: a clear glass bottle of cajuína, a transparent golden-amber cashew drink, with a cork and a small glass beside it.
5. Row 2, column 1: a small glass jar of whole cashew apples in thick dark amber syrup (doce de caju em calda), with a cloth-covered lid tied with string.
6. Row 2, column 2: a live blue-grey mangrove crab (caranguejo-uçá) with big claws, compact.
7. Row 2, column 3: a cooked bright orange-red crab on a little wooden board with a small wooden mallet beside it.
8. Row 2, column 4: a crab shell filled and gratinated with golden crab meat stuffing and a little parsley (casquinha de caranguejo).
9. Row 3, column 1: a clay bowl of steaming orange crab broth (caldo de caranguejo) with a small crab claw on top.
10. Row 3, column 2: a big round tray of a crab feast: several cooked red crabs with lime halves, a small bowl of sauce and a wooden mallet.
11. Row 3, column 3: a fresh green ear of corn with the husk partly open showing bright yellow kernels.
12. Row 3, column 4: a small cloth sack of coarse yellow corn flakes (flocão) spilling a little.
13. Row 4, column 1: a tall dome of steamed yellow corn couscous (cuscuz nordestino) on a plate, with a pat of melting butter on top.
14. Row 4, column 2: two pamonhas: corn husk parcels tied with strips of husk, one open showing the creamy yellow corn filling.
15. Row 4, column 3: a bowl of creamy white canjica (mungunzá): white corn kernels in sweet milk, sprinkled with cinnamon.
16. Row 4, column 4: a small jangada: a traditional wooden fishing raft with a tall white triangular sail.

Style for every object: glossy stylized 3D render like a casual mobile game icon, smooth rounded shapes, vivid saturated colors with soft gradients, soft studio lighting with gentle highlights, each object compact and fully inside its cell, no shadows on the ground. Plain pure white background everywhere. Absolutely no text, no letters, no numbers, no labels, no watermark, no borders, no grid lines.
```

| Posição | Código | Item |
|---|---|---|
| linha 1 | `cj-1` a `cj-4` | Caju, Castanha de caju, Castanha torrada, Cajuína |
| linha 2 | `cj-5`, `cg-1` a `cg-3` | Doce de caju, Caranguejo-uçá, Caranguejo cozido, Casquinha de caranguejo |
| linha 3 | `cg-4`, `cg-5`, `mi-1`, `mi-2` | Caldo de caranguejo, Caranguejada, Espiga de milho, Flocão |
| linha 4 | `mi-3` a `mi-5`, `jangada` | Cuscuz, Pamonha, Mungunzá, jangada pequena (ícone extra) |

## B · Casa do vento Aracati (tira de 5 quadros, pixel art como a ciranda)

```
A horizontal pixel art animation strip of 5 frames, side by side, equal size, separated by white space, on a plain pure white background, wide image 5:1, 2320 x 464 pixels. Each frame is a square floor tile seen from above, with a thin darker sandy border, same style as a cozy beach-market game. Frames 1 to 3: a pale warm sand-colored tile crossed by three long curvy white-and-light-teal wind streaks flowing from left to right, with a small arrow tip on the right end of the middle streak and a few tiny grains of sand flying along; the streaks shift a little to the right from frame to frame so they loop. Frame 4: the same sand tile with a small red-and-white striped windsock on a pole, fully blown to the right. Frame 5: a burst of fast horizontal motion lines and swirling sand grains blowing to the right, as if a strong gust just passed. Style: clean pixel art, soft outlines, flat shading, warm sand, white, teal and coral colors, consistent scale. No text, no grid lines.
```

## C · Jangadas do chefe (ilustração pintada, como o saveiro e o Galo)

```
Three traditional jangadas from Ceará, Brazil (wooden fishing rafts with tall white triangular sails, some sails with a colorful painted stripe in red, yellow or blue), sailing together to the right in a regatta, seen from the side, the sails full of strong wind, small foamy waves under the rafts and a few curvy wind streaks in the air. Joyful sunny morning light. Painted illustration style matching a cozy mobile game: soft brush texture, rich warm colors, gentle outlines. The group is isolated in the center on a plain pure white background with generous empty space around it, wide image 2:1. No people, no text, no letters, no logos, no watermark.
```
