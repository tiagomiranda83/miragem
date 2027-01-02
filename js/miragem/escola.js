// Pré-temporada: a Escola de Agentes. Missões curtas; cada uma acrescenta uma coisa só.
// Campos além dos de um capítulo: abas (as que já foram ensinadas), pronto (o mandado já vem
// assinado), semPrazo (sem relógio) e facil (todas as pistas são bandeiras).
import { LUGAR } from './imaginario.js?v=0e29fbf5';
import { ESCOLAS } from './mundo.js?v=0e29fbf5';
import { FATO, GANGUE, TRACOS } from './caso.js?v=0e29fbf5';
import { todas } from './falas.js?v=0e29fbf5';
import { LICOES } from '../dados/edicoes.js?v=0e29fbf5';

const m = (curso, sinal, t, aprende, tam, abas, abre, fecha, extra = {}) => ({ curso, sinal, t, aprende, obj: 'prender', regiao: 'brasil', reg: [], at: ['cabelo', 'paixao', 'veiculo', 'gosto'], elenco: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], folga: 2.2, tesouro: 'a mala de treino', abas, abre, fecha, [extra.obj === 'reunir' ? 'pecas' : 'passos']: tam, ...extra });
const A = ['cidade', 'mapa'], B = [...A, 'almanaque'], C = [...A, 'caderno', 'suspeitos', 'almanaque'];
export const ESCOLA = [
  m('Rastreio', '👣', 'Siga a bandeira', 'Conversar e viajar', 2, A, 'Bem-vindo à Escola de Agentes! O treino começa em casa, pelo Brasil. Um colega disfarçado fugiu com a mala de treino: pergunte por ele e vá atrás.', 'Viu só? Perguntar, viajar, encontrar. O resto é prática.', { pronto: true, semPrazo: true, facil: true }),
  m('Geografia', '📖', 'O livro que sabe tudo', 'Usar o Almanaque', 3, B, 'Nem toda pista é uma bandeira. Pode ser a comida, a festa, o apelido da cidade. Ninguém precisa decorar: está tudo no Almanaque.', 'Agente bom não é quem sabe tudo. É quem sabe onde procurar.', { pronto: true, semPrazo: true }),
  m('Investigação', '🔎', 'Quem é quem', 'Perguntar como a pessoa era e pedir o mandado', 3, C, 'Agora ninguém sabe quem fugiu. As testemunhas contam o caminho e reparam em mais duas coisas cada uma: escolha o que perguntar. Quando sobrar uma pessoa só, peça o mandado.', 'Sem mandado certo, a pessoa vai embora. Você não esqueceu, e é isso que conta.', { semPrazo: true }),
  m('Polícia', '⏱️', 'Contra o relógio', 'Cuidar do prazo', 3, C, 'Conversar gasta horas, viajar também, e à noite você dorme. Desta vez há hora para acabar.', 'Chegou a tempo! Nem sempre é preciso ouvir todo mundo.', { folga: 1.75 }),
  m('Espionagem', '🔐', 'Bilhete secreto', 'Decifrar códigos', 3, C, 'Espiões não falam: deixam bilhetes em código. Você tem tudo de que precisa para decifrar.', 'Código quebrado. Já dá para trocar bilhetes com a turma.', { reg: ['cifra'], folga: 2.4 }),
  m('Interrogatório', '🤥', 'Alguém está mentindo', 'Pegar uma mentira', 3, C, 'Uma das testemunhas não é da cidade e vai mandar você para o lado errado. Quem mente tropeça no básico.', 'Quem não conhece a festa da própria cidade não é de lá. Guarde esse truque.', { reg: ['mentira'], folga: 2.4, sempre: true }),
  m('Exploração', '🧩', 'Duas metades', 'Planejar a viagem', 2, C, 'Sem fuga desta vez: o mapa de treino foi partido em dois. As cartas dizem onde está cada metade.', 'Pensar antes de viajar poupa muita viagem.', { obj: 'reunir', folga: 2.4, tesouro: 'o mapa de treino' }),
  m('Formatura', '🎓', 'A prova final', 'Fazer tudo sem ajuda', 4, C, 'Agora é com você. Tem código, tem mentira e tem prazo. Se travar, peça ajuda, mas tente antes.', 'Parabéns, agente! Sua mesa no Quartel-General está pronta.', { reg: ['cifra', 'mentira'], folga: 1.9, sempre: true, calada: true }),
];
export const PAISES = [['br', 'Brasil'], ...ESCOLAS.map(([iso, n]) => [iso, n])]; // onde treinar: as mesmas oito lições, em outras cidades
export const DO_PAIS = { br: 'do Brasil', mx: 'do México', us: 'dos Estados Unidos', pt: 'de Portugal', gb: 'da Inglaterra', gr: 'da Grécia', ru: 'da Rússia', eg: 'do Egito', za: 'da África do Sul', in: 'da Índia', cn: 'da China', jp: 'do Japão', au: 'da Austrália' };
// quem recebe a turma em cada país: [nome, o que diz na primeira lição, o que diz na formatura]
export const TURMA = {
  mx: ['Dona Lupita', 'Bem-vindo à turma do México! Eu sou a Dona Lupita. A Escola pendurou um estandarte em cada cidade do treino. Um colega disfarçado fugiu com a mala: pergunte por ele e vá atrás.', '¡Órale! Formatura com mariachi e tudo. O chapéu é seu.'],
  pt: ['Mestre Baltasar', 'Ora viva! Sou o Mestre Baltasar, da turma de Portugal. Em cada cidade do treino há um estandarte da Escola. Um colega disfarçado fugiu com a mala: pergunte por ele e vá atrás.', 'Muito bem, pá! Hoje há pastel de nata para toda a gente.'],
  eg: ['Doutora Nadia', 'Ahlan! Sou a Doutora Nadia, da turma do Egito. A Escola pendurou um estandarte em cada cidade do treino. Um colega disfarçado fugiu com a mala: pergunte por ele e vá atrás.', 'Mabrouk! Seu nome entrou na parede da Escola. Em hieróglifo, para ficar chique.'],
  in: ['Professora Meera', 'Namastê! Sou a Professora Meera, da turma da Índia. Em cada cidade do treino há um estandarte da Escola. Um colega disfarçado fugiu com a mala: pergunte por ele e vá atrás.', 'Shabash! Isso quer dizer “muito bem”, e hoje é com você.'],
  jp: ['Professor Haru', 'Yōkoso! Sou o Professor Haru, da turma do Japão. A Escola pendurou um estandarte em cada cidade do treino. Um colega disfarçado fugiu com a mala: pergunte por ele e vá atrás.', 'Omedetō! O sino do templo tocou uma vez a mais por sua causa.'],
  us: ['Professora Joyce', 'Howdy! Sou a Professora Joyce, da turma dos Estados Unidos. A Escola pendurou um estandarte em cada cidade do treino. Um colega disfarçado fugiu com a mala: pergunte por ele e vá atrás.', 'Yes! Diploma, chapéu para o alto e rosquinha para todo mundo.'],
  gb: ['Sir Percival', 'Como vai? Sou Sir Percival, da turma da Inglaterra. A Escola pendurou um estandarte em cada cidade do treino. Um colega disfarçado fugiu com a mala: pergunte por ele e vá atrás.', 'Esplêndido. Eu diria até: nada mau. Vindo de mim, é muito.'],
  gr: ['Mestra Calíope', 'Yassas! Sou a Mestra Calíope, da turma da Grécia. A Escola pendurou um estandarte em cada cidade do treino. Um colega disfarçado fugiu com a mala: pergunte por ele e vá atrás.', 'Bravo! Aqui medalha é de folha, mas a sua não vai murchar.'],
  ru: ['Professora Galina', 'Privet! Sou a Professora Galina, da turma da Rússia. A Escola pendurou um estandarte em cada cidade do treino. Um colega disfarçado fugiu com a mala: pergunte por ele e vá atrás.', 'Molodets! Quer dizer “muito bem”. Eu só digo isso uma vez por ano.'],
  za: ['Professor Sizwe', 'Sawubona! Sou o Professor Sizwe, da turma da África do Sul. A Escola pendurou um estandarte em cada cidade do treino. Um colega disfarçado fugiu com a mala: pergunte por ele e vá atrás.', 'Halala! Hoje a turma inteira dança, e você vai na frente.'],
  cn: ['Mestra Lin', 'Ni hao! Sou a Mestra Lin, da turma da China. A Escola pendurou um estandarte em cada cidade do treino. Um colega disfarçado fugiu com a mala: pergunte por ele e vá atrás.', 'Hen hao! “Muito bom”, na minha língua. Ganhou um carimbo vermelho, dos grandes.'],
  au: ['Professor Bruce', 'G’day! Sou o Professor Bruce, da turma da Austrália. A Escola pendurou um estandarte em cada cidade do treino. Um colega disfarçado fugiu com a mala: pergunte por ele e vá atrás.', 'Good on ya! O canguru da escola quer apertar a sua mão. Cuidado.'],
};
export const PAIS = Object.fromEntries(PAISES.map(([iso, n]) => [iso, n]));
// a mesma lição em outro país: outras cidades, outra pessoa na porta da sala
// `ed`: qual das três conversas daquela lição (relojoeiro.js); a apresentação de quem recebe a turma continua
const naLicao = (i, pais) => (TURMA[pais] ? { ...ESCOLA[i], regiao: pais, pais, mestre: TURMA[pais][0], ...(i === 0 && { abre: TURMA[pais][1] }), ...(i === ESCOLA.length - 1 && { fecha: TURMA[pais][2] }) } : ESCOLA[i]);
export const QUANTAS_L = 3;
export function licao(i, pais, ed) {
  const E = naLicao(i, pais), x = ed?.i ? LICOES[i]?.[ed.i - 1] : null; if (!x) return E;
  const oi = i === 0 ? (TURMA[pais] ? TURMA[pais][1].split(/ (?:A Escola pendurou|Em cada cidade do treino)/)[0] : 'Bem-vindo à Escola de Agentes!') + ' ' : '';
  return { ...E, tesouro: x[0], abre: oi + x[1], ...(!(TURMA[pais] && i === ESCOLA.length - 1) && { fecha: x[2] }) };
}
export const naTurma = (car, pais) => (pais && pais !== 'br' ? Object.fromEntries(ESCOLA.map((_, i) => [i, car?.turmas?.[pais + i] || 0])) : car?.escola || {});
export const proximaAula = (car) => ESCOLA.findIndex((_, i) => !car?.escola?.[i]); // -1: já se formou
export const aulasFeitas = (car) => ESCOLA.filter((_, i) => car?.escola?.[i]).length;

