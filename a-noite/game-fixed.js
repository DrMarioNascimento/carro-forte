/* MOSAICO A Noite — núcleo funcional restaurado */
const QUESTIONS = {peso:null,janela:null,roubo:null,antes:null,quem:null,proteger:null};
const FRAGMENTS=[];
const byId = (id) => FRAGMENTS.find((f) => f.id === id),
  state = {
    players: 8,
    question: null,
    pace: 30,
    turn: 0,
    coins: 12,
    score: 100,
    creditUsed: 0,
    hand: [],
    opponents: [],
    pool: [],
    log: [],
    locked: new Set(),
    lockedBy: new Map(), autores:new Map(), ressalvas:new Set(),
    burned: new Set(),
    left: 30,
    timer: null,
  };
const shuffle = (a) => a.sort(() => Math.random() - 0.5),
  go = (n) => {
    document
      .querySelectorAll('.screen')
      .forEach((s) => s.classList.toggle('active', s.dataset.screen === n));
    scrollTo(0, 0);
  },
  actorName = (slot = state.turn + 1) =>
    slot === 1
      ? 'Você'
      : state.opponents[slot - 2]?.name || `Arquivo ${String(slot).padStart(2, '0')}`;
const dialogEl = () => document.getElementById('modal');
function modal(k, t, b) {
  const d = dialogEl();
  modalKicker.textContent = k;
  modalTitle.textContent = t;
  modalBody.innerHTML = b;
  if (!d.open) d.showModal();
  d.scrollTop=0;modalBody.scrollTop=0;
}
function close() {
  const d = dialogEl();
  if (d.open) d.close();
}
function nota(texto) {
  if (!texto) return;
  state.log.push({ at: Date.now(), texto: String(texto) });
  if (state.log.length > 150) state.log.shift();
}
function outrosJogam() {
  return !state.naMesa && (localLab() || !!window.MosaicoSoloBots);
}
const adiantarMao = document.getElementById('adiantarMao');
function mostrarVez() {
  const aguardando=state.turn===0 && !!state.reserva;
  turnPlayer.textContent=aguardando?'Em espera':actorName();
  adiantarMao.hidden=!aguardando || state.naMesa || outrosJogam();
  document.querySelectorAll('[data-action]').forEach(b=>b.disabled=!rodando());
}
function atualizarTempo() {
  const seg=Math.max(0,Math.ceil((state.fimMao-Date.now())/1000));
  state.left=seg;
  turnTimer.textContent=String(Math.floor(seg/60)).padStart(2,'0')+':'+String(seg%60).padStart(2,'0');
}
function timer() {
  clearInterval(state.timer);
  if(fimDado||state.esperando)return;
  const agora=Date.now(),duracao=state.pace*1000;
  // Em sala, a distribuição fixa as viradas para todos, inclusive após recarga.
  state.fimMao=state.naMesa
    ? state.inicio+(Math.floor(Math.max(0,agora-state.inicio)/duracao)+1)*duracao
    : agora+duracao;
  if(state.reserva && state.turn===0 && agora<state.prazo) {
    if(agora>=state.reserva.liberarEm) atenderReserva();
    else avisarEspera();
  }
  mostrarVez();atualizarTempo();
  state.timer=setInterval(()=>{
    horaAtual();conferirFim();if(fimDado||state.esperando)return;
    atualizarTempo();
    if(state.left>0)return;
    if(!state.reserva){
      close();
      nota(actorName() + ': tempo esgotado.');
    }
    next();
  },1000);
}
function next() {
  if(fimDado||state.esperando)return;
  gravar();
  if((state.naMesa || (state.reserva && !outrosJogam())) && Date.now()<state.fimMao)return;
  state.turn=outrosJogam()?(state.turn+1)%state.players:0;
  timer();
}
function avisarEspera(){
  const {campo,id}=state.reserva;
  avisar('Reserva para a próxima mão · '+consulta().fields[campo]+' · '+consulta().docs[id].titulo+
    '. Enquanto espera, consulte a minuta ou o Caderno.');
}
function atenderReserva(){
  if(!state.reserva || state.turn!==0 || Date.now()<state.reserva.liberarEm || Date.now()>=state.prazo)return;
  const {campo,id}=state.reserva;
  state.reserva=null;
  if(state.locked.has(campo) || state.coletivas[campo]){
    avisar('A situação do trecho mudou durante a espera. Confira a ata antes de assinar.');
  }else{
    state.espera[campo]=id;
    avisar('Fonte disponível · '+consulta().docs[id].titulo+'. Em Assinar, escolha “'+consulta().fields[campo]+'”.');
  }
  gravar();render();
}
// Só no ensaio sem adversários é possível gastar de uma vez o tempo restante.
adiantarMao.onclick=()=>{
  if(fimDado||!state.reserva||state.naMesa||outrosJogam())return;
  const agora=Date.now();
  state.prazo-=Math.max(0,state.fimMao-agora);
  state.reserva.liberarEm=state.fimMao=agora;
  horaAtual();conferirFim();next();
};
function render() {
  coins.textContent = state.coins;
  handCount.textContent = state.hand.length;
  hand.innerHTML = state.hand
    .map(
      (f) =>
        `<article class="fragment depth"><strong>${f.title}</strong><p>${f.text}</p></article>`,
    )
    .join('');
  const q = QUESTIONS[state.question];
  if (q)
    fields.innerHTML = q.fields
      .map(
        (f, i) =>
          `<div class="field-row ${state.locked.has(i) ? 'locked' : ''}"><div><b>${f}</b><span>${state.locked.has(i) ? `FECHADO · ${PT(state.lockedBy.get(i) || '')}` : state.coletivas?.[i] ? (state.solicitados.has(i)?'PROPOSTA ENTREGUE':'REVISÃO COLETIVA') : state.reserva?.campo===i ? 'AGUARDANDO A PRÓXIMA MÃO' : state.espera?.[i] ? 'FONTE DISPONÍVEL' : state.burned.has(i) ? 'REVISÃO DISPONÍVEL' : 'ABERTO'}</span></div><span>${state.locked.has(i) ? '✓' : '○'}</span></div>`,
      )
      .join('');
  opponents.innerHTML = state.opponents
    .map(
      (o) =>
        `<div class="opponent"><b>${PT(o.name)}</b><span>${o.hand.length} fragmentos · observando</span></div>`,
    )
    .join('');
}
/* Os nomes de quem está na mesa, colhidos uma vez na repartição. O documento
   da mesa guarda só as mãos por uid — nome ali dentro seria a mesma verdade em
   dois lugares, e um deles ficaria velho. */
const NOMES = {};

