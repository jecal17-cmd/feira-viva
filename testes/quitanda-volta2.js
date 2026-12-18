// Quitanda Zen, 2ª volta: ordem da rota, saves antigos, viagem da 1ª para a 2ª volta, visita a feira já passada e nível 2 das melhorias.
// Uso: node testes/quitanda-volta2.js
const {abrir,checador}=require('./dom'), {ok,fim}=checador();
const PASTA='versao-b-quitanda-zen', CHAVE='quitanda-zen-v2';
const espera=ms=>new Promise(r=>setTimeout(r,ms));
const telas="homeOn=true; render(); homeOn=false; render(); for(const n of ['map','turma','up','jogos','help','miss','rec','cfg']){ sheetName=n; renderSheet(); } sheetName=null;";
const semViagem=w=>w.eval('playTrip=(a,b,cb)=>cb();');   // a animação usa medidas de SVG que o navegador falso não tem

(async()=>{
  // 1) ordem da rota
  let a=abrir(PASTA); await espera(30); semViagem(a.w);
  const r1=a.w.eval('JSON.stringify(rota(1))'), r2=a.w.eval('JSON.stringify(rota(2))');
  ok(r1==='[0,1,2,3,4,5,6,7,8,9,10,11]',`rota da 1ª volta errada: ${r1}`);
  ok(r2==='[0,1,12,2,3,13,4,5,14,6,7,8,9,15,10,11]',`rota da 2ª volta errada: ${r2}`);
  ok(a.w.eval('S.rt.v===1&&S.rt.i===0&&fIdx(S.stop)===0'),'jogo novo não começa no 1º mercado');

  // 2) viagem pela 1ª volta inteira até a 2ª
  const visto=[];
  for(let k=0;k<14;k++){ a.w.eval('S.served=goal(S.stop); travel();'); visto.push(a.w.eval('fIdx(S.stop)')); }
  ok(JSON.stringify(visto)==='[1,2,3,4,5,6,7,8,9,10,11,0,1,12]',`ordem das viagens errada: ${JSON.stringify(visto)}`);
  ok(a.w.eval('S.rt.v')===2&&a.w.eval('S.stop')===14,'não chegou à 2ª volta');
  ok(a.w.eval('lines().length')===4&&a.w.eval("lines().includes('ac')"),'Rio Branco não usa as 4 linhas com a nova linha do Acre');
  ok(a.w.eval("castAt(S.stop).some(c=>c.id==='socorro')"),'os personagens de Rio Branco não aparecem nos pedidos');
  ok(a.w.eval('S.novV')===2,'a viagem para a 2ª volta não marcou as novidades como vistas');
  let erro=null; try{ a.w.eval(telas); }catch(e){ erro=e.message; } ok(!erro&&!a.erros.length,`erro nas telas da 2ª volta: ${erro||a.erros[0]}`);

  // 3) nível 2 das melhorias
  ok(a.w.eval("upMax('cap')")===25&&a.w.eval("upMax('spd')")===18,'nível 2 não abriu na 2ª volta');
  ok(a.w.eval('capAt(25)')===45&&a.w.eval('capAt(10)')===30&&a.w.eval('capAt(11)')===31,'tamanho do cesto no nível 2 errado');
  ok(Math.abs(a.w.eval('periodAt(8)-periodAt(18)')-20000)<1,'recarga do nível 2 não tira 2 s por nível');
  a.w.eval("S.up.cap=10; S.up.spd=8; S.coins=1e7; document.body.insertAdjacentHTML('beforeend','<button id=tb data-act=\"buyup:cap\"></button>'); document.getElementById('tb').click();");
  ok(a.w.eval('S.up.cap')===11&&a.w.eval('S.coins')===1e7-5000,'comprar o 1º nível 2 do cesto não funcionou ou não custou 5.000');
  a.w.eval("S.up.cap=25; document.getElementById('tb').click();"); ok(a.w.eval('S.up.cap')===25,'passou do nível máximo do cesto (45)');
  a.w.eval("S.up.cap=20; const it=iapItem('up-cap'); if(it) it.give();");
  ok(a.w.eval('S.up.cap')===20,'melhoria comprada na loja mexeu num nível 2 (a loja vende só até o nível 1)');

  // 4) visita a um mercado já passado: a banca da rota volta igual
  a.w.eval('S.up.cap=10;');
  const antes=a.w.eval('JSON.stringify({b:S.board,o:S.orders.map(o=>o.id),s:S.served,k:Object.keys(S.baskets)})');
  ok(a.w.eval('passadas().has(5)')&&!a.w.eval('passadas().has(12)')&&!a.w.eval('passadas().has(14)'),'lista de mercados para visitar errada');
  a.w.eval('visitar(5)');
  ok(a.w.eval('S.vis&&S.vis.f===5&&fIdx(S.stop)===5'),'a visita não levou ao mercado 6');
  ok(a.w.eval('JSON.stringify(lines())')===a.w.eval('JSON.stringify(FEIRAS[5].lines)'),'a visita não usa as linhas do mercado visitado');
  a.w.eval('S.served=goal(S.stop); travel();'); ok(a.w.eval('S.vis&&S.stop===14'),'deu para viajar no meio de uma visita');
  erro=null; try{ a.w.eval(telas); }catch(e){ erro=e.message; } ok(!erro&&!a.erros.length,`erro nas telas durante a visita: ${erro||a.erros[0]}`);
  const salvoVisita=a.w.eval('save(); localStorage.getItem(KEY)'); a.fechar();

  // reabrir no meio da visita, ganhar o selo e voltar à rota
  let b=abrir(PASTA,{chave:CHAVE,save:salvoVisita}); await espera(30); semViagem(b.w);
  ok(!b.erros.length&&b.w.eval('S.vis&&S.vis.f===5'),`reabrir no meio da visita falhou: ${b.erros[0]||''}`);
  b.w.eval('render(); const o=S.orders[0]; S.served=VIS_GOAL-1; for(const x of o.items){ const i=S.board.findIndex(c=>!c); S.board[i]={l:x.l,n:x.n}; deliver(i,o.id); }');
  ok(b.w.eval('S.served')===20&&b.w.eval('S.selos[5]')===1,`completar a visita não deu o selo (atendidos ${b.w.eval('S.served')}, selos ${b.w.eval('S.selos[5]')})`);
  ok(/voltarrota/.test(b.w.document.getElementById('card').innerHTML+b.w.eval("modalQ.join('')")),'o fim da visita não oferece voltar à rota');
  b.w.eval('modalQ.length=0; closeModal();');
  b.w.eval('voltarRota()');
  ok(!b.w.eval('S.vis'),'não voltou à rota');
  const depois=b.w.eval('JSON.stringify({b:S.board,o:S.orders.map(o=>o.id),s:S.served,k:Object.keys(S.baskets)})');
  ok(depois===antes,'a banca da rota não voltou igual depois da visita');
  ok(b.w.eval('fIdx(S.stop)')===12&&b.w.eval('S.stop')===14,'voltou para o mercado errado');
  b.fechar();

  // 5) saves antigos (sem rota): continuam no mesmo mercado e na mesma volta
  for(const [stop,f,v] of [[0,0,1],[5,5,1],[12,0,2],[17,5,2],[23,11,2],[30,6,3]]){
    let x=abrir(PASTA); await espera(10);
    const velho=x.w.eval(`const s=fresh(500); s.stop=${stop}; delete s.rt; delete s.done; delete s.selos; delete s.novV; JSON.stringify(s)`); x.fechar();
    const y=abrir(PASTA,{chave:CHAVE,save:velho}); await espera(30);
    erro=null; try{ y.w.eval(telas); }catch(e){ erro=e.message; }
    ok(!erro&&!y.erros.length,`save antigo na parada ${stop}: erro ${erro||y.erros[0]}`);
    ok(y.w.eval('fIdx(S.stop)')===f&&y.w.eval('lap(S.stop)')===v,`save antigo na parada ${stop}: foi para o mercado ${y.w.eval('fIdx(S.stop)')+1} na volta ${y.w.eval('lap(S.stop)')} (era ${f+1}, volta ${v})`);
    if(v>=2){ ok(y.w.eval('S.done.length')===12,`save antigo na parada ${stop}: mercados da 1ª volta não ficaram como concluídos`);
      ok(/novas|new markets/i.test(y.w.document.getElementById('homein').textContent)||!y.w.eval('homeOn'),`save antigo na parada ${stop}: sem aviso das feiras novas`); }
    y.fechar(); }
  fim('Quitanda · 2ª volta');
})();
