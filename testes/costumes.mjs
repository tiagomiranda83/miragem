// Boas maneiras, jeito do lugar e testemunhas diversas: dados completos, resposta única, preço certo, nada que vaze.
import assert from 'node:assert/strict'; let car = {}, aju = {}; const loja = {};
globalThis.localStorage = { getItem: (k) => (/carreira/.test(k) ? JSON.stringify(car) : /ajustes/.test(k) ? JSON.stringify(aju) : loja[k] ?? null), setItem(k, v) { loja[k] = v; }, removeItem(k) { delete loja[k]; } };
const { default: R, chegaResto } = await import('../js/jogos/rastro.js'); await chegaResto();
await import('./larga.mjs');
const V = '?v=' + (await import('node:fs')).readFileSync(new URL('../js/jogos/rastro.js', import.meta.url), 'utf8').match(/\?v=(\w+)/)[1], de = (f) => import(`../js/miragem/${f}.js${V}`);
const M = await de('costumes'), { LUGAR, TODAS } = await de('imaginario'), { CAPITULOS, arruma } = await de('campanha'), { custo, dorme, GANGUE } = await de('caso'), G = await de('gentes'), { testemunha } = await de('arte'), rostoDe = (cid, k) => testemunha(cid, k, LUGAR[cid]);
const ctx = (L = { viu: true }) => ({ eu: 'A', local: L, guarda: { ler: (k) => (k === 'miragem-carreira' ? car : null), por() {} }, depois() {}, efeito() {}, nome: (p) => p, redesenhar() {}, avisar() {} }), limpo = (h) => h.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' '), ruim = /undefined|NaN|\[object|null|\{\{|  \./;
// ---------- dados ----------
for (const id of M.TODOS) { const x = M.COSTUMES[id]; assert(LUGAR[id], id); assert(x.nome && x.g && /\?$/.test(x.q) && x.p, id); assert.equal(new Set(x.op).size, 3, id); assert(x.op.every((o) => o && o.length <= 52), `${id}: resposta comprida`); assert(x.g.length <= 125 && x.p.length <= 150, `${id}: texto comprido`); }
for (const id of M.TODOS) for (let s = 0; s < 12; s++) { const m = M.mostra(id, `s${s}`); assert.equal([0, 1, 2].filter((i) => M.certo(id, `s${s}`, i)).length, 1); assert(!('ok' in m) && !('p' in m) && !('boa' in m)); const i = [0, 1, 2].find((k) => M.certo(id, `s${s}`, k)); assert.equal(m.op[i], M.COSTUMES[id].op[0]); }
// ---------- o jeito do lugar: nunca estica nem encurta mais de uma hora ----------
for (const c of TODAS) for (let m = 1; m <= 12; m++) for (let h = 7; h < 23; h++) { const j = M.jeitoDe(c.id, h, { m, d: h % 7 }); if (!j) continue; assert(Math.abs(j.d) <= 1 && j.b && j.txt && j.s); assert(custo({ reg: {}, jl: { m, d: 1 } }, c.id, h) >= 1); }
assert.equal(M.jeitoDe('yakutsk', 10, { m: 1, d: 1 }).d, -1); assert.equal(M.jeitoDe('yakutsk', 10, { m: 7, d: 1 }), null); assert.equal(M.jeitoDe('riade', 13, { m: 7, d: 1 }).d, 1); assert.equal(M.jeitoDe('riade', 13, { m: 1, d: 1 }).d, 0); assert.equal(M.jeitoDe('pyongyang', 9, null), null);
// ---------- dentro do caso ----------
const um = (l) => l[Math.floor(Math.random() * l.length)], conta = { perguntas: 0, acertos: 0, guiadas: 0, lembradas: 0 }, op = { tipo: 'livre', modo: 'juntos', ordem: 'todos', memo: 'eu', nivel: 'medio' };
for (let q = 0; q < (+process.argv[2] || 900); q++) {
  aju = { impr: 'nunca', desafio: 'nunca', cenas: 'nunca', plantao: 'nunca', ...(q % 9 === 0 && { modos: false }) }; car = arruma({ casos: 40, est: Object.fromEntries(CAPITULOS.map((c) => [c.id, 1])), modos: q % 2 ? M.TODOS.filter((_, i) => i % 2) : [] });
  const e = R.criar(['A'], { ...op, nivel2: um(['recruta', 'agente', 'lenda']) }); const T = Object.values(e.times)[0]; if (!e.caso?.rota || e.caso.reg.comando) continue; const c = e.caso;
  if (q % 9 === 0) { assert(!c.jl); continue; } assert(c.jl);
  for (const cid of c.rota) { if (cid === 'pyongyang') { conta.guiadas++; assert(c.lug[cid].length <= 4); }
    if (T.fim || T.leilao || T.impr || T.chefe || T.fuga || T.sala) break; if (T.cid !== cid) { const j = R.visao(e, 'A').voos.findIndex(([y]) => y === cid); if (j < 0) break; R.jogar(e, 'A', { voa: j }); if (T.cid !== cid || T.fim) break; }
    let v = R.visao(e, 'A'); if (!v.etiq && !v.sabeM) { const i = [...v.lug.keys()].find((x) => !v.visto.includes(x) && !v.fechado.includes(x)); if (i !== undefined) try { const t = T.t, dura = custo(c, T.cid, T.t); R.jogar(e, 'A', { inv: i }); if (!T.fim && !c.reg.caca && !c.conta) assert.equal(T.t, dorme(t + dura)); } catch (x) { if (x.constructor.name !== 'Aviso') throw x; } continue; }
    if (v.sabeM) { assert(!v.etiq && v.gentil); conta.lembradas++; } else {
      assert(!JSON.stringify(v.etiq).includes(M.COSTUMES[cid].p)); const pagina = R.desenhar(v, ctx({ viu: true, etiq: cid, aba: 'cidade' })); if (pagina.includes('modoF')) assert(pagina.includes('"jeito":0') && !ruim.test(limpo(pagina)));
      const acerta = q % 3, i = [0, 1, 2].find((k) => (v.etiq.op[k] === M.COSTUMES[cid].op[0]) === !!acerta), t = T.t; R.jogar(e, 'A', { jeito: i }); assert.equal(T.t, t, 'responder não gasta tempo'); v = R.visao(e, 'A'); assert.equal(v.etiq.ok, !!acerta); assert.equal(v.gentil, !!acerta); conta.perguntas++; if (acerta) conta.acertos++; assert.throws(() => R.jogar(e, 'A', { jeito: 0 }));
      const d = R.desenhar(v, ctx({ viu: true, etiq: cid, aba: 'cidade' })); assert(!ruim.test(limpo(d)));
    }
    const t = T.t, g = v.gentil, i = [...v.lug.keys()].find((x) => !v.visto.includes(x) && !v.fechado.includes(x)); if (i === undefined) continue; const dura = custo(c, T.cid, T.t); R.jogar(e, 'A', { inv: i }); if (!T.fim && !c.reg.caca && !c.conta) assert.equal(T.t, dorme(t + Math.max(1, dura - (g ? 1 : 0)))); assert(!R.visao(e, 'A').gentil);
  }
  // o que se aprendeu vai para a carreira
  if (!T.fim && !T.leilao && !T.impr && !T.chefe && !T.fuga && !T.sala) { T.t = e.caso.prazo + 999; try { R.jogar(e, 'A', { voa: 0 }); } catch (x) { if (x.constructor.name !== 'Aviso') throw x; } }
  const v = R.visao(e, 'A'); if (v.fim && v.modosOk.length) { conta.guardou = (conta.guardou || 0) + 1; let nova; R.terminou(v, { eu: 'A' }, { ler: () => car, por: (_, x) => { nova = x; } }); if (nova) assert(v.modosOk.every((x) => nova.modos.includes(x))); }
}
assert(conta.perguntas > 20 && conta.lembradas > 20 && conta.guardou > 5, JSON.stringify(conta));
// ---------- testemunhas: sempre a mesma pessoa no mesmo lugar, e roupa que existe ----------
let traj = 0, neutros = 0; for (const c of TODAS) for (let k = 0; k < 31; k++) { const a = JSON.stringify(rostoDe(c.id, k)); assert.equal(a, JSON.stringify(rostoDe(c.id, k))); const x = JSON.parse(a); if (x.chapeu?.length || x.penteado) traj++; if (G.ehNeutro(c, k)) neutros++; }
assert(traj > 3000 && neutros > 60);
console.log(`${M.TODOS.length} costumes; ${conta.perguntas} respondidos em jogo, ${conta.lembradas} lembrados; ${traj} testemunhas com traje ou penteado próprio, ${neutros} com nome para todo mundo. Tudo certo.`);
