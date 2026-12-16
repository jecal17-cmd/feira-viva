// Quitanda Zen: compras que trazem "sem anúncios" precisam voltar numa reinstalação ou em outro celular.
// Simula a Google Play com um plugin falso: compra o Kit Quitanda Lendária, reinstala o jogo e restaura.
// Uso: node testes/compras-kit.js
const {abrir,checador}=require('./dom'), {ok,fim}=checador();
const PASTA='versao-b-quitanda-zen', CHAVE='quitanda-zen-v2';
const espera=ms=>new Promise(r=>setTimeout(r,ms));

// Google Play falsa: devolve os preços, a lista de compras do usuário e anota cada conclusão
function playFalsa(compras){
  const log={concluidas:[]};
  const antes=w=>{ w.Capacitor={isNativePlatform:()=>true,Plugins:{Compras:{
    addListener(){},
    produtos:async({ids})=>({itens:ids.map(id=>({id,preco:'R$ 9,90'}))}),
    pendentes:async()=>({compras:compras.slice()}),
    comprar:async()=>({codigo:0}),
    concluir:async c=>{ log.concluidas.push(c); return {codigo:0}; } }}}; };
  return {antes,log};
}
const modoPlay=[["const PAGAMENTO='simulado';","const PAGAMENTO='play';"]];

(async()=>{
  // regra: todo kit com "sem anúncios" é "só 1 vez" (permanente), nos dois jogos
  for(const pasta of [PASTA,'versao-a-rota-das-feiras']){
    const x=abrir(pasta); const ruins=x.w.eval("SHOP.packs.filter(p=>p.noAds&&!p.once).map(p=>p.id)");
    ok(!ruins.length,`${pasta}: kit com sem anúncios que não é só 1 vez: ${ruins.join(', ')}`); x.fechar(); }

  // 1) compra no celular A
  const compra={estado:'comprado',ids:['qz_pack_p4'],token:'tok-p4',reconhecida:false,valida:true,qtd:1};
  let g=playFalsa([]), a=abrir(PASTA,{troca:modoPlay,antes:g.antes}); await espera(50);
  ok(a.w.eval('Compras.modo')==='play','o jogo não entrou no modo Google Play');
  const moedas0=a.w.eval('S.coins');
  a.w.eval('Compras').processar([compra]); await espera(20);
  ok(a.w.eval('S.opts.noAds')===true,'comprar o Kit Quitanda Lendária não tirou os anúncios');
  ok(a.w.eval('S.coins')===moedas0+8000,'o kit não entregou as 8.000 moedas');
  ok(a.w.eval("S.iap.once.includes('p4')"),'o kit não ficou marcado como comprado');
  const c=g.log.concluidas.find(x=>x.token==='tok-p4');
  ok(c&&c.consumir===false,'o kit foi consumido na Google Play (assim ele some numa reinstalação)');
  a.w.eval("sheetName='shop'; renderSheet()");
  ok(/Comprado|Purchased/.test(a.w.document.getElementById('sheet').textContent),'a Loja não mostra o kit como comprado');
  a.fechar();

  // 2) reinstalou (progresso zerado): a Google Play devolve a compra já reconhecida
  g=playFalsa([{...compra,reconhecida:true}]); const b=abrir(PASTA,{troca:modoPlay,antes:g.antes}); await espera(50);
  ok(b.w.eval('S.opts.noAds')===true,'depois de reinstalar, o sem anúncios do kit não voltou sozinho');
  ok(b.w.eval("S.iap.once.includes('p4')"),'depois de reinstalar, o kit não aparece como comprado');
  ok(b.w.eval('S.coins')<8000,'depois de reinstalar, o kit entregou as moedas de novo');
  // 3) botão Restaurar compras (ex.: a conferência ao abrir falhou)
  b.w.eval('S.opts.noAds=false; S.iap.once=[]'); await b.w.eval('Compras.restaurar()'); await espera(20);
  ok(b.w.eval('S.opts.noAds')===true,'Restaurar compras não devolveu o sem anúncios do kit');
  ok(!b.erros.length,'erro no jogo: '+b.erros[0]);
  b.fechar();
  fim('Quitanda · kit com sem anúncios');
})();
