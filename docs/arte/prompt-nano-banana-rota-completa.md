# Prompts do Nano Banana · Rota das Feiras completa (mercados 5 a 16)

Arte dos 12 mercados que entraram em dezembro de 2026: 36 linhas de itens (180 itens), os 12 Selos, os obstáculos novos e as ilustrações dos 12 chefes. Enquanto a arte não chega, o jogo mostra o emoji de cada item, obstáculo, Selo e chefe; nada quebra se faltar uma imagem.

**Fundo de chroma key.** Todas as imagens são pedidas sobre fundo chapado **verde #00FF00** ou **rosa #FF00FF**, escolhido para não aparecer nos objetos (grade com ervas e folhas usa rosa; grade com mortadela, pitaia ou pêssego usa verde). O recorte é pela cor, sem rembg, e tira o respingo da cor nas bordas. Se o Gemini devolver o fundo com outro tom (degradê, sombra), peça de novo: *"Same image, but the background must be one flat solid color, exactly #00FF00, with no gradient, no shadow and no texture"*.

**Como recortar** (de dentro de `docs/arte/itens/`):

- Itens: `python fatiar_grade.py ../referencias/grade-rota-<mercado>.png 4 4 rota-<mercado>` (o fundo verde ou rosa é detectado sozinho). Depois, inclua os códigos das 3 linhas em `ARTE_LINHAS` e o número do mercado em `SELO_ART` no `versao-a-rota-das-feiras/index.html`.
- Um item refeito sozinho: `python recortar_chroma.py rota/cj-3=../referencias/cj-3.png`.
- Obstáculos e chefes (da raiz do repositório): salve como `docs/arte/obstaculos/<nome>-original.png` e rode `python docs/arte/obstaculos/recortar_obstaculos.py sacola ostra ourico aracati ...`. Depois, inclua o nome em `OBS_ART` (obstáculos) ou `BOSS_ART` (chefes) no `index.html`.
- Envie as imagens como arquivo (documento), não como foto, para o app não comprimir.

## Itens: 12 grades 4 × 4 (2048 × 2048)

Cada grade tem as 3 linhas do mercado (5 níveis cada, do mais simples ao mais especial) e, na 16ª casa, o Selo de Domínio do mercado.

### A · Fortaleza (fundo verde #00FF00)

```
A sprite sheet of 16 separate game item icons arranged in a strict grid of 4 columns by 4 rows, read left to right, top to bottom. Every cell is the same size, with generous empty space between cells, and contains exactly one object, centered. Square image, 1:1, 2048 x 2048 pixels. Within each food family the objects grow richer and more special from the first to the last.

1. Row 1, column 1: a ripe cashew apple: a glossy red-and-yellow pear-shaped fruit with the grey kidney-shaped nut hanging below it.
2. Row 1, column 2: a small clay bowl heaped with roasted cashew nuts, golden and curved.
3. Row 1, column 3: a tall glass of cloudy pale-yellow cashew juice with ice and a cashew apple slice on the rim.
4. Row 1, column 4: a clear glass bottle of cajuína, a clear golden amber drink, with a metal cap and a small glass beside it.
5. Row 2, column 1: a glass jar of cashew fruit in thick amber syrup, whole soft cashew apples visible, with a cloth lid tied with string.
6. Row 2, column 2: a live mangrove crab, dark blue-grey and brown shell, claws raised, seen from the front.
7. Row 2, column 3: a bright orange-red boiled crab on a small wooden board.
8. Row 2, column 4: three cooked crab claws, orange-red with white tips, in a little tin bowl.
9. Row 3, column 1: a crab shell filled with creamy golden crab meat gratin, browned breadcrumbs on top.
10. Row 3, column 2: a big aluminum pot overflowing with orange-red boiled crabs, with a small wooden mallet resting beside it.
11. Row 3, column 3: a fluffy white cotton boll bursting from a dry brown pod.
12. Row 3, column 4: a ball of white cotton thread with a loose end.
13. Row 4, column 1: a round cushion-shaped lace pillow with many little wooden bobbins hanging on threads and pins on top.
14. Row 4, column 2: a delicate piece of white bobbin lace with a star-flower pattern, slightly fanned out.
15. Row 4, column 3: a folded hammock in warm orange and yellow stripes with a white lace fringe along its edge.
16. Row 4, column 4: a round gold medal with a scalloped edge, with a small bottle of golden cajuína and a red cashew apple embossed in the center, a short teal ribbon below.

Style for every object: glossy stylized 3D render like a casual mobile game icon, smooth rounded shapes, vivid saturated colors with soft gradients, soft studio lighting with gentle highlights, each object compact and fully inside its cell, no shadows on the ground, no reflections of the background color on the objects. The whole background is one flat solid pure chroma green #00FF00, edge to edge, with no gradient, no texture and no shadow. Use no bright green anywhere on the objects (no green leaves or stems). Absolutely no text, no letters, no numbers, no labels, no watermark, no borders, no grid lines.
```

| Posição | Código | Item |
|---|---|---|
| linha 1 | `cj-1`, `cj-2`, `cj-3`, `cj-4` | Caju, Castanha de caju, Suco de caju, Cajuína |
| linha 2 | `cj-5`, `cg-1`, `cg-2`, `cg-3` | Doce de caju, Caranguejo, Caranguejo cozido, Patinhas de caranguejo |
| linha 3 | `cg-4`, `cg-5`, `rd-1`, `rd-2` | Casquinha de caranguejo, Caranguejada, Algodão, Novelo de linha |
| linha 4 | `rd-3`, `rd-4`, `rd-5`, `selo-5` | Bilros e almofada, Renda de bilro, Rede com varanda de renda, Selo de Fortaleza |

### B · Campo Grande (fundo rosa #FF00FF)

