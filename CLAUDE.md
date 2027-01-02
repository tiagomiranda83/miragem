# Guia do projeto (para quem continuar daqui, inclusive o Claude)

Nasceu dentro do site de jogos Quintal (`tiagomiranda83/quintal`) e virou projeto próprio em dezembro de 2026. Converse e escreva em português do Brasil.

## O que o dono quer
- Um jogo para uso próprio, com família e amigos: envolvente, que não se repete, cada vez mais complexo a cada temporada.
- Temporadas com objetivos diferentes, não só prender a Madame Miragem. Profundo, mas sem ir além do necessário.
- Novidades entrando em níveis irregulares: rivais, parceiros em lados opostos, pistas conflitantes, mentora, informação plantada, sistema fora do ar.
- **Ninguém da Justiça erra, engana ou aceita agrado neste jogo** (pedido de 30/12/2026): nem juiz, nem fórum, nem defensoria. O que atrapalha é a quadrilha fantasiada (balcão falso, crachá falso, impostor), a vida (faltou luz, esquilo no cabo) ou o prazo legal (pedido depois das 17h só vale no dia seguinte). Regras curiosas de fórum só em países **imaginários**, e o jogador precisa lembrar delas depois.
- Visual bonito e atual, sem exagero. Botão "limpar tudo" onde fizer sentido.
- **Nada depende de som** (31/12/2026): “nem sempre poderei ouvir coisas”. Tudo o que toca ou fala também está escrito, e nenhuma cena, desafio ou texto pede para escutar. Ajustes > “Jogar sem som nenhum” (`semsom`) esconde os botões de tocar.
- **Vídeos divertidos e plurais** (01/01/2027): cada captura, fuga, resgate e devolução de um jeito; repetir “dá sensação de girar em círculos”.
- Crianças e pessoas idosas jogam: acidente, só bobo e sem perigo; nada que assuste.
- Publicar direto (commit e push) quando ele pedir mudanças.
- **Sem estrelas** (01/01/2027): “se ganho, ok, se não, próximo desafio, não gosto das métricas de estrela”. Nada de nota por caso, em tela nenhuma.
- **Ninguém resolve o caso no lugar de quem joga** (01/01/2027): “se perder, não quero outro resolvendo o caso”. Nem outra agência, nem rival, nem a polícia sozinha. Perdeu, vem a virada pelo celular; se ela falhar, o caso fica em aberto.
- **Duas pessoas no mesmo capítulo têm casos diferentes**: peça, viagem e suspeito. Quem garante é `variantes.js`; quem mede é `testes/sorteio.mjs`.
- **Nenhuma missão sai igual duas vezes, nem as mais específicas** (01/01/2027, à noite): “se eu jogar duas vezes vou ver missões igualzinhas, não quero isso. Coloca isso no motor, de modo suíço”. Vale para história, chefões, escola, intercâmbio, pedidos, caso do dia, torneio e caso criado. Quem garante é `relojoeiro.js`; quem cobra é `testes/suico.mjs`.
- **Voltar a uma cidade mostra outra imagem, não só outro texto** (`vistas.js`, `segundos.js`).
- **O que pesa é a repetição e a dificuldade, não o tamanho** (dez/2026). Não há teto de KB. Antes de acrescentar regra, veja se a novidade tira toques ou frases repetidas (`testes/medida.mjs`).

## Princípios
- **Todo caso se resolve pensando, só com o que está na tela.** Nenhuma complicação pode depender de sorte. Cada uma tem um jeito de ser desmascarada: quem mente erra um fato sobre a própria cidade; a ligação verdadeira traz como senha o número de letras da cidade; o sósia se revela mandando o parceiro.
- Destinos no mesmo mapa nunca têm a mesma moeda, língua ou país.
- `visao()` não pode vazar quem mente, o culpado nem a rota.
- Sem truques de vício: nada de punir quem falta, nem sorteio pago.
- História, personagens e desenhos originais. Nada de nomes ou imagens do Carmen Sandiego.

