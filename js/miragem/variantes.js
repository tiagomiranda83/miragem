// Cada pessoa com o seu caso: a edição da missão (título, conversa e peças, em dados/edicoes.js), a peça roubada, o tamanho
// da viagem e uma complicação a mais saem de um sorteio. O que é da história (o atlas, o guarda-chuva) não muda de nome: nesses,
// a surpresa é a segunda peça, que a quadrilha levou de passagem na primeira cidade.
import { AGENCIA, GANGUE, dados } from './caso.js?v=0e29fbf5';
import { DESDE, LEVES } from './complica.js?v=0e29fbf5';
import { EDICOES } from '../dados/edicoes.js?v=0e29fbf5';
import { BRIGA, CAPITULOS, POOL } from './campanha.js?v=0e29fbf5';

// capítulo: [o que trocar na abertura, [[como fica na abertura, nome da peça, fecho (se muda)], ...]]
// o jeito original é sempre o primeiro sorteio possível, e não precisa estar aqui
const o = (...l) => l.map((t) => [t, t]);
export const VARIA = {
  chaparadois: ['a xícara da rainha', o('o bule do czar', 'a colher de ouro do marajá', 'o açucareiro da duquesa', 'a bandeja do sultão', 'o pote de biscoitos do imperador')],
  festa: ['', o('o boneco gigante do carnaval', 'a zabumba do mestre', 'a coroa do rei do congado', 'o boi da festa, com fita e tudo', 'o chapéu de fitas do reisado')],
  junina: ['a coroa do casal de noivos', o('o buquê da noiva', 'o chapéu do marcador da quadrilha', 'a bandeira de São João', 'o bolo de milho campeão', 'a sanfona do trio')],
  doisrumos: ['o raio de Zeus da vitrine', [['o tridente de Poseidon da vitrine', 'o tridente de Poseidon', 'O tridente era um garfo de churrasco'], ['a lira de Apolo da vitrine', 'a lira de Apolo', 'A lira era um cabide com elásticos'], ['o escudo de Atena da vitrine', 'o escudo de Atena', 'O escudo era uma tampa de panela'], ['o elmo de Hades da vitrine', 'o elmo de Hades', 'O elmo era um escorredor de macarrão'], ['as sandálias de Hermes da vitrine', 'as sandálias de Hermes', 'As sandálias eram chinelos com penas coladas']], 'O raio era uma lâmpada fluorescente'],
  numerotres: ['', o('o quadro que ninguém deu falta', 'o vaso que ninguém deu falta', 'a tapeçaria que ninguém deu falta', 'a estátua que ninguém deu falta')],
  pirataseco: ['a âncora de ouro de um museu', [['o sino de bordo de um museu', 'o sino de bordo do museu'], ['a luneta do capitão de um museu', 'a luneta do capitão'], ['o astrolábio de prata de um museu', 'o astrolábio de prata'], ['o baú do almirante de um museu', 'o baú do almirante'], ['a figura de proa de um museu', 'a figura de proa do museu']]],
  motim: ['o leme do navio', [['a vela grande do navio', 'a vela grande do navio pirata', 'O navio ficou sem vela'], ['a âncora do navio', 'a âncora do navio pirata', 'O navio ficou sem âncora'], ['os remos do navio', 'os remos do navio pirata', 'O navio ficou sem remo'], ['a bússola do navio', 'a bússola do navio pirata', 'O navio ficou sem bússola']], 'O navio ficou sem leme'],
  nuvem: ['o primeiro telefone celular do museu, que pesa um quilo e não cabe no bolso', [
    ['o primeiro videogame do museu, que é enorme e só tem um botão', 'o primeiro videogame do museu', 'O videogame ainda funcionava. A delegacia inteira quis jogar, e ninguém passou da primeira fase.'],
    ['o robô mais antigo do museu, que só sabe andar para a frente', 'o robô mais antigo do museu', 'O robô ainda funcionava. Saiu andando para a frente e pediu desculpas a uma viatura.'],
    ['o primeiro relógio digital do museu, que apita de hora em hora', 'o primeiro relógio digital do museu', 'O relógio ainda funcionava. Apitou na delegacia às três, às quatro e às cinco.'],
    ['o primeiro computador do museu, que ocupa um carrinho de mudança', 'o primeiro computador do museu', 'O computador ainda funcionava. Quer dizer, continua ligando até hoje. Falta pouco.'],
  ], 'O celular antigo ainda funcionava. Tocou na delegacia: era a mãe de um deles, perguntando se ele tinha almoçado.'],
  manchete: ['', o('o troféu do carnaval', 'a chave da cidade', 'o apito do mestre de bateria', 'a partitura do hino do clube')],
  respeitavel: ['o cofre no número', [['a máquina de contar moedas no número', 'a máquina de contar moedas'], ['o retrato do fundador no número', 'o retrato do fundador do banco'], ['o relógio da parede no número', 'o relógio de parede do banco'], ['a porta giratória no número', 'a porta giratória do banco']]],
  promocao: ['', o('o gravador com as provas', 'as fotos da reunião secreta', 'o livro de visitas da filial', 'a gaveta inteira das provas')],
  caravanas: ['o samovar do czar', o('o tapete do xá', 'a sela de prata do cã', 'a tigela de jade do imperador', 'o alaúde do poeta', 'a lâmpada do mercador')],
  casamento: ['as alianças de um museu inteiro', [['os leques de um museu inteiro', 'os leques do museu'], ['as coroas de um museu inteiro', 'as coroas do museu'], ['os relógios de bolso de um museu inteiro', 'os relógios de bolso do museu'], ['as caixinhas de música de um museu inteiro', 'as caixinhas de música do museu']]],
  podetudo: ['', o('o globo da Escola de Agentes', 'o quadro-negro da Escola de Agentes', 'a lupa gigante da Escola de Agentes', 'o pinguim de pelúcia da Escola de Agentes')],
  trio: ['a aparelhagem inteira de um trio elétrico', [['todas as guitarras de um festival', 'as guitarras do festival'], ['a bateria inteira de uma escola de samba', 'a bateria da escola de samba'], ['todos os microfones de uma turnê', 'os microfones da turnê'], ['o piano de cauda de uma orquestra, sem as rodinhas', 'o piano de cauda da orquestra']]],
  fagulha: ['', o('o botão de desligar da Fagulha', 'o diário da Fagulha', 'a senha da Fagulha', 'o certificado de garantia da Fagulha')],
  quarteto: ['', o('as quatro tubas da banda', 'os quatro tambores do desfile', 'as quatro harpas do palácio', 'os quatro sinos da torre')],
  reuniao: ['', o('a lista de sócios do Clube do Pode-Tudo', 'o hino do Clube do Pode-Tudo, em disco', 'o cofrinho do Clube do Pode-Tudo', 'o crachá de presidente do Clube do Pode-Tudo')],
  vagalume: ['', o('a colher de pau da Vaga-Lume', 'o avental da Vaga-Lume', 'a lanterna da Vaga-Lume', 'a fôrma de pudim da Vaga-Lume')],
};
const LETRA = 'bcdefgh';
// toda variação é uma peça do museu, com pedestal próprio: [id, capítulo, nome]
export const pecas = () => [...Object.entries(VARIA).flatMap(([id, [, l]]) => l.map((x, i) => [`_${id}${LETRA[i]}`, id, x[1]])), ...Object.entries(EDICOES).flatMap(([id, l]) => l.flatMap((E, k) => (E[3] || []).map((t, i) => [`_${id}x${LETRA[k]}${LETRA[i]}`, id, t, E[0]])))];

