// Rota das Feiras: um progresso salvo (ou um código de troca de aparelho) com campos faltando, nulos ou de outro tipo
// não pode quebrar o jogo. Abre o jogo com cada campo estragado e joga um pouco: mapa, mercado e a primeira fase.
// Uso: node testes/rota-save.js
const {abrir,checador}=require('./dom'), {ok,fim}=checador();
const PASTA='versao-a-rota-das-feiras', CHAVE='rota-das-feiras-v1';
const jogar="screen='map'; render(); screen='market'; render(); startPhase(0); render(); spawn(P.cfg.lines[0]); render(); screen='home'; P=null; render();";

let r=abrir(PASTA); ok(!r.erros.length,'jogo novo abriu com erro: '+r.erros[0]);
const cheio=JSON.parse(JSON.stringify(r.w.eval('S'))); r.fechar();
cheio.best={0:3,1:2}; cheio.cards=[0]; cheio.coins=345;

const estragos=[['sem o campo',d=>undefined],['nulo',d=>null],['texto',d=>'x'],['número',d=>7]];
for(const k of Object.keys(cheio)){ if(k==='v') continue;
  for(const [nome,f] of estragos){
    const d=JSON.parse(JSON.stringify(cheio)); const v=f(d); if(v===undefined) delete d[k]; else d[k]=v;
    const x=abrir(PASTA,{chave:CHAVE,save:d}); let erro=x.erros[0];
    if(!erro) try{ x.w.eval(jogar); }catch(e){ erro='ao jogar: '+e.message; }
    if(!erro&&x.erros.length) erro=x.erros[0];
    ok(!erro,`campo "${k}" ${nome}: ${erro}`);
    x.fechar(); } }

// o que já existe fica como está
r=abrir(PASTA,{chave:CHAVE,save:(()=>{ const d=JSON.parse(JSON.stringify(cheio)); delete d.tools.toldo; delete d.stats; return d; })()});
const S=r.w.eval('S');
ok(S.coins===345&&S.best[0]===3&&S.cards.length===1,'completar o save mudou o que já existia');
ok(S.tools.toldo===0&&S.tools.hammer===cheio.tools.hammer,'ferramenta faltando não voltou ao padrão');
r.fechar();

// save antigo, sem sealUse e com o Selo desligado: continua desligado
r=abrir(PASTA,{chave:CHAVE,save:(()=>{ const d=JSON.parse(JSON.stringify(cheio)); delete d.sealUse; d.sealOn=false; return d; })()});
ok(r.w.eval('S.sealUse[0]')===false,'save antigo com o Selo desligado voltou ligado'); r.fechar();

// código de troca de aparelho feito de um progresso incompleto
(async()=>{
  const x=abrir(PASTA);
  const cod=await x.w.eval("(()=>{ S.coins=222; S.best={0:1}; delete S.selo5; delete S.cards; delete S.seen; return saveCode(); })()");
  let d=null; try{ d=await x.w.eval('readCode')(cod); }catch(e){ ok(false,'código de troca recusado: '+e); }
  if(d){ ok(d.coins===222&&d.best[0]===1,'código de troca perdeu moedas ou estrelas');
    ok(Array.isArray(d.cards)&&d.selo5&&d.seen,'código de troca não foi completado'); }
  let ruim=false; try{ await x.w.eval('readCode')('RF0-abc-zzzz'); }catch(e){ ruim=true; }
  ok(ruim,'código inválido foi aceito');
  x.fechar(); fim('Rota · save incompleto');
})();