// O que Íris diz agora, olhando só para o que a pessoa vê. Devolve [texto, botão que brilha].
export function conselho(v, L, aba) {
  const aqui = v.notas.filter((n) => n.cid === v.cid && n.k !== undefined), nome = (x) => LUGAR[x].nome, tem = (k) => ESCOLA[v.aula].abas.includes(k), vai = (k) => (aba === k ? null : `ab${k}`);
  if (v.obj === 'reunir') {
    if (aqui.some((n) => n.peca)) return [`Uma metade já é sua. Volte ao mapa e siga para a outra.`, vai('mapa')];
    const d = aqui.find((n) => n.em !== undefined); if (d) return [`Está nesta cidade! A testemunha viu onde esconderam.`, vai('cidade') || `l${v.lug.indexOf(d.em)}`];
    if (aqui.some((n) => n.nada)) return ['Aqui não tem nada. Uma conversa já basta para saber: confira as cartas de novo.', vai('mapa')];
    if (v.idas.length > 1) return ['Pergunte aos moradores se a metade está por aqui.', vai('cidade') || 'l'];
    return aba === 'mapa' ? ['Leia as duas cartas e descubra as cidades, com o Almanaque se precisar. Depois olhe as horas de viagem: por qual vale a pena começar?', null] : ['As duas cartas estão na aba Viajar. Nesta cidade não há nada para procurar.', 'abmapa'];
  }
  const mente = (n) => { const b = n.sobre ? v.notas.find((x) => x.cid === n.cid && x.k === n.k && !x.sobre) : n; return b.fato && !Object.values(FATO).some((f) => todas(f, LUGAR[b.cid]).includes(b.fato)); }, boas = v.notas.filter((n) => !mente(n)), tr = boas.filter((n) => n.a), cand = v.elenco.filter((i) => tr.every((n) => GANGUE[i][n.a] === n.v));
  const alguem = tem('suspeitos') && cand.length === 1, trocado = v.mandado !== null && tr.length && !cand.includes(v.mandado);
  const pede = () => (trocado ? ['Esse mandado não combina com todas as pistas. Confira e peça outro.', vai('suspeitos')] : aba === 'suspeitos' ? ['Toque em “Usar minhas pistas”. Quem não combina fica apagado: emita o mandado para quem sobrou.', L.f && Object.keys(L.f).length ? null : 'usa'] : ['Suas pistas já combinam com uma pessoa só. Abra Suspeitos e peça o mandado.', 'absuspeitos']);
  if (aqui.some((n) => n.perto)) return v.mandado === null || trocado ? (alguem || trocado ? pede() : ['A pessoa está aqui, mas você ainda não sabe quem é. Reveja suas pistas antes de seguir.', vai('caderno')]) : ['Está bem perto! Procure nos outros lugares desta cidade.', vai('cidade') || 'l'];
  if (aqui.some((n) => n.nada)) return [v.voos.length === 1 ? `Ninguém viu nada: cidade errada. E daqui só se sai por onde se entrou: volte para ${nome(v.voos[0][0])}.` : 'Ninguém viu nada: cidade errada. Acontece! Sua pista ainda vale: releia e siga direto para outra opção.', vai('mapa')];
  // o assunto que mais separa quem ainda pode ter sido, com alguém que já falou a verdade ou com gente nova
  const util = (a) => new Set(cand.map((i) => GANGUE[i][a])).size, quer = !v.rep ? null : aqui.filter((n) => !n.sobre && !mente(n) && (n.dest || n.cif)).flatMap((n) => { const j = v.lug.indexOf(n.k); return v.rep[j].filter((a) => util(a) > 1 && !aqui.some((x) => x.sobre === a && x.k === n.k)).map((a) => [a, j, n.k]); }).sort((a, b) => util(b[0]) - util(a[0]))[0];
  const ultima = v.sinal && v.idas.filter((x, i, l) => l.indexOf(x) === i).length >= v.total;
  if (ultima && alguem && (v.mandado === null || trocado)) return pede();
  if (!aqui.length) return [{ 0: v.idas.length > 1 ? 'Você está na pista certa! Continue perguntando.' : 'Toque em um lugar para conversar com quem trabalha lá.', 3: 'Cada conversa custa 2 horas. Comece por onde quiser e fique de olho na barra do prazo.' }[v.aula] || 'Comece conversando com alguém da cidade.', vai('cidade') || 'l'];
  const falsa = aqui.find(mente), n = aqui.at(-1), dest = aqui.find((x) => !mente(x) && (x.dest || x.cif)), falta = v.visto.length < v.lug.length, ditas = aqui.filter((x) => !x.sobre).length, meio = v.idas.filter((x, i, l) => l.indexOf(x) === i).length >= v.total - 1;
  if (v.reg.includes('mentira') && dest && ditas === 1) return ['Uma conversa só não basta: há alguém mentindo. Ouça mais uma pessoa e compare.', vai('cidade') || 'l'];
  if (falsa) return aba === 'almanaque' ? [`Abra ${nome(v.cid)}, a primeira da lista, e compare com o que cada testemunha disse da própria cidade.`, L.alm === v.cid ? null : `c${v.cid}`] : ['Duas pistas que não combinam? Cada testemunha falou da própria cidade. Confira no Almanaque quem errou, e não siga essa pessoa.', vai('almanaque')];
  if (!dest) return ['Ainda falta o caminho. Converse com mais alguém.', vai('cidade') || 'l'];
  const semCara = tem('suspeitos') && !alguem && (quer || falta) && (!aqui.some((x) => x.a) || (meio && cand.length > 1)), porCara = () => vai('cidade') || (quer ? (L.fala != null && v.notas[L.fala]?.k === quer[2] && v.notas[L.fala].cid === v.cid ? `q${quer[0]}` : `l${quer[1]}`) : 'l');
  if (n.cif && aba === 'cidade') return [{ cesar: 'Faça a conta do bilhete e gire a roda no + até esse número: o nome da cidade aparece ao lado.', espelho: 'Leia de trás para a frente, letra por letra.', vogais: 'Complete as vogais. O destino é uma das cidades da aba Viajar.' }[n.cif.t] + (semCara ? ' Depois, pergunte como a pessoa era.' : ''), semCara ? porCara() : n.cif.t === 'cesar' ? 'r+' : 'abmapa'];
  if (semCara) return [quer ? `${aqui.some((x) => x.a) ? 'Ainda sobra mais de uma pessoa.' : 'Você já sabe para onde ir. Agora, quem é?'} Esta testemunha reparou em ${v.rep[quer[1]].length === 2 ? 'duas' : 'três'} coisas. Pergunte “${TRACOS[quer[0]].p}”: é o que mais separa os suspeitos.` : 'Falta saber como a pessoa era. Converse com mais alguém: cada um reparou em coisas diferentes.', porCara()];
  if (alguem && v.mandado === null) return pede();
  if (v.aula === 0) return aba === 'mapa' ? [`A testemunha viu ${dest.dest.replace(/^.*?(?=bandeir)/, 'uma ')}. Qual destino tem essa bandeira?`, null] : ['Você já tem a pista. Leia a bandeira e abra Viajar.', 'abmapa'];
  if (aba === 'almanaque') return ['Os destinos que saem daqui vêm logo depois da sua cidade. Abra um por um e procure o que a testemunha disse.', null];
  if (aba === 'mapa') return v.aula === 3 ? ['Veja as horas de cada viagem e do prazo. Escolha pela pista, não pela distância.', null] : ['Não sabe qual é? Procure a pista no Almanaque.', 'abalmanaque'];
  return [v.aula === 3 ? 'Já dá para partir. Ouvir as outras pessoas custaria mais 2 horas cada.' : 'Boa pista! Descubra no Almanaque de que cidade ela fala, depois abra Viajar.', v.aula === 3 ? 'abmapa' : 'abalmanaque'];
}