```
A sprite sheet of 16 separate game item icons arranged in a strict grid of 4 columns by 4 rows, read left to right, top to bottom. Every cell is the same size, with generous empty space between cells, and contains exactly one object, centered. Square image, 1:1, 2048 x 2048 pixels. Within each food family the objects grow richer and more special from the first to the last.

1. Row 1, column 1: a small cloth sack of white wheat flour, open at the top, with a little flour heap in front.
2. Row 1, column 2: a bundle of fresh pale-yellow wheat noodles, loosely coiled.
3. Row 1, column 3: a deep bowl of clear golden meat broth with a ladle.
4. Row 1, column 4: thin strips of yellow omelette piled on a small plate.
5. Row 2, column 1: a big bowl of sobá: noodles in broth topped with strips of yellow omelette, slices of brown meat and chopped spring onion, chopsticks across the rim.
6. Row 2, column 2: a round block of fresh white cheese on a small plate.
7. Row 2, column 3: two brown eggs beside a little bowl of white cassava starch powder.
8. Row 2, column 4: a ball of smooth pale-yellow dough on a floured board.
9. Row 3, column 1: three golden chipas: small horseshoe-shaped cheese breads, shiny and baked.
10. Row 3, column 2: a square slice of sopa paraguaia: golden cornbread with cheese, moist and crumbly, on a small plate.
11. Row 3, column 3: a small heap of dried yerba mate leaves, olive-green and finely chopped, in a cloth bag.
12. Row 3, column 4: a sprig of fresh mint beside a halved lime.
13. Row 4, column 1: a glass pitcher of iced water with ice cubes, beaded with cold droplets.
14. Row 4, column 2: a guampa: a drinking cup made from a polished cattle horn, cream and brown, with a metal straw.
15. Row 4, column 3: a guampa cup packed with green yerba mate, a silver straw, a splash of cold water and ice, next to a small jug.
16. Row 4, column 4: a round gold medal with a scalloped edge, with a steaming bowl of noodle soup and chopsticks embossed in the center, a short orange ribbon below.

Style for every object: glossy stylized 3D render like a casual mobile game icon, smooth rounded shapes, vivid saturated colors with soft gradients, soft studio lighting with gentle highlights, each object compact and fully inside its cell, no shadows on the ground, no reflections of the background color on the objects. The whole background is one flat solid pure chroma magenta pink #FF00FF, edge to edge, with no gradient, no texture and no shadow. Use no pink, magenta or purple anywhere on the objects. Absolutely no text, no letters, no numbers, no labels, no watermark, no borders, no grid lines.
```

| Posição | Código | Item |
|---|---|---|
| linha 1 | `sb-1`, `sb-2`, `sb-3`, `sb-4` | Farinha de trigo, Macarrão de sobá, Caldo de sobá, Omelete em tiras |
| linha 2 | `sb-5`, `cp-1`, `cp-2`, `cp-3` | Sobá, Queijo fresco, Ovos e polvilho, Massa de chipa |
| linha 3 | `cp-4`, `cp-5`, `te-1`, `te-2` | Chipa, Sopa paraguaia, Erva-mate, Hortelã e limão |
| linha 4 | `te-3`, `te-4`, `te-5`, `selo-6` | Jarra de água gelada, Guampa, Tereré, Selo de Campo Grande |

### C · São Paulo (fundo verde #00FF00)

```
A sprite sheet of 16 separate game item icons arranged in a strict grid of 4 columns by 4 rows, read left to right, top to bottom. Every cell is the same size, with generous empty space between cells, and contains exactly one object, centered. Square image, 1:1, 2048 x 2048 pixels. Within each food family the objects grow richer and more special from the first to the last.

1. Row 1, column 1: a whole fat mortadella sausage tied with string, pale pink with a netting pattern.
2. Row 1, column 2: a neat stack of thin pink mortadella slices with tiny white fat dots, fanned on a board.
3. Row 1, column 3: a crusty golden Brazilian bread roll (pão francês) with a split top.
4. Row 1, column 4: a bread roll filled with a thick pile of folded pink mortadella slices.
5. Row 2, column 1: the giant Mercadão sandwich: a bread roll stuffed with a towering stack of mortadella and melted cheese, cut in half.
6. Row 2, column 2: a smooth sheet of thin pastry dough with a rolling pin.
7. Row 2, column 3: a small bowl of shredded salt cod, pale and flaky.
8. Row 2, column 4: an uncooked rectangular pastel, pale dough with fork-crimped edges.
9. Row 3, column 1: a big golden fried pastel, crisp and bubbly, rectangular.
10. Row 3, column 2: a golden fried pastel broken open showing a salt cod and olive filling, on a paper napkin.
11. Row 3, column 3: a small bunch of lychees with rough pink-red shells, one peeled showing white flesh.
12. Row 3, column 4: a dragon fruit cut in half: magenta skin with soft scales and white flesh with tiny black seeds.
13. Row 4, column 1: a mangosteen: a round dark purple fruit with a thick green-brown cap, one opened to show white segments.
14. Row 4, column 2: a small wooden crate of colorful exotic fruits.
15. Row 4, column 3: a woven wicker basket overflowing with exotic fruits: dragon fruit, lychees, mangosteens, a star fruit, with a ribbon on the handle.
16. Row 4, column 4: a round gold medal with a scalloped edge, with a tall mortadella sandwich embossed in the center, a short red ribbon below.

Style for every object: glossy stylized 3D render like a casual mobile game icon, smooth rounded shapes, vivid saturated colors with soft gradients, soft studio lighting with gentle highlights, each object compact and fully inside its cell, no shadows on the ground, no reflections of the background color on the objects. The whole background is one flat solid pure chroma green #00FF00, edge to edge, with no gradient, no texture and no shadow. Use no bright green anywhere on the objects (leaves, if any, dark olive only). Absolutely no text, no letters, no numbers, no labels, no watermark, no borders, no grid lines.
```

| Posição | Código | Item |
|---|---|---|
| linha 1 | `mo-1`, `mo-2`, `mo-3`, `mo-4` | Mortadela inteira, Fatias de mortadela, Pão francês, Sanduíche de mortadela |
| linha 2 | `mo-5`, `ps-1`, `ps-2`, `ps-3` | Sanduíche do Mercadão, Massa de pastel, Bacalhau desfiado, Pastel cru |
| linha 3 | `ps-4`, `ps-5`, `fx-1`, `fx-2` | Pastel frito, Pastel de bacalhau, Lichia, Pitaia |
| linha 4 | `fx-3`, `fx-4`, `fx-5`, `selo-7` | Mangostão, Caixa de frutas, Cesta de frutas exóticas, Selo de São Paulo |

### D · Belo Horizonte (fundo verde #00FF00)

