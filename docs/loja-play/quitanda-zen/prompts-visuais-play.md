# Quitanda Zen · prompts para os visuais da Play Store

Escrito em dez/2026. Plano completo da campanha no [documento "Bentevi Apps · Play Store e Instagram"](https://claude.ai/artifact/CNyrsiYoQQ95puPh87ZPib). Especificações da Play: gráfico de destaque 1024 × 500 (JPG ou PNG 24 bits, sem transparência, pouco texto); capturas 1080 × 1920, de 2 a 8.

## Como usar no Nano Banana

1. Um chat novo para cada peça; anexe as referências indicadas.
2. Cole o prompt em inglês e peça a imagem **sem texto**: nome e frases entram depois, em Baloo 2.
3. Gere 4 variações e peça ajustes pontuais na mesma conversa.
4. O modelo não gera 1024 × 500 direto: peça 21:9 e corte as laterais.

## A. Gráfico de destaque (1024 × 500)

Anexe: `docs/loja-play/quitanda-zen/icone-512.png`, `versao-b-quitanda-zen/mercados/01-ver-o-peso-belem.webp`, `versao-b-quitanda-zen/personagens/ze.webp` e 4 itens de `versao-b-quitanda-zen/itens/` (por exemplo `fr-1`, `fr-4`, `fr-8` e `do-4`).

```
Create a wide 21:9 banner illustration for a cozy merge puzzle game set in Brazilian street markets. No text, no logos, no UI.

Foreground (right half): a charming wooden market stall with a scalloped red-and-cream striped awning (#E4573D and #FFF6D9), exactly like the attached game icon. A wooden crate overflows with glossy 3D fruits. Floating in front of the stall, in a gentle arc, are the attached 3D items (lime, mango, açaí bowl, cocada), each slightly bigger than the previous one, with tiny golden sparkles between them, suggesting that items merge into better ones.

Character: the attached friendly older market vendor ("Seu Zé": straw hat, kind smile) stands beside the stall, waving. Keep his face and clothes identical to the reference.

Background: a soft, painterly, slightly blurred Brazilian market at golden hour, inspired by the attached Ver-o-Peso illustration (colonial facades, colorful awnings, bay in the distance). Keep the left 45% calm, warm and simple (soft green #2A8F63 to cream gradient light), with no objects, because a title will be placed there.

Style: polished 3D cozy-game render, warm light, rounded shapes, saturated but calm colors. Relaxing mood: no hurry, no danger. Keep important elements away from the exact center.
```

Depois: "Quitanda Zen" em Baloo 2 800 branco com sombra `#1D4A3F`; abaixo, "Junte · Entregue · Viaje pelo Brasil" em Baloo 2 700, creme `#FFF6D9`.

## B. Gráfico de destaque de Natal (10/12 a 06/01)

Mesmo prompt do item A, anexando também `versao-b-quitanda-zen/mercados/natal.webp` e os prêmios `itens/nt-4.webp`, `itens/nt-3.webp` e `itens/ev-farofa.webp`, e trocando o parágrafo do primeiro plano por:

```
Foreground (right half): the same market stall, now decorated for a Brazilian Christmas: warm string lights along the striped awning, a small green tree on the counter, a panettone, a plate of rabanada (golden fried bread with cinnamon sugar) and a bowl of farofa with nuts and dried fruit. Summer evening light, no snow (it is summer in Brazil).
```

A Play deixa trocar o gráfico a qualquer momento: volte ao normal em 07/01 (ou em 27/12, se a versão com o evento estendido não for aprovada a tempo).

## C. Capturas

Mantenha as 6 de `pt-BR/capturas/`. Acrescente 2, no mesmo modelo de toldo e legenda: o evento Natal na Feira ("Eventos com prêmios que ficam para sempre") e a tela de um mercado com música ("Cada mercado tem a sua música").
