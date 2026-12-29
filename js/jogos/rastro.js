import { NIVEL, acaso, erro, esc, inteiro, jm, seq, sorteia } from '../util.js?v=620dd2ce';
import { FRONTEIRAS, TERRA, ponto } from '../dados/mapa.js?v=620dd2ce';
import { CALMAS, ESTILO_FUGA, FUGAS, cena as cenaCidade, clima, retrato, trajeto, voo as globo } from '../cenario.js?v=620dd2ce';
import { IMAGINARIAS, LUGAR, TODAS } from '../miragem/imaginario.js?v=620dd2ce';
import { AGENCIA, AT, ESCALA, FRASE, GANGUE, INICIO, LUGARES, MANIAS, PECA, TRACOS, andar, chega, conversa, dados, destinos, doRival, dorme, fechado, gerar, gira, horaDe, letras, novoTime, pego, perdido, quando, tipoDe, voo } from '../miragem/caso.js?v=620dd2ce';
import { DIFICIL, MODO, REGIOES, bandeira, cidadesDe, terraDe, transporte } from '../miragem/mundo.js?v=620dd2ce';
import { CAPITULOS, EM_BREVE, HISTORIA, OBJ, REGRAS, TEMPORADAS, avulso } from '../miragem/campanha.js?v=620dd2ce';
import { ESCOLA, PAISES, aulasFeitas, conselho, proximaAula } from '../miragem/escola.js?v=620dd2ce';
import { guarda as cofre } from '../perfis.js?v=620dd2ce';
import { ELENCO, casa, iconeAba, ilha, peca, testemunha } from '../miragem/arte.js?v=620dd2ce';

// Rastro da Miragem: campanha de detetive em temporadas, caso do dia e casos sem fim.
// As regras dos casos ficam em miragem/caso.js; a história, em miragem/campanha.js.
export { GANGUE, TRACOS };
const FICHAS = { prender: TRACOS, autenticar: PECA, traidor: ESCALA };
const quem = (c) => (c.obj === 'prender' ? GANGUE : c.cat);
const FIM = { ok: { prender: 'Caso resolvido!', autenticar: 'Peça recuperada!', reunir: 'Coleção completa!', traidor: 'Traidor descoberto!' }, errado: 'Escolha errada: o caso escapou!', prazo: 'O prazo acabou!', rival: 'Hugo chegou primeiro!' };
const lerCarreira = () => cofre.ler('miragem-carreira') || {};
export const proximoCap = (car) => Math.min(HISTORIA, Math.max(0, ...Object.keys(car?.est || {}).map((x) => +x + 1)));
const hoje = (agora) => { const d = new Date(agora || Date.now()); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };

function comeca(e, cfg, semente) {
  if (cfg.temp !== undefined) cfg = { ...cfg, regiao: TEMPORADAS[cfg.temp].regiao, folga: cfg.obj === 'reunir' ? cfg.folga : 1 + (cfg.folga - 1) * TEMPORADAS[cfg.temp].aperto };
  if (cfg.evita !== undefined) cfg = { ...cfg, culpado: 1 + acaso(AGENCIA.length - 1) };
  const R = dados(semente), c = gerar({ ...cfg, sempreMente: cfg.sempre }, R);
  c.tribunal = !!(c.reg.fora && c.obj === 'prender'); c.tesouro = cfg.tesouro || c.tesouro;
  e.caso = c; e.fase = 'caso'; const ks = e.modo === 'juntos' ? ['todos'] : e.js; e.times = Object.fromEntries(ks.map((k) => [k, { ...novoTime(c), ...(cfg.pronto ? { mandado: c.culpado } : {}) }]));
}
const chave = (e, pid) => (e.modo === 'juntos' ? 'todos' : pid);
function encerra(e, pid, T, como) {
  T.fim = como;
  if (como === 'ok') { const c = e.caso, p = (T.t - INICIO) / (c.prazo - INICIO), q = (T.t - INICIO) / c.ideal; T.estrelas = c.obj === 'reunir' ? (q <= 1.2 ? 3 : q <= 1.5 ? 2 : 1) : 1 + (T.erros ? 0 : 1) + (p <= 0.62 ? 1 : 0); }
  if (e.modo === 'juntos') { e.fim = { venceu: como === 'ok' ? [...e.js] : [], texto: como === 'ok' ? FIM.ok[e.caso.obj] : FIM[como] }; return; }
  if (como === 'ok') e.fim = { venceu: [pid] };
  else if (e.js.every((p) => e.times[p].fim)) e.fim = { venceu: [], texto: 'Ninguém resolveu o caso desta vez.' };
}
const aprende = (T, x) => { if (!T.leis.includes(x)) T.leis.push(x); };
// Pedir o mandado (ou acusar) depende de onde e de quando
function mandado(e, T, m, pid) {
  const c = e.caso, q = quem(c)[m], id = T.cid, h = horaDe(T.t);
  const recusa = (horas, txt, lei) => { T.t = dorme(T.t + horas); if (lei) { aprende(T, id); T.notas.push({ lei: id }); } return txt; };
  if (c.pane && T.t >= c.pane[0] && T.t < c.pane[1]) return recusa(1, `Sistema fora do ar. Previsão de volta: ${quando(c.pane[1])}.`);
  if (c.tribunal) {
    if (!LUGAR[id].imag) erro('Aqui não dá: neste caso, o mandado só vale se for pedido num país fora do mapa.');
    if (id === 'ninhoalto') { T.erros++; T.mandado = null; return recusa(6, 'O juiz avisou a quadrilha! O mandado não vale, e lá se foram 6 horas.', true); }
    if (id === 'portobruma' && h >= 14) return recusa(1, 'O tribunal de Porto Bruma já desligou o sistema hoje.', true);
    if (id === 'santelmo' && new Set(T.notas.filter((n) => n.a).map((n) => n.a)).size < 3) return recusa(2, 'A juíza de Santelmo quer pelo menos três provas.', true);
    if (id === 'altavigia') { aprende(T, id); }
  }
  T.mandado = m; T.log.push({ pid, m }); return c.obj === 'prender' ? `Mandado emitido para ${q.nome}.` : `Acusação registrada: ${AGENCIA[m].nome}.`;
}
function investiga(e, T, i, pid) {
  const c = e.caso, id = T.cid, vistos = (T.visto[id] ||= []); if (vistos.includes(i)) erro('Você já conversou aqui.'); if (fechado(c, T, i)) erro('Hugo passou antes: esta testemunha já foi embora.');
  destinos(c, T); vistos.push(i); T.t = dorme(T.t + conversa(id)); if (id === 'selene') aprende(T, id);
  const w = c.gente[id]?.[i], nota = { cid: id, k: c.lug[id][i], pid }; T.notas.push(nota);
  if (c.obj === 'reunir') {
    if (w.peca) { if (pego(c, T, id)) nota.levou = true; else if (T.itens.includes(id)) nota.nada = true; else { T.itens.push(id); nota.peca = true; } } else if (w.em !== undefined && !T.itens.includes(id)) nota.em = w.em; else nota.nada = true;
    return;
  }
  if (!w) { if (c.sosia[id]) { nota.sosia = true; nota.dest = FRASE[tipoDe(nota.k, c.dentro)](LUGAR[c.sosia[id]]); } else nota.nada = true; return; }
  if (w.fim !== undefined) {
    if (!w.fim) { nota.perto = true; return; }
    nota.achou = true; if (c.obj === 'autenticar') { T.leilao = true; return; }
    return encerra(e, pid, T, T.mandado === c.culpado ? 'ok' : 'errado');
  }
  if (w.fato) nota.fato = w.fato; if (w.dois) nota.dois = true; else if (w.cif) nota.cif = w.cif; else nota.dest = FRASE[w.d](LUGAR[w.para]);
  if (w.p) { nota.a = w.p.a; nota.v = w.p.v; if (w.p.nega) nota.nega = true; if (w.p.peruca) nota.peruca = w.p.peruca; }
}
const confere = (e, pid, T) => { // relógio, parceiro, rival e metas
  const c = e.caso; if (T.fim) return; andar(c, T); if (T.leilao) return;
  if (c.obj === 'reunir') { if (T.itens.length >= c.meta) return encerra(e, pid, T, 'ok'); if (c.hugo && doRival(c, T) >= c.meta) return encerra(e, pid, T, 'rival'); }
  if (c.rivalFim && T.t >= c.rivalFim) return encerra(e, pid, T, 'rival');
  if (T.t > c.prazo) encerra(e, pid, T, 'prazo');
};

