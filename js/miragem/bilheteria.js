// Bilheteria: que filme passa em cada momento, com que elenco e em que estilo. Um filme é um bilhete pequeno, que cabe
// na carreira: { g: a prateleira, k: o roteiro, e: o estilo, q: quem, cid, t: a peça, s: semente, h: hora, todos }.
// `roteiro(b)` vira filme; `sorteia` escolhe sem repetir o que passou há pouco. Quem perdeu um acha na Cinemateca.
import { LUGAR, noLugar } from './imaginario.js?v=0e29fbf5';
import { GANGUE, dados, horaDe, primeiro, quando } from './caso.js?v=0e29fbf5';
import { BANDOS, bandoDe } from './bandos.js?v=0e29fbf5';
import { ELENCO } from './arte.js?v=0e29fbf5';
import { CAPITULOS, TEMPORADAS, jogado } from './campanha.js?v=0e29fbf5';
import { REGIOES } from './mundo.js?v=0e29fbf5';
import { DO_PAIS } from './escola.js?v=0e29fbf5';
import { desenho } from './museu.js?v=0e29fbf5';
import { ESTILOS, GIRO, ator } from './estudio.js?v=0e29fbf5';
import { LENDAS } from '../dados/lendas.js?v=0e29fbf5';
import { figura } from './mitos.js?v=0e29fbf5';
import { BANDO, FOGE, MARCO, PEGO, RESGATE, VOLTA } from './cinema.js?v=0e29fbf5';
import { DISFARCE, GRAU, MARCA, RACHA, TRAICAO, UNIAO } from './cinema3.js?v=0e29fbf5';
import { FAMILIAS } from './patentes.js?v=0e29fbf5';
import { TEMA, TITULO_T } from './temas.js?v=0e29fbf5';
import { ABERTA, CREDITOS, ENTRE, TITULO4, TRAILER, VIRADA } from './cinema4.js?v=0e29fbf5';
import { liga } from './ajustes.js?v=0e29fbf5';
import { ENTRE5, FOGE5, PEGO5, TITULO5, VOLTA5 } from './cinema5.js?v=0e29fbf5';
import { ABRE, ADEUS, FECHO, INTER, cartaz, despede, formatura, objetivos } from './cinema2.js?v=0e29fbf5';

