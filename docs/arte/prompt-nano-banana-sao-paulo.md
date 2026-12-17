# Prompts do Nano Banana · Rota das Feiras: São Paulo (7º mercado)

Arte gerada em 17/12/2026 no Gemini (Nano Banana), pelo Chrome, em **fundo magenta liso (#FF00FF)**, no mesmo chat das grades anteriores (o pedido "same style as the ... sprite sheet of this chat" mantém o estilo). O recorte por cor funcionou bem mesmo com itens rosados (mortadela, pitaia, lichia).

Originais: `docs/arte/referencias/grade-rota-sao-paulo.png` (itens, 1024 × 1024), `docs/arte/obstaculos/sacola-original.png` (2240 × 448) e `multidao-original.png` (1408 × 704).

- **Itens** (de dentro de `docs/arte/itens/`): `python fatiar_grade.py ../referencias/grade-rota-sao-paulo.png 4 4 rota-sao-paulo`.
- **Sacola e multidão:** `python docs/arte/obstaculos/recortar_obstaculos.py sacola multidao`. A sacola sai em 5 quadros na mesma escala (o 1 é a casa; 2 a 5 são a animação de sumir).

## A · Itens de São Paulo (grade 4 × 4)

```
Generate a new image: a sprite sheet of 16 separate game item icons arranged in a strict grid of 4 columns by 4 rows, read left to right, top to bottom, in exactly the same glossy stylized 3D style as the cashew/crab/corn sprite sheet of this chat. Every cell is the same size, with generous empty space between cells, one object per cell, centered. Square image 1:1. The background must be one flat solid pure magenta color (#FF00FF), no shadows, no gradients, no text. Row 1: a crusty Brazilian French roll (pão francês); a whole mortadella sausage with a slice cut showing pink meat with white fat dots and green pistachios; a neat stack of very thin folded mortadella slices; a mortadella sandwich in a French roll. Row 2: a giant mortadella sandwich with a towering pile of folded mortadella slices much taller than the bread; a small sack of white wheat flour; a ball of thin pastel dough rolled flat on a little board; a small bowl of shredded salt cod (bacalhau). Row 3: a golden crispy fried rectangular pastel with bubbles, cut open showing salt cod filling; a hot pastel on paper next to a tall glass of greenish sugarcane juice with ice; a small bunch of red lychees, one peeled showing white flesh; an orange persimmon (caqui) with its green leafy top. Row 4: a pink dragon fruit (pitaia), one half cut showing white flesh with black seeds; a small plate of sliced exotic fruit samples with toothpicks; a wicker basket overflowing with colorful exotic fruits; a brown paper shopping bag with handles, full of groceries.
```

## B · Sacola esquecida (5 quadros, pixel art)

```
Generate a new image: a horizontal strip of 5 animation frames of the same game obstacle, in cute pixel art (same style as the earlier pixel art tiles), evenly spaced, each frame the same size, one object per frame, no tiles or boxes behind them. The object is a forgotten brown paper shopping bag with handles, full and closed at the top. Frame 1: the bag standing still. Frame 2: the bag wobbling, tilted a little. Frame 3: the bag crumpling down, folding in on itself. Frame 4: the bag flattened with a small puff of white dust. Frame 5: only a few white sparkles and a small dust puff, the bag gone. The background must be one flat solid pure magenta color (#FF00FF), no shadows, no gradients, no text.
```

## C · Chefe: a multidão de domingo (ilustração pintada)

```
Generate a new image, wide 2:1: a single game illustration in the same warm hand-painted style as the Pantanal cattle drive image of this chat (painted storybook, not pixel art): a cheerful Sunday crowd of five or six Brazilian shoppers of different ages and skin tones walking side by side to the right, seen from the side, tightly grouped as one figure, carrying many brown paper shopping bags, a fruit basket and a mortadella sandwich. Everything grouped compactly as one figure filling most of the image. The background must be one flat solid pure magenta color (#FF00FF), no ground, no shadows on the background, no gradients, no text.
```