export default {
  id: 'rastro', nome: 'Rastro da Miragem', cor: '#6B4FB0', min: 1, max: 8, semGente: true,
  resumo: `Uma história em cinco temporadas e ${HISTORIA} capítulos. Siga pistas, desconfie de testemunhas e descubra quem é a Madame Miragem.`,
  regras: ['Escolha o capítulo no Quartel-General. Cada temporada tem um objetivo: prender, reunir, autenticar ou desmascarar.', 'Em cada cidade, converse com as testemunhas. As pistas são de geografia: moeda, língua, bandeira, comida, monumentos. Na dúvida, abra o Almanaque.', 'Viaje para a cidade que combina com as pistas. Se ninguém viu nada, você errou: siga direto para outra opção, a não ser que o lugar seja de difícil acesso.', 'Peça o mandado, ou acuse, antes de achar a pessoa na última cidade.', 'Conversar leva 2 horas, viajar depende da distância (perto se vai de carro, ônibus, trem ou barco), e à noite você dorme. Fique de olho no prazo.', 'Novidades aparecem ao longo da história: mentiras, códigos, rivais, parceiros, países fora do mapa. O começo do capítulo explica cada uma.'],
  opcoes: [
    { id: 'tipo', nome: 'O que jogar', padrao: 'campanha', valores: [['campanha', 'História'], ['escola', 'Escola de agentes'], ['dia', 'Caso do dia'], ['livre', 'Casos sem fim']], ajuda: 'A escola ensina o jogo em oito missões curtas. O caso do dia é igual para todo mundo. Os casos sem fim misturam tudo.' },
    { id: 'nivel2', nome: 'Dificuldade', padrao: 'recruta', valores: [['recruta', 'Recruta'], ['agente', 'Agente'], ['lenda', 'Lenda']], so: (op) => op.tipo === 'livre' },
    { id: 'modo', nome: 'Com mais gente', padrao: 'juntos', valores: [['juntos', 'Mesma equipe'], ['corrida', 'Quem resolve primeiro']] },
    { id: 'memo', nome: 'Leis dos países imaginários', padrao: 'eu', valores: [['eu', 'Eu que lembre'], ['agencia', 'A Agência anota']], so: (op) => !['dia', 'escola'].includes(op.tipo) },
    { id: 'ordem', nome: 'Capítulos', padrao: 'ordem', valores: [['ordem', 'Abrir pela ordem'], ['todos', 'Todos abertos']], so: (op) => op.tipo === 'campanha' }, NIVEL,
  ],
  criar(js, op, agora) {
    const e = { v2: true, js, modo: op.modo, tipo: op.tipo || 'campanha', memo: op.memo, n: 100 + acaso(900), times: {}, fase: 'qg' };
    if (e.tipo === 'dia') { const d = hoje(agora), R = dados('dia' + d); e.dia = d; e.cfg = avulso(R.um(['recruta', 'agente', 'agente', 'lenda']), R); comeca(e, e.cfg, 'caso' + d); }
    else if (e.tipo === 'livre') { const s = `${agora}${Math.random()}`; e.cfg = avulso(op.nivel2, dados(s)); comeca(e, e.cfg, s + 'x'); }
    else if (e.tipo === 'escola' && proximaAula(lerCarreira()) >= 0) { e.aula = proximaAula(lerCarreira()); comeca(e, ESCOLA[e.aula], `e${agora}${Math.random()}`); }
    else { e.tipo = 'campanha'; e.aberto = op.ordem === 'todos' ? HISTORIA - 1 : Math.min(HISTORIA - 1, proximoCap(lerCarreira())); e.prox = Math.min(HISTORIA - 1, proximoCap(lerCarreira())); }
    return e;
  },
  vez: (e) => (e.fase === 'qg' || e.modo === 'juntos' ? e.js : e.js.filter((p) => !e.times[p].fim)),
  jogar(e, pid, m) {
    if (e.fase === 'qg' && m.aula !== undefined) { if (!inteiro(m.aula, ESCOLA.length)) erro('Escolha uma missão da lista.'); e.aula = m.aula; comeca(e, ESCOLA[m.aula], `e${e.n}${Math.random()}`); return; }
    if (e.fase === 'qg') { if (!inteiro(m.cap, e.aberto + 1)) erro('Esse capítulo ainda está fechado.'); e.cap = m.cap; comeca(e, CAPITULOS[m.cap], `${e.n}${Math.random()}`); return; }
    if (m.cap !== undefined || m.aula !== undefined) return;
    const c = e.caso, T = e.times[chave(e, pid)]; let aviso;
    if (m.mand !== undefined) {
      if (c.obj === 'reunir' || !inteiro(m.mand, quem(c).length)) erro('Escolha alguém da lista.');
      if (c.obj === 'autenticar') { if (!T.leilao) erro('Primeiro encontre o leilão, na última cidade.'); T.mandado = m.mand; encerra(e, pid, T, m.mand === c.culpado ? 'ok' : 'errado'); return; }
      aviso = mandado(e, T, m.mand, pid);
    } else if (m.inv !== undefined) { if (!inteiro(m.inv, 3)) erro('Escolha um lugar.'); if (T.leilao) erro('O leilão começou: escolha a peça.'); investiga(e, T, m.inv, pid); }
    else if (m.manda !== undefined) {
      const d = destinos(c, T), P = T.par; if (!P || !inteiro(m.manda, d.length)) erro('Escolha um destino.'); if (P.em) erro('Téo ainda está viajando.');
      const x = d[m.manda]; if (x === P.cid) erro('Téo já está lá.'); Object.assign(P, { em: T.t + voo(P.cid, x) + (c.obj === 'reunir' ? 4 : 1), cid: x, res: null }); T.log.push({ pid, par: x }); aviso = `Téo embarcou para ${LUGAR[x].nome}.`;
    } else if (m.espera !== undefined) { T.t = dorme(T.t + 3); }
    else {
      const d = destinos(c, T); if (!inteiro(m.voa, d.length)) erro('Escolha um destino.'); if (T.leilao) erro('O leilão começou: escolha a peça.');
      const de = T.cid, i = c.rota.indexOf(de), x = d[m.voa], direto = dorme(T.t + voo(de, x)); T.t = chega(T.t, de, x); T.cid = x; T.idas.push(x); T.modo = transporte(de, x).modo; if (x === c.mania) T.mania = GANGUE[c.culpado].mania; T.entrou = T.t; if (T.par && T.par.cid === x && !T.par.em) T.par.res = null;
      if (T.t > direto) { aprende(T, x); T.notas.push({ lei: x }); aviso = 'A fronteira de Mirapasso estava fechada. Você esperou até as 7h.'; }
      destinos(c, T); T.log.push({ pid, voo: x }); const k = c.rota.indexOf(x);
      if (c.obj !== 'reunir') { if (k < 0) T.erros++; T.sinal = k > 0 && (k === i + 1 || (i < 0 && k === T.achou + 1)); T.achou = Math.max(T.achou, k); }
    }
    confere(e, pid, T); return aviso;
  },
  visao(e, pid) {
    if (!e.v2) throw new Error('caso de uma versão antiga');
    const geral = { fase: e.fase, js: e.js, modo: e.modo, n: e.n, tipo: e.tipo, memo: e.memo, dia: e.dia };
    if (e.fase === 'qg') return { ...geral, aberto: e.aberto, prox: e.prox };
    const c = e.caso, T = e.times[chave(e, pid)] || e.times[Object.keys(e.times)[0]], abre = !!e.fim || !!T.fim, L = c.ligou?.[T.cid];
    return {
      ...geral, cap: e.cap, aula: e.aula ?? null, semPrazo: c.prazo === 9999, alvo: e.aula != null && ESCOLA[e.aula].pronto ? c.culpado : null, obj: c.obj, reg: Object.keys(c.reg), tribunal: c.tribunal, tesouro: c.tesouro, inicio: c.inicio || c.rota[0], cid: T.cid, t: T.t, prazo: c.prazo, notas: T.notas, mandado: T.mandado, idas: T.idas, sinal: T.sinal, regiao: c.regiao || 'mundo', modo: T.modo || 'aviao', mania: T.mania || null, dificil: perdido(c, T) && DIFICIL.has(T.cid), meu: T.fim, ult: T.log.at(-1) || null, leilao: !!T.leilao, erros: T.erros, leis: T.leis,
      lug: c.lug[T.cid], visto: T.visto[T.cid] || [], fechado: seq(3).filter((i) => !(T.visto[T.cid] || []).includes(i) && fechado(c, T, i)), voos: destinos(c, T).map((x) => [x, voo(T.cid, x), transporte(T.cid, x).modo]), total: c.rota.length, cat: c.cat || null,
      par: T.par ? { cid: T.par.cid, em: T.par.em, horas: destinos(c, T).map((x) => voo(T.par.cid, x)) } : null, ligou: L ? { para: L.para, senha: L.senha } : null, pane: c.pane && T.t >= c.pane[0] && T.t < c.pane[1] ? c.pane[1] : null,
      hugo: c.rival ? { cidade: c.rival.filter((x) => x <= T.t).length } : c.hugo ? { tem: doRival(c, T), vai: c.hugo.find(([, t]) => t > T.t) || null, levou: c.hugo.filter(([x]) => pego(c, T, x)).map(([x]) => x) } : null,
      cartas: c.cartas || null, itens: T.itens, meta: c.meta,
      outros: e.modo === 'corrida' ? Object.fromEntries(e.js.map((p) => [p, e.times[p].fim === 'ok' ? 'resolveu!' : e.times[p].fim ? 'fora' : c.obj === 'reunir' ? `${e.times[p].itens.length} de ${c.meta}` : `cidade ${e.times[p].achou + 1} de ${c.rota.length}`])) : null,
      culpado: abre ? c.culpado ?? null : null, rota: abre ? c.rota : null, estrelas: abre ? T.estrelas || 0 : null, ideal: abre ? c.ideal : null,
      mentiras: abre && c.gente ? T.notas.filter((n) => n.fato && c.gente[n.cid]?.find((w) => w.mente && w.fato === n.fato)).map((n) => ({ cid: n.cid, k: n.k, fato: n.fato })) : null, falsas: abre && c.ligou ? T.idas.filter((x, i, l) => l.indexOf(x) === i && c.ligou[x]?.falsa) : null, fim: e.fim,
    };
  },
  bot(e, pid, nivel) {
    if (e.fase === 'qg') return { cap: Math.min(e.prox, e.aberto) };
    const c = e.caso, T = e.times[chave(e, pid)], i = c.rota.indexOf(T.cid), vistos = T.visto[T.cid] || [], livre = seq(3).filter((x) => !vistos.includes(x) && !fechado(c, T, x)), sabe = { facil: 0.55, medio: 0.78, dificil: 0.95 }[nivel], d = destinos(c, T), chuta = (n) => (Math.random() < sabe ? c.culpado : acaso(n));
    if (T.leilao) return { mand: chuta(8) };
    if (c.obj === 'reunir') {
      const falta = c.rota.filter((x) => !T.itens.includes(x) && !pego(c, T, x));
      if (falta.includes(T.cid) && livre.length) { const certo = seq(3).find((k) => c.gente[T.cid][k].peca); return { inv: livre.includes(certo) && Math.random() < sabe ? certo : sorteia(livre) }; }
      const x = falta.filter((y) => y !== T.cid)[0]; return { voa: x && Math.random() < sabe ? d.indexOf(x) : acaso(d.length) };
    }
    if (i < 0) { const certo = d.indexOf(c.rota[T.achou + 1]), v = certo >= 0 && Math.random() < sabe ? certo : d.findIndex((x) => c.rota.includes(x)); return { voa: v >= 0 ? v : 0 }; }
    const ultimo = i === c.rota.length - 1, bom = !c.pane || T.t < c.pane[0] || T.t >= c.pane[1], lei = !c.tribunal || (LUGAR[T.cid].imag && T.cid !== 'ninhoalto' && !(T.cid === 'portobruma' && horaDe(T.t) >= 14) && !(T.cid === 'santelmo' && i < 3));
    if (c.obj !== 'autenticar' && T.mandado === null && i >= c.rota.length - 2 && lei) return bom ? { mand: chuta(quem(c).length) } : { espera: 1 };
    if (ultimo) return { inv: livre.length ? sorteia(livre) : 0 };
    if (vistos.length < (nivel === 'dificil' ? 2 : 1 + acaso(2)) && livre.length) return { inv: sorteia(livre) };
    return { voa: Math.random() < sabe ? d.indexOf(c.rota[i + 1]) : acaso(d.length) };
  },
  demora: (e, pid, op) => (e.fase === 'qg' ? 60000 : ({ facil: 14000, medio: 10000, dificil: 7000 }[op.nivel] || 9000) * (0.7 + Math.random() * 0.6)),
  pontos: () => null,
  status: (v) => (v.fim ? '' : v.meu ? 'Seu caso terminou. Acompanhe os outros!' : null),
  denovo: (v) => (v.tipo === 'escola' ? (!v.fim?.venceu.length ? 'Tentar outra vez' : v.aula + 1 < ESCOLA.length ? 'Próxima missão' : 'Começar a história') : v.aula != null ? 'Voltar ao Quartel-General' : v.tipo !== 'campanha' ? null : v.fim?.venceu.length ? (v.cap + 1 < HISTORIA ? 'Continuar a história' : 'Voltar ao Quartel-General') : 'Tentar outra vez'),
  // guarda a carreira neste aparelho
  terminou(v, ctx, guarda) {
    if (!v.js.includes(ctx.eu) || v.fase !== 'caso') return;
    const c = { casos: 0, selos: [], presos: [], est: {}, leis: [], escola: {}, ...(guarda.ler('miragem-carreira') || {}) };
    c.selos = [...new Set([...c.selos, ...v.idas])]; c.leis = [...new Set([...c.leis, ...v.leis])];
    if (v.aula != null) { abaQG = -1; if (v.meu === 'ok') c.escola = { ...c.escola, [v.aula]: Math.max(c.escola[v.aula] || 0, v.estrelas) }; } else if (v.meu === 'ok') { abaQG = null; c.casos++; if (v.obj === 'prender') c.presos = [...new Set([...c.presos, v.culpado])]; if (v.cap !== undefined && v.cap !== null) c.est = { ...c.est, [v.cap]: Math.max(c.est[v.cap] || 0, v.estrelas) }; }
    guarda.por('miragem-carreira', c);
  },
  desenhar(v, ctx) {
    if (v.fase === 'qg') return quartel(v, ctx);
    const L = ctx.local, cid = LUGAR[v.cid], joga = v.js.includes(ctx.eu) && !v.meu && !v.fim, h = horaDe(v.t);
    if (v.meu || v.fim) return jornal(v, ctx);
    if (!L.viu) return briefing(v, ctx);
    if (ctx.novo && L.cid && L.cid !== v.cid) { L.voo = { de: L.cid, para: v.cid, k: v.idas.length }; ctx.depois(3200, () => { L.voo = null; }); if (v.modo === 'aviao') ctx.efeito('aviao'); L.aba = 'cidade'; L.fala = null; }
    if (ctx.novo && L.nn !== undefined && v.notas.length > L.nn) { L.fala = v.notas.length - 1; if (!v.notas.at(-1).par || L.aba === undefined) L.aba = 'cidade'; ctx.efeito(v.notas.at(-1).nada ? 'erro' : v.notas.at(-1).perto || v.notas.at(-1).sosia ? 'vulto' : 'pista'); }
    if (ctx.novo && L.mand !== undefined && v.mandado !== L.mand && v.mandado !== null) ctx.efeito('carimbo'); L.mand = v.mandado;
    if (ctx.novo && v.leilao && !L.leiloou) { L.leiloou = true; L.aba = 'suspeitos'; }
    L.cid = v.cid; L.nn = v.notas.length;
    if (L.voo) return `<div class="rastro">${v.modo !== 'aviao' ? trajeto(v.modo, h) : globo(L.voo.de, L.voo.para, h, 3000) || mapa({ de: L.voo.de, para: [[L.voo.para, 0]], voa: true, k: L.voo.k, fora: v.reg.includes('fora') })}<p class="legendaV">${MODO[v.modo][1]} para <b>${cid.nome}</b>…</p></div>`;
    const aba = L.aba || 'cidade', gasto = Math.max(0, Math.min(1, (v.t - INICIO) / (v.prazo - INICIO))), falta = v.prazo - v.t;
    const E = v.aula != null ? ESCOLA[v.aula] : null, abas = [['cidade', 'cidade', 'Cidade'], ['mapa', 'mapa', 'Viajar'], ['caderno', 'caderno', `Pistas${v.notas.length ? ` (${v.notas.length})` : ''}`], ['suspeitos', v.obj, { prender: 'Suspeitos', autenticar: 'Peças', reunir: 'Coleção', traidor: 'Agência' }[v.obj]], ['almanaque', 'almanaque', 'Almanaque']].filter(([k]) => !E || E.abas.includes(k)), dica = E && joga && (!E.calada || L.ajuda) ? conselho(v, L, aba) : null;
    L.brilha = dica?.[1];
    const corpo = { cidade: () => paginaCidade(v, ctx, joga, cid), mapa: () => paginaMapa(v, ctx, joga), caderno: () => paginaCaderno(v, ctx), suspeitos: () => paginaSuspeitos(v, ctx, joga), almanaque: () => paginaAlmanaque(v, ctx) }[aba]();
    // a cidade recebe cada chegada de um jeito; no lugar certo, quem foge quase é visto
    const chegada = v.visto.length ? null : v.sinal ? (v.mania && v.idas.length === 2 ? ESTILO_FUGA[v.mania] : FUGAS[(v.n + v.idas.length) % FUGAS.length]) : ['', CALMAS[(v.n + v.idas.length) % CALMAS.length]], recado = joga ? recruta(v, ctx) : null;
    const extras = [v.pane && `<p class="alerta">📡 Sistema de mandados fora do ar até ${quando(v.pane)}.</p>`, v.hugo && `<p>🏁 <b>Hugo</b> ${v.hugo.cidade ? `está na cidade ${v.hugo.cidade} de ${v.total}` : `tem ${v.hugo.tem} de ${v.meta}${v.hugo.vai ? ` e vai para <b>${LUGAR[v.hugo.vai[0]].nome}</b> (${quando(v.hugo.vai[1])})` : ''}`}</p>`, v.par && `<p>🧭 <b>Téo</b> ${v.par.em ? `chega a ${LUGAR[v.par.cid].nome} e dá notícias ${quando(v.par.em)}` : `está livre em ${LUGAR[v.par.cid].nome}`}</p>`, v.obj === 'reunir' && `<p>🧩 Você tem <b>${v.itens.length} de ${v.meta}</b></p>`].filter(Boolean);
    return `<div class="rastro">
      <div class="painelR"><div class="ladoA ${aba === 'cidade' ? '' : 'fina'}"><div class="quadroC chega chega${(v.n + v.idas.length) % 5}" data-novo="q${v.idas.length}">${cenaCidade(cid, h, { tempo: tempoDe(v, v.cid) })}${chegada?.[1]() || ''}<div class="placaC"><img src="${bandeira(cid, v.regiao)}" alt="Bandeira: ${terraDe(cid, v.regiao)}"><div><b>${cid.nome}</b><small>${terraDe(cid, v.regiao)}</small></div></div>${chegada?.[0] ? `<p class="vulto">${chegada[0]} Você está na pista certa!</p>` : ''}
        ${v.semPrazo ? '' : `<div class="relogioR"><b>${quando(v.t)}</b><span class="barraT ${falta < 14 ? 'pouco' : ''}"><i style="--p:${gasto}"></i></span><small>Prazo: ${quando(v.prazo)}</small></div>`}</div>
      ${extras.length ? `<div class="extrasR">${extras.join('')}</div>` : ''}
      ${dica ? `<div class="guia" role="status">${fala('iris', dica[0])}${E.calada ? '<button class="discreto" data-a="ajuda">Esconder a ajuda</button>' : ''}</div>` : E?.calada && joga ? '<p class="linha"><button class="discreto" data-a="ajuda" data-k="ajuda">Pedir ajuda à Íris</button></p>' : ''}
      ${recado ? `<div class="guia recruta" role="status">${retrato(ELENCO.cacau)}<p>${recado[0]}</p>${recado[1] !== undefined ? `<button class="bt" data-k="cacau" data-m="${jm({ mand: recado[1] })}">${v.obj === 'prender' ? 'Pedir mandado' : 'Acusar'}</button>` : ''}</div>` : ''}
      </div><div class="ladoB"><nav class="abasR" style="--n:${abas.length}" role="tablist">${abas.map(([k, ic, n]) => `<button role="tab" aria-selected="${aba === k}" data-k="ab${k}" class="${brilha(ctx, `ab${k}`)}" data-a="aba" data-x="${k}">${iconeAba(ic)}${n}</button>`).join('')}</nav>
      <div class="corpoR" data-novo="${aba}">${['mapa', 'almanaque'].includes(aba) ? pistaNaMao(v) : ''}${corpo}</div>${aba === 'cidade' ? fichaDoCaso(v) : ''}</div></div>
      ${v.outros ? `<p class="dica">${v.js.map((p) => `${esc(ctx.nome(p, true))}: ${v.outros[p]}`).join('. ')}</p>` : v.ult && v.js.length > 1 ? `<p class="dica">${esc(ctx.nome(v.ult.pid))} ${v.ult.voo ? `escolheu ir para ${LUGAR[v.ult.voo].nome}` : v.ult.par ? `mandou Téo para ${LUGAR[v.ult.par].nome}` : `escolheu ${(v.obj === 'prender' ? GANGUE : AGENCIA)[v.ult.m].nome}`}.</p>` : ''}</div>`;
  },
  acoes: {
    ajuda(ctx) { ctx.local.ajuda = !ctx.local.ajuda; ctx.redesenhar(); },
    comeca(ctx) { ctx.local.viu = true; ctx.redesenhar(); },
    aba(ctx, x) { ctx.local.aba = x; ctx.local.fala = null; ctx.redesenhar(); },
    temp(ctx, x) { ctx.local.temp = +x; ctx.redesenhar(); },
    filtro(ctx, x) { const f = (ctx.local.f ||= {}); f[x] = { undefined: 's', s: 'n', n: undefined }[f[x]]; ctx.redesenhar(); },
    manual(ctx) { ctx.local.manual = !ctx.local.manual; ctx.redesenhar(); },
    todas(ctx) { ctx.local.todas = !ctx.local.todas; ctx.redesenhar(); },
    limpa(ctx) { ctx.local.f = {}; ctx.redesenhar(); },
    usa(ctx, x, v) { ctx.local.f = filtroDe(v, ctx.local); ctx.redesenhar(); },
    ver(ctx, x) { ctx.local.alm = ctx.local.alm === x ? null : x; ctx.redesenhar(); },
    risca(ctx, x) { const r = (ctx.local.risca ||= {}); r[x] = !r[x]; ctx.redesenhar(); },
    roda(ctx, x) { const [id, d] = x.split(':'), r = (ctx.local.roda ||= {}); r[id] = ((r[id] || 0) + +d + 26) % 26; ctx.redesenhar(); },
    async copia(ctx, x, v) { const txt = `🕵️ Rastro da Miragem, caso do dia ${v.dia.split('-').reverse().join('/')}: ${v.meu === 'ok' ? `${'⭐'.repeat(v.estrelas)} em ${duracao(v.t - INICIO)}` : 'escapou!'}\n${location.origin}${location.pathname}`; try { await navigator.clipboard.writeText(txt); ctx.avisar('Resultado copiado. É só colar no grupo.'); } catch { prompt('Copie o resultado:', txt); } },
  },
  digita(ctx, el) { if (el.dataset.nota) ctx.guarda.por('miragem-anotacoes', el.value.slice(0, 4000)); },
};
let abaQG = null; // depois de um treino, o Quartel-General abre na escola
export const nomeDoCaso = (e) => (e.aula != null ? `Escola: ${ESCOLA[e.aula].t}` : e.cap != null ? CAPITULOS[e.cap].t : e.tipo === 'dia' ? 'Caso do dia' : `Caso ${e.n}`);
export const ondeParou = (e) => { const T = Object.values(e.times)[0]; return `em ${LUGAR[T.cid].nome}${e.caso.prazo === 9999 ? '' : `, ${quando(T.t)}`}`; };
const duracao = (h) => `${h >= 24 ? `${Math.floor(h / 24)} dia${h >= 48 ? 's' : ''}` : ''}${h >= 24 && h % 24 ? ' e ' : ''}${h % 24 || h < 24 ? `${h % 24} h` : ''}`;
const PATENTES = [[0, 'Recruta'], [2, 'Agente'], [5, 'Detetive'], [10, 'Inspetor'], [18, 'Comissário'], [30, 'Lenda da Agência']];
export const resumoCarreira = (car) => `${patente(car?.casos || 0)}, ${proximoCap(car) >= HISTORIA ? 'história completa' : proximoCap(car) ? `capítulo ${proximoCap(car) + 1} de ${HISTORIA}` : aulasFeitas(car) === ESCOLA.length ? 'escola completa' : aulasFeitas(car) ? `escola ${aulasFeitas(car)} de ${ESCOLA.length}` : 'começando agora'}`;
// que música combina com o que está na tela
export function musica(v, L) {
  if (v.fase === 'qg') return { nome: 'quartel' }; if (v.meu || v.fim) return { nome: v.meu === 'ok' ? 'vitoria' : 'derrota', sem: v.n };
  const h = horaDe(v.t), c = LUGAR[v.cid]; if (!L.viu) return { nome: v.aula != null ? 'escola' : 'abertura', sem: v.n }; if (L.voo) return { nome: 'voo', sem: v.idas.length };
  const falta = v.prazo - v.t, aperta = v.semPrazo ? 0 : Math.max(0, Math.min(1, (22 - falta) / 18)), perto = v.notas.some((n) => n.cid === v.cid && n.perto);
  return { nome: v.cid, sem: `${v.n}${v.idas.length}`, hora: h, tempo: tempoDe(v, v.cid), fundo: c.fundo, tensao: Math.max(aperta, perto ? 0.55 : 0) };
}
export const patente = (casos) => PATENTES.filter(([n]) => casos >= n).at(-1)[1];
const tempoDe = (v, id) => clima(LUGAR[id], Math.floor(v.t / 24) + (v.n || 0));
const maiu = (s) => s[0].toUpperCase() + s.slice(1);
const estrelas = (n) => `<span class="estrelas" aria-label="${n} de 3 estrelas">${seq(3).map((i) => `<i class="${i < n ? 'tem' : ''}" style="--i:${i}">★</i>`).join('')}</span>`;
const brilha = (ctx, k) => (ctx.local.brilha === k ? 'brilhaG' : '');
const fala = (p, txt) => `<div class="balao">${retrato(ELENCO[p])}<p><b>${ELENCO[p].nome}</b>${txt.replace(/"([^"=]*)"/g, '‘$1’')}</p></div>`;

