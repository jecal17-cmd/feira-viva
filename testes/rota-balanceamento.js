// Balanceamento da Rota das Feiras: o robô simples (rota-robo.js) joga cada fase N vezes e mostra a taxa de vitória
// numa tabela por mercado (fases 1 a 6 e chefe). Não faz parte do npm test (demora alguns minutos).
// Uso: node testes/rota-balanceamento.js [partidas por fase, padrão 300] [primeiro mercado] [último mercado]
const {abrir}=require('./dom'), {instalar}=require('./rota-robo');
const N=+process.argv[2]||300, M0=process.argv[3]!=null?+process.argv[3]:0, M1=process.argv[4]!=null?+process.argv[4]:99;
const x=abrir('versao-a-rota-das-feiras'), w=x.w; instalar(w);
const fases=JSON.parse(w.eval('JSON.stringify(PHASES.map((c,i)=>({i,m:c.ev?-1:mOf(i),boss:!!c.boss,turns:c.turns,name:c.name[0]})))'));
const mercados=JSON.parse(w.eval('JSON.stringify(MARKETS.slice(0,OPEN_M).map(f=>f.c))'));
const linhas=[];
for(let m=Math.max(0,M0);m<=Math.min(M1,mercados.length-1);m++){
  const fs=fases.filter(f=>f.m===m), col=[];
  for(const f of fs){ let v=0, sobra=0, trava=0, why={};
    for(let k=0;k<N;k++){ const r=w.eval(`robo(${f.i})`); if(r.r==='win'){ v++; sobra+=r.left/r.turns; } else if(r.r==='trava') trava++; else why[r.why]=(why[r.why]||0)+1; }
    col.push({f,v:v/N,sobra:v?sobra/v:0,trava,why});
    process.stdout.write('.'); }
  linhas.push({m,nome:mercados[m],col}); }
console.log('\n');
console.log('| Mercado | '+['1','2','3','4','5','6','Chefe'].join(' | ')+' |'); console.log('|---|'+'---|'.repeat(7));
for(const l of linhas) console.log(`| ${l.m+1} · ${l.nome} | `+l.col.map(c=>Math.round(c.v*100)+'%'+(c.trava?' ⚠':'')).join(' | ')+' |');
console.log('\nDetalhe (vitórias · turnos sobrando nas vitórias · derrotas por motivo):');
for(const l of linhas) for(const c of l.col) console.log(`  [${c.f.i}] ${l.nome} · ${c.f.name}: ${Math.round(c.v*100)}% · sobra ${Math.round(c.sobra*100)}% · ${JSON.stringify(c.why)}${c.trava?` · ${c.trava} sem fim`:''}`);
if(x.erros.length) console.log('ERROS: '+x.erros.slice(0,5).join(' | '));
x.fechar();
