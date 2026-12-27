# Publicador do Léo (@leoecafe)

O cron-job.org dispara `.github/workflows/instagram-leo.yml` às 12h e às 19h, de segunda a sábado (horário de Brasília). O fluxo publica a tirinha do dia que estiver **aprovada** em `calendario.json`. É separado do publicador da @benteviapps.

## Para uma tirinha sair

1. A arte está em `midia/`, com o nome que aparece em `calendario.json` (JPG, 1080 × 1350, com @leoecafe no rodapé).
2. A legenda está preenchida, com até 5 hashtags.
3. O post tem `"aprovado": true`.

Sem um desses itens, nada é publicado. Post sem aprovação não gera erro; post aprovado com arte ou legenda faltando gera erro, e o GitHub avisa por e-mail.

## Configuração, uma vez só

1. **Instagram:** a @leoecafe precisa ser conta de criador ou comercial.
2. **Meta:** no app "Bentevi Publicador" (developers.facebook.com), em Casos de uso → Personalizar → Configuração da API com login unificado, abra "2. Gerar tokens de acesso". Em **Adicionar conta**, inclua a @leoecafe como Testador do Instagram; aceite o convite em instagram.com/accounts/manage_access, aba "Convites do testador"; volte e clique em **Gerar token**.
3. **GitHub:** em Settings → Secrets and variables → Actions, crie `LEO_IG_TOKEN` (o token) e `LEO_IG_USER_ID` (o ID numérico da conta).
4. **Conferir:** Actions → Instagram · Léo → Run workflow, modo `teste`.

O token do login unificado não expira. O publicador confere se ele é mesmo da @leoecafe antes de postar.

## Disparo pelo cron-job.org

- **URL:** `https://api.github.com/repos/jecal17-cmd/feira-viva/actions/workflows/instagram-leo.yml/dispatches`
- Método, cabeçalhos e corpo iguais aos do job da Bentevi (veja `../publicador/LEIAME.md`). Resposta certa: **204**.
- **Horário:** `0 12,19 * * 1-6`, fuso America/Sao_Paulo.

Cada post pode sair com até 24 h de atraso e nunca sai duas vezes. Atrasou mais que isso: rode no modo `agora`, com o id do dia.