// ---------- Quartel-General ----------
function quartel(v, ctx) {
  const car = { est: {}, presos: [], selos: [], casos: 0, leis: [], escola: {}, ...(ctx.guarda.ler('miragem-carreira') || {}) }, prox = v.prox, P = CAPITULOS[prox], aba = ctx.local.temp ?? abaQG ?? P.temp, S = TEMPORADAS[aba], feitas = aulasFeitas(car), tudo = proximoCap(car) >= HISTORIA, joga = v.js.includes(ctx.eu);
  const caps = CAPITULOS.map((c, i) => [c, i]).filter(([c]) => c.temp === aba);
  return `<div class="rastro qg"><section class="heroiQ"><div class="quadroC">${cenaCidade(LUGAR[['paris', 'agra', 'istambul', 'altavigia', 'londres'][P.temp]], 19)}</div><div class="textoQ"><p>${tudo ? 'História completa. Escolha um capítulo para jogar de novo.' : `Temporada ${P.temp + 1}, capítulo ${CAPITULOS.filter((c, i) => c.temp === P.temp && i <= prox).length}`}</p><h2>${P.t}</h2><p>${OBJ[P.obj][1]}</p>${joga ? `<button class="bt grande" data-k="cont" data-m="${jm({ cap: prox })}">${prox ? 'Continuar a história' : 'Começar a história'}</button>${!prox && feitas < ESCOLA.length ? `<button class="discreto" data-k="treina" data-m="${jm({ aula: proximaAula(car) })}">Primeira vez? Treine antes na Escola</button>` : ''}` : ''}</div></section>
    <nav class="temporadas" role="tablist" aria-label="Temporadas"><button role="tab" data-k="tE" data-a="temp" data-x="-1" aria-selected="${aba === -1}" style="--cor:var(--sol)"><small>Pré-temporada</small><b>Escola de agentes</b><span>${feitas === ESCOLA.length ? '🎓 completa' : `${feitas} de ${ESCOLA.length}`}</span></button>${TEMPORADAS.map((s, i) => { const ids = CAPITULOS.map((c, j) => [c, j]).filter(([c]) => c.temp === i), fechada = ids[0][1] > v.aberto, n = ids.filter(([, j]) => car.est[j]).length; return `<button role="tab" data-k="t${i}" data-a="temp" data-x="${i}" aria-selected="${aba === i}" style="--cor:var(--${s.cor})" class="${fechada ? 'fechada' : ''}"><small>Temporada ${i + 1}</small><b>${fechada ? REGIOES[s.regiao].nome : s.nome}</b><span>${fechada ? '🔒' : `${REGIOES[s.regiao].nome}, ${n} de ${ids.length}`}</span></button>`; }).join('')}</nav>
    ${aba === -1 ? turmaEscola(car, joga) : `<section class="papel capitulos" style="--cor:var(--${S.cor})"><h3>${REGIOES[S.regiao].nome}. ${caps[0][1] > v.aberto ? 'Continue a história para abrir esta temporada.' : S.frase}</h3><ol>${caps.map(([c, i], n) => { const ab = i <= v.aberto; return `<li class="${ab ? '' : 'fechado'} ${i === prox ? 'agora' : ''}">${ab && joga ? `<button data-k="cap${i}" data-m="${jm({ cap: i })}">` : '<div>'}<i>${n + 1}</i><span><b>${ab ? c.t : 'Capítulo fechado'}</b><small>${ab ? OBJ[c.obj][0] : ''}${ab && c.novo ? ', com novidade' : ''}</small></span>${ab ? estrelas(car.est[i] || 0) : '<em>🔒</em>'}${ab && joga ? '</button>' : '</div>'}</li>`; }).join('')}</ol></section>`}
    <section class="papel salaT"><h3>Sala de troféus</h3><p><b>${patente(car.casos)}</b>, ${car.casos} caso${car.casos === 1 ? '' : 's'} resolvido${car.casos === 1 ? '' : 's'}, ${Object.values(car.est).reduce((a, b) => a + b, 0)} de ${HISTORIA * 3} estrelas, ${car.selos.length} de ${TODAS.length} carimbos no passaporte</p><div class="presosQ">${GANGUE.map((s, i) => `<figure class="${car.presos.includes(i) ? '' : 'solto'}">${car.presos.includes(i) ? retrato(s) : '<span class="retrato">?</span>'}<figcaption>${car.presos.includes(i) ? s.nome : 'à solta'}</figcaption></figure>`).join('')}</div>
      <div class="pecasQ">${CAPITULOS.map((c, i) => (c.obj !== 'prender' && car.est[i] ? `<span>${c.tesouro}</span>` : '')).join('')}</div></section>
    <section class="papel breveQ"><h3>Em breve</h3><ul>${EM_BREVE.map(([i, t, d]) => `<li><i>${i}</i><p><b>${t}</b><br>${d}</p></li>`).join('')}</ul></section></div>`;
}
function briefing(v, ctx) {
  if (v.aula != null) return aula(v, ctx);
  const c = LUGAR[v.inicio], C = v.cap != null ? CAPITULOS[v.cap] : null, regs = [...v.reg, ...(v.tribunal ? ['juiz'] : [])], novos = new Set(C?.novo || []);
  const o = { prender: `Roubaram ${v.tesouro}!`, autenticar: `Em jogo: ${v.tesouro}`, reunir: `Para reunir: ${v.tesouro}`, traidor: 'Alguém nos traiu' }[v.obj];
  return `<div class="rastro"><article class="briefing"><div class="quadroC">${cenaCidade(c, 21, { tempo: 'limpo' })}</div><div class="textoB"><h2>${C ? `${TEMPORADAS[C.temp].nome}: ${C.t}` : v.tipo === 'dia' ? `Caso do dia, ${v.dia.split('-').reverse().join('/')}` : `Caso ${v.n}`}</h2><p class="chamada">${o}</p>${C ? fala('iris', `“${C.abre}”`) : ''}
    <p><b>${OBJ[v.obj][0]}.</b> ${OBJ[v.obj][1]} ${novos.has(v.obj) ? '<mark>Novo</mark>' : ''}</p><p>Você começa em <b>${c.nome}</b> e tem até <b>${quando(v.prazo)}</b>.</p>
    ${temRecruta(v, ctx) ? fala('cacau', 'Oi! Eu separo os suspeitos e aviso quando sobrar um só. Você cuida da trilha.') : ''}${regs.length ? `<ul class="regrasB">${regs.sort((a, b) => novos.has(b) - novos.has(a)).map((r) => `<li class="${novos.has(r) ? 'nova' : ''}"><i>${REGRAS[r][0]}</i><p><b>${REGRAS[r][1]}</b>${novos.has(r) ? ' <mark>Novo</mark>' : ''}<br>${REGRAS[r][2]}</p></li>`).join('')}</ul>` : ''}
    <button class="bt grande" data-a="comeca" data-k="comeca">${v.notas.length || v.idas.length > 1 ? 'Continuar o caso' : 'Aceitar o caso'}</button></div></article></div>`;
}
const turmaEscola = (car, joga) => { const prox = proximaAula(car); return `<section class="papel capitulos" style="--cor:var(--sol)"><h3>Missões curtas para aprender o jogo. Cada uma acrescenta uma coisa.</h3><p class="paisesE"><span>Onde treinar</span>${PAISES.map(([iso, n, ok]) => `<span class="${ok ? 'sim' : ''}"><img src="img/bandeiras/${iso}.svg" alt="">${n}${ok ? '' : '<small>em breve</small>'}</span>`).join('')}</p><ol>${ESCOLA.map((x, i) => `<li class="${i === prox ? 'agora' : ''}">${joga ? `<button data-k="aula${i}" data-m="${jm({ aula: i })}">` : '<div>'}<i>${x.sinal}</i><span><b>${x.t}</b><small>${x.curso}: ${x.aprende.toLowerCase()}</small></span>${estrelas(car.escola[i] || 0)}${joga ? '</button>' : '</div>'}</li>`).join('')}</ol></section>`; };
function aula(v, ctx) {
  const E = ESCOLA[v.aula], s = v.alvo != null ? GANGUE[v.alvo] : null, anda = v.notas.length || v.idas.length > 1;
  return `<div class="rastro"><article class="briefing"><div class="quadroC">${cenaCidade(LUGAR[v.inicio], 7, { tempo: 'sol' })}</div><div class="textoB"><h2>${E.sinal} Escola de agentes: ${E.curso}</h2><p class="chamada">${E.t}</p><p class="passosE" aria-label="Missão ${v.aula + 1} de ${ESCOLA.length}">${ESCOLA.map((_, i) => `<i class="${i < v.aula ? 'foi' : i === v.aula ? 'e' : ''}"></i>`).join('')}</p>${fala('iris', E.abre)}
    <p><mark>Novo</mark> <b>${E.aprende}</b></p>${s ? `<div class="procura">${retrato(s)}<p>Quem procurar: um colega disfarçado de <b>${s.nome}</b>. O mandado já está assinado.</p></div>` : ''}<p>Você começa em <b>${LUGAR[v.inicio].nome}</b>${v.semPrazo ? ', sem pressa.' : ` e tem até <b>${quando(v.prazo)}</b>.`}</p>
    <button class="bt grande" data-a="comeca" data-k="comeca">${anda ? 'Continuar a missão' : 'Começar a missão'}</button></div></article></div>`;
}
// ---------- pistas ----------
function caixaCifra(cif, id, ctx) {
  const k = ctx.local.roda?.[id] || 0;
  const como = { cesar: `Cada letra andou para a frente no alfabeto. Quantas casas? <b>${cif.conta}</b>.`, espelho: 'Este bilhete só faz sentido diante de um espelho.', vogais: 'Alguém comeu as vogais.' }[cif.t];
  return `<div class="cifra"><code>${cif.txt}</code><p>${como}</p>${cif.t === 'cesar' ? `<div class="rodaC"><button data-k="r-${id}" data-a="roda" data-x="${id}:-1" aria-label="Voltar uma casa">−</button><b>${k}</b><button class="${brilha(ctx, 'r+')}" data-k="r+${id}" data-a="roda" data-x="${id}:1" aria-label="Avançar uma casa">+</button><output>${gira(cif.txt, -k)}</output></div>` : ''}</div>`;
}
function textoNota(n, i, v, ctx) {
  if (n.lei) return `⚖️ <b>${LUGAR[n.lei].nome}:</b> ${LUGAR[n.lei].lei}`;
  if (n.par) return `🧭 <b>Téo, de ${LUGAR[n.cid].nome}:</b> “${n.peca ? 'Achei! A peça está comigo.' : n.rastro ? `É por aqui! ${n.perto ? 'A pessoa está nesta cidade.' : `Já vai sair: ${n.dest}.`} Venha para cá.` : n.sosia ? 'Era só um sósia! O caminho certo é o outro.' : v.obj === 'reunir' ? 'Revirei tudo. Não há nada aqui.' : 'Ninguém viu nada por aqui.'}”`;
  const [, , q] = LUGARES[n.k], F = FICHAS[v.obj], alvo = v.obj === 'reunir';
  const traco = n.a ? (v.obj === 'prender' ? `Ah, e ${TRACOS[n.a].v[n.v]}.` : v.obj === 'autenticar' ? `Sei como é: ${F[n.a].f(n.v)}.` : `Quem vazou ${F[n.a].f(n.v, n.nega)}.`) : '';
  const txt = [n.fato && `${n.fato}.`, n.peca && 'Era você que vinha buscar? Está aqui, pode levar!', n.levou && 'Tarde demais: Hugo Presságio já levou.', n.em !== undefined && `Não está comigo, mas vi esconderem: ${LUGARES[n.em][1]}.`, n.nada && (alvo ? 'Não sei de nada disso por aqui.' : 'Não vi ninguém estranho por aqui. Acho que você está na cidade errada.'), n.perto && 'Cuidado! Vi alguém suspeito aqui perto agora mesmo. Está na cidade!', n.achou && 'O leilão é aqui. Entre e escolha.', n.sosia && `Vi alguém de capa, mas era um sósia! Ele riu e contou que o outro ${n.dest}.`, n.dois && 'Vi duas pessoas iguais, uma para cada lado! Não sei qual era a verdadeira.', n.cif && 'Deixou cair este bilhete:', n.dest && !n.sosia && `Vi, sim. ${maiu(n.dest)}.`, traco, n.peruca && `E veja o que achei no lixo: uma peruca. Cabelo ${n.peruca}!`].filter(Boolean).join(' ');
  return `<b>${maiu(q)}:</b> “${txt}”${n.cif ? caixaCifra(n.cif, `n${i}`, ctx) : ''}`;
}
function paginaCidade(v, ctx, joga, cid) {
  const i = ctx.local.fala, n = i != null ? v.notas[i] : null, espera = v.par?.em || v.pane || v.tribunal;
  return `${n ? `<div class="fala ${n.lei ? '' : 'comRosto'}" data-novo="f${i}">${n.lei ? '' : retrato(n.par ? ELENCO.teo : testemunha(n.cid, n.k))}<div>${textoNota(n, i, v, ctx)}</div></div>` : `<p class="sabia"><b>Você sabia?</b> ${cid.sabia}${cid.imag ? ' <small>(País imaginário.)</small>' : ''}</p>`}
    ${v.ligou ? fala('iris', `<em>ao telefone</em> “O caminho é ${LUGAR[v.ligou.para].nome}. Senha: ${v.ligou.senha}.”`) : ''}
    ${v.leilao ? '<div class="linha"><button class="bt grande" data-a="aba" data-x="suspeitos">Escolher a peça verdadeira</button></div>' : `<div class="lugares">${v.lug.map((k, j) => { const [, nome] = LUGARES[k], ja = v.visto.includes(j), foi = v.fechado.includes(j); return `<button data-k="l${j}" ${joga && !ja && !foi ? `data-m="${jm({ inv: j })}"` : 'aria-disabled="true"'} class="${ja || foi ? 'ja' : brilha(ctx, 'l') || brilha(ctx, `l${j}`)}">${casa(k)}<b>${nome}</b><small>${ja ? 'conversa anotada' : foi ? 'Hugo passou antes' : v.semPrazo ? 'conversar' : `investigar, ${conversa(v.cid)} horas`}</small></button>`; }).join('')}</div>`}
    <div class="linha">${v.visto.length && !v.leilao ? '<button class="bt" data-a="aba" data-x="mapa">Escolher o destino</button>' : ''}${espera && joga && !v.leilao ? `<button class="bt claro" data-k="espera" data-m="${jm({ espera: 1 })}">Esperar 3 horas</button>` : ''}</div>`;
}
// Mapa recortado em volta dos pontos que interessam
export function mapa({ de, para, voa, k = 0, nomes = true, fora = false, tem = [], perto = false }) {
  const A = ponto(...LUGAR[de].c), P = para.map(([x]) => ponto(...LUGAR[x].c)), xs = [A[0], ...P.map((q) => q[0])], ys = [A[1], ...P.map((q) => q[1])];
  let w = Math.max(perto ? 84 : 230, (Math.max(...xs) - Math.min(...xs)) * (perto ? 1.5 : 1) + (perto ? 44 : 130)), h = Math.max(perto ? 42 : 115, (Math.max(...ys) - Math.min(...ys)) * (perto ? 1.25 : 1) + (perto ? 22 : 90)); if (w / h < 2) w = h * 2; else h = w / 2; if (w > 1000) { w = 1000; h = 500; }
  const x0 = Math.max(0, Math.min(1000 - w, (Math.min(...xs) + Math.max(...xs)) / 2 - w / 2)), y0 = Math.max(0, Math.min(500 - h, (Math.min(...ys) + Math.max(...ys)) / 2 - h / 2)), e = w / 1000;
  const arco = (q) => { const mx = (A[0] + q[0]) / 2, my = (A[1] + q[1]) / 2 - Math.hypot(q[0] - A[0], q[1] - A[1]) * 0.22; return `M${A[0].toFixed(1)} ${A[1].toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`; };
  const postos = [A, ...P].map((q) => [q[0] - 9 * e, q[1] - 9 * e, 18 * e, 18 * e]), bate = (a) => postos.some((b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3]);
  const nome = (q, t, c) => { // procura um lado livre para o nome não cobrir outro
    const L = t.length * 12.5 * e, H = 22 * e, op = [[q[0] + 12 * e, q[1] + 6 * e, 'start'], [q[0] - 12 * e, q[1] + 6 * e, 'end'], [q[0], q[1] - 15 * e, 'middle'], [q[0], q[1] + 29 * e, 'middle']], cx = ([x, y, an]) => [an === 'start' ? x : an === 'end' ? x - L : x - L / 2, y - 17 * e, L, H];
    const bom = op.find((o) => { const b = cx(o); return b[0] > x0 && b[0] + L < x0 + w && !bate(b); }) || op[(q[0] - x0) / w > 0.7 ? 1 : 0]; postos.push(cx(bom)); return `<text class="${c}" x="${bom[0]}" y="${bom[1]}" font-size="${23 * e}" text-anchor="${bom[2]}" stroke-width="${5 * e}">${t}</text>`; };
  return `<svg class="mapaR" data-novo="${voa ? `v${k}` : `m${de}`}" viewBox="${x0.toFixed(1)} ${y0.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" role="img" aria-label="Mapa com ${LUGAR[de].nome} e os destinos"><path class="terra" d="${TERRA}"/><path class="front" d="${FRONTEIRAS}" stroke-width="${1.1 * e}"/>${fora ? IMAGINARIAS.map((x, i) => ilha(ponto(...x.c), i)).join('') : ''}
    ${P.map((q) => `<path class="mv rotaV" d="${arco(q)}" stroke-width="${3.5 * e}" stroke-dasharray="${9 * e} ${8 * e}"/>`).join('')}${voa ? '' : `<circle class="mv onda1" cx="${A[0]}" cy="${A[1]}" r="${9 * e}" stroke-width="${3 * e}"/>`}<circle class="aquiM" cx="${A[0]}" cy="${A[1]}" r="${8 * e}" stroke-width="${3 * e}"/>${P.map((q, i) => `<circle class="destM ${tem.includes(para[i][0]) ? 'temM' : ''}" cx="${q[0]}" cy="${q[1]}" r="${8 * e}" stroke-width="${3 * e}"/>`).join('')}
    ${nomes ? nome(A, LUGAR[de].nome, 'aquiT') + para.map(([x], i) => nome(P[i], LUGAR[x].nome, '')).join('') : ''}
    ${voa ? `<path class="mv rastroV" pathLength="100" d="${arco(P[0])}" stroke-width="${5 * e}"/><circle class="mv onda1" cx="${P[0][0]}" cy="${P[0][1]}" r="${9 * e}" stroke-width="${3 * e}"/><g><path class="aviao" d="M14 0L-6 -4 -11 -13h-4l3 13-3 13h4l5-9z" transform="scale(${1.7 * e})"/><animateMotion dur="2.300s" fill="freeze" rotate="auto" calcMode="spline" keyTimes="0;1" keySplines=".4 0 .3 1" path="${arco(P[0])}"/></g>` : ''}</svg>`;
}
const cartas = (v, ctx) => `<ol class="cartas">${v.cartas.map((c, i) => `<li><b>Carta ${i + 1}</b>${c.cif ? caixaCifra(c.cif, `c${i}`, ctx) : `<p>A peça ${c.txt}.</p>`}</li>`).join('')}</ol>`;
// resumo do caso: só aparece onde sobra espaço (tablet deitado e computador)
function fichaDoCaso(v) {
  const tr = v.obj === 'reunir' ? [] : v.notas.filter((n) => n.a), quem = v.mandado != null && v.obj !== 'autenticar' ? (v.obj === 'prender' ? GANGUE : AGENCIA)[v.mandado] : null;
  return `<aside class="fichaC"><div><b>Por onde você passou</b><p class="trilhaF">${v.idas.map((x) => `<span><img src="${bandeira(LUGAR[x], v.regiao)}" alt="">${LUGAR[x].nome}</span>`).join('')}</p></div>${tr.length ? `<div><b>O que já se sabe</b><p>${[...new Set(tr.map((n) => ACHADO(v, n)))].join(', ')}</p></div>` : ''}${quem ? `<div class="mandF">${retrato(quem)}<p><b>${v.obj === 'prender' ? 'Mandado contra' : 'Você acusa'}</b><br>${quem.nome}</p></div>` : ''}</aside>`;
}
// as pistas desta cidade continuam à vista na hora de escolher o voo ou consultar o Almanaque
function pistaNaMao(v) {
  const l = v.notas.filter((n) => n.cid === v.cid && !n.par && !n.lei && (n.dest || n.cif)); if (!l.length || v.obj === 'reunir') return '';
  return `<div class="pistaM"><b>${l.length > 1 ? 'Suas pistas' : 'Sua pista'}</b>${l.map((n) => `<p>${LUGARES[n.k][1]}: ${n.cif ? `<code>${n.cif.txt}</code>` : n.dest}</p>`).join('')}</div>`;
}
function paginaMapa(v, ctx, joga) {
  return `${mapa({ de: v.cid, para: v.voos, fora: v.reg.includes('fora'), tem: v.itens, perto: ['brasil', 'sul', 'europa'].includes(v.regiao) })}${v.dificil ? `<p class="alerta dificil">${LUGAR[v.cid].nome} é de difícil acesso: só dá para sair por onde você entrou.</p>` : ''}${v.obj === 'reunir' ? cartas(v, ctx) : ''}<div class="voos ${v.aula === 0 ? 'comBand' : ''}">${v.voos.map(([x, hs, md], i) => { const c = LUGAR[x], est = v.itens.includes(x) ? ', peça recolhida' : v.hugo?.levou?.includes(x) ? ', Hugo levou' : v.idas.includes(x) ? ', já visitada' : ''; return `<div class="vooL"><button data-k="v${i}" ${joga && !v.leilao ? `data-m="${jm({ voa: i })}"` : 'aria-disabled="true"'}>${v.aula === 0 ? `<img src="${bandeira(c, v.regiao)}" alt="Bandeira ${v.regiao === 'brasil' ? c.bandEst : c.bandeira}">` : ''}<b>${c.nome}</b><small>${terraDe(c, v.regiao)}, ${v.semPrazo ? MODO[md][0] : `${hs} h ${MODO[md][0]}`}${est}</small></button>${v.par && !v.par.em && x !== v.par.cid && joga && !v.leilao ? `<button class="mandaT" data-k="p${i}" data-m="${jm({ manda: i })}">Mandar Téo<small>${v.par.horas[i]} h</small></button>` : ''}</div>`; }).join('')}</div>`;
}
// ---------- a recruta: depois de alguns casos, alguém cuida da papelada ----------
const temRecruta = (v, ctx) => v.aula == null && ['prender', 'traidor'].includes(v.obj) && (ctx.guarda.ler('miragem-carreira')?.casos || 0) >= RECRUTA_EM;
const RECRUTA_EM = 4;
const filtroDe = (v, L) => { const f = {}, r = L.risca || {}, peruca = new Set(v.notas.map((n) => n.peruca)); v.notas.forEach((n, i) => { if (n.a && !r[i] && !(n.a === 'cabelo' && peruca.has(n.v))) f[`${n.a}:${n.v}`] = n.nega ? 'n' : 's'; }); if (v.mania) f[`mania:${v.mania}`] = 's'; return f; };
function recruta(v, ctx) { // o que Cacau diz: só o que já está nas pistas, e só quando ajuda
  if (!temRecruta(v, ctx) || v.leilao) return null; const f = filtroDe(v, ctx.local), l = v.obj === 'prender' ? GANGUE : v.cat, sobra = l.map((_, i) => i).filter((i) => Object.entries(f).every(([x, q]) => { const [k, y] = x.split(':'); return (l[i][k] === y) === (q === 's'); })), nome = (i) => (v.obj === 'prender' ? GANGUE : AGENCIA)[i].nome;
  if (!Object.keys(f).length || (sobra.length === 1 && v.mandado === sobra[0])) return null;
  if (!sobra.length) return ['As pistas brigam entre si. Peruca, talvez? Marque no caderno a que não merece confiança.'];
  if (sobra.length > 1) return v.mandado !== null && !sobra.includes(v.mandado) ? ['Esse nome não combina mais com as pistas. É bom rever.'] : null;
  if (v.pane) return [`Só sobra ${nome(sobra[0])}, mas o sistema está fora do ar.`]; if (v.tribunal && !LUGAR[v.cid].imag) return [`Só sobra ${nome(sobra[0])}. Falta chegar a um país fora do mapa para pedir o mandado.`];
  return [`Só sobra <b>${nome(sobra[0])}</b>.${v.tribunal ? ' Você confia no juiz daqui?' : ''}`, sobra[0]];
}
const ACHADO = (v, n) => `${FICHAS[v.obj][n.a].nome.toLowerCase()}: <b>${n.nega ? 'não é ' : ''}${n.v}</b>`;
function paginaCaderno(v, ctx) {
  const r = ctx.local.risca || {}, tr = v.notas.filter((n, i) => n.a && !r[i]);
  return `${v.mania ? `<p class="perfilR"><b>Estilo de quem foge:</b> ${MANIAS[v.mania]}</p>` : ''}${tr.length ? `<p class="perfilR"><b>O que já se sabe:</b> ${tr.map((n) => ACHADO(v, n)).join(', ')}</p>` : ''}${v.obj === 'reunir' ? cartas(v, ctx) : ''}
    ${v.notas.length ? `<ol class="notas">${v.notas.map((n, i) => [n, i]).reverse().map(([n, i]) => `<li class="${r[i] ? 'riscada' : ''}">${n.lei ? '' : retrato(n.par ? ELENCO.teo : testemunha(n.cid, n.k), 'mini')}<small>${n.par || n.lei ? 'Recado' : `${LUGAR[n.cid].nome}, ${LUGARES[n.k][1].toLowerCase()}`}</small><div>${textoNota(n, i, v, ctx)}</div>${n.lei ? '' : `<button class="discreto" data-k="ri${i}" data-a="risca" data-x="${i}" aria-pressed="${!!r[i]}">${r[i] ? 'Voltar a confiar' : 'Não confio nesta'}</button>`}</li>`).join('')}</ol>` : v.obj === 'reunir' ? '' : '<p class="vazioR">Seu caderno está em branco. Converse com as testemunhas da cidade.</p>'}
    <label class="anota"><b>Minhas anotações</b><small>Ficam guardadas neste aparelho de um caso para o outro.</small><textarea data-nota="1" data-k="anota" rows="4" maxlength="4000" placeholder="O que vale a pena lembrar?">${esc(ctx.guarda.ler('miragem-anotacoes') || '')}</textarea></label>`;
}
function paginaSuspeitos(v, ctx, joga) {
  if (v.obj === 'reunir') return `<p class="vazioR">Você tem <b>${v.itens.length} de ${v.meta}</b>${v.hugo ? `. Quem juntar ${v.meta} primeiro fica com o caso. Hugo tem ${v.hugo.tem}.` : '.'}</p>${cartas(v, ctx)}<div class="recolhidas">${v.itens.map((x) => `<figure><div class="quadroC">${cenaCidade(LUGAR[x], 11, { tag: 'r', parada: true })}</div><figcaption>🧩 ${LUGAR[x].nome}</figcaption></figure>`).join('')}</div>`;
  if (v.obj === 'autenticar') { const tr = v.notas.filter((n, i) => n.a && !ctx.local.risca?.[i]); return `<p class="perfilR">${tr.length ? `<b>A verdadeira:</b> ${tr.map((n) => ACHADO(v, n)).join(', ')}` : 'Junte pistas de como é a peça verdadeira. Depois, olhe com atenção.'}</p><div class="pecas">${v.cat.map((p, i) => `<div>${peca(p)}${v.leilao && joga ? `<button class="bt" data-k="s${i}" data-m="${jm({ mand: i })}">É esta</button>` : `<small>Lote ${i + 1}</small>`}</div>`).join('')}</div>`; }
  const F = v.mania ? { ...FICHAS[v.obj], mania: { nome: 'Estilo', v: MANIAS } } : FICHAS[v.obj], cacau = temRecruta(v, ctx), f = ctx.local.f || (cacau ? filtroDe(v, ctx.local) : {}), ks = Object.keys(F), ativo = Object.values(f).some(Boolean), lista = v.obj === 'prender' ? GANGUE : AGENCIA.map((a, i) => ({ ...a, ficha: v.cat[i] })), val = (s, k) => (s.ficha || s)[k], bate = (s) => Object.entries(f).every(([x, q]) => { if (!q) return true; const [k, y] = x.split(':'); return q === 's' ? val(s, k) === y : val(s, k) !== y; });
  const ver = v.obj === 'prender' ? ['Emitir mandado', 'Mandado emitido'] : ['Acusar', 'Acusação registrada'];
  const sobra = lista.filter(bate).length, aberto = !cacau || ctx.local.manual;
  return `${aberto ? '<p class="miudo">Toque uma vez para “tem”, duas para “não tem”.</p>' : `<p class="perfilR">Cacau já separou pelas suas pistas: <b>${sobra} de ${lista.length}</b>.</p>`}<div class="filtros" ${aberto ? '' : 'hidden'}>${ks.map((k) => `<div><b>${F[k].nome}</b>${(Array.isArray(F[k].v) ? F[k].v : Object.keys(F[k].v)).map((x) => { const q = f[`${k}:${x}`]; return `<button data-k="f${k}${x}" data-a="filtro" data-x="${k}:${x}" aria-pressed="${q === 's'}" class="${q === 'n' ? 'nao' : ''}" ${q === 'n' ? `aria-label="não ${x}"` : ''}>${k === 'mania' ? MANIAS[x] : x}</button>`; }).join('')}</div>`).join('')}</div>
    <div class="linha">${aberto && v.notas.some((n) => n.a) ? `<button class="bt claro ${brilha(ctx, 'usa')}" data-a="usa" data-k="usa">Usar minhas pistas</button>` : ''}${aberto ? '<button class="discreto" data-a="limpa">Limpar tudo</button>' : ''}${cacau ? `<button class="discreto" data-a="manual">${ctx.local.manual ? 'Deixar com a Cacau' : 'Filtrar por conta própria'}</button>` : ''}</div>
    ${v.tribunal ? `<p class="perfilR">⚖️ Pedindo aqui: tribunal de <b>${LUGAR[v.cid].nome}</b>, ${LUGAR[v.cid].pais}.</p>` : ''}
    <div class="ganguE ${ativo ? 'filtrada' : ''}">${lista.map((s, i) => `<article class="${bate(s) ? '' : 'fora'} ${v.mandado === i ? 'mandado' : ''}">${retrato(s)}<div><b>${s.nome}</b><small>${s.apelido}</small><small>${ks.map((k) => (k === 'mania' ? MANIAS[s.mania] : val(s, k))).join(', ')}</small>${v.mandado === i ? `<strong>${ver[1]}</strong>` : `<button data-k="s${i}" ${joga && bate(s) ? `data-m="${jm({ mand: i })}"` : 'disabled'}>${ver[0]}</button>`}</div></article>`).join('')}</div>`;
}
function paginaAlmanaque(v, ctx) {
  const ab = ctx.local.alm, dentro = !!REGIOES[v.regiao].dentro, perto = new Set(v.voos.map(([x]) => x)), fora = v.reg.includes('fora'), sabidas = new Set(v.memo === 'agencia' ? [...(ctx.guarda.ler('miragem-carreira')?.leis || []), ...v.leis] : []);
  const ordem = (x) => (x.id === v.cid ? 2 : perto.has(x.id) ? 1 : 0), tudo = [...cidadesDe(v.regiao), ...(fora ? IMAGINARIAS : [])].sort((a, b) => ordem(b) - ordem(a) || a.nome.localeCompare(b.nome)), l = ctx.local.todas || (ab && !ordem(LUGAR[ab])) ? tudo : tudo.filter(ordem);
  return `<p class="vazioR">A cidade em que você está e os destinos que saem daqui.</p><div class="almanaque">${l.map((c) => `<div class="${perto.has(c.id) ? 'perto' : c.id === v.cid ? 'aquiA' : ''}"><button data-k="c${c.id}" class="${brilha(ctx, `c${c.id}`)}" data-a="ver" data-x="${c.id}" aria-expanded="${ab === c.id}"><img src="${bandeira(c, v.regiao)}" alt="" loading="lazy"><b>${c.nome}</b><small>${terraDe(c, v.regiao)}${c.imag ? ', imaginário' : ''}${c.id === v.cid ? ', você está aqui' : ''}</small></button>${ab === c.id ? `<dl>${dentro ? `<dt>Bandeira</dt><dd>${c.bandEst}</dd><dt>Apelido ou nome antigo</dt><dd>${c.apelido}</dd><dt>Festa</dt><dd>${c.festa}</dd>` : `<dt>Moeda</dt><dd>${c.moeda}</dd><dt>Língua</dt><dd>${c.lingua}</dd><dt>Bandeira</dt><dd>${c.bandeira}</dd>`}<dt>Comida</dt><dd>${c.comida}</dd><dt>Para ver</dt><dd>${c.marco}</dd><dt>Onde fica</dt><dd>${c.geo.replace(/^(ao|à|aos|às|a|para) /, (m) => ({ 'ao ': 'no ', 'à ': 'na ', 'aos ': 'nos ', 'às ': 'nas ', 'a ': 'em ' }[m] || m))}</dd><dt>Curiosidade</dt><dd>${c.sabia}</dd>${sabidas.has(c.id) ? `<dt>Lei</dt><dd>${c.lei}</dd>` : ''}</dl>` : ''}</div>`).join('')}</div>${tudo.length > l.length || ctx.local.todas ? `<p class="linha"><button class="discreto" data-a="todas" data-k="todas">${ctx.local.todas ? 'Mostrar só as daqui' : `Ver as outras ${tudo.length - l.length} cidades`}</button></p>` : ''}`;
}
// ---------- fim ----------
function jornal(v, ctx) {
  const bom = v.meu === 'ok', E = v.aula != null ? ESCOLA[v.aula] : null, c = LUGAR[v.cid], C = v.cap != null ? CAPITULOS[v.cap] : null, s = v.obj === 'prender' ? GANGUE[v.culpado] : v.obj === 'traidor' ? AGENCIA[v.culpado] : null, ele = s && /^(Armando|Tito|Caio|Zeca|Barão|Otto|Comissário|Beto|Ivo|Davi)/.test(s.nome);
  const manchete = E && bom ? (v.aula + 1 === ESCOLA.length ? 'Agente formado!' : 'Missão cumprida!') : bom ? { prender: `${s?.nome} é ${ele ? 'preso' : 'presa'} em flagrante!`, traidor: `${s?.nome} é ${ele ? 'desmascarado' : 'desmascarada'}!`, autenticar: 'A peça verdadeira está salva', reunir: 'As peças estão juntas outra vez' }[v.obj] : { errado: v.obj === 'autenticar' ? 'Levaram a peça errada do leilão' : v.mandado == null ? 'Sem mandado, sem prisão' : 'Nome errado: a pessoa foi solta', prazo: 'Tempo esgotado: o rastro esfriou', rival: 'Hugo Presságio resolve o caso' }[v.meu] || 'Outro detetive chegou primeiro';
  const ultimo = C && (v.cap + 1 === HISTORIA || CAPITULOS[v.cap + 1].temp !== C.temp), corpo = {
    prender: () => E ? `${bom ? 'A mala de treino está de volta. ' : 'A mala de treino continua sumida, mas treino é para isso. '}Quem fugia era um colega disfarçado de <b>${s.nome}</b>: ${AT.map((k) => s[k]).join(', ')}.` : `${bom ? `A Agência recuperou ${esc(v.tesouro)} em ${c.nome}. ` : `${esc(maiu(v.tesouro))} continua sumido. `}Quem fez isso foi <b>${s.nome}</b>: ${AT.map((k) => s[k]).join(', ')}.`,
    traidor: () => `Quem passava as informações era <b>${s.nome}</b>: ${Object.values(v.cat[v.culpado]).join(', ')}.`, autenticar: () => `A verdadeira era o lote ${v.culpado + 1}: ${v.cat[v.culpado].metal}, pedra ${v.cat[v.culpado].pedra}, borda ${v.cat[v.culpado].borda}, com desenho de ${v.cat[v.culpado].desenho}.`,
    reunir: () => `Você juntou ${v.itens.length} de ${v.meta}. As peças estavam em ${v.rota.map((x) => LUGAR[x].nome).join(', ')}.${v.hugo || v.semPrazo ? '' : ` Uma ordem de viagem excelente leva cerca de ${duracao(v.ideal)}; a sua levou ${duracao(v.t - INICIO)}.`}` }[v.obj]();
  return `<div class="rastro"><article class="jornal"><header><b>${E ? 'Jornal da Escola' : 'A Gazeta do Mundo'}</b><small>${quando(v.t)}, edição extra</small></header><h2>${manchete}</h2>${bom ? estrelas(v.estrelas) : ''}<div class="fotoJ">${cenaCidade(c, horaDe(v.t), { tempo: tempoDe(v, v.cid) })}<span>${s ? retrato(s) : v.obj === 'autenticar' ? peca(v.cat[v.culpado]) : ''}</span></div>
    <p>${corpo}</p>${v.obj === 'reunir' ? '' : `<p><b>O caminho:</b> ${v.rota.map((x) => LUGAR[x].nome).join(', ')}.</p>`}
    ${v.mentiras?.length ? `<p><b>Quem mentiu para você:</b> ${v.mentiras.map((m) => `${LUGARES[m.k][2]} em ${LUGAR[m.cid].nome} (“${m.fato}”)`).join('; ')}.</p>` : ''}${v.falsas?.length ? `<p><b>Ligações falsas:</b> ${v.falsas.map((x) => `${LUGAR[x].nome} tem ${letras(x)} letras`).join('; ')}.</p>` : ''}
    ${C && bom ? fala('iris', `“${C.fecha}”`) : ''}${E && bom ? `<p class="insignia"><i>${E.sinal}</i><span>Você aprendeu: <b>${E.aprende.toLowerCase()}</b>.</span></p>${fala('iris', E.fecha)}` : ''}${C && bom && ultimo ? `<p class="carreira"><b>${v.cap + 1 === HISTORIA ? 'Fim da história. Mas os casos não acabam: experimente os casos sem fim e o caso do dia.' : `Fim da temporada “${TEMPORADAS[C.temp].nome}”. A próxima se chama “${TEMPORADAS[C.temp + 1].nome}”.`}</b></p>` : ''}
    ${v.tipo === 'dia' ? '<div class="linha"><button class="bt" data-livre="1" data-a="copia" data-k="copia">Copiar resultado</button></div>' : ''}</article></div>`;
}
