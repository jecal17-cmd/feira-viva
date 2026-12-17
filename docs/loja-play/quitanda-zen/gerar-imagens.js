// Gera as mídias da página da Play Store da Quitanda Zen (pt-BR e en-US):
//   - 8 capturas de tela 1080 x 1920 (jogo real, modo de publicação, com a arte atual)
//   - gráfico de destaque 1024 x 500 (normal e de Natal)
//   - ícone 512 x 512 (cópia de docs/arte/icones/quitanda-512.png)
// Uso, na raiz do repositório (precisa do Playwright com o Chromium):
//   node docs/loja-play/quitanda-zen/gerar-imagens.js
const { chromium } = require('playwright');
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process');
const RAIZ = path.resolve(__dirname, '..', '..', '..');
const OUT = __dirname + '/';
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'quitanda-capturas-')) + '/';
execFileSync('node', [path.join(RAIZ, 'app-android/scripts/copy-web.js')], { env: { ...process.env, PUBLICACAO: '1', VERSAO: '1.2.2' }, stdio: 'inherit' });
const JOGO = path.join(RAIZ, 'app-android/www/index.html');
const NATAL = '&evento=natal26&evdia=2026-12-24';
const FORA = '&evdia=2026-11-20';   // dia sem evento: as capturas normais saem sem a janela nem os enfeites do Natal
const URL = (l, extra) => 'file://' + JOGO + '?intro=0&lang=' + l + (extra || '');
const ARTE = path.join(RAIZ, 'docs/arte'), JOGO_DIR = path.join(RAIZ, 'versao-b-quitanda-zen');

// Estado de jogo avançado: nível 14, tutorial concluído, na parada pedida (4 = Mercado Central de Fortaleza).
function setup(stop){
  const s=fresh(0), now=Date.now(); S=s; completa();
  s.stop=stop; s.level=14; s.xp=Math.round(need(14)*.62); s.coins=3280; s.served=24; s.goalSeen=true;
  s.tut=4; s.newsDay=today(); s.encHint=1; s.giftDay=today(); s.streak=4; s.decor=[0,1,2,3,4,5]; s.exp=1; s.cols=6; s.rows=8;
  s.up={far:3,cap:2,spd:2}; s.recipes=[0,1,2,3,4];
  CAST.forEach((c,i)=>{ if(i<14) s.friends[c.id]={h:6+i*3,lv:1+(i%4)}; });
  s.stats.merges=1840; s.stats.items=2310; s.stats.orders=420; s.stats.first=now-864e5*5;
  s.baskets={}; linesAt(stop).forEach((k,i)=>s.baskets[k]={c:[8,5,10,6][i],t:now});
  S.board=Array(s.cols*s.rows).fill(null);
  for(let tent=0;tent<2000;tent++){ S.orders=[]; while(S.orders.length<4) S.orders.push(newOrder());   // 4 fregueses diferentes
    if(new Set(S.orders.map(o=>o.who)).size===4) break; }
  S.orders.forEach((o,i)=>{ if(i>0) delete o.rush; });   // no máximo um pedido relâmpago (o primeiro), para a tela ficar calma
  const ls=linesAt(stop), cells=[...Array(S.board.length).keys()];
  const put=(it)=>{ const i=cells.splice(Math.floor(Math.random()*cells.length),1)[0]; S.board[i]=it; };
  S.orders.slice(0,2).forEach(o=>o.items.forEach(x=>put({l:x.l,n:x.n})));   // os dois primeiros pedidos ficam prontos (borda verde)
  const lv=[1,1,1,2,2,2,3,3,3,4,4,5,5,6,2,3,1,4];
  for(let k=0;k<39-S.orders.slice(0,2).reduce((a,o)=>a+o.items.length,0);k++) put({l:ls[k%ls.length],n:lv[k%lv.length]});
  for(const l of Object.keys(LINES)) for(let j=1;j<=5;j++) S.seen[l+j]=2;
  S.board.forEach(x=>{ if(x) S.seen[x.l+x.n]=2; });
  S.missions.forEach((m,i)=>{ if(m) m.p=Math.min(m.goal,Math.round(m.goal*[1,.6,.3][i])); });
  modalQ=[]; closeModal(); homeOn=false; render(); fit();
}
const CAP={
 pt:[['tabuleiro','Junte itens iguais e atenda a freguesia'],['inicio','Sem derrota: jogue no seu ritmo'],['mapa','Viaje por 12 mercados do Brasil'],
     ['turma','Faça amizade com a Turma da Feira'],['receitas','Descubra receitas e ingredientes do Brasil'],['melhorias','Melhore e decore a sua banca'],
     ['natal','Eventos com prêmios que ficam para sempre'],['mercados','Cada mercado tem a sua paisagem e a sua música']],
 en:[['tabuleiro','Merge matching items and serve your customers'],['inicio','No losing: play at your own pace'],['mapa','Travel to 12 markets across Brazil'],
     ['turma','Befriend the market crew'],['receitas','Discover Brazilian recipes and ingredients'],['melhorias','Upgrade and decorate your stall'],
     ['natal','Events with prizes you keep forever'],['mercados','Every market has its own scenery and music']]};
