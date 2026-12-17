import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {readFileSync} from 'node:fs';
const read=name=>readFileSync(new URL('../o-impostor/'+name,import.meta.url),'utf8');
const html=read('mesa.html');
const source=html.match(/<script>\s*\(function\(\)\{\s*'use strict';[\s\S]*?<\/script>/)[0].replace(/^<script>|<\/script>$/g,'');
const suporte=read('parecer0688.js');
function partida(busca='?teste=1&casa=13&p=S&partida=agencia',antes,origem='http://localhost'){
 const {window:w}=new JSDOM(html,{url:origem+'/o-impostor/mesa.html'+busca,runScripts:'outside-only',pretendToBeVisual:true});
 w.console.log=()=>{};w.HTMLElement.prototype.scrollIntoView=()=>{};
 w.HTMLMediaElement.prototype.play=()=>Promise.resolve();w.HTMLMediaElement.prototype.pause=()=>{};
 w.HTMLCanvasElement.prototype.getContext=()=>null;
 w.MosaicoCaso={iniciar(c){w.config=c},abrir(){w.caderno=true},fecharPartida(){w.fechou=true;return {pontos:1,estado:'hipotese',parecer:'Uma origem'}},resumo(){return {pontos:0}}};
 w.eval(suporte);if(antes)antes(w);
 // Injetar só no teste para alcançar a lógica privada sem expor o gabarito no jogo.
 w.eval(source.replace("if(TESTE)window.CFIMesa=",`window.t={P,IMP,AJ,maloteDet,pontos,respostas,retomarCapitulo0688,mpRecebeMsgs,mpChecar,fimDoCapitulo,maos,quemSoma,CAPS,laudos,vistoria,PRESENTES,EX:PECA_VISTOS,F:PECA_FLAGS,PECA_DEF,parecer,T,argumentos,apostas,grupo,pistasVistas,pontosArgumento,telaArgumento,folhaLaudos,irParaPerguntas,irPara,registrarCaso,restaurarTrabalho,guardarTrabalho,pintarSusp,registrarAta,comecarCapitulo,validarAutoria,mostrarPlacar,resumoPartida,escolherAutor,executar,abrirFecho,abrirPecaCap,pecaExaminar,mpIniciar,bolha,PECA_ENVIO};
if(TESTE)window.CFIMesa=`));
 return w;
}
function todos(f){const w=partida();try{return Object.keys(w.Parecer0688.controles).forEach(f)}finally{w.close()}}
test('15 autorias, alternativas completas, guias e testemunhos consistentes',()=>{
 let varia=false;
 todos(imp=>{
  const w=partida('?teste=1&casa=13&p='+imp+'&partida=linha-'+imp);
  try{
   const {P,IMP,AJ,maos,quemSoma,CAPS:C,PRESENTES:elenco,PECA_DEF:docs}=w.t;
   assert.equal(IMP,imp);assert.equal(elenco.length,15);
   assert.notEqual(IMP,w.config.pessoa);assert.equal(w.config.id,'linha-'+imp);assert.equal(w.config.capitulo(),0);
   assert.equal(new Set(C[7].perg[0].opcoes).size,elenco.length);
   assert.equal(C[7].perg[0].opcoes[0],P[imp].n);
   assert.equal(C[8].perg[1].opcoes.length,15);assert.ok(C[8].perg[1].opcoes.includes(P[imp].n));
   assert.match(C[8].perg[1].opcoes[0],new RegExp(P[AJ].n));
   assert.ok(maos.includes(IMP));assert.equal(new Set(maos).size,2);if(quemSoma!==imp)varia=true;
   assert.match(C[3].perg[0].opcoes[0],/aguarda a abertura/);
   assert.ok(C[5].rot.some(x=>x[1]==='libera'&&x[2]==='lotes'));
   assert.match(C[5].perg[1].opcoes[0],/Falta localizar/);
   assert.ok(C[6].rot.some(x=>x[1]==='libera'&&x[2]==='soleira'));
   assert.match(docs.c6.det.soleira[1],imp==='tecnico'?/retirada às 7h59/:/Entrega em mãos/);
   for(const id of elenco)assert.match(docs.c7.det['g_'+id][1],/Contraponto/);
   assert.equal(w.t.resumoPartida().max,84);
   assert.equal(w.fechou,undefined);
  }finally{w.close()}
 });
 assert.ok(varia)
});
test('Três pares de origens convergem em cada caso. Duas cópias não sustentam a autoria.',()=>{
 const w=partida();try{
 const m=w.Parecer0688,ids=Object.keys(m.controles);
 for(const imp of ids){
  const laudos=m.criar(imp,ids,()=>.32),estado={citados:[],lidos:[]};
  for(const par of [['sola','leitor'],['vidro','sola'],['leitor','vidro']]){
    estado.citados=par;estado.lidos=[];assert.ok(!m.sustenta(laudos,estado,imp));
    par.forEach(k=>assert.ok(m.consultar(laudos,estado,k)));
    delete estado.confronto;
    assert.equal(m.sustenta(laudos,estado,imp),false);
    estado.confronto={pessoa:imp,registro:'g_'+imp,frase:m.confrontos[imp][1]};
    assert.equal(m.sustenta(laudos,estado,imp),false);
    estado.confronto.frase=m.confrontos[imp][0];
    assert.ok(m.sustenta(laudos,estado,imp));
    assert.deepEqual(ids.filter(id=>m.sustenta(laudos,estado,id)),[imp]);
  }
  estado.citados=['cupom','via'];estado.lidos=[];
  for(const k of ['cupom','via','sola','leitor'])assert.ok(m.consultar(laudos,estado,k));
  assert.ok(!m.consultar(laudos,estado,'vidro'));
  assert.ok(!m.sustenta(laudos,estado,imp));
  estado.citados=['sola','leitor'];assert.ok(m.sustenta(laudos,estado,imp))
 }
 }finally{w.close()}
});
test('Retorno à ata e julgamento após a acusação. Ato errado conserva pontos e perde a chancela.',()=>{
 const w=partida();try{
 const {parecer:p}=w.t;
 const ok=Array.from({length:4},()=>({certa:true,confianca:'certeza'}));
 assert.match(p.nivel(ok,100,true),/auditoria/);
 assert.doesNotMatch(p.nivel(ok,100,false),/auditoria/);
 ok[0].certa=false;assert.match(p.nivel(ok,71,true),/incorreta/);
 ok[0].confianca='naosei';assert.match(p.nivel(ok,83,true),/em aberto/);
 const t=w.t,doc=w.document;
 t.comecarCapitulo(8); t.abrirFecho();t.folhaLaudos(t.irParaPerguntas);
 const click=sel=>{let b=doc.querySelector(sel);assert.ok(b,'Faltou '+sel);b.click()};
 for(const k of ['sola','leitor']){
   const sel='[data-laudo="'+k+'"]';click(sel);click(sel)
 }
 assert.equal(t.validarAutoria(),false);
 const seletor=doc.querySelector('#gavetaFinal');seletor.value=t.IMP;
 seletor.dispatchEvent(new w.Event('change'));
 const escolher=(n)=>[...doc.querySelectorAll('[data-contestar]')].find(b=>b.textContent.includes(p.confrontos[t.IMP][n])).click();
 escolher(1);assert.equal(t.validarAutoria(),false);
 escolher(0);assert.ok(t.validarAutoria());
 click('#confirmarLaudos');
 function responder(){for(const q of t.CAPS[8].perg){
   const correta=Array.from(doc.querySelectorAll('[data-op]')).find(b=>b.querySelector('span').textContent===t.T(q.opcoes[0]));
   assert.ok(correta,q.pergunta);correta.click();click('[data-conf="certeza"]');click('#pqResp')
 }}
 responder();click('#revisarAta');click('#confirmarLaudos');responder();
 assert.ok(t.vistoria.anterior);assert.ok(doc.querySelector('#ouvirAuditora'));
 assert.ok(t.resumoPartida().autoria);
 t.mostrarPlacar();assert.ok(doc.querySelector('#placarReabrir'));assert.equal(w.fechou,undefined)
 }finally{w.close()}
});
test('Protege retomadas, troca de mensagens e investigação de origem',()=>{
 const w=partida('?teste=1&p=S&casa=8&partida=retorno');
 try{
  const t=w.t;assert.ok(!t.PRESENTES.includes('padeiro')||t.PECA_DEF.c6.det.soleira[1].includes('padaria'));
  assert.match(t.bolha({de:'998',txt:'oi'}),/Fala da personagem/);
  assert.match(t.bolha({de:'998',txt:'oi',escolhida:true}),/Mensagem do participante/);
  t.comecarCapitulo(6);t.irPara('suspeitos');w.document.querySelector('#provas0688').click();assert.ok(w.caderno);
  assert.equal(t.pistasVistas(6).length,0);
  t.EX.c6={app:true};assert.equal(t.pistasVistas(6).length,0);t.EX.c6.soleira=true;
  const a={quem:'tecnico',pista:t.pistasVistas(6)[0]};
  assert.equal(t.pontosArgumento(a,6),1);
  t.argumentos[6]=a;assert.equal(t.pontosArgumento(a,7),0);
  t.guardarTrabalho();assert.equal(t.restaurarTrabalho(),6);
  const ids=t.PRESENTES;
  const sorteios=Array.from({length:ids.length},(_,n)=>t.escolherAutor(ids,()=>.25,'teste-'+n));
  assert.equal(new Set(sorteios).size,ids.length)
 }finally{w.close()}
});
test('Salas com 1 a 12 humanos mantêm a autoria no sistema',()=>{
 const w=partida('?grupo=1');try{
 for(let n=1;n<=12;n++){
 const ctx={code:'AG'+n,players:Array.from({length:n},(_,id)=>({id:'p'+id}))};
 const {oi}=w.DragonSalaAntesDeIniciar(ctx);
 const imp=({S:'subgerente',G:'gerente',V:'caixa_veterano'})[oi.p]||oi.p;
 assert.equal(new Set(Object.values(oi.papeis)).size,n);
 assert.ok(!Object.values(oi.papeis).includes(imp))
 }
 }finally{w.close()}
});

test('A maquete só entrega os registros liberados. Um palpite no capítulo 7 ganha crédito parcial.',()=>{
 const w=partida();
 try{
  const {t,document:doc}=w;
  for(const [id,det,libera] of [['c5','lotes','lotes'],['c6','soleira','soleira'],['c7','g_subgerente','cameras']]){
   t.comecarCapitulo(+id[1]);t.abrirPecaCap(id);
   const antes=t.pecaExaminar(id,det);
   if(id==='c7')assert.match(antes[1],/confirmação ainda não chegou/);
   else assert.equal(antes,null);
   assert.ok(!t.EX[id]?.[det]);
   t.executar([0,'libera',libera]);
   assert.ok(t.pecaExaminar(id,det)?.[1]);
   assert.ok(t.EX[id]?.[det])
  }
  t.abrirFecho();t.irParaPerguntas();
  const correta=[...doc.querySelectorAll('[data-op]')].find(x=>x.querySelector('span').textContent===t.P[t.IMP].n);
  assert.ok(correta);correta.click();
  assert.equal(doc.querySelectorAll('[data-fonte7]').length,1);
  doc.querySelector('[data-fonte7="subgerente"]').click();
  doc.querySelector('[data-conf="certeza"]').click();
  doc.querySelector('#pqResp').click();
  const r=t.respostas[7][0];assert.equal(t.pontos(r).pts,4);
  assert.equal(t.pontos({...r,semProva:true}).pts,2);
  assert.equal(t.pontos({...r,semProva:true,certa:false}).pts,-4)
 }finally{w.close()}
});
test('Na reabertura do grupo, preserva a história e exige o mesmo tamanho de mesa.',()=>{
 const anterior={p:'S',partida:'carro-0688',casa:8,hum:['tecnico','caixa_veterano'],formas:{tecnico:'m'}};
 const w=partida('?grupo=1&reabrir=1',w=>{
   w.sessionStorage.setItem('cfi:grupoAnterior',JSON.stringify(anterior));w.alert=msg=>w.aviso=msg;
 });
 try{
  const p=[{id:'p1'},{id:'p2'}];
  const {oi}=w.DragonSalaAntesDeIniciar({players:p,code:'RE1'});
  assert.equal(oi.p,anterior.p);assert.equal(oi.partida,anterior.partida);
  assert.deepEqual(Object.values(oi.papeis).sort(),anterior.hum.slice().sort());
  assert.throws(()=>w.DragonSalaAntesDeIniciar({players:p.slice(0,1),code:'RE2'}),/reabertura/);
  assert.match(w.aviso,/2 participantes/)
 }finally{w.close()}
});
test('Solo sem modo de teste preserva a identidade e encerra o caderno só ao concluir.',()=>{
 const w=partida('');
 try{
  const t=w.t;
  t.registrarCaso();
  const salvo=w.localStorage.getItem('cfi:ultimoCaso');
  assert.ok(salvo);assert.equal(w.CFIMesa,undefined);
  const v=partida('?reabrir=1',v=>v.localStorage.setItem('cfi:ultimoCaso',salvo));
  try{
   assert.equal(v.t.IMP,t.IMP);assert.equal(v.config.id,w.config.id);
   assert.equal(v.config.pessoa,w.config.pessoa);assert.equal(v.fechou,undefined);
   v.t.mostrarPlacar();assert.equal(v.fechou,true);
   assert.match(v.document.querySelector('#fechoCorpo').textContent,/Uma origem/)
  }finally{v.close()}
 }finally{w.close()}
});
test('O lacre e o vinco da peça 3D habilitam a comparação. O caderno real abre pela aba Nota.',()=>{
 const real=readFileSync(new URL('../investigar.js',import.meta.url),'utf8');
 const w=partida('?partida=pratica',w=>w.eval(real));
 try{
 const {t,document:d}=w;
 t.comecarCapitulo(2);t.maloteDet('lacre');t.irPara('suspeitos');
 assert.equal(d.querySelector('#alinharGuia'),null);
 t.maloteDet('vinco');t.pintarSusp();
 const f=d.querySelector('#alinharGuia');assert.ok(f);
 f.value='0';f.dispatchEvent(new w.Event('input'));
 assert.match(d.querySelector('#resGuia').textContent,/ML-8842 nos dois/);
 d.querySelector('#provas0688').click();
 assert.ok(d.querySelector('#mosaico-caderno').shadowRoot.querySelector('dialog').open);
 assert.equal(w.MosaicoCaso.resumo().estado,'aberto');w.MosaicoCaso.fechar();
 }finally{w.close()}
});

test('Parâmetros de laboratório não identificam o impostor no site público',()=>{
 const w=partida('?teste=1&p=estagiaria&casa=13&papel=gerente&partida=SEMENTE',null,'https://jogo.invalid');
 try{
   assert.equal(w.CFIMesa,undefined);
   assert.equal(w.t.PRESENTES.length,10);assert.ok(!w.t.PRESENTES.includes('estagiaria'));
 }finally{w.close()}
});
test('Recarregar preserva o relógio, os envios e a pergunta em curso',()=>{
 const url='?teste=1&casa=13&p=S&partida=retomada';
 const w=partida(url);
 try{
   w.CFIMesa.cap(7);w.CFIMesa.tempo(307);w.t.fimDoCapitulo();
   w.t.abrirFecho();w.t.irParaPerguntas();
   w.document.querySelector('[data-conf=naosei]').click();w.document.querySelector('#pqResp').click();
   const pergunta=w.document.querySelector('#fechoTitulo').textContent;
   w.t.guardarTrabalho();
   const v=partida(url,v=>{
     for(let i=0;i<w.sessionStorage.length;i++){
       const k=w.sessionStorage.key(i);v.sessionStorage.setItem(k,w.sessionStorage.getItem(k));
     }
   });
   try{
     const n=v.t.restaurarTrabalho();assert.equal(n,7);v.t.retomarCapitulo0688(n);
     assert.equal(v.CFIMesa.estado().tRot,307);assert.equal(v.CFIMesa.estado().respostas[7].length,1);
     assert.equal(v.document.querySelector('#fechoTitulo').textContent,pergunta);
     assert.equal(v.CFIMesa.estado().envios,w.CFIMesa.estado().envios);
   }finally{v.close()}
 }finally{w.close()}
});
