// Duas pessoas no mesmo capítulo recebem casos diferentes? Sorteia cada capítulo muitas vezes e mede.
// Uso: node testes/sorteio.mjs [vezes]
import assert from 'node:assert/strict'; let car = {}; const L = { getItem: (k) => (/carreira/.test(k) ? JSON.stringify(car) : null), setItem() {}, removeItem() {} }; globalThis.localStorage = L; globalThis.sessionStorage = L;
const { default: R, chegaResto } = await import('../js/jogos/rastro.js'); await chegaResto(); const { CAPITULOS } = await import('../js/miragem/campanha.js');
await import('./larga.mjs');
const N = +process.argv[2] || 60, op = { tipo: 'campanha', modo: 'juntos', ordem: 'todos', memo: 'eu', nivel: 'medio' }, soma = { rotas: 0, pecas: 0, fixas: 0, iguais: 0 };
CAPITULOS.forEach((C, cap) => {
  car = { casos: cap + 3, est: Object.fromEntries(CAPITULOS.slice(0, cap).map((x) => [x.id, 1])), selos: [], presos: [], leis: [], escola: {} }; const rota = new Set(), peca = new Set(), quem = new Set(), tudo = new Set();
  for (let q = 0; q < N; q++) { const e = R.criar(['A'], op); R.jogar(e, 'A', { cap }); const c = e.etapas ? e.etapas[0] : e.caso, r = (c.rota || [c.inicio, ...c.alvos]).join(), p = c.tesouro + (e.tambem || ''), w = c.turma ? c.turma.join() : c.culpado; rota.add(r); peca.add(p); quem.add(w); const k = [r, p, w].join('|'); if (tudo.has(k)) soma.iguais++; tudo.add(k); assert(e.pasta || C.obj !== 'prender', `${C.id}: sem número de pasta`); }
  assert(rota.size >= N * 0.6, `${C.id}: só ${rota.size} viagens diferentes em ${N}`); if (C.obj === 'prender') assert(peca.size >= 4, `${C.id}: só ${peca.size} peças`); if (C.obj === 'prender' && C.culpado === undefined) assert(quem.size >= 4, `${C.id}: só ${quem.size} suspeitos`);
  soma.rotas += rota.size / N; soma.pecas += peca.size; if (C.culpado !== undefined) soma.fixas++;
});
console.log(`${CAPITULOS.length} capítulos, ${N} sorteios cada: ${Math.round((100 * soma.rotas) / CAPITULOS.length)}% das viagens são únicas; ${(soma.pecas / CAPITULOS.length).toFixed(1)} peças por capítulo, em média; ${soma.fixas} capítulos têm culpado marcado pela história; ${soma.iguais} casos idênticos em ${N * CAPITULOS.length}.`);
