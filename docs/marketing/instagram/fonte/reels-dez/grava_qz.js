// node grava_qz.js r1|r2  -> raw/<tipo>.webm + raw/<tipo>.json (marcas de tempo)
const {chromium}=require('playwright'); const fs=require('fs'), path=require('path');
// Caminhos a partir deste arquivo (antes fixos em /home/claude). Grava em raw/ ao lado deste script.
const RAW=path.join(__dirname,'raw'); fs.mkdirSync(RAW,{recursive:true});
const JOGO='file:///'+path.resolve(__dirname,'../../../../../versao-b-quitanda-zen/index.html').replace(/\\/g,'/').replace(/^\/+/,'');
const tipo=process.argv[2];
(async()=>{ const b=await chromium.launch();
 const ctx=await b.newContext({viewport:{width:1080,height:1920},recordVideo:{dir:path.join(RAW,'tmp-'+tipo),size:{width:1080,height:1920}}});
 await ctx.addInitScript(()=>{ try{localStorage.clear()}catch(e){} document.addEventListener('DOMContentLoaded',()=>{ document.documentElement.style.zoom='3'; }); });
 const t0=Date.now(), M={}; const mark=k=>{ M[k]=(Date.now()-t0)/1000; };
 const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto(JOGO+'?intro=0&lang=pt&evdia=2026-11-20');   // dia sem evento: sem a janela do Natal await p.waitForTimeout(600);
 await p.evaluate(tipo=>{ S.tut=9; S.level=6; S.coins=1240; S.stop=0; S.served=tipo==='r1'?29:18; S.goalSeen=true; S.giftDay=today(); S.newsDay=today(); maybeInter=()=>{}; homeOn=false;
   const n=S.board.length;
   if(tipo==='r2'){ const lay={9:1,21:1,15:2,26:3,20:4,8:5,14:6,27:7}; const R=['pe','te','be']; S.board=S.board.map((x,i)=>lay[i]?{l:'fr',n:lay[i]}:(Math.random()<.55?{l:R[(i*7)%3],n:1+((i*5)%4)}:null)); }
   else { const L=['fr','pe','te','be']; const pat=[[0,1],[0,1],[0,2],[0,3],[0,4],[1,2],[1,2],[2,2],[2,2],[3,1],[3,1],[1,1],[1,1],[2,3],[3,2],[3,2],[1,3],[2,1],[2,1],[3,3],[3,3],[1,4],[2,4],[3,4]];
     S.board=S.board.map((x,i)=>i<pat.length?{l:L[pat[i][0]],n:pat[i][1]}:(Math.random()<.45?{l:L[1+i%3],n:1+((i*3)%5)}:null)); S.board.sort(()=>Math.random()-.5);
     S.orders.forEach(o=>{ o.rush=0; o.rec=null; }); S.orders[0].items=[{l:'fr',n:5,done:false}]; S.orders[1].items=[{l:'pe',n:3,done:false}]; S.orders[2].items=[{l:'te',n:3,done:false}]; S.orders[3].items=[{l:'be',n:2,done:false}]; }
   render(); },tipo);
 await p.waitForTimeout(700);
 const center=async i=>p.evaluate(i=>{ const c=document.querySelector(`[data-cell="${i}"]`).getBoundingClientRect(); return [c.x+c.width/2,c.y+c.height/2]; },i);
 const cellsOf=async (l,n)=>p.evaluate(([l,n])=>S.board.map((x,i)=>x&&x.l===l&&x.n===n?i:-1).filter(i=>i>=0),[l,n]);
 const drag=async(a,c,ms=520)=>{ const A=await center(a), C=await center(c); await p.mouse.move(A[0],A[1]); (M.drags=M.drags||[]).push((Date.now()-t0)/1000); await p.mouse.down(); for(let k=1;k<=16;k++){ await p.mouse.move(A[0]+(C[0]-A[0])*k/16,A[1]+(C[1]-A[1])*k/16); await p.waitForTimeout(18); } await p.mouse.up(); await p.waitForTimeout(ms); };
 mark('inicio');
 if(tipo==='r2'){
   await p.waitForTimeout(900); mark('fusoes');
   let alvo=(await cellsOf('fr',1))[1];
   for(let n=1;n<=7;n++){ const src=(await cellsOf('fr',n)).find(i=>i!==alvo); await drag(src,alvo,650); mark('n'+(n+1)); }
   await p.waitForTimeout(1500); mark('fim');
 } else {
   await p.waitForTimeout(800); mark('limoes');
   let alvo=(await cellsOf('fr',1))[1]; await drag((await cellsOf('fr',1))[0],alvo,700); mark('fusoes');
   for(let n=2;n<=4;n++){ const src=(await cellsOf('fr',n)).find(i=>i!==alvo); await drag(src,alvo,600); }
   for(let k=0;k<5;k++){ const pr=await p.evaluate(()=>findPair()); if(pr) await drag(pr[0],pr[1],650); }
   mark('entrega');
   const rd=await p.evaluate(()=>{ const o=document.querySelector('.order.ready'); return o?o.dataset.order:null; });
   if(rd){ await p.evaluate(rd=>document.querySelector(`[data-order="${rd}"]`).click(),rd); } await p.waitForTimeout(3200);
   const pr=await p.evaluate(()=>findPair()); if(pr) await drag(pr[0],pr[1],600);
   await p.evaluate(()=>{ S.served=Math.max(S.served,30); render(); });
   mark('mapa'); await p.waitForTimeout(300); await p.evaluate(()=>[...document.querySelectorAll('[data-act="nav:map"]')].find(e=>e.offsetParent).click()); await p.waitForTimeout(2200);
   await p.evaluate(()=>{ const e=[...document.querySelectorAll('[data-act="travelask"]')].find(e=>e.offsetParent); if(e) e.click(); }); await p.waitForTimeout(1200);
   const acts=await p.evaluate(()=>[...document.querySelectorAll('[data-act]')].filter(e=>e.offsetParent).map(e=>e.dataset.act)); M.acts=acts;
   for(const a of ['travel','arrive']){ const ok=await p.evaluate(a=>{ const e=[...document.querySelectorAll(`[data-act="${a}"]`)].find(e=>e.offsetParent); if(e){ e.click(); return true;} return false; },a); if(ok){ mark(a); await p.waitForTimeout(2200); } }
   await p.waitForTimeout(2500); mark('fim');
 }
 const v=p.video(); await ctx.close(); fs.renameSync(await v.path(),path.join(RAW,tipo+'.webm'));
 fs.writeFileSync(path.join(RAW,tipo+'.json'),JSON.stringify(M)); console.log(tipo,JSON.stringify(M),errs.join(' | ')||'sem erros'); await b.close(); })();