/* A ata é comum. Só o uid vincula o crédito à pessoa. */
function pontuar() {
  const meus=[...state.autores].filter(([,uid])=>uid===state.uid).map(([i])=>i);
  const fechados=meus.length;
  const linhas=[['Trechos fundamentados',fechados,20*fechados]];
  return {linhas,total:20*fechados,fechados};
}
let fimDado=false;
function conferirFim(){
  if(fimDado||!state.question||state.esperando||!state.prazo)return;
  const q=consulta();
  if(Date.now()>=state.prazo){
    q.fields.forEach((f,i)=>{if(!state.locked.has(i)){state.locked.add(i);state.ressalvas.add(i);}});
  }
  if(state.locked.size<q.fields.length)return;
  fimDado=true; clearInterval(state.timer);state.reserva=null;adiantarMao.hidden=true;gravar();
  turnPlayer.textContent='Encerrada';turnTimer.textContent='00:00';
  verMinuta.textContent='Rever parecer';
  document.querySelector('.action-dock')?.classList.add('ata-encerrada');
  const p=pontuar();
  if(state.naMesa)window.MosaicoTelao.pedir('placar',{pontos:p.total,nome:nomeLocal(),saldo:state.coins});
  state.parecerFinal=window.MosaicoCaso?.fecharPartida();
  mostrarFim(p,q);
}
// As propostas e o placar coletivos ficam na ata. O balanço usa apenas as
// ações desta pessoa e as assinaturas que a sala efetivamente lhe atribuiu.
function passosDaNoite(p,q){
  const passos=[];
  if(state.continuidade?.ata?.procedimento){
    const a=state.retomada;
    passos.push({titulo:'Despacho da manhã',texto:a.concluida?procedimentos[a.passos.at(-1)]:'Você deixou a revisão do despacho em aberto.'});
    if(a.adendo)passos.push({titulo:'Conferência da tarde',texto:a.adendo});
  }
  const tentativas=Object.entries(state.tentativas).flatMap(([i,lista])=>lista.map(t=>({...t,i:Number(i)})));
  // Tentativas de versões anteriores não tinham uma posição na sequência.
  tentativas.sort((a,b)=>(a.ordem||0)-(b.ordem||0));
  for(const {i,id,valor,ok} of tentativas){
    const doc=q.docs[id];
    if(!doc||!q.fields[i])continue;
    passos.push({titulo:q.fields[i]+(ok?' · proposta fundamentada':' · leitura a rever'),
      texto:valor+' · '+doc.titulo+'. '+(ok?'O registro sustenta essa escolha.':'A fonte e a resposta não sustentaram o trecho em conjunto.')});
  }
  for(const [i,rodada] of Object.entries(state.coletivas)){
    const minha=rodada.find(item=>item.uid===state.uid);
    if(!minha||!q.docs[minha.fonte]||!q.docs[minha.segunda])continue;
    passos.push({titulo:'Minha proposta coletiva · '+q.fields[i],
      texto:minha.valor+' · '+q.docs[minha.fonte].titulo+' e '+q.docs[minha.segunda].titulo+'.'});
  }
  const revistas=q.fields.filter((_,i)=>state.autores.get(i)===state.uid&&state.tentativas[i]?.some(t=>!t.ok));
  const ponto=revistas.length?'Você reviu e fundamentou sua assinatura em '+revistas.join(', ')+'. Qual detalhe mudou sua leitura?':
    tentativas.some(t=>!t.ok)?'Reveja a primeira proposta sem sustentação. Faltava mudar a fonte ou a interpretação?':
    p.fechados?'Qual outra origem permitiria conferir uma das suas assinaturas?':'Que documento você escolheria para sustentar a primeira assinatura?';
  passos.push({titulo:'Fechamento da ata',texto:'Trechos assinados por você · '+p.fechados+' de '+q.fields.length+'. '+ponto,reflexao:true});
  return passos;
}
function mostrarFim(p,q){
  const pendentes=state.ressalvas.size;
  const c=state.parecerFinal;
  const ata=state.continuidade?.ata;
  const reconstituicao=window.CarroVariacoes?.dados()?.variacoes[state.variacao]?.partidas[state.question]?.answer;
  modal('PARECER DA AGÊNCIA · '+q.data,pendentes?'Ata com ressalvas':'Minuta retificada',
    '<p><b>'+origemDaPartida()+'</b> · '+PT(q.title)+'</p>'+
    (typeof window.MosaicoCaso?.abrirBalanco==='function'&&(!window.MOSAICO_ROOM?.role||['master','guest','player','local'].includes(window.MOSAICO_ROOM.role))?
      '<button type="button" id="balancoNoite" class="btn primary">Minha investigação</button>':'')+
    '<p>'+PT(pendentes?'As questões abertas seguem para conferência. Suspender a imputação até a verificação.':q.parecer)+'</p>'+
    q.fields.map((f,i)=>{
      const doc=q.docs[state.citados[i]],outra=q.docs[state.segundas[i]];
      const revisao=state.tentativas[i]?.find(t=>!t.ok);
      return '<div class="ata-doc"><b>'+PT(f)+'</b><p>'+PT(state.ressalvas.has(i)?q.pedidos[i]:q.answers[i])+'</p>'+
        '<small>'+PT(state.lockedBy.get(i)||'Prazo esgotado')+(doc?' · '+PT(fonte(doc)):'')+(outra?' + '+PT(fonte(outra)):'')+'</small>'+historicoColetivo(i)+
        (revisao?'<details><summary>Sua leitura anterior</summary>'+PT(revisao.valor)+' · '+PT(fonte(q.docs[revisao.id]))+'</details>':'')+'</div>';
    }).join('')+
    '<p><b>'+p.total+' pontos</b> · '+p.fechados+' de cinco trechos assinados por você. Cada um vale 20 pontos. Saldo para desempate · '+state.coins+'.</p>'+
    (c?.parecer?'<div class="ata-doc"><b>Caderno de provas</b><p>'+PT(c.parecer)+'</p><small>'+PT(c.rota||'')+' · '+Number(c.pontos||0)+' pontos no caderno</small></div>':'')+
    (ata?.procedimento?'<div class="ata-doc"><b>Seu despacho da manhã</b><p>'+PT(ata.declaracao)+'</p><small>'+
      PT(state.retomada.concluida?procedimentos[ata.procedimento]:'O despacho individual ficou pendente.')+'</small></div>':'')+
    (ata?.tarde?'<div class="ata-doc"><b>Adendo da tarde</b><p>'+PT(ata.tarde.texto)+'</p><small>'+PT(state.retomada.adendo||'Adendo em aberto.')+'</small></div>':'')+
    (reconstituicao?'<details class="ata-doc"><summary>Reconstituição completa do caso</summary><p>O arquivo final inclui dados que ainda não estavam disponíveis na reunião.</p><p>'+PT(reconstituicao)+'</p></details>':'')+
    '<div id="fimPlacar">'+(state.naMesa?'Aguardando a revisão dos outros dossiês…':'')+'</div>'+
    (!state.naMesa?'<div class="choice-list"><button id="outraLeitura" class="choice-item">Reabrir esta ocorrência</button><button id="outraNoite" class="choice-item">Investigar outro caso</button></div>':''));
  const balanco=document.getElementById('balancoNoite');
  if(balanco)balanco.onclick=()=>window.MosaicoCaso.abrirBalanco(passosDaNoite(p,q));
  if(!state.naMesa){
    document.getElementById('outraLeitura').onclick=()=>recomecar(true);
    document.getElementById('outraNoite').onclick=()=>recomecar(false);
  }
}
function recomecar(mesmo){
  const url=new URL(location.href);
  if(!mesmo)for(const k of ['from','sala','var','pergunta'])url.searchParams.delete(k);
  try {sessionStorage.setItem('cf:noite:reabrir',mesmo?'sim':'outro');} catch {}
  location.assign(url.href);
}
/* O placar da mesa chega pelo documento, e só quando todo mundo fechou: quem
   termina primeiro não pode ver a nota de quem ainda está jogando — é a regra
   do "sem ranking ao vivo", que vale até o último dossiê fechar. */
function pintarPlacar(placar) {
  const alvo = document.getElementById('fimPlacar');
  if (!alvo || !placar) return;
  const gente = Object.entries(placar);
  if (gente.length < state.opponents.length + 1) return;
  const ordem = gente.sort((a, b) => (b[1].pontos || 0) - (a[1].pontos || 0) || (b[1].saldo||0)-(a[1].saldo||0));
  alvo.innerHTML =
    '<b style="display:block;margin-bottom:6px">Placar da mesa</b>' +
    ordem
      .map(
        ([, v], i) =>
          `<div style="display:flex;justify-content:space-between;padding:5px 0">
             <span>${i + 1}º · ${PT(v.nome || 'Investigador')}</span><b>${v.pontos || 0}</b></div>`,
      )
      .join('');
}
/* A mesa manda, o estado local espelha. Chamado a cada mudança do documento:
   minha compra, a captura que alguém fez em mim, o campo que outro fechou. */
