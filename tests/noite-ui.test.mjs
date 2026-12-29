import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz=fileURLToPath(new URL('../', import.meta.url));
const ler=p=>fs.readFileSync(path.join(raiz,p),'utf8');
function carregar(url='?from=celular&pergunta=peso&var=v02') {
  const dom=new JSDOM(ler('a-noite/index.html'),{url:'https://exemplo.invalid/a-noite/'+url,runScripts:'outside-only'});
  const w=dom.window;
  w.encerrarNavegador=w.close.bind(w); // o jogo expõe close() para fechar o diálogo
  w.scrollTo=()=>{};
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
  w.HTMLDialogElement.prototype.close=function(){this.open=false};
  w.MOSAICO_ROOM={local:true};
  w.MosaicoCaso={iniciar(args){w.testargs=args},fecharPartida(){return {parecer:'Registro local',pontos:2}},abrir(){}};
  for(const f of ['a-mesa/variacoes-carro-dados.js','a-mesa/variacoes-carro.js',
    'a-mesa/celular-para-noite.js','a-noite/ata.js','a-noite/game-fixed.js','a-noite/touch-router.js']){
    w.eval(ler(f));
  }
  return w;
}
function tocar(w,sel){
  const control=w.document.querySelector(sel);
  assert.ok(control, 'Faltou controle '+sel);
  control.click();
}
function citar(w,i,id,acertar) {
  const abrir=()=>{
    tocar(w,'[data-action=risk]'); tocar(w,'[data-field="'+i+'"]');
    tocar(w,'[data-doc="'+id+'"]');
  };
  abrir();
  const espera=w.document.querySelector('[data-consulta]').dataset.consulta==='turno';
  tocar(w,'[data-consulta]');
  if(espera){
    assert.equal(w.document.getElementById('adiantarMao').hidden,false);
    tocar(w,'#adiantarMao');abrir();tocar(w,'[data-consulta="0"]');
  }
  const resposta=w.MosaicoCore.getSnapshot().answers[i];
  const opcao=[...w.document.querySelectorAll('[data-a]')].find(b=>acertar===(decodeURIComponent(b.dataset.a)===resposta));
  assert.ok(opcao);
  opcao.click();
}
test('A Noite · decisão demonstrada, revisão após erro e saldo esgotado',()=>{
  const w=carregar();
  try{
    tocar(w,'#enterBtn');tocar(w,'[data-pace="60"]');
    assert.equal(w.testargs.variante,'v02');
    assert.equal(w.testargs.contextoNoite,'continuacao');
    tocar(w,'#verMinuta');tocar(w,'#modalClose');
    citar(w,0,'copia',true);
    assert.equal(w.MosaicoCore.getSnapshot().burned.length,1);
    for(const [i,id]of ['regional','turno','posto','balanco','revisao'].entries())citar(w,i,id,true);
    assert.ok(w.MosaicoCore.getSnapshot().encerrada);
    assert.match(w.document.getElementById('modalBody').textContent,/100 pontos/);
    assert.match(w.document.getElementById('modalBody').textContent,/R\$ 66\.000/);
    assert.match(w.document.getElementById('modalBody').textContent,/Sua leitura anterior/);
  }finally{w.encerrarNavegador()}
});
test('A Noite · retém só os dados de quem apresentou a declaração',()=>{
  const w=carregar('?from=celular&sala=ABCD23&pergunta=antes&var=v13');
  try{
    const api=w.MosaicoCelularParaNoite;
    const base={sala:'ABCD23',pergunta:'antes',variacao:'v13',fragmentosRevelados:['EL','DS','VS','F16']};
    const sala={...base,ata:{declaracao:'Da outra pessoa'},fecho:{total:100}};
    api.persistHandoffLocal({...base,ata:{declaracao:'Minha declaração'},fecho:{total:50}});
    const h=api.resolveHandoff({roomHandoff:sala});
    assert.equal(h.ata.declaracao,'Minha declaração');
    assert.equal(api.deriveNoiteEconomy(h).coins,11);
    const ids=Object.keys(w.CARRO_VARIACOES.variacoes.v13.fragmentos);
    assert.deepEqual([...api.seedCapturaDeck({allIds:ids,handoff:h}).seededIds],base.fragmentosRevelados);
    w.sessionStorage.clear();
    const visitante=api.resolveHandoff({roomHandoff:sala});
    assert.equal(visitante.ata,null);
    assert.equal(api.deriveNoiteEconomy(visitante).coins,10);
  }finally{w.encerrarNavegador()}
});test('A Noite · dois participantes com o mesmo nome concorrem sem duplicar uma assinatura',async()=>{
  const host=carregar(),visitante=carregar();
  const mesa={maos:{alfa:['F16','F14'],beta:['F30','F31']},pool:['F10'],distribuidoEmMs:Date.now()};
  mesa.distribuidaEm={toMillis:()=>mesa.distribuidoEmMs};
  const fila=[],ouvir={};
  try{
    const arq=ler('a-noite/telao-publica.js');
    host.eval(arq.slice(arq.indexOf('  function aplicar(mesa,'),arq.indexOf('  function pararDeOuvir()'))
      .replace('const q=QUESTIONS[state.question]', 'const q=window.MosaicoCore.getSnapshot().questionData'));
    for(const [uid,w] of [['alfa',host],['beta',visitante]]){
      w.MOSAICO_ROOM={role:w===host?'master':'guest',code:'ABC234',players:[{id:'alfa'},{id:'beta'}]};
      w.MosaicoSalaPartida={atual:'peso',mestre:w===host,ritmoAtual:60,ritmo:async()=>60,
        abrir:async()=>({pergunta:'peso',variacao:'v02',jogadores:2})};
      w.MosaicoTelao={
        distribuir:async()=>({uid,inicio:mesa.distribuidoEmMs,mao:mesa.maos[uid],pool:mesa.pool,meuNome:'João',
          jogadores:[{uid:uid==='alfa'?'beta':'alfa',nome:'João'}]}),
        ouvirMesa:fn=>{ouvir[uid]=fn;fn(mesa,uid);},
        pedir:async(tipo,dados)=>{fila.push({tipo,...dados,jogadorId:uid,recebidoEm:{toMillis:()=>mesa.distribuidoEmMs+100}});return true},
      };
      tocar(w,'#enterBtn');await new Promise(resolve=>setImmediate(resolve));
    }
    for(const w of [host,visitante])citar(w,0,'regional',true);
    const despacho=()=>{const aprovados=fila.splice(0).map(a=>host.aplicar(mesa,a));for(const uid of Object.keys(ouvir))ouvir[uid](mesa,uid);return aprovados;};
    assert.deepEqual(despacho(),[true,false]);
    assert.equal(mesa.assinaturas[0].uid,'alfa');
    for(const [i,id] of [[1,'turno'],[2,'posto'],[3,'balanco'],[4,'revisao']]){
      citar(visitante,i,id,true);despacho();
    }
    despacho();
    assert.equal(mesa.placar.alfa.pontos,20);
    assert.equal(mesa.placar.beta.pontos,80);
    assert.ok(host.MosaicoCore.getSnapshot().encerrada);
    assert.ok(visitante.MosaicoCore.getSnapshot().encerrada);
  }finally{host.encerrarNavegador();visitante.encerrarNavegador()}
});
test('Ponte · aguarda o Mestre, preserva a ata ativa e separa duas rodadas com o mesmo código',()=>{
  const w=carregar();
  try{
    const api=w.MosaicoCelularParaNoite;
    const pre={sala:'ABC234',pergunta:'peso',variacao:'v01',rodada:'0001',jogadores:2};
    const abertura=api.planejarSala(null,'mestre',api.buildHandoffPayload(pre),100);
    assert.equal(abertura.escrita.fase,'sala');
    const ativa={...abertura.escrita,fase:'jogo',mesa:{distribuidoEmMs:128,maos:{mestre:['F16']}},publicState:{perguntaId:'peso'}};
    ativa.partida.ritmo=60;
    const retorno=api.planejarSala(ativa,'mestre',pre,1000);
    assert.equal(retorno.retomada,true);
    assert.equal(retorno.escrita,undefined);
    const nova=api.buildHandoffPayload({...pre,pergunta:'quem',variacao:'v13',rodada:'0002'});
    assert.equal(api.planejarSala(ativa,'mestre',nova,1001).ok,false);
    assert.equal(api.planejarSala(ativa,'outraConta',nova,2000000).ok,false);
    const fechada={...ativa,publicState:{encerradaEmMs:5000}};
    const proxima=api.planejarSala(fechada,'mestre',nova,5100);
    assert.equal(proxima.escrita.fase,'sala');
    assert.equal(proxima.escrita.mesa,null);
    assert.equal(proxima.escrita.partida.pergunta,'quem');
    assert.equal(proxima.escrita.partida.variacao,'v13');
    assert.equal(proxima.escrita.partida.ritmo,undefined);
    assert.deepEqual(Object.keys(proxima.escrita.publicState),[]);
    assert.equal(ativa.mesa.maos.mestre[0],'F16');
  }finally{w.encerrarNavegador()}
});
test('Captura · chegada tardia recebe a pilha disponível sem alterar a assinatura e a custódia já fixadas',()=>{
  const w=carregar();
  try{
    const src=ler('a-noite/telao-publica.js');
    const agora=Date.now();
    w.MOSAICO_ROOM={code:'ABC234',room:{partida:{rodada:'segunda'}}};
    const adicionar=w.eval('(()=>{'+src.slice(src.indexOf('  const rodada='),src.indexOf('  function codigoDaSala()'))+
      'distribuicao='+agora+';'+src.slice(src.indexOf('  function incluirNovos('),src.indexOf('  async function ouvirMesa('))+'return incluirNovos;})()');
    const m={rodada:'segunda',distribuidoEmMs:agora,maos:{alfa:['F01']},pool:['F17','VS','EL'],naMao:2,fechados:{0:'alfa'}};
    assert.equal(adicionar({...m,rodada:'primeira'},['beta']),false);
    assert.equal(adicionar(m,['beta']),true);
    assert.deepEqual(m.maos.alfa,['F01']);assert.deepEqual(m.maos.beta,['F17','VS']);
    assert.equal(adicionar(m,['beta']),false);
    assert.deepEqual(m.pool,['EL']);assert.equal(m.fechados[0],'alfa');
    assert.equal(adicionar(m,['gama','delta']),true);
    assert.deepEqual(m.maos.gama,['EL']);assert.deepEqual(m.maos.delta,[]);
  }finally{w.encerrarNavegador()}
});