Object.assign(PEGO, PEGO5); Object.assign(FOGE, FOGE5); Object.assign(VOLTA, VOLTA5); Object.assign(ENTRE, ENTRE5); // a quinta bobina entra nas mesmas prateleiras
export const PRATELEIRAS = { PEGO, FOGE, RESGATE, VOLTA, BANDO, RACHA, UNIAO, TRAICAO, MARCO, FECHO, VIRADA, ABERTA };
const TITULO = {
  ...TITULO4,
  PEGO: { cisne: 'Fuga a pedal', estatua: 'O homem de gesso', varal: 'Roupa suja', esteira: 'Bagagem extraviada', giratoria: 'A porta que não acabava', balao: 'Ventos contrários', cavalo: 'Meio cavalo', sorvete: 'Dois de morango', rolante: 'Devagar, quase parando', canhao: 'O homem-bala', karaoke: 'Bis!', cachorros: 'Cão que ladra pede mais', passaporte: 'Próximo!', vagonete: 'Fim da linha', labirinto: 'Primeira à esquerda', sombrinha: 'Com vento a favor', rede: 'O peixe graúdo', surpresa: 'Festa surpresa', tapete: 'Enrolado', elevador: 'Todos os andares', cheiro: 'Alô, mãe?', trator: 'O espantalho' },
  FOGE: { mar: 'Dois quilômetros por hora', submarino: 'O pato que mergulhava', baloes: 'Todos, por favor', buraco: 'O terceiro passo', magica: 'O último truque', floricultura: 'Girassol', fantasiado: 'Baile de farda' },
  RESGATE: { ima: 'Atração', cisnes: 'A esquadra', desfile: 'Alegoria', troca: 'Peguei!', palhacos: 'Cabem mais onze' },
  VOLTA: { guindaste: 'De cabeça para baixo', pano: 'Embaixo do pano', correio: 'Plástico-bolha', tesoura: 'A fita', coral: 'O sétimo cantor', revezamento: 'De mão em mão', barquinho: 'Comissão em peixe', drone: 'Entrega pelo ar', abraco: 'Boa-noite, pedestal', lenda: 'Visita ilustre' },
  BANDO: { foto: 'A foto oficial', conga: 'O trenzinho', banco: 'No banco de trás' },
  RACHA: { portas: 'No três', mapa: 'O pedaço de cada um', lanche: 'O último pedaço de bolo' }, UNIAO: { mudanca: 'Cabe mais um bando', camisa: 'A camisa do time' }, TRAICAO: { cadeira: 'A cadeira vazia', placa: 'Eu avisei' },
  MARCO: { fuga: 'A grande fuga', boris: 'O Número 4 vai ao mar', miragem: 'A Número 1', florindo: 'O original', ninguem: 'Alguém', avesso: '.ossevA O', brandao: 'O bigode do Comissário', valdo: 'A filial que não existe', clube: 'Última reunião do Clube', atlas: 'Para quem vier depois' },
  FECHO: { dolores: 'Trezentas perucas', espelho: 'Bilhete no espelho', ultima: 'A última página', cofre: 'O cofre', qg: 'O décimo botão' },
};
for (const g in TITULO5) Object.assign(TITULO[g], TITULO5[g]); TITULO.PEGO.estatua = 'De gesso'; TITULO.PEGO.canhao = 'Saída rápida';
// o que fecha cada temporada, pelo capítulo que acaba de ser resolvido
export const DO_CAPITULO = { perucas: ['FECHO', 'dolores'], prestativo: ['RESGATE', 'troca'], dobro: ['RESGATE', 'palhacos'], numeroquatro: ['MARCO', 'boris'], espelho: ['FECHO', 'espelho'], numerotres: ['MARCO', 'florindo'], numerodois: ['MARCO', 'ninguem'], olhos: ['MARCO', 'miragem'], ab: ['MARCO', 'brandao'], promocao: ['MARCO', 'valdo'], oavesso: ['MARCO', 'avesso'], ultima: ['FECHO', 'ultima'], reuniao: ['MARCO', 'clube'], depois: ['MARCO', 'atlas'] };
const maiu = (s) => s[0].toUpperCase() + s.slice(1);
export { primeiro };
const lim = (s, n) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);
function elenco(b) {
  const p = GANGUE[b.q] || GANGUE[0], c = LUGAR[b.cid] || LUGAR.paris, todos = b.g === 'RACHA' ? Array.from({ length: b.n || 2 }, (_, i) => ({ ...DISFARCE, pele: [2, 4, 1, 3][i], roupa: ['#3a3148', '#5a3a4a', '#2f4a5a', '#4a4a2f'][i] })) : (b.todos || [b.q ?? 0]).map((i) => GANGUE[i]), t = b.t || 'a peça';
  const z = { p, n: primeiro(p), o: p.ele ? 'o' : 'a', cidade: c.nome, em: noLugar.em(c), Em: maiu(noLugar.em(c)), para: noLugar.para(c), t, T: maiu(t), s: b.s || 0, peca: desenho(t), todos, oBando: { 2: 'a dupla', 3: 'o trio', 4: 'o quarteto' }[todos.length] || 'a turma', doBando: { 2: 'da dupla', 3: 'do trio', 4: 'do quarteto' }[todos.length] || 'da turma', lugar: (i) => 400 + (i - (todos.length - 1) / 2) * (todos.length > 3 ? 150 : 170) };
  const nb = (id, q) => BANDOS.find((x) => x.id === id) || bandoDe(q); z.ba = nb(b.ba, p); z.bb = nb(b.bb, p); z.anfitria = GANGUE[b.anf] || GANGUE[0];
  z.lenda = LENDAS[c.id] ? { mito: LENDAS[c.id].mito, ...figura(c.id) } : null; z.A = (acao, x) => ator(p, { acao, ...x }); z.ator = (q, acao, x) => ator(q || GANGUE[0], { acao, ...x }); z.g = (i) => GANGUE[i]; z.e = (k) => ELENCO[k]; z.desenho = (i) => desenho(['o sino', 'a coroa', 'o vaso', 'a máscara', 'a chave', 'a tocha'][i % 6]); return z;
}
const titulo0 = (b) => (b.g === 'ENTRE' ? ENTRE[b.k][1] : b.g === 'TRAILER' ? 'Rastro da Miragem, o trailer' : b.g === 'CREDITOS' ? 'Créditos' : b.g === 'ABRE' ? TEMPORADAS[b.k].nome : b.g === 'INTER' ? `Adeus, Escola ${DO_PAIS[b.k]}` : b.g === 'GRAU' ? `Formatura: ${FAMILIAS[+b.k + 1][0]}` : b.g === 'MARCA' ? marca(b.k)[0] : b.g === 'TEMA' ? TITULO_T(b.k) : TITULO[b.g]?.[b.k] || 'Filme');
const marca = (k) => { const [a, v] = k.split('.'); return MARCA[a][v]; };
const moldura = (b, z) => ({ cid: b.cid, h: b.h ?? 15, s: b.s || 0, hora: b.hora || quando(32 + ((b.s || 0) * 7) % 60), lugar: z.cidade, giro: !!b.e, curto: ['MARCA', 'TEMA', 'GRAU'].includes(b.g) ? 'Você' : b.g === 'VOLTA' ? 'A peça' : b.todos ? 'A turma' : b.e ? lim(z.n, 13) : 'Você', faixa: !b.e ? `EDIÇÃO EXTRA: ${titulo0(b)}. A Agência comenta amanhã. Previsão do tempo: depois do comercial. Receita de bolo: depois da previsão.` : b.g === 'VOLTA' ? `URGENTE: ${z.T} volta para casa. Vigia nega ter dormido. Previsão do tempo: depois do comercial.` : b.todos ? `URGENTE: ${z.oBando} sob custódia. Discutem quem teve a ideia. Trânsito lento perto da delegacia. Previsão do tempo: depois do comercial.` : `URGENTE: ${z.p.nome} em fuga. ${z.T} no centro da confusão. Trânsito lento por causa de um pedalinho. Previsão do tempo: depois do comercial.` });
export function roteiro(b) {
  const z = elenco(b), m = moldura(b, z), id = `${b.g}${b.k}${b.e || ''}${b.s || 0}`;
  if (b.g === 'ABRE') {
    const S = TEMPORADAS[b.k], A = ABRE[b.k], caps = CAPITULOS.filter((c) => c.temp === b.k).length, cor = { t2: '#e0b94a', t3: '#a98be0', sol: '#ff9aa8', t5: '#7fbf8f', t4: '#6fa8dc', t6: '#ff8a9a' }[S.cor] || '#e0b94a', onde = REGIOES[S.regiao].nome;
    return { titulo: `Temporada ${b.k + 1}: ${S.nome}`, id, m: { ...m, cid: S.heroi, h: 18 }, l: [{ e: 'normal', faz: () => cartaz(b.k + 1, S.nome, cor), txt: A[2] }, { e: A[0], faz: () => A[1](z), txt: A[3] }, { e: 'normal', faz: () => objetivos([['🗂️', [`${caps} casos`, 'para resolver']], ['🧵', ['Achar a base', 'da quadrilha']], b.k % 2 ? ['🔐', ['Abrir o cofre', 'das duas bases']] : ['🎓', ['Intercâmbio', 'em mais países']]]), txt: `No mural da Íris: ${onde}. Um objetivo por vez, sem pressa e sem prazo.` }] };
  }
  if (b.g === 'INTER') { const I = INTER[b.k]; return { titulo: `Adeus, Escola ${DO_PAIS[b.k]}`, id, m: { ...m, h: 17 }, l: [{ e: 'normal', faz: () => formatura(z), txt: I[1] }, { e: I[0], faz: () => I[3](z), txt: I[2] }, { e: 'normal', h: 18, faz: () => despede(z), txt: ADEUS[b.k] }] }; }
  if (b.g === 'ENTRE') return { titulo: `Enquanto isso: ${ENTRE[b.k][1].toLowerCase().replace('téo', 'Téo').replace('íris', 'Íris').replace('faísca', 'Faísca').replace('olimpo', 'Olimpo').replace('avesso', 'Avesso').replace('meia-noite', 'Meia-Noite').replace('agência', 'Agência').replace('vitinho', 'Vitinho').replace('kenji', 'Kenji').replace('madame', 'Madame').replace('regador', 'Regador')}`, id, m, l: ENTRE[b.k][2](z).map(([faz, txt], i) => ({ e: i ? 'normal' : 'quadrinho', faz, txt })) };
  if (b.g === 'TRAILER' || b.g === 'CREDITOS') return { titulo: titulo0(b), id, m, l: (b.g === 'TRAILER' ? TRAILER : CREDITOS)(z).map(([faz, txt, e]) => ({ e: e || 'normal', faz, txt })) };
  const f = b.g === 'GRAU' ? GRAU(+b.k) : b.g === 'MARCA' ? marca(b.k)[1] : b.g === 'TEMA' ? TEMA(b.k) : PRATELEIRAS[b.g]?.[b.k]; if (!f) return null;
  return { titulo: titulo0(b), id, giro: !!b.e, m, l: f(z).map(([faz, txt, e]) => ({ e: b.e || e || 'normal', faz, txt })) };
}
// ---------- a escolha: nem o roteiro nem o estilo de há pouco ----------
const fila = (l, usados, R) => { const conta = (x) => usados.lastIndexOf(x), l2 = R.mistura(l); return l2.sort((a, b) => conta(a) - conta(b)).slice(0, Math.max(1, Math.ceil(l.length / 4))); };
export function sorteia(car, g, R, b = {}, so) {
  const ja = (car.cine || []).map((x) => `${x.g}.${x.k}`), es = (car.cine || []).map((x) => x.e).filter(Boolean), ks = (so || Object.keys(PRATELEIRAS[g])).map((k) => `${g}.${k}`);
  return { g, k: R.um(fila(ks, ja, R)).split('.')[1], e: R.um(fila(GIRO, es, R)), s: R.ate(900), ...b };
}
export const guarda = (car, bs) => { car.cine = [...(car.cine || []), ...bs].slice(-40); car.telas = { ...(car.telas || {}) }; for (const b of bs) { const k = `${b.g}.${b.k}`; car.telas[k] = (car.telas[k] || 0) + 1; } };
// o que passa quando um caso acaba bem. `era`: o capítulo já tinha sido resolvido antes
export function aoFim(v, car, C, { era, fechou, ali, grau, temas }) {
  if (v.aula != null || !v.meu || v.time) return []; const R = dados(`${v.n}k${car.casos}`), prende = v.obj === 'prender', fim = C?.id === 'depois' && !era ? [{ g: 'CREDITOS', k: 'fim', cid: 'salvador', h: 19, s: 1 }] : [];
  if (v.meu !== 'ok') { const q = prende ? v.culpado : v.aberto?.q; return [...(q != null && q >= 0 && !v.bando ? [sorteia(car, 'ABERTA', R, { cid: v.cid, t: v.tesouro, h: horaDe(v.t), q })] : []), ...fim]; }
  const b = { cid: v.virou?.cid || v.cid, t: v.tesouro, h: horaDe(v.t), ...(prende && { q: v.culpado }) }, D = C && !C.amigo && !era ? DO_CAPITULO[C.id] : null, l = [], novo = (g, k, x) => ({ g, k, s: R.ate(900), ...b, ...x });
  if (v.virou) l.push(sorteia(car, 'VIRADA', R, { ...b, q: prende ? v.culpado : v.virou.q }));
  if (D) l.push(D[0] === 'RESGATE' ? sorteia(car, 'RESGATE', R, b, [D[1]]) : novo(D[0], D[1]));
  else if (v.virou) { /* o filme da virada já passou */ } else if (v.bando?.jeito) { // quem foi preso aparece junto; quem sumiu ganha a própria fuga
    const P = v.bando.presos, F = v.bando.todos.filter((q) => !P.includes(q)); if (!F.includes(v.bando.peca)) l.push(P.length > 1 ? sorteia(car, 'BANDO', R, { ...b, todos: P }) : sorteia(car, 'PEGO', R, { ...b, q: P[0] })); if (F.length) l.push(sorteia(car, 'FOGE', R, { ...b, q: F.includes(v.bando.peca) ? v.bando.peca : F[0] }));
  } else if (v.bando) l.push(sorteia(car, 'BANDO', R, { ...b, todos: v.bando.todos })); else if (v.escapou) l.push(v.escapou === 'bando' ? sorteia(car, 'RESGATE', R, b, [C?.leva || 'ima']) : sorteia(car, 'FOGE', R, b));
  else if (prende && (v.fugiu || R.n() < 0.72)) l.push(sorteia(car, 'PEGO', R, b)); else if (v.obj !== 'traidor') l.push(sorteia(car, 'VOLTA', R, b));
  if (C?.id === 'oavesso' && !era) l.push(novo('MARCO', 'fuga')); if (fechou) l.push(novo('INTER', v.inter.iso));
  if (ali) { const { g, ...x } = ali; l.push(sorteia(car, g, R, { cid: v.cid, h: 20, ...x })); } for (const k of grau || []) l.push({ g: 'GRAU', k: String(k), cid: TEMPORADAS[k].heroi, h: 18, s: k }); for (const k of temas || []) l.push({ g: 'TEMA', k, cid: v.cid, h: 16, s: R.ate(900) }); return [...l, ...fim];
}
// entre um caso e outro: uma cena curta da Agência ou do esconderijo, que a pessoa ainda não viu
export function entreato(car, temp) { const ja = car.telas || {}, l = Object.keys(ENTRE).filter((k) => ENTRE[k][0] <= temp && !ja[`ENTRE.${k}`]), R = dados(`e${car.casos}${Object.keys(ja).length}`); return l.length ? { g: 'ENTRE', k: R.um(l), cid: TEMPORADAS[temp].heroi, h: 15, s: R.ate(900) } : null; }
export const trailer = () => ({ g: 'TRAILER', k: 'um', cid: 'paris', h: 17, s: 5 });
export const ENTREATOS = Object.keys(ENTRE);
export const TEMAS = TEMA.ids;
export const especial = (b) => ['MARCO', 'FECHO', 'ABRE', 'INTER', 'RESGATE', 'GRAU', 'TEMA', 'UNIAO', 'TRAICAO', 'VIRADA', 'ENTRE', 'CREDITOS'].includes(b.g);
// a abertura de uma temporada, na primeira vez em que se entra nela
export const abertura = (k) => ({ g: 'ABRE', k, cid: TEMPORADAS[k].heroi, h: 18, s: k * 7 + 3 });
// filmes que a pessoa já merece e ainda não viu: quem jogava antes de haver cinema não perde nada
export function estreias(car) {
  const t = car.telas || {}, l = [], poe = (b) => { if (!t[`${b.g}.${b.k}`]) l.push(b); };
  TEMPORADAS.forEach((S, k) => { const caps = CAPITULOS.filter((c) => c.temp === k); if (caps.some((c) => jogado(car, c.id))) poe(abertura(k)); for (const c of caps) { const D = car.est[c.id] && DO_CAPITULO[c.id]; if (D && D[0] !== 'RESGATE') { poe({ g: D[0], k: D[1], cid: S.heroi, t: c.tesouro, q: c.culpado, h: 16, s: k }); if (c.id === 'oavesso') poe({ g: 'MARCO', k: 'fuga', cid: S.heroi, h: 20, s: k }); } } });
  for (const k of car.dipl || []) poe({ g: 'GRAU', k: String(k), cid: TEMPORADAS[k].heroi, h: 18, s: k });
  for (const iso in car.inter || {}) if (car.inter[iso].every((x) => x) && INTER[iso]) poe({ g: 'INTER', k: iso, cid: CAPITULOS.length && TEMPORADAS[0].heroi, h: 17, s: 1 }); return l;
}
export const titulo = (b) => roteiro(b)?.titulo || '';
export const estilo = (b) => (b.e ? ESTILOS[b.e].nome : 'Produção especial');
export const TOTAL = Object.values(PRATELEIRAS).reduce((a, x) => a + Object.keys(x).length, 0) + ABRE.length + Object.keys(ENTRE).length + 2 + Object.keys(INTER).length + 12 + Object.values(MARCA).reduce((a, x) => a + Object.keys(x).length, 0) + TEMA.ids.length;
const ICONE = { PEGO: '🚓', FOGE: '💨', RESGATE: '🚁', VOLTA: '🏺', BANDO: '👥', MARCO: '⭐', FECHO: '⭐', ABRE: '🎬', INTER: '🎓', RACHA: '🕸️', UNIAO: '🤝', TRAICAO: '🗡️', GRAU: '🎓', MARCA: '🎩', TEMA: '🌍', VIRADA: '📱', ABERTA: '💨', ENTRE: '☕', TRAILER: '🎬', CREDITOS: '🎞️' };
const ALAS = [['todos', 'Todos'], ['especiais', 'Especiais'], ['capturas', 'Prisões'], ['fugas', 'Fugas'], ['voltas', 'Devoluções'], ['entreatos', 'Entreatos']];
const ALA = { PEGO: 'capturas', BANDO: 'capturas', FOGE: 'fugas', RESGATE: 'fugas', VOLTA: 'voltas', RACHA: 'fugas', MARCA: 'fugas', VIRADA: 'capturas', ABERTA: 'fugas', ENTRE: 'entreatos' };
// a Cinemateca, na estante: cada filme visto vira um cartaz, e dá para ver de novo
export function cinemateca(car, L, folhas) {
  const ult = new Map(); for (const b of car.cine || []) ult.set(`${b.g}.${b.k}`, b); const l = [...ult.values()].reverse(), ala = L.cineA || 'todos', ver = l.filter((b) => ala === 'todos' || (ALA[b.g] || 'especiais') === ala), n = Object.keys(car.telas || {}).length;
  const novos = estreias(car), cartaz1 = (b, k) => `<button data-a="cine" data-x="${encodeURIComponent(JSON.stringify(b))}" data-k="cz${k}${b.g}${b.k}" class="ct-${b.g}"><i>${ICONE[b.g]}</i><b>${titulo(b)}</b><small>${b.e ? estilo(b) : 'Produção especial'}</small>${GANGUE[b.q] && ['PEGO', 'FOGE', 'RESGATE'].includes(b.g) ? `<small>com ${GANGUE[b.q].nome}</small>` : ''}</button>`, estreia = novos.length ? `<h4>Em cartaz, e você ainda não viu</h4><div class="cartazesC">${novos.slice(0, 6).map((b) => cartaz1(b, 'n')).join('')}</div><h4>Já vistos</h4>` : '';
  const dia = new Date().getDate(), S = dados(`hoje${dia}${car.casos}`), um3 = car.selos?.length ? S.mistura(car.selos.filter((x) => LUGAR[x])).slice(0, 3) : [], passeio = um3.length && liga('umdia') ? `<h4>Um dia em…</h4><div class="cartazesC">${um3.map((x) => `<button data-a="filme" data-x="dia:${x}.${dia}" data-livre="1" data-k="ud${x}"><i>🌅</i><b>${maiu(noLugar.em(LUGAR[x]))}</b><small>Do nascer do sol à noite</small></button>`).join('')}</div><p class="miudo">Há um de cada cidade que você já visitou: toque nos carimbos do Passaporte.</p>` : '';
  if (!l.length) return estreia || passeio ? estreia.replace('<h4>Já vistos</h4>', '') + passeio : '<p>A tela está branca, e a pipoca, quente. O primeiro filme passa quando você prender alguém.</p>';
  return `${passeio}${estreia}<p>${n} de ${TOTAL} filmes vistos. Sem som e com legenda: dá para ver no ônibus.</p><p class="maravN">${ALAS.map(([k, t]) => `<button data-a="cineA" data-x="${k}" data-k="ci${k}" aria-pressed="${ala === k}">${t}</button>`).join('')}</p>${ver.length ? folhas(ver, 8, (y) => `<div class="cartazesC">${y.map((b) => cartaz1(b, '')).join('')}</div>`) : '<p>Nada nesta prateleira, por enquanto.</p>'}`;
}
export const bandoNome = (q) => bandoDe(GANGUE[q]).nome;
export { noLugar };