```
A sprite sheet of 16 separate game item icons arranged in a strict grid of 4 columns by 4 rows, read left to right, top to bottom. Every cell is the same size, with generous empty space between cells, and contains exactly one object, centered. Square image, 1:1, 2048 x 2048 pixels. Within each food family the objects grow richer and more special from the first to the last.

1. Row 1, column 1: an old metal milk pail full of fresh white milk.
2. Row 1, column 2: a clay bowl of white curds with a little whey.
3. Row 1, column 3: a round white fresh Minas cheese, soft and moist, on a plate.
4. Row 1, column 4: a round semi-aged Minas cheese with a thin pale-yellow rind, a wedge cut out.
5. Row 2, column 1: a large round aged Canastra cheese with a golden-orange rind, on a wooden board.
6. Row 2, column 2: a small cloth sack of white sugar with a little pile of sugar in front.
7. Row 2, column 3: a shiny copper pan (tacho) with two handles and a long wooden spoon.
8. Row 2, column 4: a glass jar of thick creamy caramel-brown doce de leite with a spoon.
9. Row 3, column 1: a dark red block of goiabada cascão (rustic guava paste) on a wooden board.
10. Row 3, column 2: romeu e julieta: a slice of white Minas cheese topped with a slice of dark red guava paste, on a small plate.
11. Row 3, column 3: a small branch of ripe red coffee cherries (no leaves).
12. Row 3, column 4: a small burlap sack of dark brown roasted coffee beans, some spilling out.
13. Row 4, column 1: a tin of finely ground dark coffee with a measuring scoop.
14. Row 4, column 2: a cloth coffee filter on a wooden stand dripping into an enamel coffee pot.
15. Row 4, column 3: a cup of black coffee on a saucer next to a plate of three round golden pão de queijo.
16. Row 4, column 4: a round gold medal with a scalloped edge, with a whole round Minas cheese embossed in the center, a short blue ribbon below.

Style for every object: glossy stylized 3D render like a casual mobile game icon, smooth rounded shapes, vivid saturated colors with soft gradients, soft studio lighting with gentle highlights, each object compact and fully inside its cell, no shadows on the ground, no reflections of the background color on the objects. The whole background is one flat solid pure chroma green #00FF00, edge to edge, with no gradient, no texture and no shadow. Use no bright green anywhere on the objects (no green leaves). Absolutely no text, no letters, no numbers, no labels, no watermark, no borders, no grid lines.
```

| Posição | Código | Item |
|---|---|---|
| linha 1 | `qm-1`, `qm-2`, `qm-3`, `qm-4` | Balde de leite, Coalhada, Queijo frescal, Queijo meia-cura |
| linha 2 | `qm-5`, `dl-1`, `dl-2`, `dl-3` | Queijo Canastra, Açúcar, Tacho de cobre, Doce de leite |
| linha 3 | `dl-4`, `dl-5`, `cf-1`, `cf-2` | Goiabada cascão, Romeu e julieta, Cereja de café, Café torrado |
| linha 4 | `cf-3`, `cf-4`, `cf-5`, `selo-8` | Café moído, Café no coador de pano, Café com pão de queijo, Selo de Belo Horizonte |

### E · Rio de Janeiro (fundo rosa #FF00FF)

```
A sprite sheet of 16 separate game item icons arranged in a strict grid of 4 columns by 4 rows, read left to right, top to bottom. Every cell is the same size, with generous empty space between cells, and contains exactly one object, centered. Square image, 1:1, 2048 x 2048 pixels. Within each food family the objects grow richer and more special from the first to the last.

1. Row 1, column 1: a small cloth sack of shiny black beans, some spilling out.
2. Row 1, column 2: a head of garlic with two cloves beside a few dried bay leaves.
3. Row 1, column 3: a clay pot of black beans cooked in a dark, glossy broth.
4. Row 1, column 4: a small glass of thick black bean soup topped with crumbled bacon.
5. Row 2, column 1: a black clay pot of feijoada: black beans with pieces of sausage and pork, with a slice of orange on the side.
6. Row 2, column 2: a chunk of dark red jerked beef with a salty crust, tied with string.
7. Row 2, column 3: a small bowl of shredded jerked beef, browned.
8. Row 2, column 4: a few pieces of boiled cassava, white and soft, with a pat of butter.
9. Row 3, column 1: four golden fried cassava fritters, round and crispy.
10. Row 3, column 2: an escondidinho: a small baking dish with a browned cheese crust over mashed cassava, one corner showing the shredded beef inside.
11. Row 3, column 3: a small paper sack of coarse yellow corn flakes (flocão).
12. Row 3, column 4: a bowl of moist yellow corn flour dough.
13. Row 4, column 1: an aluminum cuscuz steamer pot with its lid.
14. Row 4, column 2: a round dome of steamed yellow corn cuscuz with a melting pat of butter on top.
15. Row 4, column 3: a round corn cuscuz on a plate topped with a fried egg and a slice of melted white cheese.
16. Row 4, column 4: a round gold medal with a scalloped edge, with a small red-and-white accordion embossed in the center, a short yellow ribbon below.

Style for every object: glossy stylized 3D render like a casual mobile game icon, smooth rounded shapes, vivid saturated colors with soft gradients, soft studio lighting with gentle highlights, each object compact and fully inside its cell, no shadows on the ground, no reflections of the background color on the objects. The whole background is one flat solid pure chroma magenta pink #FF00FF, edge to edge, with no gradient, no texture and no shadow. Use no pink, magenta or purple anywhere on the objects. Absolutely no text, no letters, no numbers, no labels, no watermark, no borders, no grid lines.
```

| Posição | Código | Item |
|---|---|---|
| linha 1 | `fj-1`, `fj-2`, `fj-3`, `fj-4` | Feijão-preto, Alho e louro, Feijão temperado, Caldinho de feijão |
| linha 2 | `fj-5`, `ks-1`, `ks-2`, `ks-3` | Feijoada, Carne-seca, Carne-seca desfiada, Aipim cozido |
| linha 3 | `ks-4`, `ks-5`, `cz-1`, `cz-2` | Bolinho de aipim, Escondidinho de carne-seca, Flocão de milho, Massa de cuscuz |
| linha 4 | `cz-3`, `cz-4`, `cz-5`, `selo-9` | Cuscuzeira, Cuscuz com manteiga, Cuscuz com ovo e queijo, Selo de Rio de Janeiro |

### F · Porto Alegre (fundo rosa #FF00FF)

