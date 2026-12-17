# A Manhã do Carro-Forte · Dragon Games

## Identidade — 14/12/2026

**Studio Dragon Games · Universo MOSAICO** — identidade criativa da família MOSAICO. **Criação e Desenvolvimento:** Prof. Mário César Nascimento, PhD e Osana Melo Nascimento.

## Investigação · 17/12/2026

A Mesa termina com um despacho. Na continuação, cada participante decide se mantém, retifica ou completa a própria declaração à luz das evidências da Noite. A versão avulsa também permite conferir a ata. Em O Impostor, a agência 0688 separa pesagem, contagem e identificação de quem interveio.

### Caderno de provas

Durante o jogo, abra **Caderno de provas**. Escolha uma via de investigação e consulte a primeira pista. Registre a hipótese e confira outra origem. Uma cópia custa uma ação e continua ligada à fonte original. Ao redigir o parecer, marque os registros usados e o grau de confiança. É possível corrigir a leitura inicial. A assinatura com uma única origem fica registrada como hipótese.

Cada modalidade permite explorar 15 perguntas no mesmo caso. O Caderno registra o percurso no navegador do participante e tem pontuação própria. Abra **Histórico** para reler os pareceres. A opção **Reabrir o caso com outra pergunta** preserva o histórico. A limpeza dos dados do navegador apaga as anotações locais.

### Verificação técnica

Com as dependências instaladas por `npm ci`, rode `npm test`. Para repetir a distribuição dos dossiês e a conferência das atas, execute também `node tests/mesa-ata.cjs` e `node tests/noite-ata.cjs`. As verificações automatizadas usam dados de teste. Antes de ampliar o acesso, confira uma sala real com Mestre, participantes e telão, a reconexão por outro aparelho e a câmera em dispositivos compatíveis.

## Disponibilidade e novidades — 24 de outubro de 2026

**A Manhã do Carro-Forte permanece em testes fechados.** A página de apresentação não constitui liberação geral da atividade. A condução e a participação seguem os controles e convites do projeto. A abertura pública do Eita! e dos recursos educacionais do portfólio não altera este estágio nem as condições de uso desta obra.

Mantida a autoria conjunta de **Mário César Nascimento e Osana Melo Nascimento**.

[Ver todos os recursos públicos](https://www.drmarionascimento.com.br/#acesso-publico). O acesso respeita [LICENSE.md](LICENSE.md).

## Contexto técnico — registro de 19 de outubro de 2026

A manutenção de A Mesa, O Impostor e A Noite ocorre neste repositório próprio. O portal Dragon conserva referências e compatibilidade da organização anterior. Use o domínio definido em [CNAME](CNAME); para configuração das salas, confira a entrada de cada versão e seus serviços Firebase. O comando `npm test` verifica caminhos, sem substituir uma partida completa.

## Desenvolvimento e acesso

Os jogos estão em diferentes etapas de desenvolvimento, teste e aperfeiçoamento e ainda não foram lançados ao público. Nesta fase, os testes são realizados internamente, sem participação externa.

Enquanto os jogos estiverem em desenvolvimento, regras, interfaces e funcionalidades poderão mudar. Algumas páginas poderão apresentar demonstrações do projeto, mas isso não significa que os jogos estejam disponíveis para participação do público.

Mário César Nascimento estuda **Game Design e desenvolvimento de jogos**. Estes projetos acompanham esse percurso de formação e experimentação. As autorias e condições de uso de cada projeto estão identificadas em [LICENSE.md](LICENSE.md).

**Development status:** internal testing only; external participation is not open. Demonstration pages do not constitute a public game launch. Rules, interfaces and features may change.


Projeto MOSAICO em desenvolvimento, com endereço oficial em **https://carro-forte.dragongames.dev.br** (GitHub Pages).
Separado do repositório `Dragon` em 14/10/2026 — regra "um jogo = um repositório = um subdomínio"
(ver [organização dos jogos](https://github.com/DrMarioNascimento/Dragon/blob/main/documentos/ORGANIZACAO-DRAGON.md)).

| Endereço | Conteúdo | Origem no Dragon |
|---|---|---|
| `/` | escolha da versão | — |
| `/a-mesa/` | entrada da Mesa; jogo em `/a-mesa/celular.html` | `historias/a-manha-do-carro-forte/a-mesa/` + `jogos/a-manha-do-carro-forte/a-mesa/` |
| `/o-impostor/` | entrada do Impostor; jogo em `/o-impostor/mesa.html` | `historias/a-manha-do-carro-forte/o-impostor/` + `jogos/a-manha-do-carro-forte/o-impostor/` |
| `/a-noite/` | A Noite | `jogos/a-manha-do-carro-forte/a-noite/` |
| `/telao.html?jogo=carro-forte` · `?jogo=carro-forte-noite` | telão | `telao.html` |

Arquivos comuns copiados do Dragon (cópia própria deste jogo): `firebase-room.js`, `papel-camada.js`,
`hipoteses-por-camada.js`, `carro-forte-terminal.*`, `brand/`.
Arquivos que antes eram emprestados da Casa da Costa ficam em `comum/` (QR, folha de profundidade,
three.js e o motor de RA usado pela maquete do Impostor).

Firebase: projetos `mosaico-noite` (Mesa e Noite) e `o-impostor-carro-forte` (Impostor) — os mesmos de antes.
O domínio `carro-forte.dragongames.dev.br` precisa estar em *Authentication → Domínios autorizados* nos dois.

Testes: `npm test` (integridade dos caminhos e preservação dos convites).

Revisão de 24/10/2026: a entrada `/a-mesa/?sala=…` encaminha o participante para `celular.html` conservando todos os parâmetros e o fragmento do convite. Sem convite, permanece a escolha entre jogo e telão. Os controles de acesso não foram alterados.

## Autoria e licença

Criação de **Mário César Nascimento e Osana Melo Nascimento**. As condições do projeto de origem Dragon/MOSAICO acompanham esta separação em [LICENSE.md](LICENSE.md); as licenças e os créditos de terceiros permanecem nos respectivos arquivos.

Portal Dragon Games: https://dragongames.dev.br/

## Realidade aumentada — 25/10/2026

Revisadas as animações das cenas de RA, com relevo nos textos dinâmicos e clima nas cenas externas pertinentes. Consulte [decisões, compatibilidade e verificações](RA-VOLUME-MOVIMENTO.md).
