# Natal na Feira 2026 — análise e plano de lapidação

Quitanda Zen e Rota das Feiras · escrito em 05/12/2026 · objetivo: deixar o evento de Natal com cara de Natal, prêmios que valem a pena, fases exclusivas e motivo para voltar todo dia.

> **Situação em 05/12/2026:** o pacote do dia 10 foi implementado (seção 3.18 do `design-de-jogo.md`), menos a arte, que aguarda as imagens. Decisões tomadas depois do plano: o presente diário da Quitanda continua e o calendário soma (não substitui); a "Segunda chance" vende só a decoração Enfeites de Natal, 7 dias depois do evento, para quem fez ao menos 1 etapa; os prêmios do evento nunca são vendidos durante o evento.

> Prazo real: o evento começa em **10/12**. As datas ficam dentro do app, então a Quitanda precisa de um AAB novo enviado à Play **até 08/12** (margem para a revisão). A Rota só sai em APK de teste, sem esse aperto.

## 1. Resumo

O evento já tem a parte "de motor" pronta e bem feita: datas, botão com contagem regressiva, pop-up, 4 etapas na ordem e prêmios que ficam para sempre. O que falta é **a festa**: hoje o jogo não muda de cara no Natal, os prêmios são só emojis parados, não há nada diário e as fases exclusivas da Rota usam o cenário do último mercado visitado. Recomendo lançar no dia 10 um pacote enxuto e visível (clima natalino, Calendário de Natal diário, arte dos prêmios, evento até o Dia de Reis) e deixar a linha de itens jogável e a fase extra para uma segunda atualização perto do dia 17.

## 2. Diagnóstico do que existe hoje

Fonte: código dos dois `index.html` (bloco `EVENTOS`, `PHASES` da Rota) e seção 3.13 do `design-de-jogo.md`.

| # | Problema | Onde | Gravidade (1–4) | Esforço |
|---|---|---|---|---|
| 1 | O jogo não muda de clima: tela inicial, banca, música e personagens iguais ao resto do ano. Só o botão 🎄 avisa que é Natal | os dois jogos | 3 | Baixo |
| 2 | Prêmios são emojis sem função de jogo: aparecem na banca e na coleção; na Quitanda dão só +1% de XP | `EVENTOS.rewards`, `evBancaHtml` | 3 | Médio |
| 3 | Nada diário: não existe motivo para abrir o jogo todo dia durante o evento. A Rota não tem nem presente diário; a Quitanda tem a sequência de presentes, mas ela não muda no Natal | `S.streak` (Quitanda); Rota sem equivalente | 3 | Médio |
| 4 | Fases do Natal (Rota) usam linhas comuns (açaí, peixe, mandioca…) e o fundo do último mercado visitado (inferido: `curM` não muda em fase de evento) | `PHASES` posições 14–17 | 3 | Médio |
| 5 | Metas da Quitanda são genéricas ("Faça 40 fusões"): poderiam ser de qualquer época | `EVENTOS.goals` | 2 | Baixo |
| 6 | O evento termina em 26/12 e perde a semana de Ano-Novo, quando as pessoas têm mais tempo livre | `EVENTOS.to` | 2 | Baixo |
| 7 | Emoji do Panetone é 🍞 (pão de forma); a etapa 4 da Rota tem 44% de vitória no robô, mais difícil que qualquer chefe fora o do Recife | `rewards[0]`, `PHASES[17]` | 2 | Baixo |
| 8 | Depois de cumprir as 4 etapas (pode levar 2 ou 3 dias), o evento acaba para o jogador | os dois jogos | 2 | Médio |

## 3. O que o mercado faz (pesquisado em 05/12/2026)

- Calendário do Advento é o formato de Natal mais repetido em jogos casuais: Merge Mansion, Stumble Guys e Grow a Garden usaram em 2024–2025. A ideia é criar um ritual diário com prêmio que cresce para quem volta todo dia.
- Alguns jogos deixam recuperar o dia perdido assistindo a um anúncio (Tiny Farm) — encaixa no modelo da Quitanda.
- Jogos de fusão usam itens e decorações temáticas que só existem no evento (Merge Mansion: guirlanda, enfeites, decoração da casa). Coleção + decoração é o que mais segura o jogador nessa época.
- A temporada de festas tem pico natural de atividade e gasto; os jogos maiores trocam o visual (cores, enfeites) para "marcar" a época.

Fontes no fim do documento.

## 4. Proposta

### 4.1 Clima natalino (os dois jogos) — **lançar no dia 10**

Natal brasileiro é verão: em vez de neve, **feira enfeitada à noite**.

