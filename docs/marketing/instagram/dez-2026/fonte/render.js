const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});const errs=[];
p.on('pageerror',e=>errs.push(e.message));p.on('requestfailed',r=>errs.push('falhou '+r.url()));
const url='file://'+path.resolve('pecas.html');await p.goto(url+'?p=qz02-ver-o-peso');const ids=process.argv[2]?process.argv[2].split(','):await p.evaluate(()=>window.IDS);
for(const id of ids){await p.goto(url+'?p='+id);await p.waitForFunction(()=>document.body.dataset.pronto==='1',null,{timeout:20000});await p.waitForTimeout(100);
 await (await p.$('#peca')).screenshot({path:'out/'+id+'.jpg',type:'jpeg',quality:92});}
console.log(ids.length,'peças',errs.join('\n')||'ok');await b.close();})();