function aplicarMesa(mesa, uid) {
  const maos = mesa.maos || {};
  state.hand = (maos[uid] || []).map(byId).filter(Boolean);
  state.pool = mesa.pool || [];
  /* Do dossiê alheio guardo só o TAMANHO. Trazer os ids para cá seria pôr a
     mão de todo mundo dentro de cada telefone — e a captura é cega de
     propósito: leva um fragmento sorteado, não um escolhido. */
  state.opponents = Object.keys(maos)
    .filter((u) => u !== uid)
    .map((u) => ({ uid: u, name: NOMES[u] || 'Investigador', hand: new Array((maos[u] || []).length).fill(null) }));
  state.players = state.opponents.length + 1;
  if(!fimDado){
    state.locked.clear();state.lockedBy.clear();state.autores.clear();state.ressalvas.clear();
    Object.entries(mesa.fechados || {}).forEach(([i, nome]) => {
      const item=mesa.assinaturas?.[i];
      state.locked.add(+i);
      if(item?.ressalva)state.ressalvas.add(+i);
      if(item?.uid)state.autores.set(+i,item.uid);
      state.lockedBy.set(+i,item?.uid===uid?'Você':nome);
      if(item?.fonte)state.citados[i]=item.fonte;
      if(item?.segunda)state.segundas[i]=item.segunda;
    });
  }
  state.placar=mesa.placar;
  const anteriores=Object.keys(state.coletivas);
  state.coletivas=mesa.coletivas||{};
  state.solicitados.clear();
  for(const [id,pedido] of Object.entries(mesa.ressalvas||{})){
    if(!state.coletivas[id]&&pedido.includes(uid))state.solicitados.add(+id);
  }
  for(const [id,propostas] of Object.entries(state.coletivas)){
    if(state.locked.has(+id))continue;
    if(propostas.some(x=>x.uid===uid))state.solicitados.add(+id);
    if(!anteriores.includes(id)){
      avisar('Revisão coletiva aberta · '+consulta().fields[id]+'. Em Assinar, compare duas fontes até as 22h.');
      if(dialogEl().open&&document.getElementById('ressalvar')?.closest?.('dialog'))close();
    }
  }
  // A reconexão após 22h deve contabilizar as assinaturas já confirmadas na sala.
  if(state.esperando){state.esperando=false;timer();}
  render();conferirFim();pintarPlacar(mesa.placar);
}
function economiaInicial() {
  const ponte = window.MosaicoCelularParaNoite;
  const search = ponte?.parseHandoffSearch?.(location.search) || {
    fromCelular: new URLSearchParams(location.search).get('from') === 'celular',
  };
  const handoff = ponte?.resolveHandoff?.() || null;
  if (ponte?.deriveNoiteEconomy) {
    return ponte.deriveNoiteEconomy(handoff, { fromCelular: !!search.fromCelular });
  }
  if (search.fromCelular) return { coins: 10, handSize: 3, source: 'celular-sem-fecho' };
  return { coins: 12, handSize: 3, source: 'standalone' };
}
function setup() {
  const q = QUESTIONS[state.question];
  const eco = economiaInicial();
  const ponte = window.MosaicoCelularParaNoite;
  const search = ponte?.parseHandoffSearch?.(location.search) || {
    fromCelular: new URLSearchParams(location.search).get('from') === 'celular',
  };
  const handoff = ponte?.resolveHandoff?.() || null;
  const allIds = FRAGMENTS.map((f) => f.id);
  const seed = ponte?.seedCapturaDeck
    ? ponte.seedCapturaDeck({
        allIds,
        handoff,
        fromCelular: !!search.fromCelular,
      })
    : {
        deck: shuffle(allIds.slice()),
        seededIds: [],
        seededLabels: [],
        source: search.fromCelular ? 'celular-sem-fragmentos' : 'standalone-default',
      };
  const deck = seed.deck.slice();
  state.coins = eco.coins;
  state.economia = eco;
  state.capturaSeed = seed;
  state.score = 100;
  state.creditUsed = 0;
  /* Zerado a cada partida: `playAgain` chama setup de novo, e uma segunda
     rodada sem sala herdaria o `true` da primeira — passaria a pedir a uma
     mesa que não existe mais, e as ações sumiriam sem erro. */
  state.naMesa = false;
  /* Zerado junto: sem isto a segunda partida nasceria já encerrada, e o fecho
     nunca mais apareceria na mesma sessão. */
  fimDado = false;
  state.turn = 0;
  state.log.length = 0;state.citados={};
  state.locked.clear();
  state.lockedBy.clear();
  state.burned.clear();state.autores.clear();state.ressalvas.clear();state.esperando=true;
  /* A repartição LOCAL fica como estava, e é o que vale sem sala: ensaio,
     solo-lab, aparelho solto. Havendo sala, ela é substituída logo abaixo
     pela repartição da mesa — um baralho só, mãos que não se repetem, e os
     nomes de quem está de verdade em vez de `Arquivo 02`.
     handSize vem do handoff quando from=celular (Noite rica v1.1).
     seedCapturaDeck prioriza evidências reveladas na Manhã no topo do
     baralho (mão + pool de compra). */
  /* 11/10/2026: o baralho tem de bastar para a mesa inteira (até 12) e ainda deixar compra:
     a mão encolhe até caber, nunca abaixo de 2. */
  const handN = Math.max(2, Math.min(4, Number(eco.handSize) || 3, Math.floor((allIds.length - 3) / Math.max(1, state.players))));
  state.hand = deck.splice(0, handN).map(byId);
  if (eco.source && eco.source !== 'standalone') {
    nota(
      'Continuidade da manhã: ' +
        eco.coins +
        ' moedas · ' +
        handN +
        ' fragmentos (' +
        (eco.rule || eco.source) +
        ').',
    );
  }
  if (seed.source === 'handoff-fragmentos' && seed.seededIds.length) {
    nota(
      'Evidências da manhã no Captura: ' +
        seed.seededLabels.slice(0, 4).join(', ') +
        (seed.seededLabels.length > 4 ? '…' : '') +
        ' (' +
        seed.seededIds.length +
        ').',
    );
  }
  state.opponents = Array.from({ length: state.players - 1 }, (_, i) => ({
    name: `Arquivo ${String(i + 2).padStart(2, '0')}`,
    hand: [],
  }));
  state.pool = deck;
  const sala=!!window.MOSAICO_ROOM?.code&&!window.MOSAICO_ROOM.local;
  if(sala){
    // Evita exibir cartas sorteadas localmente enquanto o Mestre sincroniza a custódia.
    state.hand=[];state.pool=[];state.opponents=[];
    const falha=()=>modal('SALA','Sincronização pendente','<p>O dossiê coletivo ainda não chegou. Confirme a conexão com o Mestre.</p><button class="btn primary" id="reconectarMesa">Tentar novamente</button>');
    const aguardar=()=>{
      modal('SALA','Distribuindo os dossiês','<p>Aguarde a composição da mesa.</p>');
      Promise.resolve(window.MosaicoTelao?.distribuir(seed.deck.slice(),handN,{preferredIds:seed.seededIds}))
        .then(m=>{
          if(!m)throw new Error('Sem dossiê');
          state.naMesa=true;
          state.meuNome=m.meuNome;state.uid=m.uid;
          m.jogadores.forEach(j=>NOMES[j.uid]=j.nome);
          state.hand=m.mao.map(byId).filter(Boolean); state.pool=m.pool;
          close();
          iniciarAta(m.uid,m.inicio,true);
          window.MosaicoTelao.ouvirMesa(aplicarMesa);
        }).catch(e=>{
          console.error(e);falha();
          document.getElementById('reconectarMesa').onclick=aguardar;
        });
    };
    aguardar();
  }else{
    if(!localLab())state.opponents.forEach(o=>o.hand=state.pool.splice(0,handN));
    iniciarAta('local',Date.now(),false);
  }
  gameNature.textContent = q.nature;
  gameTitle.textContent = q.title;
  questionBanner.textContent = q.question;
  turnPlayer.textContent = actorName(1);
  render();
  go('table');
}
function insufficient() {
  modal(
    'SALDO INSUFICIENTE',
    'Você não pode executar esta ação.',
    '<p>Seu saldo de moedas não permite essa ação.</p><button class="btn primary" id="ok">ENTENDI</button>',
  );
  ok.onclick = close;
}
function buy() {
  if(!rodando())return;
  if (state.coins < 4) return insufficient();
  if (!state.pool.length) return avisar('Pilha vazia. Consulte a minuta ou capture de outra mão.');
  const offers = state.pool.slice(0, Math.min(3, state.pool.length));
  modal(
    'COMPRAR FRAGMENTO · 4 MOEDAS',
    'Escolha uma origem',
    `<p>Escolha um fragmento lacrado. O conteúdo só será revelado depois da compra.</p><div class="choice-list">${offers.map((id, i) => `<button class="choice-item" data-buy="${id}"><b>${PT(byId(id).title)}</b><span>${PT(byId(id).text.match(/\d{1,2}h\d{2}(?:min\d{2}s)?/)?.[0] || 'Arquivo da coleta')} · 4 moedas</span></button>`).join('')}</div>`,
  );
  modalBody.querySelectorAll('[data-buy]').forEach(
    (b) =>
      (b.onclick = () => {
        const id = b.dataset.buy,
          p = state.pool.indexOf(id);
        if (p < 0) return;
        if(!rodando())return;
        state.coins -= 4;
        if (state.naMesa) {
          /* A pilha é uma só. Tirar daqui e esperar a mesa concordar deixaria
             duas versões dela vivas por um instante — e é nesse instante que
             duas pessoas compram a mesma peça. */
          enviar('comprar', { fragmento: id });
          nota(actorName() + ': comprou da pilha.');
        } else {
          state.pool.splice(p, 1);
          state.hand.push(byId(id));
          nota(actorName() + ': comprou ' + byId(id).title + '.');
        }
        render();
        close();
        next();
      }),
  );
}
function capture() {
  if(!rodando())return;
  if (state.coins < 2) return insufficient();
  const available = state.opponents
      .map((o, i) => ({ o, slot: i + 2 }))
      .filter((x) => x.o.hand.length),
    fechados = (slot) => [...state.autores.values()].filter(uid=>uid===(state.opponents[slot-2]?.uid||'bot-'+slot)).length;
  if (!available.length) {
    modal(
      'CAPTURAR · 2 MOEDAS',
      'Nenhum fragmento disponível',
      '<p>Nenhum outro dossiê possui fragmento disponível para captura neste momento.</p>',
    );
    return;
  }
  modal(
    'CAPTURAR · 2 MOEDAS',
    'De qual dossiê você quer capturar?',
    `<p>Escolha o jogador. Um fragmento dele será transferido aleatoriamente para o seu dossiê.</p><div class="choice-list">${available.map((x) => `<button class="choice-item" data-cap="${x.slot}"><b>${PT(x.o.name)}</b><span>${x.o.hand.length} ${x.o.hand.length === 1 ? 'fragmento disponível' : 'fragmentos disponíveis'} · ${fechados(x.slot)} ${fechados(x.slot) === 1 ? 'campo fechado' : 'campos fechados'}</span></button>`).join('')}</div>`,
  );
  modalBody.querySelectorAll('[data-cap]').forEach(
    (b) =>
      (b.onclick = () => {
        const o = state.opponents[+b.dataset.cap - 2];
        if (!o?.hand.length) return;
        if(!rodando())return;
        state.coins -= 2;
        if (state.naMesa) {
          /* Havendo mesa, quem move o fragmento é o Mestre: tirar do dossiê de
             outra pessoa e pôr no meu são dois lados, e nenhum aparelho pode
             escrever no do vizinho. O sorteio de QUAL fragmento também é dele
             — feito aqui, seria escolher olhando uma mão que este telefone nem
             conhece. A tela repinta quando a mesa responder. */
          enviar('capturar', { alvo: o.uid });
          nota(actorName() + ': pediu captura no dossiê de ' + o.name + '.');
        } else {
          const id = o.hand[Math.floor(Math.random() * o.hand.length)];
          o.hand.splice(o.hand.indexOf(id), 1);
          state.hand.push(byId(id));
          nota(actorName() + ': capturou ' + byId(id).title + ' de ' + o.name + '.');
        }
        render();
        close();
        next();
      }),
  );
}
/* O parecer é coletivo, as consultas e o orçamento são de cada participante. */
const PT = (s) => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nomeLocal = () => state.meuNome || 'Investigador';
const origemDaPartida = (h=state.continuidade) => h?'Continuação da manhã':'Partida avulsa';
function continuidadeDaPauta(pergunta) {
  const h=window.MosaicoCelularParaNoite?.resolveHandoff?.();
  return h && h.variacao===state.variacao && h.pergunta===pergunta ? h : null;
}
const consulta = () => QUESTIONS[state.question];
const localLab = () => !!window.MOSAICO_ROOM?.local && new URLSearchParams(location.search).get('soloLab') === '1';
const rodando = () => !fimDado && !state.esperando && !state.reserva && state.turn===0 &&
  state.prazo>Date.now() && state.fimMao>Date.now();
