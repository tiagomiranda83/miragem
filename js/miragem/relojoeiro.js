// O relojoeiro: o motor que não deixa duas missões saírem iguais (pedido de 01/01/2027: “sempre aleatoriedade, mesmo
// naquelas mais específicas”). Para cada caso ele monta vários, mede o quanto cada um lembra o que a pessoa já jogou e
// entrega o mais diferente. Vale para tudo: história, escola, intercâmbio, pedidos, caso do dia, torneio e caso criado.
// A memória fica em `miragem-relogio`, de cada perfil, e não vai no link de levar: { s: semente da pessoa, n: { missão: vezes },
// u: { missão: as últimas marcas }, m: [as últimas marcas de tudo] }.
import { dados } from './caso.js?v=9b893730';
import { guarda } from '../perfis.js?v=9b893730';

const CHAVE = 'miragem-relogio', QUANTAS = 48, POR_MISSAO = 3, TENTA = 9, MS = 180;
export function memoria() {
  const m = guarda.ler(CHAVE) || {}; if (m.s) return { n: {}, u: {}, m: [], ...m };
  const nova = { s: Math.random().toString(36).slice(2, 10) || 'a', n: {}, u: {}, m: [] }; guarda.por(CHAVE, nova); return nova;
}
// o nome da missão: duas partidas com o mesmo nome são as que a pessoa compararia
export const missao = (e, cfg) => (e.inter ? `i.${e.inter.iso}${e.inter.n}` : e.resgate ? 'resgate' : e.tipo === 'dia' ? `d.${e.dia}` : e.tipo === 'criado' ? 'criado' : e.aula != null ? `e.${e.pais || 'br'}${e.aula}` : e.tipo === 'livre' ? 'livre' : cfg.id || 'x');
export const vezes = (mem, k) => mem.n[k] || 0;
// qual das edições da missão vem agora: cada pessoa tem a própria ordem, e só repete depois de ver todas
export const edicao = (mem, k, n) => (n < 2 ? 0 : dados(`${mem.s}${k}`).mistura([...Array(n).keys()])[vezes(mem, k) % n]);

// ---------- o jeito de cada caso ----------
// Um relógio bom tem muitas peças, e a gente só vê os ponteiros. Cada caso destaca um tipo de surpresa e deixa os outros
// quietos: fica diferente do anterior sem ficar mais complicado. Só mexe no que a pessoa deixou no padrão.
export const MOVIMENTOS = {
  praca: ['🎪', 'Dia de rua cheia', 'muita coisa para achar com os olhos', { cenas: 'muito', desafio: 'nunca', plantao: 'pouco' }],
  lupa: ['🔍', 'Caso de lupa', 'provas pelo chão e pouca conversa fiada', { cenas: 'nunca', desafio: 'pouco', plantao: 'nunca' }],
  cabeca: ['🧠', 'Caso de quebra-cabeça', 'desafios curtos no caminho', { cenas: 'nunca', desafio: 'muito', plantao: 'nunca' }],
  recado: ['📻', 'Todo mundo manda recado', 'polícia, TV e até quem foge', { cenas: 'nunca', desafio: 'nunca', plantao: 'muito' }],
  estrada: ['🛤️', 'Pé na estrada', 'a viagem também apronta', { cenas: 'pouco', desafio: 'nunca', plantao: 'pouco', impr: 'muito' }],
  prosa: ['💬', 'Caso de boa conversa', 'só você e as testemunhas', { cenas: 'nunca', desafio: 'nunca', plantao: 'pouco' }],
  vitrine: ['🎬', 'Caso de cinema', 'uma cena diferente em cada parada', { cenas: 'muito', desafio: 'nunca', plantao: 'nunca' }],
  mistura: ['🎲', 'Um pouco de tudo', 'sem aviso do que vem', {}],
};
export function movimento(R, mem, aj, padrao, { casos = 0, nivel = 0 } = {}) {
  if (casos < 3) return null; const usados = mem.m.slice(-5).map((x) => x.v), l = Object.keys(MOVIMENTOS).filter((k) => !usados.includes(k) && (k !== 'estrada' || (nivel > 0 && casos >= 5))), k = R.um(l.length ? l : ['mistura']);
  const muda = Object.fromEntries(Object.entries(MOVIMENTOS[k][3]).filter(([x]) => aj[x] === padrao[x])); return { k, aj: { ...aj, ...muda } };
}