test('Ponte · despacho pessoal pede revisão antes da primeira assinatura e conserva o original',()=>{
  for(const procedimento of ['retificar','manter','completar']){
    const w=carregar('?from=celular&pergunta=peso&var=v01');
    try{
      const ponte=w.MosaicoCelularParaNoite;
      const declaracao={
        retificar:'Massa compatível. A pesagem demonstra a integridade de cada maço.',
        manter:'Massa compatível. Conferência de conteúdo pendente.',
        completar:'Sem declaração no prazo',
      }[procedimento];
      const dados=ponte.persistHandoffLocal({pergunta:'peso',variacao:'v01',ata:{procedimento,declaracao,
        origens:['F14','F15','F16']},fecho:{total:75}});
      tocar(w,'#enterBtn');tocar(w,'[data-pace="60"]');
      tocar(w,'[data-action=risk]');
      assert.ok(w.document.querySelector('#modalBody').textContent.includes(declaracao));
      assert.equal(w.document.querySelectorAll('[data-field]').length,0);
      tocar(w,'[data-despacho="'+(procedimento==='manter'?'retificar':'manter')+'"]');
      assert.match(w.document.querySelector('#modalBody').textContent,/Reveja sua escolha/);
      tocar(w,'[data-despacho="'+procedimento+'"]');
      assert.equal(w.document.querySelectorAll('[data-field]').length,5);
      tocar(w,'#modalClose');
      for(const [i,id]of ['regional','turno','posto','balanco','revisao'].entries())citar(w,i,id,true);
      const fim=w.document.querySelector('#modalBody').textContent;
      assert.match(fim,/100 pontos/);
      assert.ok(fim.includes(declaracao));
      assert.ok(fim.includes(w.CARRO_VARIACOES.variacoes.v01.partidas.peso.answer));
      assert.equal(ponte.readHandoffLocal(dados).ata.declaracao,declaracao);
    }finally{w.encerrarNavegador()}
  }
});

