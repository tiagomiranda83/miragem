// Quantos toques um caso pede e quanto texto se repete em casos seguidos. Serve para comparar antes e depois de mudar algo.
// Uso: node testes/medida.mjs [casos]
import { CAPITULOS } from '../js/miragem/campanha.js';
const est = Object.fromEntries(CAPITULOS.slice(0, -1).map((c) => [c.id, 2])); let car = { casos: 40, est }; globalThis.localStorage = { getItem: (k) => (/carreira/.test(k) ? JSON.stringify(car) : null), setItem() {}, removeItem() {} };
const { default: R } = await import('../js/jogos/rastro.js'), Q = +process.argv[2] || 60, op = { tipo: 'campanha', modo: 'juntos', ordem: 'todos', memo: 'eu', nivel: 'medio' }, textos = new Map(); let toques = 0, casos = 0, frases = 0, tipos = {};
const ctx = (L) => ({ eu: 'A', local: L, guarda: { ler: (k) => (k === 'miragem-carreira' ? car : null), por: (k, x) => { if (k === 'miragem-carreira') car = x; } }, depois() {}, efeito() {}, nome: (p) => p, redesenhar() {}, avisar() {} });
for (let q = 0; q < Q; q++) {
  const e = R.criar(['A'], op); R.jogar(e, 'A', { cap: q % CAPITULOS.length }); toques += 2; const L = { viu: true }; let k = 0; casos++;
  while (!e.fim && ++k < 150) { const v = R.visao(e, 'A'), m = R.bot(e, 'A', 'dificil'); toques += m.inv !== undefined ? (v.perg ? 2 : 1) : m.voa !== undefined ? 2 : m.mand !== undefined ? 2 : 1; const n = v.notas.length; R.jogar(e, 'A', m); const w = R.visao(e, 'A'); if (w.notas.length > n) { L.fala = w.notas.length - 1; L.aba = 'cidade'; const h = R.desenhar(w, ctx(L)).match(/<div class="palco[\s\S]*?<div class="(?:indaga|lugares)/)?.[0].replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, '|').split(/\||(?<=[.!?…]) /).map((x) => x.trim()).filter((x) => x.length > 12 && x[0] !== '<') || []; for (const x of h) { frases++; textos.set(x, (textos.get(x) || 0) + 1); } } }
  R.terminou(R.visao(e, 'A'), { eu: 'A' }, ctx(L).guarda); tipos[e.fim.venceu.length ? 'ok' : 'não'] = (tipos[e.fim.venceu.length ? 'ok' : 'não'] || 0) + 1;
}
console.log(`${casos} casos: ${(toques / casos).toFixed(1)} toques por caso; ${Math.round((1 - textos.size / frases) * 100)}% das frases já tinham aparecido; ${Object.keys(car.dom).filter((d) => car.dom[d] >= 8).length} assuntos dominados`, tipos);
console.log('mais repetidas:', [...textos].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([t, n]) => `${n}× ${t}`).join(' / '));