const avisar = texto => {avisoAta.textContent=texto;nota(texto);};
const fonte = (d) => d.via+' · '+d.hora+' · '+d.titulo;
const acesso = d => d.cartas.some(id=>state.hand.some(c=>c.id===id));
const lido = id=>state.lidos.has(id);
function gravar() {
  if(!state.chave)return;
  try {
    sessionStorage.setItem(state.chave,JSON.stringify({
      coins:state.coins, revisoes:state.revisoes, tentativas:state.tentativas, retomada:state.retomada,
      lidos:[...state.lidos], citados:state.citados, espera:state.espera, reserva:state.reserva,
      prazo:state.prazo, queimados:[...state.burned],
    }));
  } catch {}
}
function iniciarAta(uid,instante,retomar) {
  state.uid=uid;
  const chave = [window.MOSAICO_ROOM?.code||'local',state.variacao,state.question,instante].join('-');
  state.chave='cf:ata:'+chave+':'+uid;
  state.coletivas={};state.segundas={};state.solicitados=new Set();state.retomada={concluida:false,passos:[]};state.tentativas={}; state.revisoes={};state.lidos=new Set();state.citados={};state.espera={};
  state.inicio=instante;state.reserva=null;
  state.prazo=instante+20*60*1000;
  if(retomar)try {
    const r=JSON.parse(sessionStorage.getItem(state.chave));
    if(r && r.prazo===state.prazo) {
      state.coins=r.coins;state.revisoes=r.revisoes;state.tentativas=r.tentativas;
      if(Array.isArray(r.retomada?.passos))state.retomada=r.retomada;
      state.lidos=new Set(r.lidos);state.citados=r.citados;state.espera=r.espera;state.burned=new Set(r.queimados);
      const pendente=r.reserva;
      if(pendente && consulta().fields[pendente.campo] && consulta().docs[pendente.id] &&
        Number.isFinite(pendente.liberarEm))state.reserva=pendente;
    }
  } catch {}
  state.continuidade=continuidadeDaPauta(state.question);
  state.esperando=retomar;
  nota(origemDaPartida()+' · '+consulta().title);
  window.MosaicoCaso?.iniciar({modo:'noite',id:state.variacao,variante:state.variacao,pessoa:uid,rodada:chave,
    contextoNoite:state.continuidade?'continuacao':'avulsa',anterior:state.continuidade?.caderno});
  abrirCaderno.hidden=!window.MosaicoCaso;
  abrirCaderno.onclick=()=>window.MosaicoCaso?.abrir();
  horaAtual();
  avisar(state.continuidade?.ata?.procedimento && !state.retomada.concluida
    ? 'Você trouxe uma declaração da Mesa. Ao assinar, decida primeiro o que fazer com ela.'
    : 'Examine a minuta e escolha uma fonte antes de assinar.');
  render();timer();conferirFim();
}
function horaAtual(){
  if(!state.prazo)return;
  const seg=Math.min(1200,Math.max(0,Math.ceil((state.prazo-Date.now())/1000)));
  const fmt=n=>String(n).padStart(2,'0');
  horaAta.textContent=seg?'Até 22h · '+fmt(Math.floor(seg/60))+':'+fmt(seg%60):'Prazo esgotado';
}
function reapresentar(){
  mostrarFim(pontuar(),consulta());pintarPlacar(state.placar);
}
function verAta(){
  if(fimDado)return reapresentar();
  if(state.esperando)return;
  const q=consulta(), h=state.continuidade;
  const anteriores=dialogEl().open ? [modalBody.scrollTop,dialogEl().scrollTop] : [0,0];
  const declaracao=h?.ata?.declaracao || Object.entries(h?.final||{}).map(([k,v])=>k+' • '+v).join(' · ');
  modal('REUNIÃO · '+q.data,'Minuta da auditoria',
   '<p><b>'+origemDaPartida()+'</b></p><p>'+PT(q.question)+'</p>'+
   (declaracao?'<div class="ata-doc"><b>Sua declaração da manhã</b><p>'+PT(declaracao)+'</p><small>'+PT(h.ata?.confianca||'')+'</small>'+
     (h.ata?.origens||[]).map(id=>byId(id)).filter(Boolean).map(f=>'<details><summary>'+PT(f.title)+'</summary>'+PT(f.text)+'</details>').join('')+'</div>':
   '<p>O alarme veio às 8h02. O saco encontrado no corredor estava vazio. O volume da coleta foi pesado às 8h06. A minuta ainda está em discussão.</p>')+
   (h?.ata?.tarde?'<div class="ata-doc"><b>Seu adendo da tarde</b><p>'+PT(h.ata.tarde.texto)+'</p></div>':'')+
   (h?.caderno?.parecer?'<div class="ata-doc"><b>Caderno da manhã</b><p>'+PT(h.caderno.parecer)+'</p></div>':'')+
   '<p>Seu orçamento é individual. O documento físico pode mudar de mãos. As consultas e citações ficam no seu caderno.</p>'+
   '<div class="choice-list">'+Object.values(q.docs).map(d=>'<button class="choice-item" data-ver="'+d.id+'"><b>'+PT(fonte(d))+'</b><span>'+(lido(d.id)?PT(d.texto):acesso(d)?'Acesso pela sua carta':'Abrir o registro')+'</span></button>').join('')+'</div>'+
   '<h3>Histórico</h3>'+state.log.slice(-15).map(x=>'<p>'+PT(x.texto)+'</p>').join(''));
  [modalBody.scrollTop,dialogEl().scrollTop]=anteriores;
  modalBody.querySelectorAll('[data-ver]').forEach(el=>el.onclick=()=>{
    state.lidos.add(el.dataset.ver);gravar();verAta();
    modalBody.querySelector('[data-ver="'+el.dataset.ver+'"]')?.focus({preventScroll:true});
  });
}
verMinuta.onclick=verAta;
// O despacho é pessoal. Só a correção dos cinco trechos vai para a ata coletiva.
const procedimentos={
  manter:'Conservar a declaração como válida à época e acrescentar os novos dados.',
  retificar:'Retificar uma afirmação que ultrapassava o que os registros permitiam.',
  completar:'Completar uma declaração em branco ou deixada em aberto por falta de acesso.',
};
function reverDespacho(ata){
  const passos=state.retomada.passos, anterior=passos.at(-1);
  const chamadas=Object.keys(procedimentos).filter(k=>!passos.includes(k));
  modal('DA MESA À NOITE','O que fazer com o seu despacho?',
    '<div class="ata-doc"><b>Texto enviado à regional</b><p>'+PT(ata.declaracao)+'</p>'+
    (ata.provisoria?'<details><summary>Hipótese inicial</summary><p>'+PT(ata.provisoria)+'</p></details>':'')+
    (ata.origens||[]).map(byId).filter(Boolean).map(f=>'<details><summary>'+PT(f.title)+'</summary>'+PT(f.text)+'</details>').join('')+'</div>'+
    '<p>Considere as informações disponíveis quando você assinou. A pauta de hoje pode acrescentar provas.</p>'+
    (anterior?'<p role="status">Reveja sua escolha. Compare o que foi afirmado com a fonte que você tinha naquela hora.</p>':'')+
    '<div class="choice-list">'+shuffle(chamadas).map(k=>'<button class="choice-item" data-despacho="'+k+'"><b>'+PT(procedimentos[k])+'</b></button>').join('')+'</div>');
  modalBody.querySelectorAll('[data-despacho]').forEach(b=>b.onclick=()=>{
    if(!rodando()||state.retomada.concluida)return;
    const acao=b.dataset.despacho;
    passos.push(acao);
    state.retomada.concluida=acao===ata.procedimento;
    gravar();
    if(!state.retomada.concluida)return reverDespacho(ata);
    avisar('Despacho revisto · '+procedimentos[acao]);
    risk();
  });
}
function reverAdendo(ata){
  const q=consulta(),v=window.CarroVariacoes.dados().variacoes[state.variacao];
  const texto='Aumento líquido de R$ '+v.X.toLocaleString('pt-BR')+'. O total não identifica cada maço.';
  const adiar=ata.tarde.ato==='adiar';
  const esperado=adiar?'completar':ata.tarde.confirmado?'conservar':'corrigir';
  const atos={conservar:'Ratificar o adendo da tarde',corrigir:'Corrigir o adendo da tarde',completar:'Redigir o adendo que ficou pendente'};
  modal('REABERTURA · AGÊNCIA 0417','O que segue para a ata?',
    '<p><b>Seu adendo</b><br>'+PT(ata.tarde.texto)+'</p>'+
    '<p>À tarde chegaram os totais da remessa 41. Agora confronte o que você escreveu com uma conciliação e uma nova contagem.</p>'+
    ['origem','video'].map(k=>'<p class="ata-doc"><b>'+PT(fonte(q.docs[k]))+'</b><br>'+PT(q.docs[k].texto)+'</p>').join('')+
    '<p>As duas conferências trazem totais, sem as séries. A providência da manhã foi revista assim. '+PT(procedimentos[ata.procedimento])+'</p>'+
    (state.retomada.tentouAdendo?'<p role="status">Confira o sinal da diferença, a situação do despacho e o limite da contagem.</p>':'')+
    '<div class="choice-list">'+shuffle(Object.keys(atos)).map(k=>'<button type="button" class="choice-item" data-adendo="'+k+'"><b>'+atos[k]+'</b></button>').join('')+'</div>');
  modalBody.querySelectorAll('[data-adendo]').forEach(b=>b.onclick=()=>{
   if(!rodando()||state.retomada.adendo)return;
   if(b.dataset.adendo!==esperado){state.retomada.tentouAdendo=true;gravar();return reverAdendo(ata)}
   state.retomada.adendo=atos[esperado]+' · '+texto;
   state.lidos.add('origem');state.lidos.add('video');
   gravar();avisar(state.retomada.adendo);risk();
  });
}
function risk() {
  if(fimDado)return reapresentar();
  if(!rodando())return;
  const ata=state.continuidade?.ata;
  if(ata?.procedimento && !state.retomada.concluida)return reverDespacho(ata);
  if(ata?.tarde&&!state.retomada.adendo)return reverAdendo(ata);
  const q=consulta();
  modal('RETIFICAR ATÉ 22H','Que trecho você revisaria?',
    '<p>Escolha um registro e uma conclusão. O acerto fecha o trecho para a mesa. O erro custa até três moedas. Com saldo insuficiente, use o turno para solicitar a fonte.</p>'+
    '<div class="choice-list">'+q.fields.map((f,i)=>state.locked.has(i)?'':state.solicitados.has(i)?'<div class="ata-doc">'+PT(f)+' · Ressalva enviada</div>':
      '<button class="choice-item" data-field="'+i+'"><b>'+PT(f)+'</b><span>'+
      PT(state.coletivas[i]?'Revisão coletiva · comparar duas fontes':state.tentativas[i]?.length>=2?'Registrar ressalva e solicitar documento':state.burned.has(i)?'Reabrir com outra origem':q.perguntas[i])+'</span></button>').join('')+'</div>');
  modalBody.querySelectorAll('[data-field]').forEach(b=>b.onclick=()=>riskField(+b.dataset.field));
}
function historicoColetivo(i){
  const xs=state.coletivas[i]||[],docs=consulta().docs;
  if(!xs.length)return '';
  return '<details><summary>Propostas da mesa · '+xs.length+'</summary>'+xs.map(x=>
   '<p>'+PT(x.nome)+' · '+PT(docs[x.fonte]?.titulo)+' + '+PT(docs[x.segunda]?.titulo)+'<br>'+PT(x.valor)+'</p>').join('')+'</details>';
}
function revisarJuntos(i){
  const q=consulta(),fontes=new Set();
  const tentativas=state.tentativas[i]||[];
  modal('ÚLTIMA RODADA · ATÉ 22H',q.fields[i],
    '<p>Todos pediram revisão. Cada pessoa pode enviar uma proposta sem gastar moedas. O primeiro parecer correto com duas origens pertinentes e independentes fecha o trecho. Se todos errarem, a ata conserva a ressalva.</p>'+
    historicoColetivo(i)+(tentativas.length?'<details><summary>Suas tentativas anteriores</summary>'+tentativas.map(t=>'<p>'+PT(q.docs[t.id]?.titulo)+' · '+PT(t.valor)+'</p>').join('')+'</details>':'')+
    '<p><b>'+PT(q.perguntas[i])+'</b></p><p role="status" id="balancoProposta">Selecione dois registros.</p>'+
    '<div class="choice-list">'+Object.values(q.docs).map(d=>
      '<button type="button" class="choice-item" aria-pressed="false" data-juntar="'+d.id+'"><b>'+PT(fonte(d))+'</b><span>Examinar e selecionar</span></button>').join('')+'</div>'+
    '<div class="choice-list" id="decidirJuntos" hidden></div>');
  const decidir=document.getElementById('decidirJuntos'),aviso=document.getElementById('balancoProposta');
  modalBody.querySelectorAll('[data-juntar]').forEach(b=>b.onclick=()=>{
    if(!rodando()||state.locked.has(i)||state.solicitados.has(i))return;
    const id=b.dataset.juntar,d=q.docs[id];
    if(fontes.has(id))fontes.delete(id);
    else if(fontes.size===2){aviso.textContent='Retire um registro antes de substituir.';aviso.scrollIntoView?.({block:'nearest'});return;}
    else fontes.add(id);
    state.lidos.add(id);gravar();
    b.setAttribute('aria-pressed',String(fontes.has(id)));
    b.querySelector('span').textContent=(fontes.has(id)?'✓ Selecionado · ':'')+d.texto;
    const ok=fontes.size===2 && AtaNoite.independentes(q,...fontes);
    aviso.textContent=ok?'Escolha a declaração abaixo.':fontes.size===2?'As duas vias têm a mesma origem. Troque uma delas.':fontes.size+' de 2 registros.';
    decidir.hidden=!ok;decidir.innerHTML='';
    if(!ok)return;
    const [fonte,segunda]=[...fontes];
    decidir.innerHTML='<b>'+PT(q.perguntas[i])+'</b><small>'+PT(q.docs[fonte].titulo)+' + '+PT(q.docs[segunda].titulo)+'</small>'+
      shuffle([...q.options[i]]).map(v=>'<button type="button" class="choice-item" data-juntos="'+encodeURIComponent(v)+'"><b>'+PT(v)+'</b></button>').join('');
    decidir.querySelectorAll('[data-juntos]').forEach(el=>el.onclick=()=>{
      if(!rodando()||state.locked.has(i)||state.solicitados.has(i)||!state.coletivas[i])return;
      state.solicitados.add(i);
      enviar('fechar',{campo:i,coletiva:true,fonte,segunda,valor:decodeURIComponent(el.dataset.juntos),nome:nomeLocal()});
      close();avisar('Proposta entregue à mesa.');render();if(!fimDado)next();
    });
    decidir.scrollIntoView?.({block:'nearest'});
  });
}
function riskField(i) {
  if(!rodando()||state.locked.has(i))return;
  if(state.solicitados.has(i))return;
  if(state.coletivas[i])return revisarJuntos(i);
  const q=consulta(), tentativas=state.tentativas[i]||[], ult=tentativas.at(-1);
  if(tentativas.length>=2){
    modal('CONCLUSÃO PENDENTE',q.fields[i],'<p>'+PT(q.pedidos[i])+'</p><p>'+(state.naMesa?'Quando todos pedirem revisão, a mesa terá uma última rodada com duas fontes por proposta até as 22h.':'O trecho ficará em aberto, sem crédito de prova.')+'</p><button class="btn primary" id="ressalvar">'+(state.naMesa?'Pedir revisão coletiva':'Entregar com ressalva')+'</button>');
    document.getElementById('ressalvar').onclick=()=>ressalvarCampo(i);
    return;
  }
  const docs=Object.values(q.docs).filter(d=>!ult || AtaNoite.independentes(q,d.id,ult.id));
  const espera=state.espera[i];
  modal(ult?'REABRIR · OUTRA FONTE':'CONSULTAR E CITAR',q.fields[i],
    '<p>'+PT(q.perguntas[i])+'</p>'+
    (ult?'<div class="ata-doc">Antes você registrou “'+PT(ult.valor)+'” com '+PT(fonte(q.docs[ult.id]))+'. Essa combinação não sustenta a correção.</div>':'')+
    '<p>Uma carta relacionada abre o registro agora. Outras consultas exigem um turno ou duas moedas. Clique para examinar antes de decidir.</p>'+
    '<div class="choice-list">'+docs.sort((a,b)=>Number(b.id===espera)-Number(a.id===espera)||Number(acesso(b))-Number(acesso(a))).map(d=>
    '<button class="choice-item" data-doc="'+d.id+'"><b>'+PT(fonte(d))+'</b><span>'+
    (d.id===espera?'Pedido atendido':acesso(d)?'Carta em mãos':lido(d.id)?'Já consultado':'Arquivo da regional')+'</span></button>').join('')+'</div>');
  modalBody.querySelectorAll('[data-doc]').forEach(b=>b.onclick=()=>verFonte(i,q.docs[b.dataset.doc]));
}
function verFonte(i,d) {
  const q=consulta();
  if(!rodando()||state.locked.has(i))return;
  const gratis=()=>state.espera[i]===d.id||(!state.burned.has(i)&&acesso(d));
  const haOutraMao=outrosJogam()||state.fimMao<state.prazo;
  state.lidos.add(d.id);gravar();
  modal(d.via+' · '+d.hora,d.titulo,'<p class="ata-doc">'+PT(d.texto)+'</p><p>'+PT(q.perguntas[i])+'</p>'+
    '<div class="choice-list">'+
    (gratis()?'<button class="choice-item" data-consulta="0"><b>Citar este registro</b><span>Sem custo adicional</span></button>':
      (state.coins>=2?'<button class="choice-item" data-consulta="2"><b>Solicitar agora · 2 moedas</b></button>':'')+
      (haOutraMao?'<button class="choice-item" data-consulta="turno"><b>Reservar para a próxima mão</b><span>Você cede o restante da vez. A fonte fica disponível na sua próxima mão, sem gastar moedas.</span></button>':
       '<p>Esta é a última mão. O prazo termina antes de outra reserva.</p>'))+
    '<button class="choice-item" data-voltar><b>Consultar outra fonte</b></button></div>');
  modalBody.querySelector('[data-voltar]').onclick=()=>riskField(i);
  modalBody.querySelectorAll('[data-consulta]').forEach(b=>b.onclick=()=>{
    if(!rodando()||state.locked.has(i))return;
    const tipo=b.dataset.consulta;
    if(tipo==='turno'){
      if(!haOutraMao)return;
      // Uma reserva ainda não é uma autorização de citação. No Solo Lab,
      // o retorno à vez humana, depois dos bots, determina a entrega.
      state.reserva={campo:i,id:d.id,liberarEm:outrosJogam()?Date.now():state.fimMao};
      close();avisarEspera();gravar();render();mostrarVez();
      if(outrosJogam())next();
      return;
    }
    if(tipo==='0'&&!gratis())return verFonte(i,d);
    if(tipo==='2'&&state.coins<2)return;
    if(tipo==='2')state.coins-=2;
    state.espera[i]=d.id;
    avisar('Fonte disponível para '+q.fields[i]+' · '+fonte(d));gravar();render();
    assinar(i,d);
  });
}
function assinar(i,d){
  const q=consulta();
  modal('DECLARAÇÃO · '+q.fields[i],q.perguntas[i],
    '<div class="ata-doc"><b>'+PT(fonte(d))+'</b><p>'+PT(d.texto)+'</p></div>'+
    '<div class="choice-list">'+shuffle([...q.options[i]]).map(v=>'<button class="choice-item" data-a="'+encodeURIComponent(v)+'"><b>'+PT(v)+'</b></button>').join('')+'</div>');
  modalBody.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>entregar(i,d,decodeURIComponent(b.dataset.a)));
}
function entregar(i,d,valor){
  if(!rodando()||state.espera[i]!==d.id)return;
  if(state.locked.has(i)){close();avisar('Outra pessoa fechou este trecho. Escolha o próximo.');return;}
  const q=consulta(),ok=AtaNoite.julgar(q,i,d.id,valor);
  delete state.espera[i];
  const tentativa={id:d.id,valor,ok,ordem:Object.values(state.tentativas).flat().length+1};
  (state.tentativas[i]??=[]).push(tentativa);
  if(ok){
    if(state.burned.has(i))state.revisoes[i]=true;
    state.burned.delete(i);
    state.citados[i]=d.id;
    if(state.naMesa){
      enviar('fechar',{campo:i,fonte:d.id,valor,nome:nomeLocal()});
    } else {
      state.locked.add(i);state.lockedBy.set(i,actorName());state.autores.set(i,state.uid);
      anunciar(i,actorName());
    }
    avisar('Assinatura proposta · '+q.fields[i]+' · '+fonte(d));
  } else {
    state.coins=Math.max(0,state.coins-3);
    state.burned.add(i);
    avisar(q.fields[i]+' · '+(state.tentativas[i].length>1?'Registre uma ressalva.':'A conclusão ou a fonte exige revisão. Reabra por outro caminho.'));
  }
  gravar();render();close();conferirFim();if(!fimDado)next();
}
function anunciar(i,nome){
  window.dispatchEvent(new CustomEvent('mosaico-public-field-closed',{detail:{
    eventId:Date.now()+'-'+i,fieldIndex:i,fieldLabel:consulta().fields[i],closedBy:nome,
  }}));
}
function enviar(tipo,pedido){
  window.MosaicoTelao.pedir(tipo,pedido).then(ok=>{
    if(ok)return;
    if(tipo==='comprar')state.coins+=4;
    if(tipo==='capturar')state.coins+=2;
    if(pedido.coletiva)state.solicitados.delete(pedido.campo);
    else if(tipo==='fechar'){
      const i=pedido.campo; state.tentativas[i].pop();
      state.espera[i]=pedido.fonte;
      if(state.revisoes[i])state.burned.add(i);
    }
    avisar('O pedido não chegou à sala. Tente novamente.');gravar();render();
  });
}
function ressalvarCampo(i){
  if(!rodando()||state.locked.has(i)||state.coletivas[i]||state.solicitados.has(i))return;
  close();
  if(state.naMesa){
    enviar('ressalvar',{campo:i});
    avisar('Ressalva enviada. Os demais ainda podem contestar até o prazo.');
  }else{
    state.locked.add(i);state.ressalvas.add(i);state.lockedBy.set(i,'Ressalva');
  }
  render();conferirFim();if(!fimDado)next();
}
window.MosaicoCore = {
  origemDaPauta: id => origemDaPartida(continuidadeDaPauta(id)),
  getSnapshot: () => ({
    question: state.question, encerrada:fimDado,
    contextoNoite:state.continuidade?'continuacao':'avulsa',
    questionData: state.question ? QUESTIONS[state.question] : null,
    pace: state.pace,
    turn: state.turn,
    left: state.left,
    locked: [...state.locked],
    burned: [...state.burned],
    humanHand: state.hand.map((f) => f.id),
    opponents: state.opponents.map((o) => ({ name: o.name, hand: [...o.hand] })),
    pool: [...state.pool],
    log: state.log.map((x) => ({ ...x })),
    answers: state.question ? [...QUESTIONS[state.question].answers] : [],
  }),
  getLog: () => state.log.map((x) => ({ ...x })),
  solo: {
    rename(slot, nome) {
      const o = state.opponents[slot - 2];
      if (!o || !nome) return false;
      o.name = String(nome);
      render();
      return true;
    },
    deal(slot, id) {
      const o = state.opponents[slot - 2],
        p = state.pool.indexOf(id);
      if (!o || p < 0) return false;
      state.pool.splice(p, 1);
      o.hand.push(id);
      render();
      return true;
    },
    buy(slot) {
      const o = state.opponents[slot - 2];
      if (!o || !state.pool.length) return null;
      const offers = state.pool.slice(0, Math.min(3, state.pool.length));
      const id = offers[Math.floor(Math.random() * offers.length)];
      state.pool.splice(state.pool.indexOf(id), 1);
      o.hand.push(id);
      render();
      return id;
    },
    capture(slot, target, id) {
      const a = state.opponents[target - 2],
        b = state.opponents[slot - 2];
      if (!a || !b) return false;
      const p = a.hand.indexOf(id);
      if (p < 0) return false;
      a.hand.splice(p, 1);
      b.hand.push(id);
      render();
      return true;
    },
    risk(slot, i, correct) {
      if (fimDado ||state.locked.has(i)) return 'locked';
      if (correct) {
        state.locked.add(i);
        state.lockedBy.set(i, actorName(slot));
        state.autores.set(i,'bot-'+slot);
        state.citados[i]=Object.values(consulta().docs).find(d=>d.origem===consulta().fontes[i]).id;
        conferirFim();
        render();
        return 'locked';
      }
      return 'wrong';
    },
    finishTurn(aviso) {
      nota(aviso);
      next();
      return true;
    },
    render,
  },
};
questionGrid.innerHTML = '';
function mostrarRitmo() {
  paceTitle.textContent = QUESTIONS[state.question].title;
  paceQuestion.textContent = QUESTIONS[state.question].question;
  go('pace');
}
/* 11/10/2026 (Tarefa 4): a variação da solução da manhã (variacoes-carro.js). Vem da sala ou do
   handoff; sem nenhum dos dois, este aparelho escolhe a menos jogada. Troca no lugar as perguntas
   e o baralho, que passa a ser o dos fragmentos da própria manhã. */