## Arquivos
| Onde | O quê |
| --- | --- |
| `js/miragem/campanha.js` | doze temporadas (região, aperto, elenco, jeitos de descrever), 83 capítulos (`k(id, temporada, título, objetivo, tamanho, complicações, folga, abertura, fecho, extra)`), pedidos de amigos (`PEDIDOS`), detetives rivais (`RIVAIS`), textos das regras, casos avulsos |
| `js/miragem/relojoeiro.js` | o motor: monta até nove casos, compara com os que a pessoa já jogou e entrega o mais diferente; decide a edição e o jeito do caso |
| `js/dados/edicoes.js` | mais duas edições de cada capítulo e uma de cada pedido (título, conversa, peças, dublê), mais conversas da escola e a segunda visita do intercâmbio |
| `js/miragem/complica.js` | as seis complicações pequenas: meia palavra, só com a cabeça, pela duração, hora do expresso, troca de turno e frente fria |
| `js/vistas.js` | doze lugares de onde se vê cada cidade (mirante, janela, rua, feira, telhados, jardim, orla, arco, estrada, muro pintado, perto, balão) e qual aparece em cada volta |
| `js/segundos.js` | o segundo cartão-postal de 107 cidades, de verdade, desenhado por vinte e tantos moldes |
| `js/miragem/umdia.js` | o filme “Um dia em…”, montado só com fatos da cidade |
| `js/miragem/cinema5.js` | quinta bobina: 12 prisões, 8 fugas, 8 devoluções e 12 entreatos |
| `js/miragem/equipe.js` | a equipe: quem entra em que temporada, patentes, o que cada pessoa faz |
| `js/miragem/quadrinhos.js` | páginas de quadrinhos por `id` de capítulo |
| `js/miragem/objetos.js` | objetos da paisagem: `ESTRANHO` (fora do lugar) e `DOLUGAR` |
| `js/miragem/falas.js` | tudo o que se diz de mais de um jeito: pistas, fatos, temperamento das testemunhas, cartão da cidade a cada visita |
| `js/miragem/tracos.js` | os dezesseis assuntos da ficha dos suspeitos, a pergunta de cada um, as opções e no que se repara mais em cada lugar (`OLHO`) |
| `js/miragem/ditos.js` | as frases das testemunhas sobre cada opção, de cinco a sete jeitos. Chega depois da abertura (`chegaResto`), como os bichos |
| `js/miragem/plantao.js` | recados que chegam no meio do caso (polícia, agente local, TV, quem foge, flagrantes de esquina) e vestígios: sorteio, textos e desenhos. Chega depois da abertura |
| `js/miragem/cenas.js` | cenas: nove jeitos de investigar no lugar da conversa. Sorteio, desenho, resposta e textos. Chega depois da abertura |
| `js/miragem/praca.js` | a praça cheia: multidão desenhada na hora (oito fileiras, dezesseis vagas), 26 cenas miúdas (`VIN`), quem foge distraído, a foto (`polaroide`). Usada por `cenas.js` |
| `js/miragem/saber.js` | o caderno do mundo: `HIST` (três ou quatro fatos por cidade), `FALAS` (gírias, com o que querem dizer), `ROUBOS` (roubos famosos, de verdade) e a prova da Íris. Chega depois da abertura e põe `hist` em cada `LUGAR` |
| `js/miragem/interroga.js` | a conversa depois da prisão (`JEITOS`, `VIDA`) e o “conte de novo” (`CONTOS`). Chega depois da abertura |
| `js/miragem/forum.js` | os três balcões de Ninho Alto, por que o sistema caiu e onde estava a pessoa que o impostor imitava |
| `js/miragem/filmes.js`, `js/miragem/luxo.js` | minivídeos: quadros desenhados com câmera e legenda, e as doze cenas de quem foge esbanjando. Chega depois da abertura |
| `js/miragem/gestos.js` | a criança que só faz gestos (cena `gestos`): o que cada gesto quer dizer e o desenho |
| `js/miragem/museu.js` | o Museu da Agência: desenhos das peças, alas, visitantes, caixas do depósito |
| `js/miragem/times.js` | Miragem contra Avesso: nomes, peças que uma equipe prega na outra, a cortina de trocar de mãos |
| `js/miragem/variantes.js` | o que muda de uma pessoa para outra no mesmo capítulo: peça (`VARIA`), tamanho, uma complicação a mais, segunda peça e o número da pasta |
| `js/miragem/gentes.js`, `js/miragem/trajes.js` | quem é a testemunha: pele, cabelo, roupa e nome por país e por cidade; tribos urbanas das cidades grandes; os desenhos de penteados e trajes |
| `js/miragem/costumes.js` | boas maneiras (`COSTUMES`) e o jeito de cada lugar (`jeitoDe`): guia, frio, sol, guerra, vídeo, domingo |
| `js/miragem/especial.js` | o que os casos especiais têm em comum: alto da tela e prêmio na carreira |
| `js/jogos/lapso.js`, `js/jogos/inverso.js`, `js/jogos/dupla.js` | casos especiais: O dia que sumiu, De trás para a frente, Praça em dupla. Só são baixados quando alguém abre |
| `js/miragem/soltas.js` | peças à solta, Operação Resgate e o que volta para casa |
| `js/miragem/moradores.js` | nome de quem trabalha em cada lugar de cada cidade (por cultura), falas de cada ofício e de quem já conhece a pessoa |
| `js/miragem/agora.js` | fatos calculados na hora: relógio de verdade, sol, lua, distância |
| `js/miragem/conversa.js` | cenários dos lugares e os oito formatos de conversa |
| `js/miragem/caso.js` | sorteia e julga os casos: caminho, testemunhas, mentiras, cifras, sósia, rival, parceiro, pane, ligações, prazo |
| `js/miragem/mundo.js` | regiões de cada temporada, transporte entre cidades, lugares de difícil acesso |
| `js/miragem/imaginario.js` | os seis países inventados e suas leis |
| `js/miragem/arte.js` | peças do leilão, elenco, ilhas |
| `js/miragem/escola.js` | pré-temporada: as oito missões da Escola de Agentes e os conselhos da Íris (`conselho`) |
| `js/miragem/intercambio.js` | segundo nível da escola: Mestre Anacleto, dois casos por país, em que temporada cada um abre (`ABRE`) e o que cada viagem acrescenta (`ESCADA`) |
| `js/miragem/charadas.js` | as treze charadas típicas, uma por país com escola, em três níveis: `nova(iso, R, nivel)`, `mostra`, `certo`, `pagina` |
| `js/miragem/parceria.js` | a escola parceira no meio do caso: dois suspeitos e uma charada por resolver (`c.parc`) |
| `js/miragem/faisca.js` | Faísca, a inteligência artificial da Agência: pergunta, três fontes e a conferência |
| `js/miragem/operacoes.js` | os objetivos longos: doze bases, seis cofres e o Quartel-General da Miragem (`carreira.ops`) |
| `js/miragem/ajustes.js` | o jogo do jeito de cada um: tudo o que liga, desliga ou se dosa, os jeitos prontos e a página de ajustes |
| `js/miragem/viagem.js` | garagem da Agência e imprevistos de viagem |
| `js/miragem/desafios.js` | os quinze desafios curtos no meio do caso |
| `js/miragem/ajudas.js` | ajudas conquistadas, dicas da Íris, glossário e voz alta |
| `js/miragem/memoria.js` | desculpas, postais, jornal, epílogos, diário, medalhas, objetos guardados, lembranças da equipe |
| `js/miragem/calendario.js` | festas no dia certo, estações do ano por hemisfério e o enfeite das cenas |
| `sw.js` | guarda o jogo no aparelho para abrir sem internet. `V` e `LISTA` são preenchidos por `publicar.sh`: não edite à mão |
| `js/miragem/bichos.js` | bichos por cidade, o gato que furta chapéus e o vulto ao fundo |
| `js/caseiro.js` | criar um caso, torneio por link, passa e joga. Só é baixado quando alguém abre |
| `js/jogos/ladrao.js` | o modo Você é o ladrão, com robôs. Só é baixado quando alguém abre |
| `js/nuvem.js`, `js/endereco.js` | progresso na nuvem. Desligado enquanto `ENDERECO` estiver vazio |
| `js/perfis.js` | perfis deste aparelho, onde cada um guarda o progresso, link de levar para outro aparelho |
| `js/jogos/rastro.js` | jogadas (`jogar`), o que cada um vê (`visao`), robô, todas as telas |
| `js/miragem/bandos.js` | as 52 pessoas que entraram em janeiro de 2027 e os sete bandos do mundo (`BANDOS`, `bandoDe`) |
| `js/miragem/bandos2.js` | mais 47 pessoas e três bandos: Olimpo de Araque, Nuvem Pirata e Confraria da Meia-Noite. Mesmo formato de `bandos.js`, que junta tudo em `NOVOS` |
| `js/miragem/rede.js` | bandos em turma e em trilhas: rótulos, papéis, a conta das horas e as telas |
| `js/miragem/alianca.js` | bandos que se juntam e gente que muda de lado (`carreira.ali`) |
| `js/miragem/patentes.js` | as patentes de quem joga: famílias, graus, objetivos, diplomas e emblemas |
| `js/miragem/detalhes.js` | o detalhe de cada característica, da quinta temporada em diante |
| `js/miragem/cenas2.js`, `js/dados/contos.js`, `js/dados/deuses.js` | onze minigames, o banco de 32 histórias e a galeria de 63 deuses |
| `js/miragem/cinema3.js` | filmes de separação, união, traição, formatura e marcas de quem foge |
| `js/miragem/temas.js`, `js/dados/temas.js` | as quinze grandes trilhas da humanidade: 106 cartas, álbum e um filme por trilha |
| `js/dados/novas3.js`, `js/monumentos5.js` | as 50 cidades da terceira leva e os monumentos delas |
| `js/dados/novas4.js`, `js/monumentos6.js` | as 75 da quarta leva (Oriente, Ásia, América Central, Oceania, gelo, deserto, países fechados) e os monumentos; em `VIDA`, o movimento das 52 cidades antigas que eram paradas |
| `js/miragem/cadeia.js` | quem está preso sai da lista de suspeitos; os portões abrem no fim da temporada 9; mural de procurados |
| `js/miragem/virada.js`, `js/dados/abertos.js` | a virada: oito enigmas do celular, telas, recados de quem escapou; o que sobra em cada capítulo em aberto |
| `js/jogos/posts.js` | caso especial Rastro digital: cinco etapas da virada em fila |
| `js/miragem/replay.js` | melhores momentos do caso e retrospectiva da carreira, em canvas, com imagem e vídeo para mandar |
| `js/miragem/cinema4.js` | filmes da virada, dos casos em aberto, entreatos, trailer e créditos |
| `js/miragem/ultima.js` | a última tentativa: seis enigmas de um lance para impedir a fuga de quem foi preso |
| `js/miragem/estudio.js` | atores, objetos de cena e os vinte estilos dos filmes (cinema mudo, cordel, sombra, telejornal…) |
| `js/miragem/cinema.js`, `js/miragem/cinema2.js` | os roteiros: captura, fuga, resgate, devolução, bando, marco, abertura e fecho de temporada, intercâmbio, Quartel-General |
| `js/miragem/bilheteria.js` | que filme passa quando, com que elenco e em que estilo, sem repetir; a Cinemateca |
| `js/dados/lendas.js`, `js/miragem/lendas.js`, `js/miragem/mitos.js` | a lenda, o símbolo e a pessoa da história de cada um dos 325 lugares; o encontro na paisagem, o filminho e o álbum; os desenhos |
| `js/dados/novas2.js`, `js/monumentos4.js` | as 45 cidades do segundo pacote de janeiro de 2027 (o Brasil inteiro e 24 países a mais) e os monumentos delas |
| `js/monumentos3.js` | monumentos das 30 cidades que chegaram com as escolas novas |
| `js/monumentos2.js` | monumentos das 36 cidades de janeiro de 2027 e, em `ERA`, as sete maravilhas antigas como contam que eram |
| `js/monumentos.js` | monumentos das 36 cidades de dezembro e 14 antigos completados. Chega depois da abertura (`chegamMonumentos`): `completo()`, em `app.js`, só deixa uma partida começar com tudo aqui |
| `js/cenario.js` | cenas de todas as cidades, retratos, chapéus (`ENFEITE`), o que os outros aprontam (`EVENTOS`), fugas e chegadas, viagens por terra e mar, em SVG |
| `js/cena.js` | motor das cenas em WebGL 2: céu, nuvens, luz, água, chuva, neve e o globo dos voos |
| `js/trilha.js`, `js/oficina.js` | trilha composta na hora (99 estilos), sons do lugar e efeitos; a oficina sintetiza os instrumentos num Worker |
| `js/dados/` | cidades (fatos reais), `novas.js` (66 cidades num formato só, com brio, história, gírias e as listas de `MARAVILHAS`), `planos.js` (o programa de viagem de cada cidade, sem dizer o nome dela), `paises.js` (estado, apelido e estandarte dos países da escola), `cultura.js` (gente famosa, esporte, obrigado ou gíria, orgulho local) e mapa |
| `js/app.js`, `js/sala.js` | entrada, sala, rede; quem cria a sala manda na partida |
| `js/aparencia.js`, `css/estilo.css` | paletas e estilos (o CSS ainda traz regras de outros jogos do Quintal que podem ser limpas) |

Sem compilação: módulos ES puros. Dados do jogador ficam em `localStorage` com prefixo `miragem-`. `miragem-carreira`, `miragem-anotacoes` e `miragem-salvo` são de cada perfil (a chave termina em `@id`): use sempre `guarda` de `perfis.js`, nunca `localStorage` direto. `miragem-carreira` guarda `{casos, selos, presos, est: {capítulo: 1}, pass: [capítulos perdidos], modos: [costumes aprendidos], leis, escola: {missão: 1}, visitas: {cidade: vezes}, viu: [novidades já explicadas]}`. `miragem-salvo` guarda um caso pela metade de cada tipo (`campanha`, `escola`, `dia`, `livre`, `equipe`): Sair guarda, Desistir apaga. `est` usa o `id` do capítulo ou do pedido: a ordem pode mudar, **o `id` nunca**. Leia a carreira sempre com `arruma(...)`, que converte os formatos antigos. Em `est` só importa se há valor: quem jogava antes tem 1, 2 ou 3, e vale o mesmo.

## Perdeu? A virada, e depois o caso em aberto (pedido de 01/01/2027)
- `encerra` nunca fecha um caso perdido de primeira: se `e.vira` existe (modo `juntos`, fora escola, caso do dia, torneio e caso criado), nasce `T.vir`, e a partir daí a única jogada é `{vira: 'vai' | resposta | 'larga'}`. Três etapas (o perfil, a cidade, o lugar), sem relógio, com bateria de três ou quatro barras. Passou: `T.virou` guarda a cidade, o caso é `ok`, e o bando inteiro cai junto. Não passou, ou largou: o caso acaba como perdido.
- Enigma novo: um item em `FAZ`, em `FASE` e em `TELA` (`virada.js`), a frase de erro em `explica` e um jeito de resolver em `testes/virada.mjs`. **Resposta única, tudo na tela, errar ensina.** Só se olha o que é público: o jogo nunca manda invadir nada. Opção nova em `TRACOS` dos seis assuntos de `POSTS` precisa de duas publicações.
- `ABERTO` (`js/dados/abertos.js`) traz, para **cada capítulo**, o que sobrou em cima da mesa: a pessoa escapou, mas a informação de que a história precisa ficou. Capítulo novo precisa de uma linha ali. `ENTREGA`: só Madame Miragem e Avesso vão para a cadeia quando escapam, e porque se entregam.
- `jogado(car, id)` é o que abre o capítulo seguinte: resolvido (`est`) ou perdido (`pass`). O capítulo fica na lista como “em aberto”, e resolver tira de `pass`. Revanche com culpado fixo é lembrança: não prende nem solta ninguém.
- Quem escapou manda recado no Quartel-General, e se lembra de como foi (`soltas`: `por` e `foi`). `{rastro: i}` abre a virada direto, sem viajar; `{resgate: i}` continua sendo o caso curto.
- `T.estrelas` continua existindo **só por dentro**, para a dificuldade que acompanha. Nunca mostre.
- Formatura: jogar todos os capítulos da temporada, resolver dois terços (`minimo`) e cumprir um objetivo.
- O que antes dava ou tirava estrela agora é tempo: a terceira dica custa 2 horas, e seguir o peixe maior rende 4 horas no caso seguinte.

