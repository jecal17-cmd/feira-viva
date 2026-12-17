// Robô de balanceamento da Rota das Feiras (não faz parte do "npm test": é lento). Joga cada fase N vezes e mostra a taxa de vitória.
// Uso: node robo-rota.js [mercado] [N]     ex.: node robo-rota.js 4 400   (4 = Fortaleza)
// Joga como um iniciante cuidadoso: entrega o que dá, tira itens grandes do sol, junta só o que os pedidos e a meta pedem
// (ou qualquer par, quando falta espaço) e colhe a linha que falta. Não usa ferramentas, selos nem Despensa e ignora vento e rodas.
const {abrir}=require('./dom');
const m=+(process.argv[2]||4), N=+(process.argv[3]||300);
const {w,erros}=abrir('versao-a-rota-das-feiras',{chave:'rota-das-feiras-v1'});
const E=s=>w.eval(s);
E('quiet=true; Math.random');
const fases=E(`phasesOf(${m})`);
function passo(){
  return E(`(()=>{
    const b=P.board, need={}, mk=P.goals.find(g=>g.t==='make'&&!goalDone(g));
    P.orders.forEach(o=>{ const xs=o.flor?[florNow(o)].filter(Boolean):o.items.filter(x=>!x.done); xs.forEach(x=>{ need[x.l]=Math.max(need[x.l]||0,x.n); }); });
    if(mk) need[mk.l]=Math.max(need[mk.l]||0,mk.lv);
    for(let i=0;i<b.length;i++){ const x=b[i]; if(isItem(x)&&!x.m&&!flooded(i)&&P.orders.some(o=>matches(o,x))){ deliver(i); return 1; } }
    if(P.cfg.sun) for(let i=0;i<b.length;i++){ const x=b[i]; if(isItem(x)&&sunny(i)&&x.n>=SUN_LV&&heatLeft(x)<=2){ for(let j=0;j<b.length;j++) if(i!==j&&canMerge(x,b[j])&&!flooded(j)){ if(merge(i,j)) return 1; } } }
    let best=null;
    for(let i=0;i<b.length;i++){ const x=b[i]; if(!isItem(x)||flooded(i)) continue;
      if(!(x.n<(need[x.l]||0))) continue;
      for(let j=0;j<b.length;j++) if(i!==j&&!flooded(j)&&canMerge(x,b[j])){ if(!best||x.n>best[2]) best=[i,j,x.n]; } }
    if(best){ if(merge(best[0],best[1])) return 1; }
    const livres=b.filter((x,i)=>free(i)).length;
    if(livres<=2||P.used>=P.turns){ for(let i=0;i<b.length;i++){ const x=b[i]; if(!isItem(x)||flooded(i)) continue; for(let j=0;j<b.length;j++) if(i!==j&&!flooded(j)&&canMerge(x,b[j])){ if(merge(i,j)) return 1; } } }
    if(P.used>=P.turns){ lose('turns'); return 0; }
    if(!livres){ if(!P.over) lose('stuck'); return 0; }
    const tem=new Set(b.filter(isItem).map(x=>x.l)), ls=P.cfg.lines;
    let l=ls.find(k=>need[k]&&!tem.has(k))||Object.keys(need).filter(k=>ls.includes(k)).sort(()=>Math.random()-.5)[0]||pick(ls);
    spawn(l); return 1; })()`);
}
const linha=[];
for(const i of fases){ let v=0;
  for(let k=0;k<N;k++){ E(`startPhase(${i})`); let g=0; while(!E('P.over')&&g++<400) passo(); if(E('P.over')==='win') v++; }
  linha.push(`${E(`ptitle(${i})`)}: ${Math.round(v/N*100)}%`); }
console.log(linha.join('\n')); if(erros.length) console.log('ERROS:',[...new Set(erros)].slice(0,10));
process.exit(0);
