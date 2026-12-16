// Os dois jogos abrem sem erro, com progresso novo e com o progresso que o próprio jogo salvou.
// Uso: node testes/abrir-jogos.js
const {abrir,checador}=require('./dom'), {ok,fim}=checador();
const espera=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  for(const [pasta,chave,acoes] of [
    ['versao-b-quitanda-zen','quitanda-zen-v2',"render();"],
    ['versao-a-rota-das-feiras','rota-das-feiras-v1',"screen='map'; render(); screen='market'; render(); startPhase(0); render();"]]){
    const a=abrir(pasta); await espera(50);
    let erro=a.erros[0]; if(!erro) try{ a.w.eval(acoes); a.w.eval('save()'); }catch(e){ erro=e.message; }
    ok(!erro&&!a.erros.length,`${pasta}: erro com progresso novo: ${erro||a.erros[0]}`);
    const salvo=a.w.localStorage.getItem(chave); a.fechar();
    ok(!!salvo,`${pasta}: o jogo não salvou o progresso`);
    const b=abrir(pasta,{chave,save:salvo}); await espera(50);
    erro=b.erros[0]; if(!erro) try{ b.w.eval(acoes); }catch(e){ erro=e.message; }
    ok(!erro&&!b.erros.length,`${pasta}: erro ao reabrir com o progresso salvo: ${erro||b.erros[0]}`);
    b.fechar(); }
  fim('Os dois jogos abrem');
})();