test('Captura · reconexão depois das 22h recupera as assinaturas da sala antes das ressalvas',async()=>{
  const w=carregar();
  const mesa={maos:{alfa:['F16'],beta:['F31']},pool:[],distribuidoEmMs:Date.now()-1200010,
    fechados:{0:'João'},assinaturas:{0:{uid:'alfa',fonte:'regional'}}};
  try{
    const pedidos=[];
    w.MOSAICO_ROOM={role:'master',code:'ABC234',players:[{id:'alfa'},{id:'beta'}]};
    w.MosaicoSalaPartida={atual:'peso',mestre:true,ritmoAtual:60,ritmo:async()=>60,
      abrir:async()=>({pergunta:'peso',variacao:'v02',jogadores:2})};
    w.MosaicoTelao={
      distribuir:async()=>({uid:'alfa',inicio:mesa.distribuidoEmMs,mao:mesa.maos.alfa,pool:mesa.pool,meuNome:'João',
        jogadores:[{uid:'beta',nome:'Maria'}]}),
      ouvirMesa:fn=>fn(mesa,'alfa'),
      pedir:async(tipo,dados)=>{pedidos.push({tipo,...dados});return true},
    };
    tocar(w,'#enterBtn');await new Promise(resolve=>setImmediate(resolve));
    assert.ok(w.MosaicoCore.getSnapshot().encerrada);
    assert.equal(pedidos.length,1);
    assert.equal(pedidos[0].pontos,20);
    assert.match(w.document.querySelector('#modalBody').textContent,/20 pontos/);
  }finally{w.encerrarNavegador()}
});