// ---------- a marca de um caso e o quanto ele repete ----------
const junta = (l) => [...new Set(l)];
export function marca(e, k) {
  const l = e.etapas || [e.caso], c = l[0], tipos = l.flatMap((x) => [...Object.values(x.desa || {}), ...Object.values(x.cena || {})].map((d) => d.k));
  return { k, r: junta(l.flatMap((x) => x.rota)), q: junta(l.flatMap((x) => x.turma || (x.obj === 'prender' ? [x.culpado] : []))), p: [c.tesouro, e.tambem || ''].join('|'), g: Object.keys(c.reg).sort().join(), t: junta(tipos), l: junta(l.flatMap((x) => x.rota.flatMap((y) => x.lug[y] || []))), v: e.mov || '', e: e.ed?.i ?? 0 };
}
const comuns = (a, b) => (a.length ? a.filter((x) => b.includes(x)).length / a.length : 0);
export const igual = (a, b) => a.r.join() === b.r.join() || (a.p === b.p && a.q.join() === b.q.join() && comuns(a.r, b.r) > 0.6);
function pesa(a, b, mesma, p) {
  const f = mesma ? 3 : p; return f * (comuns(a.r, b.r) * 5 + (a.r[0] === b.r[0] ? 2 : 0) + (a.r.at(-1) === b.r.at(-1) ? 2 : 0) + comuns(a.q, b.q) * 3 + (a.g === b.g && a.g ? 1 : 0) + comuns(a.t, b.t) * 1.5 + comuns(a.l, b.l)) + (mesma ? (a.p === b.p ? 5 : 0) + Math.max(0, comuns(a.r, b.r) - 0.34) * 30 + (igual(a, b) ? 200 : 0) : 0);
}
export const repete = (a, mem) => (mem.u[a.k] || []).reduce((s, b) => s + pesa(a, b, true), 0) + mem.m.slice(-14).reduce((s, b, i, l) => s + pesa(a, b, false, 0.7 / (1 + (l.length - 1 - i) * 0.45)), 0);

// monta vários, na mesma bancada, e fica com o que menos repete. `faz(x, i)` monta o caso em cima de uma cópia
export function escolhe(e, k, faz, mem = memoria(), quantos = TENTA) {
  const base = structuredClone(e), T0 = performance.now(), antes = mem.u[k] || []; let melhor = null;
  for (let i = 0; i < quantos * 3; i++) {
    const x = structuredClone(base); faz(x, i); const a = marca(x, k), nota = repete(a, mem); if (!melhor || nota < melhor.nota) melhor = { x, a, nota };
    // num aparelho lento bastam cinco tentativas, mas um caso igual a um dos últimos nunca sai da bancada: aí procura mais
    const ms = performance.now() - T0, bate = antes.some((b) => igual(melhor.a, b)); if (!nota || (!bate && (i >= quantos - 1 || (i >= 4 && ms > MS))) || ms > 2500) break;
  }
  for (const y in e) delete e[y]; Object.assign(e, melhor.x); return melhor.a;
}
// a missão começou: daqui em diante ela conta como já vista
export function lembra(a, mem = memoria()) {
  const n = { s: mem.s, n: { ...mem.n, [a.k]: (mem.n[a.k] || 0) + 1 }, u: { ...mem.u, [a.k]: [...(mem.u[a.k] || []), a].slice(-POR_MISSAO) }, m: [...mem.m, a].slice(-QUANTAS) };
  for (const x of Object.keys(n.u)) if (/^d\./.test(x) && x !== a.k && Object.keys(n.u).length > 200) { delete n.u[x]; break; } // caso do dia antigo não precisa ficar para sempre
  guarda.por(CHAVE, n); return n;
}
