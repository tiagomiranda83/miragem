// O jogo do jeito de cada um. Tudo o que pode ser ligado, desligado ou dosado mora aqui.
// `regra`: muda o caso, e por isso vale o que está no aparelho de quem começou. O resto é só de quem olha.
// O caso do dia ignora as regras daqui: ele é igual para todo mundo.
import { guarda } from '../perfis.js?v=814ad8f3';

const L = (id, nome, dica, x = {}) => ({ id, nome, dica, padrao: true, ...x }), R = { regra: true };
const N = (id, nome, dica, op, padrao, x = {}) => ({ id, nome, dica, op, padrao, ...x });
const QUANTO = [['nunca', 'Nunca'], ['pouco', 'Às vezes'], ['muito', 'Sempre que der']];
export const GRUPOS = [
  { id: 'mentira', sinal: '🤥', nome: 'Mentiras e testemunhas', itens: [
    N('mentira', 'Quanto as testemunhas mentem', '“Muito” põe mentira também em casos que não tinham.', [['nada', 'Ninguém mente'], ['pouca', 'Pouco'], ['normal', 'Normal'], ['muita', 'Muito']], 'normal', R),
    L('blefe', 'Cidades em que duas mentem', 'Desligado, no máximo uma pessoa mente por cidade.', R), L('avesso', 'Quem acerta tudo é que mente', 'A regra da temporada 9.', R), L('plantada', 'Pistas plantadas contra um inocente', '', R), L('omite', 'Gente que esconde o que viu', 'Ninguém mente, mas é preciso insistir. A partir da temporada 7.', R),
    L('lugares', 'De duas a quatro testemunhas', 'Desligado, são sempre três por cidade.', R), L('vestigio', 'Vestígios', 'Em algumas cidades, um lugar sem ninguém e com uma prova. Vestígio não mente.', R),
    L('pergunta', 'Escolher o assunto', 'Cada testemunha repara em algumas coisas, e você escolhe. Desligado, ela conta tudo de uma vez.', R), L('foto', 'Mostrar foto', 'A partir da temporada 2.', R), L('frente', 'Frente a frente', 'A partir da temporada 3.', R), L('reconta', 'Conte de novo', 'A pessoa repete a história, e quem inventa se contradiz. A partir da temporada 4.', R), L('historia', 'História de cada cidade', 'No cartão da cidade, no Almanaque e, a partir da temporada 4, na boca das testemunhas: quem mente troca de cidade.', R),
    L('interroga', 'A conversa depois da prisão', 'Às vezes, quem foi preso topa conversar. Opcional, e errar não custa nada. A partir da temporada 4 ou de doze casos.', R), L('gentes', 'Gente de cada canto', 'As testemunhas se vestem e se penteiam como no lugar onde vivem: véus, turbantes, colares de flores, cabelo colorido, tribos urbanas.'), L('virada', 'A virada: o caso continua no celular', 'Perdeu? Quem fugiu postou. Três enigmas, sem relógio, e o caso ainda pode ser seu. Desligado, o caso fica em aberto e vem o próximo.', R), L('sortido', 'Cada pessoa com o seu caso', 'No mesmo capítulo, cada pessoa recebe outra peça roubada, outra viagem, outro suspeito e, às vezes, uma complicação a mais.', R), L('cadeia', 'Quem foi preso sai da lista', 'Ninguém é suspeito na cadeia. Quem escapa volta para a lista, e na grande fuga, antes da temporada 10, volta todo mundo.', R), N('ultima', 'A última tentativa de fuga', 'Às vezes, quem foi preso se solta na rua, e você tem um lance para impedir. A partir da temporada 2.', QUANTO, 'pouco', R), L('tracos', 'Características novas dos suspeitos', 'Jeito de andar, risada, acessório, letra e, a partir da temporada 4, para quem a pessoa trabalha.', R), L('detalhes', 'Detalhes que mudam', 'A partir da temporada 5, cada característica ganha um detalhe, como a trança ou o adesivo na moto, e ele muda a cada três temporadas.', R), L('novatos', 'Gente nova nas quadrilhas', 'Cento e dezesseis pessoas a mais: da Miragem, do Avesso, da Trupe do Picadeiro, dos Piratas da Maré Mansa, do Clube do Crochê, do Olimpo de Araque, da Nuvem Pirata, da Confraria da Meia-Noite, autônomos e lobos solitários.', R),
  ] },
  { id: 'complica', sinal: '🧩', nome: 'Complicações', itens: [
    L('cifra', 'Bilhetes em código', '', R), L('cifras', 'Códigos novos', 'Teclado de telefone, código de luz e números, a partir da temporada 5.', R), L('peruca', 'Perucas', '', R), L('cena', 'Coisas fora do lugar na paisagem', '', R), L('rival', 'Detetives rivais', '', R), L('parceiro', 'Téo e trilhas divididas', '', R), L('pane', 'Sistema de mandados fora do ar', '', R),
    L('mentora', 'Ligações, verdadeiras e falsas', '', R), L('tribunal', 'Fóruns dos países inventados', 'Cada um com seu horário e sua regra. Desligado, o mandado vale em qualquer lugar.', R), L('bando', 'Roubos em dupla, trio e quarteto', 'Um mandado certo para cada pessoa. A partir da temporada 2, no intercâmbio e nos casos sem fim.', R), L('separa', 'Bandos que se separam no mapa', 'A partir da temporada 4, no ponto de encontro cada pessoa corre para um lado, com hora marcada para sumir. Desligado, ficam sempre juntas.', R), L('aliancas', 'Bandos que se juntam e se traem', 'Quem encolhe procura abrigo em outro grupo, e de vez em quando alguém muda de lado. O jornal conta.', R), L('protocolo', 'Prazo legal do mandado', 'Pedido depois das 17h só começa a valer às 9h do dia seguinte.', R), L('caca', 'Jane Laço atrás de você', '', R), L('sabota', 'Valdo, o infiltrado, troca o mandado', '', R), L('apaga', 'Tinta que some', '', R), L('bilhetes', 'Bilhetes ao contrário', '', R), L('comando', 'Cacau viaja no seu lugar', '', R), L('persegue', 'Perseguição curta', 'O ladrão está logo ali, e cada conversa nova custa caro.', R),
  ] },
  { id: 'viagem', sinal: '🚁', nome: 'Viagens e garagem', itens: [
    L('frota', 'Garagem da Agência', 'Carro ultrarrápido, lancha, helicóptero e jato, conforme você resolve casos.', R),
    N('impr', 'Imprevistos de viagem', 'Avião com defeito, pneu furado, vaca no trilho. Dá para consertar pensando ou esperar.', QUANTO, 'pouco', R),
    N('voo', 'Como mostrar a viagem', '“Do jeito do jogo”: de cinema nos quatro primeiros casos; depois, direto no mapa.', [['auto', 'Do jeito do jogo'], ['cinema', 'De cinema'], ['mapa', 'No mapa'], ['direto', 'Já chegar']], 'auto'), L('pula', 'Pular a viagem de cinema com um toque', 'Rota repetida já vem curta.'), L('confirma', 'Três segundos para desistir de uma viagem', '', { padrao: false }),
  ] },
  { id: 'cenas', sinal: '🎬', nome: 'Cenas no lugar da conversa', itens: [
    N('cenas', 'Com que frequência aparecem', 'Nessas cidades, a investigação acontece de outro jeito. Quem prefere conversar pode, sempre.', QUANTO, 'pouco', R),
    L('c_multidao', '👥 Na multidão', '', R), L('c_quarto', '🛏️ O quarto do hotel', '', R), L('c_ruas', '👣 A pé pelas ruas', '', R), L('c_malas', '🧳 Esteira de bagagens', '', R), L('c_escuta', '🗒️ Três recados', '', R), L('c_painel', '🛫 Painel de partidas', '', R), L('c_fotos', '📸 Duas fotos', '', R), L('c_praca', '🔎 Praça cheia', 'Ache três coisas na multidão e complete o bilhete.', R), L('c_gestos', '🙌 Só por gestos', 'A testemunha é uma criança que não fala: faz gestos, com a legenda embaixo.', R), L('c_flagra', '📷 Distraiu, dançou', 'Quem foge se distraiu no meio do povo. Ache e fotografe.', R),
    L('c_falado', '✍️ Retrato falado', 'Monte o rosto pela descrição.', R), L('c_bonecos', '🎭 Teatro de bonecos', 'Conte uma história do mundo na ordem certa, e a testemunha se abre.', R), L('c_dragao', '🐲 Dragão de rua', '', R), L('c_drone', '🛸 Drone', 'Qual programação chega ao telhado?', R), L('c_zoom', '📱 Zoom de cem vezes', '', R), L('c_trama', '🧵 O pano com um furo', 'Tecidos e desenhos de dez culturas.', R), L('c_mar', '⛵ Seguindo o vento', 'Cabo das Tormentas, monções e El Niño.', R), L('c_lanca', '🚀 Hora de lançar', '', R), L('c_bateria', '🔋 Carro elétrico', '', R), L('c_deuses', '🏛️ Galeria dos deuses', 'Estátuas de catorze culturas.', R), L('c_xadrez', '♞ Xadrez em um lance', '', R),
  ] },
  { id: 'mundo', sinal: '🌍', nome: 'Mundo e casos especiais', itens: [
    L('cidadesN', 'Cidades novas no mapa', 'As maravilhas do mundo, o Brasil inteiro, e países a perder de vista: são 325 lugares. Desligado, os casos usam só as cidades de antes.', R),
    L('modos', 'Costumes e jeito de cada lugar', 'Boas maneiras para aprender, frio que encurta a conversa, sol do deserto, visita com guia em país fechado, conversa por vídeo onde é perigoso ir.', R),
    L('temas', 'Grandes trilhas da humanidade', 'Cartas sobre deuses, navegações, impérios, fé, filosofia, rainhas, espaço, clima e vulcões. Chegam até duas por caso e ficam no Caderno do mundo.'),
    L('plano', 'Programa de viagem como pista', '“Disse que ia tirar uma foto na frente da sede da ONU.” O Almanaque explica todos.', R), L('lendas', 'Lendas, símbolos e gente da história', 'Uma figura de lenda passeia pela paisagem de cada cidade. Tocou, ela conta a história e vai para o Caderno do mundo. Às vezes, também vira pista.', R), L('fica', 'Quem foge às vezes fica no mesmo país', 'Aí a pista é essa: não vai passar por fronteira nenhuma.', R),
    L('e_posts', '📱 Rastro digital', 'Caso especial: quem levou a peça não para de postar. Cinco enigmas, sem viagem e sem relógio.'), L('e_lapso', '🍌 O dia que sumiu', 'Caso especial: um tombo bobo, a memória falhando e o próprio dia para remontar.'), L('e_inverso', '⏪ De trás para a frente', 'Caso especial: começa com a pessoa presa, e você descobre como tudo aconteceu.'), L('e_dupla', '👀 Praça em dupla', 'Caso especial: uma pessoa lê as charadas, a outra vê a multidão.'), L('e_times', '🎭 Miragem contra Avesso', 'Caso especial: duas equipes na mesma sala atrás da mesma peça.'),
  ] },
  { id: 'escolas', sinal: '🎓', nome: 'Escolas, intercâmbio e operações', itens: [
    L('paises', 'Escola em outros países', 'As mesmas oito lições em doze países, além do Brasil.'), L('inter', 'Intercâmbio', 'Depois da formatura: dois casos curtos em cada país, um tutor novo e uma charada típica do lugar.'), L('interTudo', 'Todos os intercâmbios abertos', 'Desligado, cada país abre quando a história chega perto dele.', { padrao: false }),
    N('parceria', 'Ajuda das escolas parceiras', 'No meio do caso, a turma do país já chegou a dois suspeitos e deixa uma charada para você.', QUANTO, 'pouco', R), N('nivelCh', 'Charadas dos países', '', [['leve', 'Leves'], ['cresce', 'Crescem com você'], ['dura', 'Puxadas']], 'cresce', R),
    L('faisca', 'Faísca, a inteligência artificial', 'Responde a uma pergunta por caso. Você confere as fontes. A partir da temporada 4, ou do intercâmbio nos Estados Unidos.', R), L('ops', 'Operações', 'Bases da quadrilha para achar, cofres para abrir e, no fim de tudo, o Quartel-General da Miragem.'),
  ] },
  { id: 'plantao', sinal: '📻', nome: 'Plantão da cidade', itens: [
    N('plantao', 'Com que frequência aparece', 'Recados que chegam no meio do caso. Nunca mentem, mas também não contam tudo.', QUANTO, 'pouco', R),
    L('p_policia', 'Polícia local', '', R), L('p_agente', 'Agente local da Agência', '', R), L('p_tv', 'Plantão na TV', 'Conta o que há na cidade e o que a câmera viu.', R), L('p_ladrao', 'Bilhetes de quem foge', 'Provocações, dicas e apostas.', R), L('p_esbanja', 'Quem foge esbanjando', 'Alguém filmou a pessoa gastando à toa, e no vídeo sobra uma pista.', R), L('p_infiltra', 'Vaga-Lume, infiltrada na quadrilha', 'Uma vez por caso, se puder falar, ela avisa que o embarque é para a cidade errada. A partir da temporada 3.', R), L('p_marca', 'Marcas de quem foge', 'O diagrama de xadrez na mesa, a salada de frutas já paga, o show no palco. Conta do que a pessoa gosta, com filminho.', R), L('p_estudo', 'Quem foge estuda roubos famosos', 'Perdeu a hora lendo, e você ganha 2 horas. São histórias de verdade.', R), L('p_malandro', 'Flagrantes de esquina', 'Pequenas trapaças: ajude, e alguém conta o que viu.', R),
  ] },
  { id: 'desafio', sinal: '🎯', nome: 'Desafios no meio do caso', itens: [
    N('desafio', 'Com que frequência aparecem', 'São sempre opcionais. Acertou, ganha tempo ou a direção certa.', QUANTO, 'pouco', R),
    L('d_sombra', 'Sombra de monumento', '', R), L('d_som', 'Programa de concerto', 'Tudo por escrito. Tocar a música é opcional.', R), L('d_papel', 'Papel achado no chão', '', R), L('d_caminho', 'Direção e horas de viagem', '', R), L('d_mala', 'O que havia na mala', '', R), L('d_clima', 'Inverno aqui, verão lá', '', R), L('d_metade', 'Bilhete rasgado', '', R), L('d_intruso', 'O que não é daqui', '', R),
    L('d_cofre', 'Cofre com senha', '', R), L('d_retrato', 'Retrato falado', '', R), L('d_ordem', 'Linha do tempo', '', R), L('d_alibi', 'Álibi impossível', '', R), L('d_choque', 'Frases que não combinam', '', R), L('d_aula', 'Cacau pergunta, você ensina', '', R), L('d_prova', 'A prova que vale', '', R),
  ] },
  { id: 'equipe', sinal: '🧑‍🤝‍🧑', nome: 'Ajuda da equipe', itens: [
    L('raiz', 'Modo raiz', 'Nenhuma ajuda, nem da Cacau.', { padrao: false, regra: true }), L('cacau', 'Cacau separa os suspeitos', 'Depois de quatro casos.'), L('dupla', 'Cacau ouve mais uma pessoa', 'Enquanto você conversa, ela conversa com outra. A partir da temporada 3.', R),
    L('dominio', 'Traduzir as pistas que você domina', 'Depois de acertar oito vezes o mesmo tipo.'), L('amara', 'Amara abre os códigos conhecidos', 'Depois de você abrir três do mesmo tipo.', R), L('bento', 'Bento marca as mentiras bobas', 'A partir da temporada 6.', R), L('senha', 'A equipe confere a senha das ligações', 'Depois de cinco acertos seus.'), L('kenji', 'Kenji sugere o embarque', 'Quando só um destino combina. A partir da temporada 9.'), L('fila', 'Ordens em fila', 'Deixe várias ordens de uma vez. A partir da temporada 8.'),
    L('dicas', 'Pedir dica à Íris', 'Um empurrão, uma dica e, por fim, a resposta, que custa 2 horas.', R),
  ] },
  { id: 'ritmo', sinal: '👓', nome: 'Ritmo e leitura', itens: [
    N('ritmo', 'Ritmo', '“Acompanha você”: tropeçou, o prazo aumenta e mentem menos; ficou fácil, o prazo encolhe um pouco.', [['auto', 'Acompanha você'], ['passeio', 'Passeio, sem prazo'], ['normal', 'Sempre igual'], ['correria', 'Correria']], 'auto', R), N('letra', 'Tamanho da letra', '', [['normal', 'Normal'], ['grande', 'Grande'], ['enorme', 'Enorme']], 'normal'),
    L('semsom', 'Jogar sem som nenhum', 'Esconde tudo o que toca ou fala. Você não perde nada: nenhuma pista depende de som, e tudo o que se ouve também está escrito.', { padrao: false }), L('voz', 'Ler as conversas em voz alta', 'Com a voz do próprio aparelho.', { padrao: false }), L('resmungo', 'Resmungos dos personagens', 'Cada pessoa murmura no próprio tom.'), L('calmo', 'Menos movimento', '', { padrao: false }), L('contraste', 'Contraste alto e botões maiores', '', { padrao: false }), L('legenda', 'Descrever as peças por escrito', 'Nos leilões, metal, pedra, borda e desenho aparecem em palavras.', { padrao: false }),
    L('comparar', 'Comparar os destinos na pista', 'Toque na pista para ver só aquele assunto em cada destino.'), L('telegrama', 'Caderno resumido', 'As pistas em poucas palavras, com a frase inteira a um toque.'), L('glossario', 'Explicar palavra difícil', 'Palavra sublinhada tem explicação.'),
  ] },
  { id: 'graca', sinal: '🎩', nome: 'Graça e memória', itens: [
    L('jornal', 'Classificados, horóscopo e errata no jornal', ''), L('gato', 'O gato que furta chapéus', ''), L('girias', 'Gírias de cada lugar', 'Toque na expressão para saber o que ela quer dizer.'), L('ouvegiria', 'Falar a gíria ao tocar', 'O significado aparece sempre por escrito. A voz é do aparelho, na língua de lá.'), L('museu', 'Museu das peças', 'Uma sala no Quartel que se enche com o que você recupera.'), N('cineM', 'Filmes no fim dos casos', 'Prisões, fugas, devoluções e aberturas de temporada, sem som e com legenda. Todos ficam na Cinemateca, em Troféus.', [['sempre', 'Sempre'], ['marcos', 'Só os especiais'], ['toque', 'Só quando eu tocar']], 'sempre'), L('carimbo', 'Carimbo na primeira visita', 'Um carimbo de passaporte bate na paisagem de cada cidade nova.'), L('replay', 'Melhores momentos', 'No fim do caso, um minifilme com as duas trilhas no mapa, para ver e mandar.'), L('entreatos', 'Entreatos', 'Entre um caso e outro, uma cena curta: enquanto isso, na Agência ou no esconderijo. Nunca se repetem sozinhos.'), L('filmes', 'Minivídeos', 'Filminhos sem som, com legenda: maravilhas do mundo, quem foge esbanjando e outros.'), L('soltas', 'Peças à solta', 'Perdeu um caso? A peça fica com quem levou, e dá para buscar na sala Resgate.', R), L('postais', 'Postais da prisão', ''), L('livros', 'A obra completa de Hugo', 'Durante as viagens de cinema.'), L('zulmira', 'Dona Zulmira liga depois de 45 minutos', '“Já comeu?”'), L('bichos', 'Um bicho em cada cidade', 'Toque nele.'), L('festas', 'Festas e estações do ano de verdade', 'Pela data do aparelho.'), L('agora', 'O que é verdade agora mesmo', 'Hora, sol, lua e distância, calculados neste minuto.'), L('apostas', 'Apostas da mesa', 'Com mais gente, cada um aposta em quem foi.'), L('objetos', 'Objetos guardados que ajudam depois', '', R), L('chefe', 'Prender agora ou seguir até o chefe', 'No fim de alguns casos, a partir da temporada 4.', R), L('poupar', 'Pedir pena leve', 'Quem você poupou volta com uma dica.', R),
  ] },
  { id: 'honra', sinal: '🏅', nome: 'Desafios de honra', itens: [
    L('semalm', 'Jogar sem Almanaque', '', { padrao: false, regra: true }), L('semequipe', 'Jogar sem chamar a equipe', '', { padrao: false, regra: true }), L('oito', 'No máximo oito conversas por caso', '', { padrao: false, regra: true }), L('trocada', 'Temporada trocada', 'Os mesmos capítulos, cada um com uma regra diferente.', { padrao: false, regra: true }),
  ] },
];
export const ITENS = GRUPOS.flatMap((g) => g.itens), PADRAO = Object.fromEntries(ITENS.map((x) => [x.id, x.padrao]));
const REGRA = ITENS.filter((x) => x.regra).map((x) => x.id);
const vale = (id, v) => { const x = ITENS.find((y) => y.id === id); return !!x && (x.op ? x.op.some(([k]) => k === v) : typeof v === 'boolean'); };
export const limpa = (o) => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([k, v]) => vale(k, v) && v !== PADRAO[k]));
// guarda só o que foge do padrão
export const ler = () => ({ ...PADRAO, ...limpa(guarda.ler('miragem-ajustes')) });
export const liga = (k) => ler()[k];
export const semSom = () => !!liga('semsom'); // tudo o que toca ou fala fica quieto; o que importa já está escrito
export function muda(k, v) { const a = { ...limpa(guarda.ler('miragem-ajustes')) }; if (!vale(k, v)) return; a[k] = v; guarda.por('miragem-ajustes', limpa(a)); }
export const troca = (o) => guarda.por('miragem-ajustes', limpa(o));
export const regras = (a = ler()) => Object.fromEntries(REGRA.map((k) => [k, a[k]]));

