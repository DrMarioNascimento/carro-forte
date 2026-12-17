/* Agência 0688 · cotejo de versões. Os laudos não dependem do papel humano.
   Cada laudo abrange várias pessoas. São cruzáveis apenas os de origens
   distintas que de fato situam a troca, nunca uma cópia do mesmo registro. */
(function(root){
'use strict';
const controles={
 subgerente:'O espelho do balcão cobre inclusive a faixa fora do quadro da câmera 2. No livro da Gerência há dois ingressos. Confira a saída antes de aceitar a busca da guia.',
 gerente:'A versão assinada menciona especificamente o ramal da sala. Uma ligação de celular não comprovaria essa versão. Confira também a passagem atrás da divisória.',
 caixa_veterano:'A assinatura no livro antecede a janela. Meça a volta até a Mesa. O vidro da Eclusa permite verificar se a Mesa ficou ocupada.',
 tecnico:'Ajuste os dois relógios à hora do rádio. Compare a hora do aplicativo à retirada da caixa na soleira e ao intervalo de acesso ao Arquivo.',
 operadora:'O livro do turno foi fechado às 7h52. O rádio reserva podia operar sem toque no console. Compare a gravação com a cadeira da Central.',
 auditora:'Não houve retirada do livro entre 7h55 e 8h03. O balcão de consulta fica fora da passagem. Confronte a última página rubricada com o relato da Porta Giratória.',
 cliente_cofre:'O registro da caixa 112 identifica o locatário. O volume pode conter papéis. Para confirmar valores, compare os identificadores dos maços no malote.',
 limpeza:'Às 8h01 há um balde na porta do Arquivo. A imagem é posterior à janela. Quem podia deixar o carrinho e ir até a Gerência antes das 8h?',
 seguranca_veiculo:'O protocolo da guia tem um carimbo de recepção, sem identificar quem a levou. Confronte a hora com a posição no vidro da Eclusa.',
 padeiro:'Compare com a foto da entrega anterior. Poeira antiga é uma possibilidade. O relato do balcão cobre todo o intervalo da passagem?',
 farmaceutica:'Caixa e câmera estão sincronizados. Uma sessão aberta aceita a venda sem nova identificação. Procure uma presença física na hora do lançamento.',
 estagiaria:'O livro assinado ficou na Gerência. Quem seguisse direto aos Guichês apareceria no espelho do balcão. Compare o reflexo e a hora da primeira imagem.',
 caixa_novato:'O carimbo do Guichê 2 já estava na gaveta desde as 7h51. Confira se há um pedido de retirada e o que a câmera mostra no intervalo declarado.',
 transportador:'O terminal da Gerência já tinha recebido a guia. A versão de entrega ainda exige confrontar a volta à Eclusa com o registro de quem estava no carro.',
 seguranca_interno:'O trajeto direto até a porta de aço dura 12 s. Subtraia esse tempo do intervalo entre ordem e saída. Um atraso pede explicação. Confira os ruídos da parede.'
};
// A coluna descreve uma versão. A outra fonte deve contrariar essa versão
// no intervalo da troca. O parecer é julgado somente depois da assinatura.
const confrontos={
 subgerente:['A imagem e o espelho não registram presença nos Guichês antes das 8h00min05s.','A assinatura do livro demonstra permanência nos Guichês desde a entrada.','A imagem da primeira passagem prova que o dinheiro saiu pelos Guichês.'],
 gerente:['A falta de chamadas no ramal durante a janela contradiz a ligação declarada.','A divisória oculta o ramal e invalida o registro das chamadas.','A entrada na Gerência confirma a ligação pelo ramal naquele minuto.'],
 caixa_veterano:['A câmera mostra a Mesa vazia até as 8h00min02s, depois da troca.','A rubrica anterior situa a pessoa na Mesa durante todo o intervalo.','O reflexo de quem estava na Eclusa comprova a ocupação da Mesa.'],
 tecnico:['A caixa ficou sem recebedor na soleira às 7h58min51s, até a retirada um minuto depois.','O aplicativo registra a entrega em mãos às 7h58min51s e a saída um minuto depois.','O horário da entrega confirma o trabalho no Rack até as 7h59min51s.'],
 operadora:['A cadeira vazia e a entrada na Gerência contradizem a permanência na Central.','A transmissão pelo rádio reserva situa a pessoa na cadeira da Central.','A assinatura do turno comprova operação contínua na Central até as 8h.'],
 auditora:['O registro da Gerência entre 7h57min50s e 8h00min06s interrompe a vigília na Porta Giratória.','A última rubrica do livro prova permanência na Porta Giratória até 8h00min06s.','A passagem pela Gerência depois das 8h00min06s exclui qualquer deslocamento anterior.'],
 cliente_cofre:['A imagem na Gerência de 7h57min50s a 8h00min09s contradiz a permanência na Porta Giratória.','A consulta à caixa 112 situa seu titular na Porta Giratória por toda a janela.','A anotação de documentos na véspera comprova onde o titular estava de manhã.'],
 limpeza:['A câmera mostra o carrinho sozinho e a passagem pela Gerência durante a janela.','O balde às 8h01 confirma a presença no Saguão durante a janela da troca.','A posição do carrinho basta para localizar quem o empurrava durante a janela.'],
 seguranca_veiculo:['O cruzamento da Mesa e a entrada na Gerência interrompem a vigilância na Eclusa.','O carimbo da guia confirma uma permanência contínua na Eclusa durante a troca.','O reflexo de uma manga no vidro identifica a pessoa que vigiava o carro.'],
 padeiro:['A cesta entra na agência às 7h57min40s e a pessoa sai da Gerência às 8h00min15s.','A farinha na roupa comprova trabalho contínuo na padaria até as 8h00min15s.','A poeira na barra fixa o horário exato da passagem em 7h57min40s.'],
 farmaceutica:['A entrada na Gerência às 7h57min50s contradiz a espera contínua na Porta Giratória.','O lançamento no caixa da farmácia comprova presença no balcão durante a troca.','O kit de primeiros socorros confirma uma entrega na Porta Giratória nesse intervalo.'],
 estagiaria:['A passagem pela Gerência antecede o primeiro registro nos Guichês, às 8h00min14s.','O livro com assinatura comprova coleta de folhas nos Guichês durante os 87 segundos.','A imagem das 8h00min14s situa o início do trabalho nos Guichês antes da troca.'],
 caixa_novato:['A passagem pela Gerência entre 7h57min50s e 8h00min12s interrompe a versão do banheiro.','A localização do carimbo estabelece uma ida ao almoxarifado durante a troca.','A ausência de câmera no banheiro confirma a permanência durante os 87 segundos.'],
 transportador:['A travessia da Mesa e a entrada na Gerência contradizem a permanência no carro-forte.','O recebimento da guia comprova a presença na cabine durante toda a troca.','A posição dos malotes na partida identifica quem os vigiava no intervalo.'],
 seguranca_interno:['O desvio em direção ao Arquivo e a saída às 7h59min33s contradizem o trajeto imediato.','Os doze segundos do trajeto direto justificam toda a demora até 7h59min33s.','O recebimento da ordem pelo rádio comprova presença contínua na porta lateral.']
};
function misturar(itens,rng){
 const a=itens.slice();
 for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1)); [a[i],a[j]]=[a[j],a[i]];}
 return a;
}
function criar(imp,elenco,rng){
 const resto=misturar(elenco.filter(x=>x!==imp),rng);
 const lote=i=>misturar([imp,resto[i],resto[i+1]],rng);
 const reg=[
  {id:'sola',fonte:'Perícia do Arquivo',nome:'A marca no verso',texto:'Uma meia-lua ficou no papel protetor retirado do selo ML-8847. A marca está sob o vinco feito ao descartar a tira. Três solados presentes têm esse desenho.',grupo:lote(0)},
  {id:'vidro',fonte:'Reflexo na câmera 2',nome:'O vidro da Eclusa',texto:'Através do reflexo no vidro aparece parte da manga de quem apertou o fecho. O comprimento e o detalhe do punho coincidem com três peças fotografadas na entrada.',grupo:lote(2)},
  {id:'leitor',fonte:'Sensor da bancada',nome:'A altura do gesto',texto:'O sensor óptico do selador mediu a altura e o alcance do braço durante a aplicação do ML-8847. A repetição da postura, com margem de erro, conservou três possibilidades.',grupo:lote(4)},
  {id:'cupom',fonte:'Farmácia',nome:'A largura da fita',texto:'O cupom traz uma fita de 1,2 cm e luvas G. O comprovante não identifica a pessoa que pagou. O kit da agência tem outra largura.'},
  {id:'via',fonte:'Farmácia',nome:'A segunda via',texto:'A farmácia enviou a via digital da mesma compra das 6h31. A largura coincide. A via reproduz o mesmo lançamento do cupom encontrado no cesto.'}
 ];
 if(imp==='subgerente'){
  Object.assign(reg[0],{fonte:'Percurso da Gerência',nome:'A marca no verso',texto:'Dois ingressos, uma saída. O Veterano reaparece na Mesa. A marca sob a dobra do papel do ML-8847 tem três solados compatíveis. No ensaio só a passagem permitiu chegar ao Arquivo e sair em 87 s.'});
  Object.assign(reg[1],{fonte:'Remessa e balcão de saque',nome:'O reflexo no vidro',texto:'O empenho garantia o saque no banco 0392. As séries entregues lá são as dos treze maços adicionais. O vidro reflete a manga de quem os encaixou no invólucro, com punho usado por três pessoas. Quem sacou poderia ter repassado os maços.'});
  Object.assign(reg[2],{fonte:'Rádio e sensor da passagem',nome:'A altura do gesto',texto:'O rádio pareou às 7h57min55s na Gerência. O sensor registra uma pessoa com o aparelho atravessando a passagem até a bancada. A altura observada admite três pessoas. Um cartão emprestado também permitiria o pareamento.'});
 }
 return misturar(reg,rng);
}
function consultar(reg,estado,id){
 if(!reg.some(r=>r.id===id))return false;
 if(estado.lidos.includes(id))return true;
 if(estado.lidos.length>=limite(estado))return false;
 estado.lidos.push(id);
 return true;
}
function limite(estado){return estado.lidos.includes('cupom')&&estado.lidos.includes('via')?4:3}
function sustenta(reg,estado,quem){
 const a=estado.confronto;
 if(!a || a.pessoa!==quem || a.registro!=='g_'+quem || !confrontos[quem] || a.frase!==confrontos[quem][0])return false;
 const par=reg.filter(r=>estado.lidos.includes(r.id)&&estado.citados.includes(r.id));
 if(par.length!==2||par[0].fonte===par[1].fonte||par.some(r=>!r.grupo))return false;
 const comum=par[0].grupo.filter(x=>par[1].grupo.includes(x));
 return comum.length===1&&comum[0]===quem;
}
function nivel(r,pct,par){
 const p=r[0];
 if(!p||p.confianca==='naosei')return 'Autoria em aberto. Registre a prova que ainda falta.';
 if(!p.certa)return 'Autoria incorreta. Reveja a imputação e preserve os fatos confirmados.';
 if(!par)return 'Nome correto. A ata ainda precisa de duas origens ligadas à troca e de uma contradição demonstrada no álibi.';
 if(!r[1]?.certa||!r[2]?.certa)return 'Autoria sustentada. Reveja como o malote mudou e quem apenas o assinou.';
 if(!r[3]?.certa)return 'Autoria sustentada. A intenção exige uma justificativa à parte.';
 return pct>=70?'Investigação de auditoria.':'Autoria sustentada. Há lacunas na reconstituição da manhã.';
}
root.Parecer0688={controles,confrontos,misturar,criar,consultar,limite,sustenta,nivel};
})(typeof window==='undefined'?module.exports:window);