## Melhores momentos e retrospectiva (`replay.js`)
- Uma janela só (`janela`) pinta tudo num canvas de 720 por 1280, para ver, pausar e mandar como imagem ou vídeo (`MediaRecorder`; MP4 quando o aparelho grava, senão WebM). Tudo é feito no aparelho. Só é baixado quando alguém toca.
- `roteiro(v)` escolhe uma frase por cidade (mentira, sósia, peruca, flagrante, desvio…) e, se o caso ficou em aberto, o lance que decidiu. `retro(car, …)` é a carreira em até nove telas, com `paradas`. Com pouco movimento, mostra direto o quadro final de cada tela.
- O tipo de detetive da retrospectiva não é nota: nenhum é melhor que o outro.

## Entreatos, trailer e créditos (`cinema4.js`)
- `ENTRE`: cenas curtas da Agência e do esconderijo, entre um caso e outro (no começo de um capítulo, a cada dois casos, só com “Filmes: sempre”). Cada uma passa sozinha uma vez; depois mora na Cinemateca. O primeiro número é a temporada a partir da qual ela pode aparecer.
- `VIRADA` (prisões por causa de um post), `ABERTA` (quem escapou, rindo), `TRAILER` (na entrada, botão “Ver o trailer”) e `CREDITOS` (depois do último capítulo).

## Cada pessoa com o seu caso (`variantes.js`)
- `capitulo(C, i)` aplica uma variação: outra peça (`VARIA`, com textos que continuam certos), uma cidade a mais ou a menos, e em 62% das vezes uma complicação **já ensinada** e compatível (`BRIGA`). Nos capítulos de peça da história, some também um tesouro da primeira cidade (`e.tambem`).
- O briefing e o jornal mostram a pasta (`e.pasta`): “Sorteada agora, só para você”. Chave `sortido`.
- Caso do dia, torneio e caso criado têm **a mesma medida** para todos (objetivo, complicações, tamanho, prazo), e cada pessoa recebe outras cidades e outra gente. No caso criado, a viagem é a que a pessoa desenhou. Por isso duelo e torneio comparam a parte do prazo que cada um usou (`p62` no link), e não as horas.
- Culpado fixo só onde a história manda (doze capítulos), e só na primeira edição: nas outras, quem corre é um **dublê**, e prender o dublê entrega o chefão (`e.chefao`).
- Peça nova de variação vira peça do museu: id `_capítulo` mais uma letra.

## O relojoeiro (`relojoeiro.js`)
- `comeca` (rastro.js) chama `escolhe(e, missão, monta)`: nove sorteios (cinco bastam num aparelho lento; até vinte e sete se o melhor ainda bater com um dos últimos). Cada caso vira uma **marca** (cidades, pessoas, peça, complicações), comparada com as últimas 14 marcas da pessoa e as 3 últimas da mesma missão. Igual soma 200 e nunca passa; viagem parecida perde pontos aos poucos, porque a escola de alguns países só tem seis cidades.
- A memória é `miragem-relogio`, de cada perfil. `s` é a semente da pessoa: muda a ordem das edições e das paisagens.
- **Edições**: `edicao(mem, k, n)` percorre todas antes de repetir. Capítulo novo precisa de duas em `EDICOES`; o título que vem é anunciado por `queVem(C)`.
- **Jeito do caso** (`MOVIMENTOS`, chave `jeitoCaso`): oito. Cada caso destaca um tipo de surpresa e cala os outros: fica diferente sem ficar mais complicado. Aparece numa linha do briefing.
- **Complicações pequenas** (`complica.js`): explicam-se na própria tela e no máximo duas entram num caso. O prazo já conta as horas a mais (`semeia` devolve quantas). `metade`, `acena` e `duracao` só saem de quem fala a verdade, ou, no caso da duração, mentem direito.
- Mexeu? `node testes/suico.mjs 6` e `node testes/complica.mjs 60`.

## Paisagens novas (`vistas.js`, `segundos.js`)
- Uma vista é `{ m: [x, y, escala] do monumento, meio, frente(noite), agua, quem }`. O miolo (x de 220 a 580, y até 358) fica livre: ali passam bichos, lenda e quem foge. Casas, telhados e toldos seguem a parte do mundo (`POVOS`, `ESTILO`).
- `#fe01fe` brilha de noite; `#fe01fd` é luz baixa (janela de casa). `dentro` protege da chuva e `teto` estica a moldura em tela alta.
- `daVez(cidade, visita, pessoa)`: percorre todas antes de repetir; o segundo cartão-postal vem na segunda ou terceira visita. Com objeto para achar na paisagem, só as de `LIVRES`.
- **Cada vista tem de combinar com o lugar** (`ERMO`, `TEM_AGUA`, `SEM`): sem barco a vela no deserto, sem estrada em Veneza, sem balão em lugar em guerra.
- Segundo cartão-postal: só entra o que existe, com o nome certo. O desenho é de estilo; detalhe que entrega mentira (relógio numa torre que não tem) se corrige no molde.
- Tudo passa por `partes()` (iluminado) e por `cidade()` (leve): mudou uma, confira a outra. `aqueceVista` deixa pronta a próxima.
- Chaves: `vistas` e `umdia`. Teste: `node testes/vistas.mjs`.

## Objetivos e complicações
Objetivos: `prender`, `autenticar`, `reunir`, `traidor`. Complicações (`reg`): `mentira`, `cifra`, `peruca`, `rival`, `parceiro`, `conflito`, `pane`, `fora`, `mentora`, `blefe` (duas mentem), `cena` (olhar a paisagem), `comando` (a recruta viaja), `caca` (Jane Laço), `sabota` (Valdo troca o mandado), `apaga` (a descrição some), `plantada` (descrevem um inocente; precisa de `mentira`), `avesso` (quem acerta o fato mente), `protocolo` (mandado pedido depois das 17h só vale às 9h do dia seguinte), `anonimo` e `armadilha` (bilhete ao contrário, certo ou errado). As que não combinam estão em `BRIGA`. `prender` com `fora` liga os fóruns (`c.tribunal`); em Ninho Alto o pedido abre três balcões (`{balcao: i}`), e só um é do fórum. `conflito` precisa de `parceiro`; `peruca` precisa de 5 cidades ou mais.

Para criar uma complicação: sorteio em `caso.js`, efeito em `rastro.js` (`jogar`, `visao`, tela), explicação em `REGRAS`, e ensinar o jogador simulado em `testes/regras.mjs` a lidar com ela.

## Ajustes: tudo se liga e se desliga
- **Toda novidade ganha uma chave em `GRUPOS`** (`ajustes.js`), com o padrão de quem nunca abriu a tela. `miragem-ajustes` guarda só o que foge do padrão, por perfil.
- `regra: true` muda o caso: vale o que está no aparelho de quem começou e fica gravado em `e.aj`. O resto é lido na hora com `ajustes.liga('chave')`.
- `ajusta(cfg, aj)` mexe no caso antes do sorteio: tira ou troca complicações, dosa mentiras, ritmo. **Escola e caso do dia ignoram as regras** (a medida é a mesma para todos).
- `JEITOS` são os prontos: Como veio, Mochila, Poltrona, Lupa na mão. A janela fica em Ajustes (`#visual`), com duas abas, e abre de qualquer tela.
- No briefing entram no máximo duas novidades por vez (`ineditas`).

## Ajudas conquistadas (`ajudas.js`)
- **O jogo só faz pela pessoa o que ela já provou que sabe.** `carreira.dom` conta pistas certas por assunto (oito: o jogo traduz e passa a sortear mais os outros assuntos), `carreira.cifras` conta códigos abertos (três: Amara manda pronto), `carreira.senhas` conta ligações (cinco: Cacau confere). `aprendeu(v)` faz essa conta no fim do caso; `aponta(n, destinos)` descobre para onde uma pista aponta, só comparando textos.
- Por temporada alcançada (`v.ate`): Cacau ouve outra pessoa (3), Bento marca mentira boba (6), perguntar as duas coisas de uma vez (8), Kenji oferece o embarque (9). Modo raiz desliga tudo.
- Dica da Íris: `{dica: 1}`, três degraus por cidade; o terceiro entrega a resposta e custa 2 horas.
- `carreira.regs` conta as regras já vistas: depois de duas vezes, viram só um rótulo no briefing. Quadrinho de capítulo já resolvido não abre sozinho.
- Teclado: 1 a 9 escolhem, setas trocam de aba, Esc volta.

## Com mais gente e por link
- **Criar um caso**: `#caso=` leva o caso inteiro no link. Tudo o que chega passa por `confere` (textos sem `<>&"`, cidades que combinam, complicações que não brigam). A viagem é a mesma para todos; testemunhas, pistas e mentiras são de cada pessoa. `e.cria` traz os textos; `cfg.rota` fixa o caminho.
- **Torneio**: cinco casos com semente (`op.semente`), sem ajustes. O placar viaja em `#torneio=`; `juntaTorneio` une os placares do mesmo torneio.
- **Duelo do dia**: `#dia=data.resolvido.horas.nome` guarda o resultado de quem mandou e mostra no jornal.
- **Passa e joga** (`e.roda`): só muda quem a tela chama; a cada cidade os papéis andam. Quem tem "mais ajuda" recebe a pista traduzida na própria vez.
- **Apostas da mesa**: `{aposta: i}`, uma por pessoa, reveladas no jornal.
- **O ladrão** (`ladrao.js`): seis viagens, duas pistas por viagem, quatro plantadas no jogo, duas conferências da equipe; vence quem foge se despistar duas vezes. Equilíbrio entre robôs: perto de 50% (`testes/ladrao.mjs`). A equipe nunca recebe `vai`, `falsa` nem a ficha dos robôs.
- **Caso do dia por dia da semana**: `SEMANA` em `campanha.js`.
- Reações são falas dos personagens (`REACOES` em `util.js`, `REAGE` em `app.js`).

