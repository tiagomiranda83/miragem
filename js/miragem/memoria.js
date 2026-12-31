// Gente que lembra e graça que se espalha: desculpas, postais, epílogos, o diário da Íris, medalhas,
// classificados e companhia. Nada daqui muda um caso, a não ser os objetos guardados e o recado de
// quem você poupou, que têm chave nos ajustes.
import { sal } from './falas.js?v=f1f16f51';
const um = (l, ...s) => l[sal(...s) % l.length];

// ---------- quem é preso sempre tem uma desculpa (na ordem de GANGUE) ----------
export const DESCULPA = [
  'Eu? Eu nem estava lá. Aliás, nem estou aqui.', 'Entrei pela janela porque a porta parecia triste.', 'O cofre estava aberto. Depois que eu abri, ele estava aberto.', 'Estava escuro. Peguei achando que era o meu guarda-chuva.', 'A maré trouxe. Eu só não devolvi à maré.', 'Fumaça? Que fumaça? *cof, cof*',
  'Prenderam a peruca errada. Eu sou a de baixo.', 'Desta vez fui eu mesmo. Mas o atalho era ótimo.', 'Eu ia deixar uma pista verdadeira. Me perdi.', 'Roubar, eu? Peguei emprestado com muita educação e sem data para devolver.', 'Culpa do tempo. Com sol, eu sou um amor.', 'Não fui eu. Não fui eu. Fui eu.',
  'Demorou. Já ia mandar um cartão.', 'Aposto que não me prendem. Melhor de três?', 'O original está em casa. Este aqui sou eu ou a cópia?', 'Ninguém roubou nada. Eu estava só. Ninguém.', '.ue iuf euq rezid oreuq oãN', 'Foi o vento. Ele me empurrou com a sacola na mão.', 'Eu estava sorrindo para a câmera. Já que ela filmou, assumo.', '…', 'Saí bem na foto? Então valeu.',
  'Eu cabia na mala. Achei que era um convite.', 'Fui tão rápido que cheguei antes da ideia.', 'Eram só pérolas. O colar é que veio junto.', 'Vou pagar. Anote aí. Não, com lápis.', 'Hoje eu sou a vítima. Amanhã, a testemunha.', 'Eu desato qualquer nó, menos este processo.',
  'O plano A era este. O B também. No C você não aparecia.', 'Entrei só para pegar um queijo. O cofre estava no caminho da geladeira.', 'Se eu cantar tudo, tem desconto?', 'Vendo a minha confissão. Preço de ocasião.', 'Eu ia fugir, mas a rua era reta.', 'Roubei o quadro e esqueci a parede. Ou foi o contrário?', 'Perdi o trem por um segundo. Justo o último.', 'Pode ficar com o troco.',
  'Tirei tudo do chapéu. Até a culpa.', 'A porta era pintada. O tombo foi de verdade.', 'Eu ia explicar, mas aí eu…', 'Traduzindo: fui eu. Em três línguas.', 'O vento mudou. Eu não reparei.', 'Estava em exposição. Eu só expus em outro lugar.', 'Tenho recibo de tudo. Quer uma via?', 'Fim do terceiro ato. Aceito flores.', 'Eu só desfiz o que o museu fez.', 'Eu estava certo. A rua é que ia para o lado errado.', 'Desmontei o alarme para limpar. Sobrou uma peça.', 'Omar roubou? Oãn, uobuor oãn ramO.', 'Estava escuro. Eu que o diga: fui eu que apaguei.', 'Apaguei as pistas. Todas. Até as que me ajudavam.', 'Não nego que não neguei.', 'Eu era o último da fila. Virei a fila.', 'Podia ter corrido. Mas para quê?',
];
export const REENCONTRO = ['De novo você? Eu nem desfiz a mala da outra vez.', 'Você outra vez! Já podemos nos tratar por você.', 'A gente precisa parar de se encontrar assim.', 'Se eu soubesse que era você, tinha feito café.', 'Da outra vez você demorou mais. Está melhorando.', 'Mudei tudo: cidade, rota, sapato. Só não mudei você.'];
// ---------- postais da prisão ----------
const POSTAL = [
  'A comida é boa, a vista é de parede. Volte sempre. {n}', 'Fundamos um coral. Eu sou o tenor. O processo é de quem faz o eco. {n}', 'Aqui todo mundo é inocente. Só eu que não. {n}', 'O colchão é duro, mas a companhia é pior. {n}', 'Ganhei no dominó. Estou apostando sobremesa. {n}', 'Comecei um curso de jardinagem. Já plantei três túneis. {n}', 'Li um livro inteiro! Era a lista de regras. {n}', 'O diretor pediu dicas de segurança. Cobrei em biscoito. {n}', 'Domingo tem teatro. Faço o policial. Ninguém acredita. {n}', 'Pintei uma janela na parede. Hoje choveu nela. {n}',
];
const POSTAL_DE = { 12: 'O chá daqui é fraco, mas a biblioteca é ótima. Estou reorganizando. Com carinho, M.', 13: 'Aposto uma sobremesa que você não me esqueceu. Dobro? Bóris', 14: 'Mandei este postal e uma cópia. Descubra qual chegou. Florindo', 15: 'Ninguém manda lembranças.', 16: 'asac a otlov ogol étA' };
export const postal = (i, nome, vez) => (POSTAL_DE[i] && vez % 2 ? POSTAL_DE[i] : um(POSTAL, i, vez).replace('{n}', nome.split(' ')[0]));
// ---------- quando dá errado, com carinho ----------
export const CARINHO = {
  errado: ['Todo mundo aqui já prendeu a pessoa errada. Eu prendi um espelho.', 'Pediram desculpas ao inocente com um bolo. O bolo estava bom.', 'Errar o nome dói um dia. Errar o café dói mais. Vamos de novo?'],
  prazo: ['O relógio ganhou hoje. Relógio não tem história para contar.', 'Você estava no caminho certo, só faltou caminho. Tente começar pelos destinos mais perto.', 'Ninguém corre mais que o fuso. Descanse e volte.'],
  rival: ['Chegar em segundo também é chegar. Só não conte para o Hugo que eu disse isso.', 'Hoje foi deles. O arquivo está cheio de dias que foram seus.', 'Deixe comemorarem. A festa deles tem salgadinho murcho.'],
};
// ---------- manchete conforme o jeito de resolver ----------
export function subtitulo(v, falas) { // uma linha a mais, só quando há o que contar
  if (v.meu !== 'ok') return ''; const cedo = !v.semPrazo && (v.prazo - v.t) / (v.prazo - 32) > 0.55, l = [];
  if (v.entregou) l.push('“Recebi uma ajudinha da chefia”, admite quem investigou.'); if (falas === 0) l.push('Sem conversar com ninguém! Testemunhas se dizem ofendidas.'); if (cedo) l.push('Tão rápido que o café ainda estava quente.', 'Quem fugia mal teve tempo de escolher o hotel.');
  if (v.erros > 1) l.push('Depois de um belo passeio por cidades que não tinham nada a ver.', 'O caminho teve curvas. Muitas.'); if (!v.semPrazo && v.prazo - v.t < 6) l.push('Por um triz! O relógio já arrumava a mala.'); if (v.frotaUsada) l.push('Vizinhos reclamam do barulho do motor.'); if (v.notas.some((n) => n.frente && n.cala.length)) l.push('Mentira cai no frente a frente: “não aguentei aquele olhar”.');
  return l.length ? um(l, v.n, v.t) : '';
}
// ---------- o resto do jornal ----------
const CLASSIFICADOS = ['Vendo bússola teimosa. Aponta para onde quer. Motivo: cansaço.', 'Procura-se dono de galinha que assusta ladrões. Trabalho fixo.', 'Troco peruca ruiva, pouco uso, por identidade nova.', 'Aluga-se esconderijo. Vista para a delegacia. Preço bom.', 'Curso de rimas em sete dias. Se não gostar, a gente devolve em poesia.', 'Perdi três relógios. Quem achar, diga que horas são.', 'Vende-se guarda-chuva da sorte. Só choveu dentro uma vez.', 'Precisa-se de vigia que não cochile. O anterior está dormindo no anúncio de cima.', 'Doa-se violão desafinado. O vizinho paga o frete.', 'Compro cartões-postais de cidades em que nunca estive. Preciso de um álibi.', 'Elevador usado, parou no sétimo. Retirar no sétimo.', 'Ofereço-me como testemunha. Não vi nada, mas conto bem.'];
const SIGNOS = ['Áries', 'Touro', 'Gêmeos', 'Câncer', 'Leão', 'Virgem', 'Libra', 'Escorpião', 'Sagitário', 'Capricórnio', 'Aquário', 'Peixes'];
const PREVISAO = ['alguém vai jurar que é daqui. Pergunte o nome da moeda.', 'bom dia para viajar leve. Deixe a preguiça na mala.', 'uma pessoa de peruca cruza o seu caminho. Ou é o vento.', 'evite discutir com relógios. Eles sempre têm a última hora.', 'o amor está no ar. O avião também. Cuidado com o amor.', 'cuidado com quem sorri demais, principalmente se for jacaré.', 'você vai comer bem numa cidade que não sabe pronunciar.', 'pare de procurar os óculos: estão na cabeça.', 'um velho conhecido volta. Confira se fugiu.', 'número da sorte: o da senha. Não conte a ninguém.'];
const ERRATA = ['Onde se lia “ladrão honesto”, leia-se “ladrão”.', 'Ontem dissemos que o Everest fica na Holanda. A testemunha já foi presa.', 'A receita de bolo saiu na página de polícia. O bolo passa bem.', 'A foto do suspeito era do nosso editor. Ele está bem, mas pediu advogado.', 'As palavras cruzadas de domingo não tinham solução. Assim como o crime.', 'Publicamos o horóscopo de amanhã. Quem leu, finja surpresa.'];
export const miudezas = (n) => { const s = sal(n, 'jornal'); return [['Classificados', CLASSIFICADOS[s % CLASSIFICADOS.length]], ['Horóscopo', `${SIGNOS[(s >>> 3) % 12]}: ${PREVISAO[(s >>> 7) % PREVISAO.length]}`], ['Errata', ERRATA[(s >>> 11) % ERRATA.length]]].filter((_, i) => (s >>> 14) % 3 !== i); };
// ---------- a obra completa de Hugo Presságio, para ler no avião ----------
export const LIVROS = ['Eu, Hugo', 'Eu, Hugo: volume dois', 'Como cheguei antes (quase sempre)', 'O bigode e a lei', 'Cem casos e nenhum erro (terceira edição, corrigida)', 'Modéstia: o meu maior talento', 'Pegadas: um romance', 'O dia em que não chovi', 'Receitas de um detetive que não cozinha', 'Lupa de bolso, bolso de lupa', 'Ingrid e outros invernos', 'O caso que resolveram por mim', 'Autógrafos do autor para o autor', 'Eu, Hugo: o audiolivro escrito'];
export const livro = (n) => um(LIVROS, n, 'livro');
// ---------- a tia que liga ----------
export const ZULMIRA = ['Meu filho, já comeu? Estou vendo daqui que não. Levanta, bebe uma água e volta. O ladrão espera.', 'Já faz tempo que você está aí sentado! Estique essas pernas. Ladrão nenhum foge de quem alonga.', 'Alô? É da Agência? Passe para quem está com fome. Isso, você mesmo. Vá comer alguma coisa.', 'Eu sei que falta pouco. Sempre falta pouco. Dê uma volta na sala e volte com ideia nova.'];
// ---------- dicionário do Avesso ----------
export const DICIONARIO = [['Amigo', 'quem ainda não descobriu.'], ['Atalho', 'caminho mais longo, contado por quem se perdeu.'], ['Bilhete', 'conselho com medo de aparecer.'], ['Chave', 'pedido de desculpas da porta.'], ['Cópia', 'original que chegou atrasado.'], ['Elogio', 'crítica de salto alto.'], ['Mapa', 'desenho de onde você não está.'], ['Pressa', 'preguiça correndo.'], ['Relógio', 'aparelho que só acerta parado.'], ['Segredo', 'notícia esperando a hora.'], ['Verdade', 'mentira cansada.'], ['Voltar', 'ir, só que de costas.']];
// ---------- fim de temporada ----------
export const EPILOGO = [
  ['Dolores Disfarce trabalha no teatro da prisão. Faz todos os papéis.', 'O argentino que elogiou Pelé pediu desculpas ao bairro inteiro.', 'Íris pregou na parede a página rasgada. Está torta. Ela diz que é o prego.'],
  ['Bóris Blefe perdeu os sapatos numa aposta com o carcereiro.', 'Hugo leu no jornal que você venceu. Leu três vezes, para achar o erro.', 'A bússola continua apontando para o meio do mar. Ninguém ousa contrariar.'],
  ['Cacau recebeu onze telefonemas dos novos amigos. Um era engano. Virou amigo.', 'A sanfona tocou até as cinco. A vizinhança reclamou às seis, dançando.', 'O padeiro ainda procura quem pôs um pinguim no canavial.'],
  ['Florindo Falsário vende autógrafos na cela. São de outras pessoas.', 'Téo mandou ampliar a foto de formatura. O bigode ocupa a parede.', 'Alguém trocou a fechadura da sala do Comissário. Por dentro.'],
  ['O bibliotecário de Tombuctu contou os manuscritos sete vezes. Estão todos lá, e ele também.', 'Dona Ninguém recebeu uma visita. Não se sabe de quem. Nem ela.', 'Ingrid regou as flores que mandou para você. Ficaram congeladas, mas lindas.'],
  ['Os seis países abriram um consulado conjunto. Fecha às 14h, por causa de Porto Bruma.', 'O fórum de Ninho Alto pendurou uma placa: “o verdadeiro é este”. No dia seguinte, havia três placas. A quadrilha não desiste.', 'A Miragem pediu um lápis e papel. Está desenhando um mapa. Ninguém perguntou do quê.'],
  ['O Comissário de verdade voltou da pescaria, achou a cadeira quente e trouxe peixe para todo mundo.', 'O atlas voltou para a biblioteca e já foi reservado por seis leitores, um de cada país.', 'Íris trocou a senha do telefone. Agora ela também precisa contar as letras.'],
  ['Zeca Atalho ganhou um pedido de desculpas por escrito. Usou o verso para desenhar um atalho.', 'O circo rápido convidou você para a estreia. Já passou.', 'Valdo pediu uma carta de recomendação. A Agência respondeu, com educação, que ele nunca trabalhou lá.'],
  ['Hugo, Ingrid e Ramón brigaram pela conta do jantar. Você já tinha saído.', 'Avesso escolheu a cela pelo sol da manhã e pela distância exata até o portão.', 'O relógio do Téo acertou a hora ontem, uma vez. Fizeram bolo.'],
  ['Zeca abriu uma agência de turismo. Só vende atalhos.', 'A Miragem dá aulas de geografia às terças. A lista de espera dá a volta no mundo.', 'Íris deixou a lupa na sua mesa e saiu para tomar um café. Disse que volta. Disse que, se não voltar, você já sabe o caminho.'],
];
// uma página por temporada, no diário da Íris
export const DIARIO = [
  'Chegou gente nova. Perguntou o que ninguém pergunta: “e se a testemunha estiver mentindo?”. Eu levei dois anos para perguntar isso. Não contei.',
  'O atlas existe. Eu tinha sete anos quando vi uma página dele, na mesa da minha professora. Ela disse que era imaginação minha. A professora se chamava Miragem? Não. Mas a letra é parecida.',
  'Mandei todos de férias e ninguém descansou. Cacau me trouxe um chapéu de palha. Usei na reunião. Ninguém comentou, por educação ou por medo.',
  'Alguém daqui paga passagens que ninguém pediu. Passei a guardar o café na gaveta e as dúvidas no bolso. O Comissário me elogiou hoje. Ele nunca elogia.',
  'Dona Ninguém me conhecia. Disse que fomos colegas. Procurei na foto da turma: há um espaço vazio entre mim e o Silvano. Eu não me lembrava do Silvano.',
  'Ela estendeu os pulsos e olhou para mim, não para você. “Você ficou com a lupa”, ela disse. Fiquei. Era dela.',
  'O homem da sala do fundo não era o Comissário. Tomei café com um bigode postiço por um ano inteiro. O de verdade voltou com cheiro de peixe e um abraço. Esvaziei a gaveta das dúvidas e deixei a luz acesa. Não sei por quê.',
  'Prendemos um inocente, e a assinatura era sua. A minha primeira também era de um inocente. Você correu atrás de quatro ingressos de circo. Eu, na minha vez, fui para casa.',
  'Falei com ela ao telefone, uma hora. Combinamos a senha, reclamamos do Avesso, rimos do guarda-chuva. Trinta anos, e a voz não mudou. A minha, sim.',
  'A última página do atlas está em branco. Ela deixou para quem vier depois. Eu pensei em escrever alguma coisa, e então olhei para a sua mesa.',
];
// ---------- objetos que se guardam e servem mais adiante ----------
export const GUARDADOS = [
  { de: 'sinos', para: 'completo', sinal: '📄', nome: 'a página rasgada', txt: 'A página rasgada que você guardou encaixa na capa e poupa meio dia de arquivo.' },
  { de: 'bussola', para: 'seispaises', sinal: '🧭', nome: 'a bússola teimosa', txt: 'A bússola teimosa já conhece o caminho para fora do mapa. Ninguém vai se perder na saída.' },
  { de: 'comando', para: 'espelho', sinal: '📇', nome: 'os onze telefones da Cacau', txt: 'Um dos onze amigos da Cacau mora por perto e já adiantou a papelada.' },
  { de: 'cruzados', para: 'prestativo', sinal: '🗝️', nome: 'a chave mestra', txt: 'Com a chave mestra, ninguém perde tempo na burocracia.' },
  { de: 'tinta', para: 'numerodois', sinal: '🫙', nome: 'o tinteiro de Dona Ninguém', txt: 'Você guardou o tinteiro e já conhece o truque. Sobra tempo.' },
  { de: 'ninho', para: 'olhos', sinal: '🗺️', nome: 'o mapa com as leis', txt: 'O mapa com as leis anotadas poupa muita fila.' },
  { de: 'alibi', para: 'promocao', sinal: '🎟️', nome: 'os ingressos do circo', txt: 'O dono do circo rápido deu uma carona. Você nem viu a estrada.' },
  { de: 'alianca', para: 'oavesso', sinal: '🌂', nome: 'o recado da Miragem', txt: 'A Miragem deixou anotado por onde ele não passa. Dá para cortar caminho.' },
  { de: 'relogios', para: 'ultima', sinal: '⚙️', nome: 'uma engrenagem que sobrou', txt: 'A engrenagem que sobrou serviu no motor do avião.' },
];
export const trunfoDe = (id, est) => GUARDADOS.find((x) => x.para === id && est[x.de]);
// ---------- a equipe por dentro: três cenas de cada pessoa, conforme ela cresce ----------
export const CENAS = {
  cacau: ['Cacau chegou com três cadernos: um para pistas, um para nomes, um para receitas. O terceiro é o mais cheio.', 'Hoje Cacau corrigiu um relatório meu. Tinha razão em tudo. Pôs uma carinha sorrindo no fim, para eu não chorar.', 'Um recruta perguntou a Cacau como se desconfia de alguém. Ela respondeu: “Primeiro, goste da pessoa. Depois, confira.”'],
  taina: ['Tainá desenhou o rio inteiro de cabeça, do barranco até a foz. O mapa oficial tinha um erro. O dela, não.', 'Perguntaram a Tainá se ela já se perdeu. “Uma vez, num shopping.”', 'Tainá deu o nome do avô a uma curva do rio que não estava em mapa nenhum. Agora está.'],
  bento: ['Bento ouviu mentira por trinta anos atrás de um balcão. “A pior é ‘volto já’”, ele diz.', 'Bento guarda na carteira a foto da mercearia. No verso está escrito: fiado, só amanhã.', 'Uma testemunha chorou de vergonha. Bento serviu um café e disse que mentira também cansa. Ela contou tudo.'],
  amara: ['Amara resolve a página de enigmas do jornal a caneta. O jornal passou a pedir ajuda a ela.', 'O primeiro código da Amara foi com a avó: uma receita em que “sal” queria dizer “saudade”.', 'Amara escreveu um código só para a equipe. Ninguém decifrou. Era um convite de aniversário.'],
  kenji: ['Kenji pede desculpas ao carro quando passa num buraco.', 'Kenji só anda na velocidade certa. A certa, para ele, começa em cento e vinte.', 'O bonsai do Kenji viaja no banco da frente, com cinto. Tem mais milhas que o Hugo.'],
  zofia: ['Zofia toca trompete da janela, de hora em hora. A vizinhança acertou os relógios por ela.', 'Zofia convenceu a chefia a dar mais prazo em seis palavras. Não quis dizer quais.', 'No rádio, Zofia reconhece quem está sorrindo só pela voz. Ela sorri de volta. Dá para ouvir.'],
  zeca: ['Zeca pediu crachá. No lugar da foto, pôs um mapa.', 'Zeca devolveu uma carteira que ninguém tinha notado que sumiu. Nem ele sabe explicar.', 'Perguntaram ao Zeca por que mudou de lado. “O lado de cá tem café.”'],
  vitinho: ['Vitinho trouxe a mochila da escola, uma lupa de plástico e muita vontade. Faltou o lanche.', 'Vitinho errou de novo. Já erramos menos por causa dele do que acertamos por nossa conta.', 'Hoje Vitinho acertou uma cidade. Foi um silêncio! Depois ele confessou: tinha lido o mapa ao contrário.'],
};
// o que dizem duas pessoas chamadas no mesmo caso
const PARES = { 'bento-taina': 'Tainá: “Por aqui não é.” Bento: “Era o que eu ia dizer. Mentira, não era.”', 'amara-taina': 'Amara: “O bilhete diz norte.” Tainá: “O rio também.”', 'kenji-taina': 'Tainá: “Vire à esquerda.” Kenji: “Já viramos. Ontem.”', 'taina-zofia': 'Zofia: “Consegui mais tempo.” Tainá: “Ótimo, dá para ir pelo caminho bonito.”', 'amara-bento': 'Bento: “Esse bilhete está mentindo.” Amara: “Bilhete não mente, Bento. Bilhete rima.”', 'bento-kenji': 'Bento: “Devagar!” Kenji: “Este é o devagar.”', 'bento-zofia': 'Zofia: “Pedi com jeitinho.” Bento: “Eu ouvi. Foi ameaça.”', 'amara-kenji': 'Amara: “Decifrei no caminho.” Kenji: “Que caminho? Foram dois minutos.”', 'amara-zofia': 'Zofia: “Que código é esse?” Amara: “É a senha do seu almoço.”', 'kenji-zofia': 'Kenji: “Chegamos.” Zofia: “Ainda estou me despedindo da chefia.”', 'taina-zeca': 'Zeca: “Conheço um atalho.” Tainá: “É a casa da minha tia.”', 'bento-zeca': 'Bento: “Você está mentindo.” Zeca: “Força do hábito.”', 'amara-zeca': 'Amara: “Está em código.” Zeca: “É a minha letra mesmo.”', 'kenji-zeca': 'Zeca: “Por aqui ninguém passa.” Kenji: “Passou.”', 'zeca-zofia': 'Zofia: “Tudo dentro da lei?” Zeca: “Dentro, dentro… na varanda.”' };
export const conversaDe = (l) => (l.length < 2 ? null : l.includes('vitinho') ? 'Vitinho: “Posso dirigir?” Todo mundo: “Não.”' : PARES[l.slice(-2).sort().join('-')] || null);
// ---------- medalhas ----------
const soma = (o) => Object.values(o || {}).reduce((a, b) => a + b, 0);
export const MEDALHAS = [
  ['primeira', '🕵️', 'Primeiro crachá', 'Resolva um caso', (c) => c.casos >= 1], ['dez', '🔟', 'Dez portas', 'Resolva dez casos', (c) => c.casos >= 10], ['cinquenta', '🏛️', 'Mobília da casa', 'Resolva cinquenta casos', (c) => c.casos >= 50],
  ['escola', '🎓', 'Diploma na parede', 'Complete a escola', (c) => Object.keys(c.escola).length >= 8], ['mundo', '🌍', 'Sola gasta', 'Visite quarenta cidades', (c) => c.selos.length >= 40], ['tudo', '🧭', 'O mundo inteiro', 'Visite todas as cidades', (c) => c.selos.length >= 89],
  ['tres', '⭐', 'Trinta estrelas', 'Junte trinta estrelas na história', (c) => soma(c.est) >= 30], ['perfeita', '🌟', 'Temporada de ouro', 'Três estrelas em vinte capítulos', (c) => Object.values(c.est).filter((n) => n === 3).length >= 20],
  ['numero', '🎲', 'Quatro, três, dois, um', 'Prenda os quatro com número', (c) => [12, 13, 14, 15].every((i) => c.presos.includes(i))], ['avesso', '🙃', 'Do lado certo', 'Prenda Silvano Avesso', (c) => c.presos.includes(16)], ['album', '📸', 'Álbum da quadrilha', 'Prenda quinze pessoas diferentes', (c) => c.presos.length >= 15], ['velho', '🤝', 'Velhos conhecidos', 'Prenda a mesma pessoa três vezes', (c) => Object.values(c.vezes).some((n) => n >= 3)],
  ['moedas', '💱', 'Casa de câmbio', 'Domine as moedas', (c) => (c.dom.moeda || 0) >= 8], ['linguas', '🗣️', 'Poliglota de ouvido', 'Domine as línguas', (c) => (c.dom.lingua || 0) >= 8], ['mesa', '🍲', 'Boa mesa', 'Prove trinta pratos', (c) => c.selos.length >= 30], ['codigo', '🔐', 'Quebra-códigos', 'Abra quinze códigos', (c) => soma(c.cifras) >= 15],
  ['desafio', '🎯', 'Na mosca', 'Acerte dez desafios', (c) => (c.conta.desa || 0) >= 10], ['mecanico', '🔧', 'Mecânico de bordo', 'Conserte três imprevistos', (c) => (c.conta.impr || 0) >= 3], ['frente', '🎭', 'Olho no olho', 'Faça cinco pessoas confessarem', (c) => (c.conta.frente || 0) >= 5], ['hugo', '🏁', 'Melhor de cinco', 'Vença Hugo três vezes', (c) => (c.placar.hugov || 0) >= 3],
  ['palavra', '🎩', 'Palavra de ladrão', 'Ganhe três apostas de quem foge', (c) => (c.conta.duelo || 0) >= 3], ['esquina', '🕶️', 'Xerife da esquina', 'Resolva cinco flagrantes', (c) => (c.conta.flagra || 0) >= 5], ['lupa', '🔍', 'Olho de lupa', 'Examine dez vestígios', (c) => (c.conta.vest || 0) >= 10],
  ['dia', '📅', 'Sete dias', 'Resolva sete casos do dia', (c) => Object.keys(c.dias).length >= 7], ['raiz', '🌱', 'Raiz', 'Resolva um caso no modo raiz', (c) => c.conta.raiz > 0], ['memoria', '🧠', 'De cabeça', 'Resolva um caso sem Almanaque', (c) => c.conta.semalm > 0], ['gato', '🐈', 'Amigo do gato', 'Recupere três chapéus', (c) => (c.conta.gato || 0) >= 3],
  ['bicho', '🐾', 'Conversa de bicho', 'Cumprimente dez bichos', (c) => (c.conta.bicho || 0) >= 10], ['vulto', '👀', 'Eu vi!', 'Encontre a Miragem ao fundo de uma cidade', (c) => c.conta.vulto > 0], ['perdao', '🕊️', 'Segunda chance', 'Peça pena leve para alguém', (c) => c.poupou.length > 0], ['chefe', '🐟', 'Peixe grande', 'Siga até o chefe e volte com os dois', (c) => c.conta.chefe > 0],
  ['resgate', '🏺', 'Nada se perde', 'Recupere cinco peças que tinham escapado', (c) => c.acervo.length >= 5], ['conversa', '🎙️', 'Bom ouvido', 'Faça três pessoas presas contarem tudo', (c) => (c.conta.confissao || 0) >= 3], ['girias', '💬', 'Já é de casa', 'Ouça quarenta expressões de lugares diferentes', (c) => c.girias.length >= 40],
  ['roubos', '📚', 'Rato de arquivo', 'Leia vinte histórias de roubos famosos', (c) => c.roubos.length >= 20], ['album', '📷', 'Bem na foto', 'Guarde cinco flagrantes no álbum', (c) => c.fotos.length >= 5], ['caderno', '📓', 'Caderno em dia', 'Acerte vinte respostas na prova da Íris', (c) => (c.conta.prova || 0) >= 20],
];
// medalha escondida só mostra a dica: ninguém precisa correr atrás
export const novas = (car) => MEDALHAS.filter(([id, , , , f]) => !car.medalhas.includes(id) && f(car)).map(([id]) => id);
// ---------- números curiosos ----------
export function numeros(car) {
  const c = car.conta, km = c.km || 0, l = [];
  if (km) l.push(['🛫', `${km.toLocaleString('pt-BR')} quilômetros`, km > 40075 ? `${(km / 40075).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} voltas na Terra. A Terra manda lembranças.` : 'Falta pouco para a primeira volta na Terra. Pouco para a Terra.']);
  if (c.falas) l.push(['💬', `${c.falas} conversas`, 'Se fosse por telefone, a conta já teria sobrenome.']); if (c.erros) l.push(['🧳', `${c.erros} cidades erradas`, 'Chamamos de turismo não planejado.']); if (c.horas) l.push(['⏱️', `${c.horas} horas de investigação`, 'E ninguém ofereceu cadeira.']); if (c.mentiras) l.push(['🤥', `${c.mentiras} mentiras ouvidas`, 'Bento diz que é a média de um almoço de família.']);
  const v = Object.entries(car.visitas).sort((a, b) => b[1] - a[1])[0]; return { l, favorita: v && v[1] > 2 ? v : null };
}
// ---------- etiqueta de museu ----------
export const etiqueta = (tesouro, est) => um(['Devolvido com um pedido de desculpas e um arranhão.', 'Favor não tocar. Já tocaram demais.', 'Voltou antes que dessem por falta.', 'O vigia agora dorme de olho aberto.', 'Peça original. Conferimos duas vezes.', 'Em exposição, com alarme novo e fita adesiva nova.', 'Recuperado inteiro, o que surpreendeu a todos.', 'O museu agradece. A quadrilha, nem tanto.'], tesouro, est);
