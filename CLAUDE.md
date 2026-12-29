# Guia do projeto (para quem continuar daqui, inclusive o Claude)

Nasceu dentro do site de jogos Quintal (`tiagomiranda83/quintal`) e virou projeto próprio em dezembro de 2026. Converse e escreva em português do Brasil.

## O que o dono quer
- Um jogo para uso próprio, com família e amigos: envolvente, que não se repete, cada vez mais complexo a cada temporada.
- Temporadas com objetivos diferentes, não só prender a Madame Miragem. Profundo, mas sem ir além do necessário.
- Novidades entrando em níveis irregulares: rivais, parceiros em lados opostos, pistas conflitantes, mentora, informação plantada, sistema fora do ar.
- Leis e juízes problemáticos só em países **imaginários**, para não ofender ninguém. O jogador precisa lembrar delas depois.
- Visual bonito e atual, sem exagero. Botão "limpar tudo" onde fizer sentido.
- Publicar direto (commit e push) quando ele pedir mudanças.

## Princípios
- **Todo caso se resolve pensando, só com o que está na tela.** Nenhuma complicação pode depender de sorte. Cada uma tem um jeito de ser desmascarada: quem mente erra um fato sobre a própria cidade; a ligação verdadeira traz como senha o número de letras da cidade; o sósia se revela mandando o parceiro.
- Destinos no mesmo mapa nunca têm a mesma moeda, língua ou país.
- `visao()` não pode vazar quem mente, o culpado nem a rota.
- Sem truques de vício: nada de punir quem falta, nem sorteio pago.
- História, personagens e desenhos originais. Nada de nomes ou imagens do Carmen Sandiego.

## Arquivos
| Onde | O quê |
| --- | --- |
| `js/miragem/campanha.js` | temporadas, capítulos (`k(temporada, título, objetivo, tamanho, complicações, folga, abertura, fecho, extra)`), textos das regras, casos avulsos |
| `js/miragem/caso.js` | sorteia e julga os casos: caminho, testemunhas, mentiras, cifras, sósia, rival, parceiro, pane, ligações, prazo |
| `js/miragem/mundo.js` | regiões de cada temporada, transporte entre cidades, lugares de difícil acesso |
| `js/miragem/imaginario.js` | os seis países inventados e suas leis |
| `js/miragem/arte.js` | peças do leilão, elenco, ilhas |
| `js/miragem/escola.js` | pré-temporada: as oito missões da Escola de Agentes e os conselhos da Íris (`conselho`) |
| `js/perfis.js` | perfis deste aparelho, onde cada um guarda o progresso, link de levar para outro aparelho |
| `js/jogos/rastro.js` | jogadas (`jogar`), o que cada um vê (`visao`), robô, todas as telas |
| `js/cenario.js` | cenas das 53 cidades, retratos, fugas e chegadas, viagens por terra e mar, em SVG |
| `js/cena.js` | motor das cenas em WebGL 2: céu, nuvens, luz, água, chuva, neve e o globo dos voos |
| `js/trilha.js`, `js/oficina.js` | trilha composta na hora (62 estilos), sons do lugar e efeitos; a oficina sintetiza os instrumentos num Worker |
| `js/dados/` | cidades (fatos reais) e mapa |
| `js/app.js`, `js/sala.js` | entrada, sala, rede; quem cria a sala manda na partida |
| `js/aparencia.js`, `css/estilo.css` | paletas e estilos (o CSS ainda traz regras de outros jogos do Quintal que podem ser limpas) |

Sem compilação: módulos ES puros. Dados do jogador ficam em `localStorage` com prefixo `miragem-`. `miragem-carreira`, `miragem-anotacoes` e `miragem-salvo` são de cada perfil (a chave termina em `@id`): use sempre `guarda` de `perfis.js`, nunca `localStorage` direto. `miragem-carreira` guarda `{casos, selos, presos, est: {capítulo: estrelas}, leis, escola: {missão: estrelas}}`. `miragem-salvo` guarda um caso pela metade de cada tipo (`campanha`, `escola`, `dia`, `livre`, `equipe`): Sair guarda, Desistir apaga. **Não renumere capítulos** sem converter `est`.

## Objetivos e complicações
Objetivos: `prender`, `autenticar`, `reunir`, `traidor`. Complicações (`reg`): `mentira`, `cifra`, `peruca`, `rival`, `parceiro`, `conflito`, `pane`, `fora`, `mentora`. `prender` com `fora` liga os tribunais. `conflito` precisa de `parceiro`; `peruca` precisa de 5 cidades ou mais.

Para criar uma complicação: sorteio em `caso.js`, efeito em `rastro.js` (`jogar`, `visao`, tela), explicação em `REGRAS`, e ensinar o jogador simulado em `testes/regras.mjs` a lidar com ela.

## Mundo e viagens
- Cada temporada tem `regiao` e `aperto` (quanto o prazo encolhe): 1 América do Sul, 2 As Américas, 3 Europa, 4 África com os países imaginários, 5 Ásia e Oceania. A escola é no Brasil. Casos sem fim e caso do dia usam o mundo todo.
- Pista só vale se separar todos os destinos do mapa (`tresLugares` filtra os tipos). Dentro do Brasil valem `bandEst`, `apelido`, `festa`, `comida`, `marco` e `geo`.
- Errou a cidade: `destinos()` oferece as outras opções da última cidade boa. Só em `DIFICIL` é preciso voltar.
- `transporte(a, b)` escolhe avião, trem, ônibus, carro ou barco e as horas. Só rotas que façam sentido na vida real.
- `mania` (estilo de fuga) aparece na chegada à segunda cidade certa e filtra suspeitos. São quatro estilos divididos entre os treze, para não entregar o nome.
- Cacau, a recruta, entra com 4 casos resolvidos (`RECRUTA_EM`): separa suspeitos e oferece o mandado quando sobra um. Ela só usa o que está nas pistas.
- País novo na escola: dados em `cidades.js`, região `dentro: true` em `mundo.js`, bandeiras, monumentos em `M`, músicas em `ESTILOS`, e liberar em `PAISES`.

