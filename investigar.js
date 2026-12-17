/* Studio Dragon Games · MOSAICO · Caderno de provas · 2026-12
   Toda decisão é local ao participante. IDs de origem acompanham transcrições.
   Somente os vereditos assinados podem render mérito. Sem dependência de rede. */
(function (w) {
  'use strict';
  const livro = {
  "id": "banco",
  "cor": "#eccc86",
  "modos": {
    "mesa": {
      "nome": "Agência 0417 · plantão",
      "banco": "manha",
      "vistas": [
        "Invólucro",
        "Custódia",
        "Protocolo",
        "Controle"
      ],
      "gestos": [
        "Confira a identificação e o estado do material.",
        "Verifique o que a pessoa acompanhou de perto.",
        "Ordene os registros antes de decidir.",
        "Reproduza uma operação com dados de controle."
      ],
      "minimo": null,
      "tardia": [
        4,
        8,
        13
      ],
      "requerAnexo": [
        9
      ]
    },
    "noite": {
      "nome": "Agência 0417 · revisão",
      "banco": "captura",
      "vistas": [
        "Invólucro",
        "Custódia",
        "Protocolo",
        "Controle"
      ],
      "gestos": [
        "Confira a identificação e o estado do material.",
        "Verifique o que a pessoa acompanhou de perto.",
        "Ordene os registros antes de decidir.",
        "Reproduza uma operação com dados de controle."
      ],
      "minimo": null,
      "tardia": [
        4,
        8,
        13
      ]
    },
    "impostor": {
      "nome": "Agência 0688 · custódia",
      "banco": "imp",
      "vistas": [
        "Invólucro",
        "Custódia",
        "Protocolo",
        "Controle"
      ],
      "gestos": [
        "Confira a identificação e o estado do material.",
        "Verifique o que a pessoa acompanhou de perto.",
        "Ordene os registros antes de decidir.",
        "Reproduza uma operação com dados de controle."
      ],
      "minimo": [
        1,
        1,
        3,
        6,
        6,
        6,
        4,
        6,
        7,
        6,
        5,
        6,
        5,
        6,
        7
      ],
      "tardia": [
        4,
        8,
        13
      ]
    }
  },
  "bancos": {
    "manha": [
      [
        "8h06 · O que comunicar à regional?",
        "O telefone toca. Há um saco vazio no chão. A regional pede que você indique qual etapa da remessa de R$ 480 mil precisa de conferência.",
        "Informar a coleta e pedir contagem do conteúdo.",
        "Informar a contagem e pedir confirmação da coleta.",
        "Na via da transportadora, a coleta tem assinatura. O campo de contagem está em branco.",
        "“Levei o volume lacrado. A regional estava longe demais para eu ver a mesa de contagem.”",
        "A prancheta registra a retirada às 8h06. A abertura na regional ainda está pendente.",
        "A balança aceita papel no lugar de notas com a mesma massa. O visor não registra abertura nem contagem.",
        "Informar a pesagem e pedir localização do volume na agência."
      ],
      [
        "Qual embalagem ficou no chão?",
        "A etiqueta 41 aparece em dois registros. O perito anotou uma marca na costura de cada embalagem. Qual descrição vai na ata?",
        "Costura azul no chão e branca na coleta.",
        "Costura branca no chão e azul na coleta.",
        "O saco aberto, de 0,4 kg, tem linha azul na bainha.",
        "O coletor lembra da costura branca junto à alça do malote que levou.",
        "A foto mais antiga mostra a costura azul do saco aberto. A alça do volume que saiu ficou fora de quadro.",
        "Sob a mesma luz, a linha do saco do chão continua azul e a amostra da alça despachada continua branca.",
        "Costura azul no chão e azul na coleta."
      ],
      [
        "A massa confere?",
        "O lote 41 declara R$ 480 mil em notas de cem. Classifique a pesagem bruta pela faixa de referência da agência.",
        "A leitura ficou no centro da faixa.",
        "A leitura ficou no limite superior.",
        "O visor da balança de saída registra 5,1 kg.",
        "“Li 5,1 no visor de saída. O cartaz com os limites ficava no verso do guichê.”",
        "A tabela em vigor na coleta admite de 5,0 a 5,2 kg, já com a embalagem.",
        "Ao reproduzir a carga registrada, o ponteiro fica a 0,1 kg de cada limite da faixa.",
        "A leitura ficou no limite inferior."
      ],
      [
        "Que lacre conferir na chegada?",
        "O livro de saída traz duas marcas para o lote 41. A regional quer saber como elas devem aparecer antes da abertura.",
        "Procurar {novo} no malote e {antigo} no termo de remoção.",
        "Procurar {antigo} no malote e {novo} no termo de remoção.",
        "O lacre preso ao termo está cortado justamente sobre o número.",
        "“Recebi uma peça cortada e vi outra fechando o volume. A etiqueta ficou virada para o outro lado.”",
        "O registro de ruptura de {antigo} antecede a aplicação de {novo}.",
        "Ao sobrepor as marcas do encaixe único, {antigo} coincide com a peça cortada. A impressão do fecho em uso corresponde a {novo}.",
        "Procurar {antigo} na alça e {novo} na boca do malote."
      ],
      [
        "Quando terminou a contagem na regional?",
        "O arquivo reúne a chamada da agência, a coleta e um boletim de conferência. A hora em que a agência recebeu a notícia está em outra ficha.",
        "A regional terminou a contagem às 8h40.",
        "A regional terminou a contagem às 8h06.",
        "O boletim traz o carimbo das 8h40 ao lado da soma das cédulas.",
        "“Foram 34 minutos entre a ligação da agência e minha assinatura do total. Não consultei o relógio.”",
        "Às 8h06 saiu a ficha de coleta. O total foi liberado 34 minutos depois.",
        "No áudio sincronizado, a confirmação final toca 34 minutos após a chamada. O recorte não traz hora absoluta.",
        "A regional terminou a contagem às 8h34."
      ],
      [
        "De onde veio a faixa de peso?",
        "O conferente oferece a tabela usada na saída como segunda confirmação. A auditoria pede a origem dos números impressos.",
        "Estimativa a partir da quantia declarada.",
        "Medição a partir dos maços no balcão.",
        "O papel impresso traz “previsão de massa”. A parte com os parâmetros foi arrancada.",
        "A conferente preencheu o formulário com os dados da declaração antes de receber o malote.",
        "A ficha saiu antes do preparo. Naquela hora só havia registros administrativos no balcão.",
        "Ao mudar apenas a denominação na declaração de teste, a faixa impressa muda mesmo com a balança desligada.",
        "Medição a partir da carga no veículo."
      ],
      [
        "O que foi vinculado ao lacre?",
        "A regional precisa localizar a ficha que recebeu o código {novo} durante o fechamento. Qual vínculo aparece no arquivo?",
        "O lacre e o invólucro de costura branca.",
        "O lacre e a relação dos maços internos.",
        "A etiqueta com {novo} está presa à alça de costura branca. O canhoto identifica a embalagem.",
        "“Li um código da alça e outro do selo. Da minha posição não dava para enxergar a linha.”",
        "O terminal ligou o código da alça branca ao selo {novo}. A lista de cédulas só foi criada no destino.",
        "Alterar a lista de maços mantém a ficha. O terminal de treino oculta a cor da costura.",
        "O lacre e a relação de séries das cédulas."
      ],
      [
        "Em que intervalo o malote ficou sem lacre?",
        "A prancheta registra a porta, o mecanismo da trava e a retirada do veículo em linhas separadas. A cópia da regional perdeu a legenda.",
        "De 7h58min36s até {fim}.",
        "De 7h58min24s até {fim}.",
        "O sensor de {antigo} marca ruptura às 7h58min36s. A trilha para no instante do corte.",
        "“Vi a porta abrir às 7h58min24s. Ouvi o estalo do fecho doze segundos depois e saí para chamar o fiscal.”",
        "A porta abriu às 7h58min24s. A trava rompeu doze segundos depois. O registro de aplicação de {novo} indica {fim}.",
        "Na reprodução sincronizada, a trava antiga resiste até 7h58min36s. A nova prende a boca às {fim}.",
        "De 7h58min48s até {fim}."
      ],
      [
        "Qual foi a variação líquida no malote 41?",
        "{momento} A auditoria quer distinguir a diferença física de um lançamento no papel. Use apenas os registros desta remessa, do lacre {antigo} ao {novo}.",
        "Aumento líquido de {valor}.",
        "Redução líquida de {valor}.",
        "Na ficha de origem de {antigo}, as cintas numeradas do 41 somam {antes}. Os pacotes com a marca R aguardam na reserva.",
        "“Contei {antes} no 41. Vi sair da reserva o lote R de {valor} em direção à bancada. Depois, reconheci a marca R na relação de R$ 480 mil da regional.”",
        "O fechamento físico de {antes} precede o corte. A custódia do 41 só ficou aberta das 7h58min36s às {fim}. A via local não traz o total do destino.",
        "A leitura das séries registra {antes} no 41 antes da abertura. A réplica com as séries recolhidas sob {novo} totaliza R$ 480.000. O aparelho distingue entradas de saídas.",
        "Aumento líquido de {outro}."
      ],
      [
        "Quantas observações deram origem aos telefonemas?",
        "Dois atendentes ligaram para a central após o alarme. A auditoria precisa reconstruir o caminho da informação.",
        "Os dois retransmitiram um único aviso de rádio.",
        "Um viu a cena e o outro retransmitiu o rádio.",
        "Os registros das ligações trazem o mesmo trecho de sirene. Os campos de origem estão borrados.",
        "Nenhum atendente via o balcão. Ambos repetiram o alerta ouvido no alto-falante.",
        "Um único aviso pelo rádio antecedeu as duas chamadas. Os atendentes só chegaram ao salão depois.",
        "Na réplica, o alarme é audível em ambos os ramais. A divisória deixa o balcão fora de vista.",
        "Os dois relataram o que viram de pontos distintos."
      ],
      [
        "Quais campos a equipe recuperou?",
        "O terminal da porta integra leitor de cartão, câmera e biometria. Duas colunas sobreviveram à falha. Localize os dados disponíveis.",
        "Código do cartão e número da porta.",
        "Código do cartão e imagem do portador.",
        "Na fita danificada, o campo de chip está legível. À direita dele restam dois caracteres sem legenda.",
        "“Recuperei o código do cartão. Quando passei a folha para o outro setor, ainda faltava decifrar o segundo campo.”",
        "Cada uso gera uma linha com hora, porta e chip. As imagens ficam em outro sistema.",
        "A troca de portas altera uma coluna. A troca de cartão altera a outra. A troca de pessoas, por si só, não muda nenhuma das duas.",
        "Número da porta e digital do portador."
      ],
      [
        "Qual fechamento permite comparar ontem e hoje?",
        "A agência procura o saldo anterior do lote 41. Há três fichas da véspera, numeradas 16, 17 e 18. Qual anexar?",
        "Anexar a ficha 17.",
        "Anexar a ficha 16.",
        "A ficha 16 termina em J. A etiqueta do volume atual perdeu o canto onde ficava a letra.",
        "A funcionária fechou o lote 41 logo depois de arquivar a ficha 16. Usou a numeração em sequência.",
        "O livro ordena as séries J, K e L nas fichas 16, 17 e 18. O índice por remessa foi arrancado.",
        "Ao sobrepor o canhoto do lote 41 às três vias, a série e a perfuração coincidem com a ficha 17.",
        "Anexar a ficha 18."
      ],
      [
        "Quantas entregas houve no ensaio?",
        "Dois comprovantes de R$ 20 mil aparecem na mesa de treino. O auditor precisa conciliar os papéis com a entrada física.",
        "Uma entrega com duas vias da operação.",
        "Duas entregas com uma via por operação.",
        "Os dois papéis têm o número 305. O campo de segunda via está gasto em ambos.",
        "O caixa recebeu um pacote e imprimiu outro recibo a pedido do entregador.",
        "O estoque físico subiu R$ 20 mil na primeira impressão e ficou estável na segunda. A mesma operação 305 aparece nas duas.",
        "Na réplica, reimprimir preserva o número 305. A simulação não recupera quantos pacotes passaram pela bandeja.",
        "Uma entrega seguida de estorno integral."
      ],
      [
        "O que ocorreu com a câmera?",
        "O trecho sem imagem coincide com o acesso ao malote. Quais causas a equipe conseguiu reproduzir na bancada com o mesmo resultado?",
        "Queda de alimentação e desligamento pelo painel.",
        "Obstrução da lente e desligamento pelo painel.",
        "Na amostra com a lente coberta, a ficha de quadros permanece completa, embora as imagens estejam escuras.",
        "A técnica repetiu a falha ao cortar a corrente e ao usar o comando de desligar.",
        "Os horários avançam sem saltos no controle de obstrução. Na ocorrência falta um trecho inteiro.",
        "Tanto desligar pelo painel quanto cortar a alimentação interrompe a gravação. Cobrir a lente mantém o contador ativo.",
        "Obstrução da lente e queda de alimentação."
      ],
      [
        "Que providência a agência pediu às 8h06?",
        "Dois selos constam no arquivo. O ofício de encaminhamento e a via de coleta ficaram separados. Recupere a solicitação da chamada.",
        "Conferir por denominação o volume com {novo}.",
        "Conferir por denominação o volume com {antigo}.",
        "A guia pede subtotais por tipo de cédula. A dobra arrancou a ponta com a identificação do selo.",
        "“Ouvi ‘quantas notas de cada valor’. O número do lacre se perdeu no chiado.”",
        "O registro de {novo} remete ao pedido de contagem por denominação. O de {antigo} remete ao termo de remoção.",
        "Na cópia de teste, a etiqueta de {novo} recupera o pedido com colunas de cédulas. A de {antigo} recupera o termo de remoção.",
        "Repetir a pesagem do volume com {antigo}."
      ]
    ],
    "captura": [
      [
        "21h40 · Que correção vai para o aviso?",
        "A minuta acusa perda no trajeto. O anexo da regional acaba de chegar.",
        "Retirar a ocorrência de perda integral no destino.",
        "Trocar a ocorrência por falta parcial no destino.",
        "A abertura do malote 41 mostra a mesma soma da guia, R$ 480 mil.",
        "“Li R$ 480 mil na guia antes de entregar o malote. Não acompanhei a contagem.”",
        "A abertura filmada começou antes de o boletim ser anexado. Na cópia da ordem dos eventos não há valores.",
        "Recontar os maços identificados recompõe o valor declarado sem sobra.",
        "Manter a ocorrência de perda integral no destino."
      ],
      [
        "Qual lacre une as duas etapas?",
        "Uma folha identifica {antigo}. A outra traz {novo}.",
        "Vincular a abertura de destino ao selo {novo}.",
        "Vincular a abertura de destino ao selo {antigo}.",
        "Na pasta de abertura estão as peças {antigo} e {novo}. Uma delas veio num envelope de descarte sem legenda.",
        "“Conferi o selo {novo} antes de cortá-lo na regional.”",
        "A agência rompeu {antigo} antes da coleta. A regional deu baixa em {novo} na abertura.",
        "Os dois fragmentos cabem na réplica do fecho. O encaixe sozinho não indica a ordem.",
        "Vincular a abertura de destino aos dois selos sobrepostos."
      ],
      [
        "Em que momento a conferência ocorreu?",
        "A ficha traz hora de coleta, hora de conferência e hora de anexação.",
        "Registrar a conferência às 8h40.",
        "Registrar a conferência às 8h06.",
        "A ficha de transporte tem carimbo das 8h06. A linha da conferência está borrada.",
        "“Recebi o anexo às 21h40. A regional já tinha contado tudo quando me chamaram.”",
        "A linha da conferência vem 34 minutos depois da coleta das 8h06, na quinta-feira da ocorrência.",
        "A gravação da conferência mostra o relógio passar das 8h39 às 8h40 na soma final.",
        "Registrar a conferência às 21h40."
      ],
      [
        "Que diferença ficou documentada?",
        "Dois inventários recuperados identificam o mesmo lote. A auditoria pede que se registrem o sentido e o valor da diferença.",
        "Registrar aumento líquido de {valor}.",
        "Registrar diminuição líquida de {valor}.",
        "No mesmo volume, o inventário anterior indica {antes} e o de destino, R$ 480.000.",
        "“Na véspera contei {antes}. A guia dizia R$ 480 mil. Passei o turno antes de saber da chegada.”",
        "Os registros de origem precedem o embarque. Ambos citam {antes} para o 41 e remetem a uma folha externa de destino.",
        "Separar do total recebido os maços registrados na véspera deixa {valor} adicionais.",
        "Registrar aumento líquido de {outro}."
      ],
      [
        "Quanto passou pela bandeja de saída?",
        "Três ensaios reproduziram o mesmo saldo líquido. No ensaio 2, o operador também retirou um maço. Qual foi a sequência?",
        "Entraram {mais} e saíram R$ 10 mil.",
        "Entraram {outro} e saíram R$ 6 mil.",
        "A fita do ensaio 2 mostra aumento de {valor}. A face das saídas está voltada para dentro.",
        "“Retirei R$ 10 mil após a entrada de {mais}. Os demais maços ficaram.”",
        "Nos três ensaios, a diferença entre entradas e saídas é de {valor}. O horário do maço retirado ficou ilegível.",
        "No segundo ensaio, somar a saída de R$ 10 mil ao aumento de {valor} reproduz o valor registrado na entrada.",
        "Entraram {maior} e saíram R$ 20 mil."
      ],
      [
        "Qual informação se perdeu?",
        "O extrato, o canhoto do saque e a ficha de entrega chegaram ao arquivo com uma parte ilegível. O que ainda exige conferência?",
        "Falta a ligação entre o saque e o maço recebido.",
        "Falta a identificação da conta de onde saiu o saque.",
        "O extrato identifica conta e horário. O maço sem cinta não traz referência ao saque.",
        "“Li a conta e o horário. Saí antes de ver que identificação ficou no dinheiro entregue.”",
        "A conta e o horário do saque estão registrados. Falta rastrear o lote até a entrega.",
        "Duas leituras do extrato recuperam conta e hora. A foto do pacote não faz parte desse arquivo.",
        "Falta a data e a hora do saque registrado."
      ],
      [
        "As duas vias confirmam a contagem?",
        "A defesa oferece a prancheta e o recado do motorista.",
        "Anotar uma pesagem e a transmissão dessa leitura.",
        "Anotar uma pesagem e uma contagem independente.",
        "Os dois papéis indicam 5,1 kg. A assinatura da origem do recado está parcialmente apagada.",
        "“Li pelo rádio o peso que ela anotou na prancheta. Não abri o volume.”",
        "O recado saiu entre a pesagem e a abertura. O intervalo permitiria uma segunda pesagem.",
        "Ao isolar o som do rádio, ouve-se o motorista citar os 5,1 kg da prancheta. Nenhuma segunda leitura aparece.",
        "Anotar duas pesagens com instrumentos independentes."
      ],
      [
        "Quanto tempo o invólucro ficou sem o novo lacre?",
        "O primeiro selo foi rompido às 7h58min36s. A auditoria pede a exposição até a nova selagem.",
        "Registrar uma exposição de {intervalo} s.",
        "Registrar uma exposição de {dur} s.",
        "Na foto da porta, o relógio marca 7h58min24s. O fecho ainda está intacto.",
        "“Ouvi o corte doze segundos depois de entrar. Apliquei a etiqueta do livro antes de voltar ao corredor.”",
        "A porta abriu 12 s antes da ruptura. A selagem ocorreu às {fim}.",
        "Reproduzir do início da falha ao retorno da imagem leva {dur} s. Há 24 s antes da ruptura e 12 s depois da selagem.",
        "Registrar uma exposição de {porta} s."
      ],
      [
        "Qual registro divergia da guia?",
        "O protocolo de origem declara R$ 480 mil. A minuta cita a divergência sem localizar a etapa.",
        "Ressalvar o inventário físico anterior à coleta.",
        "Ressalvar a contagem física feita na regional.",
        "O inventário da véspera mostra {antes}. O termo de destino corresponde à guia.",
        "“O valor recebido na regional chegou aos R$ 480 mil. A remessa foi montada por outro turno.”",
        "A discrepância aparece no turno anterior à quinta-feira. O saldo de destino corresponde à guia.",
        "Ao comparar a guia com a fita de destino, a diferença é zero. O arquivo do posto de origem usa outra chave.",
        "Ressalvar as contagens de origem e destino."
      ],
      [
        "Qual informação aparece na folha recuperada?",
        "A auditoria encontrou uma folha do posto e uma imagem parcial. A folha perdeu o cabeçalho. Qual vínculo é possível certificar?",
        "A designação prevista para o posto.",
        "A execução presencial da troca de lacre.",
        "Na fotografia só há uma porta fechada. A folha ao lado traz nome, função e horário, sem o cabeçalho.",
        "“Organizei a escala, depois saí. Na cópia aparece só a porta.”",
        "A escala foi assinada antes da ocorrência. A câmera não alcança a troca.",
        "A mesma imagem da porta se repete com dois funcionários alternando o serviço. O ensaio não identifica a folha.",
        "A presença contínua de quem assinou a folha."
      ],
      [
        "Quantos fechamentos documentar?",
        "O número 41 se repete na origem e no destino. O livro de selos foi recuperado.",
        "Uma remessa e dois fechamentos sucessivos.",
        "Uma remessa e um fechamento contínuo.",
        "Há dois códigos de selo nas fitas. A borda com a identificação da remessa se perdeu.",
        "“Vi duas travas, uma velha e outra nova. Atrás da divisória não conseguia ler o número do volume.”",
        "A referência 41 permanece enquanto {antigo} é substituído por {novo}.",
        "Sobrepor as guias mostra o mesmo identificador de remessa com lacres diferentes.",
        "Duas remessas com um fechamento cada."
      ],
      [
        "Quando a diferença já existia?",
        "Use apenas as duas conferências recuperadas pela auditoria. Qual é o primeiro registro disponível de divergência?",
        "Na conferência física da véspera.",
        "Na conferência de recebimento da regional.",
        "Na via sem data, a guia traz R$ 480 mil e a ficha física do 41, {antes}.",
        "“Comparei {antes} com a guia de R$ 480 mil na véspera do despacho, antes de passar o turno.”",
        "Um inventário diverge da guia e o outro fecha. Os dois arquivos foram restaurados na mesma noite e perderam a ordem.",
        "A conciliação reproduz a discrepância no arquivo do dia anterior.",
        "Na pesagem de saída da agência."
      ],
      [
        "Que trecho a câmera preservou?",
        "A redação da ata depende dos últimos quadros do gravador.",
        "Há imagens antes e depois da troca.",
        "Há imagens da ruptura e da nova selagem.",
        "Nos dois fotogramas consecutivos, o selo antigo intacto dá lugar à nova trava já aplicada. Os horários saltam.",
        "“Quando abri a cópia, o selo novo já estava preso. Recebi só a cauda do vídeo.”",
        "A câmera parou antes da ruptura e voltou após a nova selagem.",
        "Ao avançar o fragmento final aparecem vários quadros do malote fechado com {novo}. A cópia não inclui o início.",
        "Há imagens da ruptura e uma falha antes da nova selagem."
      ],
      [
        "Qual afirmação pode ser corrigida hoje?",
        "A mesa recuperou um termo e um relato. Cada documento registra uma etapa da operação. Qual trecho do aviso pode ser revisto?",
        "Retificar o valor comunicado como perdido no destino.",
        "Retificar a atribuição do comando da câmera.",
        "No cabeçalho aparecem número do lacre e colunas por denominação. O rodapé com os totais foi cortado.",
        "“Contei R$ 480 mil na regional. Não vi quem estava na câmera ou na troca do lacre na agência.”",
        "O formulário foi emitido no destino, depois da saída da agência. O índice não guarda a soma nem os nomes de quem atuou na origem.",
        "A recontagem das séries recebidas fecha em R$ 480 mil, qualquer que seja a causa da falha ou a pessoa que cortou o lacre.",
        "Retificar a identificação de quem rompeu o primeiro lacre."
      ],
      [
        "O que vai para a auditoria às 22h?",
        "Uma quantia e uma atribuição aparecem no aviso das 22h. Confira o que os anexos permitem comunicar.",
        "Certificar R$ 480 mil e deixar a autoria sob exame.",
        "Certificar R$ 480 mil e atribuir a intervenção ao titular da escala.",
        "O termo de destino traz {novo} e R$ 480 mil. Na margem consta “atribuição em anexo”.",
        "“Recebemos R$ 480 mil. A equipe da origem disse que enviaria depois os documentos sobre a troca.”",
        "Na regional contaram R$ 480 mil. A imagem da abertura na agência ficou fora da gravação e o livro só registra a escala.",
        "A mesma contagem de R$ 480 mil é compatível com dois responsáveis distintos na origem.",
        "Certificar {antes} e atribuir a operação ao portador da guia."
      ]
    ],
    "imp": [
      [
        "Qual invólucro motivou o primeiro alarme?",
        "O alarme das 8h02 menciona um volume vazio. O livro da agência descreve dois sacos e um envelope de guias.",
        "O saco que ficou no piso da agência.",
        "O saco que seguiu no carro-forte.",
        "Na foto do alarme, uma mão aponta para o saco no chão do Arquivo Morto. O envelope conserva a aba colada.",
        "“Quando gritei, apontei para a lona vazia no chão do Arquivo Morto.”",
        "O veículo recebeu o 41 às 8h. O alarme veio dois minutos depois. O envelope ainda estava na agência.",
        "Do corredor, a parede esconde a Eclusa. Um observador junto à porta vê o piso do Arquivo e o armário das guias.",
        "O envelope que guardava as guias."
      ],
      [
        "Que marca seguiu para a Eclusa?",
        "Na cópia do livro, as colunas de entrada e saída se sobrepõem. Duas marcas aparecem na mesma linha.",
        "ML-8847 na saída, ML-8842 no corte na agência.",
        "ML-8842 na saída, ML-8847 no corte na agência.",
        "A ponta recolhida no piso do Arquivo traz ML-8842. A etiqueta de saída está dobrada.",
        "“Reconheci o final 42 na peça cortada. Da minha mesa não dava para ler a tela da Eclusa.”",
        "O corte no Arquivo deixou a ponta de ML-8842. A Eclusa registrou ML-8847 na saída do veículo da área de carga.",
        "Ao alinhar a folha de carbono pelos furos, o final 47 cai na coluna da Eclusa. O final 42 coincide com o selo cortado na agência.",
        "ML-8847 na saída, ML-8847 no corte na agência."
      ],
      [
        "O que já se podia registrar às 8h50?",
        "O formulário separa massa, quantidade de maços e valor das notas. Há registros de duas etapas na mesma folha.",
        "Massa de 7 kg, contagem de maços pendente.",
        "Massa de 7 kg, contagem de maços concluída.",
        "O tíquete da balança embarcada, emitido às 8h, marca 7,0 kg. Ele tem um só campo de medida.",
        "“Ouvi o motorista dizer sete quilos pelo rádio. Não escutei a conversa sobre a abertura.”",
        "A leitura de 7 kg antecede a ordem das 8h50 para abrir na base sob filmagem. O malote saiu para a base lacrado.",
        "A reprodução dos 7 kg com o lacre intacto aceita diferentes quantidades de maços. Na foto das 8h50, a trava segue intacta.",
        "Sete maços contados, pesagem ainda pendente."
      ],
      [
        "Qual valor entrou no termo das 9h31?",
        "Os lotes originais e os maços adicionais ocupam folhas separadas. Cada maço reúne cem notas da mesma denominação. Recupere a soma efetivamente aceita.",
        "R$ 480 mil, incluídos treze maços adicionais.",
        "R$ 384 mil, sem os treze maços adicionais.",
        "A primeira bandeja contém as séries da véspera, de R$ 384 mil. A segunda tem oito maços de cem, dois de cinquenta e três de vinte. Todas as séries receberam o visto de aceitação.",
        "“Conferi treze maços a mais. Oito eram de cem, dois de cinquenta, três de vinte. Não contei o restante.”",
        "Cem notas por maço dão R$ 80 mil, R$ 10 mil e R$ 6 mil nas três séries adicionais. A folha inicial está em outra pasta.",
        "Ao passar as séries aceitas pelo verificador, a soma salta de R$ 384 mil para R$ 480 mil depois da décima terceira cinta nova.",
        "R$ 514 mil, com treze maços de notas de cem."
      ],
      [
        "Qual foi a variação entre os dois inventários?",
        "Duas folhas soltas registram R$ 480 mil e R$ 384 mil. É preciso distinguir a variação do saldo final.",
        "Aumento líquido de R$ 96 mil.",
        "Redução líquida de R$ 96 mil.",
        "Há uma folha com R$ 384 mil e outra com R$ 480 mil. Os carimbos de data estão cobertos pela dobra.",
        "“A segunda contagem conservou os lotes antigos e acrescentou treze maços. O total subiu de R$ 384 mil para R$ 480 mil.”",
        "A diferença absoluta entre os inventários é R$ 96 mil. As cópias foram arquivadas por valor.",
        "Ao remontar o bloco pelos canhotos, a folha de R$ 384 mil encaixa na primeira posição.",
        "Aumento líquido de R$ 480 mil."
      ],
      [
        "O que foi recolhido na caixa de 1998?",
        "A ficha cita R$ 10 mil junto ao desenho de uma cinta. A legenda ficou fora da cópia.",
        "Uma cinta solta com o valor impresso.",
        "Um maço cintado com o valor impresso.",
        "O envelope de coleta contém uma faixa de papel com as pontas separadas e sem cédulas.",
        "“Fotografei R$ 10 mil em letras grandes. O recorte que recebi não mostra as pontas do papel.”",
        "O valor foi copiado da faixa solta. A caixa ficou vazia depois de a tira rasgada ser recolhida.",
        "A mesma inscrição cabe num recorte de cinta, numa ficha ou numa foto de maço. A escala só cobre o valor.",
        "Uma ficha de depósito com o valor impresso."
      ],
      [
        "Qual percurso coube na janela do ensaio?",
        "As rotas 1 e 2 foram cronometradas no mesmo ritmo. A folha perdeu a coluna que indicava a margem de tempo.",
        "Só a rota 1, com 11 s de folga.",
        "Só a rota 2, com 6 s de folga.",
        "O cronômetro da rota 1 parou em 76 s. A folha da rota 2 guardava só a marca de largada.",
        "“Completei a primeira rota e ainda contei onze segundos até o sinal. Perdi de vista a segunda equipe.”",
        "O sinal final toca aos 87 s, onze depois da primeira chegada e seis antes da segunda.",
        "Com uma pausa extra de 12 s, a rota 1 termina 1 s depois do sinal. Sem pausas, a rota 2 demora 17 s a mais que a primeira.",
        "As duas rotas, com 11 s e 6 s de folga."
      ],
      [
        "Onde o motoboy fotografou a caixa?",
        "A etiqueta do pacote indica o Rack como destino. Compare a soleira lateral, o apoio da entrada principal e o do Rack.",
        "No apoio da porta lateral.",
        "No apoio da entrada principal.",
        "Sob a caixa há dois rebites junto à grade. O catálogo mostra esse par na soleira lateral. O apoio da frente tem um rebite e o do Rack é liso.",
        "“Apoiei a caixa perto da grade, do lado de fora. Não entrei para procurar o Rack.”",
        "A foto foi anexada antes da retirada da caixa. Nenhuma leitura de acesso do motoboy ao interior aparece nesse percurso.",
        "A foto de teste na soleira lateral reproduz os dois rebites. Na frente existe um, e no Rack, nenhum.",
        "No apoio de entregas do Rack."
      ],
      [
        "Por quanto tempo a cadeira ficou vazia no ensaio?",
        "A gravação de controle mostra uma saída e uma volta. O relógio conta segundos a partir do início da janela de 87 s.",
        "Por 65 s, do segundo 11 ao 76.",
        "Por 66 s, do segundo 10 ao 76.",
        "O primeiro quadro da cadeira vazia marca 11. No quadro 76, a pessoa volta a se sentar.",
        "“Vi a cadeira ocupada novamente onze segundos antes do fim. A posição do monitor escondia o começo.”",
        "A cadeira ficou ocupada nos primeiros e nos últimos 11 s da janela.",
        "Ao reproduzir o trecho final, o aviso de retorno coincide com o quadro 76. A cópia começa com a cadeira vazia.",
        "Por 64 s, do segundo 11 ao 75."
      ],
      [
        "Que parte do relato de manutenção ficou em dúvida?",
        "O rascunho menciona retirada da peça no balcão, instalação no Rack e teste depois da montagem. A auditoria encontrou a segunda via do pedido.",
        "A forma de recebimento da peça.",
        "O local de instalação da peça.",
        "O formulário tem a opção “motoboy” marcada. A via de confirmação saiu separada.",
        "O entregador reconheceu o pedido e descreveu a parada na porta lateral. Não acompanhou a instalação.",
        "A baixa por entrega externa antecede a montagem no Rack. O teste registrado veio em seguida.",
        "Sobrepor o pedido à matriz confirma a seleção de entrega externa. O mesmo papel aceita cancelamento posterior.",
        "A ordem entre montagem e teste."
      ],
      [
        "Quando a ordem foi ouvida no posto?",
        "No ensaio de sincronização, o áudio do rádio e a imagem da cadeira usam relógios diferentes. Uma campainha aparece nos dois registros.",
        "Antes da saída, com o posto ocupado.",
        "Durante a ausência, com o posto vazio.",
        "Na faixa de áudio, a transmissão termina dois segundos antes da campainha. A gravação não mostra a cadeira.",
        "“Ouvi primeiro a ordem e depois a campainha. Estava de costas para o posto.”",
        "A pessoa se levanta depois do toque e retorna no fim do trecho. A transmissão já havia terminado ao soar a campainha.",
        "Alinhar os dois toques coloca o fim da ordem antes do primeiro movimento da cadeira.",
        "Depois da volta, com o posto ocupado."
      ],
      [
        "A quantas pessoas a fita permite associar a peça?",
        "No ensaio de figurino, três pessoas receberam fitas. A peça recolhida conserva um trecho estreito sem inscrição.",
        "A duas pessoas que receberam fita estreita.",
        "A uma pessoa que recebeu fita estreita.",
        "Amostras dos kits 1 e 3 têm largura idêntica à do achado. O kit 2 tem fita larga.",
        "“Dei fitas estreitas a duas pessoas. A terceira só recebeu a larga.”",
        "O registro de corte atribui uma tira estreita ao kit 1 e outra ao 3. A distribuição aos atores ficou em folha separada.",
        "Sobrepostas à peça, as tiras de duas pessoas distintas coincidem nas duas bordas. A terceira é larga demais.",
        "Às três pessoas que receberam fita estreita."
      ],
      [
        "Quantas operações constam na liquidação?",
        "No exercício de auditoria há dois lançamentos de valor igual. O banco usa uma referência exclusiva por operação liquidada.",
        "Uma operação, com duas linhas no livro.",
        "Duas operações, com duas linhas no livro.",
        "As duas linhas do livro trazem a mesma referência do recibo. O extrato final tem uma baixa com esse número.",
        "“Repeti a digitação depois de a impressora travar. Passei o fechamento para a colega do outro turno.”",
        "As duas linhas foram gravadas antes do fechamento. O saldo caiu uma vez pelo valor de uma linha.",
        "No teste, uma reimpressão repete a linha sem nova transferência. Um segundo envio também geraria uma linha.",
        "Nenhuma operação, com duas linhas no livro."
      ],
      [
        "Qual era o alcance da assinatura?",
        "A cópia da autorização perdeu as linhas que separam passagem, abertura do malote e substituição do lacre.",
        "Permitir o uso da passagem.",
        "Permitir a abertura do malote.",
        "A solicitação menciona a passagem de serviço. Na cópia, a assinatura cobre a margem de duas linhas.",
        "“Pediram para passar entre dois setores. Entreguei a pasta ao responsável e saí antes da assinatura.”",
        "A rubrica valida a passagem no controle de acesso. No protocolo da autorização, os campos de abertura e de nova trava ficaram em branco.",
        "Sobrepor a folha ao formulário em branco coloca a rubrica na linha de trânsito entre setores.",
        "Permitir a substituição do lacre."
      ],
      [
        "Qual pendência restou após a recomposição?",
        "A auditoria acompanha três itens em folhas separadas. São eles saldo, autenticidade das cédulas e responsabilidade pela intervenção.",
        "Determinar quem respondeu pela intervenção.",
        "Determinar quanto faltou na entrega.",
        "O termo assinado confirma a soma da guia. A autenticação foi arquivada em folha separada.",
        "A equipe confirmou as notas e a soma. Os relatos ainda divergem sobre quem decidiu intervir.",
        "O saldo foi regularizado antes do fim da investigação de responsabilidade. A cópia das etapas não traz o resultado da autenticação.",
        "Com os mesmos R$ 480 mil em cédulas autenticadas, o ensaio aceita duas equipes diferentes na intervenção. Nenhuma pode ser escolhida só pela soma.",
        "Determinar quais cédulas eram autênticas."
      ]
    ]
  },
  "variantes": {
    "v01": {
      "maior": "R$ 80.000",
      "antigo": "ML-8842",
      "novo": "ML-8847",
      "fim": "7h59min00s",
      "dur": 60,
      "porta": 36,
      "mais": "R$ 70.000",
      "outro": "R$ 66.000",
      "intervalo": 24,
      "valor": "R$ 60.000",
      "antes": "R$ 420.000",
      "tardia": true,
      "momento": "A conferência das 8h40 acaba de chegar à agência nesta tarde."
    },
    "v02": {
      "maior": "R$ 86.000",
      "antigo": "ML-6610",
      "novo": "ML-6617",
      "fim": "7h59min04s",
      "dur": 64,
      "porta": 40,
      "mais": "R$ 76.000",
      "outro": "R$ 72.000",
      "intervalo": 28,
      "valor": "R$ 66.000",
      "antes": "R$ 414.000",
      "tardia": false,
      "momento": "A equipe já recebeu a conferência das 8h40 e o inventário da véspera."
    },
    "v03": {
      "maior": "R$ 140.000",
      "antigo": "ML-3304",
      "novo": "ML-3309",
      "fim": "7h59min08s",
      "dur": 68,
      "porta": 44,
      "mais": "R$ 130.000",
      "outro": "R$ 126.000",
      "intervalo": 32,
      "valor": "R$ 120.000",
      "antes": "R$ 360.000",
      "tardia": false,
      "momento": "A equipe já recebeu a conferência das 8h40 e o inventário da véspera."
    },
    "v04": {
      "maior": "R$ 70.000",
      "antigo": "ML-5521",
      "novo": "ML-5526",
      "fim": "7h59min12s",
      "dur": 72,
      "porta": 48,
      "mais": "R$ 60.000",
      "outro": "R$ 56.000",
      "intervalo": 36,
      "valor": "R$ 50.000",
      "antes": "R$ 430.000",
      "tardia": true,
      "momento": "A conferência das 8h40 acaba de chegar à agência nesta tarde."
    },
    "v05": {
      "maior": "R$ 92.000",
      "antigo": "ML-7203",
      "novo": "ML-7208",
      "fim": "7h59min16s",
      "dur": 76,
      "porta": 52,
      "mais": "R$ 82.000",
      "outro": "R$ 78.000",
      "intervalo": 40,
      "valor": "R$ 72.000",
      "antes": "R$ 408.000",
      "tardia": false,
      "momento": "A equipe já recebeu a conferência das 8h40 e o inventário da véspera."
    },
    "v06": {
      "maior": "R$ 56.000",
      "antigo": "ML-1906",
      "novo": "ML-1911",
      "fim": "7h59min20s",
      "dur": 80,
      "porta": 56,
      "mais": "R$ 46.000",
      "outro": "R$ 42.000",
      "intervalo": 44,
      "valor": "R$ 36.000",
      "antes": "R$ 444.000",
      "tardia": false,
      "momento": "A equipe já recebeu a conferência das 8h40 e o inventário da véspera."
    },
    "v07": {
      "maior": "R$ 120.000",
      "antigo": "ML-9012",
      "novo": "ML-9017",
      "fim": "7h59min24s",
      "dur": 84,
      "porta": 60,
      "mais": "R$ 110.000",
      "outro": "R$ 106.000",
      "intervalo": 48,
      "valor": "R$ 100.000",
      "antes": "R$ 380.000",
      "tardia": true,
      "momento": "A conferência das 8h40 acaba de chegar à agência nesta tarde."
    },
    "v08": {
      "maior": "R$ 50.000",
      "antigo": "ML-2417",
      "novo": "ML-2422",
      "fim": "7h59min28s",
      "dur": 88,
      "porta": 64,
      "mais": "R$ 40.000",
      "outro": "R$ 36.000",
      "intervalo": 52,
      "valor": "R$ 30.000",
      "antes": "R$ 450.000",
      "tardia": false,
      "momento": "A equipe já recebeu a conferência das 8h40 e o inventário da véspera."
    },
    "v09": {
      "maior": "R$ 80.000",
      "antigo": "ML-4130",
      "novo": "ML-4135",
      "fim": "7h59min32s",
      "dur": 92,
      "porta": 68,
      "mais": "R$ 70.000",
      "outro": "R$ 66.000",
      "intervalo": 56,
      "valor": "R$ 60.000",
      "antes": "R$ 420.000",
      "tardia": false,
      "momento": "A equipe já recebeu a conferência das 8h40 e o inventário da véspera."
    },
    "v10": {
      "maior": "R$ 62.000",
      "antigo": "ML-6823",
      "novo": "ML-6828",
      "fim": "7h59min36s",
      "dur": 96,
      "porta": 72,
      "mais": "R$ 52.000",
      "outro": "R$ 48.000",
      "intervalo": 60,
      "valor": "R$ 42.000",
      "antes": "R$ 438.000",
      "tardia": true,
      "momento": "A conferência das 8h40 acaba de chegar à agência nesta tarde."
    },
    "v11": {
      "maior": "R$ 140.000",
      "antigo": "ML-8155",
      "novo": "ML-8160",
      "fim": "7h59min40s",
      "dur": 100,
      "porta": 76,
      "mais": "R$ 130.000",
      "outro": "R$ 126.000",
      "intervalo": 64,
      "valor": "R$ 120.000",
      "antes": "R$ 360.000",
      "tardia": false,
      "momento": "A equipe já recebeu a conferência das 8h40 e o inventário da véspera."
    },
    "v12": {
      "maior": "R$ 64.000",
      "antigo": "ML-5048",
      "novo": "ML-5053",
      "fim": "7h59min44s",
      "dur": 104,
      "porta": 80,
      "mais": "R$ 54.000",
      "outro": "R$ 50.000",
      "intervalo": 68,
      "valor": "R$ 44.000",
      "antes": "R$ 436.000",
      "tardia": false,
      "momento": "A equipe já recebeu a conferência das 8h40 e o inventário da véspera."
    },
    "v13": {
      "maior": "R$ 98.000",
      "antigo": "ML-3791",
      "novo": "ML-3796",
      "fim": "7h59min48s",
      "dur": 108,
      "porta": 84,
      "mais": "R$ 88.000",
      "outro": "R$ 84.000",
      "intervalo": 72,
      "valor": "R$ 78.000",
      "antes": "R$ 402.000",
      "tardia": true,
      "momento": "A conferência das 8h40 acaba de chegar à agência nesta tarde."
    },
    "v14": {
      "maior": "R$ 122.000",
      "antigo": "ML-2286",
      "novo": "ML-2291",
      "fim": "7h59min52s",
      "dur": 112,
      "porta": 88,
      "mais": "R$ 112.000",
      "outro": "R$ 108.000",
      "intervalo": 76,
      "valor": "R$ 102.000",
      "antes": "R$ 378.000",
      "tardia": false,
      "momento": "A equipe já recebeu a conferência das 8h40 e o inventário da véspera."
    },
    "v15": {
      "maior": "R$ 60.000",
      "antigo": "ML-1352",
      "novo": "ML-1357",
      "fim": "7h59min55s",
      "dur": 115,
      "porta": 91,
      "mais": "R$ 50.000",
      "outro": "R$ 46.000",
      "intervalo": 79,
      "valor": "R$ 40.000",
      "antes": "R$ 440.000",
      "tardia": false,
      "momento": "A equipe já recebeu a conferência das 8h40 e o inventário da véspera."
    }
  },
  "diligencias": {
    "manha": {
      "1": [
        [
          "Ler o canhoto do veículo",
          "O veículo deixou a agência com o volume 41. O lacre está inteiro. A abertura para contagem fica a cargo da regional.",
          "Fotografar o saco vazio",
          "O saco e o lacre rompido sugerem perda total. A ampliação omite a costura que distingue o invólucro recolhido."
        ],
        [
          "Ouvir o motorista",
          "“Assinei a saída com o volume fechado. Ainda não tínhamos aberto nada quando a agência ligou.”",
          "Ouvir os dois caixas",
          "Dois relatos de roubo, ambos repetindo o mesmo grito no rádio. Nenhum dos caixas viu o volume sair."
        ],
        [
          "Ordenar as requisições",
          "A fila de serviço indica coleta concluída e contagem aguardando abertura. O pedido está vinculado ao lote 41.",
          "Reconciliar duas linhas",
          "As duas saídas têm o mesmo número de operação. Uma é a segunda via, sem medição do conteúdo."
        ],
        [
          "Testar a ficha de transporte",
          "Ao testar a guia do lote 41, o leitor recuperou a coleta assinada pelo motorista. O campo de cédulas segue bloqueado até a abertura no destino.",
          "Repetir a pesagem",
          "A massa física confere, mas o mesmo peso pode ser reproduzido com outro conteúdo. Falta uma medida independente."
        ]
      ],
      "9": [
        [
          "Conferir as cintas da regional",
          "As fichas individuais sob {novo} totalizam R$ 480.000 para o 41. Marcas R no anexo identificam maços adicionais de {valor}.",
          "Seguir a costura do saco vazio",
          "O tecido aberto e a ponta de lacre sugerem retirada integral. A bainha azul não pertence ao malote branco que chegou à regional."
        ],
        [
          "Ouvir a testemunha da bancada",
          "“Vi passar pela boca do 41 os maços R de {valor}, entre o corte e a trava nova. Recebi o 41 na regional, onde as séries somaram R$ 480 mil.”",
          "Ouvir os dois avisos de roubo",
          "Um caixa confirma o alarme do outro. A gravação de plantão mostra que ambos repetiram o grito de quem viu o saco no chão."
        ],
        [
          "Conciliar a conferência externa",
          "O inventário da regional às 8h40 registra R$ 480.000 no 41, sob {novo} intacto. A fita identifica o mesmo volume de {antigo} antes da troca.",
          "Reconciliar duas linhas iguais",
          "Duas linhas têm a mesma operação. Ajustar a escrituração não muda a contagem física de maços em nenhuma ponta."
        ],
        [
          "Calibrar o registrador de fluxo",
          "Com o sentido de passagem calibrado, a fita da abertura do 41 dá entradas menos saídas de {valor} a favor do lote. A recontagem final fecha em R$ 480 mil.",
          "Reproduzir os 5,1 kg",
          "Dois volumes lacrados equilibram a balança. Em um, parte das cédulas foi substituída por papel. O peso não discrimina o saldo."
        ]
      ],
      "2": [
        [
          "Inspecionar a presilha do carro",
          "Na presilha de transporte do volume 41 ficaram fios brancos presos à alça no embarque.",
          "Ampliar o nó do saco",
          "Um fio branco cruza a borda azul. A ponta solta vem do barbante da etiqueta, sem passar pelos furos da costura."
        ],
        [
          "Ouvir a encarregada da limpeza",
          "“Recolhi o saco no salão. Tive de soltar a linha azul que prendeu no rodapé.”",
          "Perguntar sobre o uniforme",
          "O motorista lembra uma linha azul na altura da alça. Era o punho da manga de quem carregava."
        ],
        [
          "Ordenar as inspeções de tecido",
          "A inspeção de embarque registra linha branca no 41. O achado azul do salão entrou depois, com outra etiqueta de custódia.",
          "Seguir a etiqueta 41",
          "O mesmo número aparece no saco e no veículo. O livro numera a remessa, não cada embalagem."
        ],
        [
          "Comparar amostras em luz neutra",
          "A amostra recolhida no piso absorve luz vermelha. A da alça transportada reflete as três cores como o padrão branco.",
          "Fotografar com o giroflex ligado",
          "Ambas parecem azuis na foto. Uma folha branca ao lado também ficou azul."
        ]
      ],
      "3": [
        [
          "Virar a ficha técnica",
          "A etiqueta de tolerância do lote 41 traz extremos de 5,0 e 5,2 kg.",
          "Ver a caixa de calibração",
          "A inscrição 5,1 kg sinaliza o maior peso do conjunto de teste. O estojo serve para várias remessas."
        ],
        [
          "Ouvir a supervisora do turno",
          "“Na saída, aceitei de 5,0 a 5,2 kg para essa declaração, com a tara incluída.”",
          "Ouvir quem descarregou",
          "O ajudante lembra o aviso “no limite”. O áudio completo fala do limite de tempo para embarcar."
        ],
        [
          "Conciliar a ficha de embarque",
          "O recibo assinado pelo veículo indica 5,1 kg, exatamente entre os dois extremos impressos.",
          "Consultar a tabela do ano passado",
          "O máximo antigo era 5,1 kg. A tabela nova entrou em vigor antes desta coleta."
        ],
        [
          "Testar os pesos de referência",
          "O sinal passa de baixo para aceito em 5,0 kg e de aceito para alto acima de 5,2 kg. A carga guardada no teste marcou 5,1.",
          "Subtrair a tara",
          "A leitura líquida cai abaixo da faixa. A faixa impressa já inclui a embalagem."
        ]
      ],
      "4": [
        [
          "Ler a chapa de transporte",
          "O molde assinado na saída reproduz {novo}. No recibo de inutilização do mesmo volume, o relevo é {antigo}.",
          "Reunir as duas metades",
          "Elas se encaixam e a marca parece inteira. A lingueta de retenção foi seccionada."
        ],
        [
          "Ouvir o fiscal de descarte",
          "“Pus {antigo} no envelope de cortes. O veículo já tinha a via de saída com {novo}.”",
          "Perguntar ao recepcionista",
          "Ele recebeu duas peças na regional. Uma veio no envelope de resíduos, entregue junto com o livro."
        ],
        [
          "Ordenar os números de série",
          "O romaneio fechou com {novo} em uso depois da baixa definitiva de {antigo}.",
          "Usar a ordem numérica",
          "O lacre de número maior parece o mais recente. A caixa de reservas permite retirar as peças fora de ordem."
        ],
        [
          "Montar a matriz de encaixe",
          "A impressão colhida no embarque casa com {novo}. Na bandeja de remoção, só o negativo de {antigo} coincide.",
          "Prender dois selos na alça",
          "O segundo pende do cordão. O fecho principal continua com um único ponto de retenção."
        ]
      ],
      "5": [
        [
          "Examinar o fim da bobina",
          "A fita da contadora fecha às 8h40, carimbo aplicado sob o último subtotal.",
          "Ler a capa do malote",
          "O carimbo das 8h06 está na capa que protege o boletim. É o despacho do veículo."
        ],
        [
          "Ouvir a telefonista",
          "“Passei a ligação no início do meu turno, às 8h06 em ponto. Anotei a hora no caderno de plantão.”",
          "Ouvir o chefe do turno",
          "Ele se recorda de “trinta e quatro”. Na gravação, a conferente respondia quanto tempo havia passado."
        ],
        [
          "Vincular o selo do arquivo",
          "O cofre eletrônico recebe o total no instante da assinatura. O relógio sincronizado registra 8h40.",
          "Ordenar mensagens por chegada",
          "O boletim chegou à agência depois de concluído. A fila de transmissão inclui espera."
        ],
        [
          "Sincronizar com o sinal da hora",
          "A ligação ocorreu seis minutos depois do sinal das oito. O som da impressora final aparece 34 minutos após a ligação.",
          "Zerar no primeiro quadro",
          "O arquivo começa seis minutos depois da hora cheia. O contador de edição mede 34 minutos a partir desse ponto."
        ]
      ],
      "6": [
        [
          "Examinar a fita da calculadora",
          "O papel contínuo guarda o número de cédulas da declaração multiplicado pela massa de referência e somado à tara.",
          "Procurar marcas do visor",
          "O selo da balança aparece no cabeçalho. A gráfica já o imprime em todas as folhas em branco."
        ],
        [
          "Ouvir a analista de remessas",
          "“Calculei o intervalo com o valor declarado e a denominação. Eu ainda não tinha visto as notas.”",
          "Perguntar ao motorista sobre a tabela",
          "Ele recebeu a folha ao pesar o malote. Não viu quando a faixa foi gerada."
        ],
        [
          "Rastrear o cálculo do sistema",
          "O registro de cálculo lê os campos valor e espécie da declaração. A balança só fornece a leitura de saída depois.",
          "Comparar com a última coleta",
          "As faixas coincidem em duas remessas. Ambas tinham a mesma declaração, apesar de leituras brutas diferentes."
        ],
        [
          "Variar o valor informado",
          "Sem tocar na carga de teste, dobrar a quantia declarada altera a faixa de referência. Mudar o peso sozinho não a altera.",
          "Usar uma carga de referência",
          "O padrão fica no meio da faixa. Foi escolhido para isso depois de a tabela sair."
        ]
      ],
      "7": [
        [
          "Inspecionar a costura sob a placa",
          "A haste com {novo} atravessa a alça branca do 41. A etiqueta das cédulas está solta na pasta de destino.",
          "Abrir o bolso transparente",
          "A folha das séries fica junto ao selo na foto. É um anexo colocado pelo destino após a abertura."
        ],
        [
          "Ouvir quem preparou a coleta",
          "“Entreguei ao agente a alça de costura branca. Vi quando ele fechou {novo} nela.”",
          "Perguntar ao caixa sobre os maços",
          "Ele guardou a lista no mesmo arquivo. A lista chegou depois do registro do lacre."
        ],
        [
          "Cruzar o inventário de embalagens",
          "O código lido com {novo} corresponde à alça de costura branca. A relação de séries tem outro identificador.",
          "Ordenar os lançamentos pelo dia",
          "As séries e o lacre têm a mesma data. O horário revela que as séries só entraram depois da remessa."
        ],
        [
          "Consultar as etiquetas de controle",
          "A leitura da alça branca recupera {novo}. Com a azul ou com códigos de maços, o terminal não encontra o vínculo.",
          "Imprimir a ficha consolidada",
          "O relatório reúne séries e selo na mesma página. A impressão junta tabelas pelo número da remessa."
        ]
      ],
      "8": [
        [
          "Ler o lacrador portátil",
          "O recibo gravado em relevo no aplicador indica {novo} preso às {fim}.",
          "Conferir a dobradiça",
          "A mola disparou às 7h58min24s. O contador pertence à porta da sala, distante da trava do malote."
        ],
        [
          "Ouvir quem fechou o volume",
          "“O corte foi às 7h58min36s. Quando confirmei a trava do selo novo, o relógio marcava {fim}.”",
          "Ouvir o vigia da câmera",
          "Ele viu o malote fechado ao voltar a imagem. O retorno ocorreu depois do encaixe."
        ],
        [
          "Separar o tempo de acesso",
          "Dos {porta} s entre a porta e a aplicação de {novo}, os primeiros 12 s ainda tinham a trava anterior. Restam {intervalo} s.",
          "Medir o trecho sem imagem",
          "A falha de {dur} s inclui segundos antes do corte e depois da aplicação."
        ],
        [
          "Sincronizar os dois sensores",
          "Com o sinal de teste comum, a primeira perda de tensão cai às 7h58min36s e o novo travamento às {fim}.",
          "Usar apenas o barulho da trava",
          "A mola da porta e o lacrador produzem estalos parecidos. O som isolado não distingue os dois mecanismos."
        ]
      ],
      "10": [
        [
          "Revelar as fichas de repasse",
          "Sob a rasura, ambas citam o aviso R7 do rádio. Os dois campos de testemunho direto ficaram em branco.",
          "Contar assinaturas",
          "Duas pessoas assinaram as fichas. As assinaturas identificam quem telefonou, não quem viu o saco."
        ],
        [
          "Ouvir a operadora da central",
          "“As duas começaram dizendo que repetiam o aviso R7. Pedi uma descrição do balcão. Nenhuma o via.”",
          "Ouvir o terceiro ramal",
          "Uma terceira voz confirma o alarme. É a própria telefonista lendo de volta a nota para o atendente."
        ],
        [
          "Rastrear o número do alerta",
          "As duas chamadas saíram depois do único aviso de rádio e antes de os atendentes entrarem no salão. Ambas referem R7.",
          "Contar os horários de entrada",
          "O arquivo abriu duas ocorrências com segundos de diferença. Cada ligação abriu uma linha, mesmo quando citava o mesmo aviso."
        ],
        [
          "Isolar o sinal de fundo",
          "A filtragem revela nos dois recados o mesmo aviso R7, inclusive o corte na última sílaba. Os dois o anunciam como sua fonte.",
          "Separar os timbres",
          "As vozes são diferentes. Na reprodução, duas pessoas lendo o mesmo aviso também produzem esse resultado."
        ]
      ],
      "11": [
        [
          "Consultar a legenda do leitor",
          "Na placa de serviço, o campo ao lado do chip traz o desenho da porta e a referência P2.",
          "Examinar o reflexo da câmera",
          "Há um rosto no vidro do leitor. A mancha acompanha o perito que fotografa a fita."
        ],
        [
          "Ouvir a operadora do arquivo",
          "“Abri a exportação. A primeira coluna era o chip e a segunda a porta P2. O arquivo de imagens não abriu.”",
          "Localizar o dono do cartão",
          "O titular confirma que a foto do cadastro é dele. A imagem já estava lá antes da passagem."
        ],
        [
          "Relacionar os bancos de dados",
          "O arquivo recuperado guarda o chip e o número da porta. Vídeo e digital ficam em sistemas que não responderam.",
          "Seguir o número do pedido de digital",
          "O pedido foi enviado. A linha seguinte registra falha antes da coleta da impressão."
        ],
        [
          "Alternar cartão e porta",
          "Com o mesmo chip, só a segunda coluna muda ao trocar P2 por P3. Na mesma porta, trocar o cartão altera só a primeira.",
          "Simular dois rostos distintos",
          "A luz da câmera acende nas duas passagens. O indicador de gravação continua apagado."
        ]
      ],
      "12": [
        [
          "Examinar a fita de fechamento",
          "O lacre da véspera conserva a impressão 41 junto ao número de ficha 17.",
          "Comparar os valores manuscritos",
          "As fichas 16 e 17 têm o mesmo valor declarado. Os números de remessa estavam em outra coluna."
        ],
        [
          "Ouvir quem guardou as vias",
          "“Guardei o 41 na divisória 17. A seguinte, a 18, ficou reservada para o próximo carro.”",
          "Perguntar sobre o lote anterior",
          "A atendente recorda o número 16. Era a última via que fechou antes de passar a pasta ao turno do lote 41."
        ],
        [
          "Seguir o código da remessa",
          "O controle do veículo registra série K no lote 41. O recibo da encadernação relaciona K à ficha 17.",
          "Ordenar por impressão",
          "Uma cópia da ficha 16 saiu depois da 17. A reimpressão não mudou a ordem dos fechamentos."
        ],
        [
          "Conferir os furos da matriz",
          "O gabarito de custódia do 41 encaixa nos três furos da 17. Na 16 e na 18, o terceiro furo fica deslocado.",
          "Alinhar pelo primeiro furo",
          "As três vias encaixam na primeira haste. Ela apenas centraliza o papel."
        ]
      ],
      "13": [
        [
          "Examinar o selo da bandeja",
          "O rolo lacrado guarda uma única entrada física de R$ 20 mil em 305. A segunda impressão tem o carimbo de cópia.",
          "Contar os carimbos de autenticação",
          "Cada via tem tinta original. A impressora carimba cada saída de papel, inclusive a segunda via."
        ],
        [
          "Ouvir quem fez a entrega",
          "“Passei um pacote. Pedi outra via para prestar contas, sem entregar ou receber mais nada.”",
          "Ouvir quem operou a impressora",
          "O operador ouviu o motor duas vezes. De costas para o caixa, só acompanhou as impressões."
        ],
        [
          "Conciliar os movimentos",
          "O livro físico sobe R$ 20 mil uma vez em 305. As duas impressões correspondem à mesma entrada, sem baixa posterior.",
          "Somar os dois recibos",
          "A soma chega a R$ 40 mil. Um recibo é a reprodução do outro, sem novo crédito."
        ],
        [
          "Reproduzir a sequência da bandeja",
          "O contador registrou uma entrada e nenhuma saída ou estorno em 305. A segunda impressão traz a mesma série e a marca de reemissão.",
          "Pedir um estorno de teste",
          "O montante volta ao ponto inicial. O exercício original fechou R$ 20 mil acima do saldo de abertura."
        ]
      ],
      "14": [
        [
          "Ler os cartões da bancada",
          "Nos cartões de corte elétrico e comando do painel faltam quadros. As bordas do trecho têm a mesma marca da ocorrência.",
          "Inspecionar o pano encontrado",
          "O pano cobre a lente e a tela escurece. A tira de quadros continua avançando por baixo."
        ],
        [
          "Ouvir a técnica da sala vizinha",
          "“Repeti o salto ao cortar a corrente e ao parar pelo painel. Cobrir a lente deixou uma sequência preta.”",
          "Perguntar sobre a luz vermelha",
          "Uma funcionária viu a luz apagar. Ela também apaga por comando do painel, mesmo com corrente."
        ],
        [
          "Cruzar os intervalos dos ensaios",
          "Só o corte de corrente e o comando do painel interrompem os horários dos quadros na planilha de controle.",
          "Ler a duração da falha",
          "O intervalo coincide com o ciclo do disjuntor. Um comando manual pelo mesmo tempo produz o mesmo salto."
        ],
        [
          "Repetir com câmera reserva",
          "A segunda câmera perde quadros com o painel e sem corrente. Sob uma tampa opaca mantém a sequência gravada.",
          "Filmar no escuro",
          "O monitor fica preto como no relato. Ao avançar quadro por quadro, os horários permanecem contínuos."
        ]
      ],
      "15": [
        [
          "Ler o verso do ofício",
          "Na contracapa, o recibo de requisição das 8h06 traz {novo} e as colunas de denominação.",
          "Examinar o envelope de cortes",
          "O selo {antigo} está anexado ao mesmo processo. O envelope o identifica como peça inutilizada."
        ],
        [
          "Ouvir quem atendeu na regional",
          "“Repeti ao telefone o código {novo} e pedi que confirmassem se queriam a soma por denominação. Confirmaram.”",
          "Perguntar a quem viu a balança",
          "O auxiliar lembra um pedido de peso. Foi a etapa de embarque anterior à ligação."
        ],
        [
          "Conciliar o protocolo telefônico",
          "O pedido das 8h06 usa a referência de {novo}. A ordem de serviço exige quantidades por valor de face.",
          "Ordenar os dois lacres por chegada",
          "O termo de remoção foi anexado por último. A hora da digitalização não muda qual selo viajou."
        ],
        [
          "Testar o encaminhamento do pedido",
          "A restauração do protocolo abre a planilha de cédulas ao ler {novo}. Com {antigo}, abre apenas a baixa.",
          "Repetir a pesagem de origem",
          "O sistema aceita outro peso para teste. A pendência das 8h06 continua aberta até preenchimento das denominações."
        ]
      ]
    },
    "captura": {
      "1": [
        [
          "Ler a fita de fechamento",
          "No verso do comprovante da regional, a autenticação externa confirma R$ 480.000 no lote 41.",
          "Conferir a guia da agência",
          "A guia repete a quantia declarada na origem. Não houve nova contagem nessa via."
        ],
        [
          "Ouvir a auditora do destino",
          "“Acompanhei o fechamento na regional. A soma das cédulas coincidiu com a guia de R$ 480 mil.”",
          "Consultar o rádio do carro",
          "A voz fala em perda total. O motorista repetia o aviso da origem, antes de abrir o malote."
        ],
        [
          "Cruzar o extrato de recebimento",
          "O crédito depois da conferência foi de R$ 480.000. A identificação do lote confere com a remessa.",
          "Ler a primeira ocorrência",
          "A ocorrência cita o saco vazio antes da contagem. O aviso das 21h40 reaproveita a mesma frase."
        ],
        [
          "Testar o contador de reserva",
          "Com a amostra calibrada e as séries recebidas, o segundo contador fecha em R$ 480.000.",
          "Repetir a balança da agência",
          "O peso é compatível com a declaração, mas trocar o conteúdo por papel de mesma massa mantém essa leitura."
        ]
      ],
      "2": [
        [
          "Desdobrar o invólucro de coleta",
          "O saco transparente de resíduos na regional conserva {novo} junto à etiqueta “corte no destino”.",
          "Examinar a ferrugem do fecho",
          "Uma mancha de cor antiga sugere {antigo}. O mesmo pigmento ficou nas duas peças guardadas juntas."
        ],
        [
          "Ouvir o motorista da regional",
          "“Li {novo} na chegada, antes de entregar o 41 para a abertura. Levei o outro selo num envelope.”",
          "Ouvir quem separou os resíduos",
          "O auxiliar encontrou duas peças na pasta final. Entrou depois que os envelopes já estavam abertos."
        ],
        [
          "Ordenar os registros de viagem",
          "A saída e a entrada na regional citam {novo}. A baixa de {antigo} é anterior ao embarque.",
          "Seguir a baixa mais recente",
          "O descarte de {antigo} foi lançado por último. O campo de ocorrência data o corte na agência."
        ],
        [
          "Sobrepor as fotos da viagem",
          "A numeração {novo} e o risco transversal coincidem nas fotos de partida e de chegada.",
          "Prender as duas peças",
          "Os cordões se cruzam como na foto do arquivo. Só uma trava alcança o único orifício do malote."
        ]
      ],
      "3": [
        [
          "Abrir o envelope da filmagem",
          "O relógio de referência sobre a bancada mostra 8h40 no quadro da conferência.",
          "Ler o carimbo de entrada",
          "A data é a da ocorrência. O horário de 21h40 registra a entrada do documento na reunião."
        ],
        [
          "Ouvir quem somou as cédulas",
          "“Chamaram meu turno às 8h30. Dez minutos depois fechei o total e assinei.”",
          "Perguntar ao segurança da coleta",
          "Ele reconheceu a ficha das 8h06. Nessa hora só viu o volume lacrado."
        ],
        [
          "Conferir o diário do turno",
          "A primeira contagem do dia figura entre as marcas de 8h39 e 8h41, na linha exata de 8h40.",
          "Consultar a hora de impressão",
          "A impressão foi feita à noite. O sistema conserva a criação e a emissão em campos distintos."
        ],
        [
          "Sincronizar a gravação sonora",
          "O sinal das oito precede em quarenta minutos o término da contagem no arquivo sonoro.",
          "Usar o relógio da cópia",
          "O leitor marca 34 minutos de reprodução. A gravação começou às 8h06."
        ]
      ],
      "4": [
        [
          "Ver as duas caixas de cintas",
          "O mesmo identificador 41 liga {antes} nas cintas de origem a R$ 480 mil na bandeja da regional.",
          "Comparar a altura das pilhas",
          "As duas pilhas parecem iguais. A fotografia mostra separadores de alturas diferentes sob as notas."
        ],
        [
          "Ouvir a coordenadora de destino",
          "“Na abertura somamos R$ 480 mil. Conferi três vezes o número 41 para separar a remessa vizinha.”",
          "Consultar o despachante",
          "Ele fala em R$ 480 mil nas duas pontas. Estava lendo as duas vias da declaração."
        ],
        [
          "Fechar os saldos por lote",
          "O diário independente do destino registra R$ 480 mil no mesmo 41. A diferença sobre o saldo físico da véspera é de {valor} a mais.",
          "Somar estornos de todas as rotas",
          "O valor parece compensar a diferença. O estorno veio de outra remessa da mesma agência."
        ],
        [
          "Recontar por denominação",
          "O contador reserva totaliza R$ 480 mil, contra {antes} nas séries da véspera. A variação líquida é positiva.",
          "Retirar um maço do modelo",
          "O saldo cai, mas o modelo presume uma saída que precisa ser demonstrada na fita de passagem."
        ]
      ],
      "5": [
        [
          "Virar a bandeja de descarte",
          "A cinta presa sob o número 2 indica uma retirada de R$ 10 mil. A bandeja de entrada marca {mais}.",
          "Examinar o maço mais próximo",
          "O pacote de R$ 6 mil está sobre a mesa 2. O cupom preso embaixo indica o ensaio vizinho."
        ],
        [
          "Ouvir a fiscal do ensaio",
          "“Carimbei {mais} na entrada. Depois recolhi uma única cinta de R$ 10 mil da saída.”",
          "Perguntar sobre o saldo",
          "O operador lembra {valor}. Ele lia o visor de saldo, que já descontava o maço retirado."
        ],
        [
          "Ler os pulsos de saída",
          "O ensaio 2 teve uma única saída de R$ 10 mil. Some a saída à diferença líquida para recuperar a entrada.",
          "Ordenar os ensaios pelo aumento",
          "Os três fecham com o mesmo aumento. A ordem das fitas seguiu o horário de impressão."
        ],
        [
          "Repetir com sensor de direção",
          "A fita do segundo ensaio reproduz entrada de {mais} e retirada de R$ 10 mil, nessa ordem.",
          "Repetir só o saldo",
          "Uma carga única de {valor} repete o saldo. O sensor de retirada fica sem disparar."
        ]
      ],
      "6": [
        [
          "Ver a etiqueta de recebimento",
          "A hora e a conta estão no extrato. No envelope de entrega há somente a quantia, sem lote ou número de operação.",
          "Comparar a tinta das vias",
          "O mesmo azul aparece nas duas folhas. O carimbo atendia a todas as operações do balcão."
        ],
        [
          "Ouvir quem abriu a entrega",
          "“Recebi o maço sem a cinta. Havia um extrato com conta e hora, mas nada identificava as notas.”",
          "Ouvir o cliente do caixa",
          "Ele confirma um saque de valor idêntico. Não viu o percurso das notas até a entrega."
        ],
        [
          "Seguir a cadeia da remessa",
          "A conta e a hora constam no saque. Entre a saída e o recebimento desaparece a referência do lote.",
          "Conciliar só por horário",
          "Há um segundo saque de mesmo valor no mesmo minuto. A coincidência não individualiza o pacote."
        ],
        [
          "Trocar os maços de posição",
          "Dois maços do mesmo valor cabem no registro. O sistema preserva a hora e a conta em ambas as montagens.",
          "Ler o extrato com luz lateral",
          "As letras reaparecem, mas o impresso restaurado só tem os campos bancários. Não há código de maço."
        ]
      ],
      "7": [
        [
          "Restaurar a margem do recado",
          "O número inscrito após “conforme” é o da prancheta. O motorista transcreveu a pesagem.",
          "Comparar letras e canetas",
          "A grafia é diferente nos papéis. Uma segunda pessoa pode copiar a mesma leitura."
        ],
        [
          "Ouvir quem operou a balança",
          "“Só fiz uma leitura. Mostrei a prancheta ao motorista e ouvi quando ele a transmitiu.”",
          "Perguntar ao ouvinte da central",
          "O ouvinte confirmou os 5,1 kg. A confirmação era a leitura de volta do recado."
        ],
        [
          "Traçar a origem da transmissão",
          "O arquivo liga o recado à ficha de pesagem. O livro de trânsito registra uma única passagem pela balança.",
          "Contar confirmações do rádio",
          "Dois protocolos registram envio e recebimento do mesmo áudio."
        ],
        [
          "Reproduzir o ditado original",
          "Ao isolar o início da fala, ouve-se “estou lendo a prancheta”. O número seguinte coincide com a ficha dos 5,1 kg.",
          "Calibrar outra balança",
          "A segunda balança reproduz 5,1 kg hoje. O exercício não cria uma medição naquela manhã."
        ]
      ],
      "8": [
        [
          "Conferir o baixo-relevo de saída",
          "O aplicador imprimiu {fim} no recibo de {novo}. O registro corresponde ao clique de travamento.",
          "Ver a etiqueta da porta",
          "O horário de entrada está legível. O selo antigo continuava intacto por mais 12 s."
        ],
        [
          "Ouvir a fiscal do lacrador",
          "“Vi bater {fim} no instante em que a nova trava prendeu. Fiz o teste de tração logo depois.”",
          "Ouvir o vigia do monitor",
          "O vigia tomou a volta da imagem como fim da abertura. Quando a câmera voltou, o malote já estava fechado."
        ],
        [
          "Subtrair os trechos cobertos",
          "A aplicação de {novo} encerra o intervalo às {fim}. Desde a ruptura passam {intervalo} s.",
          "Iniciar na entrada da sala",
          "A conta dá {porta} s. Inclui os primeiros 12 s de porta aberta com selo intacto."
        ],
        [
          "Sincronizar os contatos",
          "Na gravação dos sensores, a trava perde contato às 7h58min36s e volta a fechar em {fim}. A diferença é de {intervalo} s.",
          "Usar a tela escura como marcador",
          "O vídeo perde {dur} s. A falha começou 24 s antes da ruptura e terminou 12 s depois da selagem."
        ]
      ],
      "9": [
        [
          "Examinar o verso da ficha 41",
          "O inventário da véspera traz {antes} físicos. O termo da regional, R$ 480 mil. A guia declara R$ 480 mil.",
          "Conferir o total da capa",
          "A capa repete a declaração nos dois campos de transporte. As contagens estão no verso."
        ],
        [
          "Ouvir a tesoureira do turno anterior",
          "“Somei {antes} e avisei que a guia declarava R$ 480 mil. O veículo ainda nem tinha chegado.”",
          "Ouvir a portaria",
          "A portaria relatou falta na chegada. O áudio faz referência à chegada do aviso do banco, antes da contagem."
        ],
        [
          "Dar baixa nas duas conferências",
          "A planilha mostra diferença de {valor} antes da coleta e nenhuma no recebimento. O mesmo código liga a remessa.",
          "Juntar todas as entradas do dia",
          "O total diário inclui uma segunda remessa. A divergência volta a aparecer quando os códigos são separados."
        ],
        [
          "Reconciliar a cópia da véspera",
          "O código do 41 recupera {antes} em notas contra R$ 480 mil de declaração. A abertura de destino bate com a guia.",
          "Repetir o transporte sem abertura",
          "A réplica viaja intacta nas duas direções. O teste não informa o conteúdo anterior ao embarque."
        ]
      ],
      "10": [
        [
          "Conferir o rodapé do formulário",
          "O código remete à matriz da escala prevista. A ficha de comparecimento usa outra numeração.",
          "Comparar assinaturas",
          "O nome coincide com o crachá. A assinatura certifica ciência da escala antes do turno."
        ],
        [
          "Ouvir a supervisora escalada",
          "“Recebi minha escala na véspera. Só depois do turno entregamos o ponto em outra folha.”",
          "Ouvir a recepção",
          "O atendente viu o funcionário entrar no banco. Do balcão não se observa o posto junto ao malote."
        ],
        [
          "Situar o documento no fluxo",
          "A folha, emitida como previsão antes da jornada, não recebeu marcações de entrada ou troca de responsável.",
          "Contar as horas impressas",
          "A soma cobre o expediente inteiro. São horas previstas mesmo quando há substituição."
        ],
        [
          "Recuperar a matriz de impressão",
          "O número da folha abre o formulário de designação. Uma substituição de teste altera o ponto sem modificar a escala original.",
          "Simular uma passagem rápida",
          "A travessia cabe no tempo. A simulação não identifica a pessoa que passou."
        ]
      ],
      "11": [
        [
          "Ler a gravação na alça",
          "O número permanente 41 aparece nos dois negativos da alça. Num está {antigo}, no outro {novo}.",
          "Contar guias assinadas",
          "As duas folhas têm rubricas. Uma via ficou no posto e outra acompanhou a única remessa."
        ],
        [
          "Ouvir o agente de conferência",
          "“Mantive o 41 na mesma bancada. Dei baixa em {antigo} e confirmei {novo} no mesmo volume.”",
          "Perguntar a quem ouviu os cliques",
          "A operadora ouviu dois cliques. Na bancada, a abertura e a trava nova produzem sons sucessivos."
        ],
        [
          "Consultar a cadeia de custódia",
          "O identificador de transporte não muda entre o fechamento da véspera e a nova aplicação. Muda apenas o selo.",
          "Ordenar pelas datas",
          "A véspera e a quinta têm lançamentos separados. O transporte do 41 só aconteceu na quinta."
        ],
        [
          "Sobrepor os contornos de desgaste",
          "A mesma marca no couro e o número 41 coincidem. Os encaixes guardam códigos distintos antes e depois do corte.",
          "Comparar a cor das travas",
          "As duas têm a cor da mesma fabricante. A ampliação revela séries diferentes."
        ]
      ],
      "12": [
        [
          "Examinar a folha de passagem",
          "No verso, o lacre {antigo} aparece ao lado da diferença de {valor} e do carimbo do turno da véspera.",
          "Seguir a hora do escaneamento",
          "O papel foi digitalizado às 21h31. A máquina registra quando a auditoria o recebeu."
        ],
        [
          "Ouvir a funcionária que tomou o turno",
          "“Conferi {antes} no 41 antes da meia-noite. Recusei a previsão de R$ 480 mil como saldo físico.”",
          "Ouvir o primeiro alerta",
          "O alarme foi dado na manhã da coleta. A falta já podia estar nos registros antes de alguém gritar."
        ],
        [
          "Conciliar o livro por operação",
          "Ao retirar os estornos e separar o lote vizinho, a conferência da véspera fecha em {antes} para o 41, abaixo da guia.",
          "Procurar o primeiro valor repetido",
          "Uma repetição mais antiga tem outro código de remessa. Não data a diferença do 41."
        ],
        [
          "Restaurar a passagem de turno",
          "A cópia assinada antes da meia-noite reproduz {antes} para o 41 contra R$ 480 mil de guia. A via de destino fecha integralmente.",
          "Retroceder a partir do peso",
          "Duas composições com a mesma massa cabem na faixa do embarque. A balança não data a diferença."
        ]
      ],
      "13": [
        [
          "Ler a sequência dos fotogramas",
          "O último quadro antes da falha traz {antigo} inteiro. No seguinte, o volume já ostenta {novo}.",
          "Ampliar a sombra no canto",
          "A silhueta parece uma mão sobre a trava. O número do quadro é anterior ao corte."
        ],
        [
          "Ouvir quem recuperou o início",
          "“Salvei o trecho com o selo antigo intacto. A imagem seguinte só volta quando a trava nova já está presa.”",
          "Ouvir a equipe de som",
          "Há dois estalos gravados. O gravador de áudio continuou ligado enquanto a imagem falhava."
        ],
        [
          "Relacionar os relógios",
          "Os quadros param 24 s antes do corte e voltam 12 s após o fechamento. Existem trechos preservados dos dois lados.",
          "Somar os minutos disponíveis",
          "A duração total supera o tempo da abertura. Parte dela cobre o corredor antes da troca."
        ],
        [
          "Reconstituir a lista de quadros",
          "A verificação de sequência recupera imagens dos dois lados. Entre {antigo} inteiro e {novo} aplicado, faltam {dur} s.",
          "Interpolar o trecho perdido",
          "O movimento parece contínuo na reprodução. Os quadros criados pelo programa não fazem parte da gravação."
        ]
      ],
      "14": [
        [
          "Abrir a folha de somas",
          "As parcelas do 41 totalizam R$ 480 mil no destino. A ficha não contém nomes de quem abriu na agência ou operou a câmera.",
          "Examinar a rubrica de autorização",
          "A assinatura é de quem liberou a folha de somas. Atribuir a ela o comando da câmera extrapola a função."
        ],
        [
          "Ouvir o auditor do recebimento",
          "“Verifiquei os R$ 480 mil da abertura. Sobre o corte na agência, só recebemos versões conflitantes.”",
          "Ouvir quem instalou a câmera",
          "O instalador explica como desligá-la. Não acompanhou o funcionamento naquela manhã."
        ],
        [
          "Cruzar o termo com a guia",
          "O valor contado e o declarado fecham em R$ 480 mil. A lista de eventos da agência não identifica os operadores.",
          "Examinar o último login",
          "A sessão ficou aberta no posto. O usuário cadastrado não identifica quem usou o painel depois."
        ],
        [
          "Recontar com dois operadores",
          "Ambos fecham o termo em R$ 480 mil. A troca de operador preserva o total e não resolve quem atuou na origem.",
          "Simular a queda pelo disjuntor",
          "A falha de imagem se repete. O comando do painel também gera a interrupção."
        ]
      ],
      "15": [
        [
          "Abrir a pasta da origem",
          "O anexo tem a escala, sem identificação da mão no lacre. A única soma autenticada no destino é de R$ 480 mil.",
          "Examinar o crachá grampeado",
          "A foto identifica a pessoa escalada. O crachá foi anexado como referência de cadastro."
        ],
        [
          "Ouvir quem redigiu o anexo",
          "“Conferi os R$ 480 mil. Recebi uma escala e dois relatos incompatíveis sobre a abertura. Deixei o nome em branco.”",
          "Pedir um nome ao mensageiro",
          "Ele identifica quem lhe passou a guia. Chegou depois da troca de selos."
        ],
        [
          "Separar fatos por etapa",
          "O destino certifica os R$ 480 mil. Na origem, a gravação falha no intervalo e a escala não contém confirmação de presença.",
          "Vincular posse da guia e corte",
          "A entrega da guia ocorreu depois da intervenção. Mais de um trajeto permite a mesma sequência."
        ],
        [
          "Executar dois cenários de custódia",
          "Com duas pessoas diferentes no corte, os registros de acesso e a soma periciada de R$ 480 mil são idênticos. Não há identificação individual.",
          "Usar apenas o titular da escala",
          "A simulação funciona com o titular. Uma troca de posto também reproduz todos os registros."
        ]
      ]
    },
    "imp": {
      "1": [
        [
          "Comparar a sola com a lona",
          "Uma pegada de recuo na soleira encosta na lona vazia do Arquivo. O envelope de guias continua fechado no armário.",
          "Seguir a dobra do envelope",
          "A aba parece levantada de longe. A luz lateral mostra o lacre inteiro e uma sombra no papel."
        ],
        [
          "Ouvir quem estava no corredor",
          "“Quando veio o grito, vi o braço indicando o saco no chão do Arquivo. O 41 já estava no veículo.”",
          "Ouvir o eco da Eclusa",
          "A voz chegou ao lado do carro. O rádio aberto no corredor também levou o alerta até lá."
        ],
        [
          "Vincular o alerta à ocorrência",
          "O registro das 8h02 identifica o saco vazio no piso do Arquivo Morto. O recebimento do outro volume na Eclusa já estava assinado.",
          "Seguir o recibo do veículo",
          "O número 41 reaparece ao lado do alarme. O recibo indica a remessa investigada, não o objeto que provocou o grito."
        ],
        [
          "Recompor a linha do gesto",
          "Na planta, a direção apontada cruza a soleira e termina no saco vazio do Arquivo. O armário fica acima e à direita.",
          "Testar a propagação do grito",
          "A voz alcança a Eclusa de dois pontos do corredor. O som não identifica para onde o braço apontava."
        ]
      ],
      "2": [
        [
          "Inspecionar a chapa da Eclusa",
          "A impressão da alça na passagem inclui a trava ML-8847. A ponta ML-8842 ficou no Arquivo.",
          "Usar só a guia de papel",
          "A primeira via associa ML-8842 à remessa. Foi emitida antes da troca física."
        ],
        [
          "Ouvir a equipe do veículo",
          "“Antes de assinar a guia li ML-8847 no malote. O ML-8842 era o código da guia antiga.”",
          "Ouvir o mensageiro do corredor",
          "Ele se lembra de dois selos. Viu as etiquetas em lugares distintos e nunca viu dois fechos na alça."
        ],
        [
          "Ordenar o livro de passagem",
          "A ponta de ML-8842 foi recolhida no Arquivo. O recibo de passagem na Eclusa indica ML-8847 preso ao 41 às 8h.",
          "Usar a data do cadastro",
          "Alterar o campo no sistema e encaixar uma peça são atos diferentes. A hora do cadastro não situa o corte."
        ],
        [
          "Alinhar a foto de conferência",
          "A matrícula ML-8847 coincide com a marca na saída. A borda partida do ML-8842 coincide com o resíduo do Arquivo.",
          "Inverter o carbono",
          "Com a via ao avesso, as colunas trocam de posição. O número da remessa também fica espelhado."
        ]
      ],
      "3": [
        [
          "Examinar a tira de quarentena",
          "O lacre está intacto na foto das 8h50. O termo reserva a abertura à equipe da base.",
          "Contar marcas na lona",
          "Há sete marcas de dobra. Elas permanecem no invólucro vazio e não indicam quantos maços há dentro."
        ],
        [
          "Ouvir o motorista",
          "“Às 8h50, vi o malote de sete quilos ainda lacrado e em quarentena. Contamos os maços mais tarde, na abertura filmada na base.”",
          "Perguntar a quem leu a guia",
          "A composição bate com o peso previsto. O leitor tinha a guia nas mãos, sem acesso ao interior."
        ],
        [
          "Separar medição e pedido",
          "A pesagem de 7 kg foi registrada às 8h. A quarentena das 8h50 determina contagem futura, com abertura filmada.",
          "Ordenar pelas mensagens do rádio",
          "A leitura da balança foi repetida mais tarde. Repetir o resultado não acrescentou uma contagem."
        ],
        [
          "Trocar o conteúdo de controle",
          "Duas cargas lacradas com números diferentes de maços pesam 7 kg. A fita do exercício para às 8h50, antes de qualquer abertura.",
          "Montar a composição da guia",
          "As notas esperadas reproduzem os sete quilos. Outra carga com enchimento também chega ao mesmo peso."
        ]
      ],
      "4": [
        [
          "Inspecionar o fechamento filmado",
          "A régua de contagem mostra R$ 384 mil em lotes originais e mais treze maços validados que acrescentam R$ 96 mil.",
          "Contar as cintas da gaveta",
          "Uma cinta avulsa parece apontar outro maço. Ela veio da caixa de 1998 e não da bandeja de contagem."
        ],
        [
          "Ouvir a responsável pela soma",
          "“Os lotes originais deram R$ 384 mil. Juntei os treze maços novos, todos autênticos, e fechei em R$ 480 mil.”",
          "Perguntar pelo primeiro subtotal",
          "A equipe lembra R$ 384 mil. O microfone foi fechado antes de anunciarem os treze maços adicionais."
        ],
        [
          "Conciliar com o saldo físico",
          "As séries de origem somam R$ 384 mil e reaparecem integralmente. O contador agrupa os adicionais em oito maços de notas de cem, dois de cinquenta e três de vinte.",
          "Somar a guia e o acréscimo",
          "A guia de R$ 480 mil já previa o valor final. Usá-la como saldo físico inicial conta duas vezes a diferença."
        ],
        [
          "Reprocessar as séries aceitas",
          "O verificador reproduz R$ 384 mil dos lotes antigos e R$ 96 mil das séries extras. As rejeições ficam em zero.",
          "Usar só notas de cem",
          "Tratar os treze maços como iguais deixa o valor alto demais. Cinco deles usam outras denominações."
        ]
      ],
      "5": [
        [
          "Virar o lacre da pasta",
          "A folha de R$ 384 mil identifica o ML-8842 da véspera. Os R$ 480 mil estão no termo final de ML-8847.",
          "Usar a posição na pilha",
          "A folha maior está por cima. A pasta recebeu cada novo documento na frente dos anteriores."
        ],
        [
          "Ouvir o primeiro turno",
          "“Fechei a véspera em R$ 384 mil. Na leitura posterior a base confirmou R$ 480 mil.”",
          "Ouvir o relato da falta",
          "A primeira notícia foi de dinheiro a menos. O alerta veio antes da abertura de destino."
        ],
        [
          "Ordenar as séries pela leitura",
          "A relação final preserva as séries de R$ 384 mil e adiciona R$ 96 mil, sem contar novamente o saldo de origem.",
          "Ler a escrituração sem confronto",
          "O valor declarado não mudou. As conferências físicas, em momentos diferentes, registraram quantias distintas."
        ],
        [
          "Reproduzir o balanço de entrada",
          "O leitor começa em R$ 384 mil e encerra em R$ 480 mil. Inverter a ordem contraria os horários da leitura.",
          "Zerar o contador tarde demais",
          "O visor final acusa R$ 480 mil porque contou tudo. O acréscimo é a diferença para o saldo inicial."
        ]
      ],
      "6": [
        [
          "Abrir a via de custódia",
          "A fotografia de coleta mostra as extremidades rasgadas de uma única cinta plana no fundo úmido da caixa, sem notas.",
          "Medir a marca circular",
          "A marca tem o diâmetro de uma cinta enrolada. A umidade alastrou além do papel e não preserva o volume anterior."
        ],
        [
          "Ouvir quem lacrou o achado",
          "“Levantei uma tira rasgada, sem cédulas. Guardei-a esticada para não perder a impressão do valor.”",
          "Perguntar ao caixa sobre as cintas",
          "Ele confirma que a cinta costuma reunir cem notas de cem. Não acompanhou o uso daquela tira."
        ],
        [
          "Ler a ordem de inventário",
          "A primeira entrada na coleta é uma tira de papel. O segundo registro encerra a caixa sem dinheiro ou fichas.",
          "Somar a inscrição ao dinheiro recuperado",
          "O inventário classifica o achado como papel. O valor impresso não entrou no caixa."
        ],
        [
          "Sobrepor a foto inteira",
          "A faixa solta coincide com as bordas rasgadas. Uma ficha ultrapassa o contorno e o maço cobre o fundo visível.",
          "Enrolar a fita em notas de teste",
          "A tira cabe num maço. A montagem só demonstra um uso possível antes do achado."
        ]
      ],
      "7": [
        [
          "Examinar o relógio de chegada",
          "Os bilhetes do sinal final marcam 87 s e a segunda chegada, 93 s. A primeira chegou aos 76 s.",
          "Contar os passos da rota 2",
          "O percurso tem menos passos. Inclui uma porta travada que consome tempo sem gerar passos."
        ],
        [
          "Ouvir a fiscal da segunda curva",
          "“O sinal veio aos 87 s. Na rota 2 ainda faltavam seis segundos. A primeira equipe esperava desde o segundo 76.”",
          "Ouvir o chamado de retorno",
          "As duas equipes responderam pelo rádio. A segunda respondeu ainda a caminho."
        ],
        [
          "Calcular as margens",
          "O intervalo comum dura 87 s. Subtraindo os tempos de 76 e 93 s, as margens ficam em mais 11 e menos 6.",
          "Usar a diferença sem sinal",
          "O módulo seis aparece tanto em atraso como em folga. A posição da chegada em relação ao apito resolve o sentido."
        ],
        [
          "Repetir sem pausa",
          "Contra o mesmo sinal de 87 s, a primeira rota demora 76 s. A segunda leva 93 s no ritmo estabelecido.",
          "Permitir uma corrida curta",
          "A segunda rota passa a caber, mas a corrida altera o ritmo combinado para a comparação."
        ]
      ],
      "8": [
        [
          "Examinar o apoio da soleira",
          "A chapa lateral tem dois rebites junto à grade. O apoio da frente tem um, e o do Rack é liso.",
          "Ler o endereço no pacote",
          "O adesivo diz Rack Técnico. É a indicação de destino, impressa antes de o motoboy escolher onde esperar."
        ],
        [
          "Ouvir o despachante da rota",
          "“Acompanhei a entrega pela chamada de vídeo. Vi a porta lateral da rua de trás e os dois rebites sob a caixa.”",
          "Ouvir a central de entregas",
          "A central confirma “entrega no Rack”. O atendente consultou o destino cadastrado no pedido."
        ],
        [
          "Relacionar os pontos da rua",
          "O aplicativo vincula a foto à chegada na rua de trás pelas coordenadas e pela hora. A planta situa ali o apoio da porta lateral. A entrada principal fica na fachada oposta.",
          "Usar a hora da retirada como local",
          "O aplicativo marca a retirada, mas o horário sozinho não diz em qual apoio estava a caixa."
        ],
        [
          "Reproduzir a perspectiva da foto",
          "Os dois rebites e a grade se alinham somente na soleira lateral. A posição de teste deixa o interior fora do quadro.",
          "Ajustar o zoom na porta da frente",
          "O tamanho da caixa coincide. Ao abrir o campo, só se vê um rebite nesse apoio."
        ]
      ],
      "9": [
        [
          "Inspecionar a tira do sensor",
          "O assento perde pressão no segundo 11. O contato volta no 76, após 65 s livres.",
          "Numerar os quadros de 11 a 76",
          "O quadro 76 já mostra o retorno. Incluí-lo entre os vazios acrescenta um segundo."
        ],
        [
          "Ouvir a fiscal da saída",
          "“Perdi o contato no segundo 11. O som de retorno veio sessenta e cinco segundos depois.”",
          "Ouvir o ruído das rodas",
          "A cadeira começa a recuar no segundo 10. O peso só sai do assento no segundo seguinte."
        ],
        [
          "Conciliar os trechos ocupados",
          "Na janela de 87 s, o assento fica ocupado de 0 até 11 e de 76 até o fim. O intervalo central dura 65 s.",
          "Contar só o primeiro trecho",
          "Tirar os 11 s iniciais deixa 76 s. Nesse total ainda estão os onze segundos após a volta."
        ],
        [
          "Recontar quadro a quadro",
          "A sequência de uma imagem por segundo mostra ausência nos quadros 11 a 75. No 76 há alguém sentado.",
          "Cortar na última imagem vazia",
          "O recorte para no começo do segundo 75 e perde a duração desse último quadro."
        ]
      ],
      "10": [
        [
          "Conferir o recibo do aplicativo",
          "O código do pedido reaparece no comprovante com foto da caixa junto à porta lateral, entregue por motoboy.",
          "Ler a etiqueta do balcão",
          "A loja emitiu o adesivo no balcão. Usa o mesmo adesivo para mercadoria retirada e para entrega."
        ],
        [
          "Ouvir quem transportou a peça",
          "“Peguei a caixa na loja e levei até a porta lateral da agência. Não vi ninguém instalá-la.”",
          "Perguntar ao técnico sobre o Rack",
          "Ele identifica o ponto de instalação. Isso não resolve se buscou a caixa no balcão."
        ],
        [
          "Cruzar a baixa da loja",
          "O pedido saiu pelo serviço de entregas e a foto do recebimento antecede o uso da peça. O balcão não registrou retirada pessoal.",
          "Comparar o horário do teste",
          "A ordem entre montagem e teste faz sentido. O recibo contestado trata de uma etapa anterior."
        ],
        [
          "Ler a rota pelo código da caixa",
          "O número visível na foto recupera o trajeto do entregador da loja até a porta lateral. Uma retirada no balcão gera outro tipo de baixa.",
          "Simular a instalação no Rack",
          "A peça se encaixa onde o técnico indicou. O ensaio não distingue os meios de entrega."
        ]
      ],
      "11": [
        [
          "Examinar a sequência da cabine",
          "Na imagem, a luz da campainha acende com a pessoa ainda sentada. O primeiro movimento ocorre depois.",
          "Ler os relógios sem alinhamento",
          "O rádio parece posterior à saída. A campainha aparece com horas diferentes nos dois aparelhos."
        ],
        [
          "Ouvir quem via o assento",
          "“O rádio calou, a campainha tocou e só então a cadeira recuou. Foi a primeira saída no ensaio.”",
          "Ouvir a repetição no corredor",
          "A ordem chega de novo com a cadeira vazia. É a reprodução do áudio por outro rádio."
        ],
        [
          "Ordenar os marcadores comuns",
          "No registro sincronizado a ordem termina dois segundos antes do toque. A saída acontece depois dele, sem ausência anterior.",
          "Usar a hora de envio do arquivo",
          "A transferência do áudio ocorreu depois da volta. A hora de envio não marca a gravação."
        ],
        [
          "Sincronizar pela luz de chamada",
          "Com o clarão alinhado ao toque, a voz termina antes da única saída. A pessoa continua no posto enquanto a ordem toca.",
          "Alinhar o ruído metálico",
          "Dois arrastos parecidos deslocam o áudio. Só uma campainha aparece nas duas gravações."
        ]
      ],
      "12": [
        [
          "Conferir os lacres das pulseiras",
          "Duas pulseiras individuais conservam as etiquetas dos kits 1 e 3. O terceiro pulso recebeu o kit largo.",
          "Comparar os tons das fitas",
          "As três têm a mesma cor. O kit 2 ultrapassa o contorno da fita recolhida."
        ],
        [
          "Ouvir quem distribuiu as tiras",
          "“Dei uma tira por pessoa. As duas estreitas foram para atores diferentes. A larga ficou com a terceira pessoa.”",
          "Ouvir quem recolheu a peça",
          "A pessoa viu uma fita estreita no figurino de um ator. A segunda tira já estava fora do seu campo de visão."
        ],
        [
          "Reconciliar as assinaturas",
          "Os kits 1 e 3 saíram em nomes diferentes. A assinatura do kit 2 corresponde à única tira larga.",
          "Contar as assinaturas da folha",
          "Três pessoas assinaram. A largura do kit 2 afasta uma delas."
        ],
        [
          "Testar com os figurinos marcados",
          "Em duas roupas de pessoas distintas, a fita estreita encaixa sem folga e coincide com o corte. Na terceira, a fita original é larga.",
          "Forçar a tira no suporte largo",
          "A fita estreita passa pela fenda maior. Sobra espaço e as bordas deixam de coincidir."
        ]
      ],
      "13": [
        [
          "Conferir o canhoto bancário",
          "Uma única baixa no extrato traz a referência compartilhada pelas duas linhas do livro.",
          "Comparar os números das páginas",
          "O registro se repete em duas páginas. A primeira foi encerrada pela falha de impressão."
        ],
        [
          "Ouvir a responsável pela liquidação",
          "“Recebi uma confirmação com a referência das duas linhas. Só houve um débito no fechamento.”",
          "Ouvir o atendente do terminal",
          "Ele confirma duas digitações. Não viu a resposta do banco depois da falha."
        ],
        [
          "Recompor o saldo final",
          "Dois lançamentos de valor igual, uma referência e uma única redução no saldo. Não há estorno ou segunda baixa.",
          "Somar as linhas antes da conciliação",
          "O subtotal duplica. Só um dos lançamentos tem efeito adicional sobre o saldo de liquidação."
        ],
        [
          "Consultar a referência no verificador",
          "O arquivo de liquidação devolve um débito concluído para a chave das duas linhas. Uma transferência distinta teria outra chave.",
          "Repetir o envio em ambiente de teste",
          "O terminal aceita dois comandos. Essa possibilidade não cria uma segunda baixa no extrato da ocorrência."
        ]
      ],
      "14": [
        [
          "Inspecionar a folha original",
          "Na via com as divisões intactas, o traço da rubrica cai no campo de trânsito. Os campos de abertura e troca estão vazios.",
          "Seguir a marca de pressão",
          "A ponta do traço atravessa a folha seguinte. A marca não coincide com a caixa que autorizaria a abertura."
        ],
        [
          "Ouvir quem assinou",
          "“Rubriquei apenas o trânsito. Abertura e lacre precisariam de assinaturas próprias. Deixei esses campos vazios.”",
          "Perguntar sobre o destino da pasta",
          "A funcionária levou a pasta ao setor dos malotes. A entrega ali não amplia o alcance da rubrica."
        ],
        [
          "Cruzar os protocolos de autorização",
          "O número da rubrica foi lançado no livro de circulação. Abertura e troca de selo exigem outros protocolos, sem assinatura nessa via.",
          "Conferir a ordem dos eventos",
          "A autorização precede a abertura. Um ato posterior também pode ocorrer sem autorização."
        ],
        [
          "Repor a grade da matriz",
          "Os furos de alinhamento situam a rubrica em circulação. As outras duas áreas permanecem vazias.",
          "Deslocar o formulário uma linha",
          "A assinatura parece liberar a troca. Os furos e a margem do número de controle deixam de coincidir."
        ]
      ],
      "15": [
        [
          "Ler o laudo da base",
          "A soma é de R$ 480 mil e todas as notas passaram. O campo de autoria da intervenção não pertence ao laudo de recebimento.",
          "Procurar o último nome assinado",
          "A assinatura atesta a conferência das notas. A pessoa assinou depois da intervenção."
        ],
        [
          "Ouvir a equipe da base",
          "“As cédulas eram autênticas e a soma batia. Sobre quem ordenou a intervenção, as versões ainda se contradiziam.”",
          "Ouvir a defesa da recomposição",
          "O saldo foi recomposto. Restabelecer o valor não esclarece quem decidiu agir."
        ],
        [
          "Relacionar os processos encerrados",
          "Montante e autenticidade foram certificados às 9h31. O expediente de responsabilidade continuou em análise.",
          "Usar a ordem de encerramento",
          "A última assinatura bancária encerra a conferência, sem decidir a autoria no outro processo."
        ],
        [
          "Permutar os agentes na réplica",
          "Duas sequências com pessoas distintas resultam nas mesmas séries válidas e R$ 480 mil conferidos. A soma e a autenticação não separam os agentes.",
          "Recontar o dinheiro uma terceira vez",
          "A soma permanece igual. A nova contagem examina as cédulas, não a participação de cada pessoa."
        ]
      ]
    }
  },
  "pares": {
    "manha": {
      "1": [
        "01",
        "02",
        "03",
        "12",
        "23"
      ],
      "2": [
        "01",
        "03",
        "12",
        "13",
        "23"
      ],
      "3": [
        "02",
        "03",
        "12",
        "13",
        "23"
      ],
      "4": [
        "02",
        "03",
        "12",
        "13",
        "23"
      ],
      "5": [
        "01",
        "02",
        "03",
        "12",
        "23"
      ],
      "6": [
        "01",
        "03",
        "12",
        "13",
        "23"
      ],
      "7": [
        "01",
        "02",
        "03",
        "12",
        "23"
      ],
      "8": [
        "02",
        "03",
        "12",
        "13",
        "23"
      ],
      "9": [
        "01",
        "03",
        "12",
        "13",
        "23"
      ],
      "10": [
        "01",
        "02",
        "12",
        "13",
        "23"
      ],
      "11": [
        "02",
        "03",
        "12",
        "13",
        "23"
      ],
      "12": [
        "01",
        "03",
        "12",
        "13",
        "23"
      ],
      "13": [
        "01",
        "02",
        "12",
        "13",
        "23"
      ],
      "14": [
        "01",
        "03",
        "12",
        "13",
        "23"
      ],
      "15": [
        "02",
        "03",
        "12",
        "13",
        "23"
      ]
    },
    "captura": {
      "1": [
        "01",
        "02",
        "03",
        "13",
        "23"
      ],
      "2": [
        "01",
        "02",
        "12",
        "13",
        "23"
      ],
      "3": [
        "02",
        "03",
        "12",
        "13",
        "23"
      ],
      "4": [
        "01",
        "02",
        "03",
        "13",
        "23"
      ],
      "5": [
        "01",
        "03",
        "12",
        "13",
        "23"
      ],
      "6": [
        "01",
        "02",
        "03",
        "12",
        "23"
      ],
      "7": [
        "01",
        "03",
        "12",
        "13",
        "23"
      ],
      "8": [
        "02",
        "03",
        "12",
        "13",
        "23"
      ],
      "9": [
        "01",
        "02",
        "03",
        "12",
        "23"
      ],
      "10": [
        "01",
        "02",
        "12",
        "13",
        "23"
      ],
      "11": [
        "02",
        "03",
        "12",
        "13",
        "23"
      ],
      "12": [
        "01",
        "03",
        "12",
        "13",
        "23"
      ],
      "13": [
        "01",
        "02",
        "03",
        "12",
        "23"
      ],
      "14": [
        "01",
        "03",
        "12",
        "13",
        "23"
      ],
      "15": [
        "02",
        "03",
        "12",
        "13",
        "23"
      ]
    },
    "imp": {
      "1": [
        "01",
        "02",
        "03",
        "12",
        "13"
      ],
      "2": [
        "02",
        "03",
        "12",
        "13",
        "23"
      ],
      "3": [
        "02",
        "03",
        "12",
        "13",
        "23"
      ],
      "4": [
        "01",
        "02",
        "03",
        "13",
        "23"
      ],
      "5": [
        "01",
        "03",
        "12",
        "13",
        "23"
      ],
      "6": [
        "01",
        "02",
        "03",
        "12",
        "23"
      ],
      "7": [
        "02",
        "03",
        "12",
        "13",
        "23"
      ],
      "8": [
        "01",
        "02",
        "03",
        "13",
        "23"
      ],
      "9": [
        "01",
        "02",
        "03",
        "12",
        "23"
      ],
      "10": [
        "01",
        "02",
        "12",
        "13",
        "23"
      ],
      "11": [
        "02",
        "03",
        "12",
        "13",
        "23"
      ],
      "12": [
        "01",
        "03",
        "12",
        "13",
        "23"
      ],
      "13": [
        "01",
        "02",
        "03",
        "12",
        "23"
      ],
      "14": [
        "02",
        "03",
        "12",
        "13",
        "23"
      ],
      "15": [
        "01",
        "03",
        "12",
        "13",
        "23"
      ]
    }
  },
  "limites": {
    "manha": {
      "1": {
        "13": "O coletor e o ensaio explicam o transporte e o limite da balança. Falta saber se a regional já contou o dinheiro."
      },
      "2": {
        "02": "A bainha azul ficou no chão. A foto do carro não mostra a cor da costura junto à alça."
      },
      "3": {
        "01": "As leituras coincidem em 5,1 kg. Falta a posição dessa medida na faixa em vigor."
      },
      "4": {
        "01": "O corte indica que o selo retirado perdeu o uso. Ainda falta ler o selo que entrou."
      },
      "5": {
        "13": "O intervalo foi medido a partir de uma chamada. Falta a hora dessa chamada para datar o fim da contagem."
      },
      "6": {
        "02": "Preparar a folha antes do lote elimina uma pesagem daquela carga. Falta comprovar de qual informação a faixa foi calculada."
      },
      "7": {
        "13": "Os dois testes afastam um vínculo com as notas. Ainda falta identificar qual das embalagens recebeu o selo."
      },
      "8": {
        "01": "A ruptura está datada. Nenhum dos dois registros fixa a hora em que a boca voltou a ficar presa."
      },
      "9": {
        "02": "Há dois registros do saldo de origem. Falta um inventário de destino ou uma medição do fluxo líquido no mesmo lote."
      },
      "10": {
        "03": "As chamadas têm sons parecidos. Falta ligar os dois relatos à mesma transmissão e verificar se alguém viu o fato."
      },
      "11": {
        "01": "As duas fontes recuperam o código da credencial. A outra coluna ainda precisa ser identificada."
      },
      "12": {
        "02": "As séries J e L foram localizadas. Falta identificar qual delas, ou qual terceira série, pertence ao lote 41."
      },
      "13": {
        "03": "O papel pode ter sido reimpresso. A quantidade de entregas físicas depende do registro da bandeja ou de quem recebeu o dinheiro."
      },
      "14": {
        "02": "Os registros mostram o que aconteceu ao cobrir a lente. Falta testar as duas formas de interrupção da gravação."
      },
      "15": {
        "01": "A abertura deveria ser conferida por denominação. Falta ligar o pedido a um dos dois selos."
      }
    },
    "captura": {
      "1": {
        "12": "Um valor declarado e uma abertura filmada não revelam o total contado. Procure a contagem efetiva."
      },
      "2": {
        "03": "As duas marcas aparecem na pasta. Nenhuma das duas observações identifica qual chegou intacta ao destino."
      },
      "3": {
        "01": "Os documentos situam a coleta e a anexação. A hora da conferência fica entre elas."
      },
      "4": {
        "12": "Há duas referências à véspera e nenhuma soma de destino. Um valor declarado não substitui o segundo inventário."
      },
      "5": {
        "02": "O saldo final pode ser reproduzido pelos três ensaios. Para escolher um deles, identifique ao menos um fluxo bruto."
      },
      "6": {
        "13": "O saque está bem identificado, mas ainda falta saber se o maço tem marca capaz de ligá-lo à operação."
      },
      "7": {
        "02": "A ordem das duas mensagens não mostra se o motorista usou a mesma leitura. É preciso localizar a fonte do recado."
      },
      "8": {
        "01": "Os dois registros situam a abertura da porta. A contagem só termina quando o novo lacre prende."
      },
      "9": {
        "13": "A regional fechou sem falta. Confira a contagem da véspera antes de decidir se a outra ponta divergia."
      },
      "10": {
        "03": "A imagem deixa o posto fora de vista. Para saber se a folha é uma escala ou um registro de presença, falta identificar o formulário."
      },
      "11": {
        "01": "Os dois relatos indicam uma troca de lacre. Falta demonstrar que o volume continuou o mesmo nas duas etapas."
      },
      "12": {
        "02": "Uma diferença sem a data da conferência não situa o primeiro registro. Procure um marco anterior à coleta."
      },
      "13": {
        "13": "O trecho mostra o lacre novo depois da falha. Falta conferir se havia imagem antes da ruptura."
      },
      "14": {
        "02": "Só se conhece a natureza do termo. A retificação do valor depende da soma recebida."
      },
      "15": {
        "01": "Os documentos confirmam o total recebido. Falta verificar se o arquivo de origem permite imputar a intervenção a alguém."
      }
    },
    "imp": {
      "1": {
        "23": "A passagem pela Eclusa e a planta situam os volumes. Para ligar um deles ao grito ainda falta o gesto ou o vestígio no Arquivo Morto."
      },
      "2": {
        "01": "O corte antigo está identificado. Ainda falta saber se a nova marca foi realmente conferida na Eclusa."
      },
      "3": {
        "01": "Ambas confirmam um valor de massa. Nenhuma indica se a equipe já abriu o volume para a contagem."
      },
      "4": {
        "12": "O acréscimo foi quantificado. Sem o inventário anterior ou a soma final ainda não se pode assinar o total."
      },
      "5": {
        "02": "Os totais têm tamanhos diferentes. A soma menor só indica aumento quando se comprova que ela veio antes."
      },
      "6": {
        "13": "A inscrição está visível. Ainda falta verificar se a cinta estava solta, enrolada ou apenas representada no desenho."
      },
      "7": {
        "01": "As duas passagens citam a rota 1. Para decidir se a segunda também cabe, falta medir sua chegada."
      },
      "8": {
        "12": "O horário e a grade deixam duas possibilidades fora do Rack. Falta comparar o enquadramento da entrega com os apoios das duas portas."
      },
      "9": {
        "13": "Uma volta no segundo 76 não data a saída. Consulte o último instante ocupado ou o primeiro quadro vazio."
      },
      "10": {
        "03": "Há pedido de entrega externa. Falta saber se a caixa chegou dessa forma ou se houve mudança de planos."
      },
      "11": {
        "01": "O som coloca a ordem antes da campainha. Falta situar a cadeira no mesmo instante."
      },
      "12": {
        "02": "A largura dos kits foi identificada. Ainda falta ligar esses kits a pessoas diferentes."
      },
      "13": {
        "13": "Uma repetição de digitação é plausível. Falta confirmar quantas baixas o banco realmente efetuou."
      },
      "14": {
        "01": "Há interesse em circular. A autorização poderia ter outro alcance, por isso falta localizar a rubrica no formulário."
      },
      "15": {
        "02": "O valor confere, mas falta conferir o resultado do exame das cédulas antes de definir a única questão ainda aberta."
      }
    }
  },
  "desfechos": {
    "manha": [
      "A central registra a coleta e encaminha a requisição de contagem.",
      "A equipe isola o invólucro encontrado e acompanha o volume despachado.",
      "A pesagem entra na ficha de transporte. A composição será conferida na abertura.",
      "A regional recebe o identificador que deve encontrar na chegada.",
      "O livro distingue a hora da contagem da hora de recebimento da notícia.",
      "O setor registra a referência como estimativa e pede uma medida independente.",
      "A custódia passa a descrever o invólucro. O conteúdo exige outro registro.",
      "A auditoria restringe a revisão ao intervalo sem lacre.",
      "A regional corrige a diferença líquida. A circulação de cada maço continua em exame.",
      "A central conserva um alerta original e vincula a ele as duas ligações.",
      "O setor de acesso abre uma verificação de quem portava a credencial.",
      "A equipe anexa a conferência correspondente à remessa antes de comparar saldos.",
      "A contabilidade impede uma segunda baixa da mesma movimentação.",
      "A assistência separa o evento elétrico do comando no painel.",
      "A ata da manhã segue com o pedido de conferência identificado pela remessa."
    ],
    "captura": [
      "A auditoria retira do aviso a afirmação de perda integral no destino.",
      "A abertura é vinculada ao selo da coleta naquela manhã.",
      "A ata recupera o horário do fato e separa a chegada do informe.",
      "A alteração líquida é anexada à auditoria. O total não identifica quem interveio.",
      "O exercício passa a registrar entradas e saídas em colunas separadas.",
      "A auditoria retém a imputação até localizar o vínculo que falta.",
      "O relatório anexa a transmissão à medida original, sem dobrar a conferência.",
      "A revisão concentra-se no intervalo sem o novo lacre.",
      "O grupo pede uma segunda conferência do inventário anterior à coleta.",
      "A escala volta à pasta de designações. A presença precisa de confirmação.",
      "O grupo preserva os dois fechamentos sem duplicar a quantidade de remessas.",
      "A auditoria recua a apuração até a última conferência física.",
      "A ata identifica os trechos preservados e mantém a lacuna da filmagem.",
      "A central recebe a correção do valor. A autoria permanece sob investigação.",
      "A equipe encerra a revisão financeira e encaminha a autoria para exame."
    ],
    "imp": [
      "O alerta é vinculado ao objeto que estava no piso.",
      "A Eclusa recebe os dois registros com a ordem de abertura e fechamento.",
      "O volume permanece em quarentena até que a contagem esteja disponível.",
      "A auditoria incorpora o total da abertura filmada à ata.",
      "O inventário recebe a diferença líquida e separa o valor da autoria.",
      "A cinta é preservada sem atribuir a ela o trajeto de todo o dinheiro.",
      "A equipe repete o percurso viável para conferir a margem de tempo.",
      "A fotografia localiza a caixa. A identidade de quem a recebeu continua aberta.",
      "O intervalo de ausência vai para a reconstituição dos deslocamentos.",
      "A equipe pede confirmação do recebimento da peça antes de descartar um álibi.",
      "A ordem entra na cronologia. O cumprimento ainda precisa ser verificado.",
      "A perícia mantém duas pessoas em exame antes de atribuir a intervenção.",
      "O livro corrige a duplicidade preservando a operação original.",
      "A ata separa quem autorizou o acesso de quem realizou a passagem.",
      "A mesa pode discutir a reparação sem encerrar a apuração da responsabilidade."
    ]
  },
  "duvidas": {
    "manha": [
      [
        "Quando a agência ligou, a regional já tinha contado as notas ou a contagem estava pendente?",
        "O coletor levou o volume lacrado ou aberto?"
      ],
      [
        "Na alça do volume coletado havia uma costura branca ou azul?",
        "A bainha do saco no chão tinha linha branca ou azul?"
      ],
      [
        "Os 5,1 kg ficam no centro da faixa ou em um dos limites?",
        "A leitura da testemunha coincide com a do visor ou há diferença entre elas?"
      ],
      [
        "Qual selo fechava o malote na saída, {antigo} ou {novo}?",
        "O selo preso ao termo foi cortado ou ficou inteiro?"
      ],
      [
        "A ligação que iniciou o intervalo ocorreu às 8h06 ou em outro horário?",
        "Os 34 minutos foram medidos a partir da chamada ou da chegada do carro?"
      ],
      [
        "A previsão usou a quantia declarada ou outro dado da agência?",
        "A ficha foi impressa antes ou depois do preparo do lote?"
      ],
      [
        "O selo foi preso à alça de costura branca ou à de costura azul?",
        "Alterar a lista de maços muda a ficha do lacre ou a mantém igual?"
      ],
      [
        "A nova trava prendeu às {fim} ou em outro momento?",
        "O lacre antigo rompeu quando a porta abriu ou doze segundos depois?"
      ],
      [
        "O total contado no destino ficou acima ou abaixo do saldo de origem?",
        "As duas somas disponíveis são da origem ou alguma delas já é do destino?"
      ],
      [
        "Os dois atendentes repetiram um só aviso de rádio ou alguém relatou o que viu?",
        "O mesmo trecho de sirene aparece nas duas chamadas ou só em uma?"
      ],
      [
        "A segunda coluna indica a porta ou outro dado do acesso?",
        "O código já recuperado identifica o cartão ou a porta?"
      ],
      [
        "O lote 41 corresponde à ficha do meio ou a uma das outras duas?",
        "A série J aparece na primeira ou na última ficha do livro?"
      ],
      [
        "Houve uma entrega com reimpressão ou duas entregas físicas?",
        "Na simulação, reimprimir o recibo mantém o número 305 ou gera outro?"
      ],
      [
        "O corte de energia e o comando do painel reproduzem a falha ou só um deles a reproduz?",
        "Cobrir a lente deixou quadros escuros ou interrompeu a gravação?"
      ],
      [
        "O pedido de conferência era para o volume com {novo} ou com {antigo}?",
        "A agência pediu uma contagem por denominação ou só a pesagem?"
      ]
    ],
    "captura": [
      [
        "A soma contada na regional confirma os R$ 480 mil da guia ou mostra uma falta?",
        "A abertura no destino foi filmada ou ficou fora da gravação?"
      ],
      [
        "Qual lacre a regional cortou ao abrir o volume, {novo} ou {antigo}?",
        "Os dois fragmentos cabem na réplica do fecho ou só um deles encaixa?"
      ],
      [
        "A conferência ocorreu às 8h40 ou em outro momento entre a coleta e a anexação?",
        "A coleta veio antes ou depois do recebimento do anexo?"
      ],
      [
        "O inventário do destino mostra aumento ou redução em relação à véspera?",
        "As duas referências ao saldo são anteriores ao embarque ou uma delas já é da chegada?"
      ],
      [
        "No ensaio 2, o maço retirado era de R$ 10 mil ou de outro valor?",
        "O aumento líquido foi igual nos três ensaios ou variou de um para outro?"
      ],
      [
        "O maço recebido traz uma marca que o liga ao saque ou veio sem identificação?",
        "O extrato permite ler a conta e o horário ou algum desses dados se perdeu?"
      ],
      [
        "O motorista repassou o peso da prancheta ou fez uma segunda pesagem?",
        "O recado foi enviado antes ou depois da abertura do malote?"
      ],
      [
        "A nova trava prendeu {intervalo} segundos após o corte ou o intervalo foi outro?",
        "Na foto das 7h58min24s, o lacre ainda estava inteiro ou já tinha sido cortado?"
      ],
      [
        "O inventário da véspera conferia com a guia ou já havia uma diferença?",
        "A regional fechou com falta ou com o total previsto?"
      ],
      [
        "O formulário era uma escala prevista ou um registro de presença?",
        "A imagem mostra quem estava no posto ou só a porta fechada?"
      ],
      [
        "Os dois lacres fecharam o mesmo volume ou pertenciam a volumes diferentes?",
        "Nas fitas há dois códigos de lacre distintos ou um só código repetido?"
      ],
      [
        "A contagem que diverge da guia é da véspera ou do recebimento na regional?",
        "A soma da ficha sem data coincide com a da guia ou há diferença?"
      ],
      [
        "A câmera também registrou o selo antigo intacto ou só há imagens após a troca?",
        "O trecho final mostra o selo novo ou o antigo?"
      ],
      [
        "A soma recebida confirma a perda anunciada ou exige corrigir o aviso?",
        "O termo com colunas por denominação foi emitido na agência ou no destino?"
      ],
      [
        "O anexo identifica quem fez a troca ou só indica quem estava na escala?",
        "O termo e o relato concordam quanto ao total recebido ou divergem?"
      ]
    ],
    "imp": [
      [
        "O alarme se referia ao saco no piso do Arquivo ou a outro volume?",
        "O veículo recebeu o 41 antes ou depois do alarme?"
      ],
      [
        "A Eclusa registrou o ML-8847 na saída ou registrou outra marca?",
        "A ponta cortada no Arquivo tem o código ML-8842 ou ML-8847?"
      ],
      [
        "Às 8h50, o volume já tinha sido aberto para contagem ou continuava lacrado?",
        "O peso anunciado pelo rádio coincide com os 7 kg do tíquete ou é diferente?"
      ],
      [
        "Com os maços adicionais, a soma aceita chegou a R$ 480 mil ou a outro total?",
        "Os treze maços adicionais eram todos de notas de cem ou havia maços de outros valores?"
      ],
      [
        "O inventário de R$ 384 mil veio antes ou depois do de R$ 480 mil?",
        "As cópias foram arquivadas por data ou por valor?"
      ],
      [
        "O valor estava impresso numa cinta solta ou em outro suporte?",
        "O recorte mostra as pontas do papel ou apenas a inscrição?"
      ],
      [
        "A segunda equipe completou a rota antes do sinal ou depois dele?",
        "A primeira equipe chegou antes do sinal ou depois dele?"
      ],
      [
        "A caixa foi fotografada no apoio da porta lateral ou no da entrada principal?",
        "O motoboy entrou até o Rack ou deixou a caixa do lado de fora?"
      ],
      [
        "A cadeira ficou vazia no segundo 10 ou no segundo 11?",
        "A pessoa voltou a se sentar no segundo 75 ou no 76?"
      ],
      [
        "A peça chegou por motoboy ou houve mudança para retirada no balcão?",
        "No pedido inicial estava marcada a entrega por motoboy ou a retirada no balcão?"
      ],
      [
        "A ordem chegou antes da primeira saída ou a pessoa já tinha se levantado?",
        "A ordem foi ouvida antes ou depois da campainha?"
      ],
      [
        "As fitas dos kits 1 e 3 foram entregues à mesma pessoa ou a pessoas diferentes?",
        "A fita do kit 2 tem a largura da peça recolhida ou é mais larga?"
      ],
      [
        "As duas linhas correspondem a uma baixa bancária ou a duas?",
        "No teste, reimprimir pode repetir a linha ou só um novo envio faz isso?"
      ],
      [
        "A rubrica autoriza a passagem ou outra ação?",
        "O pedido mencionava a passagem de serviço ou tratava apenas do malote?"
      ],
      [
        "O exame confirmou a autenticidade de todas as cédulas ou deixou alguma em dúvida?",
        "A soma no termo assinado confere com a guia ou falta uma parcela?"
      ]
    ]
  },
  "olhares": {
    "manha": [
      [
        "Pelo verso da via da transportadora vi a marca da caneta em um dos campos. O grampo da prancheta cobre os títulos.",
        "Ler a via da transportadora",
        "Ao atender a regional, ouvi o coletor chamar o motorista pelo nome. Fiquei na linha e perdi o que disseram sobre o 41.",
        "Ouvir quem levou o volume"
      ],
      [
        "Encontrei um fio preso ao rodapé. Ele ainda alcançava a bainha do saco aberto. Na sombra não distingui a cor.",
        "Examinar a bainha do saco vazio",
        "O coletor esfregou o polegar onde a alça tinha roçado. Eu segurava a porta para ele e só via o outro lado do malote.",
        "Perguntar ao coletor sobre a alça"
      ],
      [
        "No visor de saída só há uma casa depois da vírgula. Mudei de posição duas vezes, mas o reflexo ainda cobre esse dígito.",
        "Conferir o visor da balança",
        "A colega virou o rosto para ler a balança em voz alta. Eu só ouvi “cinco” e tive vergonha de pedir que repetisse.",
        "Pedir que repitam a leitura da balança"
      ],
      [
        "Pelo verso do termo vi duas pontas de plástico presas ao papel. O número fica na outra face, bem na linha que separa as pontas.",
        "Virar o termo de remoção",
        "Quem recebeu a peça abriu a palma para me mostrar como ela veio. Eu me afastei para dar passagem ao malote e perdi de vista a etiqueta.",
        "Ouvir quem recebeu a peça"
      ],
      [
        "Segui a coluna de subtotais até uma impressão redonda na última linha. Só consegui ler o nome da regional na borda.",
        "Ampliar o carimbo do boletim",
        "Quem assinou o total me perguntou quanto tempo tinha passado desde a ligação. Não soube responder. Eu não estava lá quando o telefone tocou.",
        "Perguntar quanto tempo se passou"
      ],
      [
        "Na margem da tabela encontrei uma linha cortada ao meio e fibras soltas. Resta o título, mas só vejo a metade de cima das letras.",
        "Ler o título da folha impressa",
        "A conferente me pediu que ditasse um número do formulário. Eu tinha acabado de chegar e não vi o que ela já tinha preenchido.",
        "Perguntar como a ficha foi preenchida"
      ],
      [
        "No canhoto vi duas impressões de tamanhos diferentes. Reconheci a do lacre pelo contorno. A outra continua sob a dobra.",
        "Conferir a etiqueta e o canhoto",
        "Ouvi a colega soletrar dois códigos, com uma pausa para virar o leitor. Eu segurava a pasta e só via as costas dela.",
        "Perguntar onde estavam os códigos"
      ],
      [
        "Separei o registro da trava do registro da porta. A linha da trava termina num pulso curto. Minha cópia não mostra os segundos.",
        "Ler o sensor do lacre antigo",
        "Quem foi chamar o fiscal passou por mim ainda olhando o relógio. Eu vinha do corredor e peguei só o fim do barulho.",
        "Ouvir quem chamou o fiscal"
      ],
      [
        "Separei as cintas pelo número do lote. No inventário de origem a letra R ocupa uma linha à parte. Não recebi a soma da regional.",
        "Examinar as cintas de origem",
        "Uma colega me pediu para deixar livre o caminho entre a reserva e a bancada. Pensei em contar isso antes, mas não vi o que entrou no 41.",
        "Ouvir quem acompanhou o lote R"
      ],
      [
        "Marquei na fita de cada ramal o ponto em que a sirene muda de tom. O ruído cobre o começo das duas falas.",
        "Comparar as gravações dos ramais",
        "Ouvi os dois atendentes tropeçarem na mesma palavra. Fiquei com receio de que achassem que tinham combinado. Eu não via o salão.",
        "Reconstruir o relato dos atendentes"
      ],
      [
        "Consegui separar duas colunas na fita. A da direita é mais curta. A falha arrancou a legenda bem acima dela.",
        "Inspecionar a fita do leitor",
        "Vi a colega cobrir uma coluna com a régua para decifrar a outra. Fui buscar uma pasta antes que ela acabasse de ler.",
        "Pedir a leitura da coluna recuperada"
      ],
      [
        "Alinhei as três fichas pelo canto onde se imprime a série. Esse é o canto que falta na etiqueta do 41. Comecei pela de menor número.",
        "Examinar a série da ficha 16",
        "A colega pediu que eu passasse as fichas na ordem do bloco. Do meu lado da mesa só dava para ver o verso, sem o número do lote.",
        "Perguntar pela ordem de arquivamento"
      ],
      [
        "Nos dois comprovantes o último algarismo da operação tem a mesma falha de tinta. Ainda não consegui ler o carimbo da margem.",
        "Comparar os números dos recibos",
        "O entregador voltou a falar com o caixa quando eu já ia chamar o próximo. Ouvi um pedido, mas a bandeja ficava abaixo do balcão.",
        "Checar o pedido com o caixa"
      ],
      [
        "No teste com a lente coberta, vi uma faixa preta entre duas imagens da bancada. Preciso conferir os números dos quadros nesse trecho.",
        "Examinar a ficha da lente coberta",
        "A técnica me chamou para ver se eu distinguia duas falhas na tela. Tive vergonha de dizer que pareciam iguais. Não vi os comandos.",
        "Perguntar como a técnica fez o teste"
      ],
      [
        "Contei várias colunas estreitas na guia. As unidades estão na primeira linha. O canto da identificação se soltou na dobra.",
        "Ler os campos da guia",
        "Lembro de alguém pedindo que repetissem os números, um por vez. Passei o fone adiante quando veio o chiado e perdi o resto.",
        "Recuperar o pedido com o atendente"
      ]
    ],
    "captura": [
      [
        "Na folha de abertura, segui o número 41 até a última coluna. A dobra atravessa a soma bem no primeiro algarismo.",
        "Desdobrar o termo de abertura",
        "Quando falei em perda, o colega da entrega me pediu que eu lesse a guia inteira. Eu só tinha a minuta comigo.",
        "Ouvir quem entregou o malote"
      ],
      [
        "Contra a luz, distingui duas pontas recortadas na pasta de abertura. Uma aba de papel encobre a identificação de uma delas.",
        "Separar as peças da pasta de abertura",
        "Na regional, a pessoa com o alicate fez uma pausa para ler o lacre em voz alta. Eu estava do outro lado do vidro.",
        "Pedir a leitura de quem cortou o selo"
      ],
      [
        "Na ficha, o carimbo mais nítido encosta na linha de cima. A tinta desceu até a linha seguinte e não consigo separar as horas.",
        "Ler a ficha de transporte",
        "Quem ficou no plantão da noite me ligou com o anexo na mão. Lembro bem da voz de alívio, mas não perguntei quando acabaram de contar.",
        "Checar a hora com o plantão da noite"
      ],
      [
        "Encaixei os canhotos dos inventários pelo recorte do 41. Há uma soma no pé de cada folha. Só tenho uma delas na minha cópia.",
        "Conferir os dois inventários",
        "Na passagem de turno, a colega fez questão de me mostrar um número na guia e outro no caderno. Eu atendia a fila e não comparei os dois.",
        "Ouvir quem contou na véspera"
      ],
      [
        "No rolo do segundo ensaio, a seta de saída aponta para a face de dentro. Do lado de fora consigo seguir apenas a coluna do saldo.",
        "Ler a fita do ensaio 2",
        "O operador me pediu espaço para tirar um maço da bancada. Fui eu que puxei a bandeja. Não cheguei a ler o valor na cinta.",
        "Perguntar o valor ao operador"
      ],
      [
        "No extrato, a mancha termina perto da linha do saque. Para comparar os campos com os da entrega ainda preciso ver o maço por inteiro.",
        "Confrontar o extrato com o maço",
        "A colega leu parte do extrato para mim e baixou a voz quando a fila andou. Preferi não pedir que repetisse os dados da conta ali.",
        "Ouvir quem leu o extrato"
      ],
      [
        "Ao alinhar os dois papéis, vi uma vírgula antes do último dígito em ambos. No recado só sobrou metade da rubrica.",
        "Comparar a prancheta com o recado",
        "Pelo rádio ouvi o motorista pedir que aproximassem a prancheta. Não consegui ver se ele também tinha a balança à vista.",
        "Perguntar ao motorista o que leu"
      ],
      [
        "Na fotografia da porta, localizei o fecho ao lado do relógio. Só tenho uma imagem. Não sei quanto tempo a trava ficou assim.",
        "Ampliar a fotografia da porta",
        "Dei passagem a quem levava a etiqueta do livro. Fiquei no corredor tentando ouvir o que acontecia lá dentro. Só distingui um estalo.",
        "Ouvir quem levou a etiqueta do livro"
      ],
      [
        "Achei o 41 tanto no alto do inventário da véspera quanto no termo da regional. Ainda preciso comparar os totais com a guia.",
        "Cotejar inventário, termo e guia",
        "Ouvi a equipe da regional repetir o total para alguém da agência. Do meu lado da linha faltou justamente o começo da cifra.",
        "Pedir o total à equipe da regional"
      ],
      [
        "Na foto só identifiquei o batente e a porta. Na folha que veio junto, o recorte passa logo acima da primeira linha preenchida.",
        "Conferir a foto e a folha do posto",
        "Reconheci a letra de quem organizava os turnos. Hesitei em dizer o nome, porque não acompanhei quem ficou no posto.",
        "Ouvir quem preparou a folha"
      ],
      [
        "Nas fitas, as marcas dos fechos começam no mesmo ponto, mas o último dígito muda. Não vejo a borda que identifica o volume.",
        "Ler as marcas nas fitas dos selos",
        "Uma colega se inclinou para espiar as travas por cima da divisória. Abri espaço para ela. De onde fiquei, nem a bancada aparecia.",
        "Ouvir a colega atrás da divisória"
      ],
      [
        "Na via recuperada, alinhei a soma manuscrita com o valor impresso. O papel se desfez no espaço reservado à data.",
        "Confrontar as cifras da via sem data",
        "Uma colega insistiu que guardássemos a guia junto da ficha de contagem. Eu achei que fosse só para facilitar o arquivo e nem olhei a data.",
        "Ouvir quem comparou a guia e a ficha"
      ],
      [
        "O contador do vídeo avança de um quadro para o seguinte, mas o relógio dá um salto. Não li os selos nas miniaturas.",
        "Comparar os quadros vizinhos à falha",
        "A colega que recebeu o vídeo pediu que mandassem também o começo. Eu estava ao telefone e só ouvi a descrição da última imagem.",
        "Perguntar como começava a cópia"
      ],
      [
        "No termo, li parte do código do selo e vi linhas verticais abaixo dele. O corte no papel passa bem acima do rodapé.",
        "Examinar o cabeçalho do termo",
        "A pessoa que me ligou da regional fez uma pausa quando pedi um nome para a ata. Eu não quis insistir sem saber o que ela tinha visto.",
        "Ouvir quem fez a contagem no destino"
      ],
      [
        "No termo de destino, um asterisco depois da soma remete a uma nota na margem. Minha cópia termina no meio da nota.",
        "Ler a margem e a soma do termo",
        "Na última ligação, a colega da regional pediu que eu esperasse um segundo envio antes de citar alguém. Não sei se chegou.",
        "Perguntar à equipe sobre o anexo"
      ]
    ],
    "imp": [
      [
        "Na foto das 8h02, localizei um braço estendido entre a porta e o armário. No recorte que recebi, a mão sai do quadro.",
        "Ampliar o gesto na foto do alarme",
        "Corri na direção do grito e quase esbarrei em quem recuava na soleira. Olhei para o rosto da pessoa e perdi o gesto.",
        "Ouvir quem deu o alarme"
      ],
      [
        "Achei as letras ML no fragmento recolhido no Arquivo. A ponta curva esconde o fim da gravação quando olho de cima.",
        "Girar a ponta recolhida no piso",
        "Quem estava à mesa me pediu para virar a peça cortada. Só ouvi a pessoa dizer o final do código. Tenho receio de inverter os dígitos.",
        "Ouvir quem examinou a peça cortada"
      ],
      [
        "No tíquete das 8h, reconheci um sete e uma vírgula. O papel enrola justamente sobre a unidade de medida.",
        "Desenrolar o tíquete da balança",
        "Ouvi “sete” na voz do motorista e comecei a falar com a colega do lado. Tive vergonha de admitir que perdi o resto da mensagem.",
        "Conferir o que se ouviu no rádio"
      ],
      [
        "Na segunda bandeja identifiquei três grupos de cintas. Os vistos ficam no verso das fichas e não aparecem na minha cópia.",
        "Examinar as séries das duas bandejas",
        "A colega dos maços extras me pediu espaço para separar as pilhas por valor. Não vi se receberam o mesmo visto que as antigas.",
        "Pedir a divisão dos maços por valor"
      ],
      [
        "Alinhei as duas folhas pela dobra. Nas duas, o relevo do carimbo está na parte que ficou para dentro. Não consigo ordenar as datas.",
        "Conferir as dobras dos inventários",
        "Vi uma colega conferir as séries antigas na outra lista. Nem perguntei se batiam. Tive medo de que ela achasse que eu duvidava da conta.",
        "Ouvir quem fez a segunda contagem"
      ],
      [
        "Pelo plástico do envelope distingui letras grandes em tinta escura. A dobra do plástico esconde as duas pontas do papel.",
        "Inspecionar o envelope de coleta",
        "Quem fez a foto pediu que eu afastasse a mão para não fazer sombra no número. Obedeci sem olhar o que havia no fundo da caixa.",
        "Ouvir quem fotografou o achado"
      ],
      [
        "Na tira da rota 1, o último número impresso coincide com o que ficou no visor. Não tenho a marca do sinal para comparar.",
        "Ler o cronômetro da rota 1",
        "Quem fez a primeira rota chegou contando em voz baixa. Eu tentava ouvir o sinal e perdi a conta no meio.",
        "Perguntar pela chegada da equipe 1"
      ],
      [
        "Sob a quina da caixa vi dois pontos de metal junto a uma barra. Preciso do catálogo para saber em que apoio foram fixados.",
        "Comparar a foto com os três apoios",
        "O motoboy me pediu pelo telefone que avisasse o pessoal do Rack. Ouvi o movimento da rua, mas ele não me disse qual porta usou.",
        "Perguntar onde o motoboy pôs a caixa"
      ],
      [
        "No vídeo, usei a costura do assento como referência. Ela fica toda à vista por um trecho. Preciso localizar os dois quadros de transição.",
        "Ler os segundos de saída e retorno",
        "A pessoa ao meu lado fez sinal assim que viu alguém se sentar de novo. Eu olhava o relógio do ensaio e perdi a saída.",
        "Perguntar quando viram a volta"
      ],
      [
        "Na segunda via do pedido, vi um risco de caneta atravessar uma das quadrículas. Não sei se a opção marcada chegou a ser confirmada.",
        "Identificar a opção marcada no pedido",
        "Reconheci a voz do entregador quando leu o número do pedido. Eu não quis envolver o técnico sem saber até onde o rapaz tinha ido.",
        "Ouvir o entregador da peça"
      ],
      [
        "Isolei a voz do rádio e o toque agudo na mesma faixa. Ainda não medi a distância entre a última sílaba e o toque.",
        "Medir a sequência no áudio do rádio",
        "Vi uma colega erguer a mão pedindo silêncio para escutar o rádio. Eu me virei para ela e deixei de ver a cadeira.",
        "Reconstituir o que a colega ouviu"
      ],
      [
        "Encostei a tira recolhida na régua. A borda está inteira dos dois lados, mas ainda não comparei a medida com os kits.",
        "Sobrepor a fita às amostras dos kits",
        "Fui buscar uma tesoura quando começaram a ajustar as fitas nos pulsos. Eu me lembro de quem as entregou, mas não da ordem dos atores.",
        "Checar a distribuição com a equipe"
      ],
      [
        "No livro, vi que as duas referências começam pelos mesmos dígitos. Minha cópia não inclui o fim das linhas nem o extrato.",
        "Cruzar livro, recibo e extrato",
        "A colega me pediu ajuda com a impressora. Quando voltei, já digitava de novo. Hesitei em contar isso sem saber o que o banco aceitou.",
        "Ouvir quem fez os lançamentos"
      ],
      [
        "Segui o traço da assinatura até a margem entre duas opções. Sem a pauta, só consigo ler por inteiro o pedido no alto da folha.",
        "Conferir o pedido e a rubrica",
        "Vi a pasta mudar de mãos e ouvi o nome de dois setores. Eu estava longe e não sei o que pediram a quem ia assinar.",
        "Perguntar o motivo da solicitação"
      ],
      [
        "Ao separar as folhas, encontrei uma assinatura junto da soma. A referência ao exame das notas me leva a outra folha, que ainda não li.",
        "Conferir o termo assinado",
        "Na reunião, uma colega me pediu que lesse em voz alta só o que todos tinham confirmado. Eu tinha perdido o começo da discussão.",
        "Ouvir o que a equipe confirmou"
      ]
    ]
  }
};
  const cor = livro.cor;
  const rotas = ['Material','Testemunhal','Lógica','Experimental'];
  const fonte = ['Vestígio','Depoimento','Cronologia','Reconstituição'];
  const deriva = ['Ampliação da imagem','Caderno do plantão','Relatório de turno','Parecer da oficina'];
  const funcoes = ['Investigador','Cético','Arquivista','Cronista','Decisor'];
  const dicas = ['Qual pista pode mudar sua decisão?', 'O que derrubaria sua primeira ideia?', 'A segunda fonte é independente?', 'Separe o horário do fato da hora em que ele foi conhecido.', 'Que frase você conseguiria defender agora?'];
  const escape = t=> String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const hash = t=>Array.from(String(t)).reduce((n,c)=>Math.imul(n^c.charCodeAt(0),16777619)>>>0,2166136261);
  const misturar = (a,key)=>a.map((x,i)=>({x,h:hash(key+'-'+i+'-'+key)})).sort((a,b)=>a.h-b.h).map(o=>o.x);
  const memoria = Object.create(null);
  let ctx, k, arquivo, ficha, menu, casa, dialog, root, etapa, face, acesso2D, origemFoco, bloqueio=false, tmp=false;
  let mao=null, painel=0, anterior, status='', inicioX, temporizador;
  function ler(chave) {
    try {return (tmp && memoria[chave]) || JSON.parse(w.localStorage.getItem(chave)) || memoria[chave];} catch {tmp=true;return memoria[chave];}
  }
  function guardar(chave,valor) {
    memoria[chave]=valor;
    try {w.localStorage.setItem(chave,JSON.stringify(valor));} catch {tmp=true;}
  }
  function salvar(){guardar(k,arquivo);}
  function chaveTurno(o){return JSON.stringify([String(o.rodada||o.id),String(o.pessoa||'local')]);}
  function iniciar(o) {
    if (!o || !Object.hasOwn(livro.modos,o.modo)||!o.id) return;
    const novo='mosaico:provas:1:'+livro.id+':'+JSON.stringify([o.modo,String(o.id),String(o.variante||''),String(o.pessoa||'local')]);
    const turno=chaveTurno(o);
    if(ctx && novo===k && turno===chaveTurno(ctx)&&origemDaNoite()===origemDaNoite(o)){
      ctx=o;anterior=o.modo==='noite'&&o.anterior?.parecer?o.anterior:null;return resumo();
    }
    sair();k=novo;ctx=o;
    casa=livro.modos[o.modo];menu=livro.bancos[casa.banco];
    arquivo=ler(k);
    if(!arquivo || !Array.isArray(arquivo.historico))arquivo={historico:[],seq:0,pares:[],funcao:0};
    // Cada edição dos autos mantém as assinaturas e arquiva esboços incompatíveis.
    if(arquivo.edicao!==2){
      const velha=arquivo.atual;
      if(velha&&!velha.fim&&velha.leads?.length)arquivo.esboco=velha.leads.map(l=>l.texto);
      arquivo.atual=null; arquivo.edicao=2;
    }
    restaurarVias();
    if(arquivo.atual&&arquivo.atual.personagem==null)arquivo.atual.personagem=String(o.personagem??'');
    if(!arquivo.atual || turno!==arquivo.atual.turno || (arquivo.atual.contextoNoite&&arquivo.atual.contextoNoite!==origemDaNoite())) nova(arquivo.atual?.fim?(arquivo.atual.indice+1)%menu.length:arquivo.atual?.indice);
    else {ficha=arquivo.atual;ficha.ciclo??=arquivo.seq+1;ficha.turno=turno;salvar();}
    anterior=o.modo==='noite'&&o.anterior?.parecer ? o.anterior:null;
    return resumo();
  }
  function nova(indice=arquivo.seq%menu.length) {
    const abertura=Date.now();
    const ultimaAta=arquivo.atual;
    const ciclo=ultimaAta?.turno===chaveTurno(ctx)&&ultimaAta.contextoNoite===origemDaNoite()&&ultimaAta.ciclo!=null?ultimaAta.ciclo:arquivo.seq+1;
    ficha=arquivo.atual={ciclo,turno:chaveTurno(ctx),indice,abriu:abertura,leads:[],rascunho:null,decisao:null,confianca:'',fim:false,desvios:0,par:[],operacoes:[],papel:arquivo.funcao};
    const visitas=arquivo.historico.filter(x=>x.partida===indice+1).length;
    const anteriorOlhar=arquivo.historico.slice().reverse().find(x=>x.partida===indice+1&&Number.isInteger(x.olhar));
    const chavePessoa=String(ctx.personagem??ctx.pessoa??'local');
    // O primeiro contato acompanha a ocupação do personagem. A cada
    // reabertura muda o contato, mesmo que o participante mantenha o papel.
    const ponto=contatoInicial(chavePessoa);
    ficha.olhar=anteriorOlhar?(anteriorOlhar.olhar+1)%3:(ponto+indice+visitas)%3;
    ficha.visitas=visitas;
    ficha.contextoNoite=origemDaNoite();
    ficha.personagem=String(ctx.personagem??'');
    face=0;status='';painel=0;mao=null;salvar();
  }
  function dados(){
    const v=livro.variantes[String(ctx.variante)]||livro.variantes.base||{};
    const tags=Object.assign({peso:ctx.peso,atraso:ctx.atraso,margem:60-Number(ctx.atraso||0)},v,livro.bio?.[ctx.personalidade]||livro.bio?.guardia||{});
    const preencher=x=>String(x).replace(/\{(\w+)\}/g,(_,ch)=>tags[ch]??'—');
    const card=menu[ficha.indice].map(preencher);
    const ramos=livro.diligencias[casa.banco]?.[ficha.indice+1]?.map(d=>d.map(preencher));
    const consequencia=preencher(livro.desfechos[casa.banco][ficha.indice]);
    const olhares=livro.olhares[casa.banco][ficha.indice].map(preencher);
    const duvidas=livro.duvidas[casa.banco][ficha.indice].map(preencher);
    return {consequencia,ramos,olhares,duvidas,q:card[0],fato:card[1],teses:[card[2],card[3],card[8]],obs:card.slice(4,8)};
  }
  function origens(){return [...new Set(ficha.leads.map(l=>l.origem))];}
  function matriz(i=ficha.indice){return livro.pares[casa.banco][i+1];}
  function codigoPar(a,b){return [a%4,b%4].sort().join('');}
  function serve(a,b,i=ficha.indice){
    if(![a,b].every(n=>Number.isInteger(n)&&n>=0&&n<=7)||a===b)return false;
    // A diligência suplementar acompanha a pista de origem. As quatro
    // observações iniciais também permitem confrontos entre vias.
    return a>=4||b>=4 ? a%4===b%4 : matriz(i).includes(codigoPar(a,b));
  }
  function fragilidade(par=ficha.par){
    if(par.length<2)return 'Há apenas uma origem citada.';
    if(serve(...par))return '';
    if(par.some(n=>n>=4))return 'A diligência complementar precisa acompanhar a pista que deu origem à verificação.';
    return livro.limites[casa.banco][ficha.indice+1][codigoPar(...par)]||'As duas pistas deixam a mesma questão em aberto.';
  }
  function orcamento(){
    const o=origens(),semPar=o.length>0&&!o.some(a=>o.some(b=>serve(a,b)));
    if(!ficha.reserva&&semPar&&ficha.operacoes.length>=3)ficha.reserva=true;
    return (casa.tardia?.includes(ficha.indice)||ficha.desvios>=2||ficha.reserva?4:3)+(ficha.extra||0);
  }
  function pontosLivres(){return Math.max(0,orcamento()-ficha.operacoes.length);}
  const siglas=['M','T','L','E'];
  function chave(i){return (ficha.indice+1)+'·'+siglas[i%4]+(i>=4?'2':'');}
  function lerFonte(codigo,i){
    const m=/^(\d+)·([MTLE])(2?)$/.exec(codigo);
    return m&&Number(m[1])===i+1?siglas.indexOf(m[2])+(m[3]?4:0):-1;
  }
  function nomesVias(indices){
    return rotas.filter((_,r)=>indices.some(n=>n>=0&&n%4===r));
  }
  // A via de entrada continua em "rota". Só o par citado comprova uma via.
  function viaDoPar(indices,i){
    if(indices.length!==2||!serve(indices[0],indices[1],i))return '';
    const nomes=nomesVias(indices);
    return nomes.length===1?nomes[0]:'Mista · '+nomes.join(' + ');
  }
  function explorar(i,nomes){
    const anteriores=arquivo.exploradas[i]||[];
    arquivo.exploradas[i]=rotas.filter(r=>anteriores.includes(r)||nomes.includes(r));
  }
  function progressoVias(i=ficha.indice){
    const pares=arquivo.pares.filter(p=>p.startsWith((i+1)+'·'));
    const vias=pares.map(p=>viaDoPar(p.split('/').map(c=>lerFonte(c,i)),i));
    const exploradas=arquivo.exploradas[i]||[];
    return {exploradas,sustentadas:rotas.filter(r=>vias.includes(r)),
      mistas:vias.filter(v=>v.startsWith('Mista')).map(v=>v.slice('Mista · '.length)),pares};
  }
  // Os pares acumulados sobrevivem ao limite local de 90 atas. Em versões
  // antigas, uma consulta sem ata nem par preservado não pode ser inferida.
  function restaurarVias(){
    arquivo.exploradas??={};
    arquivo.validas??={};
    const pares=new Set();
    function incorporar(i,par){
      if(!menu[i]||!Array.isArray(par))return '';
      const indices=par.map(c=>lerFonte(c,i)),via=viaDoPar(indices,i);
      if(via){
        pares.add(par.slice().sort().join('/'));
        arquivo.validas[i]=true;
        explorar(i,nomesVias(indices));
      }
      return via;
    }
    for(const p of arquivo.pares||[]){
      if(typeof p==='string')incorporar(Number(p.split('·')[0])-1,p.split('/'));
    }
    for(const h of arquivo.historico){
      const i=h.partida-1;
      if(!menu[i])continue;
      h.viasExploradas=nomesVias((h.origens||h.fontes?.map(l=>l.chave)||[]).map(c=>lerFonte(c,i)));
      if(!h.viasExploradas.length&&rotas.includes(h.rota))h.viasExploradas=[h.rota];
      explorar(i,h.viasExploradas);
      h.viaSustentada=h.pontos===3?incorporar(i,h.par):'';
    }
    arquivo.pares=[...pares];
  }
  function tituloFonte(i){return i<4?fonte[i]:dados().ramos[i-4][0];}
  function resumo(){
    if(!ficha) return {estado:'aberto',parecer:'',pontos:0,origens:[],rota:'',confianca:''};
    const card=dados(),o=origens(),assinado=ficha.decisao!=null;
    const parValido=ficha.par.length===2 && ficha.par.every(i=>o.includes(i)) && serve(...ficha.par);
    const valido=assinado && ficha.decisao===0 && parValido;
    const limite=ficha.ressalva;
    // Com provas insuficientes a devolutiva é igual para todas as hipóteses.
    const estado=limite?(limite.pontos?'limite':'pendente'):!assinado?'aberto':ficha.par.length<2?'hipotese':valido?'sustentado':'rever';
    const parecer=limite?(limite.pontos?'Limite demonstrado. '+limite.duvida+' Verificação proposta — '+limite.proxima+'.':'Conclusão suspensa.'):assinado?card.teses[ficha.decisao]:'';
    const p=perspectiva();
    return {estado,parecer,pontos:limite?limite.pontos:valido?3:0,origens:o.map(chave),rota:rotas[o[0]]||'',confianca:ficha.confianca,
      viasExploradas:nomesVias(o),viaSustentada:valido?viaDoPar(ficha.par,ficha.indice):'',dicasRecebidas:ficha.dicasRecebidas||0,
      pergunta:card.q,partida:ficha.indice+1,perfil:funcoes[ficha.papel],desvios:ficha.desvios,acoes:ficha.operacoes.length,
      hipotese:ficha.rascunho==null?'':card.teses[ficha.rascunho],revisao:assinado&&ficha.rascunho!==null&&ficha.decisao!==ficha.rascunho,
      par:ficha.par.map(chave),inedito:!!ficha.inedito,limite:limite&&!limite.duvida?'':limite&&ficha.par.length===1?'A segunda consulta não acrescentou uma origem independente.':assinado?fragilidade():'',
      contextoNoite:ficha.contextoNoite||origemDaNoite(),personagem:ficha.personagem||'',
      ressalva:limite||null,olhar:p.tipo,relato:marcos()?'':p.fala,auxilio:ficha.ajuda||'',
      efeito:limite?limite.retorno:!assinado?'':valido?card.consequencia:!parValido?'A mesa aguarda um confronto de provas para avaliar a hipótese.':'A mesa devolve a conclusão para revisão. Os registros continuam válidos.',
      fez:ficha.usou||'',oficina:ficha.oficina||null,entrada:ficha.abriu,certezaInicial:ficha.antes||'',
      angulo:p.nome,consultas:ficha.leads.map(l=>l.hora),orcamento:orcamento()};
  }
  function gravarAta() {
    if(ficha.fim || ficha.decisao==null)return;
    const r=resumo(), par=r.par.slice().sort().join('/');
    explorar(ficha.indice,r.viasExploradas);
    if(r.pontos===3 && !arquivo.pares.includes(par)){ficha.inedito=true;arquivo.pares.push(par);}
    ficha.fim=true;
    const entry={...resumo(),ciclo:ficha.ciclo,aposConsulta:ficha.aposConsulta??1,fontes:ficha.leads.map(l=>({chave:chave(l.origem),titulo:l.eco?'Pista inconclusiva':tituloFonte(l.origem),nota:l.texto,recuperadaDe:l.de||null})),caminho:ficha.operacoes.slice(),hora:Date.now(),registro:ficha.diario||{},provisorio:ficha.provisorio||'',reuso:!!ficha.reuso};
    arquivo.historico.push(entry);arquivo.historico=arquivo.historico.slice(-90);arquivo.seq++;
    arquivo.validas??={};
    if(entry.pontos===3)arquivo.validas[ficha.indice]=true;
    salvar();
  }
  function fecharPartida(){
    if(!ctx)return resumo();
    if(ficha.decisao!=null)gravarAta();
    sair();return resumo();
  }
  function lancar(i,eco=false) {
    if(ficha.fim||marcos()||!pontosLivres()||!Number.isInteger(i)||i<0||i>7)return;
    if(i>=4 && (eco||!dados().ramos||!origens().includes(i-4)))return;
    const o=origens(),card=dados();
    if(eco && (i===0&&ficha.antecipou||!o.includes(i)||ficha.leads.some(l=>l.eco&&l.origem===i)))return;
    if(!eco && o.includes(i))return;
    const texto=eco ? (card.ramos?.[i][3] || [
      'A ampliação usa o mesmo negativo. O recorte deixa de fora as bordas que permitiriam conferir o contexto.',
      'A outra voz parece confirmar o fato. Ao conferir os horários, descobre-se que ela ouviu o primeiro relato no rádio.',
      'O total do relatório coincide com o primeiro registro. A planilha apenas importou a mesma linha.',
      'O laudo reproduz o resultado anterior. A oficina não repetiu o ensaio com outro controle.'
    ][i]) : i>=4 ? card.ramos[i-4][1] : card.obs[i];
    ficha.leads.push({origem:i,eco,texto,hora:Date.now()});
    explorar(ficha.indice,[rotas[i%4]]);
    ficha.operacoes.push((eco?'via ':'')+chave(i));
    if(i<4)ficha.foco=i;
    if(eco)ficha.desvios++;
    if(ficha.operacoes.length===1)ficha.primeira=i;
    status=eco?(pontosLivres()?'A pista abriu um desvio. A origem ainda precisa de confirmação.':'Consultas esgotadas. Confira as origens antes de assinar.'):'';
    if(eco&&ficha.desvios===2)status+=' Uma consulta de revisão foi reservada.';
    if(ficha.operacoes.length===3&&pontosLivres()&&ficha.reserva)status='Ainda falta um confronto pertinente. Uma consulta de revisão foi reservada.';
    etapa='campo';painel=1;mao=null;delete ficha.minuta;salvar();
  }
  function redigir(i){
    if(ficha.fim||!ficha.leads.length||![0,1,2].includes(i))return;
    if(ficha.rascunho===null){ficha.rascunho=i;ficha.aposConsulta=ficha.leads.length;etapa='campo';painel=1;}
    else {mao=ficha.minuta=i;etapa='ata';}
    salvar();
  }
  function assinar() {
    if(ficha.fim || mao===null || !ficha.confianca || !ficha.par.length || bloqueio)return;
    bloqueio=true;ficha.decisao=mao;gravarAta();etapa='fim';bloqueio=false;
  }
  function esperaAnexo(n=ficha.indice){
    return !!(casa.requerAnexo?.includes(n+1)&&livro.variantes[ctx.variante]?.tardia&&typeof ctx.anexo==='function'&&!ctx.anexo());
  }
  function falta(n){
    return typeof ctx.capitulo==='function'?Math.max(0,Number(casa.minimo?.[n]||0)-Number(ctx.capitulo()||0)):0;
  }
  function marcos(){
    if(esperaAnexo())return 100;
    if(typeof ctx.capitulo!=='function')return 0;
    return Math.max(0,Number(casa.minimo?.[ficha.indice]||0)-Number(ctx.capitulo()||0));
  }
  function bot(acao,t,classe='',des=false){return '<button type="button" data-a="'+acao+'" class="'+classe+'" '+(des?'disabled':'')+'>'+t+'</button>';}
  function inf(t){return '<p class="mi">'+escape(t)+'</p>';}
  function bloco(t){return '<p class="paper">'+escape(t)+'</p>';}
  function abas(){
    const itens=ficha.fim?[['ata','Parecer'],['arquivo','Histórico']]:[['campo','Pistas'],['ata','Parecer'],['arquivo','Histórico']];
    return itens.map(([id,t])=>bot(id,t,(etapa===id||(['fim','limite'].includes(etapa)&&id==='ata'))?'ativo':'',id==='ata'&&ficha.rascunho==null&&!ficha.fim)).join('');
  }
  function conclusao(x){
    const nomes={aberto:'Em aberto',rever:'Rever conclusão',hipotese:'Hipótese sem confronto',sustentado:'Conclusão sustentada',limite:'Limite demonstrado',pendente:'Decisão em aberto'};
    return '<div class="label">'+nomes[x.estado]+' · '+x.pontos+'/3</div>'+bloco(x.ressalva?.pontos?x.ressalva.duvida+' Verificação proposta — '+x.ressalva.proxima+'.':x.parecer)+(x.efeito?'<div class="retorno">'+escape(x.efeito)+'</div>':'');
  }
  function percurso(x){
    return inf([nomeOrigem(x.contextoNoite),x.angulo,x.perfil,x.rota?'Entrada pela via '+x.rota:'',x.confianca,x.par?.length?'Fontes citadas '+x.par.join(' + '):''].filter(Boolean).join(' · '))+
      (x.viaSustentada?inf('Conclusão pela via '+x.viaSustentada+(x.inedito?' · combinação inédita':'')):'')+
      (x.dicasRecebidas?inf('Dicas solicitadas · '+x.dicasRecebidas):'')+
      (x.limite?inf(x.limite):'')+
      (x.auxilio?inf(x.auxilio):'')+(x.fez?inf('Contribuição · '+x.fez):'')+(x.oficina?inf(x.oficina.modo+' · '+x.oficina.observacao):'');
  }
  function relatorio(x){return conclusao(x)+percurso(x);}
  function opcoes(card){
    return '<div class="stack">'+misturar([0,1,2],k+'|'+arquivo.seq).map(i=>bot('t'+i,escape(card.teses[i]),mao===i?'ativo':'')).join('')+'</div>';
  }
  // O parecer e suas fontes ficam no mesmo arquivo pessoal do Caderno.
  // O índice do ciclo é local. Os eventos do jogo não são gravados nem transmitidos aqui.
  let encerrarBalanco=null;
  function leiturasDoCiclo(hs){
    const notas=[];
    function observar(titulo,teste,explicar){
      const encontrados=hs.map((h,i)=>teste(h,i)?i:-1).filter(i=>i>=0);
      if(!encontrados.length)return;
      const i=encontrados.at(-1);
      notas.push({titulo,vezes:encontrados.length,i,texto:explicar(hs[i])});
    }
    observar('Certeza sem apoio suficiente',h=>h.confianca==='Com segurança'&&['hipotese','rever'].includes(h.estado)&&h.limite,
      h=>h.par.length<2?'Você assinou com segurança citando só uma origem. Que verificação independente poderia mudar sua resposta?':
      'Você assinou com segurança, mas o par deixou uma lacuna. '+h.limite);
    observar('Confiança e resultado',h=>h.confianca==='Com segurança'&&h.estado==='rever'&&!h.limite,
      ()=> 'Você declarou segurança e o confronto pediu revisão. Qual detalhe das fontes enfraquece sua leitura?');
    observar('Cautela',h=>h.estado==='limite',
      h=>'Você identificou o que faltava antes de concluir e propôs uma verificação. '+h.ressalva.proxima.replace(/[.]$/,'')+'.');
    observar('Mudança de hipótese',h=>h.revisao&&!h.ressalva,
      h=>h.estado==='sustentado'?'Você mudou sua leitura e sustentou a nova conclusão com '+h.par.join(' e ')+'. Qual das duas pistas fez diferença?':'Você trocou de hipótese. O novo parecer ainda precisa de revisão. O que enfraqueceu a primeira ideia?');
    observar('Persistência', (h,i)=>h.estado==='sustentado'&&(h.desvios>0||hs.slice(0,i).some(a=>a.partida===h.partida&&a.estado!=='sustentado')),
      h=>h.desvios?'Uma pista repetia a origem de outra. Você seguiu investigando até reunir um par válido.':'Você retomou uma questão que tinha ficado em aberto e conseguiu sustentar a conclusão.');
    observar('Decisão com uma única fonte',h=>h.estado==='hipotese'&&h.confianca!=='Com segurança'&&h.origens.length===1,
      h=>h.desvios?'A segunda consulta repetiu a primeira origem. Vale procurar quem observou o fato de outra posição.':'Você encerrou a busca na primeira fonte. Que indício poderia contrariá-la?');
    observar('Cruzamento de vias',h=>h.viaSustentada?.startsWith('Mista'),
      h=>'Você combinou a via '+h.viaSustentada.slice('Mista · '.length).toLowerCase().replace(' + ',' e a via ')+' para sustentar a mesma conclusão.');
    observar('Hipótese confirmada',h=>h.estado==='sustentado'&&!h.revisao,
      h=>'Você manteve a primeira leitura depois de conferir '+h.par.join(' e ')+'. Que evidência faria você mudar de ideia?');
    if(!notas.length&&hs.length)notas.push({titulo:'O que faltou?',i:hs.length-1,vezes:1,texto:'A última questão continua em aberto. Qual nova observação permitiria separar as hipóteses?'});
    return notas;
  }
  function abrirBalanco(eventos=[]){
    const d=w.document;
    if(!d?.body)return false;
    encerrarBalanco?.();
    const eventosJogo=(Array.isArray(eventos)?eventos:[]).filter(e=>e&&typeof e.titulo==='string'&&typeof e.texto==='string'&&e.texto.trim());
    const hs=(arquivo?.historico||[]).filter(h=>h.ciclo!=null&&h.ciclo===ficha?.ciclo&&h.partida>0&&h.partida<=menu.length&&!falta(h.partida-1)&&!esperaAnexo(h.partida-1));
    const reflexoes=leiturasDoCiclo(hs), principal=eventosJogo.find(e=>e.reflexao)||(!hs.length&&eventosJogo.at(-1));
    const foco=root?.activeElement||d.activeElement;
    const host=d.createElement('div');host.id='mosaico-balanco';
    const sr=host.attachShadow({mode:'open'});
    const btn=(ch,t)=>'<button type="button" data-ver="'+ch+'">'+escape(t)+'</button>';
    const detalhe=(t,s)=>'<small>'+escape(t)+'</small><p>'+escape(s)+'</p>';
    const sigla={costa:'A Casa da Costa',banco:'A Manhã do Carro-Forte',eco:'O Eco do Amanhã'}[livro.id];
    const abas=[['sintese','Análise'],['jogo','Partida'],['linha','Caderno']].filter(([k])=>k==='sintese'||(k==='jogo'?eventosJogo.length:hs.length));
    sr.innerHTML='<style>'+estiloBalanco+'</style><dialog aria-label="Minha investigação"><header><div><small>'+escape(sigla)+'</small><h1>Minha investigação</h1></div>'+btn('sair','Fechar')+'</header>'+
      (abas.length>1?'<nav aria-label="Rever investigação">'+abas.map(([ch,t])=>btn(ch,t)).join('')+'</nav>':'')+
      '<main tabindex="-1"></main></dialog>';
    const painel=sr.querySelector('dialog'),miolo=sr.querySelector('main');
    let indice=hs.length-1;
    function sintese(){
      const cont=(n,t)=>'<div><strong>'+n+'</strong> '+t+'</div>';
      return '<section class="visao">'+(principal?'<aside>'+detalhe(principal.titulo,principal.texto)+'</aside>':'')+
        (hs.length?'<div class="numeros">'+cont(hs.length,hs.length===1?'parecer':'pareceres')+
        cont(hs.filter(h=>h.estado==='sustentado').length,'com prova')+
        cont(hs.filter(h=>h.revisao&&!h.ressalva).length,'com mudança')+'</div>'+
        '<p class="nota">Esta análise não altera o placar.</p></section><section class="leituras">'+
        reflexoes.map(({titulo,texto,vezes,i},j)=>'<details '+(!j?'open':'')+'><summary>'+escape(titulo)+(vezes>1?' · '+vezes+' vezes':'')+'</summary><p>'+escape(texto)+'</p>'+btn('ver'+i,'Rever o parecer '+(i+1))+'</details>').join('')+'</section>':
        '<p class="nota">Nenhum parecer assinado no Caderno nesta partida. Ao investigar, registre uma hipótese e cite as fontes para comparar sua primeira leitura com a conclusão.</p></section>');
    }
    function passo(titulo,texto,tipo='',extra=''){
      const recolher=miolo.dataset.aba==='linha'&&tipo!=='ideia'&&w.matchMedia?.('(max-width:620px) and (max-height:740px)')?.matches;
      const item=recolher?'<details><summary><small>'+escape(titulo)+'</small></summary><p>'+escape(texto)+'</p></details>':detalhe(titulo,texto);
      return '<li class="'+tipo+'">'+item+extra+'</li>';
    }
    function linha(){
      const a=hs[indice],lista=a.fontes||[];
      const opcoes=hs.map((h,i)=>'<option value="'+i+'" '+(i===indice?'selected':'')+'>Parecer '+(i+1)+' de '+hs.length+' · Pergunta '+h.partida+'</option>').join('');
      let corpo='';
      for(let i=0;i<=lista.length;i++){
        if(i===a.aposConsulta&&a.hipotese)corpo+=passo('Minha hipótese'+(a.certezaInicial?' · '+a.certezaInicial:''),a.hipotese,'ideia');
        const l=lista[i];if(!l)continue;
        const citado=a.par.includes(l.chave)&&l.titulo!=='Pista inconclusiva';
        corpo+=passo([l.chave,l.titulo,l.recuperadaDe?'Recuperada':'',citado?'Citada':''].filter(Boolean).join(' · '),l.nota,citado?'prova':'');
      }
      const resultado={rever:'Rever conclusão',hipotese:'Prova insuficiente',sustentado:'Conclusão sustentada',limite:'Limite demonstrado',pendente:'Em aberto'}[a.estado];
      corpo+=passo([resultado,a.confianca].filter(Boolean).join(' · '),a.parecer,'ideia',
        (a.registro?.motivo?detalhe('Minha justificativa',a.registro.motivo):'')+detalhe('Consequência',a.efeito)+(a.limite?detalhe('O que faltou',a.limite):''));
      return '<div class="consulta"><select aria-label="Escolher parecer">'+opcoes+'</select><h2>'+escape(a.pergunta)+'</h2></div><ol>'+corpo+'</ol>';
    }
    function pintar(pagina){
      sr.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ver===pagina)));
      miolo.dataset.aba=pagina;
      miolo.innerHTML=pagina==='linha'&&hs.length?linha():pagina==='jogo'?'<h2>Linha do tempo da partida</h2><ol>'+eventosJogo.map(e=>passo(e.titulo,e.texto,e.reflexao?'ideia':'')).join('')+'</ol>':sintese();
      miolo.scrollTop=0;
    }
    function fechar(){
      if(!host.isConnected)return;
      encerrarBalanco=null;
      if(painel.open&&painel.close)painel.close();
      host.remove();
      if(foco?.isConnected)foco.focus?.({preventScroll:true});
    }
    sr.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){e.preventDefault();fechar();}});
    sr.addEventListener('change',e=>{
      if(e.target.tagName!=='SELECT')return;
      indice=e.target.selectedIndex;pintar('linha');miolo.querySelector('select').focus({preventScroll:true});
    });
    sr.addEventListener('click',e=>{
      e.stopPropagation();
      const b=e.target.closest('button[data-ver]');if(!b)return;
      const ch=b.dataset.ver;
      if(ch==='sair')return fechar();
      if(/^ver\d+$/.test(ch)){indice=Number(ch.slice(3));pintar('linha');}
      else pintar(ch);
      if(!b.isConnected)miolo.focus({preventScroll:true});
    });
    painel.addEventListener('cancel',fechar);
    pintar('sintese');
    (d.fullscreenElement||d.body).appendChild(host);
    encerrarBalanco=fechar;
    if(painel.showModal)painel.showModal();else painel.setAttribute('open','');
    return true;
  }
  const estiloBalanco=`
    :host{all:initial;--realce:${cor};--menta:#89e1cc;--mut:#bfd1db;--linha:#436375}
    *{box-sizing:border-box}
    dialog{padding:0;position:fixed;inset:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);margin:auto;z-index:2147483647;width:min(650px,96vw);width:min(650px,96vw,100vw - env(safe-area-inset-left) - env(safe-area-inset-right));max-width:none;max-height:94vh;max-height:min(96dvh,100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom));background:radial-gradient(ellipse at top right,#254457,transparent 56%),linear-gradient(156deg,#162d3a,#09141f 80%);color:#f8f4ea;border:1px solid #637f8b;border-radius:20px;box-shadow:0 30px 90px #01060b99;font:16px/1.42 system-ui,sans-serif;color-scheme:dark;overflow:auto;overflow-wrap:anywhere}
    dialog[open]{display:flex;flex-direction:column}dialog::backdrop{background:#030b14db;backdrop-filter:blur(6px)}
    header,nav,.numeros{display:flex;align-items:center;gap:8px;flex-shrink:0}
    header{justify-content:space-between;padding:14px 20px 12px}
    h1,h2{font:600 26px/1.15 Georgia,serif;margin:3px 0}h2{font-size:21px;margin:9px 0}
    small{display:block;color:var(--realce);font:700 12px/1.36 system-ui,sans-serif;letter-spacing:.8px;text-transform:uppercase}
    button,select,summary{cursor:pointer;min-height:44px;min-width:44px;font:600 15px/1.3 system-ui,sans-serif;padding:9px 10px;touch-action:manipulation}
    button,select{color:#f8fafb;background:linear-gradient(#345366,#1b3344);border:1px solid #63808e;border-radius:10px;box-shadow:0 3px #060f16}
    summary{display:flex;align-items:center;gap:10px;color:var(--menta);padding:7px 2px;list-style:none}
    summary::-webkit-details-marker{display:none}summary:before{content:"";flex:0 0 .45em;height:.45em;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(-45deg)}details[open]>summary:before{transform:rotate(45deg)}
    button:hover,summary:hover{filter:brightness(1.15)}
    :focus-visible{outline:3px solid var(--realce);outline-offset:2px}
    nav{padding:0 20px 12px;border-bottom:1px solid var(--linha)}
    nav button{flex:1;padding:7px 3px}nav [aria-pressed=true]{background:#0a1b28;color:var(--realce);border-color:var(--realce);box-shadow:inset 0 -3px var(--realce)}
    select{width:100%;padding:6px 8px}option{background:#152b3b}
    main{padding:16px 20px 18px;overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;outline:none!important}
    p{margin:4px 0 8px}aside{padding:11px 14px 5px;background:#0817208a;border-radius:2px 12px 12px 2px;border-left:3px solid var(--realce);margin-bottom:10px}
    .numeros{gap:0;padding:6px 0}.numeros div{flex:1;border-left:1px solid var(--linha);text-align:center;font-size:14px;color:var(--mut);font-weight:500}.numeros div:first-child{border:0}
    strong{display:block;color:var(--realce);font:600 32px/1.1 Georgia,serif}
    .nota{font-size:14px;color:var(--mut);margin:8px 0 12px}
    .leituras details{border-top:1px solid var(--linha)}.leituras details[open]{padding-bottom:12px}details p{margin-top:0}
    .leituras details:last-child[open]{padding-bottom:2px}
    ol{list-style:none;margin:14px 0 0;padding:0}
    li{padding:0 0 8px 24px;position:relative;break-inside:avoid}
    li:before{content:'';position:absolute;width:10px;height:10px;background:#a8bfce;border:3px solid #101e28;border-radius:50%;top:1px;left:1px;box-shadow:0 0 0 1px #517283;z-index:1}
    li:not(:last-child):after{content:'';position:absolute;top:12px;bottom:-6px;left:8px;width:2px;background:var(--linha)}
    li.ideia:before{background:var(--realce)}li.prova:before{background:var(--menta)}li.prova small{color:var(--menta)}
    li:last-child{padding-bottom:0}li p:last-child{margin-bottom:0}li:has(details):before{top:14px}
    @media(max-width:460px),(max-height:540px){
      header{padding:8px 12px}nav{padding:0 12px 9px;gap:6px}main{padding:10px 13px 14px}
      h1{font-size:21px}h2{font-size:19px}small{font-size:11px;letter-spacing:.6px}
      nav button{font-size:14px}aside{padding:9px 11px 2px}
      li{padding-left:25px}li p{margin:3px 0 7px}ol{margin-top:10px}
    }
    @media(max-width:360px),(max-height:680px){
      header{padding:6px 10px}header small{font-size:10px}h1{font-size:18px}h2{font-size:17px;margin:6px 0}
      nav{padding:0 10px 8px}main{padding:8px 10px 10px;font-size:15px;line-height:1.34}
      .numeros{padding:2px 0}.numeros div{font-size:12px}strong{font-size:25px}
      .nota{margin:6px 0 8px}.leituras details[open]{padding-bottom:8px}aside{margin-bottom:6px;padding:7px 10px 1px}
      li{padding-bottom:5px}li:has(details:not([open])){padding-bottom:0}ol{margin-top:6px}
    }
    @media(max-height:540px) and (min-width:680px){
      dialog{width:min(96vw,940px);width:min(96vw,940px,100vw - env(safe-area-inset-left) - env(safe-area-inset-right))}
      header{padding:6px 14px}header small{display:none}nav{position:absolute;right:101px;top:6px;padding:0;border:0}nav button{min-width:85px}
      main{border-top:1px solid var(--linha);padding:10px 14px}
      main[data-aba=sintese]:has(.leituras){display:grid;grid-template-columns:2fr 3fr;gap:22px}
      .leituras details:first-child{border-top:0}
      .consulta{display:grid;grid-template-columns:245px 1fr;gap:16px;align-items:center;margin-bottom:10px}
      ol:has(li:nth-child(3)){columns:2;column-gap:28px}
    }`;

  function historico(){
    return '<h2>Memória do caso</h2>'+painelSerie()+(arquivo.esboco?'<details><summary>Anotações da edição anterior</summary>'+arquivo.esboco.map(bloco).join('')+'</details>':'')+inf('Neste aparelho · '+arquivo.seq+(arquivo.seq===1?' parecer':' pareceres')+' · '+arquivo.pares.length+(arquivo.pares.length===1?' par de rotas.':' pares de rotas distintos.') )+
    (!arquivo.historico.length?bloco('Seu primeiro parecer ficará aqui. Você pode consultar os anteriores sem gastar uma ação.'):
    arquivo.historico.slice().reverse().map(x=>'<details><summary>'+escape([x.partida,nomeOrigem(x.contextoNoite),x.pergunta].filter(Boolean).join(' · '))+'</summary>'+relatorio(x)+
    (x.relato?inf(x.angulo+' · '+x.relato):'')+(x.registro?.ponte?inf('Relação com outra pergunta · '+x.registro.ponte):'')+
    inf('Primeira leitura · '+x.hipotese)+inf((x.revisao?'Revisão · ':'')+x.acoes+' ações · '+x.desvios+' desvios')+(x.registro?.lembranca?inf('Antes de investigar · '+x.registro.lembranca):'')+(x.registro?.motivo?inf('Justificativa · '+x.registro.motivo):'')+(x.registro?.valor?inf('Defendi · '+x.registro.valor):'')+x.fontes.map(l=>bloco((l.recuperadaDe?'Recuperada · ':'')+l.chave+' · '+(l.titulo?l.titulo+' · ':'')+l.nota)).join('')+'</details>').join(''))+
    '<div class="arquivo-acoes">'+bot('balanco','Minha investigação','sec')+bot('campo',ficha.fim?'Voltar ao parecer':'Voltar à pergunta','prim')+bot('baixar','Salvar histórico em JSON','sec')+'</div>';
  }
  // Cada mediador quer preservar algo. Muda a ordem da consulta, nunca o fato.
  const interesses={
    costa:[['A responsável pela casa','“Se essa história circular, alguém pode perder uma casa. Mostre primeiro o que foi visto.”'],
    ['O encarregado do inventário','“Preciso entregar o inventário hoje. O que é possível registrar sem adivinhar?”'],
    ['A vizinha','“Conheço essa rotina há anos. Tenho medo de tomar o costume por prova.”']],
    banco:[['A responsável pela remessa','“A agência espera uma resposta rápida. Quanto desta história posso confirmar?”'],
    ['O conferente','“Assino pelo que contei. Quero entender o que passou pelo controle.”'],
    ['A representante da equipe','“Um erro no relatório pode custar um emprego. Qual hipótese ainda cabe?”']],
    eco:[['A guardiã do acervo','“Eu prometi preservar as lembranças. Investigue sem abrir o conteúdo pessoal.”'],
    ['O supervisor de turno','“Preciso restabelecer a operação. Qual etapa já está comprovada?”'],
    ['A representante da equipe','“Conheço quem trabalha aqui. Não quero que minha confiança substitua o registro.”']]
  };
  // Um relato orienta a busca. A fonte só entra na ata depois de consultada.
  function contatoInicial(papel){
    const grupos=[
      ['investigador','observadora','jardineiro','eletricista','barqueiro','chefe_de_cozinha','tecnico','limpeza','seguranca_veiculo','transportador','seguranca_interno','arquiteta','documentarista','curador','zeladora','almoxarife','engenheira'],
      ['herdeira','residente','jornalista','governanta','enfermeira','medico','caixa_veterano','cliente_cofre','padeiro','farmaceutica','caixa_novato','filho','advogada','medica','investidora'],
      ['policial','tabeliao','advogado','auditora','operadora','gerente','subgerente','estagiaria','diretora','notaria']
    ];
    const n=grupos.findIndex(g=>g.includes(papel));
    return n<0?hash(papel)%3:n;
  }
  function orientacao(){
    const p=perspectiva();
    const detalhe=['Antes de ampliar uma imagem, posso conferir de onde ela veio.',
      'Prefiro que você ouça a outra versão antes de tirar uma conclusão.',
      'Posso comparar as duas primeiras fontes para você.'][p.tipo];
    return '<div class="fala"><strong>'+escape(p.nome)+'</strong> · “'+escape(p.fala)+'”'+
      (ficha.primeira===p.via?'<small>'+escape(detalhe)+'</small>':'')+'</div>';
  }
  function perspectiva(){
    const tipo=ficha.olhar??0;
    const p=interesses[livro.id][[1,2,0][tipo]];
    const d=dados(),a=d.olhares;
    const via=tipo===2?2+((ficha.indice+Math.floor((ficha.visitas||0)/3))%2):tipo;
    const fala=tipo===2?'Recebi um pedido de verificação. '+d.duvidas[(ficha.indice+Math.floor((ficha.visitas||0)/3))%2]:a[2*tipo];
    const acao=tipo===2?(via===2?'Conferir a sequência':'Reproduzir a cena'):a[2*tipo+1];
    return {tipo,nome:p[0],frase:p[1],fala,acao,via};
  }
  function voz(inicio=false){
    const p=perspectiva(),f=ficha;
    const info=[
      'Se começar pelo vestígio indicado, você poderá examinar a procedência de um possível desvio antes de gastar outra ação.',
      'Se ouvir o relato e registrar uma primeira hipótese com ressalva, a pessoa aceita uma segunda conversa sem custo.',
      'Se começar pela verificação pedida, poderá conferir o alcance de um par de pistas antes de assinar.'
    ][p.tipo];
    const pode=inicio&&!origens().length;
    const tipo=['indício','relato','pedido'][p.tipo];
    const chamada=f.visitas?'Novo '+tipo:p.tipo===1?'Ouvir relato':'Ver '+tipo;
    return '<details class="voz" data-consulta="contato"><summary><span>'+chamada+'</span><span class="nome-contato"> · '+escape(p.nome)+'</span></summary>'+
      bloco(p.frase)+bloco('“'+p.fala+'”')+inf(info)+
      (pode?bot('pedido',escape(p.acao)+' · 1 ação','sec'):'')+'</details>';
  }
  function vantagem(){
    const p=perspectiva(),f=ficha;
    if(f.primeira!==p.via||f.rascunho==null||f.fim)return '';
    const titulo=['Rastrear a cópia','Ouvir em reservado','Conferir o alcance'][p.tipo];
    let acao='';
    if(p.tipo===0){
      if(f.leads.some(l=>l.eco&&l.origem===0))return '';
      acao=f.antecipou?bloco(dados().ramos[0][3])+inf('A mesma origem não pode ser contada outra vez.'):
        bot('amostra','Verificar “'+escape(dados().ramos[0][2])+'” sem gastar uma ação','sec');
    }else if(p.tipo===1){
      if(f.antes!=='Com ressalva'||origens().includes(5))return '';
      acao=bot('conversa',escape(dados().ramos[1][0])+' · sem custo','sec');
    }else{
      const outra=origens().filter(x=>x<4&&x!==p.via);
      if(!outra.length)return '';
      acao=outra.map(n=>bloco(chave(p.via)+' + '+chave(n)+' · '+(fragilidade([p.via,n])||'Essas duas fontes cobrem aspectos complementares.'))).join('');
    }
    return '<details class="oficio" '+(f.antecipou?'open':'')+'><summary>'+escape(titulo)+'</summary>'+inf(p.nome+' · '+titulo.toLowerCase())+acao+'</details>';
  }
  function usarVoz(a){
    const p=perspectiva(),f=ficha;
    if(a==='pedido'&&!origens().length){face=p.via;lancar(p.via);return;}
    if(!vantagem())return;
    if(a==='amostra'&&p.tipo===0){f.antecipou=true;f.ajuda='Procedência examinada';}
    if(a==='conversa'&&p.tipo===1){
      f.ajuda='Segunda conversa em reservado';f.extra=(f.extra||0)+1;lancar(5);
      status='A testemunha aceitou retomar a conversa. Você manteve o saldo de consultas.';
    }
    salvar();
  }
  function origemDaNoite(o=ctx){
    return livro.id==='banco'&&o.modo==='noite'?
      (o.contextoNoite==='continuacao'||(!o.contextoNoite&&o.anterior?.parecer)?'continuacao':'avulsa'):'';
  }
  function nomeOrigem(x){
    return x==='continuacao'?'Continuação da manhã':x==='avulsa'?'Partida avulsa':'';
  }
  // Selecionar um par fraco não basta. É preciso reconhecer o que ficou
  // sem resposta e propor uma observação que separe as duas possibilidades.
  function exame(){
    const f=ficha,o=origens(),d=dados();
    if(o.some(a=>o.some(b=>serve(a,b))))return null;
    const par=f.par.slice().sort((a,b)=>a-b);
    if(!par.length||par.some(i=>i>=4||!o.includes(i))||par.length!==o.length)return null;
    const copia=par.length===1&&f.leads.some(l=>l.eco&&l.origem===par[0]);
    const fracos=Object.keys(livro.limites[casa.banco][f.indice+1]).sort();
    const ix=fracos.indexOf(par.join(''));
    if(!copia&&ix<0)return null;
    const falhas=copia?['A nova consulta confirma o fato por outro caminho ou depende do primeiro registro?',
      'Qual das duas fontes independentes deve ter prioridade?']:d.duvidas;
    const [a,b]=par;
    const testes=[d.ramos[a][0],d.ramos[a][2],d.ramos[b??((a+1)%4)][2]];
    return {copia,esperada:copia?0:ix,falhas,testes,chave:par.join('')};
  }
  function suspender(){
    const x=exame(),f=ficha;
    const entregar=f.possivel!==undefined&&f.teste!==undefined&&x&&x.chave===f.examinar;
    const grupo=(lista,ch,marca)=>'<div class="stack">'+misturar(lista.map((_,i)=>i),k+arquivo.seq+ch+f.indice)
      .map(n=>bot(ch+n,escape(lista[n]),marca===n?'ativo':'')).join('')+'</div>';
    const revisar='<details data-consulta="provas"><summary>Rever pistas ('+f.leads.length+')</summary>'+notas()+'</details>';
    const pausa=bot('abster','Deixar em aberto sem pontuar','sec');
    if(!x)return '<section class="lado-ata"><h3>O que ainda falta provar?</h3>'+notas()+'</section>'+
      '<section class="lado-controle">'+inf('Para demonstrar um limite, cite as duas pistas que consultou ou indique uma origem e o desvio que investigou. Considere todas as provas disponíveis.')+
      pausa+'<div class="pills">'+bot('ata','Voltar ao parecer')+bot('campo','Buscar provas')+'</div></section>';
    return '<section class="lado-ata">'+revisar+'<h3>Qual dúvida permanece?</h3>'+grupo(x.falhas,'h',f.possivel)+'</section>'+
      '<section class="lado-controle"><h3>Que verificação você pediria?</h3>'+grupo(x.testes,'j',f.teste)+
      '<div class="assinar">'+bot('limitar','Assinar com ressalva','prim',!entregar)+pausa+'</div></section>';
  }
  function concluirLimite(semProposta){
    if(ficha.fim||ficha.rascunho===null||bloqueio)return;
    const f=ficha,x=exame();
    if(!semProposta&&(!x||f.examinar!==x.chave||!x.falhas[f.possivel]||!x.testes[f.teste]))return;
    f.ressalva={pontos:0,duvida:'',proxima:'',retorno:'Você pode reabrir esta pergunta quando quiser.'};
    if(!semProposta){
      const acertou=f.possivel===x.esperada&&f.teste===0;
      f.ressalva={
        pontos:acertou?(x.copia?1:2):0,duvida:x.falhas[f.possivel],proxima:x.testes[f.teste],
        retorno:acertou?'A verificação proposta pode separar as explicações. A decisão continua em aberto.':
          'Confira o que as fontes já demonstram. Uma verificação independente seria “'+x.testes[0]+'”.'
      };
    }
    f.decisao=3;f.confianca='Em aberto';gravarAta();etapa='fim';
  }
  function recuperarLista(){
    if(ficha.fim||!origens().length)return [];
    const d=dados(),encontradas=new Map(),entradas=[...d.obs,...d.ramos.map(x=>x[1])];
    for(const h of arquivo.historico.slice().reverse()){
      if(h.partida!==ficha.indice+1||h.pergunta!==d.q)continue;
      for(const l of h.fontes||[]){
        const i=entradas.findIndex((t,j)=>t===l.nota&&chave(j)===l.chave);
        if(i<0||origens().includes(i)||encontradas.has(i)||l.titulo==='Pista inconclusiva')continue;
        if(i>=4&&!origens().includes(i-4))continue;
        encontradas.set(i,{...l,i,de:h.hora});
      }
    }
    return [...encontradas.values()];
  }
  function recuperar(i){
    const lista=recuperarLista();
    const a=i===undefined?lista[0]:lista.find(l=>l.i===i);
    if(!a)return;
    ficha.reuso=true;
    ficha.leads.push({origem:a.i,texto:a.nota,hora:Date.now(),arquivo:true,de:a.de});
    explorar(ficha.indice,[rotas[a.i%4]]);
    ficha.foco=a.i%4;status='Fonte '+a.chave+' recuperada sem gastar uma ação.';painel=1;salvar();
  }
  function recuperarOpcoes(){
    const lista=recuperarLista();
    if(!lista.length)return '';
    return '<details class="oficio"><summary>Retomar provas anteriores · '+lista.length+'</summary>'+
      inf('Sem gasto de ações. As diligências voltam a ficar disponíveis depois da fonte inicial.')+
      lista.map((a,j)=>bot(j?'y'+a.i:'trazer',escape(a.chave+' · '+tituloFonte(a.i)),'sec')).join('')+'</details>';
  }
  // Uma nota de outra pergunta orienta a investigação, sem virar prova nova.
  const temas={
    costa:{casa:[[1,2,10],[3,11,14,15],[4,5,12,13],[6,7,8,9]],imp:[[1,3,5,13,14],[2,6,10,11],[4,7,8,9],[12,15]]},
    banco:{manha:[[1,3,5,6,9,15],[2,4,7,8],[10,11,12,13,14]],captura:[[1,3,4,5,9,12,14,15],[2,8,11,13],[6,7,10]],imp:[[1,2,3,4,5,6,15],[7,8,9,10,11],[12,13,14]]},
    eco:{eco:[[1,7,8,11,12,15],[2,3,6,9],[4,5,10,13,14]]}
  };
  function comparar(){
    const f=ficha;
    const tema=temas[livro.id][casa.banco].find(t=>t.includes(f.indice+1));
    const h=arquivo.historico.slice().reverse().find(x=>x.partida!==f.indice+1&&tema?.includes(x.partida)&&
      x.fontes?.length&&!falta(x.partida-1)&&!esperaAnexo(x.partida-1));
    if(!h)return '';
    const nota=h.fontes.find(x=>x.titulo!=='Pista inconclusiva');
    if(!nota)return '';
    return '<details class="oficio"><summary>Comparar com a pergunta '+h.partida+'</summary>'+bloco(h.pergunta)+
      inf(nota.chave+' · '+nota.nota)+inf('Use essa observação para orientar a busca. Ela pertence a outra pergunta.')+
      diario('ponte','Que relação você percebeu?')+'</details>';
  }
  function pendencia(){
    const f=ficha;
    if(!f.fim||!f.ressalva?.pontos||marcos())return null;
    const d=dados();
    const i=d.ramos.findIndex(x=>x[0]===f.ressalva.proxima);
    if(i<0||!f.par.includes(i)||!f.leads.some(l=>!l.eco&&l.origem===i&&l.texto===d.obs[i]))return null;
    return {i,rotulo:d.ramos[i][0],indice:f.indice,hora:arquivo.historico.at(-1)?.hora};
  }
  function retomarVerificacao(){
    const pedido=pendencia();
    if(!pedido)return;
    // A fonte inicial mantém sua procedência. Só a checagem nova custa uma ação.
    nova(pedido.indice);
    const i=pedido.i;
    ficha.leads.push({origem:i,texto:dados().obs[i],hora:Date.now(),arquivo:true,de:pedido.hora});
    ficha.reuso=true;
    lancar(i+4);
    ficha.primeira=ficha.foco=i;
    status='Você retomou a pista '+chave(i)+' e fez a verificação pedida. A ressalva original continua no Histórico.';
    salvar();
  }
  function placarVias(p,i){
    return p.exploradas.length+'/4 exploradas · '+p.sustentadas.length+'/4 comprovadas · '+p.mistas.length+'/'+matriz(i).length+' mistas';
  }
  function percursoNovo(){
    const i=ficha.indice,p=progressoVias(i);
    if(!p.exploradas.length||marcos())return '';
    const ultima=arquivo.historico.slice().reverse().find(x=>x.partida===i+1);
    const falta=rotas.filter(r=>!p.sustentadas.includes(r));
    const alvo=falta.find(r=>!p.exploradas.includes(r))||falta.find(r=>r!==ultima?.rota)||falta[0];
    const convite=ultima?.ressalva?.pontos?'Ficou uma verificação em aberto · '+ultima.ressalva.proxima+'.':
      alvo?'Experimente a via '+alvo+' e confira a pista com uma diligência própria.':
      p.mistas.length<matriz(i).length?'Você já concluiu pelas quatro vias. Experimente uma combinação mista inédita.':
      'Você já concluiu pelas quatro vias e encontrou todas as combinações desta pergunta.';
    return inf(convite)+'<details class="oficio"><summary>'+placarVias(p,i)+'</summary>'+
      inf('Exploradas · '+p.exploradas.join(', '))+
      inf('Ainda não exploradas · '+(rotas.filter(r=>!p.exploradas.includes(r)).join(', ')||'nenhuma'))+
      inf('Comprovadas com diligência própria · '+(p.sustentadas.join(', ')||'nenhuma'))+
      inf('Combinações mistas · '+(p.mistas.join(' • ')||'nenhuma'))+'</details>';
  }
  function pedirDica(){
    const h=arquivo.historico.at(-1);
    if(etapa!=='fim'||!ficha.fim||marcos()||h?.entrada!==ficha.abriu||
      !['hipotese','rever'].includes(resumo().estado)||(ficha.dicasRecebidas||0)>=2)return;
    h.dicasRecebidas=ficha.dicasRecebidas=(ficha.dicasRecebidas||0)+1;
    salvar();
  }
  function pistasDeRevisao(x,c){
    if(marcos())return '';
    const nivel=x.dicasRecebidas;
    const via=ficha.par[0]%4;
    const outra=[0,1,2,3].find(i=>!origens().includes(i))??((via+1)%4);
    const pista=x.estado==='hipotese'&&ficha.par.length===1&&ficha.leads.some(l=>l.eco&&l.origem===via)?
      'O desvio repete a primeira origem. Quem poderia confirmar o fato sem depender dela?':
      ['O que o vestígio mostra diretamente? O que foi apenas presumido?',
       'Separe o que a pessoa viu do que deduziu ou ouviu de alguém.',
       'Reconstrua a ordem dos fatos. Que parte da hipótese depende de um salto nessa sequência?',
       'Qual detalhe da cena pode mudar o resultado se você repetir o teste?'][via];
    const alvo=x.limite&&!origens().includes(via+4)?via:outra;
    return (nivel?bloco(pista):'')+(nivel===2?
      inf('Na próxima tentativa, investigue pela via '+rotas[alvo]+' e peça “'+c.ramos[alvo][0]+'”. Qual hipótese essa verificação pode derrubar?'):
      bot('dica',nivel?'Sugerir uma verificação':'Pedir uma dica','sec'));
  }

  function certeza(){
    return '<div class="pills confianca" role="group" aria-label="Confiança na primeira leitura">'+['Com ressalva','Com segurança'].map((x,i)=>bot('g'+i,x,ficha.antes===x?'ativo':'')).join('')+'</div>';
  }
  const recursos=['Mapear as diligências','Contestar minha hipótese','Rastrear a procedência','Recuperar uma consulta','Protocolar minuta'];
  const ajuda=['Veja as quatro verificações possíveis antes de escolher onde gastar sua próxima ação.',
    'Registre uma explicação rival e abra uma verificação independente da primeira pista sem consumir outra ação.',
    'Identifique os registros derivados e confira o alcance do par antes de assinar.',
    'Reconstrua a ordem de consulta e recupere o custo de um desvio.',
    'Registre a primeira versão e reserve uma consulta adicional para a retificação.'];
  function diario(id,legenda,contexto=''){
    return '<details class="anotar" data-consulta="'+id+'"><summary>'+escape(legenda)+'</summary>'+contexto+'<label class="mi">Anotação opcional neste aparelho<textarea data-nota="'+id+'" rows="2" maxlength="240" placeholder="Escreva aqui…">'+escape(ficha.diario?.[id]||'')+'</textarea></label></details>';
  }
  function escrever(e){
    const n=e.target?.dataset?.nota;
    if(!ficha||!['lembranca','motivo','interesse','clareza','participacao','proxima','valor','ponte'].includes(n))return;
    const val=String(e.target.value||'').slice(0,240);
    if(ficha.fim){
      const ultima=arquivo.historico.at(-1);
      if(ultima?.entrada!==ficha.abriu)return;
      (ultima.registro??={})[n]=val;
    }
    (ficha.diario??={})[n]=val;salvar();
  }
  function introducao(){
    const novo=percursoNovo();
    return '<div class="preparar">'+diario('lembranca',novo?'Vias e notas':'Notas',novo+inf('O que lembra?'))+
      bot('escolher','Outra pergunta','sec')+'</div>';
  }
  function painelSerie(){
    const progresso=menu.map((_,i)=>progressoVias(i));
    const cont=rotas.map(r=>progresso.filter(p=>p.sustentadas.includes(r)).length);
    return '<div class="curso"><strong>'+Object.keys(arquivo.validas||{}).length+' de 15</strong> dúvidas sustentadas neste caso'+
      '<div class="faixa">'+progresso.map((p,i)=>'<i class="'+(arquivo.validas?.[i]?'sim':p.exploradas.length?'talvez':'')+'"></i>').join('')+'</div></div>'+
      (arquivo.pares.length?inf('Vias comprovadas · '+rotas.map((v,i)=>v+' '+cont[i]).join(' · ')+' · Mistas '+progresso.reduce((n,p)=>n+p.mistas.length,0)):'');
  }
  function escolher(){
    return '<h2>O mesmo caso, outra pergunta</h2>'+painelSerie()+inf('Reabra uma pergunta para experimentar outra via. Uma pista e sua diligência comprovam uma via. Duas pistas de vias diferentes podem formar uma combinação mista.')+
      '<div class="stack perguntas">'+menu.map((l,i)=>{
        const cap=falta(i),t=esperaAnexo(i);
        const texto=cap?'A partir do capítulo '+casa.minimo[i]:t?'Aguardando o termo da tarde':l[0].replace(/\{(\w+)\}/g,(_,n)=>livro.variantes[ctx.variante]?.[n]||'…');
        const p=progressoVias(i);
        const progresso=cap||t?'':(arquivo.validas?.[i]?' · ✓':'')+(p.exploradas.length?'<br><small>'+placarVias(p,i)+'</small>':'');
        return bot('q'+i,'<b>'+String(i+1).padStart(2,'0')+'</b> '+escape(texto)+progresso,i===ficha.indice?'ativo':'',!!(cap||t));
      }).join('')+'</div>'+bot('campo','Voltar','sec');
  }
  function contribuicao(){
    const f=ficha;
    if(f.papel===0)return dados().ramos.map((r,i)=>bloco(rotas[i]+' · '+r[0])).join('');
    if(f.papel===1)return bloco('Leitura rival · '+dados().teses[f.rival]);
    if(f.papel===2)return f.leads.map(l=>inf(chave(l.origem)+' · '+(l.arquivo?'Recuperada · ':'')+(l.eco?'derivada, sem nova origem':tituloFonte(l.origem)))).join('');
    if(f.papel===3)return bloco('Ordem de abertura · '+f.operacoes.join(' → '))+inf('Um desvio foi recuperado. O histórico conserva o custo.');
    return bloco('Minuta · '+f.provisorio)+inf('Uma consulta ficou reservada para revisão.');
  }
  function contribuir(){
    const f=ficha, papel=f.papel;

    let acao=bot('papel',recursos[papel],'sec',papel===3&&!f.desvios);
    if(papel===1){
      const reserva=(f.primeira??0)+4;
      acao=origens().includes(reserva)?inf('A verificação independente já foi feita.'):
        '<div class="stack">'+misturar([0,1,2].filter(i=>i!==f.rascunho),k+f.indice).map(i=>bot('b'+i,escape(dados().teses[i]))).join('')+'</div>';
    }
    return '<details class="oficio" '+(f.usou&&f.mostrar?'open':'')+'><summary>'+(f.usou?'Contribuição registrada':recursos[papel])+'</summary>'+
      inf(funcoes[papel]+' · '+ajuda[papel])+(f.usou?contribuicao():acao)+'</details>'+
      recuperarOpcoes()+comparar();
  }
  function especial(rival){
    const f=ficha;
    if(f.usou||f.rascunho===null||f.fim)return;
    if(f.papel===1){
      if(![0,1,2].includes(rival)||rival===f.rascunho||origens().includes(f.primeira+4))return;
      f.rival=rival;f.extra=(f.extra||0)+1;lancar(f.primeira+4);
    }else if(f.papel===3){
      if(!f.desvios)return;
      f.extra=(f.extra||0)+1;
    }else if(f.papel===4){f.provisorio=dados().teses[f.rascunho];f.extra=(f.extra||0)+1;}
    f.usou=recursos[f.papel];f.mostrar=true;
    status=funcoes[f.papel]+' · '+f.usou;salvar();
  }
  function depois(){
    const p=perspectiva();
    const valores={
      costa:[['Conservar o nome em sigilo','Dar acesso ao inventário'],['Manter o quarto como está','Ouvir quem precisa dele'],['Informar a família agora','Aguardar nova vistoria']],
      banco:[['Avisar a equipe agora','Aguardar a auditoria'],['Preservar a identidade','Ouvir o responsável em separado'],['Priorizar a restituição','Reconstituir primeiro a operação']],
      eco:[['Preservar o sigilo da lembrança','Pedir consentimento para o exame'],['Reabrir a torre','Concluir a perícia antes'],['Informar a equipe','Ouvir a pessoa afetada primeiro']]
    }[livro.id][(ficha.indice+ficha.olhar)%3];
    const escala=(id,t)=>'<label>'+t+'<select data-nota="'+id+'"><option value="">—</option>'+[1,2,3,4,5].map(x=>'<option '+(String(x)===ficha.diario?.[id]?'selected':'')+'>'+x+'</option>').join('')+'</select></label>';
    return '<details class="opinar"><summary>Avaliar a partida</summary>'+bloco(p.frase)+
      '<label>Que prioridade você defenderia?<select data-nota="valor"><option value="">Deixar em aberto</option>'+valores.map(x=>'<option '+(ficha.diario?.valor===x?'selected':'')+'>'+escape(x)+'</option>').join('')+'</select></label>'+inf('O debate é facultativo e não muda os pontos.')+
      inf('Sua avaliação é opcional e fica neste aparelho. De 1 (pouco) a 5 (muito).')+
      escala('clareza','Entendi as consequências')+escala('participacao','Minha ação fez diferença')+escala('interesse','Quero voltar ao caso')+
      diario('proxima','O que tentaria de outro jeito?')+'</details>';
  }
  function exportar(){
    if(!w.Blob||!w.URL?.createObjectURL){status='O navegador não permite baixar o histórico aqui.';desenhar();return;}
    const dados={jogo:livro.id,modalidade:ctx.modo,versao:3,contextoNoite:origemDaNoite(),pareceres:arquivo.historico};
    const a=w.document.createElement('a');
    a.href=w.URL.createObjectURL(new w.Blob([JSON.stringify(dados,null,2)],{type:'application/json'}));
    a.download='MOSAICO-'+livro.id+'-'+ctx.modo+'.json';a.click();
    setTimeout(()=>w.URL.revokeObjectURL(a.href),15000);
  }

  function modelo(){
    const i=face, tipo=casa.banco==='casa'&&ficha.indice===0?'convites':livro.id;
    const rot=acesso2D?0:i*-90;
    const vistas=[0,1,2,3].map(j=>'<div class="lado l'+j+(i===j?' atual':'')+'" aria-hidden="true"><b>'+(tipo==='convites'?['Canhotos','Portaria','Escala','Conferência'][j]:casa.vistas[j])+'</b><div class="arte '+tipo+' a'+j+'"><i></i><i></i><i></i><i></i></div><small>'+('0'+(j+1))+' / 04</small></div>').join('');
    const v3='<div class="scene '+(acesso2D?'plano':'')+'"><div class="obj" style="--graus:'+rot+'deg;--lado:'+i+'">'+vistas+'</div></div>';
    const olhou=origens().includes(i);
    return '<div class="insp"><div class="vistas">'+bot('prev','‹','flecha')+v3+bot('next','›','flecha')+'</div>'+
      '<div class="stack">'+bot('plano',acesso2D?'Girar em 3D':'Vistas em 2D','alt')+
      '<div class="label">'+fonte[i]+'</div>'+
      '<p>'+escape(tipo==='convites'?['Inspecione os canhotos do portão.','Pergunte a quem conferiu os convites.','Compare as chegadas com o turno da equipe.','Separe os originais das cópias da cozinha.'][i]:casa.gestos[i])+'</p>'+bot('p'+i,olhou?'Ver fonte '+chave(i):'Consultar · 1 ação','prim',!olhou&&!pontosLivres())+'</div></div>'+(origens().length?'':vias());
  }
  function vias(){
    const i=face;
    return '<div class="pills vias">'+rotas.map((t,j)=>bot('f'+j,(origens().includes(j)?'✓ ':'')+t,i===j?'ativo':'')).join('')+'</div>';
  }
  // Uma só origem. Mudar o ângulo, remover a capa ou voltar na linha do tempo
  // nunca conta como outra testemunha. O texto dá a mesma leitura na vista 2D.
  function bancada(){
    const n=ficha.indice, b=casa.banco;
    if(!origens().length)return '';
    if(b==='casa' && n===0){
      return '<details class="bancada"><summary>Ver canhotos</summary><div class="mesa"><div class="arte convites a0" aria-hidden="true"><i></i><i></i><i></i><i></i></div><strong>'+escape(ficha.pos?'Crachás da equipe em separado':'Três pares de canhotos')+'</strong></div><div class="pills">'+bot('z0','Frente')+bot('z1','Verso')+'</div></details>';
    }
    const cena=cenaAtual();
    if(!cena)return '';
    return '<div class="pericia">'+bot('oficina',cena,'sec')+(ficha.oficina?inf(ficha.oficina.observacao):'')+'</div>';
  }
  function cenaAtual(){
    const n=ficha.indice,b=casa.banco;
    if(livro.id==='costa'&&b==='imp'&&n===0)return 'Reconstituir os clarões';
    if(livro.id==='banco'&&((b==='manha'&&n===3)||(b==='captura'&&n===1)||(b==='imp'&&n===1)))return 'Sobrepor os lacres';
    if(livro.id==='eco'&&n===4)return 'Inspecionar os dois suportes';
    return '';
  }
  function oficina(){
    if(!cenaAtual()||!origens().length||marcos())return;
    const v=livro.variantes[ctx.variante]||{},sessao=ficha;
    abrirOficina({tipo:livro.id,antigo:v.antigo||'ML-8842',novo:v.novo||'ML-8847',peso:ctx.peso,plano:!!acesso2D,aoFechar:r=>{
      if(ficha!==sessao||!dialog.open)return;
      if(r?.concluida&&!ficha.fim){
        ficha.oficina={modo:r.modo,observacao:r.observacao};
        status='Observação guardada. A maquete conserva a origem da pista.';salvar();
      }
      desenhar(true);root.querySelector('[data-a=oficina]')?.focus();
    }});
  }
  function notas(){
    return ficha.leads.map(l=>'<div class="nota"><div class="label">'+chave(l.origem)+' · '+(l.arquivo?'Recuperada · ':'')+(l.eco?'Pista inconclusiva':escape(tituloFonte(l.origem)))+'</div><p>'+escape(l.texto)+'</p></div>').join('');
  }
  function desenhar(mantem=false){
    if(!root||!dialog||!dialog.open||!ctx)return;
    const c=dados(),o=origens(),livres=pontosLivres(),f=ficha;
    const contador=()=>'<div class="row"><strong>'+livres+' '+(livres===1?'ação restante':'ações restantes')+'</strong>'+
      (livres&&!painel?bot('notas','Anotações ('+f.leads.length+')','alt'):f.leads.length>1?
        '<details data-consulta="todas"><summary>Todas as pistas ('+f.leads.length+')</summary>'+notas()+'</details>':'')+'</div>';
    const papel=()=>'<details class="papel"><summary><span class="nome-papel">Papel</span><span class="funcao">'+funcoes[f.papel]+'</span></summary><div class="pills">'+funcoes.map((s,i)=>bot('r'+i,s,i===f.papel?'ativo':'')).join('')+'</div>'+inf(ajuda[f.papel])+'</details>';
    if(f.fim && !['arquivo','nova','escolher'].includes(etapa))etapa='fim';
    let body='',intro='';
    if(etapa==='arquivo')body=historico();
    else if(etapa==='escolher'){body=escolher();}
    else if(marcos()>0 && !f.fim){
      body='<h2>Registro ainda lacrado</h2>'+bloco(esperaAnexo()?'A regional ainda precisa comunicar a contagem. Consulte o termo na revisão da tarde antes de assinar.':'Esta pergunta depende do capítulo '+casa.minimo[f.indice]+'. Volte ao caderno quando a cena acontecer.')+bot('escolher','Ver perguntas disponíveis','sec')+bot('x','Voltar ao jogo','prim');
    }else if(etapa==='fim'){
      const x=resumo(),pendente=pendencia();
      body='<h2>'+escape(c.q)+'</h2><section class="lado-ata">'+conclusao(x)+
        (x.ressalva?'':x.estado==='sustentado'?inf(x.revisao?'Você reviu a hipótese. As duas versões estão na ata.':'O par citado sustenta esta leitura.'):pistasDeRevisao(x,c))+
        '</section><section class="lado-controle"><div class="consultas"><details><summary>Fontes e percurso</summary>'+percurso(x)+
        inf(placarVias(progressoVias(),f.indice))+notas()+'</details>'+depois()+'</div>'+
        '<div class="proximos">'+(pendente?bot('retomar',escape(pendente.rotulo)+' · 1 ação','prim'):'')+
        bot('rever',x.estado!=='sustentado'?'Reinvestigar esta dúvida':'Ouvir outro ponto de vista','sec')+
        bot('x','Voltar ao jogo',pendente?'sec':'prim')+bot('balanco','Minha investigação','sec')+
        bot('mais','Próxima pergunta','sec')+bot('escolher','Outra pergunta','sec')+'</div>'+
        inf('Ata salva. O placar do jogo é separado.')+'</section>';
    }else if(etapa==='nova'){
      body='<h2>Reabrir o mesmo caso?</h2>'+bloco('As provas anteriores ficam no histórico. A pergunta e o orçamento de ações mudam. A próxima ata substitui o parecer ativo para esta etapa.')+
        bot('iniciar','Investigar a próxima dúvida','prim')+bot('ata','Manter o parecer','sec');
    }else {
      intro='<div class="label">'+escape(casa.nome)+' · '+(f.indice+1)+'/15</div><h2>'+escape(c.q)+'</h2>'+bloco(c.fato);
      if(etapa==='limite'){
        intro='<h2>'+escape(c.q)+'</h2>';body=suspender();
      }else if(etapa==='ata'){
        intro='<h2>'+escape(c.q)+'</h2>';
        const citadas=f.par.length;
        body='<section class="lado-ata"><div class="consultas"><details data-consulta="fontes"><summary>Pistas ('+f.leads.length+')</summary>'+notas()+'</details>'+
          diario('motivo','Justificar a decisão')+'</div><h3>O que entra na ata?</h3>'+opcoes(c)+
          '</section><section class="lado-controle"><h3 class="sustentam">Fontes · '+citadas+'/2'+
          (o.some(i=>i>=4)?'<span class="mi">Duas pistas ou uma pista e sua diligência</span>':'')+'</h3>'+
          '<div class="pills fontes">'+o.map(x=>bot('v'+x,(f.par.includes(x)?'✓ ':'')+chave(x)+' '+escape(tituloFonte(x)),f.par.includes(x)?'ativo':'')).join('')+'</div>'+
          (citadas<2?inf('Uma só origem vale como hipótese.'):f.papel===2&&f.usou?inf(fragilidade()||'As duas origens cobrem aspectos complementares.'):'')+
          '<div class="pills confianca" role="group" aria-label="Confiança no parecer">'+['Com ressalva','Com segurança'].map((t,j)=>bot('c'+j,t,f.confianca===t?'ativo':'')).join('')+'</div>'+
          '<div class="assinar">'+bot('assinar',citadas===1?'Assinar hipótese':'Assinar parecer','prim',mao==null||!f.confianca||!citadas)+bot('duvida','Ainda há dúvidas','sec')+'</div></section>';
      }else if(!o.length){
        const nome=[casa.nome,nomeOrigem(origemDaNoite()),(f.indice+1)+'/15'].filter(Boolean).join(' · ');
        intro='';
        body='<div class="abertura"><section class="contexto"><div class="rotulo"><span class="label">'+escape(nome)+'</span><span class="saldo">'+livres+' ações</span></div>'+
          '<h2>'+escape(c.q)+'</h2>'+bloco(c.fato)+
          (anterior?'<details><summary>Despacho da manhã</summary>'+bloco(anterior.parecer)+'</details>':'')+
          '<div class="contatos">'+voz(true)+papel()+'</div></section>'+
          '<section class="consulta" aria-label="Qual pista investigar?">'+modelo()+'</section>'+introducao()+'</div>';
      }else if(f.rascunho==null){
        intro='<div class="label">'+escape(casa.nome)+' · '+(f.indice+1)+'/15</div><h2>'+escape(c.q)+'</h2>';
        const conversa=perspectiva().tipo===1&&f.primeira===1;
        const revisao=inf('Você pode mudar de ideia.');
        body='<section class="leitura">'+notas()+
          (conversa?inf('Com ressalva, ouça o relato de novo.'):'')+
          '<div class="consultas"><details data-consulta="relato"><summary>Contexto e relato</summary>'+bloco(c.fato)+orientacao()+(conversa?revisao:'')+'</details>'+bancada()+'</div></section>'+
          '<section class="primeira"><h3>Qual é sua primeira hipótese?</h3>'+certeza()+opcoes(c)+(conversa?'':revisao)+'</section>';
      }else {
        intro='<div class="label">'+escape(casa.nome)+' · '+(f.indice+1)+'/15</div><h2>'+escape(c.q)+'</h2>';
        body='<section class="provas">'+contador();
        if(!painel && livres)body+=modelo();
        else {
          if(f.leads.length>1){
            const ult=f.leads.at(-1);
            body+='<div class="nota"><div class="label">'+chave(ult.origem)+' · '+(ult.eco?'Pista inconclusiva':escape(tituloFonte(ult.origem)))+'</div><p>'+escape(ult.texto)+'</p></div>';
          }else body+=notas();
          if(!livres)body+=inf('Consultas encerradas. Reveja as provas antes de assinar.');
        }
        body+='</section><section class="passos">'+(!painel&&livres?vias():'');
        if(painel && livres){
            const i=o.filter(j=>j<4).includes(f.foco)?f.foco:o.filter(j=>j<4).at(-1);
            const isDup=f.leads.some(l=>l.eco&&l.origem===i);
            const r=c.ramos?.[i];
            const acts=[];
            if(o.filter(j=>j<4).length>1)body+='<div class="pills">'+o.filter(j=>j<4).map(j=>bot('u'+j,rotas[j],i===j?'ativo':'')).join('')+'</div>';
            if(r&&!o.includes(i+4))acts.push(bot('p'+(i+4),escape(r[0])+' · 1 ação'));
            if(!isDup&&!(i===0&&f.antecipou)&&(o.length>=2||livres>1))acts.push(bot('e'+i,escape(r?.[2]||deriva[i])+' · 1 ação'));
            if(acts.length)body+='<div class="stack">'+misturar(acts,k+f.indice+o.length).join('')+'</div>';
        }
        body+=(painel||!livres?'<div class="acoes">'+(livres?bot('outra','Outra via','prim'):'')+bot('ata','Redigir parecer',!livres?'prim':'sec')+'</div>':'')+
          '<div class="consultas">'+vantagem()+bancada()+contribuir();
        if(typeof ctx.maquete==='function' && (!ctx.liberada || ctx.liberada()))body+=bot('maquete','Explorar a maquete','sec');
        body+='<details><summary>Minha hipótese</summary>'+bloco(c.teses[f.rascunho])+inf(funcoes[f.papel]+' · '+dicas[f.papel])+bloco(c.fato)+'</details></div></section>';
      }
    }
    // Ao marcar fontes e grau de confiança, manter abertas as consultas do leitor.
    const consultas=mantem?Array.from(root.querySelectorAll('main details[open][data-consulta]'),d=>d.dataset.consulta):[];
    const oldScroll=root.querySelector('main').scrollTop;
    const aberto=root.querySelector('.bancada[open]')!==null;
    const selecao=root.querySelector('.papel[open]')!==null;
    const old=root.querySelector('main');
    old.dataset.tela=etapa==='campo'&&!marcos()?(!o.length?'inicio':f.rascunho==null?'leitura':etapa):etapa;
    const nav=root.querySelector('header nav');
    nav.innerHTML=abas();
    old.innerHTML=intro+(status?'<p aria-live="polite" class="aviso">'+escape(status)+'</p>':'')+body+(tmp?inf('Armazenamento indisponível. Histórico apenas nesta tela.'):'');
    if(aberto&&root.querySelector('.bancada'))root.querySelector('.bancada').open=true;
    if(selecao&&root.querySelector('.papel'))root.querySelector('.papel').open=true;
    for(const d of old.querySelectorAll('details[data-consulta]'))if(consultas.includes(d.dataset.consulta))d.open=true;
    old.scrollTop=mantem?oldScroll:0;
    root.querySelectorAll('.pills button, .stack button:is([data-a^="t"],[data-a^="h"],[data-a^="j"]),nav button').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('ativo'))));
    const btn=root.querySelector('.flecha');if(btn){btn.setAttribute('aria-label','Vista anterior');root.querySelectorAll('.flecha')[1]?.setAttribute('aria-label','Próxima vista');}
  }
  function agir(a){
    if(!ctx||!a)return;
    const i=Number(a.slice(1)),op=a[0];
    ficha.mostrar=false;
    status='';
    if(a==='x')return sair();
    if(a==='balanco')return abrirBalanco();
    if(a==='baixar')return exportar();
    if(a==='dica'){pedirDica();desenhar(true);return;}
    if(a==='retomar'&&ficha.fim){retomarVerificacao();desenhar();return;}
    if(a==='rever'&&ficha.fim){nova(ficha.indice);etapa='campo';desenhar();return;}
    if(a==='escolher'&&(ficha.fim||!ficha.leads.length)){etapa='escolher';desenhar();return;}
    if(etapa==='escolher'&&op==='q'&&Number.isInteger(i)&&i>=0&&i<menu.length&&!falta(i)&&!esperaAnexo(i)&&(ficha.fim||!ficha.leads.length)){
      nova(i);etapa='campo';desenhar();return;
    }
    if(a==='maquete'&&typeof ctx.maquete==='function'&&(!ctx.liberada||ctx.liberada())){sair();ctx.maquete();return;}
    if(a==='arquivo'||a==='campo'||a==='ata'){etapa=a;if(a==='ata'&&ficha.rascunho===null)etapa='campo';}
    else if(a==='mais'&&ficha.fim){etapa='nova';}
    else if(a==='iniciar'&&ficha.fim){nova((ficha.indice+1)%menu.length);etapa='campo';}
    else if(!ficha.fim && !marcos()){
      if(a==='duvida'&&ficha.rascunho!==null){
        etapa='limite';ficha.examinar=exame()?.chave;delete ficha.possivel;delete ficha.teste;
      }else if(etapa==='limite'&&(a==='limitar'||a==='abster'))concluirLimite(a==='abster');
      else if(etapa==='limite'&&/^[hj][012]$/.test(a)){
        if(op==='h')ficha.possivel=i;else ficha.teste=i;
      }
      else if(['pedido','amostra','conversa'].includes(a))usarVoz(a);
      else if(a==='assinar')assinar();
      else if(a==='oficina')return oficina();
      else if(a==='papel')especial();
      else if(op==='b'&&a.length===2&&ficha.papel===1)especial(i);
      else if(a==='trazer')recuperar();
      else if(op==='y'&&Number.isInteger(i))recuperar(i);
      else if(op==='u'&&i<4&&origens().includes(i)){ficha.foco=i;salvar();}
      else if(op==='g'&&[0,1].includes(i)&&ficha.rascunho===null){ficha.antes=i?'Com segurança':'Com ressalva';salvar();}
      else if(a==='notas')painel=1-painel;
      else if(a==='plano')acesso2D=!acesso2D;
      else if(a==='outra'){painel=0;for(let j=1;j<=4;j++)if(!origens().includes((face+j)%4)){face=(face+j)%4;break;}}
      else if(a==='prev'||a==='next'){face=(face+(a==='prev'?3:1))%4;}
      else if(Number.isInteger(i)){
        if(op==='r' && funcoes[i] && !ficha.leads.length){ficha.papel=arquivo.funcao=i;salvar();}
        if(op==='f' && i>=0&&i<=3)face=i;
        if(op==='z'&&i>=0&&i<=2){ficha.pos=i;salvar();}
        if(op==='p'){if(origens().includes(i))painel=1;else lancar(i);}
        if(op==='e')lancar(i,true);
        if(op==='t')redigir(i);
        if(op==='v' && origens().includes(i)){const p=ficha.par;if(p.includes(i))p.splice(p.indexOf(i),1);else{if(p.length===2)p.shift();p.push(i);}salvar();}
        if(op==='c' && [0,1].includes(i)){ficha.confianca=['Com ressalva','Com segurança'][i];salvar();}
      }
    }
    const anteriorGrau=root.querySelector('.obj')?.style.getPropertyValue('--graus');
    desenhar(etapa==='limite'&&/^[hj]\d$/.test(a) || etapa==='ata'&&/^[ctv]\d$/.test(a) || /^[rfzgu]\d$|^(prev|next|plano)$/.test(a));
    const obj=root.querySelector('.obj');
    if(obj && anteriorGrau && !acesso2D && !w.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
      const n=Number.parseInt(anteriorGrau,10),alvo=Number.parseInt(obj.style.getPropertyValue('--graus'),10);
      const delta=((alvo-n+540)%360)-180;
      if(delta)obj.animate?.([{transform:'rotateY('+n+'deg)'},{transform:'rotateY('+(n+delta)+'deg)'}],{duration:380,easing:'ease-out'});
    }
  }
  function sair(){
    encerrarBalanco?.();
    encerrarOficina();
    clearInterval(temporizador);
    if(dialog?.open){if(dialog.close)dialog.close();else dialog.removeAttribute('open');}
    if(origemFoco?.isConnected)origemFoco.focus?.({preventScroll:true});
    origemFoco=null;
  }
  function abrir(){
    if(!ctx)return false;
    const d=w.document;
    if(!root){
      const host=d.createElement('div');host.id='mosaico-caderno';root=host.attachShadow({mode:'open'});
      root.innerHTML='<style>'+css+'\ndialog button,dialog summary,dialog select,dialog .of-lab button,dialog .of-lab input[type=range]{min-height:44px!important}dialog button{min-width:44px}dialog .of-lab .of-ar button{min-width:44px}</style><dialog aria-label="Caderno de provas"><header><div><span>MOSAICO</span><b>Caderno de provas</b></div><nav aria-label="Caderno de provas"></nav><button type="button" class="alt sair" aria-label="Fechar caderno" data-a="x"><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 5L19 19M5 19L19 5"/></svg><span>Fechar</span></button></header><main></main></dialog>';
      dialog=root.querySelector('dialog');
      root.addEventListener('input',escrever);
      root.addEventListener('change',escrever);
      root.addEventListener('click',e=>{
        const b=e.target.closest('button');
        if(!b||b.disabled)return;
        e.stopPropagation();
        const a=b.dataset.a;
        agir(a);
        if(e.isTrusted&&e.detail===0&&dialog.open&&!encerrarBalanco){
          const item=root.querySelector('button[data-a="'+a+'"]:not(:disabled)') || root.querySelector('main h2');
          if(item){if(item.tagName==='H2')item.tabIndex=-1;item.focus({preventScroll:false});}
        }
      });
      root.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.classList.contains('of-aberta'))sair();e.stopPropagation();});
      dialog.addEventListener('cancel',sair);
      dialog.addEventListener('click',e=>{if(e.target===dialog)sair();});
      root.addEventListener('pointerdown',e=>{inicioX=e.target.closest('.scene')?e.clientX:null;});
      root.addEventListener('pointerup',e=>{if(inicioX!=null&&Math.abs(e.clientX-inicioX)>25)agir(e.clientX<inicioX?'next':'prev');inicioX=null;});
    }
    if(!dialog.open){
      const pai=d.fullscreenElement||d.body;
      if(root.host.parentNode!==pai)pai.appendChild(root.host);
      etapa=ficha.fim?'fim':'campo';face=0;painel=ficha.leads.length?1:0;mao=ficha.minuta??null;status='';origemFoco=d.activeElement;
      if(dialog.showModal)dialog.showModal();else {dialog.setAttribute('open','');dialog.style.zIndex='2147483647';dialog.style.boxShadow='0 0 0 100vmax #040b13d9';}
      if(typeof ctx.capitulo==='function'||typeof ctx.anexo==='function'){
        let m=marcos();
        temporizador=setInterval(()=>{if(!dialog.open){clearInterval(temporizador);return;}if(m!==marcos()){m=marcos();desenhar();}},800);
      }
    }
    desenhar();return true;
  }
  function encerrarOficina(){if(typeof fecharOficina==='function')fecharOficina();}
    // Oficina do Caderno. Uma projeção ortográfica dos mesmos modelos fornece a
  // planta e a vista elevada. Em RA a inscrição no vídeo é manual, sem rastrear
  // superfícies, fotografar, transmitir nem gravar a imagem da câmera.
  let oficinaAtiva = null;
  function fecharOficina() { if (oficinaAtiva) oficinaAtiva(); }
  function abrirOficina({tipo, antigo, novo, peso, plano, aoFechar}={}) {
    if (!dialog?.open || !['costa','banco','eco'].includes(tipo)) return false;
    fecharOficina();
    const doc = dialog.ownerDocument, win = doc.defaultView;
    const casa = tipo==='costa', banco = tipo==='banco';
    const n = casa ? 'A janela da casa' : banco ? 'Lacres em confronto' : 'Mídias sob a lupa';
    const selos = [antigo,novo].map(s=>String(s||'').replace(/[^\dA-Za-z-]/g,'').slice(0,12)||'—');
    const diferenca = Number(peso), temMassa = Number.isFinite(diferenca) && diferenca>0;
    const origem = root.activeElement;
    const painel = doc.createElement('section');
    painel.className='of-lab';
    painel.setAttribute('aria-label','Oficina de investigação');
    const botao=(id,t,extra='')=>'<button type="button" data-of="'+id+'" '+extra+'>'+t+'</button>';
    const pista=(id,rotulo,min,max,valor,passo=1)=>'<label class="of-pista"><span>'+rotulo+'</span><input type="range" aria-label="'+rotulo+'" min="'+min+'" max="'+max+'" value="'+valor+'" step="'+passo+'" data-of="'+id+'"><output></output></label>';
    const comandos = casa ?
      pista('posto','Posição',-1,1,-1)+'<div class="of-fila">'+[1,2,3].map(i=>botao('cl'+i,i+'º clarão')).join('')+'</div>'+botao('troca','Simular troca') :
      banco ? pista('giro','Girar',-35,35,25,5)+pista('registro','Registro',-60,60,-45,5)+botao('alternar','Ver selo anterior') :
      '<div class="of-fila">'+botao('capaA','Retirar capa A')+botao('capaB','Retirar capa B')+'</div><div class="of-fila">'+botao('girar','Girar peça B')+botao('lupa','Usar lupa')+'</div>';
    painel.innerHTML=`
    <style>
      dialog.of-aberta{width:min(96vw,610px)}
      dialog.of-aberta>header,dialog.of-aberta>main{display:none!important}
      .of-lab{overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;padding:15px 17px max(16px,env(safe-area-inset-bottom));display:grid;gap:11px;background:radial-gradient(ellipse at 20% -8%,#264458 0,#152735 45%,#0c1924 100%);color:#f4f6f8}
      .of-lab *{min-width:0}
      .of-lab [hidden]{display:none!important}
      .of-lab button{min-height:43px;padding:7px 10px;font-size:14px;font-weight:640;line-height:1.25;border-radius:10px}
      .of-lab button[aria-pressed=true]{border-color:var(--oro);box-shadow:inset 0 -3px var(--oro);background:#102130;color:var(--oro)}
      .of-lab button[data-of=voltar]{box-shadow:none;background:#183041}
      .of-lab button[data-of=guardar]{width:100%;background:var(--oro);color:#0a1924;border:1px solid #fff9;font-weight:800}
      .of-head,.of-fila,.of-lab .of-pista{display:flex;align-items:center;gap:8px}
      .of-head{justify-content:space-between}
      .of-head strong{font:600 clamp(18px,4.8vw,24px)/1.1 Georgia,serif;display:block}
      .of-head small,.of-lab .of-passos{display:block;color:var(--oro);text-transform:uppercase;font-size:11px;letter-spacing:1.45px;font-weight:750;margin-bottom:4px}
      .of-fila button{flex:1 1 0}
      .of-cena,.of-ferramentas{display:grid;gap:10px;align-content:start}
      .of-palco{position:relative;isolation:isolate;overflow:hidden;border:1px solid #4b6879;border-radius:14px;background:radial-gradient(ellipse at 50% 25%,#1d394c,#061420 88%);box-shadow:inset 0 0 25px #04101b66;aspect-ratio:1.56;user-select:none;-webkit-user-select:none}
      .of-palco>video,.of-palco>.of-arte,.of-palco svg,.of-reticula{position:absolute;width:100%;height:100%;inset:0}
      .of-palco>video{object-fit:cover;opacity:.72;pointer-events:none}
      .of-palco.of-video{touch-action:none;cursor:move}.of-palco.of-volume{touch-action:pan-x;cursor:ns-resize}.of-palco:focus-visible{outline:2px solid var(--oro);outline-offset:3px}
      .of-arte{pointer-events:none}
      .of-reticula{background:linear-gradient(#89b9cf10 1px,transparent 1px) center/24px 24px,linear-gradient(90deg,#89b9cf10 1px, transparent 1px) center/24px 24px;pointer-events:none}
      .of-aba button{box-shadow:none;background:#0e2332;color:#d1e6ef}
      .of-msg,.of-orientar{font-size:14px;line-height:1.34;color:#e2eef1}
      .of-orientar{font-size:13px;color:#c2dce7}
      .of-msg{border-left:3px solid var(--oro);padding:6px 10px;border-radius:0 8px 8px 0;background:#040e193f}
      .of-lab .of-pista{font-size:14px;font-weight:630;line-height:1.2}
      .of-pista span{flex:0 0 64px}.of-pista output{flex:0 0 56px;font-size:13px;color:var(--oro);text-align:right;font-variant-numeric:tabular-nums}
      .of-pista input{accent-color:var(--oro);margin:0;flex:1;min-height:39px;cursor:grab;touch-action:pan-y}
      .of-pista input:focus-visible{outline:2px solid var(--oro);outline-offset:2px}
      .of-lab .of-ar button{padding:4px;min-height:36px}
      .of-comandos{display:grid;gap:8px}
      @media(max-height:740px){.of-lab,.of-cena,.of-ferramentas,.of-comandos{gap:6px}.of-lab{padding:9px 12px 12px}.of-head small{display:none}.of-lab button{font-size:13px;min-height:40px}.of-lab .of-pista input{min-height:34px}}
      @media(max-width:360px){.of-lab{padding:7px 9px 12px}.of-lab button{font-size:13px;padding:7px}.of-msg{font-size:13px}.of-head small{display:none}.of-fila{gap:5px}}
      @media(max-height:600px) and (max-width:370px){.of-lab .of-palco{height:29dvh;aspect-ratio:auto}.of-lab .of-msg{line-height:1.2}.of-lab .of-passos{margin-bottom:2px}}
      @media(orientation:landscape) and (min-width:560px) and (max-height:620px){
        dialog.of-aberta{width:min(97vw,985px)}
        .of-lab{grid-template-columns:1.05fr 1fr;align-items:center;column-gap:16px}
        .of-head{grid-column:1/-1}.of-lab .of-palco{aspect-ratio:auto;height:min(56dvh,317px)}
        .of-lab .of-head strong{font-size:20px}
        .of-lab .of-msg{font-size:13px}
      }
    </style>
    <div class="of-head"><div><small>MOSAICO · Oficina</small><strong>${n}</strong></div>${botao('voltar','Voltar')}</div>
    <div class="of-cena">
      <div class="of-fila of-aba" role="group" aria-label="Visualização">${botao('m2','Planta 2D')}${botao('m3','Modelo 3D')}${botao('mar','Câmera RA')}</div>
      <div class="of-palco"><video muted playsinline hidden aria-hidden="true"></video><div class="of-reticula"></div><div class="of-arte" role="img"></div></div>
      <div class="of-orientar" role="status" hidden></div>
      <div class="of-ar" hidden><div class="of-fila">${botao('reduzir','Reduzir')}${botao('centrar','Centralizar')}${botao('ampliar','Ampliar')}</div></div>
    </div>
    <div class="of-ferramentas">
      <div class="of-msg" role="status" aria-atomic="true"></div>
      <div class="of-comandos">${comandos}</div>
      ${botao('guardar','Registrar observação','disabled')}
    </div>`;
    const el=(q)=>painel.querySelector(q), ac=(id)=>el('[data-of="'+id+'"]');
    const palco=el('.of-palco'), arte=el('.of-arte'), video=el('video'), aviso=el('.of-orientar');
    const seleciona=(id,b)=>ac(id).setAttribute('aria-pressed',String(b));
    const saida=(id,t)=>{const inp=ac(id);inp.nextElementSibling.textContent=t;inp.setAttribute('aria-valuetext',t);};
    let modo=plano?'2D':'3D', finalizada=false, observacao='', fechada=false;
    let luz=1, troca=false, anterior=false, abertaA=false, abertaB=false, girada=false, lupa=false;
    const vistos=new Set();
    let camera=null, sessao=0, ponteiro=null, zoom=1, dx=0, dy=0, inclinacao=36;
    const angulo=()=>modo==='2D'?0:inclinacao*Math.PI/180;
    const encurtamento=()=>Math.cos(angulo());
    const limita=(x,a,b)=>Math.max(a,Math.min(b,x));
    function ajustar(){
      arte.style.transform=modo==='RA'?'translate('+dx+'%, '+dy+'%) scale('+zoom+')':'';
    }
    function recado(msg){
      aviso.hidden=!msg; aviso.textContent=msg;
    }
    function desligar(msg=''){
      sessao++;
      const fluxo=camera;camera=null;
      if(fluxo)fluxo.getTracks().forEach(t=>t.stop());
      video.srcObject=null; video.hidden=true;
      palco.classList.remove('of-video'); palco.removeAttribute('tabindex'); palco.removeAttribute('aria-label');
      el('.of-ar').hidden=true;
      ac('mar').textContent='Câmera RA';
      ponteiro=null;
      if(modo==='RA')modo='3D';
      ajustar();recado(msg);
    }
    async function ligar(){
      if (camera || ac('mar').textContent==='Cancelar') {desligar();desenho();return;}
      if(!win.navigator.mediaDevices?.getUserMedia){
        recado('A câmera está indisponível. Todas as operações podem ser feitas em 2D e 3D.');return;
      }
      const minha=++sessao;
      ac('mar').textContent='Cancelar';
      recado('Aguardando autorização. O vídeo fica neste aparelho e não é gravado.');
      try {
        const fluxo=await win.navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'}}});
        if(fechada || minha!==sessao || doc.hidden || !dialog.open){
          fluxo.getTracks().forEach(t=>t.stop());return;
        }
        camera=fluxo;
        fluxo.getVideoTracks().forEach(t=>t.addEventListener('ended',()=>{if(camera===fluxo){desligar('Câmera encerrada.');desenho();}},{once:true}));
        video.muted=true;video.srcObject=fluxo;video.hidden=false;
        await video.play();
        if(fechada||minha!==sessao)return;
        modo='RA';zoom=.86;dx=dy=0;
        palco.classList.add('of-video');palco.tabIndex=0;palco.setAttribute('aria-label','Alinhe o modelo por arraste ou pelas setas.');
        el('.of-ar').hidden=false;
        ac('mar').textContent='Desligar RA';
        recado('Alinhamento manual sobre vídeo local. Arraste o modelo ou use as setas. Sem gravação nem rastreamento.');
        desenho();
      } catch(e) {
        if(!fechada && minha===sessao){desligar('A câmera não abriu. Continue por qualquer vista sem perder o ensaio.');desenho();}
      }
    }
    const esconder=()=>{if(doc.hidden){desligar();desenho();}};
    const sumir=()=>{if(!fechada){desligar();desenho();}};
    function tecla(e){
      if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();terminar(false);}
    }
    // O menu de origem fica oculto, para que o foco nunca escape da oficina.
    const observa=new win.MutationObserver(()=>{if(!dialog.open || !dialog.isConnected || !painel.isConnected)terminar(null);});
    function terminar(registrar){
      if(fechada)return;
      fechada=true;
      const resultado={concluida:!!registrar&&finalizada,observacao:registrar&&finalizada?observacao:'',modo};
      observa.disconnect();desligar();
      doc.removeEventListener('visibilitychange',esconder);
      win.removeEventListener('pagehide',sumir);
      root.removeEventListener('keydown',tecla,true);
      dialog.removeEventListener('close',cancelar);
      dialog.classList.remove('of-aberta');painel.remove();
      oficinaAtiva=null;
      if(registrar!==null){
        if(origem?.isConnected)origem.focus({preventScroll:true});
        if(typeof aoFechar==='function')aoFechar(resultado);
      }
    }
    function cancelar(){terminar(null);}
    oficinaAtiva=cancelar;
    doc.addEventListener('visibilitychange',esconder);
    win.addEventListener('pagehide',sumir);
    root.addEventListener('keydown',tecla,true);
    dialog.addEventListener('close',cancelar);
    observa.observe(dialog,{attributes:true,attributeFilter:['open'],childList:true});
    if(root.host?.parentNode)observa.observe(root.host.parentNode,{childList:true});
    painel.addEventListener('pointerdown',e=>e.stopPropagation());
    painel.addEventListener('pointerup',e=>e.stopPropagation());
    palco.addEventListener('pointerdown',e=>{
      if(modo==='2D'||ponteiro)return;
      palco.setPointerCapture?.(e.pointerId);
      ponteiro={id:e.pointerId,x:e.clientX,y:e.clientY,a:dx,b:dy,t:inclinacao};
    });
    palco.addEventListener('pointermove',e=>{
      if(ponteiro?.id!==e.pointerId)return;
      if(modo==='3D'){
        const prox=limita(Math.round(ponteiro.t+68*(e.clientY-ponteiro.y)/palco.clientHeight),15,57);
        if(prox!==inclinacao){inclinacao=prox;desenho();}
        return;
      }
      dx=limita(ponteiro.a+100*(e.clientX-ponteiro.x)/palco.clientWidth,-42,42);
      dy=limita(ponteiro.b+100*(e.clientY-ponteiro.y)/palco.clientHeight,-42,42);ajustar();
    });
    for(const evento of ['pointerup','pointercancel','lostpointercapture'])palco.addEventListener(evento,()=>ponteiro=null);
    palco.addEventListener('keydown',e=>{
      if(modo==='3D'&&['ArrowDown','ArrowUp'].includes(e.key)){
        e.preventDefault();e.stopPropagation();inclinacao=limita(inclinacao+(e.key==='ArrowUp'?-6:6),15,57);desenho();return;
      }
      if(modo!=='RA'||!e.key.startsWith('Arrow'))return;
      e.preventDefault();e.stopPropagation();
      dx=limita(dx+(e.key==='ArrowLeft'?-4:e.key==='ArrowRight'?4:0),-42,42);
      dy=limita(dy+(e.key==='ArrowUp'?-4:e.key==='ArrowDown'?4:0),-42,42);ajustar();
    });
    // Losangos de referência, malha e sólidos projetados em três eixos.
    const lista=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
    const texto=(x,y,t,tam=18,cor='#e2f3ff',al='middle')=>`<text x="${x}" y="${y}" text-anchor="${al}" fill="${cor}" font-family="system-ui,sans-serif" font-size="${tam}" font-weight="700">${t}</text>`;
    const defs=`<defs>
       <linearGradient id="of-aco" x2=".35" y2="1"><stop stop-color="#fcf7cf"/><stop offset=".31" stop-color="#9b7140"/><stop offset=".55" stop-color="#ffdfa0"/><stop offset="1" stop-color="#91603e"/></linearGradient>
       <linearGradient id="of-tecido" x2=".77" y2=".95"><stop stop-color="#ae8960"/><stop offset=".56" stop-color="#7a5436"/><stop offset="1" stop-color="#452d27"/></linearGradient>
       <linearGradient id="of-mar" x2="0" y2="1"><stop stop-color="#1e556e"/><stop offset="1" stop-color="#0b283e"/></linearGradient>
       <linearGradient id="of-azul" x2=".6" y2="1"><stop stop-color="#5086cd"/><stop offset=".56" stop-color="#245198"/><stop offset="1" stop-color="#142f5b"/></linearGradient>
       <linearGradient id="of-placa" x2=".8" y2="1"><stop stop-color="#23706a"/><stop offset="1" stop-color="#0b2432"/></linearGradient>
       <linearGradient id="of-luz" x2=".7" y2="1"><stop stop-color="#fff7c6"/><stop offset="1" stop-color="#cb9453"/></linearGradient>
       <pattern id="of-trama" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 1L7 3M3 0L1 7" stroke="#ffe6ac" stroke-width=".7" opacity=".3"/></pattern>
    </defs>`;
    function solido(x,y,larg,prof,altura,ang,face,lateral){
      const t=ang*Math.PI/180, c=Math.cos(t),s=Math.sin(t),h=Math.sin(angulo())*altura/.59;
      const k=encurtamento(), a=larg/2,b=prof/2;
      const vertices=[[-a,-b],[a,-b],[a,b],[-a,b]].map(([u,v])=>[u*c-v*s,k*(u*s+v*c)]);
      const pontos=vertices.map(([u,v])=>[u+x,v+y]);
      let lados='';
      for(let i=0;i<4;i++){
        const [X,Y]=pontos[i],[U,V]=pontos[(i+1)%4];
        if(U<X && h)lados+=`<path d="M${X} ${Y}L${U} ${V}v${h}L${X} ${Y+h}Z" fill="${lateral}" stroke="#0a1724" stroke-width="1.2"/>`;
      }
      return lados+`<g transform="matrix(${c} ${k*s} ${-s} ${k*c} ${x} ${y})">${face}</g>`;
    }
    function janela(){
      const pos=+ac('posto').value, vigia=pos===0, x=171+pos*114, ocupante=troca&&luz===3?'B':'A';
      const lado=luz===1?-1:luz===3?1:0, alvo=171+lado*38;
      const bloqueado=luz===2 || pos!==0;
      if(vigia)vistos.add(luz===3&&troca?4:luz);
      const via=['Popa','Vigia','Proa'][pos+1];
      saida('posto',via);seleciona('troca',troca);
      ac('troca').textContent=troca?'Desfazer a troca':'Simular a troca';
      [1,2,3].forEach(i=>seleciona('cl'+i,i===luz));
      const prox=[1,2,3,4].find(i=>!vistos.has(i));
      const instr=!vigia?'Mova a mira para o posto do vigia.':
        prox===4?'Simule a troca e examine o 3º clarão.':
        prox===3&&troca?'Desfaça a troca e examine o 3º clarão.':
        prox?'Confira o '+prox+'º clarão na posição do vigia.':'Compare a imagem do 3º clarão com e sem troca.';
      const visao=luz===2?'A onda encobre o vidro.':vigia?'O vidro revela uma silhueta sem rosto.':'A mira aponta para a parede.';
      observacao='No ensaio, uma pessoa e duas em revezamento produzem os mesmos contornos no 1º e no 3º clarões. A onda encobre o 2º. O registro não identifica quem estava ali.';
      finalizada=vistos.size===4;
      const msg=finalizada?'O mesmo contorno é possível com ou sem troca. O ensaio testa essa possibilidade, sem identificar ninguém.':instr+' '+visao;
      const silhueta=`<path d="M412 171Q414 133 437 133H459Q483 133 484 171V181H412Z" fill="#172534"/><ellipse cx="448" cy="116" rx="16" ry="21" fill="#172534"/>`;
      const casa3=solido(171,90,258,118,23,0,`
        <rect x="-129" y="-59" width="258" height="118" fill="url(#of-tecido)" stroke="#d4b793" stroke-width="3"/>
        ${lista(11,i=>`<path d="M${-110+i*22} -58v116" stroke="#ffdda84d"/>`)}
        <path d="M-125 58V-54H125V58M-129 54h66M129 54H63" fill="none" stroke="#ebd2a9" stroke-width="10"/>
        <path d="M-63 55H63" stroke="#97edf5" stroke-width="6"/>
        <path d="${troca?'M-38 21Q-85 10 -83 -21 M78 -18Q78 25 38 21':'M-38 21H40'}" stroke="#f0e7c4" stroke-width="2.5" stroke-dasharray="5,5" fill="none"/>
        <text x="0" y="-20" font-size="18" font-family="system-ui" font-weight="700" fill="#fff4d8" text-anchor="middle">ENSAIO</text>
        ${luz===2&&troca?`<circle cx="-83" cy="-21" r="18" fill="#152634" stroke="#ffe2a0" stroke-width="2"/>${texto(-83,-15,'A',19)}<circle cx="78" cy="-18" r="18" fill="#164850" stroke="#79ede3" stroke-width="2"/>${texto(78,-12,'B',19)}`:
          `<circle cx="${lado*38}" cy="21" r="19" fill="${ocupante==='A'?'#152634':'#164850'}" stroke="${ocupante==='A'?'#ffe2a0':'#79ede3'}" stroke-width="3"/>${texto(lado*38,28,ocupante,20)}`}
      `,'#3e3026');
      const janelaY=90+54*encurtamento();
      const svg=`
      <rect x="18" y="154" width="308" height="170" rx="25" fill="url(#of-mar)"/>
      ${lista(8,i=>`<path d="M${26+i%2*15} ${171+i*19} q12 -6 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0" stroke="#8dd4ef" opacity=".23" fill="none"/>`)}
      ${casa3}
      <path d="M${x} 281 L${vigia?111:x-27} ${janelaY}H${vigia?231:x+27}Z" fill="#fff397" opacity=".26"/>
      <path d="M${x} 281L${vigia?alvo:x} ${janelaY}" stroke="#ffe9aa" stroke-dasharray="5 5" stroke-width="2.7"/>
      ${luz===2?'<path d="M28 201Q89 177 152 201T319 190L316 225Q163 223 28 233Z" fill="#4186a8"/><path d="M28 201Q89 177 152 201T319 190" stroke="#d4fbff" stroke-width="9" fill="none"/>':''}
      <path d="M32 257H270Q299 259 318 280Q304 301 270 304H32Z" fill="#20344a" stroke="#d9e6df" stroke-width="4"/>
      <path d="M57 266V295M171 266V295M285 266V295" stroke="#8eacc4" stroke-width="5"/>
      <circle cx="${x}" cy="280" r="15" fill="#ffdb84" stroke="#1e343d" stroke-width="4"/>
      <g transform="translate(-4,0)">
      ${texto(438,44,'MIRA FIXA',18,'#edd5a2')}
      <rect x="355" y="62" width="166" height="135" rx="8" fill="#08131a" stroke="#ac8860" stroke-width="7"/>
      <rect x="368" y="75" width="140" height="109" fill="url(#of-luz)"/>
      ${luz===2?`<path d="M368 90Q393 69 424 89T508 86V184H368Z" fill="#4683a0"/><path d="M368 90Q393 69 424 89T508 86" stroke="#e2f3ff" stroke-width="6" fill="none"/>`:bloqueado?'<rect x="368" y="75" width="140" height="109" fill="url(#of-tecido)"/>':`<g transform="translate(${lado*24-10},0)">${silhueta}</g>`}
      <path d="M438 74V185M366 118H510" stroke="#352f29" stroke-width="6"/>
      ${texto(438,230,via,20)}${texto(438,262,luz+'º clarão',20,'#b6d0dc')}
      ${texto(438,298,troca?'A → B':'A → A',23,'#91ebdb')}
      </g>`;
      return [svg,msg,via+'. '+luz+'º clarão. '+visao+' Ensaio '+(troca?'com':'sem')+' troca.'];
    }
    function malote(){
      const gir=+ac('giro').value, reg=+ac('registro').value, reto=gir===0, encaixe=reto&&reg===0;
      const id=anterior?selos[0]:selos[1];
      saida('giro',gir+'°');saida('registro',reg===0?'Centro':(reg<0?'← ':'→ ')+Math.abs(reg));
      if(encaixe)vistos.add(anterior?'A':'B');
      finalizada=vistos.size===2;
      ac('alternar').textContent=anterior?'Ver selo da saída':'Ver selo anterior';
      const instr=!reto?'Gire o malote até nivelar a costura branca com a linha tracejada.':
        !encaixe?'Desloque o registro até os dois anéis cobrirem os rebites.':
        !finalizada?'As marcas coincidem. Alterne o selo para comparar os códigos no mesmo encaixe.':'Os pontos de fixação coincidem. Os códigos mudam entre os dois registros.';
      observacao='Os dois pontos da trava coincidem. O lacre '+selos[0]+' foi retirado e '+selos[1]+' seguiu na saída. A troca não demonstra o conteúdo.';
      const face=`
        <rect x="-157" y="-77" width="314" height="154" rx="11" fill="url(#of-tecido)" stroke="#d2ab76" stroke-width="3"/>
        <rect x="-155" y="-75" width="310" height="150" rx="10" fill="url(#of-trama)"/>
        <path d="M-141 -60H141V59H-141Z" stroke="#d5ba95" stroke-width="2.4" stroke-dasharray="5 4" fill="none"/>
        <path d="M-105 -75V64M105 -75V64" stroke="#3f2921" stroke-width="21"/>
        <path d="M-105 -75V65M105 -75V65" stroke="#b9a685" stroke-width="2" stroke-dasharray="8 5"/>
        <path d="M-69 -13Q-64 -60 0 -57Q64 -60 69 -13" stroke="#37281d" stroke-width="27" fill="none"/>
        <path d="M-69 -13Q-64 -60 0 -57Q64 -60 69 -13" stroke="#fff7dc" stroke-width="4" stroke-dasharray="6 3" fill="none"/>
        <path d="M-156 -8H156" stroke="#1c1715" stroke-width="17"/>
        <path d="M-156 -8H156" stroke="url(#of-aco)" stroke-width="10" stroke-dasharray="4 3"/>
        <rect x="-87" y="-28" width="174" height="40" rx="9" fill="#283945" stroke="#d4c19a" stroke-width="2"/>
        ${[-64,64].map(x=>`<circle cx="${x}" cy="-8" r="12" fill="url(#of-aco)"/><circle cx="${x}" cy="-8" r="6" fill="#261e1b"/>`).join('')}
        <rect x="-52" y="-23" width="104" height="31" rx="7" fill="${anterior?'#8b3636':'#074c51'}" stroke="#fbe8bc" stroke-width="2"/>
        ${texto(0,0,encaixe?id:'••••',20,'#fff8e8')}
        <path d="M-118 49H118" stroke="#ffffee" stroke-width="4" stroke-dasharray="7 4"/>
        <path d="M-84 24H84" stroke="#fff3d025" stroke-width="8"/>
      `;
      const k=encurtamento(), c=encaixe?'#77ffe3':'#ffdd8a';
      const svg=`<ellipse cx="273" cy="200" rx="174" ry="72" opacity=".52" fill="#000a12"/>
        ${solido(270,161,303,147,31,gir,face,'#423028')}
        <g transform="translate(${270+reg},161)">
          <rect x="-165" y="${-k*82}" width="330" height="${k*164}" fill="#86d4e311" stroke="#84dce97f" stroke-width="2" rx="11"/>
          <path d="M-185 ${k*49}H185" stroke="${c}" stroke-dasharray="10 6" stroke-width="3" fill="none"/>
          ${[-64,64].map(x=>`<circle cx="${x}" cy="${-8*k}" r="19" stroke="${c}" stroke-width="3" fill="none"/><path d="M${x} ${-8*k-27}v11M${x} ${-8*k+16}v11" stroke="${c}" stroke-width="3"/>`).join('')}
        </g>
        <rect x="28" y="10" width="484" height="35" rx="10" fill="#071924"/>
        ${texto(270,34,'REGISTRO  ·  '+(anterior?'ANTES DO CORTE':'NA SAÍDA'),19,'#cfecf3')}
        <rect x="104" y="292" width="332" height="44" fill="#08151d" rx="10"/>
        ${texto(270,321,encaixe?id:'Alinhe as duas marcas',23,c)}`;
      return [svg,instr,(anterior?'Antes do corte':'Na saída')+'. '+(encaixe?'Selo '+id:instr)];
    }
    function midias(){
      seleciona('capaA',abertaA);seleciona('capaB',abertaB);
      seleciona('girar',girada);seleciona('lupa',lupa);
      ac('capaA').textContent=abertaA?'Repor capa A':'Retirar capa A';
      ac('capaB').textContent=abertaB?'Repor capa B':'Retirar capa B';
      ac('lupa').textContent=lupa?'Afastar lupa':'Usar lupa';
      ac('lupa').disabled=!(abertaA&&abertaB&&girada);
      const ok=abertaA&&abertaB&&girada&&lupa;
      if(ok)finalizada=true;
      const instr=!abertaA||!abertaB?'Retire as duas capas. Preserve o conteúdo pessoal.':
        !girada?'Gire a peça B para alinhar as fileiras de contatos.':
        !lupa?'Aproxime a lupa das duas fileiras alinhadas.':
        'Em A há um vão entre os contatos centrais. Em B um fio de cobre liga os dois.';
      observacao='Só a peça B, do distribuidor, tem uma ponte de cobre entre os contatos centrais.'+(temMassa?' A mídia pessoal pesa 18 g e B pesa '+(18+diferenca)+' g.':'')+' Nenhum conteúdo foi aberto.';
      const contatos=(b)=>`<path d="M-74 53H74V104H-74Z" fill="#0c222d" stroke="#86a1aa" stroke-width="1.5"/>
       ${lista(6,i=>`<rect x="${-68+i*24}" y="58" width="16" height="40" rx="3.4" fill="url(#of-aco)" stroke="#f1d697" stroke-width="1.5"/>`)}
       ${b?'<path d="M-12 74Q0 66 12 74" fill="none" stroke="#391807" stroke-width="11"/><path d="M-12 74Q0 66 12 74" fill="none" stroke="#fc9850" stroke-width="8"/><path d="M-12 73Q0 65 12 73" fill="none" stroke="#ffdbaf" stroke-width="2"/><g fill="#ffefd5" stroke="#cf5827" stroke-width="2"><circle cx="-12" cy="74" r="5"/><circle cx="12" cy="74" r="5"/></g>':''}`;
      const placa=b=>{
        const ab=b?abertaB:abertaA, x=b?397:143;
        const face=ab?`<rect x="-89" y="-111" width="178" height="222" rx="11" fill="url(#of-placa)" stroke="#66aaa0" stroke-width="3"/>
          ${lista(6,i=>`<path d="M${-60+i*24} 58 v-12 L${-35+i*14} 14V-39" stroke="#64baaa" stroke-width="2.5" fill="none"/>`)}
          <path d="M-67 25V-64L-42 -88H16M67 25V-82H42" fill="none" stroke="#9ab4ae" stroke-width="2.5"/>
          ${lista(8,i=>`<path d="M-52 ${-47+i*8}h104" stroke="#d7cd9e" stroke-width="4"/>`)}
          <rect x="-42" y="-55" width="84" height="76" rx="6" fill="#0c1721" stroke="#719293" stroke-width="2"/>
          ${texto(0,-8,b?'B':'A',26,'#c3eae4')}
          <circle cx="-67" cy="25" r="5" fill="#ffdd9b"/><circle cx="67" cy="25" r="5" fill="#ffdd9b"/>
          ${contatos(b)}`:`<rect x="-90" y="-112" width="180" height="224" rx="14" fill="url(#of-azul)" stroke="#92c6fa" stroke-width="3"/>
          <rect x="-77" y="-99" width="154" height="198" rx="8" fill="none" stroke="#0f274a" stroke-width="4"/>
          ${lista(7,i=>`<path d="M${-54+i*18} -80v42" stroke="#163967" stroke-width="10" stroke-linecap="round"/><path d="M${-51+i*18} -79v40" stroke="#6fb3ee" stroke-width="2" stroke-linecap="round"/>`)}
          ${texto(0,17,b?'B':'A',33,'#bde9fa')}
          <path d="M-28 57L0 80L28 57Z" fill="#88c4fd"/>`;
        const massa=ab&&(!b||temMassa)?(18+(b?diferenca:0))+' g':'Capa';
        return `<rect x="${x-107}" y="7" width="214" height="34" rx="9" fill="#091e2f"/>
          ${texto(x,31,b?'B · Distribuidor':'A · Pessoal',20)}
          <ellipse cx="${x}" cy="254" rx="107" ry="36" fill="#020d16" opacity=".7"/>
          ${solido(x,167,169,212,20,b&&!girada?180:0,face,'#0d2938')}
          ${ok?`<g transform="translate(${x} 186)"><rect x="-120" y="-54" width="240" height="108" rx="40" stroke="#c6eafa" stroke-width="4" fill="#0c1b27"/><g transform="scale(1.52) translate(0,-78)">${contatos(b)}</g></g>`:''}
          <rect x="${x-64}" y="296" width="128" height="39" rx="9" fill="#0a1b28"/>
          ${texto(x,323,massa,23,'#9ce4d6')}`;
      };
      return [placa(false)+placa(true),instr,'A, mídia pessoal. B, distribuidor. '+(ok?observacao:instr)];
    }
    function desenho(){
      if(fechada)return;
      seleciona('m2',modo==='2D');seleciona('m3',modo==='3D');seleciona('mar',modo==='RA');
      palco.classList.toggle('of-volume',modo==='3D');
      ac('m3').textContent=modo==='3D'?'Inclinar 3D':'Modelo 3D';
      if(modo==='3D'){
        palco.tabIndex=0;palco.setAttribute('aria-label','Inclinação de '+inclinacao+' graus. Arraste na vertical ou use as setas para cima e para baixo.');
      } else if(modo==='2D'){palco.removeAttribute('tabindex');palco.removeAttribute('aria-label');}
      const [grafico,msg,descricao]=casa?janela():banco?malote():midias();
      arte.setAttribute('aria-label',descricao);
      arte.innerHTML=`<svg viewBox="0 0 540 346" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${defs}${grafico}</svg>`;
      el('.of-msg').innerHTML='<span class="of-passos">'+(finalizada?'Observação disponível':casa?'Ensaio · '+vistos.size+'/4':banco?'Ajuste · '+vistos.size+'/2':'Inspeção sem leitura')+'</span>'+msg;
      ac('guardar').disabled=!finalizada;
      ajustar();
    }
    painel.addEventListener('input',e=>{if(e.target.type==='range')desenho();});
    painel.addEventListener('click',e=>{
      e.stopPropagation();
      const b=e.target.closest('button[data-of]');
      if(!b||b.disabled)return;
      const op=b.dataset.of;
      if(op==='voltar'||op==='guardar'){terminar(op==='guardar');return;}
      if(op==='mar'){ligar();return;}
      if(op==='m3'&&modo==='3D'){inclinacao=inclinacao<30?36:inclinacao<43?53:16;}
      else if(op==='m2'||op==='m3'){desligar();modo=op==='m2'?'2D':'3D';}
      if(op==='reduzir'||op==='ampliar')zoom=limita(zoom+(op==='reduzir'?-.13:.13),.45,1.95);
      if(op==='centrar'){zoom=.86;dx=dy=0;}
      if(/^cl[123]$/.test(op))luz=+op[2];
      if(op==='troca')troca=!troca;
      if(op==='alternar')anterior=!anterior;
      if(op==='capaA'){abertaA=!abertaA;lupa=false;}
      if(op==='capaB'){abertaB=!abertaB;lupa=false;}
      if(op==='girar'){girada=!girada;lupa=false;}
      if(op==='lupa')lupa=!lupa;
      desenho();
    });
    dialog.appendChild(painel);dialog.classList.add('of-aberta');
    desenho();ac('voltar').focus({preventScroll:true});return true;
  }

  const css=`
:host{all:initial;--oro:#eccc86;--ink:#0f1e29;--edge:#435967;--txt:#f5f1e8;--mut:#bfd0d9}
*{box-sizing:border-box}
dialog{padding:0;position:fixed;inset:0;margin:auto;width:min(620px,96vw);max-width:none;max-height:94vh;max-height:94dvh;overflow:hidden;background:linear-gradient(145deg,#172e3a,#0c1620 64%);color:var(--txt);border:1px solid #667e85;border-radius:20px;box-shadow:0 28px 94px #000a;font:16px/1.4 system-ui,sans-serif;color-scheme:dark;text-align:left}
dialog[open]{display:flex;flex-direction:column}
dialog::backdrop{background:#040b13d9;backdrop-filter:blur(5px)}
header,.row,.vistas,nav,.pills,.insp{display:flex;align-items:center;gap:8px}
header,.row{justify-content:space-between}
header{padding:13px 20px;background:linear-gradient(125deg,#1e3947,#172732);border-bottom:1px solid var(--edge)}
header b,header span{display:block}header b{font:600 22px Georgia,serif}header span,.label{color:var(--oro);text-transform:uppercase;font-weight:750;font-size:12px;letter-spacing:1.4px}
main{overflow:auto;overscroll-behavior:contain;padding:14px 20px max(22px,env(safe-area-inset-bottom));scrollbar-width:thin}
nav{margin:0 0 15px;border-bottom:1px solid var(--edge);padding-bottom:11px}
button,summary{font:600 15px/1.35 system-ui,sans-serif;cursor:pointer;color:inherit;min-height:44px;padding:10px 13px;touch-action:manipulation}
button{border:1px solid #536d7c;box-shadow:0 3px #081521;background:linear-gradient(#2c4657,#1d3444);border-radius:11px;text-align:center;overflow-wrap:anywhere}
button:focus-visible,summary:focus-visible{outline:3px solid var(--oro);outline-offset:2px}
button:not(:disabled):hover{border-color:var(--oro);filter:brightness(1.08)}
button:not(:disabled):active{transform:translateY(2px);box-shadow:none}
button:disabled{opacity:.46;cursor:default}nav button,.pills button{flex:1;padding:7px;font-size:14px}
nav button,.alt{background:transparent;box-shadow:none}
.ativo{background:#0c1924;border-color:var(--oro);color:var(--oro);box-shadow:inset 0 -3px var(--oro)}
.prim,.sec{width:100%;margin:6px 0}.prim{background:var(--oro);color:#12202b;border-color:#fffc;box-shadow:0 3px #08131d;font-weight:800}
h2{font:600 clamp(22px,4.3vw,29px)/1.12 Georgia,serif;margin:7px 0 13px;text-wrap:balance}
h3{font-size:16px;margin:15px 0 7px}.mi{color:var(--mut);font-size:14px}p{margin:8px 0 12px;overflow-wrap:anywhere}
.paper,.aviso,.nota{border-left:3px solid var(--oro);background:#fff1;padding:12px 14px;border-radius:0 10px 10px 0;margin-bottom:12px}
.aviso{background:#12272a;color:#c5f5e7;border-color:#81d5b8;font-size:14px}
.nota p{margin-bottom:0}.row{margin:10px 0}.stack{display:grid;gap:8px;flex:1}.stack button:not(.prim){text-align:left}.pills{flex-wrap:wrap;margin:12px 0}.pills button{flex:1 0 auto}
details{margin:9px 0;border-bottom:1px solid var(--edge)}summary{padding-left:0}
.vistas{justify-content:center;gap:0;isolation:isolate}.flecha{min-width:44px;font:28px/1 Georgia,serif;padding:7px;z-index:2}
.scene{--tam:150px;--z:75px;width:202px;height:220px;display:grid;place-items:center;perspective:660px;touch-action:pan-y;user-select:none;position:relative}
.obj{width:var(--tam);height:var(--tam);position:relative;transform-style:preserve-3d;transform:rotateY(var(--graus));}
.lado{position:absolute;inset:0;transform:rotateY(var(--ang)) translateZ(var(--z));backface-visibility:hidden;background:linear-gradient(140deg,#425969,#0e2131);border:1px solid #9fb5b9;border-radius:9px;box-shadow:inset 0 0 26px #0004;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:10px;text-align:center}
.l0{--ang:0deg}.l1{--ang:90deg}.l2{--ang:180deg}.l3{--ang:270deg}
.lado small{font:11px ui-monospace,monospace;letter-spacing:2px;color:#f4e7c7}
.lado b{font:600 14px Georgia,serif}.plano .lado{display:none;transform:none}.plano .lado.atual{display:flex}
.arte{width:97px;height:75px;position:relative;border:3px solid #0f1d26;box-shadow:0 5px 8px #0006,inset 0 0 8px #0008;background:#123144}
.arte i{display:block;position:absolute}
.costa{background:linear-gradient(140deg,#a6c1cb,#345a70 60%,#192d3c);border:5px ridge #b68a59}
.costa i:nth-child(1){width:4px;left:47%;inset-block:0;background:#c29268;z-index:1}
.costa i:nth-child(2){height:4px;top:39%;inset-inline:0;background:#c29268;z-index:1}
.costa i:nth-child(3){border-radius:100% 100% 8% 8%;bottom:0;left:23%;width:20px;height:32px;background:#1d3138;box-shadow:0 -13px 0 -3px #1d3138}
.costa i:nth-child(4){width:50%;height:100%;right:0;background:linear-gradient(108deg,transparent 27%,#fff4 30%,transparent 52%)}
.costa.a1 i:nth-child(3){left:50%}.costa.a2 i:nth-child(3){opacity:0}.costa.a3 i:nth-child(3){left:38%}
.banco{border-radius:11px;background:repeating-linear-gradient(30deg,#88785b,#88785b 1px,#726348 2px,#726348 4px);border-color:#ceb589}
.banco i:nth-child(1){inset:10px -3px auto;height:5px;background:repeating-linear-gradient(90deg,#564c43 0 2px,#e4cf9e 2px 4px)}
.banco i:nth-child(2){left:29px;top:23px;background:#e8e4cc;width:45px;height:30px;transform:rotate(-4deg);border:1px solid #dec7a1}
.banco i:nth-child(3){top:4px;left:14px;height:33px;width:9px;background:#cf6254;border:1px solid #ffb497;border-radius:3px;transform:rotate(15deg)}
.banco i:nth-child(4){background:repeating-linear-gradient(90deg,#121c26 0 2px,transparent 2px 3px);left:35px;top:31px;width:31px;height:14px}
.banco.a1 i:nth-child(3){transform:rotate(-35deg)}.banco.a2 i:nth-child(2){background:#b7c5bf}.banco.a3 i:nth-child(3){left:69px;background:#c67536}
.eco{border-color:#92bfdc;border-radius:4px 4px 13px 4px;background:repeating-linear-gradient(90deg,#164768 0 8px,#338194 8px 9px)}
.eco i:nth-child(1){left:32px;top:12px;width:25px;height:26px;background:#07151e;border:3px inset #4b585d;box-shadow:0 1px 4px #000}
.eco i:nth-child(2){left:8px;right:8px;bottom:0;height:14px;background:repeating-linear-gradient(90deg,#ecb964 0 5px,#113049 5px 9px)}
.eco i:nth-child(3){top:8px;left:8px;width:8px;height:8px;border-radius:50%;background:var(--oro);box-shadow:0 0 7px var(--oro)}
.eco.a2 i:nth-child(4),.eco.a3 i:nth-child(4){bottom:10px;left:14px;width:13px;height:7px;border:2px solid #e1ebff;border-bottom:none}
@media(max-width:560px){main{padding:10px 14px 20px}header{padding:9px 14px}header b{font-size:19px}.insp{flex-direction:column;gap:0}.scene{height:179px;--tam:139px;--z:69.5px}.insp .stack{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px}.insp .stack p{width:100%;margin:1px 0}.insp .alt{order:1}nav{margin-bottom:10px}.pills button{font-size:13px}.insp .label{order:0}.insp p{order:2}.insp .prim{order:3}.mi{margin:6px 0}.paper{padding:10px}}
@media(max-height:460px){header{padding:4px 14px}header span{display:none}main{padding-block:6px}}

.bancada{border:1px solid #607582;border-radius:14px;background:#152733;padding:14px 12px;margin-bottom:14px}
.bancada .mesa{display:flex;align-items:center;gap:18px;justify-content:center;perspective:420px;margin-top:10px}
.mesa .arte{flex:none;transform:rotateY(16deg) rotateX(8deg);box-shadow:4px 4px #06121a,6px 10px 12px #0005}
.mesa .vista1{transform:rotateY(-15deg) rotateX(4deg)}
.mesa .vista2{transform:rotateY(-26deg) rotateX(-3deg)}
.mesa .banco.a2 i:nth-child(3){left:57px;transform:rotate(-18deg)}
.bancada .pills{margin-bottom:0}
.convites{background:linear-gradient(150deg,#483b31,#8f714e);border:2px solid #b1926e;border-radius:7px}
.convites i{width:72px;height:29px;left:9px;top:22px;background:repeating-linear-gradient(90deg,#e6cca0 0 22px,#876641 22px 23px);border:2px solid #ffe5af;border-radius:3px;box-shadow:0 3px 4px #0006;transform:rotate(10deg)}
.convites i:nth-child(2){transform:translateY(-8px) rotate(-12deg)}
.convites i:nth-child(3){transform:translateY(9px) rotate(6deg)}
.convites i:nth-child(4){width:16px;height:16px;top:30px;left:38px;background:radial-gradient(#cc7553,#993729);border-radius:50%;border:2px solid #c35c3e}
.convites.a1 i:nth-child(3){transform:rotate(-28deg)}.convites.a2 i:nth-child(3){transform:rotate(0deg) translateY(16px)}.convites.a3 i:nth-child(2){transform:translateY(-18px)}
.bancada{padding:0 13px}.bancada[open]{padding-bottom:10px}.bancada[open] .label{display:none}
.pills button{white-space:normal;max-width:100%;overflow-wrap:anywhere}
.stack,.insp,.insp .stack,.vistas{min-width:0}.stack{grid-template-columns:minmax(0,1fr)}
.stack .prim{margin-block:3px}.pills.fontes{gap:6px}
.papel{border:none;margin:3px 0}.papel summary{color:var(--mut);font-size:14px}
dialog{max-width:calc(100vw - env(safe-area-inset-left) - env(safe-area-inset-right) - 12px);max-height:min(95dvh,calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 8px))}
@media(max-width:560px){
 .pills{margin-block:7px}.insp .pills{display:grid;grid-template-columns:1fr 1fr;width:100%;gap:6px}.insp{gap:0}
 .insp .stack{width:100%}.scene{width:min(196px,54vw);height:165px;--tam:129px;--z:64.5px}
 .lado{gap:6px}.label{letter-spacing:1px;font-size:11px}
 .row{margin:7px 0}p{margin:5px 0 8px}.paper,.aviso,.nota{margin-bottom:8px}
 h3{margin:8px 0 6px}h2{font-size:22px;margin:6px 0 9px}nav{padding-bottom:7px;margin-bottom:9px}
 main{padding:10px 12px 14px}header{padding:7px 14px}
 .bancada .mesa{gap:9px;font-size:14px}.bancada .mesa strong{overflow-wrap:anywhere}
}
@media(max-height:480px) and (min-width:561px){
 header{padding:4px 16px}header span{display:none}main{padding-top:6px}nav{margin-bottom:6px;padding-bottom:4px}.scene{height:161px;--tam:130px;--z:65px}
}
summary{list-style:none}summary::-webkit-details-marker{display:none}
summary:before{content:'›';display:inline-block;width:17px;color:var(--oro);font:bold 20px/1 Georgia}
details[open]>summary:before{transform:rotate(90deg);transform-origin:28% 53%}
@media(max-width:360px), (max-height:690px) and (max-width:560px){
 header{padding:4px 10px}header span{display:none}header b{font-size:18px}
 main{padding:6px 10px 10px;font-size:14px}h2{font-size:19px;margin:6px 0}
 button{font-size:14px;padding:6px 8px}
 .paper,.aviso,.nota{padding:6px 8px}
 .row,.pills{margin:4px 0}.insp .stack p{font-size:13px}
 .scene{height:127px;--tam:102px;--z:51px}.lado{gap:1px}.lado .arte{transform:scale(.9)}
 main[data-tela=inicio] .insp .pills{display:flex;gap:4px}
 main[data-tela=inicio] .insp .pills button{padding:4px 3px;font-size:12px}
}

textarea,select{font:inherit;color:var(--txt);background:#0b1720;border:1px solid var(--edge);border-radius:9px;padding:10px;min-height:44px}
textarea{display:block;width:100%;margin:5px 0 10px;resize:vertical}
select{min-width:72px}
.opinar label:not(.mi){display:flex;align-items:center;gap:8px;justify-content:space-between;margin:5px 0}
.curso{margin:12px 0;color:var(--mut);font-size:14px}
.curso strong,.pericia button,.preguntas b,.perguntas b{color:var(--oro)}
.faixa{display:flex;gap:4px;margin-top:7px}
.faixa i{flex:1;height:6px;border-radius:3px;background:#445663}
.faixa .sim{background:var(--oro)}
.faixa .talvez{background:#a4b5c1}
.retorno{margin:12px 0;padding:12px 16px;border:1px solid #70bea7;border-radius:10px;color:#d4ffed;background:#17413870}
.anotar,.voz,.oficio{margin:1px 0;border-color:#344e5d}
.anotar summary,.voz summary,.oficio summary{font-size:14px;color:var(--mut)}
.oficio summary{color:var(--oro)}.pills .mi{font-size:13px}
.perguntas b{margin-right:6px;font:600 14px system-ui}
.papel summary,.anotar summary,.voz summary,.oficio summary,button,summary{min-height:44px}
.preparar{display:flex;align-items:start;justify-content:space-between;gap:8px}
.preparar>details{min-width:0;flex:1;border-bottom:0}
.preparar>button{max-width:49%;margin:0}
.preparar:has(>p),.preparar:has(details[open]){display:block}
.preparar:has(>p)>button,.preparar:has(details[open])>button{max-width:100%}
.opinar label:has(select[data-nota=valor]){display:block}
select[data-nota=valor]{display:block;width:100%;max-width:100%;margin-top:8px}
.lado-ata,.lado-controle{min-width:0}
main[data-tela=fim] .lado-controle .mi{margin-block:6px}
main[data-tela=fim] .lado-controle button{margin:4px 0}
.voz{border-left:3px solid #71c9b7;padding-left:10px}
.voz summary{color:#a9e1d5}
.voz .paper{border-color:#71c9b7;margin:4px 0;padding:8px 10px}
.pills.fontes button,.oficio button{white-space:normal;min-width:0}
.voz,.oficio{overflow-wrap:anywhere;min-width:0}
main[data-tela=inicio]>.voz{margin:4px 0}
main[data-tela=inicio]>.voz>summary{min-height:40px;padding:9px 0}
main[data-tela=limite] .stack button{width:100%;font-size:14px}
@media(min-width:770px){
  dialog:has(main[data-tela=limite]){width:min(920px,96vw)}
  main[data-tela=limite]{display:grid;grid-template-columns:1fr 1fr;column-gap:20px;align-items:start}
  main[data-tela=limite] nav,main[data-tela=limite] h2{grid-column:1/-1}
}
.fala{color:#dcf7f1;padding:7px 12px;font:italic 16px/1.35 Georgia,serif;background:#162f36;border-left:3px solid #71c9b7}
.fala strong{font:600 14px/1.4 system-ui,sans-serif;color:#a9e1d5}.fala small{display:block;color:#b6ced1;font:13px/1.4 system-ui,sans-serif;margin-top:5px}
main[data-tela=limite] .pills{margin:3px 0}
main[data-tela=limite] .pills button{min-width:0;flex:1 1 120px}
main[data-tela=limite] .lado-controle h3{margin:9px 0 6px}
main[data-tela=limite] .stack{gap:6px}
main[data-tela=limite] .stack button{padding:8px 10px}
.leitura,.primeira{min-width:0}

/* Caderno. A faixa de navegação não acompanha a rolagem das provas. */
dialog{
 inset:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);
 max-height:min(97dvh,calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 6px));
 background:radial-gradient(ellipse at top right,#254457,transparent 56%),linear-gradient(156deg,#162d3a,#09141f 80%);
 border-color:#637f8b;box-shadow:0 30px 90px #01060b99;overflow-wrap:anywhere
}
header{flex:none;padding:10px 18px;gap:14px;background:#07141e52}
header b{font-size:20px}
header nav{flex:1;max-width:400px;margin:0 0 0 auto;padding:0;border:0;gap:5px}
header nav button{white-space:nowrap;border:1px solid transparent;color:#c9d9e1;flex:1 1 auto}
header nav button:disabled{opacity:1;color:#91a7b3}
header nav .ativo{box-shadow:inset 0 -3px var(--oro);background:#091923;color:var(--oro);border-color:#455f6d}
.sair{display:flex;align-items:center;justify-content:center;padding:6px 9px;gap:5px}
.sair span{letter-spacing:0;color:inherit;text-transform:none;font-size:14px}
main{min-height:0;scroll-padding-block:10px;padding:18px 22px 22px}
main>*{min-width:0}main>h2:first-child{margin-top:0}
main section{min-width:0}
main button{background:linear-gradient(#314f61,#203848);border-color:#5b7685;box-shadow:inset 0 1px #ffffff15,0 3px 0 #04111d}
main button.alt{background:#11232f;box-shadow:none}
main button.prim{background:linear-gradient(#ffffff29,transparent 65%,#0001),var(--oro);border-color:#ffffff85;box-shadow:inset 0 1px #ffffff4a,0 3px 0 #060f18}
main button.ativo{background:#0b1b26;border-color:var(--oro);box-shadow:inset 0 -3px var(--oro)}
main .stack button.ativo{text-align:left;border-left-width:4px;box-shadow:inset 0 1px #fff1}
main .confianca button.ativo{color:#a1f4db;border-color:#7adbc0;background:#103331;box-shadow:inset 0 -3px #7adbc0}
main .confianca{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
main :is(.nota,.paper,.retorno,.aviso){padding:10px 13px;margin:0 0 10px}
.nota p{margin-top:4px}
.nota .label{font-size:12px;letter-spacing:1px}
.row strong{color:#a5ecd9}
summary{display:flex;align-items:center;line-height:1.26}
summary:before{flex:none}
summary:hover,details[open]>summary{color:var(--oro)}
summary:focus-visible,button:focus-visible,textarea:focus-visible,select:focus-visible{outline:3px solid #a6f6de;outline-offset:2px}
textarea,select{font-size:16px;min-width:0;max-width:100%}
dialog .opinar label select{min-width:66px}
.prim,.sec{margin-block:4px}
.consultas,.acoes,.assinar,.proximos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:10px 0}
.consultas>:only-child,.acoes>:only-child,.proximos :is([data-a=rever],[data-a=retomar]){grid-column:1/-1}
.consultas>*{min-width:0}
.consultas details{margin:0;border-radius:10px;border:1px solid #445e6b;background:#0d1f2b9e;padding:0 9px}
.consultas details[open]{grid-column:1/-1;padding-bottom:9px}
.consultas summary{color:#ccdee6;padding:5px 0;font-size:14px}
.consultas details.oficio summary{color:#a5e6d7}
.consultas summary:before{width:15px}
.consultas .pericia button{height:auto;min-height:100%}
main :is(.acoes,.assinar,.proximos,.consultas) button{margin:0}
main .pericia button{padding:6px;font-size:14px}
main .lado-controle h3:first-child,main :is(.leitura,.primeira,.lado-ata,.lado-controle,.provas,.passos)>:first-child{margin-top:0}
main :is(.leitura,.primeira,.lado-ata,.lado-controle,.provas,.passos)>:last-child{margin-bottom:0}
main[data-tela=fim] .lado-ata>.label{margin-bottom:7px}
main .lado-controle .fontes button{flex:1 1 auto;min-width:0}
main .provas .mi{margin-bottom:0}
main[data-tela=campo] .row{margin-top:0}
main[data-tela=campo] .row .alt{font-size:14px}
main .consultas .opinar label:has(select[data-nota=valor]){display:block}
main[data-tela=arquivo]>details{border:1px solid var(--edge);background:#0b1c2777;border-radius:10px;padding:0 10px}
main[data-tela=arquivo]>details[open]{padding-bottom:8px}
main[data-tela=escolher] .perguntas{margin-bottom:12px}
@media(min-width:700px){
 dialog:has(main:is([data-tela=campo],[data-tela=leitura],[data-tela=ata],[data-tela=fim],[data-tela=limite],[data-tela=escolher],[data-tela=arquivo])){width:min(960px,96vw)}
 main:is([data-tela=campo],[data-tela=leitura],[data-tela=ata],[data-tela=fim],[data-tela=limite]){
  display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-content:start;align-items:start;column-gap:24px
 }
 main:is([data-tela=campo],[data-tela=leitura],[data-tela=ata],[data-tela=fim],[data-tela=limite])>:not(section){grid-column:1/-1}
 main:is([data-tela=campo],[data-tela=leitura],[data-tela=ata],[data-tela=fim],[data-tela=limite])>section+section{border-left:1px solid var(--edge);padding-left:22px}
 main .perguntas{grid-template-columns:1fr 1fr}
 main .provas .insp{display:grid;grid-template-columns:1fr 1fr;gap:9px}
 main .provas .scene{width:120px;--tam:110px;--z:55px;height:146px}
 main .provas .lado{gap:3px}
 main .provas .flecha{padding:0}
 main .provas .vias{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
}
@media(min-width:920px){main .perguntas{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(max-width:699px){
 header{padding:6px 10px;gap:8px}
 header>div,header .sair span{display:none}
 header nav{max-width:none}
 .sair{width:44px;flex:none}
 main{padding:13px 14px 15px}
 main section+section{margin-top:13px}
 main h2{margin:5px 0 12px;font-size:22px}
 main h3{margin:10px 0 7px}
 main .mi{font-size:14px;line-height:1.35}
 main :is(.stack,.pills,.consultas,.proximos,.assinar,.acoes){gap:7px}
 main .pills button{font-size:14px;padding:6px}
 main .pills{margin:8px 0}
 main .consultas details{padding-inline:7px}
 main :is(.assinar,.proximos,.acoes) button{font-size:14px;padding:6px}
 main .provas .insp .stack button{margin:0}
}
@media(max-height:550px) and (min-width:700px),(max-width:360px),(max-height:740px) and (max-width:699px){
 dialog{border-radius:15px;line-height:1.28}
 header{padding:4px 10px;gap:6px}
 header>div>span{display:none}
 header nav button{padding:5px 4px}
 main{font-size:14px;padding:7px 10px 10px}
 main h2{font-size:19px;line-height:1.13;margin:3px 0 7px}
 main h3{font-size:15px;margin:5px 0}
 main .mi{line-height:1.26;margin:5px 0}
 main .label{font-size:11px;letter-spacing:.9px}
 main :is(button:not(.flecha),summary,.pills button){font-size:14px;line-height:1.22;padding:4px 6px}
 main .consultas summary{padding:3px 0}
 main .consultas details{padding-inline:6px}
 main :is(.stack,.pills,.proximos,.assinar,.acoes,.consultas){gap:6px}
 main :is(details,.pills,.row,.proximos,.assinar,.acoes,.consultas){margin-block:6px}
 main .consultas details{margin:0}
 main :is(.nota,.paper,.retorno,.aviso){padding:6px 9px;margin:0 0 6px}
 main .nota p{margin-top:3px}
 main .provas .row{margin-block:0 5px}
 main .provas>details summary{padding:3px 0}
 main .lado-controle .fontes button{padding:4px 5px}
 main .confianca button{padding-inline:2px}
 main section+section{margin-top:8px}
}
@media(min-width:700px) and (max-height:550px){
 header{padding-inline:14px}
 main{padding-inline:14px}
 main:is([data-tela=campo],[data-tela=leitura],[data-tela=ata],[data-tela=fim],[data-tela=limite]){column-gap:14px}
 main:is([data-tela=campo],[data-tela=leitura],[data-tela=ata],[data-tela=fim],[data-tela=limite])>section+section{margin-top:0;padding-left:14px}
 main:is([data-tela=leitura],[data-tela=campo],[data-tela=fim],[data-tela=ata])>:is(.label,h2,.aviso){grid-column:1}
 main:is([data-tela=leitura],[data-tela=campo],[data-tela=fim],[data-tela=ata])>section+section{grid-area:1/2/8/3}
 main .provas .vias{grid-template-columns:repeat(4,minmax(0,1fr))}
}
main[data-tela=fim] .lado-controle .proximos button{margin:0}
.proximos:has([data-a=retomar]) :is([data-a=retomar],[data-a=rever]){grid-column:auto}
main .row details{margin:0;border:none}
main .row summary{padding:0 4px;justify-content:flex-end}
main .row:has(details[open]){display:block}
main .row:has(details[open]) summary{justify-content:start}
main .row:has(summary) strong{flex:none}
main .passos .vias{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin-top:0}
main .sustentam{display:flex;align-items:center;gap:10px}
main .sustentam .mi{font-weight:400;flex:1;margin:0}
main .lado-controle .fontes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}
main .lado-controle .fontes:has(:only-child){grid-template-columns:1fr}
main .lado-controle .fontes:has(button:nth-child(2):last-child:is([data-a=v4],[data-a=v5],[data-a=v6],[data-a=v7])){grid-template-columns:minmax(0,2fr) minmax(0,3fr)}
main .arquivo-acoes{display:grid;gap:8px;margin-top:12px}
main .arquivo-acoes button{margin:0}
@media(min-width:700px){
 main .arquivo-acoes{grid-template-columns:repeat(3,minmax(0,1fr))}
 main .provas .insp{grid-template-columns:220px minmax(0,1fr)}
 main .provas .scene{width:126px;--tam:108px;--z:54px;height:144px}
 main .provas .lado{gap:1px}
 main .provas .lado .arte{transform:scale(.85)}
 main .provas .insp .stack{gap:5px}
 main .provas .insp .stack p{margin:0}
 main .provas .insp .stack button{margin:0;padding:5px}
}
@media(min-width:700px) and (max-width:915px){
 main .provas .insp{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
 main .provas .vistas{display:grid;grid-template-columns:repeat(2,minmax(44px,1fr));gap:4px}
 main .provas .scene{grid-area:1/1/2/3;justify-self:center;height:120px}
 main .provas .flecha{width:100%}
}
@media(min-width:700px) and (max-height:550px){
 main[data-tela=limite]>h2{grid-column:1}
 main[data-tela=limite]>section+section{grid-area:1/2/5/3}
 main[data-tela=limite] .lado-controle h3{margin:0 0 5px}
 main[data-tela=limite] .stack button{padding:4px 7px}
}
@media(max-width:699px) and (max-height:740px){
 main[data-tela=campo] .row{margin-bottom:3px;gap:4px}
 main .row summary{padding-inline:0}
 main .row:has(summary) strong{flex:1}
 main .row details{flex:none}
 main .provas .insp{display:grid;grid-template-columns:116px minmax(0,1fr);gap:10px}
 main .provas .vistas{display:grid;grid-template-columns:repeat(2,1fr);gap:4px}
 main .provas .scene{grid-area:1/1/2/3;width:116px;height:112px;--tam:100px;--z:50px}
 main .provas .lado{gap:0}
 main .provas .lado .arte{transform:scale(.82)}
 main .provas .stack{display:grid;gap:4px}
 main .provas .stack p{margin:0;font-size:14px}
 main .provas .stack button{margin:0;padding:2px}
 main .provas .stack .alt{order:3}
 main .provas .stack .prim{order:4}
 main .provas .stack .label{order:1}
 main .provas .stack p{order:2}
 main[data-tela=limite] .lado-controle h3{margin:0 0 5px}
 main[data-tela=limite] .stack button{padding:4px 7px}
 main[data-tela=ata] .lado-ata .stack button,main[data-tela=leitura] .primeira .stack button{padding:3px 6px}
 main .sustentam{gap:6px}
 main .sustentam .mi{max-width:65%}
}
/* Aparelhos curtos: manter a evidência ao lado da identificação da fonte. */
@media(max-width:399px) and (max-height:640px){
 main:not([data-tela=inicio]){padding:5px 7px 8px}
 main:not([data-tela=inicio]) h2{text-wrap:pretty;margin-bottom:5px}
 main:is([data-tela=campo],[data-tela=leitura]) .nota>:is(.label,p){display:inline}
 main:is([data-tela=campo],[data-tela=leitura]) .nota>.label:after{content:' · '}
 main .passos>.stack:has(button:nth-child(2)){grid-template-columns:repeat(2,minmax(0,1fr))}
 main .passos>.stack button{padding-inline:4px;text-align:center}
 main .provas .row{margin-bottom:0}
 main section+section{margin-top:5px}
 main .lado-controle .pills{margin-block:5px}
 main .consultas{margin-block:5px}
 main .lado-ata .consultas .anotar summary{line-height:1.2}
 main[data-tela=limite] .stack button{padding-block:3px}
 main[data-tela=campo] .passos .vias{gap:5px}
 main[data-tela=campo] .passos .pills{margin:0 0 5px}
 main[data-tela=leitura] .primeira h3{margin-top:0}
 main[data-tela=fim] :is(.paper,.retorno){padding:5px 7px}
}

/* Abertura do caso: fato, contato e peça consultável. */
.abertura{display:grid;gap:12px;align-items:start}
.abertura :is(.contexto,.consulta,.preparar,.contatos){min-width:0}
.abertura .rotulo{display:flex;justify-content:space-between;align-items:center;gap:9px}
.abertura .saldo{flex:none;color:#b3f1da;border:1px solid #448071;border-radius:18px;padding:2px 9px;background:#133634;font:700 14px/1.3 system-ui}
.abertura .contexto>.paper{margin:0 0 6px}
.abertura .contatos,.abertura .preparar{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;gap:6px}
.abertura .contatos details,.abertura .preparar details{margin:0;min-width:0;border:1px solid var(--edge);border-radius:10px;padding:0 10px;background:#0a192555}
.abertura .contatos .voz{border-color:#407d76;background:#13363388}
.abertura :is(.contatos,.preparar) summary{display:flex;align-items:center;flex-wrap:wrap;padding:3px 0;line-height:1.22;font-size:14px}
.abertura :is(.contatos,.preparar) details[open]{grid-column:1/-1;padding-bottom:8px}
.abertura :is(.contatos,.preparar):has(details[open])>details{grid-column:1/-1}
.abertura .preparar>button{max-width:none;margin:0;align-self:stretch;padding:6px}
.abertura .preparar:has(details[open])>button{grid-column:1/-1}
.abertura .insp .stack .alt{text-align:center}
.abertura .insp .stack p{margin:0}
.abertura .insp .stack button{margin:0;padding:6px 8px}
.abertura .vias{margin:10px 0 0;gap:6px}
main[data-tela=inicio] .abertura .vias button{font-size:14px;padding:5px}
.abertura .consulta .scene{background:radial-gradient(ellipse at 50% 60%,#86e3df21,transparent 73%)}
.abertura .consulta .lado{box-shadow:inset 0 1px 2px #ffffff48,inset 0 0 16px #0002,0 9px 16px #07132099}
.abertura .contatos .voz:not([open]) .nome-contato,.abertura .contatos .papel:not([open]) .nome-papel{display:none}
.abertura .contatos .papel[open] .nome-papel:after{content:" · ";white-space:pre}
.abertura .consulta{margin:0}
.abertura .consulta .vias{margin-bottom:0}
@media(min-width:700px){
 dialog:has(main[data-tela=inicio]){width:min(960px,96vw)}
 main[data-tela=inicio] .abertura{grid-template-columns:minmax(0,1fr) minmax(0,1.32fr);gap:10px 22px}
 .abertura .consulta{grid-area:1/2/3/3;align-self:center}
 .abertura .preparar{grid-area:2/1}
 .abertura:has(.contexto details[open]){grid-template-rows:auto 1fr}
 .abertura:has(.contexto details[open]) .contexto{grid-area:1/1/3/2}
 .abertura:has(.contexto details[open]) .consulta{grid-area:1/2}
 .abertura:has(.contexto details[open]) .preparar{grid-area:2/2}
 .abertura .consulta .insp{gap:12px}
 main[data-tela=inicio] .abertura .consulta .scene{width:175px;height:205px;--tam:145px;--z:72.5px}
 .abertura .consulta .vias{display:grid;grid-template-columns:auto auto auto auto}
}
@media(max-width:699px){
 .abertura .consulta .insp{flex-direction:column;gap:4px}
 .abertura .consulta .scene{height:162px}
 .abertura .consulta .insp .stack{display:grid;width:100%;grid-template-columns:1fr auto;gap:6px;align-items:center}
 .abertura .consulta .stack .label{grid-area:1/1;order:0}
 .abertura .consulta .stack .alt{grid-area:1/2;order:0}
 .abertura .consulta .stack p,.abertura .consulta .stack .prim{grid-column:1/-1;order:0}
}
@media(min-width:700px) and (max-height:580px), (min-width:700px) and (max-width:899px), (max-width:699px) and (max-height:768px){
 main[data-tela=inicio]{padding:6px 10px 8px;font-size:14px;line-height:1.26}
 main[data-tela=inicio] .abertura{gap:6px 14px}
 main[data-tela=inicio] .abertura .contexto h2{font-size:19px;margin:4px 0}
 main[data-tela=inicio] .abertura .contexto>.paper{font-size:14px;padding:5px 8px}
 .abertura .rotulo .label{font-size:11px;letter-spacing:.9px}
 .abertura .saldo{padding:1px 7px}
 .abertura :is(.contatos,.preparar) :is(details,button){padding-inline:6px;font-size:14px}
 .abertura .consulta .insp{display:grid;grid-template-columns:116px minmax(0,1fr);gap:10px;align-items:center}
 .abertura .consulta .vistas{display:grid;grid-template-columns:repeat(2,1fr);gap:4px 6px}
 main[data-tela=inicio] .abertura .consulta .scene{grid-area:1/1/2/3;width:116px;height:112px;--tam:100px;--z:50px}
 main[data-tela=inicio] .abertura .consulta .lado{gap:0}
 main[data-tela=inicio] .abertura .consulta .lado .arte{transform:scale(.82)}
 .abertura .consulta .insp .stack{grid-template-columns:minmax(0,1fr);gap:4px}
 .abertura .consulta .stack .label{grid-area:auto;display:block}
 .abertura .consulta .stack .alt{grid-area:auto;order:3}
 .abertura .consulta .stack p,.abertura .consulta .stack button{font-size:14px;line-height:1.24;padding:0}
 .abertura .consulta .stack .prim{order:4}
 .abertura .consulta .vias{gap:5px;margin-top:6px}
}
@media(min-width:700px) and (max-height:580px), (min-width:700px) and (max-width:899px){
 .abertura .consulta .insp{grid-template-columns:212px minmax(0,1fr)}
 .abertura .consulta .vistas{display:flex;gap:4px}
 .abertura .consulta .vias{grid-template-columns:repeat(2,1fr)}
}
@media(min-width:790px) and (max-height:580px), (min-width:790px) and (max-width:899px){
 .abertura .consulta .vias{grid-template-columns:auto auto auto auto}
}
.abertura .contatos .voz .nome-contato{margin-left:4px}
main[data-tela=inicio] .abertura .consulta .flecha{min-width:44px;flex-shrink:0}
@media(max-height:625px) and (max-width:560px){
 main[data-tela=inicio] .abertura:not(:has(details[open])){grid-template-columns:1.1fr .89fr .93fr 1.14fr;gap:4px}
 .abertura:not(:has(details[open])) :is(.contexto,.contatos,.preparar){display:contents}
 .abertura:not(:has(details[open])) :is(.rotulo,h2,.contexto>.paper,.contexto>details,.consulta){grid-column:1/-1}
 main[data-tela=inicio] .abertura:not(:has(details[open])) .contexto :is(h2,.paper){margin:0}
 .abertura:not(:has(details[open])) .consulta{order:1}
 .abertura:not(:has(details[open])) :is(.contatos,.preparar) :is(button,details){padding:0 2px;line-height:1.1}
 .abertura:not(:has(details[open])) :is(.contatos,.preparar) summary{justify-content:center;text-align:center;gap:2px;line-height:1.1;flex-wrap:nowrap}
 .abertura:not(:has(details[open])) :is(.contatos,.preparar) summary:before{width:8px}
 .abertura:not(:has(details[open])) .contatos .papel:not([open]) .nome-papel{display:block;margin:0}
 .abertura:not(:has(details[open])) .funcao{display:none}
}
@media(max-width:699px) and (max-height:880px) and (min-height:769px){
 main[data-tela=inicio]{padding:10px 12px 12px}
 .abertura{gap:9px}
 .abertura .contexto h2{margin:5px 0 8px}
 .abertura .contexto>.paper{padding:8px 11px}
 .abertura .consulta .scene{height:156px}
}
@media(max-width:699px){
 main[data-tela=inicio] .abertura .consulta .vias{display:flex;gap:5px}
 main[data-tela=inicio] .abertura .consulta .vias button{flex:1 0 auto;padding-inline:4px}
}
@media(max-width:379px){
 main[data-tela=inicio]{padding-inline:7px}
 main[data-tela=inicio] .abertura .consulta .vias{gap:4px;margin-inline:-2px}
 main[data-tela=inicio] .abertura .consulta .vias button{font-weight:500;padding-inline:2px;letter-spacing:-.2px}
}
`;
  w.MosaicoCaso=Object.freeze({iniciar,abrir,abrirBalanco,fecharPartida,resumo,fechar:sair});
})(window);
