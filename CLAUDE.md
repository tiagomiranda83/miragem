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
| `js/miragem/imaginario.js` | os seis países inventados e suas leis |
| `js/miragem/arte.js` | peças do leilão, elenco, ilhas |
| `js/jogos/rastro.js` | jogadas (`jogar`), o que cada um vê (`visao`), robô, todas as telas |
| `js/cenario.js` | cenas das 38 cidades e retratos, em SVG |
| `js/dados/` | cidades (fatos reais) e mapa |
| `js/app.js`, `js/sala.js` | entrada, sala, rede; quem cria a sala manda na partida |
| `js/aparencia.js`, `css/estilo.css` | paletas e estilos (o CSS ainda traz regras de outros jogos do Quintal que podem ser limpas) |

Sem compilação: módulos ES puros. Dados do jogador ficam em `localStorage` com prefixo `miragem-`; `miragem-carreira` guarda `{casos, selos, presos, est: {capítulo: estrelas}, leis}`. **Não renumere capítulos** sem converter `est`.

## Objetivos e complicações
Objetivos: `prender`, `autenticar`, `reunir`, `traidor`. Complicações (`reg`): `mentira`, `cifra`, `peruca`, `rival`, `parceiro`, `conflito`, `pane`, `fora`, `mentora`. `prender` com `fora` liga os tribunais. `conflito` precisa de `parceiro`; `peruca` precisa de 5 cidades ou mais.

Para criar uma complicação: sorteio em `caso.js`, efeito em `rastro.js` (`jogar`, `visao`, tela), explicação em `REGRAS`, e ensinar o jogador simulado em `testes/regras.mjs` a lidar com ela.

## Movimento
- Partes animadas levam a classe `mv` no SVG (função `mv()` em `cenario.js`); os movimentos ficam no fim de `css/estilo.css`, em "movimento e luz". Tudo para com `prefers-reduced-motion`.
- A cena da cidade mantém a mesma estrutura em qualquer hora, para o céu mudar aos poucos. Se incluir algo que só aparece de noite no céu, use opacidade em vez de tirar da cena.
- Lugares, ícones das abas e rosto das testemunhas ficam em `js/miragem/arte.js`.

## Testar e publicar
1. `node testes/regras.mjs 150`: joga todos os capítulos usando só a tela. Tem que dar 100% `ok`; a coluna "errando 1 em 4" mostra a dificuldade (hoje entre 62% e 97%). A `folga` do capítulo ajusta o prazo.
2. `python3 testes/tela.py [caminho do peerjs]`: três navegadores jogando juntos.
3. `bash testes/publicar.sh "o que mudou"`: carimba `?v=` nos arquivos, faz commit e envia. O GitHub Pages leva um ou dois minutos.

## Ideias em aberto
- Alguém da sala é o ladrão: foge e planta pistas, os outros caçam.
- Criar o próprio caso e mandar por link.
- Ladrões com estilo próprio (um só viaja à noite, outro só por mar).
- Trilha sonora, vozes, sexta temporada.
- Ainda não confirmado: conexão entre dois aparelhos reais em redes diferentes (Wi-Fi e dados móveis).