// ---------- edições ----------
export const quantasEd = (C) => 1 + (EDICOES[C?.id]?.length || 0);
// a missão na edição `ed` = { i: qual, p: que peça }. O que não muda continua o do capítulo
export function edita(C, ed) {
  const E = ed?.i ? EDICOES[C?.id]?.[ed.i - 1] : null; if (!E) return C; const [t, abre, fecha, l, mais] = E, { duble, ...x } = mais || {}, tesouro = l ? l[ed.p % l.length] : C.tesouro;
  const poe = (s) => (tesouro ? s.replaceAll('{peca}', tesouro) : s), nova = { ...C, t, abre: poe(abre), fecha: poe(fecha), ...(tesouro && { tesouro }), ...x };
  if (duble) { nova.chefao = C.culpado; nova.fogeC = duble === 'foge'; delete nova.culpado; delete nova.foge; } return nova;
}
// quem foi preso entra na última fala
const nomeia = (C, v) => (/\{quem\}/.test(C.fecha) ? { ...C, fecha: C.fecha.replaceAll('{quem}', ((C.obj === 'traidor' ? AGENCIA : GANGUE)[v.culpado] || { nome: 'quem fugia' }).nome) } : C);

// o texto do capítulo com a peça desta pessoa
export const contada = (C, v) => nomeia(v.ed?.i ? edita(C, v.ed) : capitulo(C, v.vari), v);
export function capitulo(C, i) {
  const V = VARIA[C?.id], x = V?.[1][i - 1]; if (!x) return C;
  return { ...C, tesouro: x[1], abre: V[0] ? C.abre.replace(V[0], x[0]) : C.abre, fecha: V[2] && x[2] ? C.fecha.replace(V[2], x[2]) : C.fecha };
}

