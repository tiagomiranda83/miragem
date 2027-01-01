// joga a campanha inteira usando só o que aparece na tela
import R, { GANGUE, chegaResto } from '../js/jogos/rastro.js'; import assert from 'node:assert';
import './larga.mjs';
import { LUGAR } from '../js/miragem/imaginario.js'; import { ESCALA, FRASE, FATO, ONDE, AGENCIA, parecido, gira, letras, quando, dados, voo } from '../js/miragem/caso.js'; import { CAPITULOS, PEDIDOS, arruma, avulso, proximoCap, abertoAte } from '../js/miragem/campanha.js'; import { ESTRANHO } from '../js/miragem/objetos.js'; import { todas } from '../js/miragem/falas.js'; import { semAcento } from '../js/util.js'; import { EQUIPE } from '../js/miragem/equipe.js'; import { ESCOLA, PAISES, conselho } from '../js/miragem/escola.js';
import { doAlvo } from '../js/miragem/rede.js'; import { resolve as resolveCh } from './charadas.mjs'; import { resolveBalcao, resolveChefe, resolveFuga, resolveImpr, resolveSala } from './resolve.mjs'; import { decifra } from '../js/miragem/caso.js';
// FORMA=2 ou FORMA=-3 testa os extremos da dificuldade que acompanha quem joga
// uma pessoa com muitos casos nas costas: garagem aberta, equipe completa e imprevistos no caminho
const CHEIA = JSON.stringify({ casos: 40, forma: +process.env.FORMA || 0, est: Object.fromEntries(CAPITULOS.slice(0, -1).map((c) => [c.id, 2])) });
globalThis.localStorage ||= { getItem: (k) => (/carreira/.test(k) ? CHEIA : null), setItem() {}, removeItem() {} };
await chegaResto(); (await import('../js/miragem/saber.js')).espalha(LUGAR); (await import('../js/miragem/lendas.js')).espalha(LUGAR); const Q = +process.argv[2] || 300; let maior = 0;
const conta = (t) => { let m; if ((m = t.match(/^(\d+) − (\d+)$/))) return m[1] - m[2]; if ((m = t.match(/^(\d+) ÷ 3$/))) return m[1] / 3; if ((m = t.match(/raiz quadrada de (\d+)/))) return Math.sqrt(+m[1]); if ((m = t.match(/metade de (\d+)/))) return m[1] / 2; throw t; };
const abre = (c, ops) => { const r = c.t === 'cesar' ? gira(c.txt, -conta(c.conta)) : c.t === 'espelho' ? [...c.txt].reverse().join('') : c.t === 'vogais' ? null : decifra(c); const l = ops.filter((x) => { const n = semAcento(LUGAR[x].nome); return r ? n === r : n.replace(/[AEIOU]/g, '_') === c.txt; }); assert.equal(l.length, 1, JSON.stringify([c, ops])); return l[0]; };
// só com o que o Almanaque mostra: a fonte furada é a que não bate com a cidade
const julgaF = (v) => { const i = v.fai.fr.findIndex(([, t]) => !['moeda', 'lingua', 'comida', 'bandeira', 'bandEst', 'apelido', 'festa'].some((d) => LUGAR[v.cid][d] && todas(FATO[d], LUGAR[v.cid]).includes(t))); return i < 0 ? 'tudo' : i; };
// para qual destes destinos aponta uma frase
const bate = (n, x) => (n.d === 'fica' ? LUGAR[x].pais === LUGAR[n.cid].pais : Object.entries(FRASE).some(([k, f]) => k !== 'fica' && todas(f, LUGAR[x]).includes(n.dest)));
const perm = (l) => (l.length < 2 ? [l] : l.flatMap((x, i) => perm([...l.slice(0, i), ...l.slice(i + 1)]).map((r) => [x, ...r])));
export function joga(e, novato, erra = 0) {
  const mem = { leis: novato ? {} : { portobruma: 1, santelmo: 1 }, plano: null, erra, tr: {} }; let k = 0;
  while (!e.fim && ++k < 160) {
    const v = R.visao(e, 'A', 0); const etapa = v.rede ? `r${v.rede.atual}` : v.bando?.k; if (v.bando && mem.k !== etapa) { mem.k = etapa; mem.tr = {}; } maior = Math.max(maior, JSON.stringify(v).length); if (v.aula !== null) for (const aba of ESCOLA[v.aula].abas) { const [txt] = conselho(v, {}, aba); assert(txt && !/undefined|null/.test(txt), 'conselho vazio'); } assert(v.culpado === null && v.rota === null); assert(!/"(mente|falsa|culpado|senhaCerta|premio|zomba)":[^n]/.test(JSON.stringify(v)), 'vazou'); if (v.reg.includes('sabota') && v.mandado !== null && !erra) assert(v.elenco.includes(v.mandado) || v.obj !== 'prender'); if (!v.reg.includes('apaga')) assert(!v.notas.some((n) => n.sumiu)); else assert(!v.notas.some((n) => n.a && n.cid !== v.cid), 'a tinta não sumiu');
    if (v.rede?.escolhe) { R.jogar(e, 'A', { trilha: escolheT(v, erra) }); continue; }
    if (v.chefe) { R.jogar(e, 'A', { chefe: erra ? 'nao' : resolveChefe(v.chefe) }); continue; }
    if (v.fuga) { const r = resolveFuga(v.fuga); R.jogar(e, 'A', { fuga: erra && Math.random() < erra ? (r + 1) % v.fuga.op.length : r }); continue; }
    if (v.sala) { R.jogar(e, 'A', { sala: v.sala.agora ? resolveSala(v.sala.agora) : 'fim' }); continue; }
    if (v.balcao) { R.jogar(e, 'A', { balcao: Math.random() < erra ? Math.floor(Math.random() * 3) : resolveBalcao(v.balcao) }); continue; }
    if (v.fai) { const certa = julgaF(v); R.jogar(e, 'A', { fok: Math.random() < erra ? 'tudo' : certa }); continue; }
    if (v.parc && !v.impr && (!v.ligou || v.visto.length)) { R.jogar(e, 'A', { char: Math.random() < erra ? null : resolveCh(v.parc.ch) }); continue; }
    if (v.faisca && !v.impr && !v.leilao && v.sinal !== false && v.idas.length > 1 && !v.visto.length && !v.cena && v.idas.length < v.total && v.sinal) { R.jogar(e, 'A', { fai: mem.fq = mem.fq === 'rumo' ? 'quem' : 'rumo' }); continue; }
    if (v.impr) { R.jogar(e, 'A', { impr: Math.random() < erra * 2 ? 'espera' : resolveImpr(v.impr) }); continue; }
    let m = decide(v, mem); if (m.voa < 0 || m.inv === undefined && m.voa === undefined && m.mand === undefined && m.manda === undefined && m.olha === undefined && m.frente === undefined && !m.espera) { assert(erra, 'sem saída'); m = { voa: Math.floor(Math.random() * v.voos.length) }; } if (m.voa !== undefined && Math.random() < erra) m = { voa: Math.floor(Math.random() * v.voos.length) }; if (m.mand !== undefined && Math.random() < erra / 4) m = { ...m, mand: v.obj === 'prender' ? v.elenco[Math.floor(Math.random() * v.elenco.length)] : Math.floor(Math.random() * 8) }; if (erra && v.chamadas && Math.random() < 0.15) { const E = EQUIPE.filter((x) => !x.fixa && v.equipe.includes(x.id) && !v.ajudas.includes(x.id) && x.serve(v)); if (E.length) { const antes = JSON.stringify(e.times.todos); try { R.jogar(e, 'A', { ajuda: E[Math.floor(Math.random() * E.length)].id }); } catch (x) { assert(/riscar|sirva|palpite/.test(x.message), x.message); assert.equal(JSON.stringify(e.times.todos).length, antes.length + (/ajudas/.test(antes) ? 0 : 12)); } continue; } } if (m.olha !== undefined && Math.random() < erra) { m = { olha: v.olho.l.findIndex((x, i) => !ESTRANHO.includes(x) && !v.olho.nao.includes(i)) }; if (m.olha < 0) m = decide(v, { ...mem, erra: 0 }); } R.jogar(e, 'A', m); if (m.mand !== undefined && v.obj === 'prender') { const w = R.visao(e, 'A'); if (!e.fim && w.mandado === null) mem.leis[v.cid] = 1; }
  }
  assert(e.fim, 'não acabou'); return e.times.todos;
}
// por quem começar: a ordem que, com as horas da tela, alcança mais gente
export function escolheT(v, erra = 0) {
  const l = v.rede.l.filter((x) => x.est === 'solto'); if (erra && Math.random() < erra * 2) return l[Math.floor(Math.random() * l.length)].k; let melhor = null;
  for (const o of perm(l)) { let t = v.t, n = 0, folga = 1e9; o.forEach((x, i) => { t += x.dura + (i ? 2 : 0); if (t <= x.sai) { n++; folga = Math.min(folga, x.sai - t); } }); if (!melhor || n > melhor.n || (n === melhor.n && folga > melhor.folga)) melhor = { n, folga, k: o[0].k }; } return melhor.k; }
