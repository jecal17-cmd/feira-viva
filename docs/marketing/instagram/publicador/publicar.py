#!/usr/bin/env python3
"""Publica no Instagram (@benteviapps) os posts de calendario.json na hora marcada.

Roda pelo GitHub Actions (.github/workflows/instagram.yml) a cada 15 minutos.
Usa a API oficial da Meta (Instagram API com login unificado, graph.facebook.com), sem bibliotecas externas.

Segredos: IG_TOKEN (token da conta) e IG_USER_ID (ID numérico da conta).

Como sabe o que já foi publicado: antes de postar, lê os últimos posts da conta e
compara o começo da legenda. Assim não posta duas vezes, mesmo se você publicar à mão.

Modos:
  python publicar.py              publica o que estiver na hora (até 24 h de atraso)
  python publicar.py --teste      só confere token, conta, arquivos e legendas; não publica
  python publicar.py --id AAAA-MM-DD   publica agora o post desse dia (se ainda não saiu)
"""
import json, os, sys, time, urllib.parse, urllib.request, urllib.error
from datetime import datetime, timedelta, timezone

TOKEN = os.environ.get('IG_TOKEN', '').strip()
# Token do Instagram (começa com IG) usa graph.instagram.com; o de usuário do sistema usa graph.facebook.com.
API = os.environ.get('IG_API') or ('https://graph.instagram.com/v25.0' if TOKEN.startswith('IG') else 'https://graph.facebook.com/v25.0')
AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ_FV = os.path.abspath(os.path.join(AQUI, '..', '..', '..', '..'))  # raiz do feira-viva
REPOS = {'feira-viva': 'jecal17-cmd/feira-viva', 'lerbrincando': 'jecal17-cmd/lerbrincando'}
PAGES = {'feira-viva': 'https://jecal17-cmd.github.io/feira-viva/'}
JANELA = timedelta(hours=24)

USER = os.environ.get('IG_USER_ID', '').strip()
erros = []


def log(msg):
    print(msg, flush=True)


def resumo(msg):
    p = os.environ.get('GITHUB_STEP_SUMMARY')
    if p:
        with open(p, 'a', encoding='utf-8') as f:
            f.write(msg + '\n')
    log(msg)


def chamar(metodo, caminho, params=None, url=None, cabecalhos=None, corpo=None):
    params = dict(params or {})
    alvo = url or f'{API}/{caminho}'
    if url is None:
        params['access_token'] = TOKEN
    dados = None
    if metodo == 'GET':
        if params:
            alvo += '?' + urllib.parse.urlencode(params)
    else:
        dados = corpo if corpo is not None else urllib.parse.urlencode(params).encode()
    req = urllib.request.Request(alvo, data=dados, method=metodo, headers=cabecalhos or {})
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return json.loads(r.read() or b'{}')
    except urllib.error.HTTPError as e:
        texto = e.read().decode(errors='replace')
        try:
            err = json.loads(texto).get('error', {})
        except ValueError:
            err = {'message': texto[:300]}
        if err.get('code') == 190:
            raise SystemExit('TOKEN INVÁLIDO OU VENCIDO: gere outro no painel da Meta e troque o segredo IG_TOKEN.')
        raise RuntimeError(f"{e.code} {err.get('message')} (código {err.get('code')}, sub {err.get('error_subcode')})")


def caminho_local(ref):
    repo, rel = ref.split(':', 1)
    if repo == 'feira-viva':
        return os.path.join(RAIZ_FV, rel)
    return None  # outro repositório: só por URL


def url_raw(ref):
    repo, rel = ref.split(':', 1)
    return f'https://raw.githubusercontent.com/{REPOS[repo]}/main/' + urllib.parse.quote(rel)


def existe_url(u):
    try:
        req = urllib.request.Request(u, method='HEAD')
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status == 200, r.headers.get('Content-Type', '')
    except Exception:
        return False, ''


def url_video(ref):
    """Prefere o GitHub Pages (manda video/mp4); se não houver, usa o raw."""
    repo, rel = ref.split(':', 1)
    if repo in PAGES:
        u = PAGES[repo] + urllib.parse.quote(rel)
        ok, tipo = existe_url(u)
        if ok and tipo.startswith('video/'):
            return u
    return url_raw(ref)


def esperar(container, limite=600):
    fim = time.time() + limite
    while time.time() < fim:
        st = chamar('GET', container, {'fields': 'status_code,status'})
        cod = st.get('status_code')
        if cod == 'FINISHED':
            return
        if cod in ('ERROR', 'EXPIRED'):
            raise RuntimeError(f"mídia recusada pela Meta: {st.get('status')}")
        time.sleep(15)
    raise RuntimeError('a Meta demorou mais de 10 minutos para processar a mídia')


def criar_imagem(ref, carrossel=False):
    p = {'image_url': url_raw(ref)}
    if carrossel:
        p['is_carousel_item'] = 'true'
    return chamar('POST', f'{USER}/media', p)['id']


