import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';
const ler=arq=>readFileSync(new URL('../'+arq,import.meta.url),'utf8');
function abrir(t){
  const {window:w}=new JSDOM(ler('a-noite/index.html'),{url:'https://noite.test/a-noite/?from=celular&pergunta=peso&var=v02',runScripts:'outside-only'});
  t.after(w.close.bind(w));w.scrollTo=()=>{};
  w.HTMLDialogElement.prototype.showModal=function(){this.open=true};
  w.HTMLDialogElement.prototype.close=function(){this.open=false};
  w.MOSAICO_ROOM={local:true};
  w.eval(ler('investigar.js'));
  for(const arq of ['a-mesa/variacoes-carro-dados.js','a-mesa/variacoes-carro.js',
    'a-mesa/celular-para-noite.js','a-noite/ata.js','a-noite/game-fixed.js','a-noite/touch-router.js'])w.eval(ler(arq));
  const el=s=>w.document.querySelector(s);
  el('#enterBtn').click();el('[data-pace="60"]').click();
  return {w,el};
}
test('Captura · o balanço distingue revisão, registro e crédito sem exigir parecer do Caderno',t=>{
  const {w,el}=abrir(t);
  assert.equal(el('#balancoNoite'),null);
  function tentativa(i,id){
    const consultar=()=>{el('[data-action=risk]').click();el('[data-field="'+i+'"]').click();el('[data-doc="'+id+'"]').click()};
    consultar();
    const reserva=el('[data-consulta]').dataset.consulta==='turno';
    el('[data-consulta]').click();
    if(reserva){el('#adiantarMao').click();consultar();el('[data-consulta="0"]').click();}
    const certa=w.MosaicoCore.getSnapshot().answers[i];
    [...w.document.querySelectorAll('[data-a]')].find(b=>decodeURIComponent(b.dataset.a)===certa).click();
  }
  tentativa(0,'copia');
  for(const [i,id] of ['regional','turno','posto','balanco','revisao'].entries())tentativa(i,id);
  assert.equal(w.MosaicoCore.getSnapshot().encerrada,true);
  el('#balancoNoite').click();
  const painel=el('#mosaico-balanco').shadowRoot;
  assert.match(painel.querySelector('main').textContent,/5 de 5.+reviu/);
  assert.equal(painel.querySelector('[data-ver="linha"]'),null);
  painel.querySelector('nav [data-ver="jogo"]').click();
  const eventos=painel.querySelectorAll('li');
  assert.match(eventos[0].textContent,/leitura a rever/);
  assert.match(eventos[1].textContent,/proposta fundamentada/);
  assert.doesNotMatch(painel.querySelector('main').textContent,/undefined|NaN/);
  painel.querySelector('[data-ver="sair"]').click();
  assert.equal(el('#mosaico-balanco'),null);assert.ok(el('#modal').open);
});
test('Captura · a revisão coletiva mostra somente o par do próprio participante',t=>{
  const {w}=abrir(t);
  const dados=w.MosaicoCore.getSnapshot().questionData;
  // Isolar o estado artificial desta proposta sem abrir uma sala externa.
  const executar=w.eval('(state,p,q)=>{'+w.passosDaNoite.toString()+';return passosDaNoite(p,q)}');
  const proposta={uid:'eu',fonte:'turno',segunda:'regional',valor:'Minha leitura'};
  const state={uid:'eu',autores:new Map(),tentativas:{},coletivas:{1:[proposta,{...proposta,uid:'terceiro',valor:'Declaração de outra pessoa'}]}};
  const texto=JSON.stringify(executar(state,{fechados:0},dados));
  assert.match(texto,/Minha leitura/);assert.doesNotMatch(texto,/outra pessoa|terceiro/);
});