```
A sprite sheet of 16 separate game item icons arranged in a strict grid of 4 columns by 4 rows, read left to right, top to bottom. Every cell is the same size, with generous empty space between cells, and contains exactly one object, centered. Square image, 1:1, 2048 x 2048 pixels. Within each food family the objects grow richer and more special from the first to the last.

1. Row 1, column 1: a small pile of black charcoal pieces with a glowing orange ember.
2. Row 1, column 2: a coil of farm-style sausage, reddish-brown and glossy.
3. Row 1, column 3: a big rack of raw beef ribs.
4. Row 1, column 4: beef ribs on a long iron skewer roasting next to a small open fire pit.
5. Row 2, column 1: a gaúcho barbecue board: sliced picanha, sausage and ribs with a long skewer and a knife.
6. Row 2, column 2: a dried bottle gourd (porongo), tan and rounded.
7. Row 2, column 3: a cuia: a mate gourd cup with a silver rim, empty.
8. Row 2, column 4: a silver bombilla mate straw with a filtered spoon end.
9. Row 3, column 1: a black iron kettle with steam rising from the spout.
10. Row 3, column 2: a chimarrão: a mate gourd packed with green yerba mate and a silver straw, with a thermos beside it.
11. Row 3, column 3: a bunch of deep purple grapes on a small vine stem.
12. Row 3, column 4: a glass bottle and a glass of dark purple grape juice.
13. Row 4, column 1: a small glass jar of dark fruit spread (schmier) with a butter knife.
14. Row 4, column 2: a round rustic country bread loaf with a floury top, one slice cut.
15. Row 4, column 3: a cuca: a German-Brazilian coffee cake with purple grapes and a golden crumble topping, a slice cut.
16. Row 4, column 4: a round gold medal with a scalloped edge, with a chimarrão gourd and its metal straw embossed in the center, a short green ribbon below.

Style for every object: glossy stylized 3D render like a casual mobile game icon, smooth rounded shapes, vivid saturated colors with soft gradients, soft studio lighting with gentle highlights, each object compact and fully inside its cell, no shadows on the ground, no reflections of the background color on the objects. The whole background is one flat solid pure chroma magenta pink #FF00FF, edge to edge, with no gradient, no texture and no shadow. Use no pink or magenta anywhere on the objects (deep purple grapes are fine). Absolutely no text, no letters, no numbers, no labels, no watermark, no borders, no grid lines.
```

| Posição | Código | Item |
|---|---|---|
| linha 1 | `ch-1`, `ch-2`, `ch-3`, `ch-4` | Carvão, Linguiça campeira, Costela, Costela no fogo de chão |
| linha 2 | `ch-5`, `mt-1`, `mt-2`, `mt-3` | Churrasco gaúcho, Porongo, Cuia, Bomba de chimarrão |
| linha 3 | `mt-4`, `mt-5`, `cl-1`, `cl-2` | Chaleira de água quente, Chimarrão, Uva, Suco de uva |
| linha 4 | `cl-3`, `cl-4`, `cl-5`, `selo-10` | Schmier, Pão colonial, Cuca de uva, Selo de Porto Alegre |

### G · Florianópolis (fundo rosa #FF00FF)

```
A sprite sheet of 16 separate game item icons arranged in a strict grid of 4 columns by 4 rows, read left to right, top to bottom. Every cell is the same size, with generous empty space between cells, and contains exactly one object, centered. Square image, 1:1, 2048 x 2048 pixels. Within each food family the objects grow richer and more special from the first to the last.

1. Row 1, column 1: a closed raw oyster with a rough grey shell.
2. Row 1, column 2: a shucked oyster on the half shell, glistening, on ice.
3. Row 1, column 3: an open oyster with a lime wedge squeezed on top.
4. Row 1, column 4: an oyster baked in its shell with a golden cheese crust.
5. Row 2, column 1: a round tray of six oysters prepared in different ways: raw, with lime, baked and breaded, on crushed ice.
6. Row 2, column 2: a small pile of cockle shells, cream and brown striped, in a little net bag.
7. Row 2, column 3: a small bowl of cleaned cockle meat.
8. Row 2, column 4: a bowl of steaming golden cockle broth with a spoon.
9. Row 3, column 1: four golden fried cockle fritters, round and crisp.
10. Row 3, column 2: a clay pot of yellow saffron rice with cockles and a few cockle shells on top.
11. Row 3, column 3: a whole silvery mullet fish with a grey back, slightly curved.
12. Row 3, column 4: a pair of golden-orange mullet roe sacs on a small plate.
13. Row 4, column 1: a butterflied mullet opened flat, salted, on a wooden board.
14. Row 4, column 2: a mullet grilled over embers, with grill marks and a lemon slice.
15. Row 4, column 3: a whole baked mullet stuffed with golden farofa, on a long platter.
16. Row 4, column 4: a round gold medal with a scalloped edge, with an open oyster holding a shining white pearl embossed in the center, a short turquoise ribbon below.

Style for every object: glossy stylized 3D render like a casual mobile game icon, smooth rounded shapes, vivid saturated colors with soft gradients, soft studio lighting with gentle highlights, each object compact and fully inside its cell, no shadows on the ground, no reflections of the background color on the objects. The whole background is one flat solid pure chroma magenta pink #FF00FF, edge to edge, with no gradient, no texture and no shadow. Use no pink, magenta or purple anywhere on the objects. Absolutely no text, no letters, no numbers, no labels, no watermark, no borders, no grid lines.
```

| Posição | Código | Item |
|---|---|---|
| linha 1 | `os-1`, `os-2`, `os-3`, `os-4` | Ostra fechada, Ostra aberta, Ostra com limão, Ostra gratinada |
| linha 2 | `os-5`, `bb-1`, `bb-2`, `bb-3` | Sequência de ostras, Berbigão, Berbigão limpo, Caldo de berbigão |
| linha 3 | `bb-4`, `bb-5`, `ta-1`, `ta-2` | Bolinho de berbigão, Arroz de berbigão, Tainha, Ova de tainha |
| linha 4 | `ta-3`, `ta-4`, `ta-5`, `selo-11` | Tainha escalada, Tainha na brasa, Tainha recheada, Selo de Florianópolis |

### H · Curitiba (fundo verde #00FF00)