## Graça e memória
- A sala Troféus virou uma estante (`estante`): troféus e números, passaporte com data, pratos, medalhas, diário da Íris e casos do dia dos últimos trinta dias (`op.diaDe`).
- `carreira.conta` guarda números (km, falas, erros…), `datas` o dia do primeiro carimbo, `dias` cada caso do dia resolvido (`d` + número do dia), `medalhas`, `poupou` e `vezes` (quantas vezes cada pessoa foi presa). Tudo vai no link de levar o perfil.
- Prender ou seguir (`c.chefe`, temporada 4 em diante): `{chefe: i}` ou `{chefe: 'nao'}`. Quem foi preso já conta; seguir e acertar rende 4 horas no caso seguinte.
- Objetos guardados (`GUARDADOS`): um capítulo resolvido dá 5 horas em outro. Pena leve: quem foi poupado volta e inocenta alguém (`e.recado`).
- Temporada trocada: `trocada(cfg)` acrescenta sempre a mesma complicação a cada capítulo.
- Bichos, gato e vulto são enfeite: nunca dão pista. Ficam no meio da cena (x entre 220 e 580) para aparecer também no tablet.
- Quem joga escolhe o tempo que tem: `op.tempo` 3, 10 ou 30 minutos, em casos sem fim.

## Garagem, imprevistos e desafios
- `GARAGEM`: turbo (6 casos), lancha (10), helicóptero (16), jato (26). Cada um serve a certos trechos, uma vez por caso: `{voa: i, com: 'jato'}`.
- Imprevisto: aparece ao chegar (`T.impr`) e trava as outras jogadas até `{impr: i}` (certo: nada se perde) ou `{impr: 'espera'}` (3 horas). Só a partir da temporada 2 e de cinco casos resolvidos, uma vez por caso; "sempre" vai até três.
- Desafio: `c.desa[cidade]`, sorteado à parte (`semeia`) para não mexer no caso; `{desa: resposta}`. Prêmio `rumo` diz a próxima cidade; `horas` dá 3 horas. Errar custa 1 hora. **Resposta única e tudo na tela**: `testes/resolve.mjs` resolve cada tipo como uma pessoa faria. `certa` nunca vai para a visão.
- `omite` (gente com medo): a primeira resposta é um "não quero confusão"; insistir com a mesma pessoa, 1 hora, resolve. `persegue`: conversa nova custa 2 horas a mais.
- `clima` só existe quando dois destinos ficam do outro lado do equador: aparece pouco, de propósito.
- Se Téo já espera na cidade certa, a viagem até lá sai pela metade (`metade` em `rastro.js`).
- Códigos novos a partir da temporada 5: telefone, luz (Morse) e números, com a tabela na tela.

## Perguntas, foto e frente a frente
Valem para `prender`, `autenticar` e `traidor`, menos com `comando` e nas duas primeiras missões da escola. Ligam-se em `gerar()` (`c.perg`, `c.foto`, `c.frente`).
- **A escolha tem de valer a pena.** A versão de dez/2026 perguntava “para onde foi ou como era?”; como sempre se precisa das duas, o dono achou que não funcionava. Hoje (`c.perg === 2`) a testemunha já conta o caminho, e a pessoa escolhe **o assunto**.
- `repara(c, cidade)` diz em que cada testemunha reparou: três assuntos (dois quando a ficha tem só quatro). Só depende do lugar e da ficha, vale igual em cidade errada e **não denuncia quem mente**. Juntas, cobrem a ficha inteira. Aparece em desenho no cartão do lugar.
- `{inv: i}` conversa; `{inv: i, q: 'voz'}` pergunta (`MAIS`, 1 hora). As respostas ficam em `w.diz` e nunca vão para a visão. Cada resposta é uma nota a mais, com `sobre`; `daPessoa` junta tudo o que alguém disse, e desconfiar ou selar vale para tudo.
- Antes de acharem a peruca (terceira cidade), todos descrevem a peruca. Do traidor, quase tudo é “não é”, menos na penúltima cidade.
- `gerar` garante que a gente honesta da penúltima cidade, sozinha, leva a um nome só.
- Casos guardados com `c.perg === true` seguem com as duas perguntas antigas (`PERG`); sem `c.perg`, com a conversa única.
- **Foto** (temporada 2 em diante, menos `autenticar`): `{inv, foto}`, 1 hora, uma por testemunha. Parecido = pelo menos dois traços da ficha, de verdade (`parecido`), então peruca não engana. Quem mente responde ao contrário.
- **Frente a frente** (temporada 3 em diante, só quando pode haver mentira): `{frente: [i, j]}`, uma vez por caso. Quem mentiu se entrega sem gastar tempo e conta uma verdade que faltava: um assunto da ficha que ainda não se sabe. Se ninguém mentiu, 1 hora perdida.
- Nos casos sem fim: recruta só pergunta, agente tem foto, lenda tem tudo. `carreira.viu` guarda o que a pessoa já conheceu; o começo do caso explica só o que é novo para ela.
- Cacau filtra também pelas fotos (`combina`) e avisa “se ninguém mentiu” quando pode haver mentira.
- O prazo conta uma conversa e meia por cidade, ou duas e mais 2 horas quando alguém mente. Mudou isso? Rode `regras.mjs` e compare a folga e a coluna “errando 1 em 4”.

## Testemunhas, vestígios e plantão
Tudo daqui se liga e se dosa em Ajustes, fica fora da escola e segue duas regras: **nunca mente** e **nunca resolve sozinho** (sobram pelo menos duas cidades ainda não visitadas e três suspeitos). `testes/plantao.mjs` confere isso em milhares de casos.
- **De duas a quatro testemunhas** por cidade (`quantas`, `c.vario`). Onde a trilha se divide, ou onde duas mentem, são três ou mais. Nunca escreva `[0, 1, 2]` nem "os três lugares": use `v.lug.length`. O prazo já conta a cidade cheia.
- **Vestígio** (`c.vest[cidade]`): um lugar sem ninguém e com uma prova, sobretudo onde só há duas pessoas; no máximo quatro cartões por cidade. `{vest: 1}`, 1 hora, dá um assunto da ficha. O cartão mostra o assunto, nunca a resposta. Opção nova em `TRACOS` precisa de uma prova em `VEST`.
- **Plantão** (`c.plan[cidade]`): no máximo um por cidade, sorteado à parte (semente + `p`). Vira uma nota com `plan` (a fonte) e `t0` (o tipo). `chega`: aparece no lugar do "Você sabia?"; sem `chega`: vem como mensagem depois da primeira conversa, num botão sobre a paisagem (`.mensP`).
  - polícia: risca um destino errado; agente local: diz em quem confiar, para que lado foi ou em que transporte; TV: explica a cidade cheia (conversas 1 hora mais curtas, `curta`) ou vazia; quem foge: dá uma dica sobre o nome da próxima cidade, se gaba ou aposta; esquina: `{flagra: 1}`, 1 hora, e alguém conta o que viu.
  - `pd` é meia verdade sobre o destino (`PD`, `batePd`); `meio` é "isto ou aquilo" sobre a pessoa e entra no filtro dos suspeitos descartando o resto.
  - A aposta (`T.duelo`) só vale um registro no jornal e uma medalha: perder não custa nada. Quem erra 1 em 4 ganha mais ou menos metade.
  - Na primeira cidade errada do caso, quem foge manda um postal (`c.zomba`).
- Fonte nova: `FONTES`, `FAZ`, `TXT`, `ICONE`, uma chave `p_...` em Ajustes e um caso no teste.

## Cenas no lugar da conversa
- Em algumas cidades (`c.cena[cidade]`, sorteio à parte: semente + `q`) a investigação é outra coisa: achar alguém na multidão, procurar no quarto, seguir um caminho no mapa, escolher a mala, o recado ou a partida certa, comparar duas fotos, entender uma criança que só faz gestos. `{cena: resposta}`.
- Só em cidades certas do meio do caminho, sem sósia, cifra, mentora nem objeto na paisagem. Onde há cena não há desafio, vestígio nem plantão. Não há em `reunir`, em `comando` nem na escola.
- Acertar custa o mesmo que uma conversa e rende destino e um assunto da ficha, sempre verdadeiros. Errar, 1 hora. Três erros: alguém da equipe resolve. “Prefiro ouvir as pessoas” abre as testemunhas de sempre.
- **Resposta única, só com o que está na tela**: `testes/cenas.mjs` resolve cada tipo como uma pessoa faria. `certa` nunca vai para a visão.
- A segunda fornada (`cenas2.js`) tem retrato falado, teatro de bonecos, dragão de rua, drone, zoom, tecidos, mar e vento, foguete, carro elétrico, galeria dos deuses e xadrez em um lance. `tenta` próprio, quando a resposta não é um número; `min` diz a partir de que nível aparece. O rosto do retrato falado é o **do motorista**, nunca o de quem foge: o rosto inteiro resolveria o caso sozinho. Os mates foram conferidos com programa.
- Cena nova: um item em `CENAS`, uma chave `c_...` em Ajustes, um jeito de resolver no teste. No CSS a classe é `.atoC` (`.cenaC` é da paisagem).

## Praça cheia (cenas `praca` e `flagra`)
- É a nossa versão de achar alguém na multidão. Nunca use o personagem famoso das listras, nem o nome dele.
- `praca`: três figuras miúdas estão com pedaços do bilhete; cada uma revela um terço das letras do destino. Procurar é de graça, tocar em outra figura só rende uma piada, e a luz (`{cena: 'dica'}`) custa 1 hora. Da terceira temporada em diante, as três vêm por charada.
- `flagra`: três ou quatro coisas que se veem de longe, e uma pessoa só com todas. Tocar escolhe; “Fotografar” é que vale. A foto vai para o álbum (`carreira.fotos`) se a pessoa for presa.
- Figura nova: um item em `VIN` com nome, duas charadas que só servem para ela, a piada e o desenho com os pés em (0, 0). As vagas atrás de coisas grandes ficam vazias, para não esconder ninguém.
- São uns três mil traços: `data-fixo` faz o `monta()` pular o desenho quando nada nele mudou.

## Caderno do mundo
- **Tudo em `HIST`, `FALAS` e `ROUBOS` é verdade**, menos os seis países inventados: quem joga aprende com isto. Fato novo só com fonte. A história nunca cita o nome da cidade, porque também serve para pegar mentira.
- Gíria: `expressão|o que quer dizer|jeito`, em que o jeito escolhe a moldura da frase (`MOLDE`). Aparece numa conversa em cada duas, sublinhada; tocar explica e fala na língua de lá. Nada de palavrão nem de duplo sentido.
- Fonte `estudo` do plantão: quem foge perde a hora lendo sobre um roubo famoso do país, e a pessoa ganha 2 horas. Uma vez por caso, sem repetir os já lidos.
- **Um `import` que falta some em silêncio**: módulo que chega depois (`chegaResto`) tem `catch`. Foi assim que os bichos sumiram por um dia, em 31/12/2026. `testes/lendas.mjs` importa cada um de verdade.
- `carreira` guarda `girias`, `roubos`, `fotos`; a prova da Íris soma em `conta.prova`.

