// Teste da variedade dos pedidos da Quitanda Zen (sem navegador).
// Roda o código real de newOrder, tirado do index.html, em 13 paradas e 2 níveis, entregando pedidos ao acaso,
// e confere se as linhas pedidas ficam bem distribuídas. Uso: node testes/pedidos-variedade.js [caminho do index.html]
const fs=require('fs'), vm=require('vm'), path=require('path');
const arq=process.argv[2]||path.join(__dirname,'..','versao-b-quitanda-zen','index.html'), html=fs.readFileSync(arq,'utf8');
const bloco=(ini,fim)=>{ const a=html.indexOf(ini); if(a<0) throw new Error('não achei '+ini); return html.slice(a,html.indexOf(fim,a)+fim.length); };
const regras=html.slice(html.indexOf('/* ===================== REGRAS'),html.indexOf('function tickBaskets('));
const ctx={Math,Date}; vm.createContext(ctx);
vm.runInContext(['let S;','const MAX=8;',bloco('const FEIRAS=[','\n];'),bloco('const CAST=[','\n];'),bloco('const RECIPES=[','\n];'),
  bloco('const pick=',';\n'),bloco('const feira=',';\n'),bloco('const linesAt=',';\n'),bloco('const lines=',';\n'),bloco('const castAt=',';\n'),
  regras,'globalThis.API={newOrder,linesAt,FEIRAS,usar:s=>{S=s;}};'].join('\n'),ctx);
const A=ctx.API, N=20000;

function medir(nivel){
  const r={maior:0,faltam:0,tres:0,mesma:0,m:0};
  for(let s=0;s<=12;s++){
    const ls=A.linesAt(s); if(ls.length<4) continue;              // as 2 primeiras paradas têm só 2 e 3 linhas
    const S={stop:s,level:nivel,recipes:[],nextId:1,orders:[]}; A.usar(S);
    const cnt={}; ls.forEach(l=>cnt[l]=0); let itens=0, faltam=0, tres=0, mesma=0, dois=0;
    for(let i=0;i<4;i++) S.orders.push(A.newOrder());
    for(let k=0;k<N;k++){
      const j=Math.floor(Math.random()*4); S.orders[j].items.forEach(x=>x.done=true);   // entregue: ainda está na lista ao sortear o próximo
      const o=S.orders[j]=A.newOrder(); o.items.forEach(x=>{ cnt[x.l]++; itens++; });
      if(o.items.length===2&&o.rec==null){ dois++; if(o.items[0].l===o.items[1].l) mesma++; }
      faltam+=ls.length-new Set(S.orders.flatMap(p=>p.items.map(x=>x.l))).size;
      const pri={}; S.orders.forEach(p=>pri[p.items[0].l]=(pri[p.items[0].l]||0)+1); if(Math.max(...Object.values(pri))>=3) tres++;
    }
    r.maior+=Math.max(...ls.map(l=>cnt[l]))/itens; r.faltam+=faltam/N; r.tres+=tres/N; r.mesma+=mesma/Math.max(1,dois); r.m++;
  }
  for(const k of ['maior','faltam','tres','mesma']) r[k]/=r.m; return r;
}
let ok=true; const pct=x=>(100*x).toFixed(0)+'%';
for(const nivel of [2,10]){
  const r=medir(nivel);
  console.log(`nível ${nivel}: linha mais pedida ${pct(r.maior)} (ideal 25%) | linhas sem pedido na tela ${r.faltam.toFixed(2)} de 4 | 3+ pedidos começando pela mesma linha ${pct(r.tres)} | pedido de 2 itens com a mesma linha ${pct(r.mesma)}`);
  const falhas=[r.maior>.31&&'linha mais pedida acima de 31%', r.faltam>.35&&'linhas sem pedido acima de 0,35', r.tres>.15&&'3+ pedidos iguais acima de 15%', r.mesma>0&&'pedido de 2 itens repetindo a linha'].filter(Boolean);
  if(falhas.length){ ok=false; console.log('  FALHOU: '+falhas.join('; ')); }
}
console.log(ok?'OK':'FALHOU'); process.exit(ok?0:1);