```
A sprite sheet of 16 separate game item icons arranged in a strict grid of 4 columns by 4 rows, read left to right, top to bottom. Every cell is the same size, with generous empty space between cells, and contains exactly one object, centered. Square image, 1:1, 2048 x 2048 pixels. Within each food family the objects grow richer and more special from the first to the last.

1. Row 1, column 1: a large round araucaria pine cone, brown and spiky.
2. Row 1, column 2: a few pinhão seeds: long brown nuts with pointed ends.
3. Row 1, column 3: a bowl of boiled pinhão seeds, some peeled showing cream-colored insides.
4. Row 1, column 4: pinhão seeds roasting on a black iron griddle, slightly charred.
5. Row 2, column 1: a clay bowl of entrevero: a stew of pinhão, pieces of beef, sausage and colorful peppers.
6. Row 2, column 2: a chunk of raw stewing beef on a wooden board.
7. Row 2, column 3: a sealed clay pot with its lid sealed with a strip of dough.
8. Row 2, column 4: a clay pot of barreado: dark, slow-cooked shredded beef in a rich brown gravy.
9. Row 3, column 1: a small cloth sack of fine white cassava flour with a little heap in front.
10. Row 3, column 2: a plate of barreado with a mound of white cassava flour and slices of banana.
11. Row 3, column 3: two potatoes, one cut in half.
12. Row 3, column 4: a bowl of creamy potato and white ricotta filling.
13. Row 4, column 1: a sheet of rolled dough with round cut-out circles.
14. Row 4, column 2: four half-moon pierogi dumplings with crimped edges, boiled and shiny.
15. Row 4, column 3: a plate of golden pierogi topped with a spoon of white cream and fried onion.
16. Row 4, column 4: a round gold medal with a scalloped edge, with an araucaria pine tree silhouette embossed in the center, a short dark red ribbon below.

Style for every object: glossy stylized 3D render like a casual mobile game icon, smooth rounded shapes, vivid saturated colors with soft gradients, soft studio lighting with gentle highlights, each object compact and fully inside its cell, no shadows on the ground, no reflections of the background color on the objects. The whole background is one flat solid pure chroma green #00FF00, edge to edge, with no gradient, no texture and no shadow. Use no bright green anywhere on the objects (herbs, if any, dark green and tiny). Absolutely no text, no letters, no numbers, no labels, no watermark, no borders, no grid lines.
```

| Posição | Código | Item |
|---|---|---|
| linha 1 | `ph-1`, `ph-2`, `ph-3`, `ph-4` | Pinha, Pinhão, Pinhão cozido, Pinhão na chapa |
| linha 2 | `ph-5`, `br-1`, `br-2`, `br-3` | Entrevero, Carne de panela, Panela de barro, Barreado |
| linha 3 | `br-4`, `br-5`, `pg-1`, `pg-2` | Farinha de mandioca, Barreado com banana, Batata, Recheio de batata e ricota |
| linha 4 | `pg-3`, `pg-4`, `pg-5`, `selo-12` | Massa de pierogi, Pierogi, Pierogi com nata e cebola, Selo de Curitiba |

### I · Rio Branco (fundo rosa #FF00FF)

```
A sprite sheet of 16 separate game item icons arranged in a strict grid of 4 columns by 4 rows, read left to right, top to bottom. Every cell is the same size, with generous empty space between cells, and contains exactly one object, centered. Square image, 1:1, 2048 x 2048 pixels. Within each food family the objects grow richer and more special from the first to the last.

1. Row 1, column 1: a whole cupuaçu fruit: a big oval fruit with a fuzzy brown shell.
2. Row 1, column 2: a cupuaçu split open showing creamy white pulp around the seeds.
3. Row 1, column 3: a glass dessert cup of pale cupuaçu cream mousse.
4. Row 1, column 4: a bar of cupulate (cupuaçu chocolate), dark brown, with a few pieces broken off.
5. Row 2, column 1: three round cupuaçu bonbons in paper cups, glossy chocolate.
6. Row 2, column 2: a round, hard, woody Brazil nut pod, brown and heavy.
7. Row 2, column 3: a pile of Brazil nuts in their dark brown triangular shells.
8. Row 2, column 4: a small bowl of shelled Brazil nuts, creamy white and long.
9. Row 3, column 1: a glass bottle of white Brazil nut milk with a few nuts beside it.
10. Row 3, column 2: a round Brazil nut cake with chopped nuts on top, a slice cut.
11. Row 3, column 3: a small bowl of raw ground beef.
12. Row 3, column 4: a whole onion and a bundle of fresh herbs (cheiro-verde).
13. Row 4, column 1: a pan of browned sautéed ground beef.
14. Row 4, column 2: a round dome of yellow corn cuscuz.
15. Row 4, column 3: a plate of baixaria: corn cuscuz topped with sautéed ground beef, a fried egg and a sprinkle of herbs.
16. Row 4, column 4: a round gold medal with a scalloped edge, with a cracked Brazil nut pod showing nuts inside embossed in the center, a short brown ribbon below.

Style for every object: glossy stylized 3D render like a casual mobile game icon, smooth rounded shapes, vivid saturated colors with soft gradients, soft studio lighting with gentle highlights, each object compact and fully inside its cell, no shadows on the ground, no reflections of the background color on the objects. The whole background is one flat solid pure chroma magenta pink #FF00FF, edge to edge, with no gradient, no texture and no shadow. Use no pink, magenta or purple anywhere on the objects. Absolutely no text, no letters, no numbers, no labels, no watermark, no borders, no grid lines.
```

| Posição | Código | Item |
|---|---|---|
| linha 1 | `cu-1`, `cu-2`, `cu-3`, `cu-4` | Cupuaçu, Polpa de cupuaçu, Creme de cupuaçu, Cupulate |
| linha 2 | `cu-5`, `kb-1`, `kb-2`, `kb-3` | Bombom de cupuaçu, Ouriço da castanheira, Castanha com casca, Castanha descascada |
| linha 3 | `kb-4`, `kb-5`, `bx-1`, `bx-2` | Leite de castanha, Bolo de castanha, Carne moída, Cebola e cheiro-verde |
| linha 4 | `bx-3`, `bx-4`, `bx-5`, `selo-13` | Picadinho refogado, Cuscuz de milho, Baixaria, Selo de Rio Branco |

### J · Caruaru (fundo verde #00FF00)