## Pegar mentira, da quarta temporada em diante
- **Conte de novo** (`c.reconta`, duas vezes por caso, 1 hora): `{reconta: i}` e depois `{conto: 0 a 3 | 'nada'}`. Quem mente tem exatamente uma contradição entre quatro frases; quem fala a verdade, nenhuma. Acertou, a pessoa ganha selo.
- **Conhece a história daqui?** (`c.provaH`): `{inv: i, q: 'hist'}`. Quem mente conta a história de outra cidade da região; o Almanaque confere.
- Os dois e o frente a frente moram num botão só, “Será verdade?”. Ficam fora de `avesso`, da escola e de quem desligou.

## A conversa depois da prisão
- `e.sala` sorteia (45%, quarta temporada ou doze casos). `T.sala` trava as outras jogadas até `{sala: 'fim'}`. São três falas, e cada uma mostra o que a pessoa quer: elogio, café, prova, silêncio, piada ou casa. `testes/resolve.mjs` acerta todas só pela fala.
- Defensora ao lado, direito ao silêncio, e errar não custa nada. Duas certas: a pessoa conta a história de vida (`VIDA`, na ordem de `GANGUE`) e devolve a peça mais antiga que estiver à solta, ou dá 4 horas no caso seguinte (`carreira.bonus`).

## Peças à solta
- Perder por prazo ou por nome errado põe a peça em `carreira.soltas` (`{t, q, cid, d, id}`), até doze. Para o rival, não: ela está em boas mãos.
- Volta de quatro jeitos: resolver o capítulo; esbarrar em quem a levou (40% nos casos sem culpado fixo, `e.traz`); confissão de alguém; ou a sala Resgate. `{resgate: i}` vai atrás de uma, com o mandado assinado, e a pessoa levou mais uma coisa no caminho; `{resgate: 'todas'}` busca de duas a quatro, e o que se achou fica achado mesmo se o prazo acabar.
- Sem data e sem punição. O que volta fica em `carreira.acervo`.

## Mundo de janeiro de 2027
- **Cidade nova é uma linha em `NOVAS`** (`js/dados/novas.js`): `irma` é a cidade do mesmo país de quem ela herda moeda, língua, bandeira, agradecimento, fuso e música. Falta só o desenho em `monumentos2.js`, uma frase em `DE_OUTRO_JEITO` e a região em `mundo.js`. Fatos, sempre de verdade.
- `MARAVILHAS` tem quatro listas de sete (antigas, novas, natureza e as que faltaram). Região `maravilhas`, usada na temporada 12. Página no Caderno do mundo, com um filminho para cada uma já visitada (`CONTO` em `filmes.js`).
- **Escola em treze países** (`ESCOLAS`, em `mundo.js`): as mesmas oito lições (`licao(i, pais)`), em seis cidades ou mais de cada país. O estandarte (`bandEst`) é inventado pela Escola, e o texto diz isso; o resto é verdade. O que já foi feito fica em `carreira.turmas` (`mx0`…`jp7`); valem também para a escola do Brasil.
- Ajuste `cidadesN` desligado: os casos usam só as cidades de antes (`daqui(cfg)` em `caso.js`).

## Intercâmbio, escola parceira e charadas (pedido de 31/12/2026)
- Formou-se, abre a aba **Intercâmbio** (`abaQG = -2`). Cada país abre quando a história chega perto dele; a chave `interTudo` abre todos. Dois casos: *Chegada* (sem relógio, só a charada) e *Prova de campo* (com prazo e **uma** coisa nova). A coisa nova depende de quantos intercâmbios já foram feitos, não do país. O que já foi feito fica em `carreira.inter[iso] = [a, b]`.
- Quem fechou o intercâmbio, ou a escola daquele país, tem ali uma **parceira**. Em `semeia` (parceria.js) ela aparece numa cidade certa do meio do caminho: dois nomes, quase sempre um homem e uma mulher, um deles é a pessoa certa, e uma charada. `{char: resposta}`; 1 hora por tentativa; na terceira a turma resolve junto. Acertar mostra a próxima cidade e, sem ajuda, vale um fio das operações (`conta.fio`).
- Charada nova: um item em `CHARADAS` com sorteio, desenho, resposta e três níveis, e um jeito de resolver em `testes/charadas.mjs`. **Resposta única, só com a tela.** O nível cresce com `carreira.char[iso]`, ou vem de `nivelCh`.

## Faísca
- É a era da IA dentro do jogo, com a ideia que o dono pediu: a máquina ajuda, e quem pensa é a pessoa. Uma pergunta por caso (`{fai: 'rumo' | 'quem'}`), três fontes na tela, e em metade das vezes uma delas fala de outra cidade. `{fok: i | 'tudo'}`.
- Julgou certo, a resposta entra no caderno e é **sempre verdadeira**. Julgou errado, ela apaga a resposta. Nunca chega ao caderno uma resposta sem conferir. Da quarta temporada em diante, ou depois do intercâmbio nos Estados Unidos.
- Fagulha, na temporada 11, é a máquina que só elogia.

## Operações: objetivos além de prender
- Um de cada vez, sem data nem punição: `agora(car)` diz qual. **Base** (uma por temporada): quatro fios, um por capítulo resolvido, levam a uma cidade só; depois, a porta tem uma charada. **Cofre** (a cada duas bases): senha por dedução; cada um dá 1 hora a mais nos casos da história (`regalia`). **Quartel-General** (o jogo inteiro): quatro portas e o fim da piada. Quem já jogou antes começa com os fios que merece.
- Tudo sai da semente `carreira.ops.s`. Mudou o sorteio? Rode `testes/escolas.mjs`, que resolve tudo só com a tela.

## Roubo em bando (da temporada 2 em diante; a 11 é só disso)
- Poucos, e espalhados: `chaparadois` (temporada 2), `junina` (3), `pirataseco` (5), `respeitavel` (8) e a temporada 11. Nunca a quadrilha toda: duas ou três pessoas, do mesmo bando quando dá (`deBando`). O segundo intercâmbio de cada pessoa já traz uma dupla, e o Mestre Anacleto explica.
- `bando` em `reg` e `{bando: 2 | 3 | 4}`. `e.etapas` guarda um caso por pessoa; `proximaEtapa` troca `e.caso` depois de cada prisão. Quem cai entrega o rumo e um assunto da ficha de quem falta. Sobra de horas vai junto. `cfg.fica` deixa a pessoa ficar no mesmo país uma vez por caso.
- Ao mexer em `rastro.js`, use `doTime(e, T)`, nunca `e.caso` direto: cada time pode estar numa etapa. o que não combina com `bando` está em `BRIGA` e, para as duas equipes, em `TIRA`.

## Pistas de programa
- `plano`: o que a pessoa pretende fazer na próxima cidade (“tirar foto na sede da ONU”, “passear na antiga Cisplatina”). Uma linha por cidade em `planos.js`, de verdade e sem o nome da cidade. `fica`: “continua aqui pelo país”, só quando um destino só é do mesmo país.

## Minivídeos
- `quadros(tipo, x, v)` devolve `{titulo, l: [{c, h, cam, frente, fundo, txt}]}`. Tipos: `mar` (maravilha), `luxo` (recado de quem esbanja) e `feito` (montado por quem chama). Sem som, com pausar, voltar e fechar; com pouco movimento, só andam no toque. Botão que funciona depois do fim da partida precisa de `data-livre="1"`.
- Quem foge aparece de cartola, óculos e cachecol: o disfarce nunca mostra nada da ficha.

## Vaga-Lume e quem esbanja
- `esbanja` é uma fonte do plantão: uma verdade (`pd` ou `meio`) por caso.
- **Vaga-Lume** (`c.vaga`, temporada 3 em diante): infiltrada na quadrilha. Em `acende(c, T, destino)`, se a pessoa embarca para a cidade errada e ela pode falar ali, a viagem não acontece, nada se perde e o destino fica riscado. Uma vez por caso. O recado “hoje não posso falar” sai igual em cidade certa e errada: o silêncio não é pista. A temporada 12 conta quem ela é.

## Casos especiais
- **O dia que sumiu** (`lapso.js`): de quatro a seis coisas do bolso para pôr em ordem; a ordem é uma só (conferida por força bruta em `monta`). Depois, achar em que parada ficou a mala. Sem relógio.
- **De trás para a frente** (`inverso.js`): começa pela prisão; a cada passo, dois achados apontam a cidade anterior; três lembranças respondem como a peça viajou, quem ajudou e por quê. O nome da peça só aparece no fim, porque entregaria a primeira cidade.
- **Praça em dupla** (`dupla.js`): quem lê não recebe a praça, quem procura não recebe a charada; dá para mandar tudo por escrito. Trocam de papel depois da terceira. Com uma pessoa só na sala, vira um aparelho de mão em mão (`e.um`).
- **Miragem contra Avesso** (`modo: 'equipes'` em `rastro.js`): dois times em `e.times.miragem` e `e.times.avesso`. Um aparelho só (`e.um`): a vez muda a cada viagem, com a cortina, e `trocaTela` guarda filtros e notas de cada equipe. Duas peças por equipe, 2 horas cada. Fora rivais, Téo e sabotagem (`TIRA`). Não mexe na forma nem nas peças à solta.
- Entram pela abertura do jogo e cada um tem chave em Ajustes > Mundo e casos especiais. Terminar leva a peça para o museu.

## Museu das peças
- `carreira.museu` guarda o id da cidade (peça da cidade) ou `_id` do capítulo (peça com nome próprio). `entra(c, v)` põe a peça quando o caso acaba bem. `carreira.caixas` são as peças dos casos resolvidos antes de o museu existir: a pessoa abre uma a uma.
- Desenho por palavra do nome (`ARTE`). Peça à solta deixa o pedestal vazio, com um bilhete.

