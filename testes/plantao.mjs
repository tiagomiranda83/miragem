// Plantão, vestígios e número de testemunhas: todo recado diz a verdade, nenhum resolve sozinho, e nada escapa antes da hora
import assert from 'node:assert/strict'; const SEM = { metade: false, acena: false, duracao: false, expresso: false, turno: false, tempestade: false, jeitoCaso: false }; // as complicações pequenas têm teste próprio: complica.mjs
let car = {}, aju = { ...SEM };
globalThis.localStorage = { getItem: (k) => (/carreira/.test(k) ? JSON.stringify(car) : /ajustes/.test(k) ? JSON.stringify(aju) : null), setItem() {}, removeItem() {} };
const { default: R, GANGUE, chegaResto } = await import('../js/jogos/rastro.js'); await chegaResto(); const { CAPITULOS, PEDIDOS } = await import('../js/miragem/campanha.js'), { ESCOLA } = await import('../js/miragem/escola.js'), P = await import('../js/miragem/plantao.js'), F = await import('../js/miragem/filmes.js'), { TRACOS } = await import('../js/miragem/tracos.js'), { conversa, custo, dorme, MAIS } = await import('../js/miragem/caso.js');
await import('./larga.mjs');
const Q = +process.argv[2] || 12, op = { tipo: 'campanha', modo: 'juntos', ordem: 'todos', memo: 'eu', nivel: 'medio' }, ruim = /undefined|NaN|\[object|null/, conta = {}, soma = (k, n = 1) => { conta[k] = (conta[k] || 0) + n; }, nega = (f) => assert.throws(f, (x) => x.constructor.name === 'Aviso');
const CHEIA = { casos: 30, est: Object.fromEntries(CAPITULOS.slice(0, -1).map((c) => [c.id, 2])) }, novo = (m) => { const e = R.criar(['A'], op); R.jogar(e, 'A', m); return e; }, um = (l) => l[Math.floor(Math.random() * l.length)];
// cada opção da ficha tem a sua prova, e nenhuma prova serve a duas opções
for (const a in TRACOS) { const l = Object.keys(TRACOS[a].v).map((v) => { assert(P.temV(a, v), `${a}: ${v}`); return P.dizV({ a, v }, 'prender'); }); assert.equal(new Set(l).size, l.length); }
car = CHEIA; aju = { ...SEM, plantao: 'muito', impr: 'nunca', desafio: 'nunca' };
for (let q = 0; q < Q; q++) for (let cap = 0; cap < CAPITULOS.length + PEDIDOS.length; cap++) {
  const e = novo(cap < CAPITULOS.length ? { cap } : { pedido: cap - CAPITULOS.length }), c = e.caso, S = c.obj === 'reunir' ? null : c.obj === 'prender' ? GANGUE[c.culpado] : c.cat[c.culpado], fichas = c.obj === 'prender' ? c.elenco.map((i) => GANGUE[i]) : c.cat || []; soma('casos');
  if (c.reg.comando) { assert(!c.plan && !c.vest); continue; }
  for (const x in c.lug) { const n = c.lug[x].length, tudo = n + (c.vest?.[x] ? 1 : 0); assert(n > 1 && n < 5 && tudo < 5); soma(`com${n}`); if (c.gente[x]?.some((w) => w.dois)) assert(n > 2); if ((c.reg.blefe || c.reg.avesso) && c.gente[x]?.some((w) => w.mente)) assert.equal(c.gente[x].filter((w) => w.mente).length, 2); }
  const meias = [], marcas = [];
  for (const [x, p] of Object.entries(c.plan || {})) {
    const n = { cid: x, plan: p.q, t0: p.t, ...p, ...p.premio, feito: !!p.premio }, h = P.cartaP(n, { obj: c.obj, joga: true, aberta: true, hora: 'segunda' }) + P.cartaP({ ...n, feito: false, pd: undefined, meio: undefined }, { obj: c.obj, joga: true, bt: '{}' }) + P.aviso(n); assert(!ruim.test(h.replace(/<svg[\s\S]*?<\/svg>/g, '')), h); soma(`${p.q}.${p.t}`); assert(P.apurado(n, c.obj).length, 'recado sem nada dentro');
    if (p.curta) assert(p.chega && c.lug[x].length === 4); if (c.obj === 'reunir') { if (p.pula !== undefined) assert(!c.gente[x][c.lug[x].indexOf(p.pula)].peca && c.lug[x].length > 2); continue; }
    const i = c.rota.indexOf(x), vai = c.rota[i + 1], volta = c.rota[i - 1], vivas = c.voos[x].filter((y) => y !== volta); assert(i >= 0 && vai && (i || !p.chega)); if (p.chega) assert(!c.olho?.[x] && !c.ligou?.[x]);
    if (n.pd) { assert(P.batePd(n.pd, x, vai), 'o recado mentiu'); const l = vivas.filter((y) => P.batePd(n.pd, x, y)); assert(l.length > 1 && l.length < vivas.length, 'o recado resolve sozinho ou não diz nada'); }
    if (p.nao) assert(!c.rota.includes(p.nao) && !c.sosia[p.nao] && vivas.length > 2); if (n.meio) { assert(n.meio.v.includes(S[n.meio.a]) && n.meio.v[0] !== n.meio.v[1] && !(c.reg.peruca && n.meio.a === 'cabelo')); meias.push(n.meio); }
    if (p.q === 'marca') { assert(c.obj === 'prender' && !c.turma && S[p.a] === p.v, 'a marca mentiu'); marcas.push(p); assert(F.quadros('marca', 0, { notas: [n] }).l.length === 3); }
    if (p.conf !== undefined) { const w = c.gente[x][c.lug[x].indexOf(p.conf)]; assert(!w.mente && !w.omite && !w.dois); } if (p.ate) assert(p.ate < c.prazo && p.ate % 24 > 7 && p.ate % 24 < 23);
  }
  if (meias.length + marcas.length) assert(fichas.filter((s) => meias.every((m) => m.v.includes(s[m.a])) && marcas.every((m) => s[m.a] === m.v)).length > (marcas.length ? 1 : 2) || c.turma, 'os recados juntos apontam um nome'); assert(marcas.length < 2);
  for (const [x, p] of Object.entries(c.vest || {})) { assert(c.rota.slice(0, -1).includes(x) && (S[p.a] === p.v) !== !!p.nega && !(c.reg.peruca && p.a === 'cabelo')); assert(!ruim.test(P.nomeV(p, c.obj) + P.ondeV(p, c.obj) + P.dizV(p, c.obj))); soma('vestígios'); }
  if (c.obj === 'reunir') continue;
  // jogando: o que chega, quando chega e quanto custa
  const T = e.times.todos; let errou = false;
  for (let k = 0; k < c.rota.length - 1 && !T.fim; k++) {
    const x = T.cid, p = c.plan?.[x], aqui = () => T.notas.filter((n) => n.plan && n.plan !== 'infiltra' && n.cid === x); let v = R.visao(e, 'A'); assert(!/"(premio|zomba|pode|mudo)":/.test(JSON.stringify(v)), 'vazou'); assert.equal(aqui().length, p?.chega ? 1 : 0); assert.equal(v.curta, !!p?.curta);
    if (v.vest) { assert(v.vest.v === undefined); const t = T.t; R.jogar(e, 'A', { vest: 1 }); assert.equal(T.t, dorme(t + MAIS)); assert(T.notas.at(-1).vest && T.notas.at(-1).v === c.vest[x].v); nega(() => R.jogar(e, 'A', { vest: 1 })); } else nega(() => R.jogar(e, 'A', { vest: 1 })); if (T.fim) break;
    const t = T.t, i = c.gente[x].findIndex((w, j) => !v.fechado.includes(j)); R.jogar(e, 'A', { inv: i }); if (T.fim) break; if (!c.reg.persegue && !T.evento) assert.equal(T.t, dorme(t + custo(c, x, t))); assert.equal(aqui().length, p ? 1 : 0); if (p?.nao) assert(R.visao(e, 'A').riscos.includes(p.nao) && R.visao(e, 'A').porque[p.nao]);
    if (p?.premio) { assert(!aqui()[0].pd && !aqui()[0].meio && !aqui()[0].feito); const t2 = T.t; R.jogar(e, 'A', { flagra: 1 }); assert.equal(T.t, dorme(t2 + MAIS)); assert(aqui()[0].feito && (aqui()[0].pd || aqui()[0].meio)); if (!T.fim) nega(() => R.jogar(e, 'A', { flagra: 1 })); soma('ajudou'); } else nega(() => R.jogar(e, 'A', { flagra: 1 })); if (T.fim) break;
    v = R.visao(e, 'A'); if (c.reg.apaga) assert(!v.notas.some((n) => n.meio && n.cid !== v.cid));
    if (!errou && k === 1) { errou = true; const d = v.voos.findIndex(([y]) => !c.rota.includes(y) && !c.sosia[y]); if (d >= 0) { const t1 = T.t; R.jogar(e, 'A', { voa: d }); if (T.cid === x && !T.fim) { const z = T.notas.at(-1); assert(z.t0 === 'psiu' && T.t === t1 && z.nao === v.voos[d][0] && !c.rota.includes(z.nao) && c.vaga.pode[x]); assert(!ruim.test(P.cartaP(z, { obj: c.obj, aberta: true }).replace(/<svg[\s\S]*?<\/svg>/g, '')) && R.visao(e, 'A').riscos.includes(z.nao)); soma('Vaga-Lume avisou'); R.jogar(e, 'A', { voa: d }); } assert(T.fim || T.cid !== x); if (T.fim) break; const z = T.notas.filter((n) => n.t0 === 'zomba'); if (e.etapas || c.turma) assert(!z.length); else { assert(z.length === 1 && z[0].cid === T.cid); soma('postal'); } const w = R.visao(e, 'A').voos.findIndex(([y]) => y === c.rota[k + 1]); R.jogar(e, 'A', { voa: w >= 0 ? w : 0 }); if (w < 0) break; continue; } }
    R.jogar(e, 'A', { voa: v.voos.findIndex(([y]) => y === c.rota[k + 1]) });
  }
}
// cada chave dos ajustes desliga o que promete; a escola fica de fora; o caso do dia tem a mesma medida para todos
for (let q = 0; q < Q * 40; q++) { aju = { ...SEM, plantao: um(['nunca', 'pouco', 'muito']), lugares: Math.random() < 0.5, vestigio: Math.random() < 0.5 }; for (const f of P.FONTES) if (Math.random() < 0.4) aju[`p_${f}`] = false; const c = novo({ cap: q % CAPITULOS.length }).caso, l = Object.values(c.plan || {}); if (aju.plantao === 'nunca') assert(!l.length); assert(l.every((p) => aju[`p_${p.q}`] !== false)); if (aju.p_ladrao === false) assert.equal(c.zomba, undefined); if (!aju.vestigio) assert(!c.vest); if (!aju.lugares) assert(Object.values(c.lug).every((x) => x.length === 3)); const s = novo({ aula: q % ESCOLA.length }).caso; assert(!s.plan && !s.vest && Object.values(s.lug).every((x) => x.length === 3)); }
aju = {}; car = CHEIA; const d1 = R.criar(['A'], { ...op, tipo: 'dia' }, 1.8e12); aju = { ...SEM, plantao: 'nunca', lugares: false }; car = { casos: 0 }; const d2 = R.criar(['A'], { ...op, tipo: 'dia' }, 1.8e12); assert.deepEqual([d1.caso.obj, d1.caso.reg, d1.caso.regiao], [d2.caso.obj, d2.caso.reg, d2.caso.regiao]);
console.log('plantão ok:', JSON.stringify(conta));
