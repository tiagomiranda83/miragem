// Você é o ladrão: uma pessoa foge, as outras caçam. Quem foge escolhe o destino e quais pistas deixa,
// e pode plantar algumas. A equipe lê, desconfia, confere e vota. Robôs completam os grupos pequenos.
// O ladrão vence se despistar a equipe duas vezes em seis viagens.
import { NIVEL, acaso, erro, esc, inteiro, jm, seq, sorteia } from '../util.js?v=0e29fbf5';
import { LUGAR, noLugar } from '../miragem/imaginario.js?v=0e29fbf5';
import { FRASE } from '../miragem/falas.js?v=0e29fbf5';
import { TEMA } from '../miragem/ajudas.js?v=0e29fbf5';
import { REGIOES, bandeira, cidadesDe, terraDe } from '../miragem/mundo.js?v=0e29fbf5';
import { cena } from '../cenario.js?v=0e29fbf5';
import { mapa } from './rastro.js?v=0e29fbf5';

const TOTAL = 6, ESCAPA = 2, CONFERE = 2;
const NOMES = ['a capa', 'o chapéu', 'a luva', 'o bigode', 'a bengala', 'o monóculo'];
const mistura = (l) => { const x = [...l]; for (let i = x.length - 1; i > 0; i--) { const j = acaso(i + 1); [x[i], x[j]] = [x[j], x[i]]; } return x; };
const TIPOS = (dentro) => (dentro ? ['comida', 'marco', 'bandEst', 'apelido', 'festa', 'geo', 'esporte', 'giria', 'famoso'] : ['moeda', 'lingua', 'comida', 'marco', 'bandeira', 'geo', 'famoso', 'esporte', 'oi']);
// quatro destinos e quatro assuntos que separam todos eles
function prepara(e) {
  const dentro = !!REGIOES[e.regiao].dentro, novas = cidadesDe(e.regiao).filter((x) => !e.rota.includes(x.id) && (dentro || x.bandeira)), todas = cidadesDe(e.regiao).filter((x) => x.id !== e.cid && (dentro || x.bandeira)); // sem bandeira resolvida, não serve aqui
  for (let q = 0; q < 400; q++) {
    const base = q < 200 ? novas : todas;
    const l = []; for (const x of mistura(base)) if (l.length < 4 && l.every((y) => (dentro ? (y.uf || y.id) !== (x.uf || x.id) : y.pais !== x.pais && (e.regiao !== 'mundo' || y.moeda !== x.moeda)))) l.push(x); if (l.length < 4) continue;
    const t = mistura(TIPOS(dentro)).filter((d) => l.every((x) => x[d]) && new Set(l.map((x) => x[d])).size === 4); if (t.length < 4) continue; e.op = l.map((x) => x.id); e.tipos = t.slice(0, 4); return;
  }
  throw new Error('sem destinos');
}
const novaRodada = (e) => { Object.assign(e, { fase: 'foge', pistas: null, vai: null, votos: {}, ditas: {} }); prepara(e); };
const resta = (e) => e.total - e.plantou;
function apura(e) {
  const conta = seq(4).map((i) => e.det.filter((p) => e.votos[p] === i).length), pegou = conta[e.vai] > 0 && conta[e.vai] === Math.max(...conta); // vale o destino mais votado; empate favorece a equipe
  e.log.push({ de: e.cid, para: e.op[e.vai], pegou, votos: Object.fromEntries(e.det.map((p) => [p, e.op[e.votos[p]]])), falsas: e.pistas.filter((x) => x.falsa).length }); if (!pegou) e.escapou++;
  e.cid = e.op[e.vai]; e.rota.push(e.cid); const faltam = TOTAL - e.log.length;
  if (e.escapou >= ESCAPA) { e.fim = { venceu: [e.ladrao], texto: 'O ladrão escapou!' }; return; } if (e.escapou + faltam < ESCAPA) { e.fim = { venceu: [...e.det], texto: 'A equipe fechou o cerco!' }; return; }
  novaRodada(e);
}
export default {
  id: 'ladrao', nome: 'Você é o ladrão', cor: '#4b3b78', min: 3, max: 7,
  resumo: 'Uma pessoa foge pelo mundo e escolhe que pistas deixa. As outras tentam adivinhar para onde ela foi.',
  regras: ['A cada viagem, quem foge escolhe um destino entre quatro e deixa duas pistas.', 'As pistas podem ser plantadas: falam de outra cidade. Quem foge tem quatro para gastar no jogo inteiro.', 'A equipe lê as pistas, pode conferir uma delas (duas vezes no jogo) e vota no destino. Vale o destino mais votado, e empate favorece a equipe.', 'Quem foge vence se despistar a equipe duas vezes em seis viagens.', 'Os robôs têm assuntos em que se atrapalham. Quem foge conhece a ficha deles.'],
  opcoes: [
    { id: 'quem', nome: 'Quem foge', padrao: 'eu', valores: [['eu', 'Quem criou a sala'], ['roda', 'Uma pessoa por vez'], ['robo', 'Um robô']] },
    { id: 'regiao', nome: 'Onde', padrao: 'mundo', valores: [['mundo', 'O mundo todo'], ['europa', 'Europa'], ['sul', 'América do Sul'], ['brasil', 'Brasil'], ['maravilhas', 'As maravilhas do mundo'], ['jp', 'Japão']] },
    { id: 'plantadas', nome: 'Pistas plantadas', padrao: 4, valores: [[3, 'Três'], [4, 'Quatro'], [5, 'Cinco']] }, NIVEL,
  ],
  criar(js, op, agora, robos = []) {
    const pcs = js.filter((p) => robos.includes(p)), gente = js.filter((p) => !robos.includes(p)), ladrao = op.quem === 'robo' && pcs.length ? pcs[0] : op.quem === 'roda' ? sorteia(gente.length ? gente : js) : js[0], det = js.filter((p) => p !== ladrao), regiao = op.regiao || 'mundo', dentro = !!REGIOES[regiao].dentro, ini = sorteia(cidadesDe(regiao)).id;
    const e = { js, ladrao, det, regiao, n: 100 + acaso(900), cid: ini, rota: [ini], log: [], escapou: 0, plantou: 0, total: op.plantadas || 4, confere: CONFERE, fraco: Object.fromEntries(det.filter((p) => pcs.includes(p)).map((p) => [p, mistura(TIPOS(dentro)).slice(0, 3)])), trofeu: sorteia(NOMES) }; novaRodada(e); return e;
  },
  vez: (e) => (e.fase === 'foge' ? [e.ladrao] : e.det.filter((p) => e.votos[p] === undefined)),
  jogar(e, pid, m) {
    if (e.fase === 'foge') {
      if (pid !== e.ladrao) erro('Espere: quem foge ainda está escolhendo.'); if (!inteiro(m.vai, 4)) erro('Escolha um destino.'); const l = Array.isArray(m.pistas) ? m.pistas : []; if (l.length !== 2 || l.some((x) => !inteiro(x?.t, 4) || !inteiro(x?.de, 4)) || l[0].t === l[1].t) erro('Escolha duas pistas de assuntos diferentes.');
      const falsas = l.filter((x) => x.de !== m.vai).length; if (falsas > resta(e)) erro('Acabaram as pistas plantadas.'); e.plantou += falsas; e.vai = m.vai; e.pistas = l.map((x) => ({ t: e.tipos[x.t], txt: FRASE[e.tipos[x.t]](LUGAR[e.op[x.de]], acaso(6)), de: x.de, falsa: x.de !== m.vai })); e.fase = 'caca'; return;
    }
    if (!e.det.includes(pid)) erro('Agora é a vez de quem caça.'); if (m.confere !== undefined) { if (!e.confere) erro('A equipe já conferiu duas pistas.'); if (!inteiro(m.confere, 2) || e.ditas[m.confere] !== undefined) erro('Escolha uma pista para conferir.'); e.confere--; e.ditas[m.confere] = !e.pistas[m.confere].falsa; return; }
    if (!inteiro(m.voto, 4) || e.votos[pid] !== undefined) erro('Escolha um destino.'); e.votos[pid] = m.voto; if (e.det.every((p) => e.votos[p] !== undefined)) apura(e);
  },
  visao(e, pid) {
    const foge = pid === e.ladrao, tudo = foge || !!e.fim;
    return { js: e.js, fase: e.fase, ladrao: e.ladrao, det: e.det, regiao: e.regiao, n: e.n, cid: e.cid, op: e.op, tipos: foge ? e.tipos : null, resta: null, planta: resta(e), total: e.total, confere: e.confere, log: e.log, escapou: e.escapou, rota: e.rota, foge, trofeu: e.trofeu, fraco: foge ? e.fraco : null, votou: Object.keys(e.votos), meu: e.votos[pid] ?? null, ditas: e.ditas, pistas: e.pistas ? e.pistas.map((x) => (tudo ? x : { t: x.t, txt: x.txt })) : null, vai: tudo ? e.vai : null, fim: e.fim || null };
  },
  bot(e, pid, nivel) {
    if (e.fase === 'foge') { const vai = acaso(4), t = mistura(seq(4)).slice(0, 2), r = resta(e), faltam = TOTAL - e.log.length, s = Math.random(), de = (vai + 1 + acaso(3)) % 4, n = r >= 2 && s < Math.max(0.3, r / (2 * faltam)) ? 2 : r && s < 0.65 ? 1 : 0; return { vai, pistas: t.map((x, i) => ({ t: x, de: i < n ? de : vai })) }; }
    const sabe = { facil: 0.62, medio: 0.8, dificil: 0.93 }[nivel] ?? 0.8, fraco = e.fraco[pid] || [], le = e.pistas.map((x, i) => (e.ditas[i] === false ? null : Math.random() < (fraco.includes(x.t) ? 0.25 : sabe) ? x.de : null)), ok = le.filter((x) => x !== null), briga = ok.length === 2 && ok[0] !== ok[1];
    if (e.confere && resta(e) >= 0 && e.plantou >= 0 && !Object.keys(e.ditas).length && Math.random() < (briga ? 0.75 : 0.12)) return { confere: acaso(2) };
    const certa = [0, 1].find((i) => e.ditas[i] === true && le[i] !== null); if (certa !== undefined) return { voto: le[certa] }; const fora = [0, 1].filter((i) => e.ditas[i] === false).map((i) => e.pistas[i].de); return { voto: ok.length ? sorteia(ok) : sorteia(seq(4).filter((x) => !fora.includes(x))) };
  },
  demora: (e) => (e.fase === 'foge' ? 2600 : 1500) + Math.random() * 1800,
  pontos: () => null,
  denovo: () => 'Jogar de novo',
  status: (v, ctx) => (v.fim ? '' : v.fase === 'foge' ? (v.foge ? 'Sua vez de fugir' : `${esc(ctx.nome(v.ladrao, true))} está fazendo as malas…`) : v.foge ? 'A equipe está discutindo as suas pistas' : v.meu !== null ? 'Voto dado. Esperando os outros' : 'Para onde a pessoa foi?'),
  musica: (v, L) => (v.fim ? { nome: v.fim.venceu.length > 1 === !v.foge ? 'triunfo' : 'derrota', sem: v.n } : { nome: v.fase === 'foge' || L.x ? 'vilao' : v.cid, sem: v.log.length, hora: 14, tempo: 'sol', fundo: LUGAR[v.cid].fundo }),
  desenhar(v, ctx) {
    const L = ctx.local, c = LUGAR[v.cid], u = v.log.at(-1); if (L.rod !== v.log.length) Object.assign(L, { rod: v.log.length, vai: null, pi: [] }); const nome = (p) => esc(ctx.nome(p, true));
    const placar = `<ol class="fugasL" aria-label="Viagens">${seq(TOTAL).map((i) => `<li class="${v.log[i] ? (v.log[i].pegou ? 'pegou' : 'escapou') : i === v.log.length && !v.fim ? 'agora' : ''}">${v.log[i] ? (v.log[i].pegou ? '🔎' : '💨') : i + 1}</li>`).join('')}</ol>`;
    const ultima = u ? `<p class="ultimaL"><b>${LUGAR[u.de].nome} → ${LUGAR[u.para].nome}.</b> ${u.pegou ? 'A equipe acertou.' : 'A equipe foi despistada!'} ${u.falsas ? `${u.falsas === 1 ? 'Uma pista era plantada' : 'As duas pistas eram plantadas'}.` : 'As pistas eram verdadeiras.'} ${Object.entries(u.votos).map(([p, x]) => `${nome(p)}: ${LUGAR[x].nome}`).join('; ')}.</p>` : '';
    const topo = `<div class="topoL"><div class="quadroC">${cena(c, 14, { tempo: 'sol' })}<div class="placaC"><img src="${bandeira(c, v.regiao)}" alt=""><div><b>${c.nome}</b><small>${terraDe(c, v.regiao)}</small></div></div></div>${placar}<p class="contaL">Despistou <b>${v.escapou} de ${ESCAPA}</b>. Pistas plantadas que restam: <b>${v.planta}</b>. Conferências da equipe: <b>${v.confere}</b>.</p>${ultima}</div>`;
    if (v.fim) return `<div class="rastro ladraoJ">${topo}<section class="papel"><h3>${v.fim.venceu.length > 1 || v.fim.venceu[0] !== v.ladrao ? `${nome(v.ladrao)} entregou ${v.trofeu} e o tesouro.` : `${nome(v.ladrao)} sumiu no mapa e deixou só ${v.trofeu}.`}</h3><p><b>O caminho:</b> ${v.rota.map((x) => LUGAR[x].nome).join(', ')}.</p></section></div>`;

    if (v.fase === 'foge' && v.foge) {
      const vai = L.vai, pi = L.pi || [], falsas = pi.filter((x) => x.de !== vai).length, pronto = vai !== null && pi.length === 2;
      return `<div class="rastro ladraoJ">${topo}<section class="papel passoL"><h3>1. Para onde você vai?</h3><div class="opD op4">${v.op.map((x, i) => `<button data-k="v${i}" data-a="vai" data-x="${i}" aria-pressed="${vai === i}">${LUGAR[x].nome}<small>${terraDe(LUGAR[x], v.regiao)}</small></button>`).join('')}</div></section>
        ${vai === null ? '' : `<section class="papel passoL"><h3>2. Que duas pistas você deixa?</h3><p class="miudo">Toque num assunto. Tocar de novo troca a cidade de que a pista fala: se não for o seu destino, ela é plantada.</p><ul class="pistasL">${v.tipos.map((t, i) => { const k = pi.findIndex((x) => x.t === i), x = pi[k], falsa = x && x.de !== vai; return `<li class="${x ? 'usada' : ''} ${falsa ? 'falsaL' : ''}"><button data-k="t${i}" data-a="pista" data-x="${i}" aria-pressed="${!!x}"><b>${TEMA[t]}</b><span>${LUGAR[v.op[x ? x.de : vai]][t]}</span><small>${x ? (falsa ? `plantada: ${LUGAR[v.op[x.de]].nome}` : 'verdadeira') : 'não usar'}</small></button>${x ? `<button class="discreto" data-k="r${i}" data-a="tira" data-x="${i}">Tirar</button>` : ''}</li>`; }).join('')}</ul>${Object.keys(v.fraco).length ? `<p class="miudo">Na ficha da equipe: ${Object.entries(v.fraco).map(([p, l]) => `${nome(p)} se atrapalha com ${l.map((t) => TEMA[t].toLowerCase()).join(', ')}`).join('; ')}.</p>` : ''}
        <button class="bt grande" data-k="foge" ${pronto && falsas <= v.planta ? `data-m="${jm({ vai, pistas: pi })}"` : 'disabled'}>${!pronto ? 'Escolha duas pistas' : falsas > v.planta ? 'Faltam pistas plantadas' : `Fugir ${noLugar.para(LUGAR[v.op[vai]])}`}</button></section>`}</div>`;
    }
    const joga = !v.foge && v.det.includes(ctx.eu) && v.meu === null, dentro = !!REGIOES[v.regiao].dentro;
    return `<div class="rastro ladraoJ">${topo}${!v.pistas ? '<section class="papel"><p>Enquanto a mala fecha, a equipe toma café e desconfia de todo mundo.</p></section>' : `<section class="papel passoL"><h3>As pistas</h3><ul class="pistasL">${v.pistas.map((x, i) => `<li class="usada ${v.ditas[i] === false || (v.foge && x.falsa) ? 'falsaL' : ''}"><p><b>${TEMA[x.t]}</b><span>A pessoa ${x.txt}.</span><small>${v.ditas[i] === undefined ? (v.foge ? (x.falsa ? 'plantada' : 'verdadeira') : '') : v.ditas[i] ? 'Conferida: verdadeira' : 'Conferida: plantada!'}</small></p>${joga && v.confere && v.ditas[i] === undefined ? `<button class="bt claro" data-k="c${i}" data-m="${jm({ confere: i })}">Conferir</button>` : ''}</li>`).join('')}</ul></section>
      <section class="papel passoL"><h3>${v.foge ? 'Os destinos possíveis' : 'Seu voto'}</h3>${mapa({ de: v.cid, para: v.op.map((x) => [x, 0]) })}<div class="opD op4">${v.op.map((x, i) => `<button data-k="d${i}" ${joga ? `data-m="${jm({ voto: i })}"` : 'disabled'} aria-pressed="${v.meu === i || (v.foge && v.vai === i)}">${LUGAR[x].nome}<small>${L.tema ? LUGAR[x][L.tema] : terraDe(LUGAR[x], v.regiao)}</small></button>`).join('')}</div>${v.foge ? '' : `<p class="miudo">Almanaque, por assunto:</p><div class="escolheP">${TIPOS(dentro).map((t) => `<button data-k="a${t}" data-a="tema" data-x="${t}" aria-pressed="${L.tema === t}">${TEMA[t]}</button>`).join('')}</div>`}<p class="miudo">Já votaram: ${v.votou.length} de ${v.det.length}.</p></section>`}</div>`;
  },
  acoes: {
    vai(ctx, x) { Object.assign(ctx.local, { vai: +x, pi: [] }); ctx.redesenhar(); },
    pista(ctx, x) { const L = ctx.local, l = (L.pi ||= []), k = l.findIndex((y) => y.t === +x); if (k < 0) { if (l.length > 1) l.shift(); l.push({ t: +x, de: L.vai }); } else l[k] = { t: +x, de: (l[k].de + 1) % 4 }; ctx.redesenhar(); },
    tira(ctx, x) { ctx.local.pi = ctx.local.pi.filter((y) => y.t !== +x); ctx.redesenhar(); },
    tema(ctx, x) { ctx.local.tema = ctx.local.tema === x ? null : x; ctx.redesenhar(); },
  },
};
