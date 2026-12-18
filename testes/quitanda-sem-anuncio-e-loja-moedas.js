// Quitanda Zen: (1) anúncio com prêmio que não carrega ainda entrega o prêmio, respeitando o limite do dia e o intervalo de 30 s;
// (2) itens da Loja comprados com moedas do jogo (caros, acima de 10.000 cada unidade).
// Uso: node testes/quitanda-sem-anuncio-e-loja-moedas.js
const {abrir,checador}=require('./dom'), {ok,fim}=checador();
const PASTA='versao-b-quitanda-zen';
const espera=ms=>new Promise(r=>setTimeout(r,ms));
// AdMob falso que nunca carrega anúncio (como na conta suspensa)
const semAnuncio=w=>{ w.Capacitor={isNativePlatform:()=>true,Plugins:{AdMob:{
  initialize:async()=>{}, requestConsentInfo:async()=>({}), showConsentForm:async()=>{}, showPrivacyOptionsForm:async()=>{},
  prepareRewardVideoAd:async()=>{ throw new Error('sem anúncio'); }, prepareInterstitial:async()=>{ throw new Error('sem anúncio'); },
  addListener:async()=>({remove(){}}), showRewardVideoAd:async()=>{}, showInterstitial:async()=>{} }}}; };
const clica=(w,act)=>{ const b=w.document.createElement('button'); b.dataset.act=act; w.document.body.appendChild(b); b.click(); b.remove(); };

(async()=>{
  // 1) prêmio sem anúncio
  const a=abrir(PASTA,{antes:semAnuncio}); await espera(50);
  ok(a.w.eval('!!AdNet'),'o AdMob falso não foi usado');
  a.w.eval('S.tut=99; S.tutG=99; S.daily.adCharge=0; for(const k in S.baskets) S.baskets[k].c=0;');
  clica(a.w,'adcharge'); await espera(30);
  ok(a.w.eval('S.daily.adCharge')===1,'anúncio que não carregou não contou no limite do dia');
  ok(a.w.eval('Object.values(S.baskets).every(b=>b.c>0)'),'anúncio que não carregou não encheu os cestos');
  ok(/prêmio é seu|reward is yours/.test(a.w.document.getElementById('toast').textContent),'não avisou que o prêmio saiu sem anúncio');
  clica(a.w,'adcharge'); await espera(30);
  ok(a.w.eval('S.daily.adCharge')===1,'deu outro prêmio sem anúncio antes dos 30 s');
  a.w.eval('S.stats.semAd=Date.now()-31000'); clica(a.w,'adcharge'); await espera(30);
  ok(a.w.eval('S.daily.adCharge')===2,'depois de 30 s não deu o prêmio de novo');
  a.w.eval('S.daily.adCharge=AD_MAX; S.stats.semAd=0'); clica(a.w,'adcharge'); await espera(30);
  ok(a.w.eval('S.daily.adCharge')===a.w.eval('AD_MAX'),'passou do limite do dia sem anúncio');
  a.w.eval('S.daily.chest=0; S.stats.semAd=0'); const mag0=a.w.eval('S.boost.mag'); clica(a.w,'chest'); await espera(30);
  ok(a.w.eval('S.daily.chest')===1&&a.w.eval('S.boost.mag')===mag0+1,'baú diário não abriu sem anúncio');
  ok(!a.erros.length,'erro no jogo: '+a.erros[0]); a.fechar();

  // 2) loja com moedas
  const b=abrir(PASTA); await espera(50);
  const itens=b.w.eval('JSON.stringify(SHOP.coinItems)'), lista=JSON.parse(itens);
  ok(lista.length>=4&&lista.some(x=>x[1]==='rec')&&lista.some(x=>x[1]==='mag'),'faltam recargas ou ímãs na loja com moedas');
  ok(lista.every(x=>x[3]/x[2]>10000),'algum item com moedas custa 10.000 ou menos por unidade: '+itens);
  b.w.eval("S.coins=5000; sheetName='shop'; renderSheet();");
  const txt=b.w.document.getElementById('sheet').textContent;
  ok(/12\.000|12,000/.test(txt)&&/moedas do jogo|game coins/.test(txt),'a Loja não mostra os itens com moedas');
  ok(b.w.document.querySelector('[data-act="cbuy:r1"]').disabled,'dá para comprar sem moedas suficientes');
  b.w.eval("S.coins=20000; renderSheet();"); const rec0=b.w.eval('S.boost.rec');
  clica(b.w,'cbuy:r1'); ok(!b.w.document.getElementById('over').hidden,'não pediu confirmação antes de gastar as moedas');
  ok(b.w.eval('S.coins')===20000,'gastou moedas antes de confirmar');
  clica(b.w,'cbuyok:r1');
  ok(b.w.eval('S.coins')===8000&&b.w.eval('S.boost.rec')===rec0+1,'a troca de 12.000 moedas por 1 Recarga não funcionou');
  clica(b.w,'cbuyok:m1');
  ok(b.w.eval('S.coins')===8000,'comprou sem moedas suficientes');
  ok(!b.erros.length,'erro no jogo: '+b.erros[0]); b.fechar();
  fim('Quitanda · prêmio sem anúncio e loja com moedas');
})();
