# Publicador do Instagram (@benteviapps)

O workflow `.github/workflows/instagram.yml` roda a cada 15 minutos e publica os posts de `calendario.json` na hora marcada (horário de Brasília), pela API oficial da Meta. O app na Meta se chama **Bentevi Publicador**.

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

## Trocar um post

Edite `calendario.json`: `quando` (data e hora com `-03:00`), `legenda` e `midia` (`repositório:caminho`). O publicador compara o começo da legenda com os posts que já estão no perfil, então não posta duas vezes, nem o que você publicou à mão.

## Token

Vale 60 dias. Se vencer, a execução falha com "TOKEN INVÁLIDO OU VENCIDO": gere outro no painel da Meta (Instagram → Configuração da API com login do Instagram → Gerar token) e troque o segredo `IG_TOKEN`.