test('Captura · contagem da tarde preservada, ratificada, retificada ou completada na reunião',()=>{
 for(const acao of ['conservar','corrigir','completar']){
  const w=carregar('?from=celular&pergunta=peso&var=v01');
  try{
   const ponte=w.MosaicoCelularParaNoite;
   const dados=ponte.persistHandoffLocal({pergunta:'peso',variacao:'v01',ata:{procedimento:'manter',
    declaracao:'Massa compatível',tarde:{texto:'Termo consultado',ato:acao==='completar'?'adiar':'manter',confirmado:acao==='conservar'}}});
   tocar(w,'#enterBtn');tocar(w,'[data-pace="60"]');
   tocar(w,'[data-action=risk]');tocar(w,'[data-despacho="manter"]');
   assert.match(w.document.querySelector('#modalBody').textContent,/Termo consultado/);
   tocar(w,'[data-adendo="'+(acao==='conservar'?'corrigir':'conservar')+'"]');
   assert.match(w.document.querySelector('#modalBody').textContent,/Confira o sinal/);
   tocar(w,'[data-adendo="'+acao+'"]');
   assert.equal(w.document.querySelectorAll('[data-field]').length,5);
   assert.match(w.document.getElementById('avisoAta').textContent,/60\.000/);
   assert.equal(ponte.readHandoffLocal(dados).ata.tarde.texto,'Termo consultado');
  }finally{w.encerrarNavegador()}
 }
});

