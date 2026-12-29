import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';

const ler=arquivo=>readFileSync(new URL('../'+arquivo,import.meta.url),'utf8');
function simular(papel='',doc={}){
 const dom=new JSDOM(ler('a-mesa/celular.html').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,''),{url:'http://localhost/a-mesa/celular.html',runScripts:'dangerously'});
 const w=dom.window;
 w.scrollTo=()=>{};
 w.MOSAICO_ROOM=papel?{code:'SALA',role:papel,players:[{id:'master'},{id:'guest'}]}:{local:true};
 w.DragonSala={auth:{currentUser:{uid:papel}},acao(){}};
 w.MosaicoCaso={iniciar(x){this.ultima=x},fecharPartida(){return {parecer:'Teste'}}};
 if(papel && !Object.hasOwn(doc,'ativa'))doc.ativa=true;
 w.ponte={fs:{
   doc(){return 'sala'},
   async runTransaction(db,fn){
     const escritas=[];
     const retorno=await fn({get:async()=>({exists:()=>true,data:()=>structuredClone(doc)}),
       update:(ref,patch)=>escritas.push([ref,patch])});
     for(const [ref,patch] of escritas)await this.updateDoc(ref,patch);
     return retorno;
   },
   async getDoc(){return {exists:()=>true,data:()=>doc}},
   async updateDoc(ref,patch){for(const [chave,valor]of Object.entries(patch)){const [a,b]=chave.split('.');(doc[a]??={})[b]=valor}}
 }};
 const executar=(arq)=>{const s=w.document.createElement('script');s.textContent=ler(arq).replace('if (api) return api;','return window.ponte;');w.document.body.appendChild(s)};
 for(const a of ['hipoteses-por-camada.js','a-mesa/ata-carro.js','a-mesa/fragmentos.js','a-mesa/variacoes-carro-dados.js','a-mesa/variacoes-carro.js','a-mesa/pauta-da-mesa.js'])executar(a);
 w.MosaicoPauta={...w.MosaicoPauta,abertura:fn=>fn(),ouvirPartida(){},arbitrarPlacar(){},async entregarNota(){return true},marcarFechadaSala(){},abrirFase(){}};
 executar('a-mesa/game.js');
 return w;
}
const proximo=()=>new Promise(r=>setTimeout(r,5));
test('Agência 0417 · os 90 pareceres usam perguntas, provas e respostas da mesma ocorrência',async()=>{
 const w=simular();
 try{
  w.document.getElementById('chooseGame').click();await proximo();
  assert.equal(w.eval('state.screen'),'briefing');
  const results=w.eval(`(()=>{

 const t=[];
 for(const v of Object.keys(CarroVariacoes.dados().variacoes)){
  for(const k of Object.keys(PARTIDAS)){
   aplicarVariacao(v);selectGame(k);state.colhidos=new Set(sensoriais());
   abrirFase('evidence');state.aberto=3;renderDossie();
   const g=PARTIDAS[k];
   for(const c of g.centrais)$('dossierWaves').querySelector('[data-f="'+c+'"]').click();
   abrirFase('hypothesis');
   const hip=$('hypothesisList').textContent;
   if(/registros desta mesa sustentam/.test(hip))throw Error('legenda');
   if(window.MosaicoHipotesesCamada.hypothesisOptions('carro-forte').length!==5)throw Error('HPC');
   $('hypothesisList').querySelector('input[value="'+g.hipotese+'"]').click();
   abrirFase('mosaic');$('relationGrid').querySelector('[data-r="'+g.relacao+'"]').click();
   abrirFase('final');
   const form=$('finalForm');
   for(const [label,opts,certa]of g.fields)form.elements.namedItem(label).value=certa;
   form.elements.namedItem('__hip').value=g.hipotese;
   form.elements.namedItem('__teste').value=g.testes[0];
   form.elements.namedItem('__confianca').value='Moderada';
   form.elements.namedItem('__exame').value='manter';
   if(!form.checkValidity())throw Error('form '+k+' '+v);
   form.requestSubmit();
   if(!state.ata?.sustentada) throw Error('ata '+k+' '+v+JSON.stringify(pontuar()));
   if(pontuar().total!==100)throw Error('pontos '+JSON.stringify(pontuar()));
   renderScore();go('score');t.push(k+v);
  }
 }
 return {total:t.length,largura:document.documentElement.scrollWidth,id:state.variacao};

  })()`);
  assert.equal(results.total,90);
  w.document.getElementById('reopenCase').click();await proximo();
  assert.equal(w.eval('state.variacao'),results.id);
  w.document.getElementById('playAgain').click();await proximo();
  assert.notEqual(w.eval('state.variacao'),results.id);
 }finally{w.close()}
});
test('Mestre e convidado · reabertura mantém os fatos, outra investigação muda a ocorrência',async()=>{
 const doc={},m=simular('master',doc),j=simular('guest',doc);
 try{
  let anterior='';
  for(const passo of ['chooseGame','reopenCase','playAgain']){
   m.document.getElementById(passo).click();await proximo();
   j.document.getElementById(passo==='chooseGame'?passo:'playAgain').click();await proximo();
   const id=m.eval('state.variacao');
   assert.ok(id);
   assert.equal(j.eval('state.variacao'),id);
   assert.equal(m.eval('state.game'),j.eval('state.game'));
   assert.equal(m.eval('state.game'),doc.partida.pergunta);
   assert.equal(m.MosaicoPauta.rodadaAtual(),doc.partida.abertaEmMs);
   assert.equal(j.MosaicoPauta.rodadaAtual(),doc.partida.abertaEmMs);
   assert.equal(m.eval('JSON.stringify(PARTIDAS[state.game].fields)'),j.eval('JSON.stringify(PARTIDAS[state.game].fields)'));
   if(passo==='reopenCase')assert.equal(anterior,id);
   if(passo==='playAgain')assert.notEqual(anterior,id);
   anterior=id;
  }
 }finally{m.close();j.close()}
});
test('A Mesa · não antecipa o arquivo da Noite, nem presume a origem particular na v10',()=>{
 const w=simular();
 try{
  const resultado=w.eval(`(()=>{
   let casos=0;
   for(const [vid,v] of Object.entries(CarroVariacoes.dados().variacoes))for(const k of Object.keys(v.partidas)){
    aplicarVariacao(vid);selectGame(k);
    const g=PARTIDAS[k];
    if(g.answer!==g.limite || JSON.stringify(passosDaRevelacao(false)).includes(v.partidas[k].answer))
      throw Error('Reconstituição antecipada '+vid+' '+k);
    if(k==='janela'&&g.title.includes(v.dur))throw Error('Duração no título');
    if(k==='proteger'&&v.narracao.quando==='manha'&&g.fields[1][2]!=='Ainda não é possível determinar')
      throw Error('Extrato ainda indisponível '+vid);
    casos++;
   }
   return casos;
  })()`);
  assert.equal(resultado,90);
 }finally{w.close()}
});