## Escola de Agentes (pré-temporada)
- Cada missão ensina **uma** coisa e só mostra as abas já ensinadas. `pronto`: o mandado já vem assinado; `semPrazo`: sem relógio; `facil`: só pistas de bandeira; `calada`: ajuda só quando a pessoa pede.
- É opcional: a história nunca fica trancada por causa dela. As estrelas da escola não contam para a patente nem para a história.
- `conselho(v, L, aba)` só usa o que está na tela e nunca diz o destino. O teste joga a escola seguindo só os conselhos: se eles entrarem em círculo, o teste acusa.
- Se mudar a estrutura do caso (`gerar`), lembre que há casos guardados no aparelho das pessoas.

## Cenas iluminadas
- `cena(cidade, hora, {tempo, parada})` devolve um `.cenaV` com `data-vivo`: o `monta()` só atualiza os `data-*`, e `cena.js` cuida do resto. Sem WebGL 2, ou com Ajustes > Cenários > Leves, `cena()` devolve o SVG de `cidade()`. Aparelho que não acompanha cai sozinho para as leves.
- `partes()` separa cada cidade em fundo, monumento, primeiro plano e janelas (viram texturas) e no que se mexe (fica em SVG por cima). `#fe01fe` marca o que acende à noite.
- `clima(cidade, dia)` decide o tempo; vale para a imagem e para o som. As cores de cada hora ficam em `HORAS`.
- Cidade nova: monumento em `M`, sorte do tempo em `SORTE` ou `SEMPRE`, música em `ESTILOS`.

## Trilha
- Estilo = escala, tônica, segundos por passo, passos por compasso, acordes, quem canta, acompanhamento, baixo e percussão. Os padrões têm exatamente o tamanho do compasso.
- `TEMA` é o tema da Miragem e aparece em todas as músicas. `GANHO` iguala os volumes (medido): estilo novo precisa de um valor.
- `musica(v, local)`, em `rastro.js`, escolhe o que toca. A tensão cresce quando faltam menos de 22 horas ou a pessoa está perto.

## Telas
- A página do caso nunca rola: cena em cima, painel no meio com rolagem própria, abas embaixo. Cidade e Viajar devem caber inteiras num celular de 390x740. Cena vira faixa fina fora da aba Cidade.
- Celular e tablet em pé: uma coluna. Tablet deitado e computador (900 px ou mais, mais largo que alto): cena em `.ladoA`, abas e página em `.ladoB`, cada uma com sua rolagem.

## Movimento
- Partes animadas levam a classe `mv` no SVG (função `mv()` em `cenario.js`); os movimentos ficam no fim de `css/estilo.css`, em "movimento e luz". Tudo para com `prefers-reduced-motion`.
- A cena da cidade mantém a mesma estrutura em qualquer hora, para o céu mudar aos poucos. Se incluir algo que só aparece de noite no céu, use opacidade em vez de tirar da cena.
- Lugares, ícones das abas e rosto das testemunhas ficam em `js/miragem/arte.js`.

## Testar e publicar
1. `node testes/regras.mjs 150`: joga todos os capítulos usando só a tela. Tem que dar 100% `ok`, inclusive na escola (nos casos sem fim, umas 4 em 9.000 falham em `reunir` com rival: a ordem vencedora existe, mas o jogador simulado escolhe mal); a coluna "errando 1 em 4" mostra a dificuldade (hoje entre 62% e 97%). A `folga` do capítulo ajusta o prazo.
2. `python3 testes/tela.py [caminho do peerjs]`: três navegadores jogando juntos.
3. `python3 testes/escola.py`: escola, perfis, sair e continuar, levar o perfil para outro aparelho.
4. `node testes/trilha.mjs`: padrões, variedade e afinação dos instrumentos.
5. `bash testes/publicar.sh "o que mudou"`: carimba `?v=` nos arquivos, faz commit e envia. O GitHub Pages leva um ou dois minutos.

## Pedidos do dono, por fazer (dez/2026)
Sem complicar, aos poucos, e sem repetir a mesma novidade toda hora.
1. **Olhar a cena** (a partir da temporada 3): achar algo fora do lugar no cenário, como um objeto moderno onde não devia haver.
2. **Temporada 4, consequências**: perucas e pistas plantadas para você errar; um inocente é preso e a missão seguinte é consertar o erro.
3. **Casos conectados**: uma coisa puxa a outra, só de vez em quando, para continuar sendo novidade.
4. **Temporada 6, A grande fuga** (mundo todo): uma ação geral abre a prisão de segurança máxima e todos voltam ao tabuleiro querendo vingança.
5. **Papéis que mudam**: o ajudante assume pistas, suspeitos e mandado em certos momentos, e o jogador faz outra coisa.
6. **Você é o ladrão**: alguém da sala foge e planta pistas; robôs completam grupos pequenos.
7. **Criar o próprio caso** e mandar por link, na mesma linha do jogo em grupo.
8. **Monumentos**: redesenhar os 38 primeiros no nível dos 15 novos; mais locais por cidade.
9. **Mais mundo**: cinco países na escola (México, Portugal, Egito, Índia, Japão), mais cidades na África, Ásia e Europa.

## Outras ideias
- Vozes.
- Ainda não confirmado: conexão entre dois aparelhos reais em redes diferentes (Wi-Fi e dados móveis).