```
A sprite sheet of 16 separate game item icons arranged in a strict grid of 4 columns by 4 rows, read left to right, top to bottom. Every cell is the same size, with generous empty space between cells, and contains exactly one object, centered. Square image, 1:1, 2048 x 2048 pixels. Within each food family the objects grow richer and more special from the first to the last.

1. Row 1, column 1: a cut of raw goat meat on a wooden board.
2. Row 1, column 2: pieces of goat meat seasoned with spices and onion in a bowl.
3. Row 1, column 3: a skewer of grilled goat meat cubes.
4. Row 1, column 4: a clay pot of goat stew in a rich brown sauce.
5. Row 2, column 1: a roasted goat leg on a platter surrounded by golden boiled cassava.
6. Row 2, column 2: a lump of wet orange-brown clay.
7. Row 2, column 3: a smooth ball of clay on a potter's board.
8. Row 2, column 4: a small terracotta clay cooking pot with a lid.
9. Row 3, column 1: a moringa: a round terracotta water jug with a narrow neck and a little cup on top.
10. Row 3, column 2: a painted clay figurine of a smiling accordion player in colorful clothes and a leather hat.
11. Row 3, column 3: a small pile of peanuts in their shells.
12. Row 3, column 4: a bowl of boiled peanuts in their soft shells.
13. Row 4, column 1: squares of pé de moleque: brown peanut brittle.
14. Row 4, column 2: a bowl of creamy white canjica (sweet corn pudding) with a sprinkle of cinnamon.
15. Row 4, column 3: a São João festival table: a bowl of canjica, a corn cake, peanut brittle and a little string of red, yellow and blue flags above.
16. Row 4, column 4: a round gold medal with a scalloped edge, with a small clay figurine of a smiling accordion player embossed in the center, a short orange ribbon below.

Style for every object: glossy stylized 3D render like a casual mobile game icon, smooth rounded shapes, vivid saturated colors with soft gradients, soft studio lighting with gentle highlights, each object compact and fully inside its cell, no shadows on the ground, no reflections of the background color on the objects. The whole background is one flat solid pure chroma green #00FF00, edge to edge, with no gradient, no texture and no shadow. Use no bright green anywhere on the objects (festival flags in red, yellow, blue and orange only). Absolutely no text, no letters, no numbers, no labels, no watermark, no borders, no grid lines.
```

| Posição | Código | Item |
|---|---|---|
| linha 1 | `bo-1`, `bo-2`, `bo-3`, `bo-4` | Carne de bode, Bode temperado, Espetinho de bode, Bode guisado |
| linha 2 | `bo-5`, `bm-1`, `bm-2`, `bm-3` | Bode assado com macaxeira, Barro, Bola de barro, Panela de barro |
| linha 3 | `bm-4`, `bm-5`, `ju-1`, `ju-2` | Moringa, Boneco de barro, Amendoim, Amendoim cozido |
| linha 4 | `ju-3`, `ju-4`, `ju-5`, `selo-14` | Pé de moleque, Canjica, Mesa de São João, Selo de Caruaru |

### K · Goiânia (fundo rosa #FF00FF)

```
A sprite sheet of 16 separate game item icons arranged in a strict grid of 4 columns by 4 rows, read left to right, top to bottom. Every cell is the same size, with generous empty space between cells, and contains exactly one object, centered. Square image, 1:1, 2048 x 2048 pixels. Within each food family the objects grow richer and more special from the first to the last.

1. Row 1, column 1: two whole pequi fruits: round, with a thick olive-brown skin.
2. Row 1, column 2: peeled pequi: bright yellow-orange round fruits with a soft surface.
3. Row 1, column 3: a bowl of yellow rice cooked with pequi.
4. Row 1, column 4: a clay pot of chicken pieces with yellow pequi in a golden broth.
5. Row 2, column 1: a big clay pot of galinhada with pequi: yellow rice, chicken and pequi, steaming.
6. Row 2, column 2: two ears of sweet corn, husks pulled back, bright yellow kernels.
7. Row 2, column 3: a bowl of freshly grated yellow corn.
8. Row 2, column 4: a neat stack of dried pale corn husks.
9. Row 3, column 1: a pamonha: a corn husk parcel tied with a strip of husk, steaming.
10. Row 3, column 2: two slices of golden pan-fried pamonha with melted white cheese on top.
11. Row 3, column 3: a ball of golden pie dough on a floured board.
12. Row 3, column 4: a bowl of shredded cooked chicken.
13. Row 4, column 1: a guariroba palm heart: pale cream-yellow cylinder, a slice cut.
14. Row 4, column 2: a coil of reddish-brown pork sausage.
15. Row 4, column 3: an empadão goiano: a tall round golden pie with a crimped edge, a slice cut showing chicken, sausage and egg inside.
16. Row 4, column 4: a round gold medal with a scalloped edge, with a yellow pequi fruit cut in half embossed in the center, a short yellow ribbon below.

Style for every object: glossy stylized 3D render like a casual mobile game icon, smooth rounded shapes, vivid saturated colors with soft gradients, soft studio lighting with gentle highlights, each object compact and fully inside its cell, no shadows on the ground, no reflections of the background color on the objects. The whole background is one flat solid pure chroma magenta pink #FF00FF, edge to edge, with no gradient, no texture and no shadow. Use no pink, magenta or purple anywhere on the objects. Absolutely no text, no letters, no numbers, no labels, no watermark, no borders, no grid lines.
```

| Posição | Código | Item |
|---|---|---|
| linha 1 | `pq-1`, `pq-2`, `pq-3`, `pq-4` | Pequi, Pequi descascado, Arroz com pequi, Frango com pequi |
| linha 2 | `pq-5`, `pm-1`, `pm-2`, `pm-3` | Galinhada com pequi, Milho verde, Milho ralado, Palha de milho |
| linha 3 | `pm-4`, `pm-5`, `eg-1`, `eg-2` | Pamonha, Pamonha frita com queijo, Massa de empadão, Frango desfiado |
| linha 4 | `eg-3`, `eg-4`, `eg-5`, `selo-15` | Guariroba, Linguiça, Empadão goiano, Selo de Goiânia |

### L · Pelotas (fundo verde #00FF00)