test('Captura · impasse com duas pessoas reabre o trecho, mostra a proposta anterior e credita uma única vez',async()=>{
 const host=carregar(),visitante=carregar();
 const mesa={maos:{alfa:['F16','F14'],beta:['F16','F31']},pool:[],distribuidoEmMs:Date.now()};
 mesa.distribuidaEm={toMillis:()=>mesa.distribuidoEmMs};
 const fila=[],ouvir={};
 try{
  const arq=ler('a-noite/telao-publica.js');
  host.eval(arq.slice(arq.indexOf('  function aplicar(mesa,'),arq.indexOf('  function pararDeOuvir()'))
      .replace('const q=QUESTIONS[state.question]', 'const q=window.MosaicoCore.getSnapshot().questionData'));
  for(const [uid,w] of [['alfa',host],['beta',visitante]]){
   w.MOSAICO_ROOM={role:w===host?'master':'guest',code:'ABC234',players:[{id:'alfa'},{id:'beta'}]};
   w.MosaicoSalaPartida={atual:'peso',mestre:w===host,ritmoAtual:60,ritmo:async()=>60,abrir:async()=>({pergunta:'peso',variacao:'v02',jogadores:2})};
   w.MosaicoTelao={distribuir:async()=>({uid,inicio:mesa.distribuidoEmMs,mao:mesa.maos[uid],pool:mesa.pool,meuNome:uid,
    jogadores:[{uid:uid==='alfa'?'beta':'alfa',nome:'Investigador'}]}),
    ouvirMesa:fn=>{ouvir[uid]=fn;fn(mesa,uid);},pedir:async(tipo,dados)=>{fila.push({tipo,...dados,jogadorId:uid,recebidoEm:{toMillis:()=>mesa.distribuidoEmMs+100}});return true}};
   tocar(w,'#enterBtn');await new Promise(resolve=>setImmediate(resolve));
   citar(w,0,'regional',false);citar(w,0,'video',false);
   tocar(w,'[data-action=risk]');tocar(w,'[data-field="0"]');tocar(w,'#ressalvar');
  }
  const despacho=()=>{for(const a of fila.splice(0))assert.equal(host.aplicar(mesa,a),true);for(const uid of Object.keys(ouvir))ouvir[uid](mesa,uid)};
  despacho();
  assert.equal(mesa.coletivas[0].length,0);
  for(const w of [host,visitante]){
   tocar(w,'[data-action=risk]');tocar(w,'[data-field="0"]');
   if(w===visitante)assert.match(w.document.querySelector('#modalBody').textContent,/Propostas da mesa/);
   tocar(w,'[data-juntar="volume"]');tocar(w,'[data-juntar="copia"]');
   assert.equal(w.document.querySelectorAll('[data-juntos]').length,0);
   for(const id of ['volume','copia','regional','video'])tocar(w,'[data-juntar="'+id+'"]');
   const correta=w.MosaicoCore.getSnapshot().answers[0];
   const escolha=[...w.document.querySelectorAll('[data-juntos]')].find(el=>(decodeURIComponent(el.dataset.juntos)===correta)===(w===visitante));
   assert.ok(escolha);escolha.click();despacho();
  }
  assert.equal(mesa.assinaturas[0].uid,'beta');
  assert.equal(mesa.assinaturas[0].segunda,'video');
  assert.equal(mesa.coletivas[0].length,2);
  assert.equal(host.MosaicoCore.getSnapshot().locked.length,1);
 }finally{host.encerrarNavegador();visitante.encerrarNavegador()}
});