- **Tela inicial e banca:** pisca-pisca correndo na borda do toldo (CSS animado, sem imagem), guirlanda no topo e estrelinhas douradas caindo devagar (respeitando "reduzir movimento"). Na Quitanda, o Seu Zé ganha gorro de Papai Noel; na Rota, a banca da tela inicial ganha o toldo vermelho e verde.
- **Pedidos (Quitanda):** os personagens chegam com gorro ou laço (camada por cima da arte, um único desenho de gorro).
- **Música:** uma faixa natalina instrumental leve, no estilo das atuais, com melodias de domínio público ("Noite Feliz", "Bate o Sino"). Volta à trilha normal quando o evento acaba.
- **Sons:** sininho no lugar da moedinha ao abrir o presente do dia.
- **Desligável:** em Ajustes, "Enfeites de Natal: ligado/desligado".
- Tudo some sozinho quando o evento acaba (mesma regra do botão flutuante).

### 4.2 Calendário de Natal (benefício diário) — **lançar no dia 10**

Uma janela por dia, de 10/12 a 06/01 (28 janelas), aberta no pop-up do evento. Cada dia tem um presente embrulhado; abrir dá o prêmio do dia.

| Dias | Quitanda Zen | Rota das Feiras |
|---|---|---|
| Comuns | moedas (crescem com a sequência), 🧲 ímã, ⚡ recarga | moedas, 🔨 martelo, 🧽 esponja, +turnos |
| 7º, 14º e 21º dias abertos | presente grande: 2 🧲 + 2 ⚡ + moedas | 1 Toldo + 3 ferramentas |
| 24/12 (Véspera) | **Gorro de Natal para o Seu Zé** (decoração exclusiva) | **Cartão do Diário "Noite de Natal na feira"** (exclusivo) |
| 25/12 | moedas em dobro o dia todo nos pedidos | turnos +3 em todas as fases do dia |
| 31/12 | **Fogos no céu da tela inicial** (decoração exclusiva) | moedas em dobro |
| 06/01 (Reis) | **Presépio da feira** (decoração exclusiva) para quem abriu 20 janelas ou mais | idem, como cartão do Diário |

Regras:
- Conta **janelas abertas**, não dias seguidos: quem perde um dia não perde o prêmio grande, só demora mais. Mais gentil e combina com o "zen".
- **Quitanda:** um dia perdido pode ser recuperado com um anúncio (até 3 por evento). Durante o evento, o presente diário comum vira a janela do calendário, para não ter dois presentes diários.
- **Rota:** sem anúncios; o dia perdido simplesmente fica para trás.
- Guardado em `S.ev.cal` (`{abertas:[datas], recup:n}`), protegido como o resto de `S.ev`.

### 4.3 Prêmios que valem a pena — arte no dia 10, função na 2ª atualização

| Prêmio | Hoje | Proposta |
|---|---|---|
| Panetone | emoji 🍞 | Arte 3D. Na 2ª atualização, vira o **nível 4 da linha Ceia de Natal** (ver 4.4) |
| Rabanada | emoji 🍮, receita | Arte 3D. Receita que dá **+10% de moedas** nos pedidos com itens da linha de Natal |
| Farofa natalina | emoji 🥘, receita | Arte 3D. Receita que dá **+1 turno** nas fases de evento da Rota / **cesto de Natal 20% mais rápido** na Quitanda |
| Enfeites de Natal | emoji 🎄, decoração | **Decoração de verdade na banca:** árvore + pisca-pisca, que fica para sempre e acende de novo todo dezembro |
| *(novo)* Selo/estrela "Natal 2026" | — | Para quem completa as 4 etapas: carimbo no Álbum (Rota) e na Turma da Feira (Quitanda) |

Regra mantida: **prêmios do evento nunca são vendidos.**

### 4.4 Linha jogável "Ceia de Natal" — 2ª atualização (~17/12)

5 níveis, aparece só durante o evento: 🌰 Castanha-do-pará → 🍞 Pão → 🍮 Rabanada → 🎂 Panetone → 🧺 Cesta de Natal.

- **Quitanda:** um cesto de Natal temporário na fileira de cestos; os pedidos do evento pedem itens dessa linha.
- **Rota:** substitui uma das linhas comuns nas 4 fases do evento (código `nt`).
- Ao fim do evento, itens da linha que ficarem no tabuleiro viram moedas.

### 4.5 Fases exclusivas (Rota) e metas temáticas (Quitanda)

**Rota — dia 10:**
- Cenário próprio: "Feira de Natal" (ilustração pintada da feira à noite, com luzes), usado nas 4 fases.
- Obstáculo novo **Presente embrulhado** (no lugar do caixote nessas fases): abre com uma fusão ao lado e solta um item da linha da fase. Reaproveita a regra do caixote (`crate`), só troca a arte.
- Etapa 4: baixar de 44% para ~60% de vitória no robô (26 → 28 turnos ou 1 caixote a menos).