function decide(v, mem) { // em turma, uma ficha de cada vez: a primeira que ainda não tem o mandado certo
  if (!v.turma || v.alvoT !== undefined) return decide1(v, mem); let m = null, p = 0; for (; p < v.turma.length; p++) { mem.cand = null; m = decide1(doAlvo(v, p), mem); if (mem.cand?.length !== 1 || m.mand !== undefined) break; } if (m.mand !== undefined) m.de = p; return m; }
function decide1(v, mem) {
  const ops = v.voos.map(([x]) => x), h = v.t % 24, livres = v.lug.map((_, i) => i).filter((i) => !v.visto.includes(i) && !v.fechado.includes(i));
  if (v.obj === 'reunir') {
    const nos = [...ops, v.cid]; mem.alvos ||= v.cartas.map((c) => (c.cif ? abre(c.cif, nos) : (() => { const l = nos.filter((x) => Object.values(ONDE).some((f) => todas(f, LUGAR[x]).includes(c.txt))); assert.equal(l.length, 1); return l[0]; })()));
    const levou = new Set(v.hugo?.levou || []), falta = mem.alvos.filter((x) => !v.itens.includes(x) && !levou.has(x) && x !== v.par?.cid), aqui = v.notas.filter((n) => n.cid === v.cid && !n.par);
    if (falta.includes(v.cid)) { const d = aqui.find((n) => n.em !== undefined); return { inv: d ? v.lug.indexOf(d.em) : livres[0] }; }
    if (v.par && !v.par.em && falta.length > 1) { const x = [...falta].sort((a, b) => v.voos.find(([y]) => y === b)[1] - v.voos.find(([y]) => y === a)[1])[0]; if (ops.includes(x) && x !== v.par.cid) return { manda: ops.indexOf(x) }; }
    if (!falta.length) return { espera: 1 };
    const custo = (o) => { let t = 0, a = v.cid, n = 0; for (const x of o) { t += voo(a, x) + 5; a = x; if (++n === v.meta - v.itens.length) return t; } return t; };
    let o = perm(falta).sort((a, b) => custo(a) - custo(b))[0]; if (v.hugo?.vai) { const [hx, ht] = v.hugo.vai, disputa = perm(falta).filter((p) => p[0] !== hx || v.t + voo(v.cid, hx) + 8 < ht); if (disputa.length) o = disputa.sort((a, b) => custo(a) - custo(b))[0]; }
    return { voa: ops.indexOf(o[0]) };
  }
  if (v.olho && !v.olho.ok && !(mem.erra && Math.random() < 0.5)) return { olha: v.olho.l.findIndex((x) => ESTRANHO.includes(x)) };
  // pistas de quem é. A tinta some? Quem joga lembra do que leu
  const certo = (n) => Object.entries(FATO).some(([d, f]) => (d !== 'brio' || LUGAR[n.cid].brio) && todas(f, LUGAR[n.cid]).includes(n.fato)), hon = (n) => !n.fato || n.selo === true || (v.reg.includes('avesso') ? !certo(n) || v.notas.some((x) => x.cid === n.cid && x.dois) : certo(n));
  v.notas.forEach((n, i) => { if (n.a) mem.tr[i] = n; }); const lidas = v.notas.map((n, i) => (n.sumiu ? { ...n, ...mem.tr[i], sumiu: false } : n)), notas = lidas.filter(hon), per = notas.filter((n) => n.peruca).map((n) => n.peruca), tr = notas.filter((n) => n.a && !(n.a === 'cabelo' && per.includes(n.v))), fichas = v.obj === 'prender' ? GANGUE : v.cat, at = v.obj === 'prender' ? v.at : Object.keys(ESCALA);
  const cand = (v.obj === 'prender' ? v.elenco : fichas.map((_, i) => i)).filter((i) => tr.filter((n) => !(v.reg.includes('peruca') && n.a === 'cabelo')).every((n) => (fichas[i][n.a] === n.v) !== !!n.nega) && notas.every((n) => !n.foto || parecido(at, fichas[i], fichas[n.foto[0]]) === n.foto[1]) && v.notas.every((n) => !n.so || n.so.includes(i)));
  mem.cand = cand; const pode = v.obj === 'traidor' || (v.obj === 'prender' && (!v.tribunal || (LUGAR[v.cid].imag && !(v.cid === 'ninhoalto' && mem.leis.ninhoalto) && !(v.cid === 'portobruma' && mem.leis.portobruma && h >= 14) && !(v.cid === 'santelmo' && mem.leis.santelmo && new Set(v.notas.filter((n) => n.a).map((n) => n.a)).size < 3)))) && !v.pane;
  if (v.leilao) { if (!mem.erra) assert.equal(cand.length, 1, 'peça ambígua'); return { mand: cand[0] }; }
  if (cand.length === 1 && v.mandado !== cand[0] && pode) return { mand: cand[0] };
  const aqui = notas.filter((n) => n.cid === v.cid && !n.par), perto = v.notas.some((n) => n.cid === v.cid && n.perto);
  if (perto || (v.sinal && !v.visto.length && v.idas.length >= v.total - 1 && 0)) { if (v.mandado === null && v.obj !== 'autenticar') return v.pane || (v.tribunal && LUGAR[v.cid].imag && cand.length === 1) ? { espera: 1 } : { inv: livres[0] }; return { inv: livres[0] }; }
  if (v.idas.length >= v.total && !v.visto.length && v.sinal && v.mandado === null && v.obj === 'prender' && v.pane) return { espera: 1 };
  const acha = (n) => (n.cif ? abre(n.cif, ops) : (() => { const l = ops.filter((x) => bate(n, x)); assert(l.length === 1, 'pista ambígua ' + n.dest + ' ' + ops + ' em ' + v.cid + ' achou ' + l); return l[0]; })());
  const dest = new Set([...aqui.filter((n) => n.dest || n.cif).map(acha), ...v.notas.filter((n) => n.cid === v.cid && n.vai).map((n) => n.vai)]), dois = aqui.some((n) => n.dois); if (v.ligou && v.ligou.senha === letras(v.cid)) dest.add(v.ligou.para); if (v.anon && v.reg.includes('anonimo')) dest.add(ops.find((x) => semAcento(LUGAR[x].nome) === [...v.anon].reverse().join('')) ?? assert.fail('bilhete sem destino'));
  const temTraco = notas.some((n) => n.cid === v.cid && n.a), nada = aqui.some((n) => n.nada);
  if (nada) { // errou: as pistas da última cidade boa continuam valendo
    if (ops.length === 1) return { voa: 0 }; const boa = v.idas.findLast((x) => x !== v.cid && v.notas.some((n) => n.cid === x && (n.dest || n.cif))); const l = notas.filter((n) => n.cid === boa && !n.par && !n.sosia && (n.dest || n.cif)).map((n) => (n.cif ? (() => { try { return abre(n.cif, ops); } catch { return null; } })() : ops.find((x) => bate(n, x)))).filter((x) => x && x !== boa); if (l.length) return { voa: ops.indexOf(l[0]) }; }
  if (nada) return { voa: ops.indexOf(v.idas.findLast((x) => x !== v.cid && ops.includes(x) && v.notas.some((n) => n.cid === x && (n.dest || n.cif))) ?? v.idas.at(-2)) };
  if (v.perg) { // escolhe o assunto que mais separa quem ainda pode ter sido, com quem já falou a verdade; senão, com alguém novo
    const onde = (n) => v.lug.indexOf(n.k), todos = lidas.filter((n) => n.cid === v.cid && n.k !== undefined && !n.par && !n.sobre), mau = todos.find((n) => n.fato && !hon(n)), bom = todos.find((n) => n.fato && hon(n)), provas = new Set(notas.filter((n) => n.a).map((n) => n.a)).size, fala = todos.filter((n) => hon(n) && !n.sosia && (n.dest || n.cif || n.dois));
    const calado = todos.find((n) => n.cala); if (calado) return { inv: onde(calado), q: 'onde' };
    if (v.frente && mau && bom && cand.length > 1 && temTraco) return { frente: [onde(mau), onde(bom)] };
    if (v.foto && cand.length > 1 && cand.length < 4 && temTraco) { const w = fala.find((n) => !n.foto), x = cand.find((i) => cand.some((j) => j !== i && !parecido(at, fichas[i], fichas[j]))); if (w && x !== undefined) return { inv: onde(w), foto: x }; }
    const caminho = !dest.size || (dois && dest.size < 2), ultima = new Set(v.idas).size >= v.total - 1, aquiT = new Set(aqui.filter((n) => n.sobre).map((n) => n.a)).size, quer = !caminho && ((cand.length > 1 && (!temTraco || ultima || (aquiT < 2 && (v.reg.includes('blefe') || v.reg.includes('avesso'))))) || (v.tribunal && provas < 3 && !temTraco));
    if (caminho && livres.length) return { inv: livres[0] };
    if (quer) { const nega = v.obj === 'traidor' ? 1 : 0, ops2 = fala.flatMap((n) => v.rep[onde(n)].filter((a) => !v.notas.some((x) => x.sobre === a && x.cid === v.cid) && !(v.reg.includes('peruca') && a === 'cabelo')).map((a) => [a, onde(n), new Set(cand.map((i) => fichas[i][a])).size + (tr.some((x) => x.a === a) ? nega - 1 : 0)])).filter((x) => x[2] > 1 || (v.tribunal && provas < 3 && !tr.some((y) => y.a === x[0]))).sort((a, b) => b[2] - a[2]); if (ops2.length && mem.erra && Math.random() < mem.erra) return { inv: ops2.at(-1)[1], q: ops2.at(-1)[0] }; if (ops2.length) return { inv: ops2[0][1], q: ops2[0][0] }; if (livres.length) return { inv: livres[0] }; }
  } else if (!v.visto.length && !(dest.size && cand.length === 1)) return { inv: livres[0] };
  if (dest.size && (v.perg || temTraco || cand.length === 1 || !livres.length) && !(dois && dest.size < 2 && livres.length)) {
    const d = [...dest]; if (d.length > 1 || dois) { const r = v.par?.res; void r; const rec = v.notas.filter((n) => n.par).at(-1); if (rec && d.includes(rec.cid)) return { voa: ops.indexOf(rec.rastro ? rec.cid : d.find((x) => x !== rec.cid) ?? d[0]) }; if (v.par && !v.par.em) { const x = d.find((y) => y !== v.par.cid); return { manda: ops.indexOf(x) }; } return { espera: 1 }; }
    if (!v.reg.includes('mentira') && !dois) return { voa: ops.indexOf(d[0]) }; return { voa: ops.indexOf(d[0]) };
  }
  if (livres.length) return { inv: livres[0] };
  if (!dest.size) return { voa: 0 }; return { voa: ops.indexOf([...dest][0]) };
}
const op = { tipo: 'campanha', modo: 'juntos', ordem: 'todos', memo: 'eu', nivel: 'medio' };
if (!process.argv[3]) {
// quem segue só os conselhos da Íris se forma: lê o conselho e faz o que ele aponta
const segue = (e) => { const L = {}; let aba = 'cidade', n = 0, k = 0, ditos = new Set();
  while (!e.fim && ++k < 200) { const v = R.visao(e, 'A', 0); assert(!v.impr && !v.desa); if (v.notas.length !== n) { n = v.notas.length; aba = 'cidade'; L.f = null; L.fala = n - 1; } const [txt, alvo] = conselho(v, L, aba); ditos.add(txt);
    if (alvo?.startsWith('ab')) { aba = alvo.slice(2); L.fala = null; continue; } if (/^q[a-z]/.test(alvo || '')) { const i = v.lug.indexOf(v.notas[L.fala].k); R.jogar(e, 'A', { inv: i, q: alvo.slice(1) }); continue; } if (alvo?.startsWith('l')) { const i = alvo.length > 1 ? +alvo[1] : [0, 1, 2].find((q) => !v.visto.includes(q)); if (v.perg && v.visto.includes(i)) { L.fala = v.notas.findIndex((x) => x.cid === v.cid && x.k === v.lug[i]); continue; } assert(i !== undefined && !v.visto.includes(i), 'conselho aponta lugar já visto: ' + txt); R.jogar(e, 'A', { inv: i }); continue; }
    if (alvo === 'usa') { L.f = { x: 's' }; continue; } if (alvo === 'r+') { aba = 'mapa'; } if (alvo?.startsWith('c') && !alvo.startsWith('cid')) { L.alm = alvo.slice(1); continue; }
    const m = decide(v, { leis: {}, plano: null, erra: 0, tr: {} }), antes = v.cid; if (m.voa !== undefined && ESCOLA[v.aula].reg.includes('mentira') && !v.visto.length) throw new Error('voou cedo'); R.jogar(e, 'A', m); if (R.visao(e, 'A', 0).cid !== antes) { aba = 'cidade'; L.alm = null; } }
  assert(e.fim, 'os conselhos não levam ao fim: ' + [...ditos].join(' | ')); return e.times.todos.fim; };
// as mesmas lições nos outros cinco países: também se resolvem só com a tela, e os conselhos da Íris bastam
for (const pais of PAISES.map(([x]) => x).filter((x) => x !== 'br')) { const w = {}, g = {}; for (let aula = 0; aula < ESCOLA.length; aula++) for (let q = 0; q < Math.max(4, Q / 5); q++) { let e = R.criar(['A'], op); R.jogar(e, 'A', { aula, pais }); const T = joga(e); w[T.fim] = (w[T.fim] || 0) + 1; e = R.criar(['A'], op); R.jogar(e, 'A', { aula, pais }); const f = segue(e); g[f] = (g[f] || 0) + 1; } console.log('escola', pais, JSON.stringify(w), 'com a Íris', JSON.stringify(g)); }
for (let aula = 0; aula < ESCOLA.length; aula++) { const w = {}, g = {}; let nv = 0, h = 0; for (let q = 0; q < Q; q++) { let e = R.criar(['A'], op); R.jogar(e, 'A', { aula }); const T = joga(e); w[T.fim] = (w[T.fim] || 0) + 1; h += T.t - 32; e = R.criar(['A'], op); R.jogar(e, 'A', { aula }); if (joga(e, true, 0.25).fim === 'ok') nv++; e = R.criar(['A'], op); R.jogar(e, 'A', { aula }); const f = segue(e); g[f] = (g[f] || 0) + 1; }
  console.log('escola', aula + 1, ESCOLA[aula].t.padEnd(22), JSON.stringify(w), 'com a Íris', JSON.stringify(g), 'errando 1 em 4', Math.round((nv / Q) * 100) + '%', Math.round(h / Q) + 'h'); }
for (let cap = 0; cap < CAPITULOS.length; cap++) { if (process.env.CAPS && !process.env.CAPS.split(",").includes(CAPITULOS[cap].id)) continue; const w = {}; let f = 0, es = 0, nv = 0, h = 0;
  for (let q = 0; q < Q; q++) { const e = R.criar(['A'], op); R.jogar(e, 'A', { cap }); const T = joga(e); w[T.fim] = (w[T.fim] || 0) + 1; f += T.rede ? 0.2 : (e.caso.prazo + (T.desde || 0) - T.t) / (e.caso.prazo - 32); if (T.rede) { const n = e.etapas.length - 1; w[`${T.pegos?.length || 0}/${n}`] = (w[`${T.pegos?.length || 0}/${n}`] || 0) + 1; } else if (e.caso.turma) w[`j${T.pegos?.length || 0}`] = (w[`j${T.pegos?.length || 0}`] || 0) + 1; es += T.estrelas || 0; h += T.t - 32;
    const e2 = R.criar(['A'], op); R.jogar(e2, 'A', { cap }); if (joga(e2, true, 0.25).fim === 'ok') nv++; }
  console.log(String(cap + 1).padStart(2), CAPITULOS[cap].t.padEnd(24), JSON.stringify(w), 'folga', Math.round((f / Q) * 100) + '%', 'estrelas', (es / Q).toFixed(1), 'errando 1 em 4', Math.round((nv / Q) * 100) + '%', Math.round(h / Q) + 'h'); }
for (let p = 0; p < PEDIDOS.length; p++) { const w = {}; let nv = 0; for (let q = 0; q < Q; q++) { const e = R.criar(['A'], op); R.jogar(e, 'A', { pedido: p }); const T = joga(e); w[T.fim] = (w[T.fim] || 0) + 1; const e2 = R.criar(['A'], op); R.jogar(e2, 'A', { pedido: p }); if (joga(e2, true, 0.25).fim === 'ok') nv++; } console.log('pedido', PEDIDOS[p].t.padEnd(22), JSON.stringify(w), 'errando 1 em 4', Math.round((nv / Q) * 100) + '%'); }
{ // quem já tinha estrelas pela ordem antiga continua com elas
  const c = arruma({ est: { 0: 3, 10: 2, 11: 1 } }); assert.deepEqual(c.est, { primeiro: 3, completo: 2, teo: 1 }); assert.deepEqual(arruma(c).est, c.est); assert.equal(CAPITULOS[abertoAte(c)].id, 'cofres'); assert.equal(proximoCap(c), 1); }
for (const n of ['recruta', 'agente', 'lenda']) { const w = {}; for (let q = 0; q < Q * 3; q++) { const e = R.criar(['A'], { ...op, tipo: 'livre', nivel2: n }, q); const f = joga(e).fim; w[f] = (w[f] || 0) + 1; } console.log('sem fim', n, JSON.stringify(w)); }
const a = R.criar(['A'], { ...op, tipo: 'dia' }, 1.8e12), b = R.criar(['B', 'C'], { ...op, tipo: 'dia', modo: 'corrida' }, 1.8e12); assert.equal(JSON.stringify(a.caso), JSON.stringify(b.caso)); let ok = 0; for (let d = 0; d < 200; d++) if (joga(R.criar(['A'], { ...op, tipo: 'dia' }, 1.8e12 + d * 864e5)).fim === 'ok') ok++; console.log('caso do dia igual para todos; 200 dias:', ok, 'resolvidos');
for (const nivel of ['facil', 'medio', 'dificil']) { const w = {}; for (let q = 0; q < 280; q++) { const e = R.criar(['A', 'B', 'C'], { ...op, modo: 'corrida', nivel }); R.jogar(e, 'A', { cap: q % CAPITULOS.length }); let k = 0; while (!e.fim && ++k < 900) { const z = R.vez(e), p = z[k % z.length]; R.jogar(e, p, R.bot(e, p, nivel)); } assert(e.fim); w[e.fim.venceu.length] = (w[e.fim.venceu.length] || 0) + 1; } console.log('robôs', nivel, JSON.stringify(w)); }
console.log('maior mensagem', maior); void quando; void AGENCIA; void dados; void avulso; }