// O relógio avança mesmo se o navegador suspender os intervalos da aba.
function relogio(w,agora){
  const intervalos=new Set();
  w.Date.now=()=>agora;
  w.setInterval=fn=>{intervalos.add(fn);return fn};
  w.clearInterval=fn=>intervalos.delete(fn);
  return ms=>{agora+=ms;for(const tick of [...intervalos])tick();};
}
async function entrarSemCartas(w,mesa,pedidos){
  w.MOSAICO_ROOM={role:'guest',code:'ABC234',players:[{id:'alfa'},{id:'beta'}]};
  w.MosaicoSalaPartida={atual:'peso',mestre:false,ritmoAtual:30,ritmo:async()=>30,
    abrir:async()=>({pergunta:'peso',variacao:'v02',jogadores:2})};
  w.MosaicoTelao={
    distribuir:async()=>({uid:'alfa',inicio:mesa.distribuidoEmMs,mao:[],pool:[],meuNome:'Ana',jogadores:[{uid:'beta',nome:'Bia'}]}),
    ouvirMesa:fn=>fn(mesa,'alfa'),pedir:async(tipo,dados)=>{pedidos.push({tipo,...dados});return true},
  };
  tocar(w,'#enterBtn');
  await new Promise(resolve=>setImmediate(resolve));
}
function reservar(w,campo,id){
  tocar(w,'[data-action=risk]');tocar(w,'[data-field="'+campo+'"]');tocar(w,'[data-doc="'+id+'"]');
  tocar(w,'[data-consulta="turno"]');
  assert.equal(w.document.querySelector('#modal').open,false);
  assert.equal(w.document.querySelectorAll('[data-action]:disabled').length,3);
  assert.match(w.document.querySelector('#avisoAta').textContent,/próxima mão/);
}
test('Captura · sem moedas e sem cartas, a reserva atravessa uma recarga e só vale na virada da sala',async()=>{
  const inicio=1800000000000;
  const mesa={maos:{alfa:[],beta:['F16']},pool:[],distribuidoEmMs:inicio};
  const pedidos=[],w=carregar(),retorno=carregar();
  try {
    const passar=relogio(w,inicio+7000);
    w.eval(ler('a-noite/layout-compacto.js'));
    await entrarSemCartas(w,mesa,pedidos);
    assert.equal(w.MosaicoCore.getSnapshot().humanHand.length,0);
    assert.equal(w.MosaicoCore.getSnapshot().left,23);
    // Duas citações sem carta e dois erros consomem as dez moedas iniciais.
    citar(w,1,'copia',true);citar(w,1,'posto',true);
    assert.equal(w.document.getElementById('coins').textContent,'0');
    assert.equal(w.MosaicoCore.getSnapshot().left,23);
    reservar(w,0,'regional');
    w.next();w.atenderReserva();w.risk();w.document.querySelector('#adiantarMao').click();
    assert.equal(w.document.querySelector('#adiantarMao').hidden,true);
    assert.equal(w.document.querySelector('#modal').open,false);
    assert.equal(w.MosaicoCore.getSnapshot().left,23);
    tocar(w,'#verMinuta');tocar(w,'[data-ver=regional]');tocar(w,'#modalClose');
    passar(4000);
    assert.equal(w.MosaicoCore.getSnapshot().left,19);
    assert.equal(w.document.querySelectorAll('[data-action]:disabled').length,3);
    for(const k of Object.keys(w.sessionStorage))retorno.sessionStorage.setItem(k,w.sessionStorage.getItem(k));
    const avancar=relogio(retorno,inicio+11000);
    await entrarSemCartas(retorno,mesa,pedidos);
    assert.equal(retorno.MosaicoCore.getSnapshot().left,19);
    avancar(18999);retorno.next();retorno.risk();
    assert.equal(retorno.document.querySelector('#modal').open,false);
    assert.equal(retorno.document.querySelectorAll('[data-action]:disabled').length,3);
    assert.equal(pedidos.length,0);
    avancar(1);
    assert.equal(retorno.MosaicoCore.getSnapshot().left,30);
    assert.match(retorno.document.querySelector('#avisoAta').textContent,/Fonte disponível/);
    assert.equal(retorno.document.getElementById('horaAta').textContent,'Até 22h · 19:30');
    citar(retorno,0,'regional',true);
    assert.equal(pedidos.length,1);
    assert.equal(pedidos[0].tipo,'fechar');
    assert.equal(pedidos[0].fonte,'regional');
    assert.equal(retorno.document.getElementById('coins').textContent,'0');
  }finally{w.encerrarNavegador();retorno.encerrarNavegador()}
});

test('Captura · a entrada avulsa só adianta a reserva se descontar o resto da mão do prazo',()=>{
  const w=carregar('');
  try{
    const avancar=relogio(w,1800000000000);
    tocar(w,'#enterBtn');tocar(w,'[data-pace="60"]');
    assert.equal(w.testargs.contextoNoite,'avulsa');
    const snap=w.MosaicoCore.getSnapshot();
    const id=Object.values(snap.questionData.docs).find(d=>!d.cartas.some(c=>snap.humanHand.includes(c))).id;
    avancar(7500);reservar(w,0,id);
    w.next();w.risk();
    assert.equal(w.document.querySelector('#modal').open,false);
    assert.equal(w.MosaicoCore.getSnapshot().left,53);
    assert.equal(w.document.getElementById('adiantarMao').hidden,false);
    tocar(w,'#adiantarMao');
    assert.equal(w.document.getElementById('horaAta').textContent,'Até 22h · 19:00');
    assert.equal(w.document.getElementById('coins').textContent,'12');
    assert.equal(w.document.getElementById('adiantarMao').hidden,true);
    tocar(w,'[data-action=risk]');tocar(w,'[data-field="0"]');tocar(w,'[data-doc="'+id+'"]');
    tocar(w,'[data-consulta="0"]');assert.ok(w.document.querySelector('[data-a]'));
  }finally{w.encerrarNavegador()}
});