**Rota — 2ª atualização:** 5ª fase, **"Folia de Reis"** (abre de 01/01 a 06/01, para quem venceu a etapa 4), com o chefe "Chegada da Folia": a cada 4 turnos, 2 presentes entram pela esquerda (mesma lógica do saveiro de Salvador). Prêmio: Presépio no Diário.

**Quitanda — dia 10:** trocar as metas genéricas por metas com texto de Natal (mesma contagem por baixo):

| Etapa | Hoje | Proposta |
|---|---|---|
| 1 | Atenda 8 pedidos | "Atenda 8 encomendas da ceia" |
| 2 | Faça 40 fusões | "Prepare 40 receitas (fusões)" |
| 3 | Colha 50 itens | "Colha 50 itens para a cesta de Natal" |
| 4 | Crie 2 itens nível 5+ | "Monte 2 pratos de ceia (nível 5+)" |

Na 2ª atualização, a etapa 3 passa a contar só itens da linha Ceia de Natal.

### 4.6 Depois das 4 etapas

Para quem termina cedo: o **Calendário** segue dando motivo diário até 06/01, e a 2ª atualização traz a linha jogável e a Folia de Reis. Sem isso, o evento "acaba" no 3º dia para o jogador mais ativo.

### 4.7 Datas

Estender para **10/12/2026 a 06/01/2027** (Dia de Reis). Cobre Natal, Ano-Novo e as férias escolares do começo de janeiro. As 4 etapas continuam valendo o período todo.

### 4.8 Monetização (opcional)

- **Kit de Natal** na Loja da Quitanda (moedas + ímãs + recargas, cerca de US$ 1,99, só durante o evento). Exige criar **um produto novo na Play Console** (`qz_natal26`) — não dá para reaproveitar os 14 atuais sem mudar o preço deles. Se não der tempo até o dia 8, fica de fora sem prejuízo.
- Nada de exclusivo à venda: os prêmios do evento e o calendário só saem jogando.

## 5. Plano de entrega

| Quando | O quê | Jogo |
|---|---|---|
| **até 08/12** (AAB da Quitanda) | Clima natalino (4.1), Calendário (4.2), metas com texto novo (4.5), datas até 06/01 (4.7), emoji/arte do Panetone, ajuste da etapa 4 da Rota, cenário e "presente embrulhado" na Rota, decoração "Enfeites de Natal" desenhada na banca | os dois |
| **~17/12** (2ª atualização) | Linha Ceia de Natal (4.4), função dos prêmios (4.3), fase Folia de Reis (4.5), Kit de Natal se o produto existir | os dois |
| **07/01** | Relatório do evento: quantos abriram o calendário, quantos fizeram cada etapa (painel de métricas do Modo teste) | os dois |

**Arte necessária** (prompts em `docs/arte/prompt-nano-banana-natal.md`): 1 grade 3D com os 4 prêmios, a linha Ceia de Natal e o presente do calendário; 1 cenário pintado "Feira de Natal"; 1 tira do presente embrulhado (pixel art, 5 quadros, como o caixote); gorro de Natal; árvore e presépio da banca.

## 6. Métricas para acompanhar

- % de jogadores ativos que abriram o pop-up do evento (meta: 80%).
- % que abriu 7 ou mais janelas do calendário (meta: 40%).
- % que completou as 4 etapas (meta: 30% na Quitanda, 20% na Rota).
- Jogadores ativos por dia de 10/12 a 06/01 comparados com 01/12 a 09/12.

## 7. Riscos

- **Prazo da Play:** se o AAB não for aprovado até o dia 10, o evento começa só com o que já está publicado (o motor atual funciona sozinho).
- **Relógio do aparelho:** quem adianta o relógio abre janelas antes. Aceitável (só prejudica a própria experiência), como já é hoje.
- **Textos culturais:** Folia de Reis, presépio e pratos da ceia variam por região; revisar antes de publicar.
- **Nada testado com jogadores**, como o resto do projeto.

## Fontes

- [AppMagic — Winter LiveOps 2025](https://appmagic.rocks/blog/Winter-LiveOps-2025)
- [Sensor Tower — LiveOps for the Holiday Season](https://sensortower.com/report/liveops-for-the-holiday-season)
- [Sensor Tower (PDF via InvestGame)](https://investgame.net/wp-content/uploads/2025/12/2025-12-16-LiveOpsfortheHolidaySeason.pdf)
- [Pocket Gamer — Merge Mansion, Natal 2023](https://www.pocketgamer.com/merge-mansion/christmas-2023)
- [Merge Mansion Wiki — Fa-la-la-la Follies](https://merge-mansion.fandom.com/wiki/The_Fa-la-la-la_Follies)
- [Tiny Farm — Calendário do Advento](https://community.withhive.com/highbrowtnf/en/board/8/22940)
- [Grow a Garden — Christmas Harvest Event](https://growagarden.fandom.com/wiki/Christmas_Harvest_Event)