function aplicarVariacaoNoite(vid) {
  const CV = window.CarroVariacoes;
  if (!CV || !window.AtaNoite) throw new Error('Banco da reunião indisponível');
  const ok = vid && CV.dados().variacoes[vid];
  state.variacao = ok ? vid : CV.escolher(String(window.MOSAICO_ROOM?.code || '') + '|' + Date.now(),state.outroCaso);
  CV.noite(state.variacao, { FRAGMENTS });
  const v=CV.dados().variacoes[state.variacao];
  Object.keys(QUESTIONS).forEach(k=>QUESTIONS[k]=AtaNoite.criar(v,k));
  try{localStorage.setItem('cf:noite:ultima',state.variacao);}catch{}
  window.MosaicoTelao?.publicarPergunta?.();
}
function falhaDeSala(erro){
  if(erro)console.error('MOSAICO: falha ao confirmar a pauta da sala.',erro);
  modal('SALA','Aguardando a pauta','<p>A pergunta e o ritmo ainda não foram confirmados. Confira a conexão e recarregue para retomar a mesma sala.</p><button class="btn primary" id="retomarSala">Recarregar a sala</button>');
  document.getElementById('retomarSala').onclick=()=>location.reload();
  openingReleased=false;
}
function chooseQuestionAutomatically() {
  const ids = Object.keys(QUESTIONS),
    sala = window.MosaicoSalaPartida;
  if (!sala && window.MOSAICO_ROOM?.code && !window.MOSAICO_ROOM?.local) {
    falhaDeSala();
    return;
  }
  if (sala) {
    if (!sala.atual && !sala.mestre)
      modal(
        'PAUTA DA NOITE',
        'Aguardando o Mestre',
        '<p>A pergunta desta noite é aberta pelo Mestre e vale para a mesa inteira. Assim que ele abrir, ela aparece aqui.</p>',
      );
    sala.abrir(ids, (window.MOSAICO_ROOM?.players || []).length).then(({ pergunta, jogadores, variacao }) => {
      if(!window.CarroVariacoes?.dados()?.variacoes?.[variacao] || !Object.hasOwn(QUESTIONS,pergunta))
        throw Error('Pauta incompleta.');
      aplicarVariacaoNoite(variacao);
      state.question = QUESTIONS[pergunta] ? pergunta : ids[0];
      if (jogadores) state.players = jogadores;
      close();
      if (sala.mestre && !sala.ritmoAtual) return mostrarRitmo();
      modal(
        'RITMO DA NOITE',
        'Aguardando o Mestre',
        '<p>O relógio da mesa é um só, e quem define é o Mestre. A reunião começa assim que ele escolher.</p>',
      );
      return sala.ritmo().then((v) => {
        state.pace = v;
        close();
        setup();
      });
    }).catch(falhaDeSala);
    return;
  }
  const handoff = window.MosaicoCelularParaNoite?.parseHandoffSearch?.(location.search);
  aplicarVariacaoNoite(state.abrirDeNovo || handoff?.variacao || window.MosaicoCelularParaNoite?.resolveHandoff?.()?.variacao || null);
  if (handoff?.fromCelular && handoff.pergunta && QUESTIONS[handoff.pergunta]) {
    state.question = handoff.pergunta;
    mostrarRitmo();
    return;
  }
  const daUrl = String(new URLSearchParams(location.search).get('pergunta') || '')
    .trim()
    .toLowerCase();
  if (daUrl && QUESTIONS[daUrl] && new URLSearchParams(location.search).get('from') === 'celular') {
    state.question = daUrl;
    mostrarRitmo();
    return;
  }
  const anterior=(()=>{try{return localStorage.getItem('cf:noite:pauta:'+state.variacao)}catch{return null}})();
  const candidatas=ids.filter(id=>id!==anterior);
  state.question = candidatas[Math.floor(Math.random()*candidatas.length)];
  try{localStorage.setItem('cf:noite:pauta:'+state.variacao,state.question);}catch{}
  mostrarRitmo();
}
let openingReleased = false;
try{
  const ultima=localStorage.getItem('cf:noite:ultima');
  const flag=sessionStorage.getItem('cf:noite:reabrir');
  sessionStorage.removeItem('cf:noite:reabrir');
  if(window.MOSAICO_ROOM?.local && ultima && window.CARRO_VARIACOES?.variacoes[ultima]){
    if(flag==='sim')state.abrirDeNovo=ultima;
    if(flag!=='sim')state.outroCaso=ultima;
    if(!window.MosaicoCelularParaNoite?.parseHandoffSearch?.(location.search)?.fromCelular){
      reabrirNoite.hidden=false;
      reabrirNoite.onclick=()=>{state.abrirDeNovo=ultima;enterBtn.click();};
      enterBtn.textContent=state.abrirDeNovo?'Continuar com esta ocorrência':'Investigar outro caso';
    }
  }
}catch{}
function releaseAfterOpening() {
  if (openingReleased) return;
  openingReleased = true;
  chooseQuestionAutomatically();
}
window.addEventListener('mosaico-opening-finished', releaseAfterOpening);
enterBtn.onclick = () => {
  if(!window.CarroVariacoes||!window.AtaNoite){
    modal('REUNIÃO','Arquivo indisponível','<p>Confira a conexão e recarregue para obter a ocorrência.</p>');return;
  }
  state.players = +playerCount.value;
  /* A ABERTURA É OBRIGATÓRIA E TOCA NUM APARELHO SÓ.
     Até 03/09/2026 isto era `if (isMaster && …)`: quem entrava pelo QR ia
     direto para a pergunta e nunca via a abertura — a reunião começava para o
     convidado sem que a casa tivesse falado. Era o "pulava a abertura" do
     playtest, e não era falha de áudio: era o portão.
     O primeiro conserto foi tocar em TODOS, e estava errado do outro lado:
     oito telefones narrando com atrasos diferentes na mesma sala. A regra é
     uma sala, um som — com telão vai para a tela grande, sem telão para o
     aparelho do Mestre, e os outros esperam vendo que a casa está falando. */
  /* Quem decide ONDE a abertura toca é o telao-publica.js: com telão vai para
     a tela grande e os celulares esperam; sem telão toca no aparelho do
     Mestre e os convidados esperam; sem sala, toca aqui mesmo. Ele chama de
     volta uma vez em qualquer um dos caminhos, inclusive nos que dão errado. */
  /* Por `releaseAfterOpening`, não direto: no caminho local a abertura também
     dispara `mosaico-opening-finished`, e as duas chamadas sorteariam a
     pergunta duas vezes. O guarda `openingReleased` funila as duas. */
  if (window.MosaicoTelao?.abertura) {
    window.MosaicoTelao.abertura(releaseAfterOpening);
    return;
  }
  if (window.MosaicoOpening?.show) {
    window.MosaicoOpening.show();
    return;
  }
  chooseQuestionAutomatically();
};
document.querySelectorAll('[data-pace]').forEach(
  (b) =>
    (b.onclick = async () => {
      const v = +b.dataset.pace;
      state.pace = v;
      document.querySelectorAll('[data-pace]').forEach(botao=>botao.disabled=true);
      if(window.MosaicoSalaPartida)try{
        state.pace=await window.MosaicoSalaPartida.definirRitmo(v);
      }catch(e){
        document.querySelectorAll('[data-pace]').forEach(botao=>botao.disabled=false);
        falhaDeSala(e);return;
      }
      setup();
    }),
);
document.querySelectorAll('[data-action]').forEach((b) =>
  b.addEventListener('click', () => {
    const fn = { buy, capture, risk }[b.dataset.action];
    if (fn && rodando()) fn();
  }),
);
scoreBtn.onclick = () =>
  modal(
    'CUSTOS DAS AÇÕES',
    'Consulta estratégica',
    '<p><b>Erro de assinatura · até 3 moedas</b><br><b>Citação sem carta ou revisão · 2 moedas ou uma mão</b><br><b>Capturar 2 moedas</b><br><b>Comprar fragmento 4 moedas</b></p>',
  );
modalClose.onclick = close;
drawerClose.onclick = () => drawer.classList.remove('on');
infoBtn.onclick = () => drawer.classList.add('on');