test('Captura · no Solo Lab a reserva espera os outros sete dossiês',()=>{
  const w=carregar('?soloLab=1');
  try{
    tocar(w,'#enterBtn');tocar(w,'[data-pace="30"]');
    const snap=w.MosaicoCore.getSnapshot();
    const id=Object.values(snap.questionData.docs).find(d=>!d.cartas.some(c=>snap.humanHand.includes(c))).id;
    reservar(w,0,id);
    for(let i=1;i<8;i++){
      assert.equal(w.MosaicoCore.getSnapshot().turn,i);
      assert.equal(w.document.getElementById('adiantarMao').hidden,true);
      w.risk();assert.equal(w.document.querySelector('#modal').open,false);
      w.MosaicoCore.solo.finishTurn('Observou.');
    }
    assert.equal(w.MosaicoCore.getSnapshot().turn,0);
    tocar(w,'[data-action=risk]');tocar(w,'[data-field="0"]');tocar(w,'[data-doc="'+id+'"]');
    tocar(w,'[data-consulta="0"]');assert.ok(w.document.querySelector('[data-a]'));
  }finally{w.encerrarNavegador()}
});

test('Captura · livro e parecer repetem a mesma origem e o arquivo permite outra conferência',async()=>{
  const pedidos=[],w=carregar();
  try{
    await entrarSemCartas(w,{maos:{alfa:[],beta:[]},pool:[],coletivas:{3:[]},distribuidoEmMs:Date.now()},pedidos);
    tocar(w,'[data-action=risk]');tocar(w,'[data-field="3"]');
    tocar(w,'[data-juntar=balanco]');tocar(w,'[data-juntar=revisao]');
    assert.match(w.document.getElementById('balancoProposta').textContent,/mesma origem/);
    assert.equal(w.document.querySelectorAll('[data-juntos]').length,0);
    assert.equal(pedidos.length,0);
    tocar(w,'[data-juntar=revisao]');tocar(w,'[data-juntar=arquivo]');
    const resposta=w.MosaicoCore.getSnapshot().answers[3];
    const acerto=[...w.document.querySelectorAll('[data-juntos]')].find(b=>decodeURIComponent(b.dataset.juntos)===resposta);
    assert.ok(acerto);acerto.click();
    assert.equal(pedidos.length,1);
    assert.equal(pedidos[0].fonte,'balanco');assert.equal(pedidos[0].segunda,'arquivo');
    assert.equal(pedidos[0].coletiva,true);
  }finally{w.encerrarNavegador()}
});

test('Captura · parecer e reabertura identificam a origem mesmo sem parecer do Caderno',()=>{
  for(const [url,rotulo] of [['','Partida avulsa'],['?from=celular&pergunta=peso&var=v02','Continuação da manhã']]){
    const w=carregar(url);
    try{
      const avancar=relogio(w,1800000000000);
      w.MosaicoCaso.fecharPartida=()=>null;
      tocar(w,'#enterBtn');tocar(w,'[data-pace="30"]');
      assert.equal(w.MosaicoCore.origemDaPauta(w.MosaicoCore.getSnapshot().question),rotulo);
      tocar(w,'#verMinuta');
      assert.ok(w.document.getElementById('modalBody').textContent.includes(rotulo));
      tocar(w,'#modalClose');
      avancar(1200000);
      assert.ok(w.MosaicoCore.getSnapshot().encerrada);
      assert.ok(w.document.getElementById('modalBody').textContent.includes(rotulo));
      tocar(w,'#modalClose');tocar(w,'#verMinuta');
      assert.ok(w.document.getElementById('modalBody').textContent.includes(rotulo));
    }finally{w.encerrarNavegador()}
  }
});
