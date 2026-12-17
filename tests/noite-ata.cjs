/* node tests/noite-ata.cjs · controle de regras. Não acessa a conta nem o Firebase. */
const fs=require('node:fs'), vm=require('node:vm'), path=require('node:path'), assert=require('node:assert/strict');
const src=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
function aparelho() {
  const store=new Map(), cache={};
  const localStorage={getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)};
  const el=id=>cache[id]??={id,classList:{add(){},remove(){},toggle(){}},dataset:{},style:{},
    showModal(){this.open=true},close(){this.open=false},querySelectorAll:()=>[],querySelector:k=>el(k),addEventListener(){}};
  const c={console,URL,URLSearchParams,location:{search:'',href:'http://local/a-noite/'},
    localStorage,sessionStorage:localStorage,document:{getElementById:el,querySelectorAll:()=>[],querySelector:k=>el(k)},
    MOSAICO_ROOM:{local:true},addEventListener(){},dispatchEvent(){},scrollTo(){},setInterval(){},clearInterval(){},
    CustomEvent:class{},MosaicoCaso:{iniciar(){},fecharPartida(){return {parecer:'Em teste'}}}};
  for(const id of ['modal','reabrirNoite','verMinuta','abrirCaderno','horaAta','avisoAta','turnPlayer','turnTimer','coins',
    'questionGrid','enterBtn','scoreBtn','drawerClose','modalClose','infoBtn','gameNature','gameTitle','questionBanner','fields',
    'handCount','hand','opponents','paceTitle','paceQuestion','modalBody','modalTitle','modalKicker']) c[id]=el(id);
  c.window=c;vm.createContext(c);
  const run=s=>vm.runInContext(s,c);
  for(const f of ['a-mesa/variacoes-carro-dados.js','a-mesa/variacoes-carro.js','a-mesa/celular-para-noite.js',
    'a-noite/ata.js','a-noite/game-fixed.js'])run(src(f));
  const tel=src('a-noite/telao-publica.js');
  run(tel.slice(tel.indexOf('  function aplicar(mesa,'),tel.indexOf('  function pararDeOuvir()')));
  return {c,run};
}
const {c,run}=aparelho();
const v=c.CARRO_VARIACOES.variacoes,ponte=c.MosaicoCelularParaNoite;
let casos=0, trechos=0;
for(const [id,dados]of Object.entries(v)) {
  const ids=Object.keys(dados.fragmentos);
  const handoff=ponte.buildHandoffPayload({variacao:id,pergunta:'peso',fragmentosRevelados:ids,
    ata:{declaracao:'Verificando',origens:ids},caderno:{parecer:'Pendente'}});
  const deck=ponte.seedCapturaDeck({allIds:ids,handoff});
  assert.deepEqual([...deck.seededIds],ids);
  assert.equal(deck.seededLabels[ids.indexOf('F16')],dados.fragmentos.F16.t);
  assert.equal(handoff.caderno.parecer,'Pendente');
  for(const k of Object.keys(dados.noite)) {
    const q=c.AtaNoite.criar(dados,k);
    assert.equal(q.fields.length,5);
    assert.ok(!JSON.stringify(q).includes('undefined'));
    assert.equal(q.fields.some(x=>dados.noite[k].fields.includes(x)),false);
    assert.equal(dados.noite[k].answers.every((a,i)=>q.answers[i]===a),false);
    run("aplicarVariacaoNoite('"+id+"'); state.question='"+k+"';setup();");
    const m={maos:{participante:[]},coletivas:{},distribuidoEmMs:Date.now()};
    assert.equal(c.AtaNoite.independentes(q,'balanco','revisao'),false);
    assert.equal(c.AtaNoite.independentes(q,'volume','copia'),false);
    for(let i=0;i<5;i++){
      assert.equal(new Set(q.options[i]).size,q.options[i].length);
      assert.ok(q.options[i].includes(q.answers[i]));
      const provas=Object.values(q.docs).filter(d=>c.AtaNoite.julgar(q,i,d.id,q.answers[i]));
      const a=provas[0],b=provas.find(p=>c.AtaNoite.independentes(q,a.id,p.id));
      assert.ok(b,'Falta outra origem em '+id+' / '+k+' / '+q.fields[i]);
      assert.notEqual(a.texto,b.texto);
      m.coletivas[i]=[];
      assert.ok(c.aplicar(m,{tipo:'fechar',coletiva:true,campo:i,jogadorId:'participante',
        fonte:a.id,segunda:b.id,valor:q.answers[i]}));
      assert.equal(m.assinaturas[i].uid,'participante');
      assert.equal(m.assinaturas[i].segunda,b.id);
      assert.equal(c.AtaNoite.julgar(q,i,'copia',q.answers[i]),false);
      assert.equal(c.AtaNoite.julgar(q,i,provas[0].id,q.options[i][1]),false);
      trechos++;
    }
    run("for(let i=0;i<5;i++){const d=Object.values(consulta().docs).find(d=>d.origem===consulta().fontes[i]);state.espera[i]=d.id;entregar(i,d,consulta().answers[i]);}");
    assert.equal(run('fimDado && pontuar().total'),100);
    casos++;
  }
}
run("aplicarVariacaoNoite('v02');state.question='peso';setup();state.coins=0;state.espera[0]='copia';entregar(0,consulta().docs.copia,consulta().answers[0])");
assert.equal(run('state.burned.has(0)'),true);
run("state.espera[0]='regional';entregar(0,consulta().docs.regional,consulta().answers[0])");
assert.equal(run('state.revisoes[0] && pontuar().total'),20);
run("for(let i=1;i<5;i++)MosaicoCore.solo.risk(2,i,true); MosaicoCore.solo.finishTurn('fim')");
assert.equal(run('fimDado && pontuar().total'),20);
run("setup();state.prazo=Date.now()-1;conferirFim()");
assert.equal(run('fimDado && state.ressalvas.size'),5);
run("setup();state.uid='p1';const mesa={maos:{p1:['F01'],p2:['F04']},pool:['F02'],distribuidoEmMs:Date.now()};");
assert.equal(run("aplicar(mesa,{tipo:'fechar',campo:0,jogadorId:'p2',nome:'Você',fonte:'copia',valor:consulta().answers[0]})"),false);
assert.equal(run("aplicar(mesa,{tipo:'fechar',campo:0,jogadorId:'p2',nome:'Você',fonte:'regional',valor:consulta().answers[0]})"),true);
assert.equal(run("aplicar(mesa,{tipo:'fechar',campo:0,jogadorId:'p1',nome:'Você',fonte:'regional',valor:consulta().answers[0]})"),false);
run("aplicarMesa(mesa,'p1')");
assert.equal(run('pontuar().total'),0);
run("state.uid='p2';aplicarMesa(mesa,'p2')");
assert.equal(run('pontuar().total'),20);
run("aplicar(mesa,{tipo:'ressalvar',jogadorId:'p1',campo:3});");
assert.equal(run('!!mesa.fechados[3]'),false);
run("aplicar(mesa,{tipo:'ressalvar',jogadorId:'p2',campo:3});");
assert.equal(run('!!mesa.fechados[3]'),false);
assert.equal(run('mesa.coletivas[3].length'),0);
run("function juntos(campo,uid,fonte,segunda,ok=true){return aplicar(mesa,{tipo:'fechar',coletiva:true,campo,jogadorId:uid,fonte,segunda,valor:consulta().options[campo][ok?0:1]})}");
assert.equal(run("juntos(3,'p2','volume','copia')"),false);
assert.equal(run("juntos(3,'p2','balanco','revisao',false)"),false);
assert.equal(run("juntos(3,'p2','balanco','revisao')"),false);
assert.equal(run("juntos(3,'p1','revisao','balanco')"),false);
assert.equal(run('mesa.coletivas[3].length'),0);
assert.equal(run("juntos(3,'p2','balanco','arquivo',false)"),true);
assert.equal(run("juntos(3,'p2','balanco','arquivo')"),false);
assert.equal(run("juntos(3,'p1','revisao','arquivo')"),true);
assert.equal(run("mesa.assinaturas[3].uid"),'p1');
assert.equal(run("juntos(3,'p1','revisao','arquivo')"),false);
run("for (const uid of ['p1','p2'])aplicar(mesa,{tipo:'ressalvar',jogadorId:uid,campo:4})");
assert.equal(run("juntos(4,'p1','posto','regional')"),true);
assert.equal(run("juntos(4,'p2','revisao','arquivo',false)"),true);
assert.equal(run('mesa.assinaturas[4].ressalva'),true);
run("aplicar(mesa,{tipo:'capturar',jogadorId:'p2',alvo:'p1'});");
assert.equal(run("mesa.maos.p1.length===0 && mesa.maos.p2.includes('F01')"),true);
console.log('Ata da Noite ·',casos,'configurações ·',trechos,'trechos · crédito por uid, retomada, prazo, captura, revisão, ressalva e bot final OK');
