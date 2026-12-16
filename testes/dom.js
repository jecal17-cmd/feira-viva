// Abre o index.html de um jogo num navegador falso (jsdom), com um progresso já salvo, e junta os erros que aparecerem.
// Uso: const {w,erros,fechar}=abrir('versao-a-rota-das-feiras',{chave:'rota-das-feiras-v1',save:{...}})
// troca: [[texto,novo]] trocados no HTML antes de abrir; antes(w): prepara a janela (ex.: um plugin falso da Google Play)
const fs=require('fs'), path=require('path'), {JSDOM,VirtualConsole}=require('jsdom');
const RAIZ=path.join(__dirname,'..');
function abrir(pasta,{chave,save,troca,antes}={}){
  let html=fs.readFileSync(path.join(RAIZ,pasta,'index.html'),'utf8');
  for(const [a,b] of troca||[]) { if(!html.includes(a)) throw new Error('não achei no index.html: '+a); html=html.replace(a,b); }
  html=html.replace(/<script src=[^>]*><\/script>/g,'');                       // scripts de fora (anúncios etc.) não rodam aqui
  const erros=[], vc=new VirtualConsole();
  vc.on('jsdomError',e=>erros.push(String(e&&e.message||e).split('\n')[0]));
  vc.on('error',(...a)=>erros.push('console.error: '+a.map(String).join(' ').split('\n')[0]));
  const dom=new JSDOM(html,{url:'https://teste.local/?intro=0',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,
    beforeParse(w){
      if(save!=null) w.localStorage.setItem(chave,typeof save==='string'?save:JSON.stringify(save));
      w.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){}});
      w.HTMLCanvasElement.prototype.getContext=()=>null; w.AudioContext=undefined; w.webkitAudioContext=undefined; w.scrollTo=()=>{};
      w.ResizeObserver=w.ResizeObserver||class{ observe(){} unobserve(){} disconnect(){} };
      w.Element.prototype.animate=function(){ return {finished:Promise.resolve(),cancel(){},onfinish:null}; };
      w.HTMLMediaElement.prototype.play=()=>Promise.resolve(); w.HTMLMediaElement.prototype.pause=()=>{};
      if(antes) antes(w);
    }});
  const w=dom.window;
  return {w,erros,fechar:()=>w.close()};
}
// confere uma condição; junta as falhas para o resumo do teste
function checador(){
  const falhas=[];
  const ok=(cond,msg)=>{ if(!cond){ falhas.push(msg); console.log('  FALHOU: '+msg); } };
  const fim=nome=>{ console.log(falhas.length?`${nome}: FALHOU (${falhas.length})`:`${nome}: OK`); process.exit(falhas.length?1:0); };
  return {ok,fim};
}
module.exports={abrir,checador};