// gente de casa que vira testemunha
const nomes = (l) => l.map((x) => String(x).replace(/[<>&"`]/g, '').trim().slice(0, 16)).filter(Boolean).slice(0, 8);
export const familia = () => { const l = guarda.ler('miragem-familia'); return Array.isArray(l) ? nomes(l) : []; };
export const poeFamilia = (t) => guarda.por('miragem-familia', nomes(String(t).split(',')));
// ---------- jeitos prontos ----------
const APARENCIA = ['letra', 'voz', 'calmo', 'contraste', 'confirma', 'ritmo', 'raiz', 'dicas', 'desafio', 'impr', 'mentira', 'comparar', 'glossario', 'cacau', 'dominio', 'legenda'];
export const JEITOS = [
  { id: 'padrao', sinal: '🧳', nome: 'Como veio', frase: 'O jogo como foi pensado.', a: {} },
  { id: 'mochila', sinal: '🎒', nome: 'Mochila', frase: 'Dez anos ou mais, ou quem está começando.', a: { mentira: 'pouca', desafio: 'pouco' } },
  { id: 'poltrona', sinal: '🛋️', nome: 'Poltrona', frase: 'Calma, letra grande e café.', a: { ritmo: 'passeio', letra: 'grande', voz: true, calmo: true, contraste: true, confirma: true, legenda: true, impr: 'nunca' } },
  { id: 'lupa', sinal: '🔎', nome: 'Lupa na mão', frase: 'Para quem reclama que está fácil.', a: { raiz: true, ritmo: 'correria', dicas: false, mentira: 'muita', desafio: 'muito', impr: 'muito', comparar: false, glossario: false, cacau: false, dominio: false } },
];
// um jeito pronto mexe só no que ele trata; o resto dos seus ajustes fica
export const comJeito = (id, a = ler()) => ({ ...a, ...Object.fromEntries(APARENCIA.map((k) => [k, PADRAO[k]])), ...JEITOS.find((x) => x.id === id).a });
export const jeitoDe = (a = ler()) => JEITOS.find((j) => APARENCIA.every((k) => PADRAO[k] === undefined || a[k] === (j.a[k] ?? PADRAO[k])))?.id || null;

// ---------- o que os ajustes fazem com um caso, antes do sorteio ----------
const SAI = { cifra: ['cifra'], peruca: ['peruca'], cena: ['cena'], rival: ['rival'], parceiro: ['parceiro', 'conflito'], pane: ['pane'], mentora: ['mentora'], caca: ['caca'], sabota: ['sabota'], apaga: ['apaga'], bilhetes: ['anonimo', 'armadilha'], comando: ['comando'], persegue: ['persegue'], avesso: ['avesso'], plantada: ['plantada'], omite: ['omite'], protocolo: ['protocolo'], bando: ['bando'] };
export function ajusta(cfg, a, { briga = [] } = {}) {
  let reg = [...(cfg.reg || [])]; const antes = [...reg], sem = (...k) => { reg = reg.filter((x) => !k.includes(x)); }, x = { ...cfg };
  for (const k in SAI) if (!a[k]) sem(...SAI[k]);
  if (!a.blefe && reg.includes('blefe')) reg = reg.map((y) => (y === 'blefe' ? 'mentira' : y));
  if (a.mentira === 'nada') sem('mentira', 'blefe', 'avesso', 'plantada');
  if (a.mentira === 'pouca') { reg = [...new Set(reg.map((y) => (y === 'blefe' ? 'mentira' : y)))]; x.mente = 0.4; x.sempre = x.sempreMente = false; }
  if (a.mentira === 'muita') { x.sempre = x.sempreMente = true; if (cfg.obj !== 'reunir' && !cfg.pronto && !reg.some((y) => ['mentira', 'blefe', 'avesso'].includes(y)) && !briga.some((b) => b.includes('mentira') && reg.some((y) => b.includes(y)))) reg.push('mentira'); }
  if (!reg.includes('mentira')) sem('plantada');
  if (!a.rival) delete x.rival; if (a.ritmo === 'passeio') { sem('rival'); delete x.rival; x.semPrazo = true; } if (a.ritmo === 'correria') x.folga = 1 + (x.folga - 1) * 0.72;
  if (!a.pergunta) x.semPergunta = true; if (!a.foto) x.semFoto = true; if (!a.frente) x.semFrente = true;
  x.reg = reg; x.tirou = antes.filter((y) => !reg.includes(y)); return x;
}

// ---------- a página ----------
const escolha = (it, v) => (it.op ? `<div class="opA" role="radiogroup" aria-label="${it.nome}">${it.op.map(([k, n]) => `<button role="radio" aria-checked="${v === k}" data-k="aj${it.id}${k}" data-livre="1" data-a="ajuste" data-x="${it.id}:${k}">${n}</button>`).join('')}</div>` : `<button class="chaveA" role="switch" aria-checked="${v}" aria-label="${it.nome}" data-k="aj${it.id}" data-livre="1" data-a="ajuste" data-x="${it.id}:${!v}"><i></i></button>`);
export function pagina(aberto) {
  const a = ler(), j = jeitoDe(a), fora = Object.keys(limpa(a)).length;
  return `<section class="papel ajustesQ"><h3>Do seu jeito</h3><p>Ligue, desligue ou dose cada coisa. Vale a partir do próximo caso; leitura e aparência mudam na hora.</p>
    <div class="jeitosA">${JEITOS.map((x) => `<button data-k="je${x.id}" data-a="jeito" data-x="${x.id}" aria-pressed="${j === x.id}"><i>${x.sinal}</i><b>${x.nome}</b><small>${x.frase}</small></button>`).join('')}</div>
    ${GRUPOS.map((g) => { const m = g.itens.filter((x) => a[x.id] !== x.padrao).length; return `<div class="grupoA ${aberto === g.id ? 'abertoA' : ''}"><button data-k="gr${g.id}" data-a="grupo" data-x="${g.id}" aria-expanded="${aberto === g.id}"><i>${g.sinal}</i><b>${g.nome}</b><small>${m ? `${m} do seu jeito` : 'como veio'}</small></button>${aberto === g.id ? `<ul>${g.itens.map((it) => `<li class="${it.op ? 'comOp' : ''}"><p><b>${it.nome}</b>${it.dica ? `<small>${it.dica}</small>` : ''}</p>${escolha(it, a[it.id])}</li>`).join('')}</ul>${g.id === 'graca' ? `<label class="famA"><b>Nomes da família</b><small>Separe por vírgula. Eles aparecem como testemunhas.</small><input data-fam="1" maxlength="120" placeholder="Vó Lina, Tio Beto" value="${familia().join(', ')}"></label>` : ''}` : ''}</div>`; }).join('')}
    ${fora ? '<p class="linha"><button class="discreto" data-a="padrao" data-k="padrao">Voltar tudo como veio</button></p>' : ''}</section>`;
}
// aparência que vale para a página inteira
export function veste() { const a = ler(), h = document.documentElement; h.dataset.letra = a.letra; h.classList.toggle('calmo', a.calmo); h.classList.toggle('contraste', a.contraste); h.classList.toggle('semsom', a.semsom); }