const dataUrl=f=>{ const ext=path.extname(f).slice(1).replace('jpg','jpeg'); return `data:image/${ext};base64,`+fs.readFileSync(f).toString('base64'); };
const font='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@700;800&family=Nunito:wght@800&display=swap">';

(async () => {
  const b = await chromium.launch();
  for (const lang of ['pt', 'en']) {
    const abre = async (extra, stop) => {
      const p = await b.newPage({viewport:{width:360,height:640},deviceScaleFactor:3});
      p.on('pageerror',e=>console.log('ERR',e.message));
      await p.goto(URL(lang, extra)); await p.waitForTimeout(1500);
      await p.evaluate(`(${setup})(${stop})`); await p.waitForTimeout(700);
      return p;
    };
    const shot=async (p,n)=>{ await p.waitForTimeout(700); await p.screenshot({path:TMP+`${lang}-${n}.png`}); };
    const folha=async (p,n,antes)=>{ await p.evaluate(([n,antes])=>{ if(antes) eval(antes); sheetName=n; document.getElementById('sheet').hidden=false; renderSheet(); document.getElementById('sheet').scrollTop=0; },[n,antes||'']); };

    let p = await abre(FORA, 4);
    await shot(p,'tabuleiro');
    await p.evaluate(()=>{ homeOn=true; render(); }); await shot(p,'inicio');
    await p.evaluate(()=>{ homeOn=false; render(); });
    await folha(p,'map'); await shot(p,'mapa');
    await folha(p,'turma'); await shot(p,'turma');
    await folha(p,'rec',"recTab='ing'"); await shot(p,'receitas');
    await folha(p,'up'); await shot(p,'melhorias');
    await p.close();

    p = await abre(NATAL, 4);   // evento de Natal, como no dia 24/12
    await p.evaluate(()=>{ evPopup(); }); await shot(p,'natal');
    await p.close();

    p = await abre(FORA, 2);      // feira concluída em Salvador: convite para viajar ao Mercado de São José (Recife), com a arte do mercado
    await p.evaluate(()=>{ S.served=goal(S.stop); render(); travelAsk(); }); await shot(p,'mercados');
    await p.close();
  }

  // Molduras das capturas (toldo, legenda e celular)
  const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
  for(const [lang,dir] of [['pt','pt-BR'],['en','en-US']]){
    const pasta=`${OUT}${dir}/capturas/`; fs.rmSync(pasta,{recursive:true,force:true}); fs.mkdirSync(pasta,{recursive:true});
    for(const [i,[n,cap]] of CAP[lang].entries()){
      await p.setContent(`<html><head>${font}<style>
        body{margin:0;width:1080px;height:1920px;background:linear-gradient(170deg,#3E9B5F,#1F6E4C);font-family:'Baloo 2',sans-serif;overflow:hidden;position:relative}
        .aw{position:absolute;top:0;left:0;right:0;height:70px;background:repeating-linear-gradient(90deg,#E4573D 0 90px,#FFF6E6 90px 180px);border-radius:0 0 36px 36px}
        h1{position:absolute;top:110px;left:70px;right:70px;margin:0;color:#fff;font-size:82px;line-height:1.02;text-align:center;text-shadow:0 4px 0 rgba(0,0,0,.18)}
        img{position:absolute;left:50%;transform:translateX(-50%);top:390px;width:840px;border-radius:44px;box-shadow:0 30px 70px rgba(0,0,0,.35);border:10px solid #10342A}
      </style></head><body><div class="aw"></div><h1>${cap}</h1><img src="${dataUrl(TMP+lang+'-'+n+'.png')}"></body></html>`,{waitUntil:'networkidle'});
      await p.waitForTimeout(300);
      await p.screenshot({path:`${pasta}${i+1}-${n}.png`});
    }
  }

  // Gráfico de destaque 1024 x 500: mercado pintado ao fundo, Seu Zé, itens em 3D e o nome à esquerda
  await p.setViewportSize({width:1024,height:500});
  const it=n=>dataUrl(path.join(ARTE,'itens',n+'.png'));
  const TXT={pt:['Quitanda Zen','Junte, entregue e viaje pelas feiras do Brasil'],en:['Quitanda','Merge Across Brazil']};
  const VAR=[
    {arq:'grafico-destaque-1024x500.png', fundo:dataUrl(path.join(JOGO_DIR,'mercados/01-ver-o-peso-belem.webp')), pos:'center 40%', itens:['fr-1','fr-4','fr-8','do-4'], luzes:false},
    {arq:'grafico-destaque-natal-1024x500.png', fundo:dataUrl(path.join(JOGO_DIR,'mercados/natal.webp')), pos:'center 62%', itens:['ev-farofa','nt-3','nt-4','ev-gorro'], luzes:true}];
  for(const [lang,dir] of [['pt','pt-BR'],['en','en-US']]) for(const v of VAR){
    const [t1,t2]=TXT[lang], arco=[[560,330,92],[622,228,104],[694,138,114],[786,60,118]];
    await p.setContent(`<html><head>${font}<style>
      body{margin:0;width:1024px;height:500px;overflow:hidden;position:relative;font-family:'Baloo 2'}
      .bg{position:absolute;inset:0;background:url(${v.fundo}) ${v.pos}/cover}
      .vel{position:absolute;inset:0;background:linear-gradient(90deg,rgba(26,94,66,.97) 0%,rgba(42,143,99,.9) 38%,rgba(42,143,99,.25) 62%,rgba(0,0,0,0) 80%)}
      .aw{position:absolute;top:0;left:0;right:0;height:46px;background:repeating-linear-gradient(90deg,#E4573D 0 64px,#FFF6E6 64px 128px);border-radius:0 0 26px 26px;box-shadow:0 6px 14px rgba(0,0,0,.25)}
      .ze{position:absolute;right:-6px;bottom:-14px;width:330px;filter:drop-shadow(0 12px 22px rgba(0,0,0,.4))}
      .it{position:absolute;filter:drop-shadow(0 10px 14px rgba(0,0,0,.35))}
      .sp{position:absolute;color:#FFE79A;font-size:30px;text-shadow:0 0 10px #fff}
      .ic{position:absolute;left:60px;top:92px;width:92px;height:92px;border-radius:22px;box-shadow:0 8px 20px rgba(0,0,0,.3)}
      .tx{position:absolute;left:60px;top:196px;width:470px;color:#fff}
      h1{font-weight:800;font-size:${lang==='pt'?88:100}px;line-height:.95;margin:0;text-shadow:0 5px 0 #1D4A3F}
      p{font-weight:700;font-size:${lang==='pt'?32:42}px;line-height:1.12;margin:14px 0 0;color:#FFF6D9;text-shadow:0 2px 0 rgba(0,0,0,.25)}
      .luz{position:absolute;top:44px;left:0;right:0;height:30px;background:radial-gradient(circle,#FFD54A 0 5px,transparent 6px) 0 0/48px 30px,radial-gradient(circle,#FF6B5B 0 5px,transparent 6px) 24px 8px/48px 30px;filter:drop-shadow(0 0 6px #FFE79A)}
    </style></head><body><div class="bg"></div><div class="vel"></div>
      ${arco.map(([x,y,s],i)=>`<img class="it" src="${it(v.itens[i])}" style="left:${x-s/2}px;top:${y}px;width:${s}px">`).join('')}
      <span class="sp" style="left:596px;top:300px">✦</span><span class="sp" style="left:668px;top:200px">✦</span><span class="sp" style="left:748px;top:112px">✦</span>
      <img class="ze" src="${dataUrl(path.join(ARTE,'personagens/ze.png'))}">
      <div class="aw"></div>${v.luzes?'<div class="luz"></div>':''}
      <img class="ic" src="${dataUrl(path.join(ARTE,'icones/quitanda-512.png'))}">
      <div class="tx"><h1>${t1}</h1><p>${t2}</p></div></body></html>`,{waitUntil:'networkidle'});
    await p.waitForTimeout(400);
    await p.screenshot({path:`${OUT}${dir}/${v.arq}`});
  }
  await b.close();
  fs.copyFileSync(path.join(ARTE,'icones/quitanda-512.png'), OUT+'icone-512.png');
  execFileSync('node', [path.join(RAIZ, 'app-android/scripts/copy-web.js')], { stdio: 'inherit' });   // volta o www ao normal
})();
