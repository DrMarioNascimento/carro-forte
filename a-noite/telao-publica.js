/* MOSAICO · A Noite do Carro-Forte — o que a mesa publica para o telão.
   ==========================================================================

   O `telao.html` é uma página que só LÊ. Ela existe desde agosto esperando um
   `publicState` que ninguém escrevia — este arquivo é quem passou a escrever.

   A sala mantém a custódia física e as assinaturas por uid. O arquivo
   de consultas continua no aparelho de cada participante.
   QUEM ESCREVE
   ------------
   Só o Mestre. Vários aparelhos gravando o mesmo documento a cada quadro é
   corrida de escrita sem ninguém para arbitrar; e o Mestre é o único que já
   grava na sala hoje (`sala-partida.js`). */
(function () {
  const CFG = {
    apiKey: 'AIzaSyA160bkgHBrYBwvIxlENax-aAyLWPMaOU4',
    authDomain: 'mosaico-noite.firebaseapp.com',
    projectId: 'mosaico-noite',
    storageBucket: 'mosaico-noite.firebasestorage.app',
    messagingSenderId: '703343424116',
    appId: '1:703343424116:web:e6990b5c00d43aca6e9721',
  };

  const rodada=()=>String(window.MOSAICO_ROOM?.room?.partida?.rodada||'');
  const daRodada=m=>String(m?.rodada||'')===rodada();
  let distribuicao=0;
  function participanteAtual(id,dados){
    const partida=window.MOSAICO_ROOM?.room?.partida;
    if(!partida?.participantes?.length)return true;
    return partida.participantes.includes(id) ||
      Number(dados?.atualizadoEmMs||dados?.entrouMs)>=partida.continuidade.emMs;
  }
  function codigoDaSala() {
    return (
      window.MOSAICO_ROOM?.code ||
      new URLSearchParams(location.search).get('sala') ||
      ''
    ).toUpperCase();
  }
  /* `MosaicoSalaPartida.mestre` é a mesma leitura que sala-partida.js usa.
     Sem sala, sem Mestre e sem telão — no ensaio local nada disto roda. */
  function souMestre() {
    return !!window.MosaicoSalaPartida?.mestre;
  }

  let api = null;
  /* REAPROVEITA O APP DA SALA, e isto não é economia — é correção.
     Este arquivo criava o próprio app (`dragon-telao-publica`) e fazia o
     próprio `signInAnonymously`. Anônimo em app separado é OUTRO uid, e as
     regras do Firestore só deixam gravar no documento da sala quem for o
     Mestre: `room.mestreUid == request.auth.uid`. Com uid diferente, toda
     gravação para o telão voltava negada — em silêncio, porque o catch só
     escreve no console e o jogo segue.
     `firebase-room.js` já criou `dragon-noite` e já autenticou quem entrou.
     É desse app, e desse uid, que este arquivo precisa falar. */
  async function firebase() {
    if (api) return api;
    const [appmod, authmod, fs] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/12.17.1/firebase-auth.js'),
      import('https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js'),
    ]);
    const app =
      appmod.getApps().find((a) => a.name === 'dragon-noite') ||
      appmod.getApps().find((a) => a.name === 'dragon-telao-publica') ||
      appmod.initializeApp(CFG, 'dragon-telao-publica');
    const auth = authmod.getAuth(app);
    if (!auth.currentUser) await authmod.signInAnonymously(auth);
    api = { db: fs.getFirestore(app), doc: fs.doc, updateDoc: fs.updateDoc, auth };
    return api;
  }
  async function meuUid() {
    const { auth } = await firebase();
    return auth.currentUser?.uid || '';
  }

  /* Uma gravação falhada não pode derrubar o jogo de quem está com o telefone
     na mão: o telão é acessório, a partida não. Erra alto no console e segue. */
  async function publicar(patch) {
    const code = codigoDaSala();
    if (!code || !souMestre()) return;
    try {
      const { db, doc, updateDoc } = await firebase();
      await updateDoc(doc(db, 'noite', code), patch);
    } catch (e) {
      console.error('MOSAICO: não consegui publicar para o telão.', e);
    }
  }

  /* A pergunta da noite é o único fato coletivo que já existe antes do fim.
     Ela vem da sala, não deste aparelho — quem sorteia é o Mestre e quem
     recebe são todos, inclusive ele ao reconectar. */
  function publicarPergunta() {
    const id = window.MosaicoSalaPartida?.atual;
    if (!id) return false;
    /* QUESTIONS é `const` no topo de um script clássico: existe como variável
       global mas NÃO como propriedade de window. Ler por window devolvia
       undefined e o telão ficava eternamente sem pergunta. */
    const banco = typeof QUESTIONS !== 'undefined' ? QUESTIONS : {};
    const q = banco[id];
    if (!q) return false;
    publicar({
      'publicState.questionTitle': [q.title, q.nature, window.MosaicoCore?.origemDaPauta?.(id)].filter(Boolean).join(' · '),
      'publicState.questionText': q.question || '',
      'publicState.perguntaId': id,
      'publicState.atualizadoEmMs': Date.now(),
    });
    return true;
  }

  /* A pergunta pode chegar depois deste arquivo carregar: o Mestre ainda vai
     sortear, ou a sala ainda vai responder. Tenta até aparecer, e desiste
     depois de dois minutos para não ficar batendo a noite inteira. */
  let tentativas = 0;
  const relogio = setInterval(() => {
    if (publicarPergunta() || ++tentativas > 240) clearInterval(relogio);
  }, 500);
  publicarPergunta();


  /* ── A ABERTURA TOCA NUM APARELHO SÓ ─────────────────────────────────────
     Regra do Mario (03/09/2026): com telão passa no telão; sem telão, no
     aparelho do Mestre. Uma sala, um som.

     Por algumas horas isto tocou em TODOS os telefones, o que era o conserto
     errado de um defeito real (antes só o Mestre via, e o convidado começava
     a reunião sem a casa ter falado). Oito aparelhos narrando com atrasos
     diferentes é pior que um.

     O telão já sabia receber: ele carimba `opening.status='ready'` quando
     alguém arma o áudio por lá, escuta `command:'start'` com um token, e
     devolve 'playing' e 'finished'. Faltava quem mandasse. */
  const overlay = () => {
    let d = document.getElementById('cfEspera');
    if (d) return d;
    d = document.createElement('div');
    d.id = 'cfEspera';
    d.style.cssText =
      'position:fixed;inset:0;z-index:100025;background:#02070bf5;color:#eef5f2;' +
      'font-family:Inter,system-ui,sans-serif;display:grid;place-items:center;padding:22px;text-align:center';
    document.body.appendChild(d);
    return d;
  };
  const dizer = (titulo, texto) => {
    overlay().innerHTML =
      '<div style="max-width:520px"><h2 style="font:600 30px Georgia,serif;color:#efc878;margin:0 0 10px">' +
      titulo + '</h2><p style="color:#aab9c1;line-height:1.5">' + texto + '</p></div>';
  };
  const fecharEspera = () => document.getElementById('cfEspera')?.remove();

  /* Um telão que ficou aberto ontem não pode sequestrar a abertura de hoje:
     vale só se ele bateu o coração há pouco. telao.html carimba de 5 em 5 s.

     A PRESENÇA MUDOU DE LUGAR em 04/09/2026. Ela era lida do documento da
     sala, em `opening.displaySeenMs` — que o telão nunca conseguiu escrever,
     porque a regra de update daquele documento exige ser o Mestre e o telão é
     anônimo. Resultado: `telaoVivo` devolvia false SEMPRE, e a abertura caía
     no celular mesmo com a tela grande ligada. Agora cada telão tem o próprio
     documento em `<sala>/telao/<uid>`, que ele pode escrever. */
  const VIVO_MS = 15000;
  function estaVivo(o) {
    return o?.status === 'ready' && Date.now() - Number(o.vistoEmMs || 0) < VIVO_MS;
  }
  function algumTelaoVivo(docs) {
    return docs.some((d) => estaVivo(d.data() || {}));
  }
  async function telaoVivo(db, fs2, code) {
    try {
      const snap = await fs2.getDocs(fs2.collection(db, 'noite', code, 'telao'));
      return algumTelaoVivo(snap.docs);
    } catch (e) {
      console.error('MOSAICO: não consegui conferir se há telão na sala.', e);
      return false;
    }
  }

  async function abertura(seguir) {
    const code = codigoDaSala();
    let feito = false;
    const entrar = () => { if (feito) return; feito = true; fecharEspera(); seguir(); };

    /* Sem sala — ensaio, solo-lab — é o próprio aparelho, sem combinar nada. */
    if (!code) { tocarAqui(entrar); return; }

    const { db, doc, updateDoc } = await firebase().catch(() => ({}));
    if (!db) { tocarAqui(entrar); return; }
    const fs2 = await import('https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js');
    const ref = doc(db, 'noite', code);

    if (!souMestre()) {
      dizer('A casa está falando',
        'A abertura está tocando na tela da mesa. Ouça daí — a sua entra sozinha quando ela terminar.');
      const un = fs2.onSnapshot(ref, (s) => {
        if (s.exists() && s.data()?.abertura?.concluida) { un(); entrar(); }
      }, () => entrar());
      setTimeout(() => { un(); entrar(); }, 150000);
      return;
    }

    const concluir = () =>
      updateDoc(ref, { 'abertura.concluida': true, 'abertura.concluidaMs': Date.now() })
        .catch((e) => console.error('MOSAICO: não avisei que a abertura acabou.', e))
        .finally(entrar);

    if (await telaoVivo(db, fs2, code)) {
      const token = Date.now();
      dizer('A abertura está no telão',
        'A casa fala na tela grande. Os celulares ficam quietos até ela terminar.');
      await updateDoc(ref, { 'opening.command': 'start', 'opening.token': token, 'opening.error': '' })
        .catch((e) => console.error('MOSAICO: não consegui acionar o telão.', e));
      /* Quem responde é o documento do telão, não o da sala: é lá que ele
         pode escrever. Um erro dele também encerra a espera — telão que não
         consegue tocar não pode segurar oito pessoas.

         E a resposta é conferida CONTRA O TOKEN desta abertura. O primeiro
         quadro de um onSnapshot traz o que já estava gravado: um telão que
         terminou a abertura da partida passada ainda diz 'finished', e sem o
         token isso encerraria a abertura de hoje antes do primeiro segundo. */
      /* Mesmo defeito do gêmeo em carro-forte/pauta-da-mesa.js, medido na sala
         4CHRML: sem guardar que já acabou, o teto de 150 s gravava a conclusão
         uma SEGUNDA vez, por cima da verdadeira. A reunião não sofria — quem
         entra tem a trava do `feito` —, mas o carimbo passava a mentir sobre
         quanto a abertura durou, e eu diagnostiquei por ele um defeito que não
         existia. */
      let un = null, teto = null, pronto = false;
      const acabou = () => {
        if (pronto) return;
        pronto = true;
        clearTimeout(teto);
        un?.();
        concluir();
      };
      un = fs2.onSnapshot(fs2.collection(db, 'noite', code, 'telao'), (s) => {
        const estados = s.docs.map((d) => d.data() || {});
        /* Um erro só encerra se ninguém estiver tocando — ver o gêmeo em
           carro-forte/pauta-da-mesa.js e a sala H4S5M9 de 05/09/2026. */
        const tocando = estados.some((o) => Number(o.token) === token && o.status === 'playing');
        const terminou = estados.some((o) => Number(o.finishedToken) === token);
        const falhou = estados.some((o) => o.error && Number(o.failedToken) === token);
        if (terminou || (falhou && !tocando)) acabou();
      }, () => acabou());
      /* Teto: telão que não responde não pode segurar a reunião. */
      teto = setTimeout(acabou, 150000);
      return;
    }
    tocarAqui(concluir);
  }

  function tocarAqui(depois) {
    if (!window.MosaicoOpening?.show) { depois(); return; }
    window.addEventListener('mosaico-opening-finished', depois, { once: true });
    window.MosaicoOpening.show();
  }


  /* ── UM BARALHO SÓ, UMA MESA SÓ ──────────────────────────────────────────
     Até aqui cada telefone embaralhava o próprio baralho com Math.random() e
     tirava a própria mão. Duas consequências que ninguém via jogando: as mãos
     eram DIFERENTES entre as pessoas, e o mesmo fragmento podia estar em dois
     dossiês ao mesmo tempo. Um placar comparando essas partidas comparava
     cartas diferentes.

     Agora o Mestre reparte UMA vez e publica em `mesa`: quem está na sala
     recebe a própria mão de lá, e o resto do baralho é a pilha comum.

     Quem não é o Mestre não grava nada — as regras do Firestore só deixam o
     dono da sala escrever no documento dela, e foi por ignorar isso que a
     publicação do telão nasceu quebrada hoje de manhã.

     Sem sala — ensaio, solo-lab —, devolve null e quem chamou reparte local,
     exatamente como era. */
  async function distribuir(todosIds, naMao, opts = {}) {
    const code = codigoDaSala();
    if (!code) return null;
    let db, doc, updateDoc, fs2, uid;
    try {
      ({ db, doc, updateDoc } = await firebase());
      fs2 = await import('https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js');
      uid = await meuUid();
      if (!uid) return null;
    } catch (e) {
      console.error('MOSAICO: sem Firebase para repartir a mesa.', e);
      return null;
    }
    const ref = doc(db, 'noite', code);

    const montar = (m, nomes) => (distribuicao=m.distribuidoEmMs,{
      uid, meuNome:nomes[uid]||'Investigador', inicio:m.distribuidoEmMs,
      mao: (m.maos && m.maos[uid]) || [],
      pool: m.pool || [],
      jogadores: Object.keys(m.maos || {})
        .filter((u) => u !== uid)
        .map((u) => ({ uid: u, nome: nomes[u] || 'Investigador', naMao: (m.maos[u] || []).length })),
    });

    async function nomesDaSala() {
      const snap = await fs2.getDocs(fs2.collection(db, 'noite', code, 'jogadores'));
      const nomes = {};
      snap.docs.forEach(d=>{if(participanteAtual(d.id,d.data()))nomes[d.id]=d.data()?.nome||'Investigador';});
      return nomes;
    }

    function embaralhar(lista) {
      const baralho = lista.slice();
      for (let i = baralho.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [baralho[i], baralho[j]] = [baralho[j], baralho[i]];
      }
      return baralho;
    }

    /* Continuidade Manhã→Noite: preferredIds (Fx mapeados) vão ao topo
       do baralho antes da repartição — mãos e pool herdam a evidência. */
    function baralhoComSemente(ids, preferredIds) {
      const all = ids.slice();
      const pref = (preferredIds || []).filter((id, i, a) => all.includes(id) && a.indexOf(id) === i);
      if (!pref.length) return embaralhar(all);
      const set = new Set(pref);
      const rest = all.filter((id) => !set.has(id));
      return embaralhar(pref).concat(embaralhar(rest));
    }

    if (souMestre()) {
      const nomes = await nomesDaSala();
      const naSala = Object.keys(nomes);
      const anterior=await fs2.getDoc(ref);
      const existente=anterior.data()?.mesa;
      if(String(anterior.data()?.partida?.rodada||'')!==rodada())return null;
      if(existente?.maos?.[uid] && existente.distribuidoEmMs && daRodada(existente))return montar(existente,nomes);
      /* Se a sala ainda não registrou ninguém, não há o que repartir: cai no
         local em vez de publicar uma mesa vazia que os outros esperariam. */
      if (!naSala.length) return null;
      const baralho = baralhoComSemente(todosIds, opts.preferredIds);
      const maos = {};
      /* 11/10/2026: o baralho tem 19 fragmentos. Com 7 ou mais na sala, 3 por mão
         não cabe: o 7º recebia 1 e o 8º, nenhum, e a pilha de compra zerava. A mão
         só encolhe quando não cabe — igual para todos, e a pilha guarda pelo menos
         um fragmento. Até 6 na sala, nada muda. */
      const naMaoMesa = Math.max(1, Math.min(naMao, Math.floor((baralho.length - 1) / naSala.length)));
      naSala.forEach((u) => (maos[u] = baralho.splice(0, naMaoMesa)));
      const mesa = { maos, pool: baralho, distribuidoEmMs: Date.now(), ata:2, rodada:rodada(), naMao:naMaoMesa };
      try {
        const atual=await fs2.runTransaction(db,async trx=>{
          const sala=(await trx.get(ref)).data();
          if(!sala?.ativa || sala.fase!=='jogo' || String(sala.partida?.rodada||'')!==rodada())return null;
          if(sala.mesa?.maos)return daRodada(sala.mesa)?sala.mesa:null;
          trx.update(ref,{mesa:{...mesa,distribuidaEm:fs2.serverTimestamp()}});
          return mesa;
        });
        return atual ? montar(atual,nomes) : null;
      } catch (e) {
        console.error('MOSAICO: não consegui publicar a mesa repartida.', e);
        return null;
      }
    }

    /* Convidado: espera a repartição do Mestre. Com teto — mesa que não chega
       não pode deixar alguém olhando para uma tela parada; cai no local. */
    const nomes = await nomesDaSala().catch(() => ({}));
    return new Promise((resolve) => {
      let pronto = false;
      const acabou = (v) => { if (pronto) return; pronto = true; resolve(v); };
      const un = fs2.onSnapshot(ref, (snap) => {
        const m = (snap.exists() && snap.data()?.mesa) || null;
        if (m && daRodada(m) && m.maos && m.maos[uid]) { un(); acabou(montar(m, nomes)); }
      }, (e) => { console.error('MOSAICO: perdi a sala ao esperar a mesa.', e); acabou(null); });
      setTimeout(() => { un(); acabou(null); }, 30000);
    });
  }


  /* ── O QUE UM JOGADOR PEDE, O MESTRE APLICA ──────────────────────────────
     As regras do Firestore não deixam um convidado escrever no documento da
     sala; deixam ele CRIAR em `acoes` um pedido com o próprio uid. É o mesmo
     arranjo que a Casa adotou no mercado (f0d84a5): pedir ao Mestre em vez de
     gravar direto.

     Sem isso a captura não tem como existir de verdade — ela move um fragmento
     do dossiê de outra pessoa para o seu, e ninguém além do Mestre pode mexer
     nos dois lados.

     Todo caminho daqui tem queda macia: se o pedido não sobe, ou se a mesa não
     responde, quem chamou continua com o estado local que já tinha. Um jogo
     que trava é pior que um jogo dessincronizado. */
  let unsubMesa = null, unsubAcoes = null, unsubElenco = null;
  // A chegada tardia não embaralha nem confisca mãos. Mesmo sem cartas, o
  // participante tem acesso às consultas da auditoria mediante um turno.
  function incluirNovos(m,ids){
    if(!m?.maos || !daRodada(m) || m.distribuidoEmMs!==distribuicao ||
        Object.keys(m.fechados||{}).length>=5 || Date.now()-m.distribuidoEmMs>=1200000)return false;
    let mudou=false;
    for(const uid of ids){
      if(!uid || Object.hasOwn(m.maos,uid) || Object.keys(m.maos).length>=12)continue;
      m.maos[uid]=(m.pool||[]).splice(0,Math.max(1,Math.min(3,m.naMao||2)));
      mudou=true;
    }
    return mudou;
  }


  async function ouvirMesa(aoMudar) {
    const code = codigoDaSala();
    if (!code || unsubMesa) return;
    try {
      const { db, doc } = await firebase();
      const fs2 = await import('https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js');
      const uid = await meuUid();
      unsubMesa = fs2.onSnapshot(doc(db, 'noite', code), (snap) => {
        const m = (snap.exists() && snap.data()?.mesa) || null;
        if(String(snap.data()?.partida?.rodada||'')!==rodada()){pararDeOuvir();return;}
        if (m?.maos && daRodada(m) && m.distribuidoEmMs===distribuicao) aoMudar(m, uid);
      }, (e) => console.error('MOSAICO: perdi a mesa de vista.', e));
      if(souMestre()){
        atenderPedidos();
        const ref=doc(db,'noite',code);
        unsubElenco=fs2.onSnapshot(fs2.collection(db,'noite',code,'jogadores'),snap=>{
          const ids=snap.docChanges().filter(c=>c.type==='added' && participanteAtual(c.doc.id,c.doc.data())).map(c=>c.doc.id);
          if(!ids.length)return;
          fs2.runTransaction(db,async trx=>{
            const sala=(await trx.get(ref)).data();
            if(sala?.ativa && sala.fase==='jogo' && incluirNovos(sala.mesa,ids))
              trx.update(ref,{mesa:sala.mesa});
          }).catch(e=>console.error('MOSAICO: entrada tardia não confirmada.',e));
        });
      }
    } catch (e) {
      console.error('MOSAICO: não consegui ouvir a mesa.', e);
    }
  }

  async function pedir(tipo, dados) {
    const code = codigoDaSala();
    if (!code) return false;
    try {
      const { db } = await firebase();
      const fs2 = await import('https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js');
      const uid = await meuUid();
      await fs2.addDoc(fs2.collection(db, 'noite', code, 'acoes'), {
        jogadorId: uid, tipo, ...dados, rodada:rodada(), distribuicao, pedidoEmMs: Date.now(), recebidoEm:fs2.serverTimestamp(), atendido: false,
      });
      return true;
    } catch (e) {
      console.error('MOSAICO: o pedido não subiu.', e);
      return false;
    }
  }

  /* O Mestre é o único árbitro. Ele lê os pedidos por ordem de chegada, aplica
     sobre a mesa e carimba `atendido` — que só ele pode escrever, então um
     pedido não se auto-atende nem é aplicado duas vezes. */
  async function atenderPedidos() {
    const code = codigoDaSala();
    if (!code || unsubAcoes) return;
    const { db, doc, updateDoc } = await firebase();
    const fs2 = await import('https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js');
    const ref = doc(db, 'noite', code);
    // A fila é serial e cada atendimento confirma o pedido e a mesa juntos.
    // Uma disputa de rede não pode duplicar uma captura ou uma assinatura.
    const pendentes=new Map();
    let ativo=true, processando=false, timer=0, religar=0, parar=null;
    function aviso(texto){
      let faixa=document.getElementById('fila-noite-status');
      if(!faixa && texto){
        faixa=document.createElement('div'); faixa.id='fila-noite-status';
        faixa.setAttribute('role','status');
        faixa.style.cssText='position:fixed;bottom:1rem;left:1rem;right:1rem;padding:.7rem;background:#421d11;color:white;z-index:9999';
        document.body.appendChild(faixa);
      }
      if(faixa){faixa.hidden=!texto;faixa.textContent=texto;}
    }
    function ordem(a,b){
      const t=a.data().recebidoEm,u=b.data().recebidoEm;
      const x=t?.toMillis?.()??a.data().pedidoEmMs, y=u?.toMillis?.()??b.data().pedidoEmMs;
      return x-y || (t?.nanoseconds||0)-(u?.nanoseconds||0) || (a.id<b.id?-1:a.id>b.id?1:0);
    }
    async function processar(){
      if(!ativo||processando||timer)return;
      processando=true;
      try{
        while(ativo&&pendentes.size){
          const d=[...pendentes.values()].sort(ordem)[0];
          await fs2.runTransaction(db,async trx=>{
            const pedido=await trx.get(d.ref);
            const a=pedido.data();
            if(!a || a.atendido)return;
            const sala=await trx.get(ref);
            const mesa=sala.data()?.mesa;
            if(!sala.data()?.ativa || !mesa?.maos||!daRodada(mesa)||mesa.distribuidoEmMs!==distribuicao)return;
            if(String(a.rodada||'')!==rodada() || (a.distribuicao && a.distribuicao!==distribuicao)){
              trx.update(d.ref,{atendido:true,aceito:false,atendidoEmMs:Date.now()});
              return;
            }
            const aplicado=aplicar(mesa,a);
            if(aplicado){
              const patch={mesa};
              const notas=Object.values(mesa.placar||{});
              if(notas.length>=Object.keys(mesa.maos).length){
                patch['publicState.placar']=notas.sort((x,y)=>y.pontos-x.pontos || y.saldo-x.saldo)
                  .map(v=>({nome:v.nome,pontos:v.pontos}));
                patch['publicState.encerradaEmMs']=Date.now();
              }
              trx.update(ref,patch);
            }
            trx.update(d.ref,{atendido:true,aceito:!!aplicado,atendidoEmMs:Date.now()});
          });
          pendentes.delete(d.id);
        }
        aviso('');
      }catch(e){
        console.error('MOSAICO: pedido pendente de sincronização.',e);
        if(ativo){
          aviso('Pedido pendente. A mesa está tentando sincronizar novamente.');
          timer=setTimeout(()=>{timer=0;processar();},2000);
        }
      }finally{processando=false;}
    }
    function escutar(){
      timer=0;
      if(!ativo)return;
      parar=fs2.onSnapshot(fs2.collection(db,'noite',code,'acoes'),{includeMetadataChanges:true},snap=>{
        if(snap.metadata.fromCache)return;
        pendentes.clear();
        for(const d of snap.docs){
          if(!d.metadata.hasPendingWrites&&!d.data().atendido)pendentes.set(d.id,d);
        }
        processar();
      },e=>{
        console.error('MOSAICO: perdi a fila de pedidos.',e);
        aviso('A conexão com os pedidos caiu. Tentando reconectar…');
        clearTimeout(religar); religar=setTimeout(escutar,3000);
      });
    }
    unsubAcoes=()=>{ativo=false;clearTimeout(timer);clearTimeout(religar);parar?.();aviso('');};
    escutar();
  }

  /* Muda a mesa NO LUGAR e diz se mudou. Cada regra confere de novo o que o
     aparelho de quem pediu já tinha conferido: o pedido chega pela rede e
     pode chegar tarde — a pilha esvaziou, a mão do alvo mudou. Quem arbitra
     não confia no que foi pedido, confere no que a mesa tem agora. */
  function aplicar(mesa, a) {
    const minha = mesa.maos[a.jogadorId];
    if(!Array.isArray(minha)) return false;
    // Em salas novas, compare somente instantes confirmados no servidor.
    // A hora local existe para compatibilidade com as mesas antigas.
    const inicio=mesa.distribuidaEm?.toMillis?.()??mesa.distribuidoEmMs;
    const recebido=a.recebidoEm?.toMillis?.()??(mesa.distribuidaEm?NaN:a.pedidoEmMs);
    if(a.tipo!=='placar' && (!Number.isFinite(recebido)||recebido<inicio||recebido>inicio+1200000))return false;
    if (a.tipo === 'comprar') {
      if (!mesa.pool || !mesa.pool.length) return false;
      /* A pilha agora é de todos, e duas pessoas podem escolher a mesma peça
         no mesmo segundo. Quem chega depois não fica sem compra: leva a do
         topo. Recusar seria cobrar a moeda e não entregar nada. */
      let i = a.fragmento ? mesa.pool.indexOf(a.fragmento) : 0;
      if (i < 0) i = 0;
      minha.push(mesa.pool.splice(i, 1)[0]);
      return true;
    }
    if (a.tipo === 'capturar') {
      const alvo = mesa.maos[a.alvo];
      if (!alvo || !alvo.length || a.alvo===a.jogadorId) return false;
      const i = Math.floor(Math.random() * alvo.length);
      minha.push(alvo.splice(i, 1)[0]);
      return true;
    }
    if (a.tipo === 'placar') {
      mesa.placar = mesa.placar || {};
      if(mesa.placar[a.jogadorId]) return false;
      const deQuem=Object.values(mesa.assinaturas||{}).filter(item=>item.uid===a.jogadorId).length;
      mesa.placar[a.jogadorId] = {pontos:20*deQuem, nome:String(a.nome||'Investigador').slice(0,48),
        saldo:Math.max(0,Math.min(13,Number(a.saldo)||0))};
      return true;
    }
    if(a.tipo==='fechar'||a.tipo==='ressalvar'){
      const q=QUESTIONS[state.question],i=a.campo;
      if(!q || !Number.isInteger(i)||!q.fields[i])return false;
      mesa.fechados=mesa.fechados||{};
      mesa.assinaturas=mesa.assinaturas||{};
      if(mesa.fechados[i])return false;
      const rodadaFinal=mesa.coletivas?.[i];
      if(rodadaFinal){
        // Uma proposta por participante. Um toque atrasado da etapa individual
        // não vale como nova proposta. A reserva não altera o relógio.
        if(a.tipo!=='fechar'||a.coletiva!==true||rodadaFinal.some(x=>x.uid===a.jogadorId))return false;
        if(!window.AtaNoite.independentes(q,a.fonte,a.segunda)||!q.options[i].includes(a.valor))return false;
        const d=q.docs[a.fonte], e=q.docs[a.segunda];
        const nomes=String(a.nome||'Investigador').slice(0,48);
        rodadaFinal.push({uid:a.jogadorId,nome:nomes,fonte:d.id,segunda:e.id,valor:a.valor});
        if(window.AtaNoite.julgar(q,i,d.id,a.valor)&&window.AtaNoite.julgar(q,i,e.id,a.valor)){
          mesa.fechados[i]=nomes;
          mesa.assinaturas[i]={uid:a.jogadorId,fonte:d.id,segunda:e.id,coletiva:true};
        }else if(Object.keys(mesa.maos).every(uid=>rodadaFinal.some(x=>x.uid===uid))){
          mesa.fechados[i]='Ressalva coletiva';
          mesa.assinaturas[i]={ressalva:true,coletiva:true};
        }
        return true;
      }
      if(a.coletiva || mesa.ressalvas?.[i]?.includes(a.jogadorId))return false;
      if(a.tipo==='ressalvar'){
        mesa.ressalvas=mesa.ressalvas||{};
        const lista=mesa.ressalvas[i]||[];
        if(!lista.includes(a.jogadorId))lista.push(a.jogadorId);
        mesa.ressalvas[i]=lista;
        if(Object.keys(mesa.maos).every(uid=>lista.includes(uid))){
          mesa.coletivas=mesa.coletivas||{};
          mesa.coletivas[i]=[];
        }
        return true;
      }
      if(!window.AtaNoite.julgar(q,i,a.fonte,a.valor))return false;
      mesa.fechados[i]=String(a.nome || 'Investigador').slice(0,48);
      mesa.assinaturas[i]={uid:a.jogadorId,fonte:a.fonte};
      return true;
    }
    return false;
  }

  function pararDeOuvir() {
    if (unsubMesa) { unsubMesa(); unsubMesa = null; }
    if (unsubAcoes) { unsubAcoes(); unsubAcoes = null; }
    if (unsubElenco) { unsubElenco(); unsubElenco=null; }
  }
  window.addEventListener('beforeunload', pararDeOuvir);

  window.MosaicoTelao = { publicar, publicarPergunta, abertura, distribuir, ouvirMesa, pedir };
})();
