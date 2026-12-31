// Painel "Mais jogos da Bentevi Apps" nos dois jogos: abre nos dois idiomas, todo jogo tem imagem, e o app Android leva a pasta jogos/.
// Uso: node testes/mais-jogos.js
const fs=require('fs'), path=require('path'), {abrir,checador}=require('./dom'), {ok,fim}=checador(), RAIZ=path.join(__dirname,'..');
const NOVOS=['vertente','cobertura','correnteza'];
(async()=>{
  for(const [pasta,app,abre] of [['versao-b-quitanda-zen','app-android','nav:jogos'],['versao-a-rota-das-feiras','app-android-rota','sheet:jogos']]){
    const a=abrir(pasta); await new Promise(r=>setTimeout(r,60));
    const ids=JSON.parse(a.w.eval('JSON.stringify(JOGOS.map(j=>j.id))'));
    ok(NOVOS.every(id=>ids.includes(id)),`${pasta}: falta um dos jogos de lógica no painel`);
    ok(new Set(ids).size===ids.length,`${pasta}: jogo repetido no painel`);
    for(const id of ids) ok(fs.existsSync(path.join(RAIZ,pasta,'jogos',id+'.webp')),`${pasta}: sem a imagem jogos/${id}.webp`);
    ok(fs.readFileSync(path.join(RAIZ,app,'scripts/copy-web.js'),'utf8').includes("'jogos'"),`${app}: copy-web.js não leva a pasta jogos/`);
    for(const l of ['pt','en']){
      a.w.eval(`document.querySelector('[data-act="lang:${l}"]').click()`);
      a.w.eval(`document.querySelector('[data-act="${abre}"]').click()`);
      const cards=[...a.w.document.querySelectorAll('#sheetin .jogo')];
      ok(cards.length===ids.length&&cards.every(c=>c.querySelector('p').textContent.trim().length>20&&!/undefined/.test(c.textContent)),`${pasta} (${l}): painel incompleto`);
      a.w.eval(`document.querySelector('#sheetin header [data-act]').click()`);
    }
    ok(!a.erros.length,`${pasta}: ${a.erros[0]}`); a.fechar();
  }
  fim('Mais jogos');
})();
