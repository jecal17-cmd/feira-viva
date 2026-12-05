// node grava_lb.js r3|r4
const {chromium}=require('playwright'); const fs=require('fs');
const tipo=process.argv[2]; const FASE={r3:'3.3',r4:'8.8'}[tipo]; const DUR={r3:62,r4:100}[tipo];
(async()=>{ const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
 const ctx=await b.newContext({viewport:{width:412,height:915},deviceScaleFactor:2.5});
 await ctx.addInitScript(()=>{ window.__aud=[]; const op=HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play=function(){ window.__aud.push([Date.now(),decodeURIComponent(this.src)]); return op.call(this); }; });
 const T0=Date.now(); const M={}; const mark=k=>{ if(!(k in M)) M[k]=(Date.now()-T0)/1000; };
 const p=await ctx.newPage(); const errs=[];
 fs.rmSync('raw/fr-'+tipo,{recursive:true,force:true}); fs.mkdirSync('raw/fr-'+tipo,{recursive:true}); const quadros=[];
 const cdp=await ctx.newCDPSession(p); cdp.on('Page.screencastFrame',async f=>{ const n=quadros.length; fs.writeFileSync(`raw/fr-${tipo}/${String(n).padStart(5,'0')}.jpg`,Buffer.from(f.data,'base64')); quadros.push(f.metadata.timestamp*1000-T0); cdp.send('Page.screencastFrameAck',{sessionId:f.sessionId}).catch(()=>{}); });
 await cdp.send('Page.startScreencast',{format:'jpeg',quality:88,maxWidth:1100,maxHeight:2400,everyNthFrame:1}); p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file:///home/claude/lbtmp/index.html?intro=0'); await p.waitForTimeout(800);
 await p.evaluate(F=>{ const {Store,Motor,D}=window.LB; const pf=Motor.novoPerfil('Bia','🦊'); Store.dados.perfis=[pf]; Store.dados.atual=pf.id; Store.dados.config.musica=false;
   D.fases.forEach(f=>{ const [a,b]=f.id.split('.').map(Number), [c,d]=F.split('.').map(Number); if(a<c||(a===c&&b<d)) pf.fases[f.id]={dominada:true,melhor:3,estrelas:3}; }); Store.salvar(); },FASE);
 await p.reload(); await p.waitForTimeout(900);
 const aud=[]; const pull=async()=>{ const a=await p.evaluate(()=>window.__aud.splice(0)); a.forEach(x=>aud.push([(x[0]-T0)/1000,x[1]])); };
 if(tipo==='r4'){ await p.evaluate(()=>window.Cenas.mapa(8)); await p.waitForTimeout(700); await p.evaluate(()=>{ const b=[...document.querySelectorAll('button')].find(e=>e.offsetParent&&/Entendi/.test(e.textContent)); if(b) b.click(); }); await p.waitForTimeout(600); mark('mapa'); await p.waitForTimeout(3500); }
 const idx=await p.evaluate(id=>window.LB.D.fases.findIndex(f=>f.id===id),FASE);
 mark('intro'); await p.evaluate(i=>window.Cenas.introFase(i),idx); await p.waitForTimeout(1500);
 const clk=async re=>p.evaluate(re=>{ const b=[...document.querySelectorAll('button')].filter(e=>e.offsetParent).find(e=>new RegExp(re).test(e.textContent)); if(b){b.click(); return true;} return false; },re);
 await clk('Começar'); mark('comecou');
 let ultimo='', esperaDesde=0;
 while((Date.now()-T0)/1000<DUR){ await p.waitForTimeout(300); await pull();
   const st=await p.evaluate(()=>{ const vis=e=>e&&e.offsetParent; const cont=[...document.querySelectorAll('button')].find(e=>vis(e)&&/Continuar|Próxim|Seguir/.test(e.textContent));
     const ops=[...document.querySelectorAll('.opcao')].filter(vis); const ativo=document.querySelector('.passos .ativo, .passos [aria-current], .passos .atual');
     return {cont:!!cont, ops:ops.map(o=>({t:o.textContent.trim()||[...o.querySelectorAll('img')].map(i=>i.alt).join('')||o.getAttribute('aria-label')||'',c:o.className})), passo:ativo?ativo.textContent.trim():'', tela:(document.querySelector('h1,h2,.titulo')||{}).textContent||''}; });
   const chave=JSON.stringify(st.ops.map(o=>o.t))+st.cont+st.passo;
   if(chave!==ultimo){ ultimo=chave; esperaDesde=Date.now(); if(st.passo) mark('passo:'+st.passo); }
   const parado=(Date.now()-esperaDesde)/1000;
   if(tipo==='r4' && !st.cont && !st.ops.length && parado>2.0){ const ok=await p.evaluate(()=>{ const b=[...document.querySelectorAll('button')].filter(e=>e.offsetParent).find(e=>/Entendi|Próxim|Começar/.test(e.textContent)||/próxim|avançar|seguir|continuar/i.test(e.getAttribute('aria-label')||'')); if(b){ b.click(); return b.textContent.trim().slice(0,15)||b.getAttribute('aria-label'); } return null; }); if(ok){ mark('av:'+ok+Object.keys(M).length); ultimo=''; esperaDesde=Date.now(); continue; } }
   if(st.cont && parado>1.0){ mark('cont'+Object.keys(M).length); await clk('Continuar|Próxim|Seguir'); ultimo=''; continue; }
   const dest=st.ops.findIndex(o=>/destaque/.test(o.c));
   const ult=[...aud].reverse().map(a=>a[1].split('/').pop()).find(n=>/^(silaba|palavra|fonema|letra)_/.test(n)); let ouvi=ult?ult.replace(/\.mp3$/,'').replace(/_lento$/,'').split('_').slice(1).join(' ').toUpperCase():'';
   let alvo=dest; if(alvo<0 && tipo==='r3'){ alvo=st.ops.findIndex(o=>o.t.toUpperCase()===ouvi&&!/errada/.test(o.c)); if(alvo<0) alvo=st.ops.findIndex(o=>/^M/.test(o.t)&&!/errada|certa/.test(o.c)); }
   if(alvo<0 && tipo==='r4'){ const OK=['VROS','ÇÃO','GI','VRA','🦉','🚪','😄']; alvo=st.ops.findIndex(o=>OK.some(k=>o.t.toUpperCase().replace(/\s/g,'').includes(k))&&!/errada|certa/.test(o.c));  if(alvo<0) alvo=await p.evaluate(()=>[...document.querySelectorAll('.opcao')].filter(e=>e.offsetParent).findIndex(e=>e.dataset.id==='0'&&!/errada|certa/.test(e.className)));}
   if(alvo>=0 && parado>(dest>=0?1.2:2.2) && !st.ops.some(o=>/certa|acerto/.test(o.c))){ mark('toque'+Object.keys(M).length); await p.evaluate(i=>[...document.querySelectorAll('.opcao')].filter(e=>e.offsetParent)[i].click(),alvo); ultimo=''; }
   if(tipo==='r4' && st.ops.length && alvo<0 && parado>3){ M['ops_sem_alvo']=await p.evaluate(()=>[...document.querySelectorAll('.opcao')].filter(e=>e.offsetParent).map(e=>e.outerHTML.slice(0,400)).join(' ### ')); }
 }
 await pull(); await cdp.send('Page.stopScreencast'); await p.waitForTimeout(300); await ctx.close();
 // monta lista de quadros com duração (VFR) para o ffmpeg
 let lst=''; for(let i=0;i<quadros.length;i++){ const d=i+1<quadros.length?(quadros[i+1]-quadros[i])/1000:0.1; lst+=`file 'fr-${tipo}/${String(i).padStart(5,'0')}.jpg'\nduration ${Math.max(d,0.001).toFixed(4)}\n`; }
 fs.writeFileSync(`raw/${tipo}.ffconcat`,lst); M.primeiroQuadro=quadros[0]/1000; M.quadros=quadros.length;
 fs.writeFileSync(`raw/${tipo}.json`,JSON.stringify({M,aud},null,1)); console.log(JSON.stringify(M)); console.log(aud.map(a=>a[0].toFixed(1)+' '+a[1].split('/').pop()).join('\n')); console.log(errs.join(' | ')||'sem erros'); await b.close(); })();
