// node legenda.js saida.png "texto" [estilo]  -> PNG 1080x1920 transparente
const {chromium}=require('playwright');
(async()=>{ const [,,out,txt,est='qz',pos='baixo']=process.argv; const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1920}});
 const cor=est==='lb'?['#2F6FDE','#1D4FB0']:['#1B4A3F','#0F3029'];
 const top=pos==='topo'?'top:46px':(pos==='canto'?'top:90px;right:60px;left:auto':'bottom:330px');
 const fs=require('fs'); fs.writeFileSync('/home/claude/reels/_leg.html',`<html><head><style>@font-face{font-family:B;src:url(baloo-2-latin-800-normal.woff2)}
 body{margin:0;width:1080px;height:1920px;background:transparent}
 .l{position:absolute;left:60px;right:60px;${top};text-align:center}
 .l span{display:inline;background:${cor[0]};color:#fff;font:800 ${pos==='canto'?64:(pos==='topo'?62:78)}px/1.32 B;padding:8px 30px;border-radius:26px;box-shadow:0 10px 0 ${cor[1]};-webkit-box-decoration-break:clone;box-decoration-break:clone}
 </style></head><body><div class="l"><span>${txt}</span></div></body></html>`); await p.goto('file:///home/claude/reels/_leg.html'); await p.evaluate(()=>document.fonts.ready);
 await p.screenshot({path:out,omitBackground:true}); await b.close(); })();
