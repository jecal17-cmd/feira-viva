// Rota das Feiras: o item que sai do último cesto ainda pode ser juntado ou entregue.
// A fase só termina sem turnos quando não houver mais o que juntar ou entregar (ou se a pessoa tocar em Encerrar fase).
// Uso: node testes/rota-ultimo-cesto.js
const {abrir,checador}=require('./dom'), {ok,fim}=checador();
const PASTA='versao-a-rota-das-feiras';
const x=abrir(PASTA), w=x.w; ok(!x.erros.length,'jogo abriu com erro: '+x.erros[0]);
w.eval('Math.random=()=>0.42');
// Fase 1 montada à mão: só 1 casa livre (as outras com caixotes), 1 turno sobrando e 1 pedido.
const montar=(pede,extra)=>w.eval(`(()=>{ startPhase(0); closeModal();
  P.board=P.board.map(()=>({o:'crate',u:null})); P.board[5]=null; ${extra||''}
  P.goals=[{t:'orders',n:1,p:0}]; P.orders=[{id:900,face:'🙂',who:'Teste',items:[{l:'${pede}',n:1,done:false}]}];
  P.turns=P.used+1; render(); })()`);

// 1) o último cesto dá o item pedido: a fase continua e a entrega vence
montar('ac'); w.eval("spawn('ac')");
ok(w.eval('P.over')==null,'a fase acabou logo depois do último cesto, sem deixar entregar');
ok(w.eval('P.used>=P.turns'),'o turno do último cesto não foi gasto');
w.eval('render()'); ok(!!w.document.querySelector('[data-act="encerrar"]'),'sem turnos, falta o botão Encerrar fase');
ok([...w.document.querySelectorAll('.basket:not(.tool)')].every(b=>b.disabled),'sem turnos, os cestos continuam ativos');
const antes=w.eval('P.used'); w.eval("spawn('pe')"); ok(w.eval('P.used')===antes,'sem turnos, um cesto ainda gastou turno');
w.eval('deliver(5)'); ok(w.eval('P.over')==='win','entregar o item do último cesto não venceu a fase');
w.eval('closeModal()');

// 2) o último cesto dá algo que não serve para nada: derrota na hora, como antes
montar('pe'); w.eval("spawn('ac')");
ok(w.eval('P.over')==='lose'&&w.eval('P.why')==='turns','sem jogada possível, a fase não terminou na hora');
w.eval('closeModal()');

// 3) o último cesto deixa uma fusão possível: a fase espera; Encerrar fase termina
montar('pe',"P.board[6]={l:'ac',n:1};"); w.eval("spawn('ac')");
ok(w.eval('P.over')==null,'com uma fusão possível, a fase acabou antes da hora');
w.eval('render()'); const bt=w.document.querySelector('[data-act="encerrar"]'); ok(!!bt,'falta o botão Encerrar fase');
if(bt) bt.click(); ok(w.eval('P.over')==='lose','Encerrar fase não terminou a fase');
// continuar com +3 turnos volta a jogar normalmente
w.eval('S.tools.turns=1'); w.eval('render()'); const ct=w.document.querySelector('[data-act="cont"]'); ok(!!ct,'falta o botão de +3 turnos');
if(ct) ct.click(); ok(w.eval('P.over')==null&&w.eval('P.turns-P.used')===3,'+3 turnos não devolveu a fase');
w.eval('closeModal()');

// 4) a fusão feita depois do último cesto também conta (fusão termina, sem mais jogadas → derrota)
montar('pe',"P.board[6]={l:'ac',n:1};"); w.eval("spawn('ac')"); w.eval('merge(5,6)');
ok(w.eval('P.over')==='lose','depois da última fusão possível, a fase não terminou');

ok(!x.erros.length,'erro durante o teste: '+x.erros[0]);
x.fechar(); fim('Rota · último cesto');
