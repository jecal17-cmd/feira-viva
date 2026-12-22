// Rota das Feiras completa: os 16 mercados, 7 fases cada, chefes, Selos e prêmios.
// Confere os dados de cada fase, joga todas com o robô (com e sem Selos), desenha cada fase nova turno a turno
// e confere o save antigo (quem venceu o Recife abre Fortaleza) e os troféus das duas voltas.
// Uso: node testes/rota-mercados.js
const {abrir}=require('./dom'), {ok,fim}=checadorLocal(), {instalar}=require('./rota-robo');
function checadorLocal(){ return require('./dom').checador(); }
const x=abrir('versao-a-rota-das-feiras'), w=x.w; ok(!x.erros.length,'jogo abriu com erro: '+x.erros[0]);
instalar(w);
const J=s=>JSON.parse(w.eval(`JSON.stringify(${s})`));
const tenta=(s,msg)=>{ try{ return w.eval(s); }catch(e){ ok(false,`${msg}: ${String(e.message||e).split('\n')[0]}`); } };

// 1) dados
const info=J(`{n:PHASES.length,open:OPEN_M,mk:MARKETS.length,selos:SELOS.length,
  fases:PHASES.map((c,i)=>({i,ev:!!c.ev,m:c.ev?-1:mOf(i),boss:c.boss||'',tut:c.tut||'',lines:c.lines,flor:c.flor&&c.flor.quem||'',
    clear:(c.goals.find(g=>g.t==='clear')||{}).n||0,obs:(c.crate||0)+(c.engr||0)+(c.ostra||0)+(c.mold||0),cai:!!c.cai,card:!!cardOf(i),
    mov:(c.mov||[]).map(m=>m.k),turns:c.turns})),
  tut:Object.keys(TUT),lines:Object.keys(LINES),faces:FACES.map(f=>f[0]),bossIc:Object.keys(BOSS_IC),
  mus:MARKETS.slice(0,OPEN_M).map((f,m)=>f.mus||String(m+1).padStart(2,'0')),info:Object.keys(INFO)}`);
ok(info.open===16&&info.mk>=16&&info.selos>=16,`esperava 16 mercados e 16 Selos, veio ${info.open} / ${info.selos}`);
for(let m=0;m<16;m++){ const fs=info.fases.filter(f=>f.m===m);
  ok(fs.length===7,`mercado ${m+1}: ${fs.length} fases (esperava 7)`);
  ok(fs.filter(f=>f.boss).length===1&&fs[6]&&fs[6].boss,`mercado ${m+1}: o chefe tem de ser a 7ª fase`); }
for(const f of info.fases){ const q=`fase ${f.i}`;
  if(f.tut) ok(info.tut.includes(f.tut),`${q}: tutorial ${f.tut} não existe em TUT`);
  for(const l of f.lines) ok(info.lines.includes(l),`${q}: linha ${l} não existe`);
  if(f.flor) ok(info.faces.includes(f.flor),`${q}: ${f.flor} não está em FACES`);
  if(f.boss&&f.i>=32) ok(info.bossIc.includes(f.boss),`${q}: chefe ${f.boss} sem ícone em BOSS_IC`);
  if(f.clear) ok(f.clear<=f.obs||f.cai,`${q}: pede limpar ${f.clear} e só tem ${f.obs} obstáculos`);
  if(!f.ev) ok(f.card,`${q}: sem cartão no Diário`); }
const fs_=require('fs'), path=require('path'), raiz=path.join(__dirname,'..','versao-a-rota-das-feiras');
for(const f of J('MARKETS.slice(0,OPEN_M).map(f=>f.img||"")')) if(f) ok(fs_.existsSync(path.join(raiz,"mercados",f+".webp")),`falta a imagem do mercado ${f}`);
for(const id of info.faces) if(J(`FACE_IDS.has(${JSON.stringify(id)})`)) ok(fs_.existsSync(path.join(raiz,'personagens',id+'.webp')),`falta personagens/${id}.webp`);
for(const m of new Set(info.mus.filter(Boolean))) ok(fs_.existsSync(path.join(raiz,'musica',m+'.ogg')),`falta musica/${m}.ogg`);
for(const l of info.lines) for(let n=1;n<=5;n++) if(J(`ITEM_ART.has("${l}-${n}")`)) ok(fs_.existsSync(path.join(raiz,'itens',`${l}-${n}.webp`)),`ITEM_ART lista ${l}-${n} sem imagem`);
for(const f of info.fases.filter(f=>f.i>=32)) for(const l of f.lines) for(let n=1;n<=5;n++) ok(info.info.includes(l+n),`sem curiosidade (INFO) para ${l}${n}`);

