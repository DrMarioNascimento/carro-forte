/* Agência 0417 · conclusões que se podem assinar
 * A manhã da ocorrência permanece no banco original, inclusive para a Captura.
 * Este módulo deriva perguntas, testemunhos de confronto e critérios de prova
 * a partir da data em que a mesa recebe os documentos. */
(function (global) {
'use strict';
const AUSENTE='Não recebi o registro necessário';
const ABERTO='Ainda não é possível determinar';
const dinheiro=x=>'R$ '+Number(x).toLocaleString('pt-BR');
const semDuplicar=xs=>[...new Set(xs)];
const confrontos={
 v01:['A câmera pode deixar um guichê fora de quadro.','Mapear o campo da câmera e consultar a saída dos guichês.','Os guichês ficam vazios durante o intervalo?'],
 v02:['O cartão pode ter sido emprestado.','Confrontar a imagem da porta com a guarda do cartão.','Quem portava a credencial às 7h58min24s?'],
 v03:['Alguém pode ter entrado junto de outra pessoa.','Comparar a entrada anterior ao bloqueio com a circulação no vestiário.','Quem já estava no vestiário às 7h50?'],
 v04:['Uma ronda pode justificar a saída.','Confrontar o aviso de ronda com o percurso da porta ao fundo.','Qual trajeto foi feito longe do posto?'],
 v05:['A porta traseira pode encobrir parte da carga.','Verificar a outra vista da vaga e a assinatura de carga.','O que a porta aberta encobria?'],
 v06:['Guardar pastas também exige sair dos guichês.','Cruzar o trajeto do arquivo com o acesso ao terminal.','A passagem pelo arquivo explica todo o intervalo?'],
 v07:['É possível esperar além do enquadramento.','Comparar o ângulo da câmera com a localização da fila.','Em que ponto do saguão a câmera perde a fila?'],
 v08:['Um balde pode ter sido enchido antes.','Verificar o preparo da copa e a filmagem do corredor.','O uso de água exigia abrir a torneira naquele momento?'],
 v09:['A câmera pode não cobrir a base da caixa.','Conferir o alcance da câmera e o registro da escada.','Havia outro acesso à caixa sem usar a escada?'],
 v10:['A cafeteira pode funcionar sozinha.','Comparar o disparo automático com a ocupação da copa.','O preparo exigiu alguém ao lado do aparelho?'],
 v11:['Uma pessoa imóvel pode não acionar o detector.','Medir o alcance do sensor com alguém assinando a guia.','O sensor detecta uma assinatura feita sem levantar?'],
 v12:['O cartão pode circular com outra pessoa.','Localizar o portador na passagem e na sala de atendimento.','Quem usou o cartão no corredor de serviço?'],
 v13:['Um reinício remoto pode ser um serviço regular.','Confrontar a ordem de serviço com a gravação do pedido e a porta do telhado.','Quem sabia o conteúdo do pedido feito por telefone?'],
 v14:['Uma atualização pode ficar agendada.','Comparar agendamento, sessão no terminal e presença física.','O comando exigia uma pessoa no terminal naquele minuto?'],
 v15:['Esperar ao lado do balcão pode tirar alguém do quadro.','Localizar o ponto de espera e verificar a cobertura da câmera.','A imagem cobre toda a área de retirada?']
};
const questoes={
 peso:'O que a pesagem permite comunicar à regional?',
 janela:'Quanto tempo houve entre romper o lacre e aplicar o novo? O que a câmera deixou de registrar?',
 roubo:'Que perda está demonstrada e de que período ela é?',
 antes:'O que já existia antes da chegada do carro-forte?',
 quem:'Que relato precisa de confronto? Qual vínculo pessoal é possível assinar?',
 proteger:'Qual interesse justifica investigar a operação? Separar risco, origem e intenção.'
};
const pares={
 peso:['Pesagem e referência','F14','F15','A faixa também aceita outro conteúdo da mesma massa?'],
 janela:['Imagem e lacres','F09','F30','O período sem imagem e o tempo entre os lacres são iguais?'],
 roubo:['Conferência e consolidação','F16','F19','Uma contagem no destino responde pelo saldo anterior da agência?'],
 antes:['Saldo e detalhamento','F19','F20','O total informa também a primeira data e o ritmo da diferença?'],
 quem:['Versão e oportunidade','F31','F30','O que localiza uma pessoa no momento da troca, além de indicar oportunidade?'],
 proteger:['Aviso e livro de fechamento','F28','F21','O que estava em risco e que documento poderia indicar a intenção?']
};
const origens={
 F02:'Anotação no recibo',F05:'Registro técnico',F09:'Gravador',F10:'Vistoria técnica',F11:'Livro de lacres',F12:'Impressora',
 F13:'Corredor',F14:'Transportadora',F15:'Tabela de referência',F16:'Regional',F17:'Vestígio ou movimento de numerário',
 F18:'Registro externo',F19:'Consolidação',F20:'Detalhamento',F21:'Livros da agência',F23:'Comunicação do posto',
 F28:'Aviso de auditoria',F30:'Protocolo dos lacres',F31:'Registro de confronto'
};
function nova(rotulo,refs,resposta,...outras){
 return [rotulo,semDuplicar([resposta,...outras,AUSENTE]),resposta,refs.split(' ')];
}
function anterior(p,i,refs,rotulo){
 const [titulo,opcoes,certa]=p.fields[i];
 return nova(rotulo||titulo,refs,certa,...opcoes);
}
function montar(v,k,p,elenco) {
 const manha=v.narracao.quando==='manha',semana=v.narracao.quando==='semana';
 const nome=elenco.find(e=>e.id===v.resp).nome;
 const [rival,prova,pergunta]=confrontos[v.id];
 const intervalo=Number(v.dur)-36;
 const destino=nova('Qual resultado da regional já pode entrar na ata?','F16',manha?ABERTO:'R$ 480.000 conferidos','R$ 480.000 conferidos','Volume sem numerário','Apenas parte da remessa',ABERTO);
 const valor=nova('Qual diferença consta na consolidação?','F19',manha?ABERTO:dinheiro(v.X),...semDuplicar([v.X===60000?66000:60000,44000,120000,30000]).map(dinheiro),'R$ 0',ABERTO);
 const lacre=anterior(v.partidas.janela,2,'F30','Qual troca consta no protocolo?');
 const autor=nova('De quem é o relato confrontado na ata?','F31',nome,...elenco.filter(e=>v.presentes.includes(e.id)).map(e=>e.nome));
 const delta=nova('Quantos segundos separam o rompimento e a nova lacração?','F30',intervalo+' s',v.dur+' s',(intervalo+12)+' s',(intervalo-12)+' s',ABERTO);
 const parecer=nova('É possível atribuir a troca só pelo acesso ou a ausência?','F30 F31','É preciso ligar uma pessoa ao manuseio do lacre','O registro de acesso identifica quem fez a troca','A ausência no posto estabelece a autoria','Uma versão contraditória comprova intenção');
 const perguntasTeste=Object.keys(confrontos).map(id=>confrontos[id][0]);
 const vizinho=n=>perguntasTeste[(Number(v.id.slice(1))-1+n)%15];
 const campos={
  peso:[
   nova('Que massa consta na coleta?','F14','5,1 kg','0,4 kg','5,0 kg','5,2 kg','5,5 kg'),
   nova('Para os R$ 480 mil em notas de cem, o peso medido está…','F14 F15','Dentro da faixa de referência','Abaixo do mínimo','Acima do máximo','Exatamente no limite superior'),
   nova('Que objeto pesava 0,4 kg?','F13','O saco encontrado no corredor','O volume no carro-forte','A embalagem aferida pela regional','O envelope da Subgerência'),
   destino,valor],
  janela:[
   anterior(p,3,'F05 F10'),lacre,delta,anterior(p,4,'F09'),
   nova('Que parte da sequência ocorreu na zona cega?','F09 F30','A abertura da porta e as duas operações nos lacres','Somente o rompimento','Somente a nova lacração','A coleta das 8h06 e a pesagem')],
  roubo:[
   destino,valor,anterior(p,4,'F20','Sobre subtração anterior, o que diz o detalhamento?'),
   nova('Que divergência motiva o aviso inicial?','F13 F14','Um saco vazio no chão e outro peso na coleta','Dois sacos vazios pesados pela equipe','O mesmo volume aferido duas vezes no destino','O caixa contou a falta na frente da transportadora'),
   nova('Qual perda é demonstrada pela troca de lacres isolada?','F30','Nenhum valor pode ser estabelecido pela troca','Perda integral do valor declarado','Perda no valor do saldo anterior','Está demonstrado que nada saiu')],
  antes:[
   anterior(p,0,'F02','A que horas o veículo estacionou?'),anterior(p,1,'F09','Quanto durou a falta de imagem?'),
   anterior(p,2,'F19','Quando surgiu a diferença no saldo?'),anterior(p,3,'F28','Qual era o objeto da auditoria?'),anterior(p,4,'F20','Qual ritmo aparece no detalhamento?')],
  quem:[
   autor,lacre,delta,nova('Qual alternativa ainda precisa ser testada?','F31',rival,vizinho(1),vizinho(4),vizinho(8)),parecer],
  proteger:[
   anterior(p,0,'F28','O que a regional anunciou?'),(manha
    ? nova('Qual origem está documentada para o dinheiro particular?','F18',ABERTO,...p.fields[3][1])
    : anterior(p,3,'F18','Qual origem está documentada para o dinheiro particular?')),
   anterior(p,4,'F21','Qual interesse pessoal aparece nos registros disponíveis?'),
   valor,nova('O que vincularia os interesses ao propósito da abertura?','F21 F28','Uma ordem autenticada, com o objetivo e o lote','Somente a data agendada para a auditoria','Somente a coincidência entre dois valores','O peso dentro da faixa prevista')]
 }[k];
 const [titulo,a,b,desafio]=pares[k];
 const foco={
 peso:[manha?'Massa compatível. Conferência de conteúdo pendente.':'Massa compatível. A regional confirmou o valor declarado.',
 'Massa insuficiente. O saco do corredor seguiu para a regional.','Massa compatível. A pesagem demonstra a integridade de cada maço.',
 manha?'A regional confirmou a remessa antes deste aviso.':'Ainda falta o primeiro comunicado da regional.'],
 janela:['A troca dos lacres ocorreu dentro da janela sem imagem.','O rompimento precedeu a interrupção da câmera.','O lacre novo foi aplicado depois do retorno da câmera.','A janela sem imagem durou exatamente o tempo entre os lacres.'],
 roubo:[manha?'O aviso está aberto. Faltam a conferência e a consolidação.':
   semana?(v.id==='v15'?'Valor conferido no destino e retiradas anteriores documentadas.':'Valor conferido no destino e erro de registro anterior documentado.'):'Valor conferido no destino e diferença anterior de causa aberta.',
   'O saco vazio comprova a perda integral durante o transporte.','O peso na coleta resolve também a diferença anterior.',
   manha?'A regional já confirmou o conteúdo e a origem do saldo.':semana?'O detalhamento da diferença anterior ainda está pendente.':'A diferença já teve causa e ritmo confirmados.'],
 antes:[manha?'O aviso é anterior à coleta. A data do déficit continua aberta.':semana?'A consolidação e o detalhamento situam a diferença antes da coleta.':'Há diferença anterior, ainda sem a série dos lançamentos.',
  'O horário da chegada é também o primeiro registro do déficit.','A diferença começa com a perda de imagem da câmera 3.',
  manha?'A consolidação já situa a diferença na véspera.':semana?'A consolidação ainda não fornece uma data inicial.':'A regional já identificou o lançamento de origem.'],
 quem:['A ata exige confronto. A execução da troca permanece em apuração.','A oportunidade de acesso identifica quem alterou o lacre.','Quem cedeu um acesso conhecia a intenção da operação.','A troca foi feita por quem primeiro anunciou a falta.'],
 proteger:[manha?'Auditoria anunciada. Falta o livro de fechamento para avaliar o risco pessoal.':'Há um risco pessoal documentado. O propósito da troca precisa de outra fonte.',
  'O aviso de auditoria identifica quem ordenou a abertura.','O saldo pessoal e o risco profissional são prova da intenção.',
  manha?'O livro e os extratos já permitem atribuir a intenção.':'Os livros continuam na regional, sem qualquer informação pessoal.']
 }[k];
 const testes={
 peso:['Comparar os maços identificados na origem e no destino.','Repetir só a pesagem do saco no corredor.','Confirmar a hora no relógio da farmácia.'],
 janela:['Sincronizar o registro do lacre com os dois extremos da falha.','Usar a saída do veículo como fim da falha.','Tomar o chamado no rádio como início da abertura.'],
 roubo:['Rastrear cada maço e conferir a custódia do mesmo lote.','Somar as declarações de quem ouviu o grito.','Comparar somente os valores declarados nos envelopes.'],
 antes:['Cruzar os lançamentos por data com contagens independentes.','Repetir a leitura do visor da câmera 3.','Ouvir outra cópia do aviso da auditoria.'],
 quem:[prova,'Tomar o horário da entrega como prova de autoria.','Usar a impressão da etiqueta como confirmação de intenção.'],
 proteger:['Procurar a ordem e confrontar o objetivo declarado com os atos.','Contar quantas vezes o nome aparece nos documentos.','Verificar somente o valor de face do lote.']
 }[k];
 const obrigatorios=semDuplicar([a,b,...(k==='peso'?['F16']:[]),...(k==='roubo'&&semana?['F20']:[])]);
 const centrais=semDuplicar([...obrigatorios,...campos.flatMap(f=>f[3])]);
 foco.push('Fiquei sem acesso a pelo menos um registro necessário no dossiê.');
 const hipoteses=foco.map((t,i)=>({id:'H'+(1+(Number(v.id.slice(1))+Object.keys(pares).indexOf(k)+i)%5),t,d:'',apoia:[],enfraquece:[],canonica:i===0?1:0}));
 const relacoes=Object.entries(pares).map(([id,[t,x,y,efeito]])=>({id:'R-'+id,t,pecas:[[x],[y]],efeito}));
 relacoes.push({id:'R-objeto',t:'Volumes e horários',pecas:[['F13'],['F14']],efeito:'As duas massas foram medidas no mesmo objeto?'});
 relacoes.push({id:'R-registro',t:'Ordem dos lançamentos',pecas:[['F19'],['F28']],efeito:'O aviso de conferência fixa uma data para o primeiro desvio?'});
 const enunciado=k==='quem'?pergunta:desafio;
 return {hipoteses,relacoes,relato:{nome,texto:v.depoimentos[v.resp].nucleo},g:{
  ...p,title:k==='janela'?'A falha da câmera 3':p.title,question:questoes[k],fields:campos,
  // A história completa só é aberta depois de fechar a minuta da Noite.
  answer:foco[0],reveals:[foco[0],testes[0]],centrais,incidentais:p.incidentais.filter(id=>!centrais.includes(id)),hipotese:hipoteses[0].id,semAcesso:hipoteses[4].id,
  obrigatorios,relacao:'R-'+k,testes,desafio:enunciado,
  limite:foco[0],revelacao:[desafio,k==='quem'?prova:testes[0]]
 }};
}

function avaliar(g,s,tem,hipoteses,relacoes,sensores){
 const prova=ids=>ids.every(id=>tem.has(id));
 const faltam=g.obrigatorios.filter(id=>!tem.has(id));
 const ausente=!!faltam.length;
 const alvo=ausente?g.semAcesso:g.hipotese;
 const sustentacao=g.obrigatorios.every(c=>tem.has(c)&&s.marcados.has(c)) && s.relacoes.has(g.relacao);
 const confrontou=s.teste===g.testes[0];
 const justificada=confrontou && sustentacao && s.hipoteseFinal===alvo && !!s.confianca;
 const detalhes=g.fields.map(([nome,,correta,ids])=>{
  const recebeu=prova(ids),leu=recebeu&&ids.every(c=>s.marcados.has(c));
  const acertou=s.final[nome]===(recebeu?correta:AUSENTE);
  return {nome,recebeu,leu,acertou,correta,pts:acertou?(leu?8:recebeu?4:2):0};
 });
 const sustentada=justificada&&detalhes.every(x=>x.acertou&&x.leu);
 const certas=detalhes.filter(x=>x.acertou).length;
 const campos=detalhes.reduce((s,x)=>s+x.pts,0);
 const hipotese=justificada?15:ausente&&s.hipoteseFinal===alvo&&confrontou?5:0;
 const emMao=relacoes.filter(r=>r.pecas.every(gr=>gr.some(c=>tem.has(c))));
 const citadas=emMao.filter(r=>s.relacoes.has(r.id)&&r.pecas.every(gr=>gr.some(c=>tem.has(c)&&s.marcados.has(c))));
 const pertinente=citadas.some(r=>r.id===g.relacao);
 const relacoesPts=(pertinente?10:0)+(pertinente&&confrontou&&s.relacoes.size<=3?10:0);
 const ruido=[...s.marcados].filter(x=>g.incidentais.includes(x)).length;
 const leitura=Math.max(0,Math.round(10*g.centrais.filter(c=>s.marcados.has(c)&&tem.has(c)).length/g.centrais.length)-ruido*2);
 const sensorial=sensores.length?Math.round(sensores.filter(id=>s.colhidos.has(id)).length/sensores.length*10):0;
 const revisao=justificada&&s.hipoteseProv&&s.exame===(s.hipoteseFinal===s.hipoteseProv?'manter':'rever')?5:0;
 const total=campos+hipotese+relacoesPts+leitura+sensorial+revisao;
 return {total,campos,hipotese,relacoes:relacoesPts,leitura,sensorial,revisao,acertos:certas,relFeitas:citadas.length,relDisp:emMao.length,
   sustentada,justificada,detalhes,confrontou,pertinente,faltam,alvo};
}
function aplicar(v,k,refs,elenco,ordem){
 const {PARTIDAS,HIPOTESES,RELACOES,FRAGMENTOS}=refs;
 const {hipoteses,relacoes,relato,g}=montar(v,k,v.partidas[k],elenco);
 PARTIDAS[k]=g;
 HIPOTESES.splice(0,HIPOTESES.length,...hipoteses);
 RELACOES.splice(0,RELACOES.length,...relacoes);
 // A ata reproduz um relato, não é uma segunda testemunha.
 if(k==='quem'){
  FRAGMENTOS.F31={...FRAGMENTOS.F31,fecho:1,trecho:relato};
 }
 // A ordem do comparador não pode denunciar a hipótese mais bem sustentada.
 global.CarroCasoAtivo={id:v.id,hipoteses:ordem(HIPOTESES,'comparador'),partidas:{
  [k]:{campos:g.fields.map(([rotulo,opcoes])=>({id:rotulo,rotulo,opcoes:ordem(opcoes,rotulo)}))}}};
}
global.AtaCarro={aplicar,montar,avaliar,origens,AUSENTE};
})(window);
