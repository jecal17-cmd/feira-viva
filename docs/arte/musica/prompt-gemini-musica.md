# Prompts para o Gemini · músicas e efeitos sonoros (dezembro de 2026)

O Gemini cria música com o modelo Lyria: no app, **Ferramentas › Criar música**. Escolha **instrumental (sem voz)**. Na conta grátis as faixas têm cerca de 30 s; com o modelo Pro, até uns 3 minutos. Baixe o MP3 e mande aqui: eu corto o laço sem emenda, ajusto o volume e converto para o formato do jogo (OGG Opus, como as trilhas atuais em `versao-b-quitanda-zen/musica/`).

**Antes de publicar na Play Store:** toda faixa do Gemini sai com a marca d'água SynthID, e o uso comercial em app não está escrito com clareza nos termos do Google. Confira os termos da sua conta antes de trocar as trilhas atuais, que foram geradas por código (`trilhas_mercados.py`) e são 100% suas.

Dica: gere 2 ou 3 versões de cada e escolha de ouvido. Se vier com voz, bateria pesada ou mudança brusca no meio, peça de novo com "no vocals, no drums, steady from start to end".

---

## 1 · Tema do tutorial (Escola da Feira)

```
Instrumental background music for a cozy mobile puzzle game tutorial set in an open-air market in Belém, Brazil. Light and curious, gently playful, 100 BPM, major key. Soft marimba and nylon guitar carry a simple friendly melody, a light carimbó shaker groove underneath, a warm upright bass. Calm and encouraging, never busy, leaves space for sound effects. Seamless loop: the end must flow straight back into the beginning. No vocals, no lyrics, no heavy drums, no sudden changes.
```

## 2 · Trilhas dos 12 mercados

Use esta base e troque só a linha **[ESTILO]**:

```
Instrumental background music for a calm, cozy mobile merge game, played while the player arranges fruit and food at a market stall in [CIDADE], Brazil. [ESTILO]. Relaxed tempo, soft dynamics, warm and sunny, the regional style only as a gentle touch. Seamless loop: the end must flow straight back into the beginning. No vocals, no lyrics, no heavy drums, no sudden changes.
```

| Mercado | [CIDADE] | [ESTILO] |
|---|---|---|
| 01 Ver-o-Peso | Belém | soft carimbó: banjo and nylon guitar, light maracas, 96 BPM |
| 02 Adolpho Lisboa | Manaus | gentle Amazon boi-bumbá toada: soft toms far away, flute and acoustic guitar, 90 BPM |
| 03 São Joaquim | Salvador | soft ijexá: agogô bell and shaker, Rhodes piano and nylon guitar, 92 BPM |
| 04 São José | Recife | gentle ciranda: slow round-dance sway, soft bass drum, nylon guitar and clarinet, 88 BPM |
| 05 Mercado Central | Fortaleza | soft baião: rabeca fiddle melody, triangle and light zabumba, 98 BPM |
| 06 Feira Central | Campo Grande | gentle guarânia: Paraguayan harp and acoustic guitar, slow 3/4, 80 BPM |
| 07 Mercadão | São Paulo | light choro: cavaquinho, mandolin and 7-string guitar, playful but soft, 100 BPM |
| 08 Mercado Central | Belo Horizonte | Minas viola caipira: 10-string viola melody, soft acoustic guitar, warm and nostalgic, 84 BPM |
| 09 São Cristóvão | Rio de Janeiro | soft xote: accordion, triangle and light zabumba, swaying, 92 BPM |
| 10 Mercado Público | Porto Alegre | gentle milonga: nylon guitar and soft accordion, calm and open, 86 BPM |
| 11 Mercado Público | Florianópolis | Azorean-style waltz: accordion and mandolin, light 3/4, seaside breeze, 90 BPM |
| 12 Mercado Municipal | Curitiba | gentle polka: accordion and clarinet, bouncy but soft, 104 BPM |

## 3 · Efeitos sonoros

O Lyria faz música, não efeitos soltos. O truque é pedir uma "paleta": vários sons curtos separados por silêncio, numa faixa só. Eu corto cada um depois. Se algum não ficar bom, eu gero aquele por código, como já fiz com os sons de moedas (`sons_dinheiro.py`).

**3a · Fusões**
```
A sound effects palette for a cute mobile merge game, recorded dry and close. Exactly six very short separate sounds, each under one second, with two full seconds of total silence between them: 1) a soft bubbly pop, 2) a brighter pop with a tiny rising marimba note, 3) a sparkling three-note rising marimba arpeggio with a little shimmer, for a triple merge, 4) a short wooden tock, 5) a light airy whoosh, 6) a soft magical twinkle. No music in between, no background, no rhythm, no vocals.
```

**3b · Tutorial e interface**
```
A sound effects palette for a friendly mobile game tutorial, recorded dry and close. Exactly six very short separate sounds, each under one second, with two full seconds of total silence between them: 1) a soft paper swoosh of a speech bubble appearing, 2) a gentle soft click of a finger tap, 3) a light wicker rustle of fruit being picked from a straw basket, 4) a short happy two-note marimba chime, 5) a quick soft rising slide whistle, 6) a gentle wrong-move bonk, low and friendly, never harsh. No music in between, no background, no rhythm, no vocals.
```

**3c · Comemorações**
```
Three very short separate celebration jingles for a cozy Brazilian market mobile game, with three full seconds of total silence between them: 1) a two-second cheerful "well done" jingle on marimba and nylon guitar ending on a bright major chord, 2) a three-second level-up fanfare with soft brass, marimba and a cymbal shimmer, 3) a four-second proud graduation fanfare with accordion, marimba, soft brass and a final sparkling chord. Warm and joyful, not loud. No vocals, no lyrics.
```

| Som | Onde entra |
|---|---|
| 3a-1 / 3a-2 | Fusão simples (o 2 a partir do nível 4) |
| 3a-3 | Fusão de 3 |
| 3a-4 / 3a-5 | Item saindo do cesto / item voando |
| 3a-6 | Brilho do destaque do tutorial |
| 3b-1 | Balão do Seu Zé aparecendo |
| 3b-2 | Toque na mão animada |
| 3b-3 | Colher no cesto |
| 3b-4 | Passo do tutorial concluído |
| 3b-5 | Passar para a próxima lição |
| 3b-6 | Toque fora da área iluminada |
| 3c-1 | "Muito bem!" |
| 3c-2 | Subir de nível |
| 3c-3 | Diploma de feirante |
