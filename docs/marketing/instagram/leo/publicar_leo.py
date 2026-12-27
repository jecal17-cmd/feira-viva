#!/usr/bin/env python3
"""Publica no Instagram (@leoecafe) as tirinhas aprovadas de calendario.json, na hora marcada.

Reaproveita ../publicador/publicar.py (o da Bentevi) sem alterá-lo. O que muda aqui:
  - usa o calendário desta pasta e os segredos LEO_IG_TOKEN e LEO_IG_USER_ID;
  - só publica post com "aprovado": true;
  - confere se a conta do token é mesmo a @leoecafe antes de postar;
  - sem nada aprovado para a hora, termina sem erro (não gera e-mail de falha).

Modos: (sem argumento) publica o que está na hora · --teste só confere · --id AAAA-MM-DD publica já esse dia
"""
import json, os, sys, tempfile
from datetime import datetime, timezone

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, '..', 'publicador'))
import publicar  # noqa: E402

MAX_LEGENDA, MAX_HASHTAGS = 2200, 5  # o Instagram aceita até 5 hashtags por post


def pendencias(post):
    p = []
    if not post.get('aprovado'):
        p.append('sem aprovação')
    if not post.get('legenda', '').strip():
        p.append('sem legenda')
    elif len(post['legenda']) > MAX_LEGENDA or post['legenda'].count('#') > MAX_HASHTAGS:
        p.append('legenda fora do limite')
    faltam = publicar.conferir_arquivos(post)
    if faltam:
        p.append('falta ' + ', '.join(os.path.basename(f) for f in faltam))
    return p


def conferir_conta(esperada):
    if not publicar.TOKEN or not publicar.USER:
        raise SystemExit('Faltam os segredos LEO_IG_TOKEN e LEO_IG_USER_ID (Settings → Secrets and variables → Actions).')
    conta = publicar.chamar('GET', publicar.USER, {'fields': 'username'}).get('username')
    if conta != esperada:
        raise SystemExit(f'O token é da conta @{conta}, e não da @{esperada}. Nada foi publicado.')


def main():
    args = sys.argv[1:]
    cal = json.load(open(os.path.join(AQUI, 'calendario.json'), encoding='utf-8'))
    esperada = cal['perfil'].lstrip('@')

    if '--teste' in args:
        publicar.resumo(f'## Calendário da @{esperada}\n')
        publicar.resumo('| Quando | Tirinha | Situação |\n|---|---|---|')
        for p in cal['posts']:
            publicar.resumo(f"| {p['quando'][:16].replace('T', ' ')} | {p['titulo']} | {'; '.join(pendencias(p)) or 'pronta'} |")
        conferir_conta(esperada)
        publicar.resumo(f'\nToken e conta @{esperada}: ok')
        return

    so_id = args[args.index('--id') + 1] if '--id' in args else None
    agora = datetime.now(timezone.utc)
    vez = []
    for p in cal['posts']:
        quando = datetime.fromisoformat(p['quando'])
        if (p['id'] == so_id) if so_id else (quando <= agora <= quando + publicar.JANELA):
            falta = pendencias(p)
            if falta:
                publicar.resumo(f"{p['id']} ({p['titulo']}): não publicada, {'; '.join(falta)}")
                if so_id or p.get('aprovado'):
                    publicar.erros.append(p['id'])
            else:
                vez.append(p)
    if vez:
        conferir_conta(esperada)
        with tempfile.TemporaryDirectory() as tmp:
            json.dump({'posts': vez}, open(os.path.join(tmp, 'calendario.json'), 'w', encoding='utf-8'), ensure_ascii=False)
            publicar.AQUI = tmp
            publicar.main()
    elif not publicar.erros:
        publicar.log('Nada aprovado para publicar agora.')
    if publicar.erros:
        sys.exit(1)


if __name__ == '__main__':
    main()
