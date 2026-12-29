// Desenha todas as telas de todos os capítulos, pedidos e missões, jogada a jogada, e procura texto quebrado.
// Uso: node testes/telas.mjs [partidas por capítulo]
import { CAPITULOS, HISTORIA, PEDIDOS } from '../js/miragem/campanha.js'; import { ESCOLA } from '../js/miragem/escola.js'; import { EQUIPE } from '../js/miragem/equipe.js'; import { HQ, NA_HQ } from '../js/miragem/quadrinhos.js'; import { ELENCO } from '../js/miragem/arte.js'; import { LUGAR } from '../js/miragem/imaginario.js'; import { ESTILOS } from '../js/trilha.js';
import assert from 'node:assert';
let car; globalThis.localStorage = { getItem: (k) => (/carreira/.test(k) ? JSON.stringify(car) : k === 'miragem-perfis' ? '[{"id":"aaaaaaaaaa","nome":"A","avatar":"🐼"}]' : null), setItem() {}, removeItem() {} }; globalThis.sessionStorage = { getItem: () => 'aaaaaaaaaa', setItem() {}, removeItem() {} };
const { default: R, musica } = await import('../js/jogos/rastro.js');
const Q = +process.argv[2] || 3, op = { tipo: 'campanha', modo: 'juntos', ordem: 'todos', memo: 'agencia', nivel: 'medio' }, vistos = {}; let telas = 0;
const est = Object.fromEntries(CAPITULOS.slice(0, -1).map((c) => [c.id, 2]));
car = { casos: 30, est, equipe: { cacau: 12, taina: 11, bento: 3 }, presos: [1, 13], selos: ['paris'], leis: ['selene'], escola: {} };
const ruim = /undefined|NaN|\[object|null(?!")/;
function olha(v, L, onde, novo = false) {
  const ctx = { eu: 'A', local: L, novo, guarda: { ler: (k) => (k === 'miragem-carreira' ? car : null), por: (k, x) => { if (k === 'miragem-carreira') car = x; } }, depois() {}, efeito() {}, nome: (p) => p, redesenhar() {}, avisar() {} };
  const h = R.desenhar(v, ctx), limpo = h.replace(/<svg[\s\S]*?<\/svg>/g, (x) => (/NaN|undefined/.test(x) ? 'NaN no desenho' : '')); telas++;
  if (ruim.test(limpo)) { const m = limpo.match(ruim); throw new Error(`${onde}: ${limpo.slice(Math.max(0, m.index - 120), m.index + 60)}`); }
  for (const [x] of limpo.matchAll(/data-m="[^"]*"/g)) JSON.parse(x.slice(8, -1).replaceAll('&quot;', '"').replaceAll('&#34;', '"'));
  const mu = musica(v, L); assert(ESTILOS[mu.nome], 'música ' + mu.nome); return h;
}
for (const [id, l] of Object.entries(HQ)) { assert([...CAPITULOS, ...PEDIDOS].some((c) => c.id === id), 'quadrinho sem capítulo: ' + id); for (const x of l) { assert(LUGAR[x.c], x.c); for (const g of x.gente) assert(ELENCO[g.slice(1)] || NA_HQ[g.slice(1)] !== undefined, g); } }
const acasoT = (n) => Math.floor(Math.random() * n);
function partida(m, nome) {
  const e = R.criar(['A'], op); let v = R.visao(e, 'A'); for (const s of ['historia', 'amigos', 'equipe', 'trofeus']) for (let t = -1; t < 10; t += s === 'historia' ? 1 : 20) olha(v, { sala: s, temp: t }, 'quartel'); for (const x of ['passaporte', 'pratos', 'medalhas', 'diario', 'dias']) for (const pag of [0, 1, 9]) olha(v, { sala: 'trofeus', estante: x, pag }, 'estante');
  R.jogar(e, 'A', m); const L = {}; olha(R.visao(e, 'A'), L, nome + ' quadrinhos'); L.hq = true; olha(R.visao(e, 'A'), L, nome + ' abertura'); L.viu = true; let k = 0;
  while (!e.fim && ++k < 90) {
    v = R.visao(e, 'A'); if (v.chefe) { vistos.chefe = 1; L.aba = 'cidade'; olha(v, L, `${nome} chefe`); R.jogar(e, 'A', { chefe: Math.random() < 0.3 ? 'nao' : acasoT(3) }); continue; } if (v.impr) { vistos.impr = 1; olha(v, L, `${nome} imprevisto`, true); L.voo = null; for (const aba of ['cidade', 'mapa', 'suspeitos']) { L.aba = aba; olha(v, L, `${nome} imprevisto ${aba}`); } R.jogar(e, 'A', { impr: 'espera' }); continue; } if (v.desa) { L.aba = 'cidade'; L.desa = true; L.voo = null; olha(v, L, `${nome} desafio`); L.sel = [2, 0]; L.ouve = v.cid; olha(v, L, `${nome} desafio marcado`); L.desa = L.ouve = null; L.sel = []; if (Math.random() < 0.6) { R.jogar(e, 'A', { desa: Math.random() < 0.6 ? e.caso.desa[v.cid].certa : 0 }); vistos.desafio = 1; continue; } } if (v.evento) vistos[v.evento] = 1; if (v.notas.some((n) => n.sumiu)) vistos.tinta = 1;
    olha(v, L, `${nome} chegada`, true); L.voo = null; for (const aba of ['cidade', 'mapa', 'caderno', 'suspeitos', 'almanaque', ...(v.equipe.length ? ['equipe'] : [])]) { L.aba = aba; L.todas = k % 3 === 0; L.manual = k % 2 === 0; olha(v, L, `${nome} ${aba}`); } L.aba = 'cidade';
    v.notas.forEach((_, i) => { L.fala = i; for (const tudo of [false, true]) { L.tudo = tudo; olha(v, L, `${nome} fala`); } if (v.foto && v.notas[i].cid === v.cid) { L.album = 0; olha(v, L, `${nome} álbum`); L.album = null; } }); L.fala = null; if (v.perg) for (const p of [0, 1, 2]) { L.porta = p; olha(v, L, `${nome} porta`); } L.porta = null; L.dupla = true; olha(v, L, `${nome} dupla`); L.dupla = null;
    let j = R.bot(e, 'A', 'medio'); if (j.voa !== undefined && v.voos[j.voa]?.[3]?.length) { j.com = v.voos[j.voa][3][0][0]; vistos.frota = 1; } const livre = [0, 1, 2].find((i) => !v.visto.includes(i) && !v.fechado.includes(i)); if (v.reg.includes('caca') && livre !== undefined && !v.leilao && Math.random() < 0.7) j = { inv: livre }; if (v.olho && !v.olho.ok && Math.random() < 0.6) j = { olha: [0, 1, 2, 3].find((i) => !v.olho.nao.includes(i)) }; else if (v.chamadas && Math.random() < 0.4) { const E = EQUIPE.filter((y) => !y.fixa && v.equipe.includes(y.id) && !v.ajudas.includes(y.id) && y.serve(v)), x = E[acasoT(E.length)]; if (x) j = { ajuda: x.id }; }
    const daqui = v.notas.filter((n) => n.cid === v.cid && n.k !== undefined), lug = (n) => v.lug.indexOf(n.k), falta = daqui.find((n) => n.q), semFoto = daqui.find((n) => !n.foto && (n.dest || n.a || n.cif)); if (j.inv !== undefined && Math.random() < 0.4) j = { ...j, q: 'como' };
    if (v.perg && !v.leilao && Math.random() < 0.5) { const fatos = daqui.filter((n) => n.fato); if (v.frente && fatos.length > 1) { j = { frente: fatos.slice(-2).map(lug) }; vistos.frente = 1; } else if (v.foto && semFoto) { j = { inv: lug(semFoto), foto: v.obj === 'prender' ? v.elenco[k % v.elenco.length] : k % 8 }; vistos.foto = 1; } else if (falta) j = { inv: lug(falta), q: falta.q }; }
    try { const antes = R.visao(e, 'A').cid; R.jogar(e, 'A', j); if (j.ajuda) vistos[j.ajuda] = 1; if (j.frente) vistos[R.visao(e, 'A').notas.at(-1).cala.length ? 'cala' : 'ofende'] = 1; const w = R.visao(e, 'A'); if (w.cid !== antes) { L.cid = antes; L.nn = v.notas.length; } } catch (x) { if (x.constructor.name !== 'Aviso') throw x; R.jogar(e, 'A', { espera: 1 }); }
  }
  assert(e.fim, 'não acabou ' + nome); v = R.visao(e, 'A'); R.terminou(v, { eu: 'A' }, { ler: () => car, por: (_, x) => { car = x; } }); olha(v, L, nome + ' jornal'); R.denovo(v); return v.meu;
}
for (let q = 0; q < Q; q++) { CAPITULOS.forEach((c, cap) => partida({ cap }, c.id)); PEDIDOS.forEach((c, pedido) => partida({ pedido }, c.id)); ESCOLA.forEach((c, aula) => partida({ aula }, 'escola ' + aula)); }
for (const x of ['laco', 'valdo', 'tinta', 'taina', 'bento', 'amara', 'kenji', 'zofia', 'frente', 'foto', 'cala', 'ofende', 'impr', 'desafio', 'frota', 'chefe', 'zeca', 'vitinho']) if (!vistos[x]) console.log('não apareceu:', x);
assert.equal(Object.keys(car.est).every((x) => !/^\d/.test(x)), true); console.log(`${telas} telas de ${HISTORIA + PEDIDOS.length + ESCOLA.length} casos, sem texto quebrado`);
