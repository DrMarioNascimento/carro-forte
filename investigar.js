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
        "O coletor levou um volume fechado. Quem deu o alarme viu o saco no chão.",
        "A prancheta registra a retirada às 8h06. A abertura na regional ainda está pendente.",
        "Na simulação, trocar as notas por enchimento de mesma massa mantém o peso registrado na coleta.",
        "Informar a pesagem e pedir localização do volume na agência."
      ],
      [
        "Qual embalagem ficou no chão?",
        "A etiqueta 41 aparece em dois registros. O perito anotou uma marca na costura de cada embalagem. Qual descrição vai na ata?",
        "Costura azul no chão e branca na coleta.",
        "Costura branca no chão e azul na coleta.",
        "O saco aberto, de 0,4 kg, tem linha azul na bainha.",
        "O coletor lembra da costura branca junto à alça do malote que levou.",
        "Na foto anterior à saída, a alça do volume de 5,1 kg aparece junto à costura branca.",
        "Sob a mesma luz, a linha do saco do chão continua azul e a amostra da alça despachada continua branca.",
        "Costura azul no chão e azul na coleta."
      ],
      [
        "A massa confere?",
        "O lote 41 declara R$ 480 mil em notas de cem. Classifique a pesagem bruta pela faixa de referência da agência.",
        "A leitura ficou no centro da faixa.",
        "A leitura ficou no limite superior.",
        "O visor da balança de saída registra 5,1 kg.",
        "A conferente anotou 5,1 kg, a 0,1 kg de cada limite.",
        "A tabela em vigor na coleta admite de 5,0 a 5,2 kg, já com a embalagem.",
        "Ao reproduzir a carga registrada, o ponteiro fica a 0,1 kg de cada limite da faixa.",
        "A leitura ficou no limite inferior."
      ],
      [
        "Que lacre conferir na chegada?",
        "O livro de saída traz duas marcas para o lote 41. A regional quer saber como elas devem aparecer antes da abertura.",
        "Procurar {novo} no malote e {antigo} no termo de remoção.",
        "Procurar {antigo} no malote e {novo} no termo de remoção.",
        "O fragmento preso ao termo de remoção traz a marca {antigo}.",
        "O agente de custódia anotou {novo} no fechamento para transporte.",
        "O registro de ruptura de {antigo} antecede a aplicação de {novo}.",
        "Na réplica há um único encaixe, junto à alça. A peça retirada já não trava.",
        "Procurar {antigo} na alça e {novo} na boca do malote."
      ],
      [
        "Quando terminou a contagem na regional?",
        "O arquivo reúne a chamada da agência, a coleta e um boletim de conferência. A hora em que a agência recebeu a notícia está em outra ficha.",
        "A regional terminou a contagem às 8h40.",
        "A regional terminou a contagem às 8h06.",
        "O boletim traz o carimbo das 8h40 ao lado da soma das cédulas.",
        "Na regional, a conferente registrou o total 34 minutos após a chamada das 8h06.",
        "Às 8h06 saiu a ficha de coleta. O total foi liberado 34 minutos depois.",
        "Ao ordenar as vias pelos carimbos, o primeiro documento com contagem por denominação é o das 8h40.",
        "A regional terminou a contagem às 8h34."
      ],
      [
        "De onde veio a faixa de peso?",
        "O conferente oferece a tabela usada na saída como segunda confirmação. A auditoria pede a origem dos números impressos.",
        "Estimativa a partir da quantia declarada.",
        "Medição a partir dos maços no balcão.",
        "O cabeçalho traz a quantia declarada e a denominação. A coluna de saída mostra pesos previstos.",
        "A conferente preencheu o formulário com os dados da declaração antes de receber o malote.",
        "A impressão precedeu tanto o preparo do lote quanto a chegada do veículo.",
        "Ao mudar apenas a denominação na declaração de teste, a faixa impressa muda mesmo com a balança desligada.",
        "Medição a partir da carga no veículo."
      ],
      [
        "O que foi vinculado ao lacre?",
        "A regional precisa localizar a ficha que recebeu o código {novo} durante o fechamento. Qual vínculo aparece no arquivo?",
        "O lacre e o invólucro de costura branca.",
        "O lacre e a relação dos maços internos.",
        "A etiqueta com {novo} está presa à alça de costura branca. O canhoto identifica a embalagem.",
        "O agente escaneou o código da alça e depois o selo. Não abriu a relação dos maços.",
        "O sistema registrou dois campos no fechamento, embalagem e selo. A folha de cédulas só foi criada no destino.",
        "No terminal de treino, dois conjuntos de maços diferentes produzem a mesma ficha quando se mantêm a alça e o lacre.",
        "O lacre e a relação de séries das cédulas."
      ],
      [
        "Em que intervalo o malote ficou sem lacre?",
        "A prancheta registra a porta, o mecanismo da trava e a retirada do veículo em linhas separadas. A cópia da regional perdeu a legenda.",
        "De 7h58min36s até {fim}.",
        "De 7h58min24s até {fim}.",
        "O sensor da trava de {antigo} registrou ruptura às 7h58min36s.",
        "O vigia viu a porta abrir doze segundos antes de ouvir a trava romper. O novo selo entrou às {fim}.",
        "A porta abriu às 7h58min24s. A trava rompeu doze segundos depois. O registro de aplicação de {novo} indica {fim}.",
        "Na reprodução sincronizada, a trava antiga resiste até 7h58min36s. A nova prende a boca às {fim}.",
        "De 7h58min48s até {fim}."
      ],
      [
        "Quanto mudou o valor do lote no ensaio?",
        "A oficina simulou a passagem de um lote de treino entre dois inventários. Os números do exercício não comprovam o saldo da agência. Os maços do ensaio estão identificados. Registre a diferença líquida.",
        "O saldo aumentou {treinoValor}.",
        "O saldo diminuiu {treinoValor}.",
        "Na bandeja de origem, as fichas somam {treinoAntes}. Na de destino, {treinoDepois}. As duas trazem o código do exercício.",
        "“Vi o lote de treino partir com {treinoAntes}. Na última bandeja, conferi os {treinoDepois}.”",
        "O primeiro inventário do ensaio soma {treinoAntes}. O registro final, vinculado ao mesmo lote, soma {treinoDepois}.",
        "O contador independente fechado no zero mostra um acréscimo de {treinoValor} depois de todas as entradas e saídas.",
        "O saldo aumentou {treinoOutro}."
      ],
      [
        "Quantas observações deram origem aos telefonemas?",
        "Dois atendentes ligaram para a central após o alarme. A auditoria precisa reconstruir o caminho da informação.",
        "Os dois retransmitiram um único aviso de rádio.",
        "Um viu a cena e o outro retransmitiu o rádio.",
        "As duas fichas trazem a referência da mesma transmissão de rádio no campo de origem.",
        "Nenhum atendente via o balcão. Ambos repetiram o alerta ouvido no alto-falante.",
        "Um único aviso pelo rádio antecedeu as duas chamadas. Os atendentes só chegaram ao salão depois.",
        "Sem a gravação, nenhum dos dois consegue descrever o que aconteceu junto ao saco.",
        "Os dois relataram o que viram de pontos distintos."
      ],
      [
        "Quais campos a equipe recuperou?",
        "O terminal da porta integra leitor de cartão, câmera e biometria. Duas colunas sobreviveram à falha. Localize os dados disponíveis.",
        "Código do cartão e número da porta.",
        "Código do cartão e imagem do portador.",
        "Na fita do leitor aparecem os campos de chip e de acesso físico. A porta consta como P2.",
        "A técnica recuperou a coluna da porta e a do chip. A trilha de vídeo e a de biometria falharam.",
        "Cada uso gera uma linha com hora, porta e chip. As imagens ficam em outro sistema.",
        "Dois funcionários usam o mesmo cartão na porta P2 e produzem linhas iguais, exceto pela hora.",
        "Número da porta e digital do portador."
      ],
      [
        "Qual fechamento permite comparar ontem e hoje?",
        "A agência procura o saldo anterior do lote 41. Há três fichas da véspera, numeradas 16, 17 e 18. Qual anexar?",
        "Anexar a ficha 17.",
        "Anexar a ficha 16.",
        "A via de hoje indica que a série do lote 41 termina em K. A ficha 16 termina em J.",
        "A funcionária fechou o lote 41 logo depois de arquivar a ficha 16. Usou a numeração em sequência.",
        "O livro registra, na ordem, as séries J, K e L nas fichas 16 a 18.",
        "Ao sobrepor o canhoto do lote 41 às três vias, a série e a perfuração coincidem com a ficha 17.",
        "Anexar a ficha 18."
      ],
      [
        "Quantas entregas houve no ensaio?",
        "Dois comprovantes de R$ 20 mil aparecem na mesa de treino. O auditor precisa conciliar os papéis com a entrada física.",
        "Uma entrega com duas vias da operação.",
        "Duas entregas com uma via por operação.",
        "Ambos os papéis têm o identificador 305. O segundo traz uma pequena marca de reimpressão.",
        "O caixa recebeu um pacote e imprimiu outro recibo a pedido do entregador.",
        "O estoque subiu R$ 20 mil na emissão do primeiro recibo e ficou estável na segunda impressão.",
        "Ao usar a função de segunda via, o terminal repete o número 305 sem alterar o estoque.",
        "Uma entrega seguida de estorno integral."
      ],
      [
        "O que ocorreu com a câmera?",
        "O trecho sem imagem coincide com o acesso ao malote. Quais causas a equipe conseguiu reproduzir na bancada com o mesmo resultado?",
        "Queda de alimentação e desligamento pelo painel.",
        "Obstrução da lente e desligamento pelo painel.",
        "O arquivo tem um intervalo sem quadros gravados. Ao cobrir a lente, ainda se gravam quadros escuros.",
        "A técnica repetiu a falha ao cortar a corrente e ao usar o comando de desligar.",
        "No teste de obstrução a sequência de horários continua. Nos dois testes de desligamento há um salto.",
        "Tanto desligar pelo painel quanto cortar a alimentação interrompe a gravação. Cobrir a lente mantém o contador ativo.",
        "Obstrução da lente e queda de alimentação."
      ],
      [
        "Que providência a agência pediu às 8h06?",
        "Dois selos constam no arquivo. O ofício de encaminhamento e a via de coleta ficaram separados. Recupere a solicitação da chamada.",
        "Conferir por denominação o volume com {novo}.",
        "Conferir por denominação o volume com {antigo}.",
        "A via de saída liga {novo} ao volume de 5,1 kg. A requisição anexa tem campos para quantidades por cédula.",
        "“Levei o malote com {novo}. A agência pediu a soma por tipo de nota na abertura.”",
        "A requisição por denominação foi feita após a lacração com {novo} e antes da primeira contagem da regional.",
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
        "“Li R$ 480 mil no fechamento. Era o valor declarado.”",
        "A conferência filmada das 8h40 registra coincidência com a guia.",
        "Recontar os maços identificados recompõe o valor declarado sem sobra.",
        "Manter a ocorrência de perda integral no destino."
      ],
      [
        "Qual lacre une as duas etapas?",
        "Uma folha identifica {antigo}. A outra traz {novo}.",
        "Vincular a abertura de destino ao selo {novo}.",
        "Vincular a abertura de destino ao selo {antigo}.",
        "O termo de abertura conserva a marca {novo}.",
        "“Conferi o selo {novo} antes de cortá-lo na regional.”",
        "O selo {antigo} foi rompido na agência antes da coleta.",
        "Sobrepor as fotos da saída e da chegada faz coincidir {novo}.",
        "Vincular a abertura de destino aos dois selos sobrepostos."
      ],
      [
        "Em que momento a conferência ocorreu?",
        "A ficha traz hora de coleta, hora de conferência e hora de anexação.",
        "Registrar a conferência às 8h40.",
        "Registrar a conferência às 8h06.",
        "O carimbo da abertura filmada indica 8h40.",
        "“Pesamos às 8h06 e contamos 34 minutos depois.”",
        "A linha da conferência vem 34 minutos depois da coleta das 8h06, na quinta-feira da ocorrência.",
        "O relógio da gravação passa das 8h39 às 8h40 quando a trava se abre.",
        "Registrar a conferência às 21h40."
      ],
      [
        "Que diferença ficou documentada?",
        "Dois inventários recuperados identificam o mesmo lote. A auditoria pede que se registrem o sentido e o valor da diferença.",
        "Registrar aumento líquido de {valor}.",
        "Registrar diminuição líquida de {valor}.",
        "No mesmo volume, o inventário anterior indica {antes} e o de destino, R$ 480.000.",
        "“Antes da lacração da véspera, contei {antes}. Na abertura do destino, R$ 480.000.”",
        "O saldo de origem é de {antes}. A contagem seguinte, na regional, totaliza R$ 480.000.",
        "Separar do total recebido os maços registrados na véspera deixa {valor} adicionais.",
        "Registrar aumento líquido de {outro}."
      ],
      [
        "Quanto passou pela bandeja de saída?",
        "Três ensaios reproduziram o mesmo saldo líquido. No ensaio 2, o operador também retirou um maço. Qual foi a sequência?",
        "Entraram {mais} e saíram R$ 10 mil.",
        "Entraram {outro} e saíram R$ 6 mil.",
        "Na bandeja de saída do ensaio 2 há um maço de R$ 10 mil. O registrador aponta saldo positivo de {valor}.",
        "“Retirei R$ 10 mil após a entrada de {mais}. Os demais maços ficaram.”",
        "O contador de saídas do ensaio 2 somou R$ 10 mil. No fim, o saldo aumentou {valor}.",
        "No segundo ensaio, somar a saída de R$ 10 mil ao aumento de {valor} reproduz o valor registrado na entrada.",
        "Entraram {maior} e saíram R$ 20 mil."
      ],
      [
        "Qual informação se perdeu?",
        "O extrato, o canhoto do saque e a ficha de entrega chegaram ao arquivo com uma parte ilegível. O que ainda exige conferência?",
        "Falta a ligação entre o saque e o maço recebido.",
        "Falta a identificação da conta de onde saiu o saque.",
        "O extrato identifica a conta. O maço sem cinta não traz referência ao saque.",
        "“Eu vi qual era a conta. Vi a guia, mas não a entrega das notas.”",
        "O horário do saque está registrado. Não há rastreamento do lote até a entrega.",
        "Trocar o maço por outro do mesmo valor preserva a conta e o horário do extrato.",
        "Falta a data e a hora do saque registrado."
      ],
      [
        "As duas vias confirmam a contagem?",
        "A defesa oferece a prancheta e o recado do motorista.",
        "Anotar uma pesagem e a transmissão dessa leitura.",
        "Anotar uma pesagem e uma contagem independente.",
        "O recado cita o número da prancheta como fonte dos 5,1 kg.",
        "“Li pelo rádio o peso que ela anotou na prancheta. Não abri o volume.”",
        "O recado foi gravado após a pesagem e antes da contagem.",
        "Sem a prancheta, o recado perde sua única medição de referência.",
        "Anotar duas pesagens com instrumentos independentes."
      ],
      [
        "Quanto tempo o invólucro ficou sem o novo lacre?",
        "O primeiro selo foi rompido às 7h58min36s. A auditoria pede a exposição até a nova selagem.",
        "Registrar uma exposição de {intervalo} s.",
        "Registrar uma exposição de {dur} s.",
        "O fechamento foi carimbado às {fim}.",
        "“Apliquei o selo às {fim}. Já havia passado a abertura da porta.”",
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
        "“Anotei {antes} antes do despacho. A regional confirmou o total declarado.”",
        "A discrepância aparece no turno anterior à quinta-feira. O saldo de destino corresponde à guia.",
        "Reconciliar a guia com o inventário de origem deixa diferença de {valor}. A conciliação de destino fecha em zero.",
        "Ressalvar as contagens de origem e destino."
      ],
      [
        "Qual informação aparece na folha recuperada?",
        "A auditoria encontrou uma folha do posto e uma imagem parcial. A folha perdeu o cabeçalho. Qual vínculo é possível certificar?",
        "A designação prevista para o posto.",
        "A execução presencial da troca de lacre.",
        "A folha associa uma função a um turno. A imagem enquadra a porta fechada.",
        "“Organizei a escala, depois saí. Na cópia aparece só a porta.”",
        "A escala foi assinada antes da ocorrência. A câmera não alcança a troca.",
        "Duas pessoas podem se alternar mantendo a mesma escala e o mesmo enquadramento.",
        "A presença contínua de quem assinou a folha."
      ],
      [
        "Quantos fechamentos documentar?",
        "O número 41 se repete na origem e no destino. O livro de selos foi recuperado.",
        "Uma remessa e dois fechamentos sucessivos.",
        "Uma remessa e um fechamento contínuo.",
        "As duas fitas de custódia se referem ao mesmo volume e a dois selos distintos.",
        "“A guia continuou 41. O selo mudou.”",
        "A referência 41 permanece enquanto {antigo} é substituído por {novo}.",
        "Sobrepor as guias mostra o mesmo identificador de remessa com lacres diferentes.",
        "Duas remessas com um fechamento cada."
      ],
      [
        "Quando a diferença já existia?",
        "Use apenas as duas conferências recuperadas pela auditoria. Qual é o primeiro registro disponível de divergência?",
        "Na conferência física da véspera.",
        "Na conferência de recebimento da regional.",
        "A guia e o inventário físico da véspera divergem.",
        "“Comparei {antes} com a guia de R$ 480 mil antes do despacho.”",
        "A indicação de divergência antecede a quinta-feira de coleta.",
        "A conciliação reproduz a discrepância no arquivo do dia anterior.",
        "Na pesagem de saída da agência."
      ],
      [
        "Que trecho a câmera preservou?",
        "A redação da ata depende dos últimos quadros do gravador.",
        "Há imagens antes e depois da troca.",
        "Há imagens da ruptura e da nova selagem.",
        "A descontinuidade cobre os dois atos de lacração.",
        "“Recuperei o corredor antes da falha e depois da volta. Nenhuma mão no ato.”",
        "A câmera parou antes da ruptura e voltou após a nova selagem.",
        "A reprodução salta do invólucro com o selo antigo para o já fechado com o novo.",
        "Há imagens da ruptura e uma falha antes da nova selagem."
      ],
      [
        "Qual afirmação pode ser corrigida hoje?",
        "A mesa recuperou um termo e um relato. Cada documento registra uma etapa da operação. Qual trecho do aviso pode ser revisto?",
        "Retificar o valor comunicado como perdido no destino.",
        "Retificar a atribuição do comando da câmera.",
        "O termo tem valores por denominação e número de lacre.",
        "“Acompanhei a contagem no destino. A operação na agência aconteceu fora da minha vista.”",
        "O documento cobre o recebimento e a contagem na regional.",
        "Executar a mesma contagem com duas causas de interrupção distintas preserva o total no destino.",
        "Retificar a identificação de quem rompeu o primeiro lacre."
      ],
      [
        "O que vai para a auditoria às 22h?",
        "Uma quantia e uma atribuição aparecem no aviso das 22h. Confira o que os anexos permitem comunicar.",
        "Certificar R$ 480 mil e deixar a autoria sob exame.",
        "Certificar R$ 480 mil e atribuir a intervenção ao titular da escala.",
        "Abertura e selo {novo} vinculam R$ 480 mil ao malote. Não há identificação da mão no selo anterior.",
        "“Recebemos a soma da guia. Só vimos o mensageiro que trouxe o volume.”",
        "A contagem integra a ata. A imagem da abertura anterior ficou fora da gravação.",
        "A mesma contagem de R$ 480 mil é compatível com dois responsáveis distintos na origem.",
        "Certificar {antes} e atribuir a operação ao portador da guia."
      ]
    ],
    "imp": [
      [
        "Qual invólucro motivou o primeiro alarme?",
        "O livro menciona dois sacos e um envelope de guias. O vigia ouviu o grito da agência.",
        "O saco que ficou no piso da agência.",
        "O saco que seguiu no carro-forte.",
        "No piso da agência há um saco com o fecho rompido. O envelope conserva a aba colada.",
        "Quem deu o alarme diz que apontou para baixo, ao lado do balcão.",
        "O veículo já havia saído quando o vigia ouviu o grito. O envelope só foi aberto na conferência.",
        "Do ponto indicado por quem gritou, o balcão encobre a rua. Vê-se o chão junto à base.",
        "O envelope que guardava as guias."
      ],
      [
        "Que marca seguiu para a Eclusa?",
        "Na cópia do livro, as colunas de entrada e saída se sobrepõem. Duas marcas aparecem na mesma linha.",
        "ML-8847 na saída, ML-8842 na abertura.",
        "ML-8842 na saída, ML-8847 na abertura.",
        "A ponta cortada recolhida na agência traz os caracteres ML-8842.",
        "Na Eclusa, a conferente lembra que o último algarismo do lacre recebido era sete.",
        "O registro de ML-8842 antecede o de ML-8847. O corte foi feito antes do novo fechamento.",
        "Ao alinhar o carbono pelos furos, o final 47 cai na coluna de saída. O final 42 fica na outra coluna.",
        "ML-8847 na saída, ML-8847 na abertura."
      ],
      [
        "O que já se podia registrar às 8h50?",
        "O formulário separa massa, quantidade de maços e valor das notas. Há registros de duas etapas na mesma folha.",
        "Massa de 7 kg, contagem de maços pendente.",
        "Massa de 7 kg, contagem de maços concluída.",
        "O tíquete das 8h50 traz 7,0 na coluna kg. A segunda linha pertence a outro aparelho.",
        "A equipe relata que a primeira leitura foi feita com o malote fechado e opaco.",
        "A pesagem abriu a quarentena. A primeira abertura filmada ocorreu depois das 8h50.",
        "O malote fechado e um contrapeso dão a mesma leitura de 7 kg. Para contar maços é preciso abrir o fecho.",
        "Sete maços contados, pesagem ainda pendente."
      ],
      [
        "Qual valor entrou no termo das 9h31?",
        "O rascunho tem registros nas duas faces. A auditoria quer conferir o valor unitário dos lotes aceitos e a soma no termo final.",
        "R$ 480 mil em cinco lotes.",
        "R$ 384 mil em quatro lotes.",
        "Uma etiqueta preservada indica R$ 96 mil por lote. A guia prevê cinco lotes.",
        "A conferente viu quatro lotes na primeira bandeja e mais um na segunda. Todos passaram na autenticação.",
        "O termo foi assinado depois que a segunda bandeja entrou na soma. O subtotal da primeira era de R$ 384 mil.",
        "Ao desdobrar a via de carbono, a quinta marca se alinha com as quatro da coluna de valores aceitos.",
        "R$ 576 mil em seis lotes."
      ],
      [
        "Qual foi a variação entre os dois inventários?",
        "Duas folhas soltas registram R$ 480 mil e R$ 384 mil. É preciso distinguir a variação do saldo final.",
        "Aumento líquido de R$ 96 mil.",
        "Redução líquida de R$ 96 mil.",
        "A folha com o menor valor traz a rubrica de abertura. A outra tem o carimbo de encerramento.",
        "Quem conferiu o saldo final lembra que a última contagem incluiu um lote a mais.",
        "A folha de quatro lotes veio antes da de cinco. Cada lote vale R$ 96 mil.",
        "Ao remontar o bloco pelos canhotos, a folha de R$ 384 mil encaixa na primeira posição.",
        "Aumento líquido de R$ 480 mil."
      ],
      [
        "O que foi recolhido na caixa de 1998?",
        "A ficha cita R$ 10 mil junto ao desenho de uma cinta. A legenda ficou fora da cópia.",
        "Uma cinta solta com o valor impresso.",
        "Um maço cintado com o valor impresso.",
        "O envelope de coleta contém uma faixa de papel com as pontas separadas e sem cédulas.",
        "Quem fez a coleta lembra ter estendido uma tira para fotografar a inscrição de R$ 10 mil.",
        "O valor foi transcrito no instante da leitura da faixa. A caixa já estava vazia quando se iniciou a busca pelos maços.",
        "A faixa aberta coincide com o contorno da foto. Enrolada num maço, cobre parte da inscrição visível.",
        "Uma ficha de depósito com o valor impresso."
      ],
      [
        "Qual percurso coube na janela do ensaio?",
        "As rotas 1 e 2 foram cronometradas no mesmo ritmo. A folha perdeu a coluna que indicava a margem de tempo.",
        "Só a rota 1, com 11 s de folga.",
        "Só a rota 2, com 6 s de folga.",
        "Os cronômetros registraram 76 s na rota 1 e 93 s na rota 2.",
        "Quem fez a rota 1 ouviu o sinal final 11 s depois de chegar. A outra equipe ainda caminhava.",
        "Entre os dois sinais há 87 s. A chegada da rota 2 ocorreu 6 s depois do segundo sinal.",
        "Com uma pausa extra de 12 s, a rota 1 termina 1 s depois do sinal. A rota 2 demora mais 17 s que a primeira.",
        "As duas rotas, com 11 s e 6 s de folga."
      ],
      [
        "Onde o motoboy fotografou a caixa?",
        "A etiqueta traz o destino Rack. Há apoios semelhantes na porta lateral, na entrada principal e no próprio Rack.",
        "No apoio da porta lateral.",
        "No apoio da entrada principal.",
        "Junto à caixa aparecem dois rebites e a borda de uma grade. O apoio do Rack é liso.",
        "O motoboy lembra que deixou a caixa junto à grade, sem entrar no prédio.",
        "A foto antecede a abertura da entrada principal. O acesso lateral já estava liberado.",
        "A foto de teste na porta lateral reproduz a distância entre os rebites. Na entrada principal há apenas um.",
        "No apoio de entregas do Rack."
      ],
      [
        "Por quanto tempo a cadeira ficou vazia no ensaio?",
        "A gravação de controle mostra uma saída e uma volta. O relógio conta segundos a partir do início da janela de 87 s.",
        "Por 65 s, do segundo 11 ao 76.",
        "Por 66 s, do segundo 10 ao 76.",
        "O primeiro quadro da cadeira vazia marca 11. No quadro 76, a pessoa volta a se sentar.",
        "O observador viu a pessoa sair depois do início e voltar 11 s antes do fim.",
        "A cadeira ficou ocupada nos primeiros e nos últimos 11 s da janela.",
        "Na reprodução a 1 quadro por segundo, há 65 quadros consecutivos sem ninguém na cadeira. Um desvio pelo arquivo também produz essa ausência.",
        "Por 64 s, do segundo 11 ao 75."
      ],
      [
        "Que parte do relato de manutenção ficou em dúvida?",
        "O relato cita retirada da peça no balcão, instalação no Rack e teste depois da montagem. Uma via do pedido reapareceu.",
        "A forma de recebimento da peça.",
        "O local de instalação da peça.",
        "A etiqueta do pedido traz a opção de entrega por motoboy marcada. O campo de retirada está em branco.",
        "O entregador reconheceu o pedido e descreveu a parada na porta lateral. Não acompanhou a instalação.",
        "O comprovante de entrega antecede a montagem. O teste registrado veio em seguida.",
        "Ao recompor o formulário, a marca de seleção cai na linha de entrega externa, acima da retirada no balcão.",
        "A ordem entre montagem e teste."
      ],
      [
        "Quando a ordem foi ouvida no posto?",
        "O áudio do rádio e a imagem da cadeira usam relógios diferentes. Um toque de campainha aparece nos dois registros.",
        "Antes da saída, com o posto ocupado.",
        "Durante a ausência, com o posto vazio.",
        "A voz termina dois segundos antes da campainha. Na imagem, a pessoa ainda está sentada ao tocar o sinal.",
        "Dois ouvintes lembram a sequência de voz, campainha e ruído da cadeira ao recuar.",
        "A pessoa se levanta depois do toque e retorna no fim do trecho. A transmissão já havia terminado ao soar a campainha.",
        "Alinhar os dois toques coloca o fim da ordem antes do primeiro movimento da cadeira.",
        "Depois da volta, com o posto ocupado."
      ],
      [
        "A quantas pessoas a fita permite associar a peça?",
        "No ensaio de figurino, três pessoas receberam fitas. A peça recolhida conserva um trecho estreito sem inscrição.",
        "A duas pessoas que receberam fita estreita.",
        "A uma pessoa que recebeu fita estreita.",
        "As sobras dos kits 1 e 3 têm a largura da fita recolhida. A do kit 2 é mais larga.",
        "O responsável pelo figurino lembra ter cortado duas tiras do rolo estreito e uma do largo.",
        "Os três kits foram distribuídos a pessoas distintas antes do ensaio. O segundo levou a única tira larga.",
        "Sobrepostas à fita da peça, as tiras 1 e 3 coincidem nas duas bordas. A tira 2 ultrapassa uma borda.",
        "Às três pessoas que receberam fita estreita."
      ],
      [
        "Quantas operações constam na liquidação?",
        "No exercício de auditoria há dois lançamentos de valor igual. O banco usa uma referência exclusiva por operação liquidada.",
        "Uma operação, com duas linhas no livro.",
        "Duas operações, com duas linhas no livro.",
        "As duas linhas do livro trazem a mesma referência do recibo. O extrato final tem uma baixa com esse número.",
        "A conferente viu a segunda digitação após uma falha de impressão e recebeu só uma confirmação bancária.",
        "As duas linhas foram gravadas antes do fechamento. O saldo caiu uma vez pelo valor de uma linha.",
        "Repetir a impressão no ensaio cria outra linha com a referência original. Uma nova transferência gera outra referência.",
        "Nenhuma operação, com duas linhas no livro."
      ],
      [
        "Qual era o alcance da assinatura?",
        "A cópia da autorização perdeu as linhas que separam passagem, abertura do malote e substituição do lacre.",
        "Permitir o uso da passagem.",
        "Permitir a abertura do malote.",
        "No original, a rubrica ocupa a faixa com o desenho de uma porta. Os campos do malote estão em branco.",
        "O signatário recorda ter recebido um pedido de circulação entre dois setores.",
        "A autorização foi apresentada no controle de acesso. A abertura e o novo fechamento têm registros próprios.",
        "Sobrepor a folha ao formulário em branco coloca a rubrica na linha de trânsito entre setores.",
        "Permitir a substituição do lacre."
      ],
      [
        "Qual pendência restou após a recomposição?",
        "A auditoria acompanha três itens em folhas separadas. São eles saldo, autenticidade das cédulas e responsabilidade pela intervenção.",
        "Determinar quem respondeu pela intervenção.",
        "Determinar quanto faltou na entrega.",
        "O termo final confirma o valor integral e a autenticidade das cédulas. O campo de responsáveis pela intervenção está em branco.",
        "A equipe confirmou as notas e a soma. Os relatos ainda divergem sobre quem decidiu intervir.",
        "A apuração da mudança de custódia continuou depois da assinatura do termo de conferência.",
        "Repor a diferença recompõe o saldo em mais de uma sequência possível de ações. A soma final não distingue os participantes.",
        "Determinar quais cédulas eram autênticas."
      ]
    ]
  },
  "variantes": {
    "v01": {
      "treinoAntes": "R$ 414.000",
      "treinoDepois": "R$ 462.000",
      "treinoValor": "R$ 48.000",
      "treinoOutro": "R$ 54.000",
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
      "antes": "R$ 420.000"
    },
    "v02": {
      "treinoAntes": "R$ 414.000",
      "treinoDepois": "R$ 480.000",
      "treinoValor": "R$ 66.000",
      "treinoOutro": "R$ 72.000",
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
      "antes": "R$ 414.000"
    },
    "v03": {
      "treinoAntes": "R$ 360.000",
      "treinoDepois": "R$ 480.000",
      "treinoValor": "R$ 120.000",
      "treinoOutro": "R$ 126.000",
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
      "antes": "R$ 360.000"
    },
    "v04": {
      "treinoAntes": "R$ 414.000",
      "treinoDepois": "R$ 462.000",
      "treinoValor": "R$ 48.000",
      "treinoOutro": "R$ 54.000",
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
      "antes": "R$ 430.000"
    },
    "v05": {
      "treinoAntes": "R$ 408.000",
      "treinoDepois": "R$ 480.000",
      "treinoValor": "R$ 72.000",
      "treinoOutro": "R$ 78.000",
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
      "antes": "R$ 408.000"
    },
    "v06": {
      "treinoAntes": "R$ 444.000",
      "treinoDepois": "R$ 480.000",
      "treinoValor": "R$ 36.000",
      "treinoOutro": "R$ 42.000",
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
      "antes": "R$ 444.000"
    },
    "v07": {
      "treinoAntes": "R$ 414.000",
      "treinoDepois": "R$ 462.000",
      "treinoValor": "R$ 48.000",
      "treinoOutro": "R$ 54.000",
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
      "antes": "R$ 380.000"
    },
    "v08": {
      "treinoAntes": "R$ 450.000",
      "treinoDepois": "R$ 480.000",
      "treinoValor": "R$ 30.000",
      "treinoOutro": "R$ 36.000",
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
      "antes": "R$ 450.000"
    },
    "v09": {
      "treinoAntes": "R$ 420.000",
      "treinoDepois": "R$ 480.000",
      "treinoValor": "R$ 60.000",
      "treinoOutro": "R$ 66.000",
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
      "antes": "R$ 420.000"
    },
    "v10": {
      "treinoAntes": "R$ 414.000",
      "treinoDepois": "R$ 462.000",
      "treinoValor": "R$ 48.000",
      "treinoOutro": "R$ 54.000",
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
      "antes": "R$ 438.000"
    },
    "v11": {
      "treinoAntes": "R$ 360.000",
      "treinoDepois": "R$ 480.000",
      "treinoValor": "R$ 120.000",
      "treinoOutro": "R$ 126.000",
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
      "antes": "R$ 360.000"
    },
    "v12": {
      "treinoAntes": "R$ 436.000",
      "treinoDepois": "R$ 480.000",
      "treinoValor": "R$ 44.000",
      "treinoOutro": "R$ 50.000",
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
      "antes": "R$ 436.000"
    },
    "v13": {
      "treinoAntes": "R$ 414.000",
      "treinoDepois": "R$ 462.000",
      "treinoValor": "R$ 48.000",
      "treinoOutro": "R$ 54.000",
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
      "antes": "R$ 402.000"
    },
    "v14": {
      "treinoAntes": "R$ 378.000",
      "treinoDepois": "R$ 480.000",
      "treinoValor": "R$ 102.000",
      "treinoOutro": "R$ 108.000",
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
      "antes": "R$ 378.000"
    },
    "v15": {
      "treinoAntes": "R$ 440.000",
      "treinoDepois": "R$ 480.000",
      "treinoValor": "R$ 40.000",
      "treinoOutro": "R$ 46.000",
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
      "antes": "R$ 440.000"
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
          "O registro do veículo só aceita leitura após a coleta. No teste, o campo de cédulas permanece bloqueado até a abertura no destino.",
          "Repetir a pesagem",
          "A massa física confere, mas o mesmo peso pode ser reproduzido com outro conteúdo. Falta uma medida independente."
        ]
      ],
      "9": [
        [
          "Comparar as cintas numeradas",
          "As cintas do fechamento inicial somam {treinoAntes}. No segundo inventário a soma chega a {treinoDepois} para o mesmo volume.",
          "Examinar o saco vazio",
          "O saco no chão e a trava rompida parecem indicar retirada. A costura é de outro invólucro."
        ],
        [
          "Ouvir a responsável pela reserva",
          "“Levei maços no total de {treinoValor} à bancada. A entrada ficou no lote de treino. Acompanhei a passagem até o fechamento.”",
          "Conferir os avisos no rádio",
          "Duas vozes anunciam perda total. A segunda é a retransmissão da primeira, feita antes da contagem."
        ],
        [
          "Conciliar a fita do contador",
          "A fita, descontadas as saídas do ensaio, registra entrada líquida de {treinoValor} durante a abertura.",
          "Rever lançamentos iguais",
          "A folha contém um lançamento duplicado. Excluí-lo regulariza o papel, sem alterar os maços contados."
        ],
        [
          "Calibrar o contador reserva",
          "O aparelho independente zera com o padrão. Ao repetir os fluxos do lote de treino, acusa entrada líquida de {treinoValor}.",
          "Pesar outro volume de 5,1 kg",
          "Os dois volumes equilibram a balança, ainda que contenham valores diferentes. A massa não decide a variação."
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
      ]
    },
    "imp": {
      "1": [
        [
          "Conferir o piso",
          "Na base do balcão, o tecido rasgado coincide com o saco deixado na agência. O envelope não tem rasgos.",
          "Aproximar a etiqueta",
          "A numeração visível se repete na documentação dos dois volumes e não indica qual foi apontado."
        ],
        [
          "Ouvir a balconista",
          "“Vi o dedo apontar para o piso, junto ao saco. O envelope ficou na gaveta até depois do grito.”",
          "Ouvir o posto externo",
          "O vigia da porta ouviu a mensagem no rádio da agência. Não via a mão nem o balcão."
        ],
        [
          "Cruzar as saídas",
          "O sensor do piso registrou o saco antes do alarme. O carro já tinha partido e a gaveta ainda estava fechada.",
          "Consultar a central",
          "Dois protocolos, mas ambos originados na mesma chamada do vigia."
        ],
        [
          "Recompor o enquadramento",
          "A marca apontada na imagem de controle corresponde ao canto do piso onde estava o saco, abaixo da gaveta.",
          "Reproduzir o grito",
          "A voz chega à rua mesmo com o veículo ausente. Ouvi-la de fora não localiza o que o funcionário viu."
        ]
      ]
    }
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
    if(ctx && novo===k && turno===chaveTurno(ctx)){ctx=o;return resumo();}
    sair();k=novo;ctx=o;
    casa=livro.modos[o.modo];menu=livro.bancos[casa.banco];
    arquivo=ler(k);
    if(!arquivo || !Array.isArray(arquivo.historico))arquivo={historico:[],seq:0,pares:[],funcao:0};
    if(!arquivo.atual || turno!==arquivo.atual.turno) nova();
    else {ficha=arquivo.atual;ficha.turno=turno;salvar();}
    anterior=o.modo==='noite'&&o.anterior?.parecer ? o.anterior:null;
    return resumo();
  }
  function nova() {
    ficha=arquivo.atual={turno:chaveTurno(ctx),indice:arquivo.seq%menu.length,leads:[],rascunho:null,decisao:null,confianca:'',fim:false,desvios:0,par:[],operacoes:[],papel:arquivo.funcao};
    face=0;status='';painel=0;mao=null;salvar();
  }
  function dados(){
    const v=livro.variantes[String(ctx.variante)]||{};
    const tags=Object.assign({peso:ctx.peso,atraso:ctx.atraso,margem:60-Number(ctx.atraso||0)},v,livro.bio?.[ctx.personalidade]||{});
    const preencher=x=>String(x).replace(/\{(\w+)\}/g,(_,ch)=>tags[ch]??'—');
    const card=menu[ficha.indice].map(preencher);
    const ramos=livro.diligencias[casa.banco]?.[ficha.indice+1]?.map(d=>d.map(preencher));
    return {ramos,q:card[0],fato:card[1],teses:[card[2],card[3],card[8]],obs:card.slice(4,8)};
  }
  function origens(){return [...new Set(ficha.leads.map(l=>l.origem))];}
  function pontosLivres(){return Math.max(0,(casa.tardia?.includes(ficha.indice)?4:3)-ficha.operacoes.length);}
  function chave(i){return (ficha.indice+1)+'·'+['M','T','L','E'][i%4]+(i>=4?'2':'');}
  function tituloFonte(i){return i<4?fonte[i]:dados().ramos[i-4][0];}
  function resumo(){
    if(!ficha) return {estado:'aberto',parecer:'',pontos:0,origens:[],rota:'',confianca:''};
    const card=dados(),o=origens(),assinado=ficha.decisao!=null;
    const valido=assinado && ficha.decisao===0 && ficha.par.length===2 && ficha.par.every(i=>o.includes(i)) && ficha.par[0]!==ficha.par[1];
    const estado=!assinado?'aberto':!valido&&ficha.decisao!==0?'rever':valido?'sustentado':'hipotese';
    return {estado,parecer:assinado?card.teses[ficha.decisao]:'',pontos:valido?3:0,origens:o.map(chave),rota:rotas[o[0]]||'',confianca:ficha.confianca,
      pergunta:card.q,partida:ficha.indice+1,perfil:funcoes[ficha.papel],desvios:ficha.desvios,acoes:ficha.operacoes.length,
      hipotese:ficha.rascunho==null?'':card.teses[ficha.rascunho],revisao:assinado&&ficha.rascunho!==null&&ficha.decisao!==ficha.rascunho,
      par:ficha.par.map(chave),inedito:!!ficha.inedito};
  }
  function gravarAta() {
    if(ficha.fim || ficha.decisao==null)return;
    const r=resumo(), par=ficha.par.slice().sort().join('/');
    if(r.pontos===3 && !arquivo.pares.includes(par)){ficha.inedito=true;arquivo.pares.push(par);}
    ficha.fim=true;
    const entry={...resumo(),fontes:ficha.leads.map(l=>({chave:chave(l.origem),titulo:l.eco?'Pista inconclusiva':tituloFonte(l.origem),nota:l.texto})),caminho:ficha.operacoes.slice(),hora:Date.now()};
    arquivo.historico.push(entry);arquivo.historico=arquivo.historico.slice(-30);arquivo.seq++;salvar();
  }
  function fecharPartida(){
    if(!ctx)return resumo();
    if(ficha.decisao!=null)gravarAta();
    sair();return resumo();
  }
  function lancar(i,eco=false) {
    if(ficha.fim||!pontosLivres()||!Number.isInteger(i)||i<0||i>7)return;
    if(i>=4 && (eco||!dados().ramos||!origens().includes(i-4)))return;
    const o=origens(),card=dados();
    if(eco && (!o.includes(i)||ficha.leads.some(l=>l.eco&&l.origem===i)))return;
    if(!eco && o.includes(i))return;
    const texto=eco ? (card.ramos?.[i][3] || [
      'A ampliação usa o mesmo negativo. O recorte deixa de fora as bordas que permitiriam conferir o contexto.',
      'A outra voz parece confirmar o fato. Ao conferir os horários, descobre-se que ela ouviu o primeiro relato no rádio.',
      'O total do relatório coincide com o primeiro registro. A planilha apenas importou a mesma linha.',
      'O laudo reproduz o resultado anterior. A oficina não repetiu o ensaio com outro controle.'
    ][i]) : i>=4 ? card.ramos[i-4][1] : card.obs[i];
    ficha.leads.push({origem:i,eco,texto});
    ficha.operacoes.push((eco?'via ':'')+chave(i));
    if(eco)ficha.desvios++;
    status=eco?(pontosLivres()?'Essa pista não acrescenta uma origem.':'Consultas esgotadas. Confira as origens antes de assinar.'):'';
    etapa='campo';painel=1;mao=null;delete ficha.minuta;salvar();
  }
  function redigir(i){
    if(ficha.fim||!ficha.leads.length||![0,1,2].includes(i))return;
    if(ficha.rascunho===null){ficha.rascunho=i;etapa='campo';painel=1;}
    else {mao=ficha.minuta=i;etapa='ata';}
    salvar();
  }
  function assinar() {
    if(ficha.fim || mao===null || !ficha.confianca || !ficha.par.length || bloqueio)return;
    bloqueio=true;ficha.decisao=mao;gravarAta();etapa='fim';bloqueio=false;
  }
  function marcos(){
    if(typeof ctx.capitulo!=='function')return 0;
    return Math.max(0,Number(casa.minimo?.[ficha.indice]||0)-Number(ctx.capitulo()||0));
  }
  function bot(acao,t,classe='',des=false){return '<button type="button" data-a="'+acao+'" class="'+classe+'" '+(des?'disabled':'')+'>'+t+'</button>';}
  function inf(t){return '<p class="mi">'+escape(t)+'</p>';}
  function bloco(t){return '<p class="paper">'+escape(t)+'</p>';}
  function abas(){
    return '<nav>'+[['campo','Pistas'],['ata','Parecer'],['arquivo','Histórico']].map(([id,t])=>bot(id,t,(etapa===id||(etapa==='fim'&&id==='ata'))?'ativo':'',id==='ata'&&ficha.rascunho==null)).join('')+'</nav>';
  }
  function relatorio(x){
    const nomes={aberto:'Em aberto',rever:'Rever conclusão',hipotese:'Hipótese sem confronto',sustentado:'Conclusão sustentada'};
    return '<div class="label">'+nomes[x.estado]+' · '+x.pontos+'/3</div>'+bloco(x.parecer)+inf([x.perfil,x.rota,x.confianca,x.par?.length?'Fontes citadas '+x.par.join(' + '):''].filter(Boolean).join(' · '));
  }
  function opcoes(card){
    return '<div class="stack">'+misturar([0,1,2],k+'|'+arquivo.seq).map(i=>bot('t'+i,escape(card.teses[i]),mao===i?'ativo':'')).join('')+'</div>';
  }
  function historico(){
    return '<h2>Memória do caso</h2>'+inf('Neste aparelho · '+arquivo.seq+' pareceres · '+arquivo.pares.length+' pares de rotas distintos.' )+
    (!arquivo.historico.length?bloco('Seu primeiro parecer ficará aqui. Você pode consultar os anteriores sem gastar uma ação.'):
    arquivo.historico.slice().reverse().map(x=>'<details><summary>'+escape(x.partida+' · '+x.pergunta)+'</summary>'+relatorio(x)+
    inf('Primeira leitura · '+x.hipotese)+inf((x.revisao?'Revisão · ':'')+x.acoes+' ações · '+x.desvios+' desvios')+x.fontes.map(l=>bloco(l.chave+' · '+(l.titulo?l.titulo+' · ':'')+l.nota)).join('')+'</details>').join(''))+
    bot('campo','Voltar à pergunta','prim');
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
      '<p>'+escape(tipo==='convites'?['Inspecione os canhotos do portão.','Pergunte a quem conferiu os convites.','Compare as chegadas com o turno da equipe.','Separe os originais das cópias da cozinha.'][i]:casa.gestos[i])+'</p>'+bot('p'+i,olhou?'Ver fonte '+chave(i):'Consultar · 1 ação','prim',!olhou&&!pontosLivres())+'</div></div>'+
      '<div class="pills">'+rotas.map((t,j)=>bot('f'+j,(origens().includes(j)?'✓ ':'')+t,i===j?'ativo':'')).join('')+'</div>';
  }
  // Uma só origem. Mudar o ângulo, remover a capa ou voltar na linha do tempo
  // nunca conta como outra testemunha. O texto dá a mesma leitura na vista 2D.
  function bancada(){
    const n=ficha.indice, b=casa.banco, dadosCaso=livro.variantes[ctx.variante]||{};
    if(!origens().some(i=>i===0||i===3))return '';
    let tit='',rot=[],vis=[],tipo=livro.id;
    if(b==='imp' && tipo==='costa' && n===0){
      tit='Esboços do vigia';rot=['1º clarão','2º clarão','3º clarão'];
      vis=['Contorno à esquerda, sem feições','Vidro encoberto pela onda','Contorno à direita, sem feições'];
    }else if(b==='casa' && n===0){
      tipo='convites';tit='Controle da entrada';rot=['Frente','Verso'];
      vis=['Três pares de canhotos','Caixa de crachás da equipe à parte'];
    }else if(tipo==='banco' && ((b==='manha' && n===3)||(b==='captura' && n===1)||(b==='imp' && n===1))){
      tit='Lacre e invólucro';rot=['Sob a dobra','Comparar a saída'];
      vis=['Removido · '+(b==='imp'?'ML-8842':dadosCaso.antigo),'Despachado · '+(b==='imp'?'ML-8847':dadosCaso.novo)];
    }else if(tipo==='eco' && n===4){
      tit='Mídias sem a capa';rot=['Pessoal','Distribuidor'];
      vis=['18 g · contatos separados',(18+Number(ctx.peso))+' g · ponte de cobre'];
    }else return '';
    const j=Math.min(ficha.pos||0,vis.length-1);
    return '<details class="bancada"><summary>Examinar · '+escape(tit)+'</summary><div class="label">'+tit+' · inspeção</div><div class="mesa"><div class="arte '+tipo+' a'+([0,2,1][j])+' vista'+j+'" aria-hidden="true"><i></i><i></i><i></i><i></i></div><strong>'+escape(vis[j])+'</strong></div><div class="pills">'+rot.map((r,i)=>bot('z'+i,r,i===j?'ativo':'')).join('')+'</div></details>';
  }
  function notas(){
    return ficha.leads.map(l=>'<div class="nota"><div class="label">'+chave(l.origem)+' · '+(l.eco?'Pista inconclusiva':escape(tituloFonte(l.origem)))+'</div><p>'+escape(l.texto)+'</p></div>').join('');
  }
  function desenhar(mantem=false){
    if(!root||!dialog||!dialog.open||!ctx)return;
    const c=dados(),o=origens(),livres=pontosLivres(),f=ficha;
    const contador=()=>'<div class="row"><strong>'+livres+' '+(livres===1?'ação restante':'ações restantes')+'</strong>'+(livres&&!painel?bot('notas','Anotações ('+f.leads.length+')','alt'):'')+'</div>';
    const papel=()=>'<details class="papel"><summary>'+funcoes[f.papel]+' · mudar papel</summary><div class="pills">'+funcoes.map((s,i)=>bot('r'+i,s,i===f.papel?'ativo':'')).join('')+'</div>'+inf(dicas[f.papel])+'</details>';
    if(f.fim && etapa!=='arquivo' && etapa!=='nova')etapa='fim';
    let body='',intro='';
    if(etapa==='arquivo')body=historico();
    else if(marcos()>0 && !f.fim){
      body='<h2>Registro ainda lacrado</h2>'+bloco('Esta pergunta depende do capítulo '+casa.minimo[f.indice]+'. Volte ao caderno quando a cena acontecer.')+bot('x','Voltar ao jogo','prim');
    }else if(etapa==='fim'){
      const x=resumo();
      body='<h2>'+escape(c.q)+'</h2>'+relatorio(x)+
      (x.estado==='sustentado'?bloco(x.revisao?'Você reviu a primeira leitura. A ata conserva as duas versões.':'O par citado sustenta esta leitura.')+
        (f.inedito?inf('Novo par de rotas registrado no caderno.'):''):
        bloco(x.estado==='hipotese'?'A afirmação é compatível com o caso. Para sustentá-la faltou citar uma segunda origem independente.':'O confronto permite registrar o seguinte. '+c.teses[0])+
        inf(x.estado==='hipotese'?x.desvios?'O segundo documento repassou sua hipótese. Os dois registros têm a mesma origem e contam uma vez.':'Tente conferir a fonte por outro caminho na próxima investigação.':'A primeira interpretação precisa de revisão. '+ (c.obs.find((_,i)=>!o.includes(i)) || 'Confira as fontes.')))+
      '<details><summary>Conferir as quatro vias</summary>'+c.obs.map((obs,i)=>bloco(fonte[i]+' · '+obs)).join('')+'</details>'+
      inf('A ata está salva. O placar principal do jogo continua separado.')+
      bot('x','Voltar ao jogo','prim')+bot('mais',arquivo.seq%15===0?'Reabrir a série':'Reabrir o caso com outra pergunta','sec');
    }else if(etapa==='nova'){
      body='<h2>Reabrir o mesmo caso?</h2>'+bloco('As provas anteriores ficam no histórico. A pergunta e o orçamento de ações mudam. A próxima ata substitui o parecer ativo para esta etapa.')+
        bot('iniciar','Investigar a próxima dúvida','prim')+bot('ata','Manter o parecer','sec');
    }else {
      intro='<div class="label">'+escape(casa.nome)+' · '+(f.indice+1)+'/15</div><h2>'+escape(c.q)+'</h2>'+bloco(c.fato);
      if(etapa==='ata'){
        intro='<h2>'+escape(c.q)+'</h2>';
        const citadas=f.par.length;
        body='<details><summary>Rever as anotações ('+f.leads.length+')</summary>'+notas()+'</details>'+
          '<h3>O que entra na ata?</h3>'+opcoes(c)+
          '<h3>Quais fontes sustentam a frase? · '+citadas+'/2</h3>'+
          '<div class="pills fontes">'+o.map(x=>bot('v'+x,(f.par.includes(x)?'✓ ':'')+chave(x)+' '+escape(tituloFonte(x)),f.par.includes(x)?'ativo':'')).join('')+'</div>'+
          (citadas<2?inf('Com uma única origem, a assinatura vale como hipótese.'):'')+
          '<div class="pills">'+['Com ressalva','Com segurança'].map((t,j)=>bot('c'+j,t,f.confianca===t?'ativo':'')).join('')+'</div>'+
          bot('assinar',citadas===1?'Assinar apenas como hipótese':'Assinar e encerrar esta dúvida','prim',mao==null||!f.confianca||!citadas)+bot('campo','Retomar investigação','sec');
      }else if(!o.length){
        if(anterior)body+='<details><summary>Despacho da manhã</summary>'+bloco(anterior.parecer)+'</details>';
        body+='<div class="row"><strong>Qual pista investigar?</strong><span class="label">'+livres+' ações</span></div>'+modelo()+papel();
      }else if(f.rascunho==null){
        body=notas()+'<h3>Qual é sua primeira hipótese?</h3>'+inf('Você pode mudar de ideia depois de conferir outra fonte.')+opcoes(c)+bancada();
      }else {
        intro='<div class="label">'+escape(casa.nome)+' · '+(f.indice+1)+'/15</div><h2>'+escape(c.q)+'</h2>';
        body=contador();
        if(!painel && livres)body+=modelo();
        else {
          if(o.length>1&&f.leads.length>2){
            const ult=f.leads.at(-1);
            body+='<div class="nota"><div class="label">'+chave(ult.origem)+' · '+(ult.eco?'Pista inconclusiva':escape(tituloFonte(ult.origem)))+'</div><p>'+escape(ult.texto)+'</p></div><details><summary>Rever todas as pistas ('+f.leads.length+')</summary>'+notas()+'</details>';
          }else body+=notas();
          if(livres){
            const i=o.filter(j=>j<4).at(-1);
            const isDup=f.leads.some(l=>l.eco&&l.origem===i);
            const r=c.ramos?.[i];
            const acts=[];
            if(r&&!o.includes(i+4))acts.push(bot('p'+(i+4),escape(r[0])+' · 1 ação'));
            if(!isDup&&(o.length>=2||livres>1))acts.push(bot('e'+i,escape(r?.[2]||deriva[i])+' · 1 ação'));
            body+='<div class="stack">'+misturar(acts,k+f.indice+o.length).join('')+'</div>'+bot('outra','Explorar outra via','prim');
          }else body+=inf('As consultas terminaram. Você ainda pode rever as provas e assinar.');

        }
        body+=bot('ata','Redigir parecer',!livres?'prim':'sec')+bancada();
        if(typeof ctx.maquete==='function' && (!ctx.liberada || ctx.liberada()))body+=bot('maquete','Explorar a maquete do jogo','sec');
        body+='<details><summary>Minha hipótese · '+funcoes[f.papel]+'</summary>'+bloco(c.teses[f.rascunho])+inf(dicas[f.papel])+bloco(c.fato)+'</details>';
      }
    }
    const oldScroll=root.querySelector('main').scrollTop;
    const aberto=root.querySelector('.bancada[open]')!==null;
    const selecao=root.querySelector('.papel[open]')!==null;
    const old=root.querySelector('main');
    old.dataset.tela=etapa==='campo'&&o.length===0?'inicio':etapa;
    old.innerHTML=abas()+intro+(status?'<p aria-live="polite" class="aviso">'+escape(status)+'</p>':'')+body+(tmp?inf('Armazenamento indisponível. Histórico apenas nesta tela.'):'');
    if(aberto&&root.querySelector('.bancada'))root.querySelector('.bancada').open=true;
    if(selecao&&root.querySelector('.papel'))root.querySelector('.papel').open=true;
    old.scrollTop=mantem?oldScroll:0;
    root.querySelectorAll('.pills button, .stack button[data-a^="t"],nav button').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('ativo'))));
    const btn=root.querySelector('.flecha');if(btn){btn.setAttribute('aria-label','Vista anterior');root.querySelectorAll('.flecha')[1]?.setAttribute('aria-label','Próxima vista');}
  }
  function agir(a){
    if(!ctx||!a)return;
    const i=Number(a.slice(1)),op=a[0];
    status='';
    if(a==='x')return sair();
    if(a==='maquete'&&typeof ctx.maquete==='function'&&(!ctx.liberada||ctx.liberada())){sair();ctx.maquete();return;}
    if(a==='arquivo'||a==='campo'||a==='ata'){etapa=a;if(a==='ata'&&ficha.rascunho===null)etapa='campo';}
    else if(a==='mais'&&ficha.fim){etapa='nova';}
    else if(a==='iniciar'&&ficha.fim){nova();etapa='campo';}
    else if(!ficha.fim && !marcos()){
      if(a==='assinar')assinar();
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
    desenhar(etapa==='ata'&&/^[ctv]\d$/.test(a) || /^[rfz]\d$|^(prev|next|plano)$/.test(a));
    const obj=root.querySelector('.obj');
    if(obj && anteriorGrau && !acesso2D && !w.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
      const n=Number.parseInt(anteriorGrau,10),alvo=Number.parseInt(obj.style.getPropertyValue('--graus'),10);
      const delta=((alvo-n+540)%360)-180;
      if(delta)obj.animate?.([{transform:'rotateY('+n+'deg)'},{transform:'rotateY('+(n+delta)+'deg)'}],{duration:380,easing:'ease-out'});
    }
  }
  function sair(){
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
      root.innerHTML='<style>'+css+'</style><dialog aria-label="Caderno de provas"><header><div><span>MOSAICO</span><b>Caderno de provas</b></div>'+bot('x','Fechar','alt')+'</header><main></main></dialog>';
      dialog=root.querySelector('dialog');
      root.addEventListener('click',e=>{
        const b=e.target.closest('button');
        if(!b||b.disabled)return;
        e.stopPropagation();
        const a=b.dataset.a;
        agir(a);
        if(e.isTrusted&&e.detail===0&&dialog.open){
          const item=root.querySelector('button[data-a="'+a+'"]:not(:disabled)') || root.querySelector('main h2');
          if(item){if(item.tagName==='H2')item.tabIndex=-1;item.focus({preventScroll:false});}
        }
      });
      root.addEventListener('keydown',e=>{if(e.key==='Escape')sair();e.stopPropagation();});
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
      if(typeof ctx.capitulo==='function'){
        let m=marcos();
        temporizador=setInterval(()=>{if(!dialog.open){clearInterval(temporizador);return;}if(m!==marcos()){m=marcos();desenhar();}},800);
      }
    }
    desenhar();return true;
  }
  const css=":host{all:initial;--oro:#eccc86;--ink:#0f1e29;--edge:#435967;--txt:#f5f1e8;--mut:#bfd0d9}\n*{box-sizing:border-box}\ndialog{padding:0;position:fixed;inset:0;margin:auto;width:min(620px,96vw);max-width:none;max-height:94vh;max-height:94dvh;overflow:hidden;background:linear-gradient(145deg,#172e3a,#0c1620 64%);color:var(--txt);border:1px solid #667e85;border-radius:20px;box-shadow:0 28px 94px #000a;font:16px/1.4 system-ui,sans-serif;color-scheme:dark;text-align:left}\ndialog[open]{display:flex;flex-direction:column}\ndialog::backdrop{background:#040b13d9;backdrop-filter:blur(5px)}\nheader,.row,.vistas,nav,.pills,.insp{display:flex;align-items:center;gap:8px}\nheader,.row{justify-content:space-between}\nheader{padding:13px 20px;background:linear-gradient(125deg,#1e3947,#172732);border-bottom:1px solid var(--edge)}\nheader b,header span{display:block}header b{font:600 22px Georgia,serif}header span,.label{color:var(--oro);text-transform:uppercase;font-weight:750;font-size:12px;letter-spacing:1.4px}\nmain{overflow:auto;overscroll-behavior:contain;padding:14px 20px max(22px,env(safe-area-inset-bottom));scrollbar-width:thin}\nnav{margin:0 0 15px;border-bottom:1px solid var(--edge);padding-bottom:11px}\nbutton,summary{font:600 15px/1.35 system-ui,sans-serif;cursor:pointer;color:inherit;min-height:44px;padding:10px 13px;touch-action:manipulation}\nbutton{border:1px solid #536d7c;box-shadow:0 3px #081521;background:linear-gradient(#2c4657,#1d3444);border-radius:11px;text-align:center;overflow-wrap:anywhere}\nbutton:focus-visible,summary:focus-visible{outline:3px solid var(--oro);outline-offset:2px}\nbutton:not(:disabled):hover{border-color:var(--oro);filter:brightness(1.08)}\nbutton:not(:disabled):active{transform:translateY(2px);box-shadow:none}\nbutton:disabled{opacity:.46;cursor:default}nav button,.pills button{flex:1;padding:7px;font-size:14px}\nnav button,.alt{background:transparent;box-shadow:none}\n.ativo{background:#0c1924;border-color:var(--oro);color:var(--oro);box-shadow:inset 0 -3px var(--oro)}\n.prim,.sec{width:100%;margin:6px 0}.prim{background:var(--oro);color:#12202b;border-color:#fffc;box-shadow:0 3px #08131d;font-weight:800}\nh2{font:600 clamp(22px,4.3vw,29px)/1.12 Georgia,serif;margin:7px 0 13px;text-wrap:balance}\nh3{font-size:16px;margin:15px 0 7px}.mi{color:var(--mut);font-size:14px}p{margin:8px 0 12px;overflow-wrap:anywhere}\n.paper,.aviso,.nota{border-left:3px solid var(--oro);background:#fff1;padding:12px 14px;border-radius:0 10px 10px 0;margin-bottom:12px}\n.aviso{background:#12272a;color:#c5f5e7;border-color:#81d5b8;font-size:14px}\n.nota p{margin-bottom:0}.row{margin:10px 0}.stack{display:grid;gap:8px;flex:1}.stack button:not(.prim){text-align:left}.pills{flex-wrap:wrap;margin:12px 0}.pills button{flex:1 0 auto}\ndetails{margin:9px 0;border-bottom:1px solid var(--edge)}summary{padding-left:0}\n.vistas{justify-content:center;gap:0;isolation:isolate}.flecha{min-width:44px;font:28px/1 Georgia,serif;padding:7px;z-index:2}\n.scene{--tam:150px;--z:75px;width:202px;height:220px;display:grid;place-items:center;perspective:660px;touch-action:pan-y;user-select:none;position:relative}\n.obj{width:var(--tam);height:var(--tam);position:relative;transform-style:preserve-3d;transform:rotateY(var(--graus));}\n.lado{position:absolute;inset:0;transform:rotateY(var(--ang)) translateZ(var(--z));backface-visibility:hidden;background:linear-gradient(140deg,#425969,#0e2131);border:1px solid #9fb5b9;border-radius:9px;box-shadow:inset 0 0 26px #0004;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:10px;text-align:center}\n.l0{--ang:0deg}.l1{--ang:90deg}.l2{--ang:180deg}.l3{--ang:270deg}\n.lado small{font:11px ui-monospace,monospace;letter-spacing:2px;color:#f4e7c7}\n.lado b{font:600 14px Georgia,serif}.plano .lado{display:none;transform:none}.plano .lado.atual{display:flex}\n.arte{width:97px;height:75px;position:relative;border:3px solid #0f1d26;box-shadow:0 5px 8px #0006,inset 0 0 8px #0008;background:#123144}\n.arte i{display:block;position:absolute}\n.costa{background:linear-gradient(140deg,#a6c1cb,#345a70 60%,#192d3c);border:5px ridge #b68a59}\n.costa i:nth-child(1){width:4px;left:47%;inset-block:0;background:#c29268;z-index:1}\n.costa i:nth-child(2){height:4px;top:39%;inset-inline:0;background:#c29268;z-index:1}\n.costa i:nth-child(3){border-radius:100% 100% 8% 8%;bottom:0;left:23%;width:20px;height:32px;background:#1d3138;box-shadow:0 -13px 0 -3px #1d3138}\n.costa i:nth-child(4){width:50%;height:100%;right:0;background:linear-gradient(108deg,transparent 27%,#fff4 30%,transparent 52%)}\n.costa.a1 i:nth-child(3){left:50%}.costa.a2 i:nth-child(3){opacity:0}.costa.a3 i:nth-child(3){left:38%}\n.banco{border-radius:11px;background:repeating-linear-gradient(30deg,#88785b,#88785b 1px,#726348 2px,#726348 4px);border-color:#ceb589}\n.banco i:nth-child(1){inset:10px -3px auto;height:5px;background:repeating-linear-gradient(90deg,#564c43 0 2px,#e4cf9e 2px 4px)}\n.banco i:nth-child(2){left:29px;top:23px;background:#e8e4cc;width:45px;height:30px;transform:rotate(-4deg);border:1px solid #dec7a1}\n.banco i:nth-child(3){top:4px;left:14px;height:33px;width:9px;background:#cf6254;border:1px solid #ffb497;border-radius:3px;transform:rotate(15deg)}\n.banco i:nth-child(4){background:repeating-linear-gradient(90deg,#121c26 0 2px,transparent 2px 3px);left:35px;top:31px;width:31px;height:14px}\n.banco.a1 i:nth-child(3){transform:rotate(-35deg)}.banco.a2 i:nth-child(2){background:#b7c5bf}.banco.a3 i:nth-child(3){left:69px;background:#c67536}\n.eco{border-color:#92bfdc;border-radius:4px 4px 13px 4px;background:repeating-linear-gradient(90deg,#164768 0 8px,#338194 8px 9px)}\n.eco i:nth-child(1){left:32px;top:12px;width:25px;height:26px;background:#07151e;border:3px inset #4b585d;box-shadow:0 1px 4px #000}\n.eco i:nth-child(2){left:8px;right:8px;bottom:0;height:14px;background:repeating-linear-gradient(90deg,#ecb964 0 5px,#113049 5px 9px)}\n.eco i:nth-child(3){top:8px;left:8px;width:8px;height:8px;border-radius:50%;background:var(--oro);box-shadow:0 0 7px var(--oro)}\n.eco.a2 i:nth-child(4),.eco.a3 i:nth-child(4){bottom:10px;left:14px;width:13px;height:7px;border:2px solid #e1ebff;border-bottom:none}\n@media(max-width:560px){main{padding:10px 14px 20px}header{padding:9px 14px}header b{font-size:19px}.insp{flex-direction:column;gap:0}.scene{height:179px;--tam:139px;--z:69.5px}.insp .stack{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px}.insp .stack p{width:100%;margin:1px 0}.insp .alt{order:1}nav{margin-bottom:10px}.pills button{font-size:13px}.insp .label{order:0}.insp p{order:2}.insp .prim{order:3}.mi{margin:6px 0}.paper{padding:10px}}\n@media(max-height:460px){header{padding:4px 14px}header span{display:none}main{padding-block:6px}}\n\n.bancada{border:1px solid #607582;border-radius:14px;background:#152733;padding:14px 12px;margin-bottom:14px}\n.bancada .mesa{display:flex;align-items:center;gap:18px;justify-content:center;perspective:420px;margin-top:10px}\n.mesa .arte{flex:none;transform:rotateY(16deg) rotateX(8deg);box-shadow:4px 4px #06121a,6px 10px 12px #0005}\n.mesa .vista1{transform:rotateY(-15deg) rotateX(4deg)}\n.mesa .vista2{transform:rotateY(-26deg) rotateX(-3deg)}\n.mesa .banco.a2 i:nth-child(3){left:57px;transform:rotate(-18deg)}\n.bancada .pills{margin-bottom:0}\n.convites{background:linear-gradient(150deg,#483b31,#8f714e);border:2px solid #b1926e;border-radius:7px}\n.convites i{width:72px;height:29px;left:9px;top:22px;background:repeating-linear-gradient(90deg,#e6cca0 0 22px,#876641 22px 23px);border:2px solid #ffe5af;border-radius:3px;box-shadow:0 3px 4px #0006;transform:rotate(10deg)}\n.convites i:nth-child(2){transform:translateY(-8px) rotate(-12deg)}\n.convites i:nth-child(3){transform:translateY(9px) rotate(6deg)}\n.convites i:nth-child(4){width:16px;height:16px;top:30px;left:38px;background:radial-gradient(#cc7553,#993729);border-radius:50%;border:2px solid #c35c3e}\n.convites.a1 i:nth-child(3){transform:rotate(-28deg)}.convites.a2 i:nth-child(3){transform:rotate(0deg) translateY(16px)}.convites.a3 i:nth-child(2){transform:translateY(-18px)}\n.bancada{padding:0 13px}.bancada[open]{padding-bottom:10px}.bancada[open] .label{display:none}\n.pills button{white-space:normal;max-width:100%;overflow-wrap:anywhere}\n.stack,.insp,.insp .stack,.vistas{min-width:0}.stack{grid-template-columns:minmax(0,1fr)}\n.stack .prim{margin-block:3px}.pills.fontes{gap:6px}\n.papel{border:none;margin:3px 0}.papel summary{color:var(--mut);font-size:14px}\ndialog{max-width:calc(100vw - env(safe-area-inset-left) - env(safe-area-inset-right) - 12px);max-height:min(95dvh,calc(100dvh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 8px))}\n@media(max-width:560px){\n .pills{margin-block:7px}.insp .pills{display:grid;grid-template-columns:1fr 1fr;width:100%;gap:6px}.insp{gap:0}\n .insp .stack{width:100%}.scene{width:min(196px,54vw);height:165px;--tam:129px;--z:64.5px}\n .lado{gap:6px}.label{letter-spacing:1px;font-size:11px}\n .row{margin:7px 0}p{margin:5px 0 8px}.paper,.aviso,.nota{margin-bottom:8px}\n h3{margin:8px 0 6px}h2{font-size:22px;margin:6px 0 9px}nav{padding-bottom:7px;margin-bottom:9px}\n main{padding:10px 12px 14px}header{padding:7px 14px}\n .bancada .mesa{gap:9px;font-size:14px}.bancada .mesa strong{overflow-wrap:anywhere}\n}\n@media(max-height:480px) and (min-width:561px){\n header{padding:4px 16px}header span{display:none}main{padding-top:6px}nav{margin-bottom:6px;padding-bottom:4px}.scene{height:161px;--tam:130px;--z:65px}\n}\nsummary{list-style:none}summary::-webkit-details-marker{display:none}\nsummary:before{content:'›';display:inline-block;width:17px;color:var(--oro);font:bold 20px/1 Georgia}\ndetails[open]>summary:before{transform:rotate(90deg);transform-origin:28% 53%}\n@media(max-height:510px) and (min-width:700px){\n dialog{width:min(95vw,910px)}\n main[data-tela=inicio]{display:grid;grid-template-columns:minmax(0,1.04fr) minmax(0,1fr);gap:5px 19px;align-items:start;padding:7px 15px}\n main[data-tela=inicio] nav{grid-row:1;grid-column:1;margin:0}\n main[data-tela=inicio] .label,main[data-tela=inicio] h2,main[data-tela=inicio] .paper,main[data-tela=inicio] .papel{grid-column:1;margin:1px 0}\n main[data-tela=inicio] h2{font-size:21px}\n main[data-tela=inicio] .paper{padding:7px 10px;font-size:14px}\n main[data-tela=inicio] .row{grid-area:1/2;margin:0;align-self:center}\n main[data-tela=inicio] .insp{display:grid;grid-template-columns:1fr 1fr;grid-area:2/2/6/3;gap:6px}\n main[data-tela=inicio] .insp .vistas{grid-column:1;gap:0}\n main[data-tela=inicio] .scene{width:127px;--tam:104px;--z:52px;height:132px}\n main[data-tela=inicio] .lado{gap:2px}.lado .arte{transform:scale(.88)}\n main[data-tela=inicio] .flecha{min-width:34px;padding:2px}\n main[data-tela=inicio] .insp .stack{gap:4px}\n main[data-tela=inicio] .insp .stack p{margin:0;font-size:13px}\n main[data-tela=inicio] .insp .stack button{font-size:13px;padding:4px;margin:0}\n main[data-tela=inicio] .insp .label{display:none}\n main[data-tela=inicio] .insp .pills{grid-column:1/-1;gap:4px;margin:2px 0}\n main[data-tela=inicio] .insp .pills button{font-size:12px;padding:4px}\n}\n@media(max-width:360px), (max-height:690px) and (max-width:560px){\n header{padding:4px 10px}header span{display:none}header b{font-size:18px}\n main{padding:6px 10px 10px;font-size:14px}h2{font-size:19px;margin:6px 0}\n button{font-size:14px;padding:6px 8px}\n .paper,.aviso,.nota{padding:6px 8px}\n .row,.pills{margin:4px 0}.insp .stack p{font-size:13px}\n .scene{height:127px;--tam:102px;--z:51px}.lado{gap:1px}.lado .arte{transform:scale(.9)}\n main[data-tela=inicio] .insp .pills{display:flex;gap:4px}\n main[data-tela=inicio] .insp .pills button{padding:4px 3px;font-size:12px}\n}\n";
  w.MosaicoCaso=Object.freeze({iniciar,abrir,fecharPartida,resumo,fechar:sair});
})(window);
