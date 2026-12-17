/* MOSAICO · A Noite. As cinco deliberações são produzidas a partir do caso
   congelado pela Mesa. A minuta é uma alegação da auditoria, não um gabarito.
   Cada inciso requer um documento adequado e uma correção compatível. */
(function (global) {
  'use strict';
  const reais = n => 'R$ ' + Number(n).toLocaleString('pt-BR');
  const confronto = {
    v01: ['A imagem cobre toda a área dos guichês?', 'Quem emitiu a guia de destino?'],
    v02: ['Quem portava o cartão ao cruzar a porta?', 'Qual era o limite de saque do cartão?'],
    v03: ['Duas pessoas podiam entrar numa única abertura?', 'Qual era o custo de trocar a fechadura?'],
    v04: ['Quem cobriu o posto no intervalo registrado?', 'Quem assumiu o turno seguinte?'],
    v05: ['Quem tinha visão da passagem pela traseira?', 'Quem assinou a compra do veículo?'],
    v06: ['O trajeto até o terminal cabia nessa ausência?', 'Qual era a primeira tarefa da manhã?'],
    v07: ['O ponto de espera estava no campo da câmera?', 'Quem instalou a câmera da copa?'],
    v08: ['Havia um balde cheio antes da leitura?', 'Qual era a fatura mensal de água?'],
    v09: ['A imagem abrange todas as saídas do pátio?', 'Quanto tempo leva a troca da escada?'],
    v10: ['O timer permitia o preparo sem operador?', 'Qual era a capacidade da cafeteira?'],
    v11: ['O sensor detecta uma pessoa imóvel?', 'Quando vence a garantia do sensor?'],
    v12: ['Quem segurava o cartão durante a passagem?', 'Quem pagou a emissão do cartão?'],
    v13: ['A porta abriu dentro do intervalo declarado?', 'A credencial ainda era válida à tarde?'],
    v14: ['A atualização agendada exige sessão ativa?', 'Quem instalou a primeira versão do sistema?'],
    v15: ['Havia outro ponto de retirada fora da imagem?', 'A que horas fechou o protocolo à tarde?'],
  };
  const cartas = {
    peso:['Conferência de destino','A balança provou o conteúdo antes da saída.','Qual operação permite certificar o total recebido?', 'A contagem do malote na regional','A massa bruta na agência','A impressão da etiqueta','destino'],
    janela:['Intervalo sob custódia','A câmera registrou uma retirada de notas.','Que informação sobre a abertura pode entrar na ata?', null,'Nome de quem tocou nas cédulas','Destino de cada maço retirado','lacre'],
    roubo:['Alerta de perda','Todo o valor declarado desapareceu no transporte.','Qual ocorrência se deve corrigir após a contagem?', 'Retirar a perda integral no destino','Confirmar a perda integral em trânsito','Declarar inexistente qualquer diferença anterior','destino'],
    antes:['Histórico do caixa','Toda a diferença nasceu no transporte.','Que documento permite datar a existência da diferença?', 'Uma conferência vinculada ao lote anterior à coleta','O registro de pesagem das 8h06','A cópia da etiqueta aplicada de manhã','anterior'],
    quem:['Atribuição pessoal','O registro do posto resolve sozinho a autoria.','Que fato ainda exige identificação independente?', 'A atuação da pessoa na abertura','O número do malote recebido','A faixa nominal de peso','posto'],
    proteger:['Interesse e intenção','O destino do dinheiro comprova a intenção de quem interveio.','O que a conferência no destino permite registrar?', 'O total recebido na regional','A intenção de quem abriu o malote','A identidade de quem preparou a intervenção','destino'],
  };
  function criar(v,k) {
    const dinheiro = reais(v.X), anterior = reais(480000 - v.X);
    const [antes,depois] = v.partidas.janela.fields[2][2].match(/ML-\d+/g);
    const detalhado = v.narracao.quando === 'semana', desvio = v.id === 'v15';
    const titulo = v.partidas.quem.fields[0][2].split(',')[0];
    const [nome,alegacao,teste,resposta,a,b,origem] = cartas[k];
    const docs = {};
    const doc = (id,via,hora,titulo,texto,origem,cartas=[]) => {
      docs[id] = {id,via,hora,titulo,texto,origem,cartas,raiz:id==='copia'?'volume':id};
    };
    doc('regional','Material','8h40','Termo de abertura',
      'A regional recebeu o malote 41 com o lacre '+depois+'. A contagem filmada totalizou R$ 480.000. O termo foi anexado à reunião às 21h40.','destino',['F16']);
    doc('volume','Material','8h06','Ficha de transporte',v.fragmentos.F14.d+' '+v.fragmentos.F15.d,'massa',['F14','F15']);
    doc('lacre','Material','7h58','Controle de lacres',v.fragmentos.F11.d+' '+v.fragmentos.F30.d,'lacre',['F30','F11']);
    doc('saldo','Material','21h31','Contagem da véspera',
      'O inventário físico da véspera, referente ao malote 41 com lacre '+antes+', registrou '+anterior+'. O protocolo da mesma remessa declarava R$ 480.000.','anterior',['F19']);
    doc('origem','Registros','21h32','Conciliação por lote',
      'Para a remessa 41, antes da abertura desta quinta-feira, a conferência dos lotes físicos indicava '+anterior+'. A guia declarava R$ 480.000. Entradas e estornos foram reconciliados por operação.','anterior',['F21']);
    doc('turno','Depoimentos','21h33','Passagem de turno',
      '“Contei os maços antes de lacrar o 41 na véspera.” A gravação da conferência mostra '+anterior+' e, em outro plano, o protocolo de R$ 480.000.','anterior',['F28']);
    doc('copia','Depoimentos','21h33','Recado do motorista',
      '“Recebi pelo rádio o peso registrado na ficha da transportadora, 5,1 kg. A turma dizia que estava tudo certo.” É uma leitura da ficha, sem nova abertura.','massa',['F14']);
    doc('ensaio','Teste','21h34','Reconstrução dos lacres',
      'Reconstituição com os dois lacres catalogados. A sequência registrada é '+antes+' seguido de '+depois+'. A imagem do lacre não abrange as mãos.','lacre',['F12']);
    doc('posto','Registros','21h35',v.fragmentos.F31.t,v.fragmentos.F31.d,'posto',['F31']);
    doc('alcance','Teste','21h36','Revisão do posto',
      'A perícia comparou o registro “'+v.fragmentos.F31.t+'” com o controle de lacres. '+v.fragmentos.F31.d+' Nenhum dos dois identifica quem tocou no dinheiro.','posto',['F09']);
    doc('balanco','Registros','21h37','Livro de diferenças',
      detalhado ? v.fragmentos.F19.d+' '+v.fragmentos.F20.d :
      'Saldo consolidado da agência. Diferença de '+dinheiro+' anterior à quinta-feira. O detalhamento por data ainda está em processamento.','historico',['F20']);
    doc('revisao','Depoimentos','21h38','Parecer da contabilidade',
      detalhado ? '“Confrontei os registros originais.” '+v.fragmentos.F20.d :
      '“Recebi o saldo, sem a série de lançamentos. O valor sozinho é compatível com erro de escrituração e com subtração.”','historico',['F19']);
    doc('video','Registros','21h39','Segunda contagem',
      'Na regional, outra equipe repetiu a contagem sob custódia contínua e encontrou R$ 480.000 no malote 41. A revisão foi independente da primeira equipe.','destino',['F16']);
    const data = v.partidas.antes.fields[2][2].match(/\d\d\/\d\d\/\d{4}/)?.[0];
    const [bom,ruim]=confronto[v.id];
    // A pergunta-mãe altera o termo financeiro a certificar na retificação.
    const financeiro={
      peso:['Qual era a diferença física na véspera da pesagem?',dinheiro],
      janela:['Que valor constava no inventário antes da troca de lacres?',anterior],
      roubo:['Quanto faltava em relação à guia antes da coleta?',dinheiro],
      antes:['Que montante a contagem da véspera já documentava?',anterior],
      quem:['Qual diferença exige apuração independente da identificação do portador?',dinheiro],
      proteger:['Que total da véspera precisava aumentar para coincidir com a guia?',anterior],
    }[k];
    const alternativas=[dinheiro, anterior, reais(480000), reais(v.X+4000)];
    const soma=[financeiro[1],...alternativas.filter(v=>v!==financeiro[1])];
    const atos = [
      [nome,teste,origem,[resposta || 'Substituição de '+antes+' por '+depois,a,b],'Pedir o registro original da operação em disputa.'],
      ['Montante anterior',financeiro[0],'anterior',soma,'Pedir protocolo e contagem anterior do mesmo lote.'],
      ['Contraprova','Qual verificação poderia mudar a leitura de “'+v.fragmentos.F31.t+'”?', 'posto',
       [bom,ruim,'Qual era o saldo da remessa no destino?'],'Requisitar uma segunda observação do posto.'],
      ['Origem da diferença','Como qualificar a diferença anterior à coleta?', 'historico',
       detalhado ? [desvio ? 'Retiradas sucessivas de numerário' : 'Erro acumulado nos registros',desvio?'Erro acumulado nos registros':'Retiradas sucessivas de numerário','Apenas o total está disponível'] :
       ['A causa continua em apuração','Um erro contábil foi comprovado','O desvio anterior foi comprovado'],'Requisitar a série de lançamentos por data.'],
      ['Retificação','Qual medida a cronologia autoriza nesta reunião?', 'historico',
       detalhado ? ['Abrir a revisão a partir de '+data,'Abrir a revisão apenas em '+v.data,'Adiar a revisão até chegar a primeira data'] :
       ['Solicitar a série por data antes de imputar a causa','Fixar o início na abertura do malote às 8h40','Datar a origem pela impressão do lacre'],'Solicitar o primeiro lançamento afetado e seu comprovante.'],
    ];
    return {
      nature:'ATA · '+v.data, title:nome,
      question:'Minuta em disputa • “'+alegacao+'” A auditoria ainda atribui o desvio anterior a “'+titulo+'”. O que é possível assinar até as 22h?',
      data:v.narracao.contada, docs,
      fields:atos.map(x=>x[0]),perguntas:atos.map(x=>x[1]),fontes:atos.map(x=>x[2]),
      answers:atos.map(x=>x[3][0]),options:atos.map(x=>x[3]),pedidos:atos.map(x=>x[4]),
      parecer:'Diferença anterior de '+dinheiro+'. '+(detalhado?
        (desvio?'Retiradas identificadas.':'Erro de registro identificado.')+' Rever desde '+data+'.':
        'Origem em apuração. Aguardar o primeiro lançamento afetado.')+
        ' O registro do posto, isolado, não identifica quem interveio no malote. '+
        (desvio ? 'O detalhamento identifica Mensageria nas retiradas anteriores. É preciso apurar à parte a troca do lacre.'
          : 'Retirar da minuta a atribuição de desvio a “'+titulo+'”.'),
    };
  }
  function julgar(q,i,id,valor) {
    return !!q.docs[id] && q.docs[id].origem===q.fontes[i] && q.answers[i]===valor;
  }
  global.AtaNoite={criar,julgar};
})(window);