test('A Mesa · distingue despacho correto, alegação indevida e ausência de declaração',()=>{
 const w=simular();
 try{
  const despachos=w.eval(`(()=>{
   const itens=[];
   for(const opcao of [0,1,null]){
    aplicarVariacao('v01');selectGame('peso');state.colhidos=new Set(sensoriais());
    abrirFase('evidence');state.aberto=3;abrirFase('final');
    if(opcao!==null)$('finalForm').elements.namedItem('__hip').value=HIPOTESES[opcao].id;
    entregarDecisao();
    itens.push(state.ata.procedimento);
   }
   return itens;
  })()`);
  assert.deepEqual([...despachos],['manter','retificar','completar']);
 }finally{w.close()}
});

test('A Mesa · notas simultâneas chegam uma vez e a rodada anterior fica fora do placar',async()=>{
 const w=simular();
 try{
  let escuta,liberar;
  const pausa=new Promise(resolve=>{liberar=resolve});
  const sala={ativa:true,partida:{pergunta:'peso',variacao:'v01',abertaEmMs:320}};
  const dados={sala},listas=[];
  const lerDoc=ref=>({exists:()=>!!dados[ref],data:()=>dados[ref]});
  const escrever=(ref,patch)=>{
   for(const [chave,valor] of Object.entries(patch)){
    if(chave.startsWith('partida.'))sala.partida[chave.slice(8)]=valor;
    else dados[ref][chave]=valor;
   }
  };
  w.MOSAICO_ROOM={code:'ABC234',role:'master'};
  w.ponte={fs:{
   doc:()=> 'sala',getDoc:async ref=>lerDoc(ref),getDocFromServer:async ref=>lerDoc(ref),orderBy(){},query(){},collection(){},
   onSnapshot(q,fn){escuta=fn;return ()=>{};},
   runTransaction:async(db,fn)=>{
    // A abertura da pauta também é transacional. Pausar somente a fila
    // de notas, depois de o mestre ter reivindicado esta rodada.
    if(escuta)await pausa;
    return fn({get:async ref=>lerDoc(ref),update:escrever});
   },
   getDocs:async()=>({size:2}),
  }};
  w.eval(ler('a-mesa/pauta-da-mesa.js').replace('if (api) return api;','return window.ponte;'));
  const api=w.MosaicoPauta;
  await api.escolher(()=>null);
  await api.arbitrarPlacar((lista,n,total)=>listas.push({lista,n,total}));
  const enviar=(ref,jogadorId,pontos,rodada=320)=>{
    dados[ref]={tipo:'placar',partida:'peso',jogadorId,pontos,rodada,nome:jogadorId};
    const doc={ref,data:()=>dados[ref]};
    escuta({docChanges:()=>[{type:'added',doc}],docs:[doc]});
  };
  enviar('a','p1',75);enviar('antiga','p2',95,190);enviar('b','p2',80);enviar('repetida','p2',50);
  liberar();await new Promise(resolve=>setImmediate(resolve));
  assert.equal(sala.partida.placar.p1.pontos,75);
  assert.equal(sala.partida.placar.p2.pontos,80);
  assert.equal(listas.at(-1).n,2);
  assert.equal(listas.at(-1).total,2);
  for(const k of ['a','antiga','b','repetida'])assert.ok(dados[k].atendido);
 }finally{w.close()}
});