// 2) cada fase nova desenhada turno a turno (fora do modo silencioso), com todos os Selos ligados
tenta(`S.selos=SELOS.map((_,m)=>m); S.sealUse={}; S.tools={hammer:3,pot:3,turns:3,toldo:3}; S.opts.sound=false; quiet=false;`,'preparar');
for(const f of info.fases.filter(f=>f.i>=32)){
  tenta(`startPhase(${f.i}); closeModal(); for(let t=0;t<14&&!P.over;t++){ spawn(pick(P.cfg.lines)); render();
    const a=P.board.findIndex((x,k)=>isItem(x)&&!preso(k)), b=a<0?-1:P.board.findIndex((y,k)=>k!==a&&canMerge(P.board[a],y)&&!preso(k)); if(b>=0){ merge(a,b); render(); } }
    closeModal();`,`fase ${f.i} (${f.mov.join('/')||'sem movimento'}) desenhada`);
  ok(!/undefined|NaN/.test(w.document.getElementById('main').innerHTML.replace(/data-[a-z]+="[^"]*"/g,'')),`fase ${f.i}: a tela mostra undefined ou NaN`); }
// pré-fase de cada mercado novo (lista as regras)
for(let m=4;m<16;m++) tenta(`curM=${m}; screen='market'; render(); document.querySelector('[data-act^="phase:"],[data-act^="pre:"]')&&0`,`tela do mercado ${m+1}`);
tenta(`screen='map'; render(); screen='home'; render();`,'mapa e tela inicial');

// 3) robô: todas as fases terminam, sem erro, com e sem Selos
let semFim=[];
for(const f of info.fases.filter(f=>!f.ev)) for(const sel of [false,true]){
  if(sel) tenta(`S.selos=SELOS.map((_,m)=>m); S.tools={hammer:2,pot:2,turns:0,toldo:2};`,'selos');
  for(let k=0;k<2;k++){ const r=tenta(`robo(${f.i},3000,${sel})`,`robô na fase ${f.i}`); if(r&&r.r==='trava') semFim.push(f.i); } }
ok(!semFim.length,'fases que o robô não conseguiu terminar: '+[...new Set(semFim)].join(', '));
tenta('quiet=false','');

// 4) save antigo: quem já venceu o chefe do Recife vê Fortaleza aberta; Rio Branco só abre depois de Curitiba
const best={}; for(let i=0;i<32;i++) if(!info.fases[i].ev) best[i]=3;
const y=abrir('versao-a-rota-das-feiras',{chave:'rota-das-feiras-v1',save:{v:1,best,coins:10,selos:[0,1,2,3]}}), v=y.w;
ok(!y.erros.length,'save antigo abriu com erro: '+y.erros[0]);
ok(v.eval('mOpen(4)')===true,'quem venceu o Recife não vê Fortaleza aberta');
ok(v.eval('mOpen(5)')===false,'Campo Grande abriu sem vencer Fortaleza');
ok(v.eval('S.selos.length')===4,'o save antigo perdeu os Selos');
// troféus: vencer o chefe de Curitiba (fim da 1ª volta) e o de Pelotas (fim da Rota) pela primeira vez
v.eval(`Math.random=()=>0.3; quiet=true;`);
const venceChefe=m=>v.eval(`(()=>{ const i=bossOf(${m}); startPhase(i); P.goals.forEach(g=>g.p=g.n); const c0=S.coins; checkEnd(); return {over:P.over,co:S.coins-c0}; })()`);
const c1=venceChefe(11); ok(c1.over==='win'&&v.eval('S.trofeus.includes("volta1")'),'vencer o chefe de Curitiba não deu o troféu da 1ª volta');
ok(c1.co>=500,'o baú do fim da 1ª volta devia dar 500 moedas ou mais, deu '+c1.co);
ok(v.eval('mOpen(12)')===true,'Rio Branco não abriu depois do chefe de Curitiba');
const c2=venceChefe(15); ok(c2.over==='win'&&v.eval('S.trofeus.includes("rota")'),'vencer o chefe de Pelotas não deu o Troféu da Rota');
const c3=venceChefe(15); ok(c3.co<100,'o baú de Pelotas saiu de novo na segunda vitória');
ok(!y.erros.length,'erro no save antigo: '+y.erros[0]);
y.fechar();

ok(!x.erros.length,'erro durante o teste: '+x.erros.slice(0,3).join(' | '));
x.fechar(); fim('Rota · 16 mercados');