```
A sprite sheet of 16 separate game item icons arranged in a strict grid of 4 columns by 4 rows, read left to right, top to bottom. Every cell is the same size, with generous empty space between cells, and contains exactly one object, centered. Square image, 1:1, 2048 x 2048 pixels. Within each food family the objects grow richer and more special from the first to the last.

1. Row 1, column 1: three bright orange egg yolks in a white bowl.
2. Row 1, column 2: a small copper pan of clear golden sugar syrup with a spoon.
3. Row 1, column 3: a nest of fine golden egg threads (fios de ovos).
4. Row 1, column 4: a camafeu: an oval sweet covered in white fondant topped with half a walnut, in a pleated paper cup.
5. Row 2, column 1: an elegant silver tray of Pelotas fine sweets in pleated paper cups: camafeus, golden egg sweets and small glazed treats.
6. Row 2, column 2: a ripe peach, golden-orange with a soft red blush (no leaf).
7. Row 2, column 3: a glass jar of peach halves in clear golden syrup.
8. Row 2, column 4: a block of orange-amber peach paste on a board, one slice cut.
9. Row 3, column 1: a round peach pie with a lattice crust, golden.
10. Row 3, column 2: a glass bowl of peach trifle: layers of cream, biscuits and peach slices.
11. Row 3, column 3: a large raw cut of red beef.
12. Row 3, column 4: a slab of beef covered in coarse white salt crystals.
13. Row 4, column 1: a folded, flat, dark red dried charque, rope-tied.
14. Row 4, column 2: a bowl of shredded charque, browned.
15. Row 4, column 3: a pan of arroz de carreteiro: rice cooked with shredded charque, golden and steaming.
16. Row 4, column 4: a round gold medal with a scalloped edge, with a tiny elegant cake with a cherry on top embossed in the center, a short pink-and-white ribbon below.

Style for every object: glossy stylized 3D render like a casual mobile game icon, smooth rounded shapes, vivid saturated colors with soft gradients, soft studio lighting with gentle highlights, each object compact and fully inside its cell, no shadows on the ground, no reflections of the background color on the objects. The whole background is one flat solid pure chroma green #00FF00, edge to edge, with no gradient, no texture and no shadow. Use no bright green anywhere on the objects (no green leaves or decorations). Absolutely no text, no letters, no numbers, no labels, no watermark, no borders, no grid lines.
```

| Posição | Código | Item |
|---|---|---|
| linha 1 | `dc-1`, `dc-2`, `dc-3`, `dc-4` | Gemas, Calda de açúcar, Fios de ovos, Camafeu |
| linha 2 | `dc-5`, `pc-1`, `pc-2`, `pc-3` | Bandeja de doces finos, Pêssego, Pêssego em calda, Pessegada |
| linha 3 | `pc-4`, `pc-5`, `cq-1`, `cq-2` | Torta de pêssego, Pavê de pêssego, Carne, Carne salgada |
| linha 4 | `cq-3`, `cq-4`, `cq-5`, `selo-16` | Charque, Charque desfiado, Arroz de carreteiro, Selo de Pelotas |

## Obstáculos novos: tiras de 5 quadros (2320 × 464, pixel art como o sol e a caixa)

Quadro 1 = obstáculo inteiro (fica na casa); 2 = rachado (ostra e ouriço, depois da 1ª fusão ao lado); 3 a 5 = animação de quando abre.

### M · sacola (fundo rosa #FF00FF)

```
A horizontal pixel art animation strip of 5 frames, side by side, equal size, 2320 x 464 pixels, each frame 464 x 464. The subject is a forgotten shopping bag lying on a market floor tile, seen from slightly above, centered in each frame and filling about 80% of it. Frame 1: a crumpled brown paper shopping bag with folded handles, full and closed. Frame 2: the same bag tipping over, a little torn on one side. Frame 3: the bag ripping open, bits of paper flying. Frame 4: only scraps of paper and a loose handle left. Frame 5: a puff of dust and a few small paper bits as it disappears. Style: clean pixel art, soft dark outlines, flat shading, warm market colors, consistent scale in every frame. The whole background is one flat solid pure chroma magenta pink #FF00FF, with no gradient, no floor and no shadow. No text, no grid lines, no frame borders.
```

### N · ostra (fundo rosa #FF00FF)

```
A horizontal pixel art animation strip of 5 frames, side by side, equal size, 2320 x 464 pixels, each frame 464 x 464. The subject is a big closed oyster stuck on a floor tile (like a reinforced crate), seen from slightly above, centered in each frame and filling about 80% of it. Frame 1: a big closed oyster with a rough grey-white shell, tightly shut. Frame 2: the same oyster with a crack across the shell and a sparkle. Frame 3: the shell opening wide, a pearl glint inside. Frame 4: the empty open shell halves falling apart. Frame 5: a few shell fragments and a splash of water droplets. Style: clean pixel art, soft dark outlines, flat shading, warm market colors, consistent scale in every frame. The whole background is one flat solid pure chroma magenta pink #FF00FF, with no gradient, no floor and no shadow. No text, no grid lines, no frame borders.
```

### O · ourico (fundo rosa #FF00FF)

```
A horizontal pixel art animation strip of 5 frames, side by side, equal size, 2320 x 464 pixels, each frame 464 x 464. The subject is a Brazil nut pod (ouriço) that fell on a floor tile, seen from slightly above, centered in each frame and filling about 80% of it. Frame 1: a round, hard, dark brown woody Brazil nut pod with a small cap. Frame 2: the same pod with a big crack across it. Frame 3: the pod splitting open, nuts showing inside. Frame 4: the broken pod halves with nuts spilling out. Frame 5: woody fragments and dust flying. Style: clean pixel art, soft dark outlines, flat shading, warm market colors, consistent scale in every frame. The whole background is one flat solid pure chroma magenta pink #FF00FF, with no gradient, no floor and no shadow. No text, no grid lines, no frame borders.
```

O gelo da geada, o vento, os trilhos e as rodas de quadrilha, catira e cavalhada são desenhados pelo próprio jogo (cor e seta na casa) e não precisam de arte.

## Chefes: 12 ilustrações pintadas (como o saveiro e o Galo)

Cada uma desfila por cima do tabuleiro quando a regra do chefe age. Formato livre (de preferência 2048 × 1536, paisagem); o recorte acha a figura sozinho.

### Fortaleza · `aracati` (fundo verde #00FF00)

```
A big swirling gust of warm evening wind (the Aracati), drawn as curved sandy-white wind ribbons with a few flying cashew apples, a straw hat and a small red jangada sail tumbling along. Joyful, cozy mood. Painted illustration style matching a cozy mobile game: soft brush texture, rich warm colors, gentle outlines. The subject is isolated in the center with generous empty space around it, on one flat solid pure chroma green #00FF00 background with no gradient, no ground and no shadow. No people's faces in close-up, no text, no letters, no logos, no watermark.
```

### Campo Grande · `cheia` (fundo verde #00FF00)