// em que capítulo cada complicação é ensinada: a surpresa só usa o que a pessoa já viu na história
const ENSINA = {}; CAPITULOS.forEach((c, i) => { for (const r of c.novo || []) ENSINA[r] ??= i; }); ENSINA.persegue ??= ENSINA.omite;
for (const r in DESDE) ENSINA[r] = CAPITULOS.findIndex((c) => c.temp === DESDE[r]); // estas se explicam sozinhas, na primeira vez
const SERVE = ['cena', 'omite', 'persegue', 'anonimo', 'cifra', 'mentira', 'caca', 'protocolo', 'mentora', ...LEVES];
const combina = (x, tem) => !tem.includes(x) && !BRIGA.some((b) => b.includes(x) && tem.some((y) => b.includes(y)));

// cfg do capítulo → { cfg, i, extra, tambem }
export function sorteia(cfg, semente, pos, ed) {
  const R = dados(`${semente}v`), V = ed?.i ? null : VARIA[cfg.id], i = V ? R.ate(V[1].length + 1) : 0, tem = cfg.reg || []; let novo = i ? { ...cfg, tesouro: V[1][i - 1][1] } : { ...cfg }, extra = null;
  // a viagem pode ter uma cidade a mais ou a menos. Nos primeiros casos e nos bandos, o tamanho é o da história
  const solto = cfg.temp > 0 && ['prender', 'autenticar'].includes(cfg.obj) && !tem.includes('bando') && !cfg.novo;
  if (solto && cfg.passos > 4) { const n = cfg.passos + R.um([-1, 0, 0, 1]); novo.passos = Math.min(8, Math.max(tem.some((x) => ['peruca', 'conflito'].includes(x)) ? 5 : 4, n)); }
  // e uma complicação conhecida que não está na história deste capítulo
  if (solto && tem.length < 4 && R.n() < 0.8) { const l = SERVE.filter((x) => POOL[cfg.obj].includes(x) && ENSINA[x] < pos && combina(x, tem) && !(x === 'mentora' && (cfg.voz || tem.includes('anonimo') || tem.includes('armadilha'))) && !(x === 'mentira' && cfg.sempre)); if (l.length) { extra = R.um(l); novo.reg = [...tem, extra]; novo.folga = cfg.folga + 0.05;
    // da quinta temporada em diante, às vezes entra mais uma, das pequenas
    const l2 = LEVES.filter((x) => x !== extra && POOL[cfg.obj].includes(x) && ENSINA[x] < pos && combina(x, novo.reg)); if (cfg.temp > 3 && novo.reg.length < 5 && l2.length && R.n() < 0.3) novo.reg = [...novo.reg, R.um(l2)]; } }
  return { cfg: novo, i, extra, tambem: !!cfg.tesouro && !V && !EDICOES[cfg.id]?.[(ed?.i || 0) - 1]?.[3] && cfg.obj === 'prender' };
}
// o número na capa da pasta: duas pessoas no mesmo capítulo veem números diferentes
export const pasta = (semente) => { const n = 1000 + dados(`${semente}pasta`).ate(899000); return n.toLocaleString('pt-BR').replace(/,/g, '.'); };