def criar_reel(post):
    ref = post['midia'][0]
    base = {'media_type': 'REELS', 'caption': post['legenda'], 'share_to_feed': 'true'}
    if post.get('capa'):
        base['cover_url'] = url_raw(post['capa'])
    try:
        cid = chamar('POST', f'{USER}/media', {**base, 'video_url': url_video(ref)})['id']
        esperar(cid)
        return cid
    except RuntimeError as e:
        local = caminho_local(ref)
        if not local or not os.path.exists(local):
            raise
        log(f'  envio por URL falhou ({e}); tentando envio direto do arquivo')
    cid = chamar('POST', f'{USER}/media', {**base, 'upload_type': 'resumable'})['id']
    with open(local, 'rb') as f:
        dados = f.read()
    chamar('POST', None, url=f'https://rupload.facebook.com/ig-api-upload/v25.0/{cid}',
           cabecalhos={'Authorization': f'OAuth {TOKEN}', 'offset': '0', 'file_size': str(len(dados))},
           corpo=dados)
    esperar(cid)
    return cid


def publicar(post):
    tipo = post['tipo']
    if tipo == 'imagem':
        cid = chamar('POST', f'{USER}/media', {'image_url': url_raw(post['midia'][0]), 'caption': post['legenda']})['id']
        esperar(cid, 180)
    elif tipo == 'carrossel':
        filhos = [criar_imagem(r, True) for r in post['midia']]
        for f in filhos:
            esperar(f, 180)
        cid = chamar('POST', f'{USER}/media', {'media_type': 'CAROUSEL', 'children': ','.join(filhos), 'caption': post['legenda']})['id']
        esperar(cid, 180)
    elif tipo == 'reel':
        cid = criar_reel(post)
    else:
        raise RuntimeError(f'tipo desconhecido: {tipo}')
    mid = chamar('POST', f'{USER}/media_publish', {'creation_id': cid})['id']
    info = chamar('GET', mid, {'fields': 'permalink'})
    return info.get('permalink', mid)


def chave(legenda):
    return ' '.join((legenda or '').split())[:60]


def ja_publicadas():
    r = chamar('GET', f'{USER}/media', {'fields': 'caption,timestamp', 'limit': '50'})
    return {chave(m.get('caption')) for m in r.get('data', [])}


def conferir_arquivos(post):
    faltam = []
    for ref in post['midia'] + ([post['capa']] if post.get('capa') else []):
        local = caminho_local(ref)
        ok = os.path.exists(local) if local else existe_url(url_raw(ref))[0]
        if not ok:
            faltam.append(ref.split(':', 1)[1])
    return faltam


def main():
    args = sys.argv[1:]
    teste = '--teste' in args
    so_id = args[args.index('--id') + 1] if '--id' in args else None
    cal = json.load(open(os.path.join(AQUI, 'calendario.json'), encoding='utf-8'))
    agora = datetime.now(timezone.utc)

    if not TOKEN or not USER:
        raise SystemExit('Faltam os segredos IG_TOKEN e IG_USER_ID (Settings → Secrets and variables → Actions).')
    conta = chamar('GET', USER, {'fields': 'username,media_count'})
    log(f"Conta: @{conta.get('username')} ({conta.get('media_count')} posts)")

    if teste:
        resumo(f"## Teste do publicador · @{conta.get('username')}\n")
        resumo('| Quando | Tipo | Arquivos | Legenda |\n|---|---|---|---|')
        for p in cal['posts']:
            faltam = conferir_arquivos(p)
            leg = 'ok' if len(p['legenda']) <= 2200 and p['legenda'].count('#') <= 30 else 'longa demais'
            resumo(f"| {p['quando'][:16].replace('T', ' ')} | {p['tipo']} | {'faltam: ' + ', '.join(faltam) if faltam else 'ok'} | {leg} |")
        lim = chamar('GET', f'{USER}/content_publishing_limit', {'fields': 'quota_usage,config'})
        resumo(f"\nCota de publicação: {json.dumps(lim.get('data', lim), ensure_ascii=False)}")
        return

    feitas = ja_publicadas()
    for p in cal['posts']:
        quando = datetime.fromisoformat(p['quando'])
        if so_id:
            if p['id'] != so_id:
                continue
        elif not (quando <= agora <= quando + JANELA):
            continue
        if chave(p['legenda']) in feitas:
            log(f"{p['id']}: já está no perfil, pulando")
            continue
        faltam = conferir_arquivos(p)
        if faltam:
            erros.append(f"{p['id']} ({p['tipo']}): falta o arquivo {', '.join(faltam)}. Envie para o repositório e rode o workflow com o id {p['id']}.")
            continue
        log(f"{p['id']}: publicando {p['tipo']}…")
        try:
            link = publicar(p)
            resumo(f"Publicado {p['id']} ({p['app']}): {link}")
        except RuntimeError as e:
            erros.append(f"{p['id']}: {e}")
    if erros:
        for e in erros:
            resumo(f'ERRO: {e}')
        sys.exit(1)  # o GitHub manda e-mail quando a execução falha


if __name__ == '__main__':
    main()