test('Conferência da tarde · cinco anexos lacrados antes do resultado e decisão pessoal preservada',()=>{
 const w=simular(),d=w.document,clique=id=>d.getElementById(id).click();
 try{
  let levado;
  w.MosaicoCelularParaNoite={goToNoite:x=>{levado=x.handoff}};
  const dados=w.CarroVariacoes.dados().variacoes;
  for(const [id,v] of Object.entries(dados)){
   w.eval("aplicarVariacao('"+id+"');selectGame('peso');state.colhidos=new Set(sensoriais());abrirFase('evidence');state.aberto=3;abrirFase('final');$('finalForm').elements.namedItem('__hip').value=HIPOTESES[0].id;entregarDecisao();renderScore();go('score')");
   const anexo=w.MosaicoCaso.ultima.anexo;
   const tarde=v.narracao.quando==='manha';
   assert.equal(anexo(),!tarde);
   assert.equal(d.getElementById('anexoTarde').hidden,!tarde);
   assert.ok(d.querySelector('[data-screen=score] #ataAcoes button'));
   if(!tarde)continue;
   const original=w.eval('state.ata.declaracao');
   levado=null;clique('toNoite');assert.equal(levado,null);
   clique('receberAnexo');assert.equal(anexo(),true);
   if(id==='v01'){
    const anexo=d.querySelector('#anexoTarde').textContent;
    for(const t of ['420.000','480.000','ML-8847','ML-8842'])assert.ok(anexo.includes(t));
   }
   if(id==='v04')clique('adiarAnexo');
   else{
    d.querySelector('[name=ato][value=manter]').click();
    d.querySelector(id==='v07'?'[name=saldo][value=intacto]':'[name=saldo][value=saldo]').click();
    d.getElementById('formAdendo').requestSubmit();
   }
   clique('toNoite');
   assert.equal(levado.ata.declaracao,original);
   assert.equal(levado.ata.tarde.confirmado,!['v04','v07'].includes(id));
   if(id==='v01')assert.ok(levado.ata.tarde.texto.includes('60.000'));
  }
 }finally{w.close()}
});