## Cadeia, última tentativa e mural (pedido de 01/01/2027)
- **Quem está preso não aparece na lista de suspeitos.** `carreira.cad = {l, f, s, n}`: presos, fugas de cada um, quem cumpriu a pena, portões já abertos. Ao resolver `oavesso` (fim da temporada 9), `abre(car)` solta todo mundo. Vale na história, nos pedidos, no intercâmbio, no resgate e nos casos sem fim. Escola, caso do dia, torneio e caso criado não prendem ninguém.
- A lista de um caso novo tem 14 nomes (`LISTA`), e pelo menos sete podem ser mesmo. Quem a história vai prender mais adiante (`guardados`) pode estar na lista, mas nunca é culpado antes da hora (`naoCulpa` em `caso.js`). Só se faltar gente, quem está preso há mais tempo cumpre a pena e sai: em ordem, pela porta da frente.
- **A fuga não é sorteio.** `T.fuga` abre um enigma de um lance (`ultima.js`), resposta única e na tela, `{lance: i}`. Acertou: filme da recaptura. Errou: a pessoa escapa, continua na lista, mas a peça está salva, e o caso vale o mesmo. Poucas fugas são da história (`foge: true`, hoje só `numeroquatro`, pelo mar). A escapada é sempre no meio da rua; **ninguém da Justiça falha**.
- Chaves: `cadeia` e `ultima` (nunca, às vezes, muito). Mexeu aqui? `node testes/cadeia.mjs`.

## Bandos juntos, separados ou em fila (pedido de 01/01/2027)
- `{bando: n, jeito}` no capítulo. Sem `jeito`: fila, como antes (`e.etapas`, um depois do outro; hoje só `quarteto`). `'junto'`: uma trilha só, `c.turma = [pessoas]`, cada pista traz um valor por pessoa (`n.vs`), e **um mandado por pessoa** (`{mand: i, de: p}`, `T.mands`). `'separa'`: uma trilha curta até o ponto de encontro e depois **uma trilha por pessoa ao mesmo tempo** (`T.rede`, `{trilha: k}`).
- Em `separa`, `rede.arma` marca a hora em que cada pessoa some do mapa. **Sempre existe uma ordem que pega todas, com folga**, e de preferência nem toda ordem serve: a graça é a conta. A tela mostra quanto resta e quanto leva. Trocar de trilha no meio guarda tudo o que se sabia.
- Uma pessoa leva a peça (`papel: 'peca'`). Se ela some, o caso conta, e a peça vai para as soltas com ela. Quem some volta para a lista (`cadeia.foge`). Ninguém fica sem destino.
- **Prendeu só uma parte**: o jornal diz quantos, a Íris usa a fala de `PARTE` (`abertos.js`) no lugar do fecho, e, se quem sumiu levava a peça (`soltas.comQuem`), ela não entra no museu. Capítulo novo em turma precisa de uma linha em `PARTE`.
- Os nomes não aparecem antes da hora: a pessoa é “quem leva o guarda-chuva” (`ROT`). `visao()` só manda rótulos.
- Temporadas 2 e 3 e intercâmbio: juntos. Da 4 em diante: também se separam. Chave `separa`; no modo sem relógio, vira `junto`.
- **Alianças**: três na cadeia e o bando mais encolhido se junta a outro; de vez em quando alguém troca de lado. No máximo uma a cada quatro casos, sempre com notícia e filme. `alianca.aplica(mapa)` muda `GANGUE[i].bando`; use `alianca.base(i)` para o bando de origem. Cada caso leva o mapa em `e.bd`. Tudo zera na grande fuga. Chave `aliancas`.

## Patentes (`patentes.js`)
- Uma família por temporada (Pegada, Lanterna, Bússola, Lupa, Farol, Astrolábio, Sextante, Luneta, Cometa, Constelação, Aurora, Horizonte), antes delas Aprendiz e depois Estrela Polar. Três graus: **Andante, Intermezzo, Avanti**, a zero, um e dois terços dos casos da temporada. Pedidos de amigos contam para o grau.
- Formatura: ver “Ganhou, ok”. Os três objetivos são: todos os capítulos resolvidos, base da quadrilha e um próprio de cada temporada. Sem data, e a história nunca para por isso. Tudo é conta feita da carreira; `carreira.dipl` só guarda os diplomas entregues. Três diplomas dão uma ajuda a mais da equipe por caso; oito, outra.

## Grandes trilhas da humanidade
- `TRILHAS` tem quinze assuntos. Ao fim de cada caso chegam até duas cartas das cidades por onde a pessoa já passou: **não é preciso ir a lugar nenhum de propósito**. `carreira.temas` guarda `trilha.número`. Carta nova: só no fim da trilha, e mude `TAM_T` em `memoria.js`.
- Tudo é verdade; fé é contada como fé, com respeito, e acidente ou guerra, sem nada que assuste.

## Marcas de quem foge
- Fonte `marca` do plantão: conta da paixão ou do gosto da pessoa (o violão no palco, o tabuleiro montado, a salada de frutas paga), com filme em `MARCA`. No máximo uma por caso, e sempre sobram pelo menos duas pessoas com aquilo. No filme, o disfarce (`DISFARCE`, capuz roxo) esconde o resto.

## Estúdio e Cinemateca
- Um filme é um bilhete pequeno guardado na carreira (`cine`, os últimos 40): `{g, k, e, q, cid, t, s, h, todos}`. `roteiro(b)` monta os quadros na hora. Prateleiras: `PEGO`, `FOGE`, `RESGATE`, `VOLTA`, `BANDO`, `MARCO`, `FECHO`, e ainda `ABRE` (temporadas) e `INTER` (intercâmbio).
- `sorteia` foge dos últimos roteiros e dos últimos estilos: o mesmo tombo nunca passa duas vezes igual. O que é raro é raro de propósito: resgate só em capítulo marcado (`DO_CAPITULO`) ou de vez em quando, depois da temporada 2.
- Todo mundo cai em coisa macia. Tudo tem legenda, pausa e volta; com pouco movimento, só anda no toque. Chave `cineM`: sempre, só os especiais, no toque ou nunca.
- Roteiro novo: uma linha na prateleira, `(z) => [[desenho, legenda] × 3]`. `testes/cadeia.mjs` desenha todos.

## Lendas
- Cada lugar tem em `LENDAS`: `mito` (quem), `f` (três frases), `simbolo`, `figura` (pessoa de verdade) e o desenho. O `mito` não pode citar a cidade nem o país, porque também é pista. O que é lenda é contado como lenda; símbolo e figura são de verdade.
- O encontro aparece na paisagem enquanto a pessoa não conhece aquela lenda; tocar é de graça e não dá pista. `carreira.lendas` guarda, e o álbum fica no Caderno do mundo. Respeito com fé viva: a graça é com a situação, nunca com a crença. Chave `lendas`. Teste: `node testes/lendas.mjs`.

## Testemunhas de todo tipo (`gentes.js`, `trajes.js`)
- `veste(c, k)`: sempre a mesma pessoa no mesmo lugar da mesma cidade, e cada cidade distribui os visuais antes de repetir algum (`sorte`). Ordem: nome neutro, tribo da cidade grande (`GRANDE`), traje da cidade (`CIDADE`) ou do país (`T`), cabelo do dia a dia. **Nunca é pista**, e ninguém vira piada pela roupa, pela fé ou pelo jeito de ser.
- Nas cidades grandes, uma em cada seis tem nome que serve para todo mundo (`NEUTRO`) e é apresentada pelo lugar: “Robin, da livraria”. Nada de “ele” nem “ela”.
- País novo precisa entrar em `POVO`; se tiver traje de uso real, em `T`. Cidade grande discreta (`DISCRETO`) não recebe tribo de fora. Chave `gentes`.

## Costumes e jeito do lugar (`costumes.js`)
- 73 cidades fazem uma pergunta de boas maneiras, com três respostas. `{jeito: i}`: acertou, a primeira conversa ali sai 1 hora mais curta (`gentil`) e o costume fica em `carreira.modos`; da próxima vez o bônus vem sozinho. Errar não custa nada. `v.etiq` é o que a tela recebe (**não use `modo`**, que já é o transporte).
- `jeitoDe(cidade, hora, jl)` muda a conversa em no máximo 1 hora: frio no inverno de lá, sol do meio-dia e noite no deserto. Pyongyang só tem dois lugares, sem foto e com o guia falando antes; Kiev conversa no metrô; Saná, Meroé, Porto Príncipe e Cabul, por vídeo. `jl` é o mês e o dia em que o caso começou; escola, torneio, caso do dia e caso criado não têm.
- `custo(c, cidade, hora)` já conta isso, e o prazo também. Chave `modos`. Teste: `node testes/costumes.mjs`.
- Lugar em disputa: o jogo conta o que existe lá e não escolhe lado. Jerusalém, Antártida e Afeganistão não têm pista de bandeira; `todas()` e a escolha dos fatos já aceitam cidade sem bandeira, moeda ou língua.
- Tom: costume de verdade, com respeito. A graça é com quem chega sem saber. Guerra sem nada que assuste.

## Contra a repetição
- `carreira.rec` lembra o que já passou: `cena` (últimas 14), `cul` (últimos 9 culpados), `lug` (últimos 11 lugares), `giro` (em que jeito parou cada tipo de pista) e `gente` (quem já conversou com a pessoa, `cidade.lugar`). Não vai no link de levar o perfil.
- `gerar` usa `cfg.rec` para fugir dos culpados e lugares recentes. `vez(e, tipo, n, s)` gira os jeitos de dizer uma pista; `n.z` (número geral da conversa) gira tudo o que é enfeite: saudação, pergunta, palpite, `VI`.
- `cfg.rec` só vale em casos livres; quem cuida do resto é o relojoeiro.
- Moradores: `nome(cidade, k)` é sempre o mesmo, para dar gosto de reencontrar. Cada lista tem 14 homens e 17 mulheres, para não repetir nome na mesma cidade. País novo precisa de uma lista (ou de uma linha em `USA`).
- `agora` aparece numa visita em cada três, fora da escola, e não cita nenhum destino do mapa.
- Medida em 60 capítulos seguidos: 52% de frases já vistas antes, 32% depois.

