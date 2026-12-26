// Roda todos os testes da pasta testes/ e mostra um resumo. Sai com erro se algum falhar (assim o GitHub marca em vermelho).
// Uso: cd testes && npm ci && npm test
const {spawnSync}=require('child_process'), path=require('path');
const TESTES=['abrir-jogos.js','pedidos-variedade.js','compras-kit.js','rota-save.js','rota-ultimo-cesto.js','rota-mercados.js','quitanda-volta2.js','quitanda-sem-anuncio-e-loja-moedas.js','mais-jogos.js'];
let falhou=[];
for(const t of TESTES){
  console.log(`\n=== ${t}`);
  const r=spawnSync(process.execPath,[path.join(__dirname,t)],{stdio:'inherit',timeout:10*60*1000});
  if(r.status!==0) falhou.push(t); }
console.log('\n'+(falhou.length?`FALHARAM ${falhou.length} de ${TESTES.length}: ${falhou.join(', ')}`:`Todos os ${TESTES.length} testes passaram`));
process.exit(falhou.length?1:0);
