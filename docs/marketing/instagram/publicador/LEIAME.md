# Publicador do Instagram (@benteviapps)

O workflow `.github/workflows/instagram.yml` é disparado pelo cron-job.org (veja "Disparo pelo cron-job.org" abaixo; o agendamento do próprio GitHub foi desligado) e publica os posts de `calendario.json` na hora marcada (horário de Brasília), pela API oficial da Meta. O app na Meta se chama **Bentevi Publicador**.

## O que é automático e o que fica com você

| Automático | Com você |
|---|---|
| Os 21 posts do feed de 07/12 a 02/01: fotos, carrosséis e os 5 Reels | Stories: os adesivos (link, quiz, enquete, contagem) não entram pela API |
| Legendas e hashtags do calendário | Gravar os 4 Reels novos e enviá-los para `docs/marketing/instagram/dez-2026/videos/` |
| | Marcar a localização (Ver-o-Peso, São Joaquim): edite o post depois que sair |
| | Fixar os posts no perfil |

## Reels

Os 4 Reels novos já estão em `docs/marketing/instagram/dez-2026/videos/`, montados com a jogabilidade real dos apps (scripts em `fonte/reels-dez/`). Para trocar um, envie outro MP4 (1080 × 1920) com o mesmo nome antes do horário. Pelo site do GitHub: abra a pasta, **Add file → Upload files**.

| Data | Arquivo |
|---|---|
| 09/12 20h | `r1-30s-de-calma.mp4` |
| 10/12 12h | `r3-som-do-m.mp4` |
| 30/12 20h | `r2-limao-ao-acai.mp4` |
| 31/12 12h | `r4-primeira-historinha.mp4` |

Se o vídeo não estiver lá na hora, a execução falha e você recebe um e-mail. Depois de enviar, rode **Actions → Instagram · publicador → Run workflow**, no modo `agora`, com o id do dia (ex.: `2026-12-09`).

## BENTEVI (jogo de mistério) · campanha "em breve"

7 posts do jogo entram no calendário, às 20h, nos dias sem outro post nesse horário. As mídias estão em `docs/marketing/instagram/bentevi-jogo/`; o kit completo (stories, capas, narração e legendas) está no repositório `bentevi`, em `marketing/em-breve/`.

| Data | Post |
|---|---|
| 13/12 20h | Reel teaser com narração (`bv-reel-teaser.mp4`, capa `bv-reel-capa.jpg`) |
| 17/12 20h | Carrossel "O pássaro viu tudo" (2 imagens) |
| 20/12 20h | Toda foto mostra o mesmo dia |
| 23/12 20h | O bilhete de 1899 |
| 27/12 20h | Quebra-cabeça: você resolveria? |
| 03/01 20h | 31 mineiros |
| 06/01 20h | Os relógios |

Os 4 stories do jogo (enquete, lembrete com contagem) ficam com você, porque os adesivos não entram pela API.

## Disparo pelo cron-job.org

O agendamento do GitHub atrasa ou pula horários. Para não depender dele, um único job no cron-job.org dispara o workflow no modo `auto`, que publica o que estiver na hora (até 24 h de atraso) e nunca posta duas vezes.

- **URL:** `https://api.github.com/repos/jecal17-cmd/feira-viva/actions/workflows/instagram.yml/dispatches`
- **Método:** POST
- **Cabeçalhos:** `Authorization: Bearer <token do GitHub>` · `Accept: application/vnd.github+json` · `X-GitHub-Api-Version: 2022-11-28` · `Content-Type: application/json`
- **Corpo:** `{"ref":"main","inputs":{"modo":"auto"}}`
- **Horário:** de hora em hora, no minuto 2 (fuso America/Sao_Paulo). A resposta certa é **204**.
- **Token do GitHub:** fine-grained, só no repositório `feira-viva`, permissão **Actions: Read and write**.

Como o job olha o calendário inteiro, post novo no `calendario.json` já entra sem mexer no cron-job.org.

## Trocar um post

Edite `calendario.json`: `quando` (data e hora com `-03:00`), `legenda` e `midia` (`repositório:caminho`). O publicador compara o começo da legenda com os posts que já estão no perfil, então não posta duas vezes, nem o que você publicou à mão.

## Token

Vale 60 dias. Se vencer, a execução falha com "TOKEN INVÁLIDO OU VENCIDO": gere outro no painel da Meta (Instagram → Configuração da API com login do Instagram → Gerar token) e troque o segredo `IG_TOKEN`.