## Dificuldade que acompanha
- Ritmo “Acompanha você” é o padrão. `carreira.forma` vai de −3 a 3: perder tira 1, caso folgado soma meio ponto. Muda o prazo e a chance de mentira em `comeca`, e o briefing avisa.
- Tudo continua resolvível: `FORMA=3 node testes/regras.mjs 150` e `FORMA=-3`. Errando 1 em 4, a média vai de 98% (−3) a 93% (3).

## Suspeitos
- São 151 em `GANGUE`: 52 em `caso.js`, 52 em `bandos.js` e 47 em `bandos2.js`, em dez grupos: Miragem, Avesso, Trupe do Picadeiro, Piratas da Maré Mansa, Clube do Crochê, Olimpo de Araque, Nuvem Pirata, Confraria da Meia-Noite, autônomos e lobos solitários (que nunca entram em dupla). A ficha é um número por assunto, na ordem de `TRACOS` (vinte e um; rosto, olhos, nariz, boca e cabeça, quando faltam, saem do nome); opção e pessoa nova, só no fim. Pessoa nova precisa de uma linha em `DESCULPA` e em `VIDA`, e de entrar no `elenco` de alguma temporada. Cada caso sorteia de quatro a oito assuntos (`TAMANHO`, cresce com a temporada): a cor do cabelo e os outros; paixão ou gosto aparecem mais, porque rendem marca e filme. Da quinta temporada em diante, cada característica traz um **detalhe** que muda a cada três temporadas (`c.det`). `bando` (para quem a pessoa trabalha) só da quarta temporada em diante. A escola usa sempre os quatro primeiros.
- Frases de `ditos.js`: com humor, sem dizer se é homem ou mulher, sem zombar de corpo ou sotaque, e todas as de uma opção querem dizer a mesma coisa. O retrato mostra o cabelo e a marca do rosto que estão na ficha.
- Aba Suspeitos: um botão por assunto, que abre as opções; quem combina primeiro, com o que bateu em verde; quem não combina vira uma fila de rostos.
- **Mandado emitido aparece em quatro lugares**: botão verde, faixa no alto da aba, selo na aba e na paisagem da cidade.

## Nuvem
- Ideia: Realtime Database do Firebase, plano grátis, sem conta para quem joga. O código do perfil (26 letras) é a chave; as regras (`testes/nuvem-regras.json`) não deixam listar.
- Para ligar: o dono cria o banco e manda o endereço. Pôr em `ENDERECO` (`endereco.js`) **e** em `connect-src` (`index.html`), publicar e testar em dois aparelhos.
- Cada perfil escolhe em “Quem vai jogar?”. “Levar” passa a dar um link `#nuvem=`. Antes de mandar, `sincroniza` junta o melhor dos dois lados; caso pela metade, vale o mais novo. Ajustes não sobem: são de cada aparelho.

## Mundo e viagens
- Cada temporada tem `regiao`, `aperto` (quanto o prazo encolhe) e `elenco` (quem pode ter sido, 14 ou mais): 1 América do Sul, 2 América do Norte e Central, 3 Brasil, 4 Europa, 5 África, 6 mares e países imaginários, 7 Ásia e Oceania, 8 Brasil de novo, 9 Rota da Seda, 10 mundo todo, 11 só países com escola (“Em bando”), 12 maravilhas do mundo. A escola é no Brasil e em mais doze países. Casos sem fim e caso do dia usam o mundo todo.
- `brio` em `cultura.js` tem duas frases: a que todo morador diz e a barbaridade que entrega quem mente (argentino elogiando Pelé). Pode ter graça, nunca ofender.
- “no Rio de Janeiro”, “da Cidade do Panamá”: use `noLugar.em`, `.de`, `.para` e `.o` (`imaginario.js`), nunca `em ${nome}`.
- Pista só vale se separar todos os destinos do mapa (`tresLugares` filtra os tipos). Dentro do Brasil valem `bandEst`, `apelido`, `festa`, `comida`, `marco` e `geo`.
- Errou a cidade: `destinos()` oferece as outras opções da última cidade boa. Só em `DIFICIL` é preciso voltar.
- **A viagem na tela** (`jeitoVoo`): de cinema nos quatro primeiros casos; depois, o avião atravessa o próprio mapa em 0,6 segundo e a cidade abre (`voa`, `L.indo`). O dono pediu: "clicou e seguiu". Quem quiser muda em Ajustes.
- `transporte(a, b)` escolhe avião, trem, ônibus, carro ou barco e as horas. Só rotas que façam sentido na vida real.
- `estilo` (jeito de fugir; não confundir com o traço `mania`) aparece na chegada à segunda cidade certa e filtra suspeitos. São quatro estilos divididos entre os treze, para não entregar o nome.
- Cacau, a recruta, entra com 4 casos resolvidos (`RECRUTA_EM`): separa suspeitos e oferece o mandado quando sobra um. Ela só usa o que está nas pistas.
- País novo na escola: seis cidades em `novas.js`, `ESTADO` e `ESTANDARTE` em `paises.js`, a turma em `TURMA` e `PAISES` (`escola.js`) e a lista de países em `mundo.js`.

## Conversas e textos que mudam
- São 31 lugares em `LUGARES` (`caso.js`), de dois a quatro sorteados por cidade. Lugar novo também precisa de uma linha em `OLHO` (`tracos.js`). **Lugar novo só no fim da lista** (há casos guardados com o número). Cada um precisa de: desenho em `CASAS` e, se for homem, `HOMEM` (`arte.js`); tipo de pista dentro do Brasil em `TIPO_BR`; paisagem em `SO_EM`, se só existir em algumas; seis gestos em `FAZ` (`falas.js`), falas em `OFICIO` e, se for homem, `HOMEM` também em `moradores.js`; formatos em `PODE` e cenário em `TIPO` ou `PAISAGEM` (`conversa.js`).
- `FRASE`, `ONDE` e `FATO` são funções `(cidade, qual)` com `.n` jeitos. O jeito 0 é o texto original. Para reconhecer uma pista, compare com `todas(f, cidade)`, nunca com um texto só. Cada jeito tem de dizer o mesmo que os outros.
- Formatos: cara a cara, mensagem, câmera, papel, painel, tirinha, roda e cochicho. Saem do lugar e do número do caso, nunca do que a pessoa disse: **o formato e o temperamento não podem servir de pista**. `formatoDe` não repete o anterior. Nas duas primeiras missões da escola é sempre cara a cara. Téo e Cacau mandam mensagem.
- Cartão da cidade (`cartao`): a primeira visita mostra o fato; as seguintes, um rodízio (gente famosa, hora, marco, tempo, esporte, vitrine do museu, o fato com outras palavras). `carreira.visitas` conta as idas e não vai no link de levar o perfil. Moeda, língua, comida e bandeira ficam de fora, porque servem para pegar mentiroso.
- Lugar já ouvido pode ser tocado de novo (`reve`): só mostra outra vez, sem gastar horas.

## Personagens e história
- Números do crime: 4 Bóris Blefe (temporada 2), 3 Florindo Falsário (4), 2 Dona Ninguém (5), 1 Madame Miragem (6). Silvano Avesso é o inimigo dela: ajuda você por bilhetes nas temporadas 3 a 6, é o alvo na 9 e solta todo mundo na 10. Quem tem `num` em `GANGUE` só é culpado quando a história manda.
- Disputam o caso: Hugo, Ingrid e Ramón (outras agências, `rival: 'ingrid'`), Jane Laço (caçadora de recompensas) e Valdo Vantagem (colega sabotador). O impostor da temporada 7 é gente da quadrilha com o rosto de um colega: a pessoa de verdade estava longe, de folga.
- Equipe: Cacau (4 casos), Tainá (temporada 3), Bento (4), Amara (5), Kenji (7), Zofia (9). Zeca, informante (9), e Vitinho, estagiário que sempre erra (10). Uma ajuda por caso; duas quando alguém chega a Detetive. Fora da escola e do caso do dia.
- `segue: true` faz o capítulo começar na cidade em que o anterior acabou. `preso` começa com o mandado contra um inocente. `voz: 'miragem'` troca quem telefona.

## Escola de Agentes (pré-temporada)
- Cada missão ensina **uma** coisa e só mostra as abas já ensinadas. `pronto`: o mandado já vem assinado; `semPrazo`: sem relógio; `facil`: só pistas de bandeira; `calada`: ajuda só quando a pessoa pede.
- É opcional: a história nunca fica trancada por causa dela, e ela não conta para a patente.
- `conselho(v, L, aba)` só usa o que está na tela e nunca diz o destino. O teste joga a escola seguindo só os conselhos: se eles entrarem em círculo, o teste acusa.
- Se mudar a estrutura do caso (`gerar`), lembre que há casos guardados no aparelho das pessoas.

## Código que todo aparelho entende
- Nada de `(?<!` nem `(?<=` em expressões: o Safari de antes do iOS 16.4 recusa, e o jogo inteiro não abre (corrigido em 02/01/2027; `testes/maratona.mjs` cobra).
- Fato, costume ou título que pode terminar em `?` ou `!` fecha com `fechaF` (`util.js`), e não com um ponto a mais.
- O aviso do rodapé (`avisar`) cobre botões por alguns segundos: o toque dado assim que ele aparece vale para o botão de trás.

## Classes do CSS
- O CSS é um arquivo só, sem escopo. **Antes de criar uma classe, procure o nome** (`grep -n "\.nome\b" css/estilo.css`): em 01/01/2027, `fotoV`, `okV` e `opsV`, criadas para a virada, já existiam, e quebraram as miniaturas dos lugares e dois minijogos; e `fundoM`, da cena da multidão, escondeu a cidade da tela de abertura por dias. Nenhum teste acusa: só a foto da tela mostra.

## Cenas iluminadas
- `cena(cidade, hora, {tempo, parada})` devolve um `.cenaV` com `data-vivo`: o `monta()` só atualiza os `data-*`, e `cena.js` cuida do resto. Sem WebGL 2, ou com Ajustes > Cenários > Leves, `cena()` devolve o SVG de `cidade()`. Aparelho que não acompanha cai sozinho para as leves.
- `partes()` separa cada cidade em fundo, monumento, primeiro plano e janelas (viram texturas) e no que se mexe (fica em SVG por cima). `#fe01fe` marca o que acende à noite.
- `clima(cidade, dia)` decide o tempo; vale para a imagem e para o som. As cores de cada hora ficam em `HORAS`.
- A cena para de se mexer depois de 45 segundos sem toque e volta no primeiro gesto: poupa bateria.
- Festas e estações são enfeite e usam a data do aparelho: nunca dão pista.
- Cidade nova: monumento em `M`, sorte do tempo em `SORTE` ou `SEMPRE`, música em `ESTILOS`.