```
A wave of Pantanal flood water with a smiling capybara floating on a raft of reeds and a jabiru stork standing on top, water lilies around. Joyful, cozy mood. Painted illustration style matching a cozy mobile game: soft brush texture, rich warm colors, gentle outlines. The subject is isolated in the center with generous empty space around it, on one flat solid pure chroma green #00FF00 background with no gradient, no ground and no shadow. No people's faces in close-up, no text, no letters, no logos, no watermark.
```

### São Paulo · `pico` (fundo verde #00FF00)

```
A cheerful rush-hour crowd of shopping bags: a tower of colorful paper bags and plastic shopping bags with fruit peeking out, piled on a little market trolley. Joyful, cozy mood. Painted illustration style matching a cozy mobile game: soft brush texture, rich warm colors, gentle outlines. The subject is isolated in the center with generous empty space around it, on one flat solid pure chroma green #00FF00 background with no gradient, no ground and no shadow. No people's faces in close-up, no text, no letters, no logos, no watermark.
```

### Belo Horizonte · `trem` (fundo rosa #FF00FF)

```
A small old steam locomotive (maria-fumaça) in black and red with brass details, puffing white smoke, seen from the side facing right. Joyful, cozy mood. Painted illustration style matching a cozy mobile game: soft brush texture, rich warm colors, gentle outlines. The subject is isolated in the center with generous empty space around it, on one flat solid pure chroma magenta pink #FF00FF background with no gradient, no ground and no shadow. No people's faces in close-up, no text, no letters, no logos, no watermark.
```

### Rio de Janeiro · `forro` (fundo verde #00FF00)

```
A big red-and-white accordion (sanfona) stretched open, with a triangle and a zabumba drum beside it and musical notes in the air. Joyful, cozy mood. Painted illustration style matching a cozy mobile game: soft brush texture, rich warm colors, gentle outlines. The subject is isolated in the center with generous empty space around it, on one flat solid pure chroma green #00FF00 background with no gradient, no ground and no shadow. No people's faces in close-up, no text, no letters, no logos, no watermark.
```

### Porto Alegre · `minuano` (fundo verde #00FF00)

```
The Minuano, a cold southern wind drawn as a puffing cloud face with icy blue swirls, blowing a gaúcho hat and a red scarf. Joyful, cozy mood. Painted illustration style matching a cozy mobile game: soft brush texture, rich warm colors, gentle outlines. The subject is isolated in the center with generous empty space around it, on one flat solid pure chroma green #00FF00 background with no gradient, no ground and no shadow. No people's faces in close-up, no text, no letters, no logos, no watermark.
```

### Florianópolis · `arrastao` (fundo verde #00FF00)

```
A big fishing net full of silvery mullets being hauled by a small blue-and-white wooden fishing boat, seen from the side facing right. Joyful, cozy mood. Painted illustration style matching a cozy mobile game: soft brush texture, rich warm colors, gentle outlines. The subject is isolated in the center with generous empty space around it, on one flat solid pure chroma green #00FF00 background with no gradient, no ground and no shadow. No people's faces in close-up, no text, no letters, no logos, no watermark.
```

### Curitiba · `geada` (fundo verde #00FF00)

```
A black frost: a frozen araucaria pine branch covered in sparkling ice crystals, with a small white frost cloud and snowflakes. Joyful, cozy mood. Painted illustration style matching a cozy mobile game: soft brush texture, rich warm colors, gentle outlines. The subject is isolated in the center with generous empty space around it, on one flat solid pure chroma green #00FF00 background with no gradient, no ground and no shadow. No people's faces in close-up, no text, no letters, no logos, no watermark.
```

### Rio Branco · `acre` (fundo verde #00FF00)

```
The Acre River rising: a brown-green river wave carrying a small wooden canoe and floating Brazil nut pods, with the old metal bridge silhouette behind. Joyful, cozy mood. Painted illustration style matching a cozy mobile game: soft brush texture, rich warm colors, gentle outlines. The subject is isolated in the center with generous empty space around it, on one flat solid pure chroma green #00FF00 background with no gradient, no ground and no shadow. No people's faces in close-up, no text, no letters, no logos, no watermark.
```

### Caruaru · `saojoao` (fundo verde #00FF00)

```
A São João festival: a bonfire, strings of colorful flags in red, yellow, blue and orange, a big paper balloon and fireworks bursting above. Joyful, cozy mood. Painted illustration style matching a cozy mobile game: soft brush texture, rich warm colors, gentle outlines. The subject is isolated in the center with generous empty space around it, on one flat solid pure chroma green #00FF00 background with no gradient, no ground and no shadow. No people's faces in close-up, no text, no letters, no logos, no watermark.
```

### Goiânia · `cavalhada` (fundo verde #00FF00)

```
A cavalhadas rider: a knight in a shining blue cape and a plumed helmet on a white horse decorated with ribbons, galloping to the right, holding a lance. Joyful, cozy mood. Painted illustration style matching a cozy mobile game: soft brush texture, rich warm colors, gentle outlines. The subject is isolated in the center with generous empty space around it, on one flat solid pure chroma green #00FF00 background with no gradient, no ground and no shadow. No people's faces in close-up, no text, no letters, no logos, no watermark.
```

### Pelotas · `fenadoce` (fundo verde #00FF00)

```
A giant three-tier celebration cake decorated with camafeus, golden egg threads and peaches, with a little crown on top. Joyful, cozy mood. Painted illustration style matching a cozy mobile game: soft brush texture, rich warm colors, gentle outlines. The subject is isolated in the center with generous empty space around it, on one flat solid pure chroma green #00FF00 background with no gradient, no ground and no shadow. No people's faces in close-up, no text, no letters, no logos, no watermark.
```

## Resumo para a lista de arte

- 12 grades de itens: 180 itens (`ARTE_LINHAS`) + 12 Selos (`SELO_ART`, arquivos `itens/selo-5.webp` a `selo-16.webp`).
- 3 tiras de obstáculos: `sacola`, `ostra`, `ourico` (`OBS_ART`).
- 12 chefes: `aracati`, `cheia`, `pico`, `trem`, `forro`, `minuano`, `arrastao`, `geada`, `acre`, `saojoao`, `cavalhada`, `fenadoce` (`BOSS_ART`, arquivos `obstaculos/<chefe>.webp`).
- Música e sons não usam o Nano Banana: as trilhas 13 a 16 (Rio Branco, Caruaru, Goiânia e Pelotas) saem de `docs/arte/musica/trilhas_mercados.py`, e os sons dos chefes de `docs/arte/musica/sons_chefes_elevenlabs.py` (precisa da chave do ElevenLabs).
