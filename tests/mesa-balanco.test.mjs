import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';

const ler=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
function montar(t){
 const html=ler('a-mesa/celular.html').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'');
 const {window:w}=new JSDOM(html,{url:'https://teste.invalid/a-mesa/celular.html',runScripts:'dangerously'});
 t.after(()=>w.close());
 w.scrollTo=()=>{};w.MOSAICO_ROOM={local:true};
 const carregar=f=>{const s=w.document.createElement('script');s.textContent=ler(f);w.document.body.appendChild(s)};
 const chamadas=[],contextos=[];
 carregar('investigar.js');
 const original=w.MosaicoCaso;
 w.MosaicoCaso={...original,iniciar(d){contextos.push(d);return original.iniciar(d)},
   abrirBalanco(d){chamadas.push(d);return original.abrirBalanco(d)}};
 for(const f of ['ata-carro.js','fragmentos.js','variacoes-carro-dados.js','variacoes-carro.js','pauta-da-mesa.js'])carregar('a-mesa/'+f);
 w.MosaicoPauta={...w.MosaicoPauta,abertura:fn=>fn(),ouvirPartida(){},arbitrarPlacar(){},entregarNota(){},marcarFechadaSala(){},abrirFase(){}};
 carregar('a-mesa/game.js');
 const botao=()=>[...w.document.querySelectorAll('.screen.active button')].find(b=>b.textContent==='Minha investigação');
 return {w,chamadas,contextos,botao};
}

test('Manhã · exibe a própria revisão somente no relatório, mesmo com telão e sem uso do Caderno',t=>{
 const {w,chamadas,contextos,botao}=montar(t);
 w.eval(`aplicarVariacao('v01');selectGame('peso');state.colhidos=new Set(sensoriais());
   abrirFase('evidence');state.aberto=3;renderDossie();abrirFase('hypothesis');
   state.hipoteseProv=HIPOTESES.find(h=>h.id!==PARTIDAS.peso.hipotese).id;
   abrirFase('mosaic');abrirFase('final');state.telao=true;
   $('finalForm').elements.namedItem('__hip').value=PARTIDAS.peso.hipotese;
   $('finalForm').elements.namedItem('__confianca').value='Alta';
   entregarDecisao();`);
 assert.equal(contextos.at(-1).modo,'mesa');
 assert.ok(!botao());w.balancoDoDespacho();assert.equal(chamadas.length,0);
 w.eval("renderScore();go('score')");
 botao().click();
 const painel=w.document.querySelector('#mosaico-balanco').shadowRoot;
 painel.querySelector('[data-ver=jogo]').click();assert.match(painel.querySelector('main').textContent,/Hipótese revista/);
 painel.querySelector('[data-ver=sair]').click();
 assert.ok(chamadas[0].some(e=>e.titulo==='Hipótese revista'));
 assert.match(chamadas[0].find(e=>e.reflexao).texto,/confiança alta/);
 assert.doesNotMatch(JSON.stringify(chamadas[0]),/Adendo|R\$ 480/);
 w.document.getElementById('receberAnexo').click();
 w.document.getElementById('adiarAnexo').click();
 botao().click();
 assert.equal(chamadas[1].at(-1).titulo,'Adendo adiado');
 assert.equal(chamadas[1].length,chamadas[0].length+1);
 w.MOSAICO_ROOM.role='telao';w.eval("go('score')");assert.ok(!botao());
 w.balancoDoDespacho();assert.equal(chamadas.length,2);
});

test('Manhã · ata sem resposta não inventa hipótese, confiança ou revisão',t=>{
 const {w,chamadas,botao}=montar(t);
 w.eval(`aplicarVariacao('v01');selectGame('peso');abrirFase('final');entregarDecisao();renderScore();go('score');`);
 botao().click();
 assert.match(JSON.stringify(chamadas[0]),/Sem declaração no prazo/);
 assert.doesNotMatch(JSON.stringify(chamadas[0]),/Hipótese mantida|Hipótese revista|Confiança alta|undefined/);
});
