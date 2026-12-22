// Robô simples da Rota das Feiras: joga uma fase até o fim, sem ferramentas, selos nem Despensa.
// Entrega o que algum pedido quer, junta o que ajuda os pedidos e a meta (e perto dos obstáculos quando a meta é limpar),
// e colhe no cesto a linha que mais falta (para os pedidos e para a meta de criar item). Não foge do sol nem da geada e ignora rodas, vento e trilhos.
// Serve para comparar fases entre si (seção 3.19 do design), não para dizer a dificuldade real para uma pessoa.
// Uso: const {instalar}=require('./rota-robo'); instalar(w); w.eval('robo(32)') → {r:'win'|'lose'|'trava',left,turns}
// robo(i,lim,true) joga com os Selos e ferramentas que já estiverem no save (S.selos, S.tools).
const CODIGO=`
function robo(i,lim,comSelos){
  quiet=true; obsQ=[]; if(!comSelos){ S.selos=[]; S.tools={hammer:0,pot:0,turns:0,toldo:0}; } startPhase(i); lim=lim||3000;
  const quer=()=>{ const w=[]; for(const o of P.orders){ if(o.flor){ const x=florNow(o); if(x) w.push(x); } else for(const x of o.items) if(!x.done) w.push(x); } return w; };
  const solto=k=>{ const x=P.board[k]; return isItem(x)&&!x.m&&!preso(k); };
  const obsAo=k=>nbrs(k).filter(j=>P.board[j]&&P.board[j].o).length;
  for(let passo=0;!P.over&&passo<lim;passo++){
    // 1) entrega, se conta para a meta (pedidos, Dadá, encomenda) ou se o item não serve para a meta de criar item
    const mk=P.goals.filter(g=>g.t==='make'&&!goalDone(g)), pede=P.goals.some(g=>(g.t==='orders'||g.t==='dada'||g.t==='flor')&&!goalDone(g));
    let k=P.board.findIndex((x,j)=>solto(j)&&(pede||!mk.some(g=>g.l===x.l&&x.n<g.lv))&&P.orders.some(o=>matches(o,x)));
    if(k>=0){ deliver(k); continue; }
    const w=quer().filter(y=>pede||!mk.some(g=>g.l===y.l)), limpa=P.goals.some(g=>g.t==='clear'&&!goalDone(g));
    const livres=P.board.filter((x,j)=>free(j)).length, semTurno=P.used>=P.turns;
    // 2) item de nível 5 que ninguém quer vai para o Selo (libera a casa)
    k=P.board.findIndex((x,j)=>solto(j)&&x.n===MAX&&!w.some(y=>y.l===x.l&&y.n===MAX));
    if(k>=0&&(livres<6||semTurno)){ deliverSeal(k); continue; }
    // 3) fusão
    let melhor=null, nota=0;
    for(let a=0;a<P.board.length;a++){ if(!solto(a)) continue; const A=P.board[a];
      for(let b=a+1;b<P.board.length;b++){ if(!solto(b)||!canMerge(A,P.board[b])) continue;
        const ob=Math.max(obsAo(a),obsAo(b));
        let s=w.some(y=>y.l===A.l&&y.n>A.n)?4:mk.some(g=>g.l===A.l&&g.lv>A.n)?3:limpa&&ob?2:livres<10||semTurno?1:0;
        if(s>0) s+=ob*.1-A.n*.01;
        if(s>nota){ nota=s; melhor=obsAo(a)>=obsAo(b)?[b,a]:[a,b]; } } }
    if(melhor){ merge(melhor[0],melhor[1]); continue; }
    if(semTurno){ lose('turns'); break; }                             // nada útil sem turnos: Encerrar fase
    if(!livres){ if(!P.over) lose('stuck'); break; }
    // 4) cesto: a linha que mais falta para os pedidos (soma em níveis 1), senão a da meta, senão qualquer uma da fase
    const falta={};
    for(const y of w){ const tem=P.board.reduce((s,x,j)=>s+(solto(j)&&x.l===y.l&&x.n<=y.n?2**(x.n-1):0),0); const d=2**(y.n-1)-tem; if(d>0) falta[y.l]=(falta[y.l]||0)+d; }
    for(const g of mk){ const tem=P.board.reduce((s,x,j)=>s+(solto(j)&&x.l===g.l&&x.n<g.lv?2**(x.n-1):0),0); const d=2**(g.lv-1)-tem; if(d>0) falta[g.l]=(falta[g.l]||0)+d*.75; }
    let l=Object.keys(falta).sort((p,q)=>falta[q]-falta[p])[0];
    if(!l) l=pick(P.cfg.lines);
    spawn(l);
  }
  const r=P.over==='win'?'win':P.over?'lose':'trava'; return {r,left:P.turns-P.used,turns:P.turns,why:P.why};
}`;
function instalar(w){ w.eval(CODIGO); }
module.exports={instalar,CODIGO};
