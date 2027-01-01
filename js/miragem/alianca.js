// O submundo se mexe: bando que encolhe se junta a outro, e de vez em quando alguém muda de lado. Acontece por causa do que
// a pessoa prendeu, nunca do nada, e é sempre contado: notícia no jornal, filme e uma linha no mural.
// `car.ali` = { d: { pessoa: bando novo }, h: [o que já aconteceu], u: em que caso foi o último }. A ficha passa a dizer o bando
// novo. Um caso começado leva o mapa consigo (`e.bd`), para todo mundo na sala ver a mesma coisa. Na grande fuga, tudo zera.
import { GANGUE, dados } from './caso.js?v=d7ba46c3';
import { BANDOS } from './bandos.js?v=d7ba46c3';

const BASE = GANGUE.map((s) => s.bando), FIXOS = ['Miragem', 'Avesso'], SOLTOS = ['por conta', 'lobo'];
export const base = (i) => BASE[i];
export const de = (car) => (car.ali ||= { d: {}, h: [], u: 0 });
// veste todo mundo com o bando de agora. Sem mapa, cada um com o de origem
let atual = ''; export function aplica(d) { const k = d ? JSON.stringify(d) : ''; if (k === atual) return; atual = k; GANGUE.forEach((s, i) => { s.bando = d?.[i] ?? BASE[i]; }); }
const B = (id) => BANDOS.find((b) => b.id === id), ESPERA = 4;
// depois de um caso resolvido: o que aconteceu no submundo, se aconteceu
export function anda(car, { era, abriu, temp }) {
  const A = de(car); if (abriu) { const tinha = Object.keys(A.d).length; A.d = {}; A.h = tinha ? [...A.h, { t: 'volta', c: car.casos }].slice(-30) : A.h; A.u = car.casos; return null; }
  if (era || temp < 2 || car.casos - A.u < ESPERA) return null;
  const R = dados(`ali${car.casos}${A.h.length}`), presos = new Set(car.cad?.l || []), agora = (i) => A.d[i] ?? BASE[i], todos = GANGUE.map((_, i) => i).filter((i) => GANGUE[i].num === undefined && i !== 7), do_ = (b) => todos.filter((i) => agora(i) === b), livres = (b) => do_(b).filter((i) => !presos.has(i));
  const ids = BANDOS.map((b) => b.id).filter((b) => !SOLTOS.includes(b)), vivos = ids.filter((b) => livres(b).length), poe = (x) => { A.h = [...A.h, { ...x, c: car.casos }].slice(-30); A.u = car.casos; return x; };
  // três na cadeia, e o grupo ficou pequeno para o próprio barulho: quem sobrou procura abrigo
  const caiu = ids.filter((b) => !FIXOS.includes(b) && livres(b).length && do_(b).length - livres(b).length >= 3 && !A.h.some((h) => h.t === 'uniao' && h.a === b)).sort((a, b) => livres(a).length / do_(a).length - livres(b).length / do_(b).length)[0];
  if (caiu) { const ops = vivos.filter((b) => b !== caiu).sort((a, b) => livres(b).length - livres(a).length).slice(0, 4), para = R.um(ops); if (para) { const l = livres(caiu); for (const i of l) A.d[i] = para; return poe({ t: 'uniao', a: caiu, b: para, q: l.slice(0, 2), m: R.um(do_(para).filter((i) => !l.includes(i) && !presos.has(i))) ?? l[0], n: l.length }); } }
  if (R.n() < 0.4) { const de_ = R.um(vivos.filter((b) => livres(b).length > 3)), para = de_ && R.um([...vivos.filter((b) => b !== de_), ...vivos.filter((b) => b !== de_), 'por conta']), q = de_ && R.um(livres(de_).filter((i) => A.d[i] === undefined)); if (q !== undefined && para && para !== de_) { A.d[q] = para; return poe({ t: 'traicao', a: de_, b: para, q: [q], m: R.um((livres(para).length > 1 ? livres(para) : todos).filter((i) => i !== q)), n: 1, z: R.um(livres(de_).filter((i) => i !== q)) }); } }
  return null;
}
// o bilhete do filme, para a bilheteria completar
export const filme = (x) => (x ? { g: x.t === 'uniao' ? 'UNIAO' : 'TRAICAO', q: x.q[0], todos: x.t === 'uniao' ? x.q : [x.q[0], ...(x.z !== undefined ? [x.z] : [])], anf: x.m, ba: x.a, bb: x.b } : null);
const N = (i) => GANGUE[i].nome;
export const conta = (x) => (x.t === 'volta' ? 'Na grande fuga, cada um voltou para o bando de origem. Houve abraços e cobranças.' : x.t === 'uniao' ? `${B(x.a).sinal} ${B(x.a).nome} encolheu tanto que se juntou a outro grupo: ${x.n > 1 ? `${x.n} pessoas passaram` : `${N(x.q[0])} passou`} para ${B(x.b).sinal} ${B(x.b).nome}.` : `${N(x.q[0])} deixou ${B(x.a).sinal} ${B(x.a).nome} e agora está com ${B(x.b).sinal} ${B(x.b).nome}.`);
export const noJornal = (x) => `<p class="insignia aliJ"><i>${x.t === 'uniao' ? '🤝' : '🗡️'}</i><span><b>${x.t === 'uniao' ? 'Dois bandos viraram um.' : 'Traição na quadrilha.'}</b> ${conta(x)} Na ficha de Suspeitos, o bando já mudou.</span></p>`;
export const historia = (car) => { const l = [...(car.ali?.h || [])].reverse(); return l.length ? `<h3>O que anda acontecendo no submundo</h3><ul class="aliH">${l.slice(0, 8).map((x) => `<li><i>${{ uniao: '🤝', traicao: '🗡️', volta: '🚪' }[x.t]}</i><p>${conta(x)}</p></li>`).join('')}</ul>` : ''; };
