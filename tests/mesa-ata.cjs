/* Executar com node tests/mesa-ata.cjs. Sementes 1 a 100, sem rede.
 * É uma verificação das regras com respostas conhecidas. */
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const src=f=>fs.readFileSync(path.join(__dirname,'../a-mesa',f),'utf8');
const contexto={assert,window:{},document:{querySelector:()=>true},URLSearchParams,location:{search:''},console};
vm.createContext(contexto);
for(const script of ['fragmentos.js','variacoes-carro-dados.js','variacoes-carro.js','ata-carro.js'])vm.runInContext(src(script),contexto);
const game=src('game.js');
function parte(a,b){const i=game.indexOf(a),j=game.indexOf(b,i);assert(i>=0&&j>i);return game.slice(i,j);}
const motor=[
 parte('const FRAGMENTOS=', 'const TEMPOS='),
 parte('const embaralhar=', 'function go(name)'),
 parte('function faltantes(', 'const RODIZIO='),
 parte('function ordenar(opts,','function optionList('),
 parte('function pontuar()', 'function passosDaRevelacao(')
].join('\n');
vm.runInContext(motor+`
const CV=window.CarroVariacoes, refs={PARTIDAS,FRAGMENTOS,RELACOES,HIPOTESES};
const contagem={total:0,completa:0,quem:0,semF31ComAutoria:0,semProva:0,perda:0};
for(const v of Object.values(CV.dados().variacoes))for(const k of Object.keys(v.partidas)){
 CV.aplicar(v.id,refs,{jogadores:2,codigo:'teste'});
 state.game=k;
 window.AtaCarro.aplicar(v,k,refs,CV.dados().elenco,ordenar);
 const g=PARTIDAS[k];
 assert.equal(g.fields.length,5);
 assert.equal(HIPOTESES.filter(h=>h.canonica).length,1);
 assert.equal(new Set(HIPOTESES.map(h=>h.id)).size,HIPOTESES.length);
 assert.equal(HIPOTESES.some(h=>/registros desta mesa sustentam|uma parte do que|vai além do que/i.test(h.t+h.d)),false);
 if(k==='quem')assert(g.obrigatorios.includes('F31'));
 if(k==='peso'||k==='roubo'){
  const campo=g.fields.find(f=>f[3].length===1&&f[3][0]==='F16');
  assert.equal(campo[2]==='Ainda não é possível determinar',v.narracao.quando==='manha');
 }
 for(const [label,ops,certa,ids] of g.fields){
  assert(ops.includes(certa),label);
  assert(ops.length===new Set(ops).size,label);
  assert(ids.every(c=>FRAGMENTOS[c]),label);
 }
 for(const d of Object.keys(DURACOES))for(let i=1;i<=100;i++){
  state.duration=d;state.sementeDossie=i;state.lotes=montarLotes();
  state.colhidos=new Set(sensoriais());montarDossie();state.aberto=3;
  const tem=mao();
  assert(g.centrais.every(c=>tem.has(c)));
  assert(!state.tercos[0].some(c=>FRAGMENTOS[c].fecho));
  state.final=Object.fromEntries(g.fields.map(([label,,certa])=>[label,certa]));
  state.hipoteseProv=state.hipoteseFinal=g.hipotese;
  state.teste=g.testes[0];state.exame='manter';state.confianca='Moderada';
  state.marcados=new Set(g.centrais);state.relacoes=new Set([g.relacao]);
  const s=pontuar();
  assert.equal(s.total,100,v.id+' '+k+' '+d);
  assert.equal(s.sustentada,true);
  contagem.total++;contagem.completa++;
  if(k==='quem'){
   contagem.quem++;
   if(!tem.has('F31'))contagem.semF31ComAutoria++;
  }
  state.marcados.delete(g.obrigatorios[0]);
  const insuficiente=pontuar();
  assert(!insuficiente.sustentada&&insuficiente.total<100&&insuficiente.hipotese===0);
  contagem.semProva++;
  state.marcados.add(g.obrigatorios[0]);
  state.teste=g.testes[1];
  assert(!pontuar().sustentada);
  state.teste=g.testes[0];
  state.colhidos.clear();montarDossie();state.aberto=3;
  assert(!sensoriais().some(c=>mao().has(c)));
  assert(pontuar().total<100);
  contagem.perda++;
 }
}
assert.equal(contagem.total,27000);
assert.equal(contagem.quem,4500);
assert.equal(contagem.semF31ComAutoria,0);
console.log(contagem);
`,contexto);
