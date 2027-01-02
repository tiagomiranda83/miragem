// O relógio suíço: joga cada missão várias vezes seguidas, com a mesma pessoa, e acusa qualquer uma que se pareça demais.
// Vale para tudo: história, pedidos, escola nos treze países, intercâmbio, caso do dia, torneio e caso criado.
// Uso: node testes/suico.mjs [vezes]
import assert from 'node:assert/strict';
const loja = {}, guardaL = { getItem: (k) => loja[k] ?? null, setItem(k, v) { loja[k] = String(v); }, removeItem(k) { delete loja[k]; } }; globalThis.localStorage = guardaL; globalThis.sessionStorage = guardaL;
const { default: R, chegaResto } = await import('../js/jogos/rastro.js'); await chegaResto(); await import('./larga.mjs');
const V = '?v=' + (await import('node:fs')).readFileSync(new URL('../js/jogos/rastro.js', import.meta.url), 'utf8').match(/\?v=(\w+)/)[1], de = (f) => import(`../js/${f}.js${V}`);
const { CAPITULOS, PEDIDOS, SEMANA } = await de('miragem/campanha'), { ESCOLA, PAISES } = await de('miragem/escola'), { ORDEM } = await de('miragem/intercambio'), { MOVIMENTOS, memoria, repete } = await de('miragem/relojoeiro'), variantes = await de('miragem/variantes'), { GANGUE } = await de('miragem/caso'), { EDICOES } = await de('dados/edicoes');
const N = +process.argv[2] || 6, op = { tipo: 'campanha', modo: 'juntos', ordem: 'todos', memo: 'eu', nivel: 'medio' }, tudo = Object.fromEntries(CAPITULOS.map((c) => [c.id, 1]));
loja['miragem-carreira'] = JSON.stringify({ casos: 90, est: tudo, escola: Object.fromEntries(ESCOLA.map((_, i) => [i, 1])), inter: Object.fromEntries(ORDEM.map((x) => [x, [1, 1]])) });
const ctx = { eu: 'A', local: {}, guarda: { ler: (k) => JSON.parse(loja[k] ?? 'null'), por() {} }, depois() {}, efeito() {}, avisar() {}, redesenhar() {}, nome: (p) => p };
const acha = (h) => ({ t: h.match(/<h2>(.*?)<\/h2>/)?.[1] || '', d: h.match(/<blockquote[^>]*>(.*?)<\/blockquote>/)?.[1] || h.match(/class="balao[^>]*>[\s\S]*?<p>([\s\S]*?)<\/p>/)?.[1] || '' });
const marca = (e) => { const l = e.etapas || [e.caso], c = l[0], v = R.visao(e, 'A'), b = acha(R.desenhar(v, { ...ctx, local: { hq: true, abriuT: true } })); assert(!/undefined|\{peca\}|\{quem\}|NaN|\[object/.test(b.t + b.d), b.t + b.d); return { r: [...new Set(l.flatMap((x) => x.rota))], q: l.flatMap((x) => x.turma || (x.obj === 'reunir' ? [] : [x.culpado])), p: c.tesouro + (e.tambem || ''), g: Object.keys(c.reg).sort().join(), t: b.t, d: b.d, mov: e.mov }; };
const soma = { missoes: 0, pares: 0, cidades: 0, culpado: 0, culpadoDe: 0, conversa: 0, peca: 0, regras: 0 }, pior = [];
function mede(nome, faz, { texto = true, n = N, cidades = 0.5, quem = true } = {}) {
  const l = []; for (let i = 0; i < n; i++) l.push(marca(faz())); soma.missoes++;
  for (let i = 1; i < n; i++) { // cada partida contra a anterior: é a que a pessoa lembra
    const a = l[i - 1], b = l[i], com = b.r.filter((x) => a.r.includes(x)).length / b.r.length; soma.pares++; soma.cidades += com; if (b.q.length && quem) { soma.culpadoDe++; if (b.q.join() === a.q.join()) soma.culpado++; } if (b.d && b.d === a.d) soma.conversa++; if (b.p === a.p) soma.peca++; if (b.g === a.g) soma.regras++;
    assert(a.r.join() !== b.r.join(), `${nome}: a mesma viagem duas vezes`); assert(com <= cidades, `${nome}: ${Math.round(com * 100)}% das cidades repetidas`); if (texto) assert(a.d !== b.d, `${nome}: a mesma conversa de abertura duas vezes seguidas`); if (com > 0.25) pior.push(`${nome} ${Math.round(com * 100)}%`);
  }
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) assert(l[i].r.join() !== l[j].r.join(), `${nome}: viagem idêntica`);
  return l;
}
// ---------- história e pedidos ----------
CAPITULOS.forEach((C, cap) => { const l = mede(C.id, () => { const e = R.criar(['A'], op); R.jogar(e, 'A', { cap }); return e; }, { cidades: C.reg.includes('fora') ? 0.7 : 0.5 }); assert(new Set(l.map((x) => x.d)).size >= 3, `${C.id}: devia ter três conversas`); assert.equal(new Set(l.map((x) => x.t)).size, 3, `${C.id}: devia ter três títulos`); if (C.obj !== 'reunir') assert(new Set(l.map((x) => x.q.join())).size > 1, `${C.id}: sempre a mesma pessoa`); });
PEDIDOS.forEach((C, pedido) => { const l = mede(C.id, () => { const e = R.criar(['A'], op); R.jogar(e, 'A', { pedido }); return e; }); assert(new Set(l.map((x) => x.d)).size >= 2); assert.equal(new Set(l.map((x) => x.p)).size >= 2, true, C.id); });
// ---------- escola, nos treze países: cada país tem de seis a oito cidades, então alguma volta ----------
for (const [pais] of PAISES) ESCOLA.forEach((A, aula) => { const l = mede(`escola ${pais}${aula}`, () => { const e = R.criar(['A'], op); R.jogar(e, 'A', { aula, ...(pais !== 'br' && { pais }) }); return e; }, { cidades: 1, n: 4, texto: pais === 'br' }); assert(new Set(l.map((x) => x.p)).size >= 3, `escola ${pais}${aula}: sempre a mesma peça`); });
for (const iso of ORDEM) for (const n of [0, 1]) { const l = mede(`intercâmbio ${iso}${n}`, () => { const e = R.criar(['A'], op); R.jogar(e, 'A', { inter: iso, n }); return e; }, { cidades: 1, n: 4 }); assert.equal(new Set(l.map((x) => x.p)).size, 2); }
// ---------- o que antes era igual para todo mundo ----------
for (let d = 0; d < 28; d++) { const l = mede(`dia ${d}`, () => R.criar(['A'], { ...op, tipo: 'dia' }, 1.8e12 + d * 864e5), { n: 4, texto: false }); assert.equal(new Set(l.map((x) => x.g)).size, 1, 'a medida do dia mudou'); assert.equal(new Set(l.map((x) => x.r.length)).size, 1, 'o tamanho do dia mudou'); }
for (let i = 0; i < 10; i++) { const l = mede(`torneio ${i}`, () => R.criar(['A'], { ...op, tipo: 'livre', nivel2: ['recruta', 'agente', 'lenda'][i % 3], semente: `torneio${i}` }), { n: 4, texto: false, quem: false }); assert.equal(new Set(l.map((x) => x.g)).size, 1, 'a medida do torneio mudou'); }
{ const cria = { texto: { t: 'x', abre: '', fecha: '', nomes: [] }, s: 'abc', cfg: { obj: 'prender', passos: 4, reg: ['mentira'], regiao: 'mundo', nivel: 1, folga: 1.7, tesouro: 'o bolo', rota: ['lima', 'paris', 'toquio', 'cairo'], culpado: 4 } }, l = []; for (let i = 0; i < 6; i++) { const e = R.criar(['A'], { ...op, tipo: 'criado', cria }); assert.deepEqual(e.caso.rota, cria.cfg.rota); assert.equal(e.caso.culpado, 4); l.push(JSON.stringify([e.caso.voos, e.caso.lug, e.caso.gente])); } assert.equal(new Set(l).size, 6, 'o caso criado devia mudar por dentro'); }
// ---------- a história inteira, duas vezes, na ordem: a segunda volta não pode lembrar a primeira ----------
for (const k of Object.keys(loja)) if (/relogio/.test(k)) delete loja[k]; const voltas = [0, 1].map(() => CAPITULOS.map((_, cap) => { const e = R.criar(['A'], op); R.jogar(e, 'A', { cap }); return marca(e); })); let iguais = 0, cid = 0, rep3 = 0;
CAPITULOS.forEach((C, i) => { const [a, b] = [voltas[0][i], voltas[1][i]]; if (a.d === b.d || a.r.join() === b.r.join()) iguais++; cid += b.r.filter((x) => a.r.includes(x)).length / b.r.length; }); voltas.flat().forEach((x, i, l) => { const antes = new Set(l.slice(Math.max(0, i - 3), i).flatMap((y) => y.r)); rep3 += x.r.filter((y) => antes.has(y)).length / x.r.length; }); assert.equal(iguais, 0);
const movs = voltas[0].map((x) => x.mov).filter(Boolean); for (let i = 1; i < movs.length; i++) assert(movs[i] !== movs[i - 1], 'dois casos seguidos com o mesmo jeito'); assert.equal(new Set(movs).size, Object.keys(MOVIMENTOS).length);
// ---------- dados ----------
for (const [id, l] of Object.entries(EDICOES)) { const C = [...CAPITULOS, ...PEDIDOS].find((c) => c.id === id); l.forEach((E, i) => { const x = variantes.edita(C, { i: i + 1, p: 0 }); assert(!/\{peca\}/.test(x.abre + x.fecha), id); assert.equal(x.id, id); assert.equal(x.obj, C.obj); if (E[4]?.duble) { assert(x.chefao === C.culpado && x.culpado === undefined, id); assert(/\{quem\}/.test(x.fecha)); assert(variantes.contada(C, { ed: { i: i + 1, p: 0 }, culpado: 3 }).fecha.includes(GANGUE[3].nome)); } }); }
assert.equal(SEMANA.length, 7); void memoria; void repete; const pc = (a, b) => `${((100 * a) / b).toFixed(1)}%`;
console.log(`${soma.missoes} missões, ${soma.pares} vezes jogadas de novo: nenhuma igual.`);
console.log(`Da vez anterior, em média: ${pc(soma.cidades, soma.pares)} das cidades, ${pc(soma.culpado, soma.culpadoDe)} das vezes a mesma pessoa, ${pc(soma.peca, soma.pares)} a mesma peça.`);
console.log(`História inteira duas vezes: ${iguais} capítulos iguais; ${pc(cid, CAPITULOS.length)} das cidades em comum no mesmo capítulo; ${pc(rep3, voltas.flat().length)} das cidades já tinham aparecido nos três casos anteriores.`);