## Trilha
- Estilo = escala, tônica, segundos por passo, passos por compasso, acordes, quem canta, acompanhamento, baixo e percussão. Os padrões têm exatamente o tamanho do compasso.
- `TEMA` é o tema da Miragem e aparece em todas as músicas. `GANHO` iguala os volumes (medido): estilo novo precisa de um valor.
- `musica(v, local)`, em `rastro.js`, escolhe o que toca. A tensão cresce quando faltam menos de 22 horas ou a pessoa está perto.

## Telas
- A página do caso nunca rola: cena em cima, painel no meio com rolagem própria, abas embaixo. Cidade e Viajar devem caber inteiras num celular de 390x740. Cena vira faixa fina fora da aba Cidade.
- Altura da tela: use sempre `var(--alt)`, nunca `100dvh`. Em tela cheia o celular reserva uma faixa para a câmera, e `--alt` já desconta. Para testar, `Emulation.setSafeAreaInsetsOverride` com 35 no alto, em 384x853.
- Na aba Cidade os lugares crescem até ocupar o painel (`.l2`, `.l3`, `.l4`); com menos de 500 px de altura num celular, ficam lado a lado, e quatro viram dois por dois (`@container corpo`).
- Na conversa, **os assuntos nunca saem da tela** no celular: quem cede é a conversa (rola por dentro) e a paisagem, que encolhe. Confira em 384x712, que é o celular do dono dentro do aplicativo do Google, e em 384x853 em tela cheia.
- Celular e tablet em pé: uma coluna. Tablet deitado e computador (900 px ou mais, mais largo que alto): cena em `.ladoA`, abas e página em `.ladoB`, cada uma com sua rolagem.

## Movimento
- Partes animadas levam a classe `mv` no SVG (função `mv()` em `cenario.js`); os movimentos ficam no fim de `css/estilo.css`, em "movimento e luz". Tudo para com `prefers-reduced-motion`.
- A cena da cidade mantém a mesma estrutura em qualquer hora, para o céu mudar aos poucos. Se incluir algo que só aparece de noite no céu, use opacidade em vez de tirar da cena.
- Lugares, ícones das abas e rosto das testemunhas ficam em `js/miragem/arte.js`.

## Testar e publicar
1. `node testes/regras.mjs 150`: joga todos os capítulos usando só a tela. Tem que dar 100% `ok`, inclusive na escola dos treze países (com rival, um ou outro caso em 1.000 pode falhar: o caminho vencedor existe, mas o jogador simulado escolhe mal); a coluna "errando 1 em 4" mostra a dificuldade (hoje entre 71% e 100%). A `folga` do capítulo ajusta o prazo.
2. `node testes/telas.mjs`: desenha todas as telas de todos os casos, jogada a jogada, e acusa texto quebrado.
3. `python3 testes/tela.py [caminho do peerjs]`: três navegadores jogando juntos. Numa máquina que pausa entre comandos, os prazos de 9 segundos estouram à toa: troque por prazos maiores numa cópia antes de suspeitar do jogo. Leva de 10 a 25 minutos: deixe em segundo plano e espere o "tudo certo".
4. `python3 testes/escola.py`: escola, perfis, sair e continuar, levar o perfil para outro aparelho.
5. `node testes/trilha.mjs`: padrões, variedade e afinação dos instrumentos.
6. `node testes/falas.mjs`: todas as variações de texto e a troca de formatos.
7. `node testes/perguntas.mjs`: pergunta, foto, frente a frente e casos antigos.
8. `node testes/plantao.mjs`: verdade e medida de cada recado, vestígios, custos e número de testemunhas.
9. `node testes/cenas.mjs`: resolve as dez cenas só com a tela, custos e vazamentos. `node testes/ajustes.mjs`: combinações de ajustes ao acaso, garagem, imprevistos, desafios e códigos.
10. `node testes/novidades.mjs`: conversa depois da prisão, conte de novo, história, gírias, roubos, peças à solta e o perfil que leva tudo. `node testes/medida.mjs`: toques por caso e frases repetidas, para comparar antes e depois.
11. `node testes/charadas.mjs 40`: sorteia e resolve as treze charadas nos três níveis. `node testes/escolas.mjs 12`: joga intercâmbio, parceria, Faísca, bando e operações só com a tela (uns três minutos).
12. `node testes/especiais.mjs`: joga os quatro casos especiais só com a tela, confere que a resposta é uma só e que nada vaza; passa por filmes, museu e bandeiras. `python3 testes/especiais.py [peerjs]`: os mesmos no navegador, com dois aparelhos.
13. `python3 testes/casa.py`, `node testes/criados.mjs` e `node testes/ladrao.mjs`: casos criados, links, torneio, passa e joga e o ladrão.
14. `node testes/virada.mjs 3000`: gera caçadas pelo celular e resolve cada etapa só com a tela, desenha os filmes novos e confere o replay de todos os capítulos. Os testes que medem o caso em si importam `testes/larga.mjs`, que larga o celular na hora em que a pessoa perde. `node testes/cadeia.mjs 9`: joga a história errando o último lance, confere cadeia, fugas, migração e desenha todos os filmes. `node testes/lendas.mjs 6`: as 325 lendas, o álbum e a pista. `node testes/costumes.mjs`: boas maneiras, jeito do lugar e testemunhas. `node testes/sorteio.mjs 60`: quão diferente é o mesmo capítulo para duas pessoas.
15. `node testes/suico.mjs 6`: joga tudo várias vezes e acusa qualquer missão igual. `node testes/complica.mjs 60`: as complicações pequenas, sozinhas e juntas. `node testes/vistas.mjs`: todas as paisagens e o filme de um dia. `node testes/temas.mjs`: trilhas, patentes, alianças, bandeiras, nomes, contos e cidades da terceira leva. `CAPS=pirataseco,nuvem node testes/regras.mjs 30` joga só alguns capítulos; `2/3` quer dizer que pegou duas de três pessoas.
16. **A maratona**: `node testes/maratona.mjs 2 0.2 1` joga uma carreira inteira do zero (escola, 83 capítulos, pedidos, intercâmbio, resgates, casos do dia), com tudo guardado entre um caso e outro; desenha as telas a cada jogada, confere as salas, o jornal, o tamanho do que fica guardado e a demora do motor. O terceiro número em 1 guarda e retoma cada caso no meio. `python3 testes/maratona.py 20 0` faz o mesmo no navegador, com toques de verdade; `python3 testes/macaco.py 4 cheio 384x712` toca em tudo ao acaso (`novo`, `meio` ou `cheio`). `testes/etiquetas.mjs` confere o código de cada tela em todos os testes: botão sem ação, etiqueta que não fecha, aspa de texto dentro do código.
17. `node testes/tamanho.mjs`: peso da primeira visita, só para saber. Modo que só alguns usam entra com `import()`.
18. `python3 testes/semrede.py`: abre, joga e cria um caso com o servidor desligado.
19. `python3 testes/nuvem.py`: dois aparelhos e um banco de mentira que segue as regras.
20. `bash testes/publicar.sh "o que mudou"`: carimba `?v=` nos arquivos, faz commit e envia. O GitHub Pages leva um ou dois minutos.

## Lançamento
- Versão 1.0, 01/01/2027. A entrada de quem nunca jogou mostra só o essencial; o resto fica em “Mais jeitos de jogar”. “Instalar neste aparelho” aparece quando o navegador deixa; no iPhone, a instrução fica escrita.
- `img/capa.jpg` (1200 por 630) é a imagem que aparece quando alguém manda o link. Fica fora de `LISTA` do `sw.js`.

## Conferência dos fatos
- São 325 lugares: 319 de verdade e 6 inventados.
- Em 01/01/2027, à noite, todas as frases de cidades, histórias, cartas, lendas e contos foram relidas uma a uma, e as que soaram duvidosas foram abertas em fonte. Mudaram nove: Assuã (não foi a primeira represa do Nilo), Nara (Fujiwara veio antes), Éfeso (biblioteca por volta de 125), lago Ness, Mindelo, ovos de dinossauro, Uppsala, Darwin (ele não reparou nos bicos; foi John Gould, em Londres) e Estônia (o último serviço a ir para a internet foi o divórcio).
- Fonte usada: Wikipédia em inglês e, para lendas e costumes, páginas de turismo e universidades. Em 01/01/2027 foram abertas as páginas das cidades mais arriscadas da quarta leva; três textos mudaram (o restaurante de 1725 em Madri é lenda da própria casa; a escola de Oimiakon fecha a −55 °C; a medida de −71,2 °C nunca foi oficial). O resto foi relido, mas não aberto página a página.
- Segundos cartões-postais (`segundos.js`): em 02/01/2027 foram conferidos em fonte os onze mais arriscados (Forte Coimbra, São Francisco de João Pessoa, Ponta Grossa, Teatro Juárez, Mamelles, moinhos de Bodrum, São Francisco de La Paz, Katembe, Masmak, Istiqlal e Panteão dos Heróis). Todos existem e ficam onde o jogo diz (a forma do Panteão dos Heróis as fontes abertas não descrevem); só a Ponte dos 33 Arcos mudou: agora são 33 mesmo. Os outros são muito conhecidos e não foram abertos um a um.
- Cidade nova: abra a fonte **antes** de escrever, e confira principalmente “o mais antigo”, “o primeiro” e “o maior”.

## Pedidos do dono, por fazer (atualizado em 01/01/2027)
1. **Ouvir quem jogar a versão 1.0**: o que cansou, o que ficou fácil ou difícil demais. Ajuste fino antes de novidade.
2. **Do plano de 114 melhorias, na reserva**: 53, 59, 61 e 71. Pela metade: 39 e 108. Dependem dele: 60 (cidades que a família pedir) e 76 (dois aparelhos em redes diferentes).

## Outras ideias
- Vozes.
- Ainda não confirmado: conexão entre dois aparelhos reais em redes diferentes (Wi-Fi e dados móveis).
