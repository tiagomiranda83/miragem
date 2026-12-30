import { NIVEL, acaso, erro, esc, inteiro, jm, seq, sorteia } from '../util.js?v=8cf6cb71';
import { FRONTEIRAS, TERRA, ponto } from '../dados/mapa.js?v=8cf6cb71';
import { chegamMonumentos, CALMAS, ESTILO_FUGA, EVENTOS, FUGAS, cena as cenaCidade, clima, retrato, trajeto, voo as globo } from '../cenario.js?v=8cf6cb71';
import { IMAGINARIAS, LUGAR, TODAS, noLugar } from '../miragem/imaginario.js?v=8cf6cb71';
import { AGENCIA, AT4, ESCALA, FRASE, GANGUE, INICIO, LUGARES, MAIS, MANIAS, MORSE, PECA, TECLAS, TRACOS, andar, assuntos, chega, conversa, custo, dados, destinos, direto, doRival, dorme, fechado, gerar, gira, horaDe, letras, novoTime, parecido, pego, perdido, quando, repara, tipoDe, voo } from '../miragem/caso.js?v=8cf6cb71';
import { DIFICIL, MODO, REGIOES, bandeira, cidadesDe, terraDe, transporte } from '../miragem/mundo.js?v=8cf6cb71';
import { BRIGA, POOL, CAPITULOS, EM_BREVE, HISTORIA, OBJ, PEDIDOS, REGRAS, RIVAIS, TEMPORADAS, abertoAte, arruma, avulso, doDia, idDe, posicao, proximoCap } from '../miragem/campanha.js?v=8cf6cb71';
import { ESCOLA, PAISES, aulasFeitas, conselho, proximaAula } from '../miragem/escola.js?v=8cf6cb71';
import { EQUIPE, RECRUTA_EM, chamadas, cresce, liberados, membro, patenteDe, proximaPatente } from '../miragem/equipe.js?v=8cf6cb71';
import { HQ, NA_HQ } from '../miragem/quadrinhos.js?v=8cf6cb71';
import { DOLUGAR, ESTRANHO, OBJETOS, camada } from '../miragem/objetos.js?v=8cf6cb71';
import { resmunga } from '../trilha.js?v=8cf6cb71';
import { guarda as cofre } from '../perfis.js?v=8cf6cb71';
import { ELENCO, casa, iconeAba, ilha, peca, testemunha } from '../miragem/arte.js?v=8cf6cb71';
import { VI, abre, cartao, dito as jeito, faz, sal } from '../miragem/falas.js?v=8cf6cb71';
import { agora } from '../miragem/agora.js?v=8cf6cb71';
import { nome as morador, oficio, revi } from '../miragem/moradores.js?v=8cf6cb71';
import { chegamDitos, dizTraco, ficha } from '../miragem/tracos.js?v=8cf6cb71';
import * as ajustes from '../miragem/ajustes.js?v=8cf6cb71';
import { GARAGEM, garagemDe, horasCom, imprevisto, paginaImprevisto, veiculo } from '../miragem/viagem.js?v=8cf6cb71';
import { HORAS, TIPOS, acertou, pagina as paginaDesafio, quantos, semeia } from '../miragem/desafios.js?v=8cf6cb71';
import { CARINHO, CENAS, DESCULPA, DIARIO, DICIONARIO, EPILOGO, GUARDADOS, MEDALHAS, REENCONTRO, conversaDe, etiqueta, livro, miudezas, novas, numeros, postal, subtitulo, trunfoDe } from '../miragem/memoria.js?v=8cf6cb71';
import { dizEstacao, enfeite, festaDe, tempoReal } from '../miragem/calendario.js?v=8cf6cb71';
import { km } from '../dados/mapa.js?v=8cf6cb71';
import { SABE, TEMA, abreSo, aponta, aprendeu, dica, domina, explica, leia, significado } from '../miragem/ajudas.js?v=8cf6cb71';
import { formatoDe, frenteAFrente, mensagens, palco, vitrine } from '../miragem/conversa.js?v=8cf6cb71';

// Rastro da Miragem: campanha de detetive em temporadas, caso do dia e casos sem fim.
// As regras dos casos ficam em miragem/caso.js; a história, em miragem/campanha.js.
export { GANGUE, TRACOS, proximoCap };
// monumentos, frases, plantão e bichos chegam depois da primeira tela; nenhuma partida começa sem os três primeiros
let passa = () => '', quemPassa = () => null, P = null, Q = null;
let vindo = null;
export const chegaResto = () => (vindo ||= Promise.all([chegamMonumentos(), chegamDitos(), import('../miragem/plantao.js?v=8cf6cb71').then((m) => { P = m; }), import('../miragem/cenas.js?v=8cf6cb71').then((m) => { Q = m; }), import('../miragem/bichos.js?v=8cf6cb71').then((m) => { ({ passa, quemPassa } = m); }).catch(() => { /* enfeite: o jogo segue sem */ })]).catch((e) => { vindo = null; throw e; }));
const FICHAS = { prender: TRACOS, autenticar: PECA, traidor: ESCALA };
const quem = (c) => (c.obj === 'prender' ? GANGUE : c.cat);
const FIM = { ok: { prender: 'Caso resolvido!', autenticar: 'Peça recuperada!', reunir: 'Coleção completa!', traidor: 'Traidor descoberto!' }, errado: 'Escolha errada: o caso escapou!', prazo: 'O prazo acabou!' };
const fimDe = (c, como) => (como === 'ok' ? FIM.ok[c.obj] : como === 'rival' ? `${RIVAIS[c.quemRival || 'hugo'].curto} chegou primeiro!` : FIM[como]);
const lerCarreira = () => arruma(cofre.ler('miragem-carreira'));
// um caso guardado antes de a ordem dos capítulos mudar continua no capítulo certo
const capReal = (e) => (e.cap == null ? e.cap : posicao(e.capid || idDe(String(e.cap))));
const capDe = (v) => (v.cria ? { ...v.cria, amigo: true } : v.cap != null ? CAPITULOS[v.cap] : v.pedido != null ? PEDIDOS[v.pedido] : null);
const hoje = (agora) => { const d = new Date(agora || Date.now()); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };

// temporada trocada: o mesmo capítulo com uma complicação a mais, sempre a mesma para aquele capítulo
const SIMPLES = new Set(['mentira', 'cifra', 'peruca', 'cena', 'caca', 'sabota', 'apaga', 'anonimo', 'omite', 'persegue', 'mentora', 'pane']);
const trocada = (cfg) => { const T = dados(`${cfg.id}troca`), tem = cfg.reg || [], op = T.mistura(POOL[cfg.obj]).filter((x) => SIMPLES.has(x) && !tem.includes(x) && !(x === 'peruca' && cfg.passos < 5) && !BRIGA.some((b) => b.includes(x) && tem.some((y) => b.includes(y)))); return op.length ? { ...cfg, reg: [...tem, op[0]], folga: cfg.folga + 0.12 } : cfg; };
// no fim de alguns casos, quem foi preso tem no bolso a passagem para onde está o chefe
function semeiaChefe(c, R, cidades) {
  const u = LUGAR[c.rota.at(-1)], l = []; for (const x of R.mistura(cidades)) if (l.length < 3 && !c.rota.includes(x.id) && x.id !== u.id && l.every((y) => y.pais !== x.pais || (x.uf && y.uf !== x.uf))) l.push(x); if (l.length < 3) return;
  const ds = R.mistura(Object.keys(FRASE)).filter((d) => l.every((x) => x[d]) && new Set(l.map((x) => x[d])).size === 3).slice(0, 2); if (ds.length < 2) return; const certa = R.ate(3); c.chefe = { op: l.map((x) => x.id), certa, dicas: ds.map((d) => FRASE[d](l[certa], R.ate(6))) };
}
function comeca(e, cfg, semente) {
  const car = lerCarreira();
  if (cfg.temp !== undefined) { const S = TEMPORADAS[cfg.temp]; cfg = { elenco: S.elenco, ...cfg, regiao: cfg.regiao || S.regiao, folga: cfg.obj === 'reunir' || cfg.amigo ? cfg.folga : 1 + (cfg.folga - 1) * S.aperto }; }
  if (cfg.evita !== undefined) cfg = { ...cfg, culpado: 1 + acaso(AGENCIA.length - 1) };
  if (cfg.segue && car.ult && posicao(car.ult.id) === posicao(cfg.id) - 1) cfg = { ...cfg, de: car.ult.cid }; // continua na cidade em que o capítulo anterior acabou
  // os ajustes de quem começou valem para todos; escola e caso do dia são sempre iguais
  const livre = !['dia', 'criado'].includes(e.tipo) && !e.torneio && e.aula == null, aj = livre ? ajustes.regras() : { ...ajustes.regras(ajustes.PADRAO), frota: false, impr: 'nunca', desafio: e.aula == null && e.tipo !== 'criado' ? 'pouco' : 'nunca' }, nivel = cfg.temp ?? cfg.nivel ?? 0; if (livre) cfg = ajustes.ajusta(aj.trocada && cfg.id && cfg.obj ? trocada(cfg) : cfg, aj, { briga: BRIGA });
  if (cfg.tirou?.length) e.tirou = cfg.tirou; else delete e.tirou;
  // o caso acompanha quem joga: depois de tropeços, mais prazo e menos mentira; depois de muitas estrelas, o contrário
  const forma = livre && aj.ritmo === 'auto' && car.casos >= 3 ? Math.round(car.forma) : 0; if (forma) cfg = { ...cfg, folga: 1 + (cfg.folga - 1) * (forma < 0 ? 1 - 0.22 * forma : 1 - (cfg.obj === 'reunir' ? 0.04 : 0.1) * forma), mente: Math.min(1, (cfg.mente ?? 0.8) * (forma < 0 ? 1 + 0.12 * forma : 1 + 0.1 * forma)) };
  const R = dados(semente), c = gerar({ ...cfg, sempreMente: cfg.sempre, vario: aj.lugares && e.aula == null, ...(livre && { rec: car.rec }), cifras: aj.cifras && nivel >= (cfg.temp !== undefined ? 4 : 1), ...(livre && { visitas: car.visitas, domina: aj.raiz ? [] : Object.keys(car.dom).filter((d) => domina(car, d)) }) }, R);
  e.giro = livre ? { ...car.rec.giro } : null; for (const k in c.nf || {}) e.giro[k] = (e.giro[k] || 0) + c.nf[k]; delete c.nf; e.z0 = livre ? car.conta.falas || 0 : null; if (livre && forma) e.forma = forma; else delete e.forma;
  e.aj = aj; e.casos = car.casos; e.ate = CAPITULOS[abertoAte(car)].temp; e.duplas = livre && aj.dupla && !aj.raiz && !aj.semequipe && !c.reg.comando && c.obj !== 'reunir' && e.ate >= 2 && car.casos >= RECRUTA_EM ? (car.casos >= 20 ? 2 : 1) : 0; e.frota = aj.frota ? garagemDe(car.casos) : []; e.impr = aj.impr !== 'nunca' && !c.reg.comando && (nivel > 0 || aj.impr === 'muito') && (car.casos >= 5 || aj.impr === 'muito') ? { pouco: [0.13, 1], muito: [0.45, 3] }[aj.impr] : null;
  if (!c.reg.comando && (car.casos >= 3 || !livre || aj.desafio === 'muito')) semeia(c, dados(`${semente}d`), aj, nivel, cidadesDe(cfg.regiao));
  if (e.aula == null && Q && (car.casos >= 3 || !livre || aj.cenas === 'muito')) Q.semeia(c, dados(`${semente}q`), aj, Math.max(0, (cfg.temp ?? [1, 4, 7][cfg.nivel ?? 0]) + forma), { cidades: cidadesDe(cfg.regiao), recentes: livre ? car.rec.cena : [], tesouro: c.obj === 'prender' ? cfg.tesouro || c.tesouro : null });
  if (e.aula == null && P && (car.casos >= 2 || !livre || aj.plantao === 'muito')) P.semeia(c, dados(`${semente}p`), aj);
  c.tribunal = !!(c.reg.fora && c.obj === 'prender' && aj.tribunal); c.tesouro = cfg.tesouro || c.tesouro;
  if (livre) { e.equipe = aj.raiz || aj.semequipe ? [] : liberados(car).filter((x) => x !== 'cacau'); e.chamadas = chamadas(car); }
  if (livre && c.obj === 'prender' && !c.reg.comando) { const S = dados(`${semente}c`); if (aj.chefe && nivel >= (cfg.temp !== undefined ? 3 : 1) && GANGUE[c.culpado].num === undefined && S.n() < 0.4) semeiaChefe(c, S, cidadesDe(cfg.regiao)); const de = aj.poupar ? S.um(car.poupou.filter((i) => i !== c.culpado && GANGUE[i])) : undefined, nao = c.elenco.filter((i) => i !== c.culpado && i !== de && i !== cfg.preso && i !== c.alvo); if (de !== undefined && nao.length > 2 && S.n() < 0.6) e.recado = { de, nao: S.um(nao) }; else delete e.recado; } else delete e.recado;
  const trunfo = livre && aj.objetos && cfg.id ? trunfoDe(cfg.id, car.est) : null; e.trunfo = trunfo ? trunfo.de : null;
  e.caso = c; e.fase = 'caso'; const ks = e.modo === 'juntos' ? ['todos'] : e.js; e.times = Object.fromEntries(ks.map((k) => [k, { ...novoTime(c), ...(cfg.pronto ? { mandado: c.culpado } : cfg.preso !== undefined ? { mandado: cfg.preso } : {}), ...(trunfo && c.prazo !== 9999 ? { mais: 5 } : {}) }]));
  for (const k of ks) relato(e, e.times[k], ks[0] === 'todos' ? e.js[0] : k);
}
// com a recruta em campo, ela chega e já conversa com duas pessoas de uma vez
function relato(e, T, pid) {
  const c = e.caso, i = c.rota.indexOf(T.cid); if (!c.reg.comando || i === c.rota.length - 1) return;
  seq(c.lug[T.cid].length).filter((k) => !fechado(c, T, k)).slice(0, i < 0 ? 1 : 2).forEach((k) => { (T.visto[T.cid] ||= []).push(k); escuta(e, T, k, pid); }); T.t = dorme(T.t + conversa(T.cid));
}
const chave = (e, pid) => (e.modo === 'juntos' ? 'todos' : pid);
function encerra(e, pid, T, como) {
  T.fim = como; if (T.duelo && como === 'ok') T.ganhou = T.t <= T.duelo;
  if (como === 'ok') { const c = e.caso, resposta = T.dicas && Object.values(T.dicas).includes(3), p = (T.t - INICIO) / (c.prazo - INICIO), q = (T.t - INICIO) / c.ideal; T.estrelas = c.obj === 'reunir' ? (q <= 1.2 ? 3 : q <= 1.5 ? 2 : 1) : 1 + (T.erros ? 0 : 1) + (p <= 0.62 ? 1 : 0); if (resposta) T.estrelas = Math.max(1, T.estrelas - 1); }
  if (e.modo === 'juntos') { e.fim = { venceu: como === 'ok' ? [...e.js] : [], texto: fimDe(e.caso, como) }; return; }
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
  if (c.obj === 'prender' && c.elenco && !c.elenco.includes(m)) erro('Essa pessoa não está entre os suspeitos.');
  T.mandado = m; T.log.push({ pid, m }); return c.obj === 'prender' ? `Mandado emitido para ${q.nome}.` : `Acusação registrada: ${AGENCIA[m].nome}.`;
}
const nomeRival = (c) => RIVAIS[c.quemRival || 'hugo'].curto;
function investiga(e, T, i, pid, m = {}) {
  const c = e.caso, id = T.cid, vistos = (T.visto[id] ||= []); if (vistos.includes(i) && c.perg) return continua(c, T, i, m); if (vistos.includes(i)) erro('Você já conversou aqui.'); if (fechado(c, T, i)) erro(`${nomeRival(c)} passou antes: esta testemunha já foi embora.`);
  destinos(c, T); vistos.push(i); T.faladas = (T.faladas || 0) + 1; T.t = dorme(T.t + custo(c, id) + (e.aj?.oito && c.conta && T.faladas > c.conta ? 3 : 0)); T.evento = null; escuta(e, T, i, pid, c.perg !== 2 && m.q === 'como' ? 'como' : 'onde'); const novo = !T.fim && recado(c, T, 'depois');
  if (c.reg.caca && vistos.length === 3 && !T.fim && !T.leilao && c.rota.indexOf(id) !== c.rota.length - 1) { T.t = dorme(T.t + 3); T.evento = 'laco'; }
  return novo ? `${P.aviso(novo)}.` : undefined;
}
// polícia, agente local, TV e companhia: o recado vira uma nota, na chegada ou depois da primeira conversa
function recado(c, T, hora) {
  const p = c.plan?.[T.cid], perdeu = hora === 'chega' && c.zomba !== undefined && !T.zombou && c.rota && !c.rota.includes(T.cid) && !c.sosia[T.cid]; if (perdeu) { T.zombou = true; const n = { cid: T.cid, t: T.t, plan: 'ladrao', t0: 'zomba', i: c.zomba }; T.notas.push(n); return n; }
  if (!p || (hora === 'chega') !== !!p.chega || T.notas.some((n) => n.plan && n.cid === T.cid)) return null; const { q, t, premio, ...resto } = p, n = { cid: T.cid, t: T.t, plan: q, t0: t, ...resto }; T.notas.push(n);
  if (p.nao && !T.riscos?.includes(p.nao)) { (T.riscos ||= []).push(p.nao); (T.porque ||= {})[p.nao] = 'a polícia riscou'; } if (p.ate) T.duelo = p.ate; return n;
}
// um flagrante de esquina: ajudar leva 1 hora, e alguém conta o que viu
function flagra(c, T) { const n = T.notas.find((x) => x.plan === 'malandro' && x.cid === T.cid), p = c.plan?.[T.cid]; if (!n || n.feito || !p?.premio) erro('A esquina está tranquila.'); Object.assign(n, p.premio, { feito: true }); T.t = dorme(T.t + MAIS); T.evento = null; }
// a cena da cidade: uma tentativa. Depois de três erros, alguém da equipe resolve, e o caso anda
function encena(e, T, r) {
  const c = e.caso, d = c.cena?.[T.cid], S = d && ((T.cenas ||= {})[T.cid] ||= { nao: [], achou: [] }), x = d && !S.ok ? Q.tenta(d, S, r) : null; if (!x) erro(d && !S.ok ? 'Escolha outra opção.' : 'Aqui já está tudo resolvido.');
  if (x === 'erro') S.nao.push(r); T.t = dorme(T.t + (x === 'certo' && !Q.porPasso(d.k) ? conversa(T.cid) : MAIS)); T.evento = null; const socorreu = S.nao.length >= Q.LIMITE; if (x !== 'certo' && !socorreu) return;
  S.ok = true; const vai = LUGAR[c.rota[c.rota.indexOf(T.cid) + 1]], n = { cid: T.cid, t: T.t, cena: d.k, i: d.q, ...(socorreu && { socorro: true }), ...(d.k === 'fotos' && { que: d.certa }), ...(d.k === 'multidao' && { rosto: d.op[d.certa] }), a: d.p.a, v: d.p.v, ...(d.p.nega && { nega: true }) };
  if (Q.leva(d.k)) n.vai = vai.id; else { n.d = d.d; n.dest = FRASE[d.d](vai, vez(e, d.d, FRASE[d.d].n, d.q)); } T.notas.push(n);
}
// um lugar sem ninguém, com uma prova
function examina(c, T) { const x = c.vest?.[T.cid]; if (!x || T.notas.some((n) => n.vest && n.cid === T.cid)) erro('Aqui não há mais nada para examinar.'); T.notas.push({ cid: T.cid, t: T.t, vest: true, ...x }); T.t = dorme(T.t + MAIS); T.evento = null; }
// Cacau ouve outra pessoa enquanto você conversa: não gasta horas, e tem limite por caso
function junto(e, T, i, pid) {
  const c = e.caso, id = T.cid, vistos = T.visto[id] || []; if (!((e.duplas || 0) > (T.duplas || 0))) erro('Cacau já ajudou assim neste caso.'); const antes = T.notas.findLast((n) => n.cid === id && n.k !== undefined && n.ult && !n.sobre); if (!antes || antes.nada || antes.perto) erro('Converse com alguém antes.'); if (!inteiro(i, c.lug[id].length) || vistos.includes(i) || fechado(c, T, i)) erro('Escolha outra pessoa.');
  T.duplas = (T.duplas || 0) + 1; vistos.push(i); T.evento = null; escuta(e, T, i, pid, c.perg !== 2 && antes.ult === 'como' ? 'como' : 'onde'); T.notas.at(-1).cacau = true;
}
// a Íris ajuda em três degraus por cidade; o terceiro entrega a resposta e custa uma estrela
function pedeDica(e, T) {
  const c = e.caso, d = (T.dicas ||= {}), g = d[T.cid] || 0; if (e.aj?.raiz || e.aj?.dicas === false) erro('As dicas estão desligadas nos ajustes.'); if (g > 2) erro('A Íris já disse tudo o que sabia sobre esta cidade.');
  const [txt, risca] = dica(c, T, destinos(c, T), g, (i) => quem(c)[i]?.nome || AGENCIA[i]?.nome); d[T.cid] = g + 1; T.dica = { cid: T.cid, txt, n: g + 1 }; if (risca && !T.riscos?.includes(risca)) { (T.riscos ||= []).push(risca); (T.riscoIris ||= []).push(risca); }
}
// o que cada pergunta traz para a nota
// cada frase roda todos os seus jeitos antes de se repetir, de um caso para o outro
const vez = (e, k, n, s) => { if (!e?.giro) return s; const i = e.giro[k] ?? s % n; e.giro[k] = i + 1; return i; };
function responde(c, nota, w, q, s, e) {
  if (c.perg === 2 && w.peruca) nota.peruca = w.peruca;
  if (q !== 'como') { if (w.dois) nota.dois = true; else if (w.cif) nota.cif = w.cif; else { nota.dest = FRASE[w.d](LUGAR[w.para], vez(e, w.d, FRASE[w.d].n, s)); nota.d = w.d; } }
  if (q !== 'onde' && w.p) { nota.a = w.p.a; nota.v = w.p.v; if (w.p.nega) nota.nega = true; if (w.p.peruca) nota.peruca = w.p.peruca; }
}
// tudo o que uma pessoa disse: a primeira nota é a conversa; as outras (com `sobre`), as perguntas que vieram depois
const daPessoa = (l, n) => l.filter((x) => x.cid === n.cid && x.k !== undefined && x.k === n.k && !x.par && !x.frente);
const quemMente = (c, n) => !!c.gente?.[n.cid]?.[c.lug[n.cid]?.indexOf(n.k)]?.mente;
const sela = (T, n, ok, por) => daPessoa(T.notas, n).forEach((x) => { x.selo = ok; if (por) x.por = por; });
// a mesma pessoa, mais uma hora: um assunto em que ela reparou, uma foto, ou insistir com quem tem medo
function continua(c, T, i, m) {
  const id = T.cid, k = c.lug[id][i], n = T.notas.find((x) => x.cid === id && x.k === k && !x.sobre), w = c.gente[id]?.[i]; if (!n) erro('Você já conversou aqui.');
  if (m.foto !== undefined) {
    if (!c.foto || !w || w.fim !== undefined) erro('Esta pessoa não viu ninguém.'); if (n.foto) erro('Esta pessoa já olhou uma foto.'); if (!inteiro(m.foto, quem(c).length) || (c.obj === 'prender' && !c.elenco.includes(m.foto))) erro('Escolha uma foto da lista.');
    const at = c.obj === 'prender' ? c.at : Object.keys(ESCALA), sim = parecido(at, quem(c)[m.foto], quem(c)[c.culpado]); n.foto = [m.foto, w.mente ? !sim : sim]; n.ult = 'foto';
  } else if (c.perg === 2 && !n.cala) {
    if (!w?.diz || !Object.hasOwn(w.diz, m.q)) erro('Nisso esta pessoa não reparou.'); if (daPessoa(T.notas, n).some((x) => x.sobre === m.q)) erro('Isso ela já contou.');
    T.notas.push({ cid: id, k, t: T.t, sobre: m.q, a: m.q, ...w.diz[m.q], ...(n.selo !== undefined && { selo: n.selo, por: n.por }) });
  } else { if (!n.q || m.q !== n.q) erro('Esta pessoa já contou tudo o que viu.'); responde(c, n, w, n.q, sal(n.t, id, i)); n.ult = n.q; if (n.cala) { delete n.cala; if (w.p && c.perg !== 2) n.q = n.ult === 'como' ? 'onde' : 'como'; else delete n.q; } else delete n.q; }
  T.t = dorme(T.t + MAIS); T.evento = null;
}
// frente a frente: uma vez por caso. Quem mentiu se entrega e conta uma verdade que ainda falta
function acareia(e, T, par) {
  const c = e.caso, id = T.cid, l = Array.isArray(par) && par.length === 2 && par[0] !== par[1] ? par.map((i) => [c.gente[id]?.[i], T.notas.find((n) => n.cid === id && n.k !== undefined && n.k === c.lug[id][i])]) : [];
  if (!c.frente || T.frente) erro('A acareação só acontece uma vez por caso.'); if (l.length < 2 || l.some(([w, n]) => !w || !n?.fato)) erro('Escolha duas pessoas com quem você já conversou aqui.');
  T.frente = true; T.evento = null; const nota = { cid: id, frente: l.map(([, n]) => n.k), cala: l.filter(([w]) => w.mente).map(([, n]) => n.k), t: T.t };
  for (const [w, n] of l) sela(T, n, !w.mente, 'frente');
  if (!nota.cala.length) T.t = dorme(T.t + MAIS);
  else { // primeiro o que se perguntaria aqui, depois o que ficou para trás, por fim o que viria adiante
    const s = quem(c)[c.culpado], i = c.rota.indexOf(id), ordem = [i, ...seq(c.rota.length).filter((x) => x !== i).sort((a, b) => (a > i) - (b > i) || a - b)], at = c.perg === 2 ? assuntos(c).filter((k) => !(c.reg.peruca && k === 'cabelo')) : c.obj === 'traidor' ? Object.keys(ESCALA) : [...new Set(ordem.map((x) => c.gente[c.rota[x]].find((w) => w.p && !w.mente)?.p.a))].filter((k) => k && !(c.reg.peruca && k === 'cabelo')), sabe = (a) => T.notas.some((n) => n.a === a && !n.nega && n.selo !== false && !quemMente(c, n)), a = at.find((k) => !sabe(k));
    if (a) { nota.a = a; nota.v = s[a]; } else { const w = c.gente[id].find((x) => !x.mente && !x.dois) || c.gente[id][0], vai = c.rota[c.rota.indexOf(id) + 1]; nota.dest = FRASE[w.d](LUGAR[vai], sal(id, T.t)); nota.d = w.d; }
  }
  T.notas.push(nota);
}
function escuta(e, T, i, pid, q) {
  const c = e.caso, id = T.cid; destinos(c, T); if (id === 'selene') aprende(T, id);
  const w = c.gente[id]?.[i], nota = { cid: id, k: c.lug[id][i], pid, t: T.t, ...(e.z0 != null && { z: e.z0 + T.notas.length }) }, s = sal(e.dia || e.n, id, i); T.notas.push(nota);
  if (c.obj === 'reunir') {
    if (w.peca) { if (pego(c, T, id)) nota.levou = true; else if (T.itens.includes(id)) nota.nada = true; else { T.itens.push(id); nota.peca = true; } } else if (w.em !== undefined && !T.itens.includes(id)) nota.em = w.em; else nota.nada = true;
    return;
  }
  if (!w) { if (c.sosia[id]) { nota.sosia = true; nota.d = tipoDe(nota.k, c.dentro); nota.dest = FRASE[nota.d](LUGAR[c.sosia[id]], vez(e, nota.d, FRASE[nota.d].n, s)); } else nota.nada = true; return; }
  if (w.fim !== undefined) {
    if (!w.fim) { nota.perto = true; return; }
    nota.achou = true; if (c.obj === 'autenticar') { T.leilao = true; return; }
    if (T.mandado === c.culpado && c.chefe && !T.chefe) { T.chefe = { h: c.chefe.op.map((x) => voo(id, x)) }; return; }
    return encerra(e, pid, T, T.mandado === c.culpado ? 'ok' : 'errado');
  }
  if (w.fato) nota.fato = w.fato; if (w.mente && !c.reg.avesso && e.aj?.bento && e.ate >= 5 && e.equipe?.includes('bento') && w.fato === LUGAR[id].brio?.[1]) { nota.selo = false; nota.por = 'bento'; } if (w.omite && c.perg) { nota.ult = nota.q = q; nota.cala = true; return; } if (c.perg) { nota.ult = q; if (w.p && c.perg !== 2) nota.q = q === 'como' ? 'onde' : 'como'; } responde(c, nota, w, c.perg ? q : 'tudo', s, e);
}
const confere = (e, pid, T) => { // relógio, parceiro, rival e metas
  const c = e.caso; if (T.fim || T.chefe) return; andar(c, T); if (T.leilao) return;
  if (c.obj === 'reunir') { if (T.itens.length >= c.meta) return encerra(e, pid, T, 'ok'); if (c.hugo && doRival(c, T) >= c.meta) return encerra(e, pid, T, 'rival'); }
  if (c.rivalFim && T.t >= c.rivalFim + (T.mais || 0)) return encerra(e, pid, T, 'rival');
  if (T.t > c.prazo + (T.mais || 0)) encerra(e, pid, T, 'prazo');
};
// alguém da equipe entra em ação
function socorro(e, T, id) {
  const c = e.caso, usadas = (T.ajudas ||= []); if (!e.equipe?.includes(id)) erro('Essa pessoa ainda não está na sua equipe.'); if (usadas.length >= e.chamadas) erro('A equipe já ajudou neste caso.'); if (usadas.includes(id)) erro('Essa pessoa já ajudou neste caso.');
  let txt;
  if (id === 'taina') {
    const i = c.rota.indexOf(T.cid), bons = new Set(c.obj === 'reunir' ? c.alvos.filter((x) => !T.itens.includes(x) && !pego(c, T, x)) : [c.rota[i + 1], c.rota[T.achou + 1], c.rota[T.achou]]), l = destinos(c, T).filter((x) => !bons.has(x) && !T.riscos?.includes(x)), x = l.find((y) => !T.idas.includes(y)) || l[0];
    if (!x) erro('Tainá olhou o mapa: não há mais nada para riscar.'); (T.riscos ||= []).push(x); txt = `Tainá riscou ${LUGAR[x].nome}: não é por ali.`;
  } else if (id === 'bento') {
    const l = T.notas.filter((n) => n.cid === T.cid && n.fato && n.selo === undefined); if (!l.length) erro('Bento precisa de alguém para ouvir. Converse antes.');
    l.forEach((n) => sela(T, n, !quemMente(c, n))); const m = l.filter((n) => !n.selo).length; txt = m ? `Bento ouviu tudo de novo: ${m === 1 ? 'uma pessoa mentiu' : `${m} pessoas mentiram`}. Está marcado.` : 'Bento ouviu tudo de novo: até aqui, ninguém mentiu.';
  } else if (id === 'amara') {
    const n = T.notas.find((y) => y.cid === T.cid && y.cif && !y.claro), k = c.cartas ? c.cartas.findIndex((y, q) => y.cif && !T.claras?.[q]) : -1;
    if (n) { n.claro = LUGAR[c.rota[c.rota.indexOf(T.cid) + 1]].nome; txt = `Amara decifrou: ${n.claro}.`; } else if (k >= 0) { (T.claras ||= {})[k] = LUGAR[c.alvos[k]].nome; txt = `Amara decifrou a carta ${k + 1}: ${T.claras[k]}.`; } else erro('Não há bilhete em código para a Amara.');
  } else if (id === 'kenji') { T.turbo = true; txt = 'Kenji ligou o motor: a próxima viagem leva metade do tempo.'; }
  else if (id === 'zeca') { const G = c.gente?.[T.cid], vis = T.visto[T.cid] || [], j = G ? seq(G.length).find((q) => !vis.includes(q) && !fechado(c, T, q) && (G[q].fim ?? G[q].peca ?? (G[q].fim === undefined && !('peca' in G[q]) && !G[q].mente && !G[q].dois && !G[q].omite && c.obj !== 'reunir'))) : undefined; if (j === undefined) erro('Zeca não conhece ninguém que sirva por aqui.'); T.vale = { cid: T.cid, i: j }; txt = `Zeca apontou com o queixo: ${LUGARES[c.lug[T.cid][j]][1]}. É lá que vale a pena bater.`; }
  else if (id === 'vitinho') { const i = c.rota.indexOf(T.cid), bons = new Set(c.obj === 'reunir' ? c.alvos : [c.rota[i + 1], c.rota[T.achou + 1], c.rota[T.achou], ...Object.keys(c.sosia)]), l = destinos(c, T).filter((x) => !bons.has(x) && !T.riscos?.includes(x)); if (!l.length) erro('Vitinho não tem mais palpite. Que alívio.'); (T.riscos ||= []).push(l[0]); txt = `Vitinho tem certeza: é ${LUGAR[l[0]].nome}! Ele nunca acertou. Pode riscar.`; }
  else if (id === 'zofia') { T.mais = (T.mais || 0) + 6; txt = 'Zofia falou com a chefia: mais 6 horas de prazo.'; }
  usadas.push(id); return [txt, conversaDe(usadas)].filter(Boolean).join(' ');
}
// um quebra-cabeça curto e opcional, uma vez por cidade
function desafia(c, T, r) {
  const d = c.desa?.[T.cid], ja = (T.fez ||= {}); if (!d || ja[T.cid]) erro('Aqui não há mais desafio.'); const ok = acertou(d, r), n = { cid: T.cid, desa: d.k, ok, premio: TIPOS[d.k].premio }; ja[T.cid] = ok ? 1 : 2; T.evento = null;
  if (!ok) T.t = dorme(T.t + 1); else if (n.premio === 'rumo') n.vai = c.rota[c.rota.indexOf(T.cid) + 1]; else T.mais = (T.mais || 0) + HORAS; T.notas.push(n);
}
// alguma coisa quebrou no caminho: ou se conserta, ou se espera
function conserta(T, r) {
  const x = T.impr, ok = r === x.certa; if (r !== 'espera' && !inteiro(r, x.op.length)) erro('Escolha um jeito de resolver.'); delete T.impr; if (ok) T.consertou = (T.consertou || 0) + 1; if (!ok) { T.t = dorme(T.t + x.h); T.entrou = T.t; }
  return ok ? 'Consertado! Ninguém perdeu um minuto.' : r === 'espera' ? 'O mecânico chegou, tomou um café e resolveu. Lá se foram 3 horas.' : 'Não era isso. O mecânico chegou 3 horas depois e não comentou nada.';
}
// olhar a paisagem atrás de alguma coisa fora do lugar
function olha(c, T, i) {
  const x = c.olho?.[T.cid], ja = (T.olhou ||= {})[T.cid] ||= { ok: false, nao: [] }; if (!x || ja.ok || !inteiro(i, x.l.length) || ja.nao.includes(i)) erro('Aqui não há mais nada para olhar.');
  const o = x.l[i]; T.evento = null;
  if (ESTRANHO.includes(o)) { ja.ok = true; T.notas.push({ cid: T.cid, olho: o, a: x.p.a, v: x.p.v, ...(x.p.nega && { nega: true }), ...(x.p.peruca && { peruca: x.p.peruca }) }); return; }
  ja.nao.push(i); T.t = dorme(T.t + 1); return `É só ${OBJETOS[o][0]}. Isso é daqui mesmo. Lá se foi 1 hora.`;
}
// Kenji ao volante, ou Téo já esperando na cidade certa com tudo reservado: metade do tempo
const metade = (T, h, x) => (T.turbo || (x && T.par?.res === 'rastro' && T.par.cid === x) ? Math.ceil(h / 2) : h);

export default {
  id: 'rastro', nome: 'Rastro da Miragem', cor: '#6B4FB0', min: 1, max: 8, semGente: true,
  resumo: `Uma história em dez temporadas e ${HISTORIA} capítulos. Siga pistas, desconfie de testemunhas, monte a sua equipe e descubra quem é a Madame Miragem.`,
  regras: ['Escolha o capítulo no Quartel-General. Cada temporada tem um objetivo: prender, reunir, autenticar ou desmascarar.', 'Em cada cidade, converse com as testemunhas. As pistas são da cultura de cada lugar: moeda, língua, bandeira, comida, monumentos, esporte e gente famosa. Na dúvida, abra o Almanaque.', 'Viaje para a cidade que combina com as pistas. Se ninguém viu nada, você errou: siga direto para outra opção, a não ser que o lugar seja de difícil acesso.', 'Peça o mandado, ou acuse, antes de achar a pessoa na última cidade.', 'Cada conversa leva 2 horas e diz para onde a pessoa foi. Cada testemunha também reparou em duas ou três coisas, que aparecem em desenho no lugar: perguntar sobre uma delas leva 1 hora. Há cidades com duas pessoas para ouvir e outras com quatro; às vezes, no lugar de alguém, há um vestígio. Viajar depende da distância (perto se vai de carro, ônibus, trem ou barco), e à noite você dorme. Fique de olho no prazo.', 'Polícia, agente local, TV e até quem foge mandam recados. Nenhum mente, e nenhum conta tudo.', 'Novidades aparecem ao longo da história: mentiras, códigos, rivais, parceiros, países fora do mapa. O começo do capítulo explica cada uma.'],
  opcoes: [
    { id: 'tipo', nome: 'O que jogar', padrao: 'campanha', valores: [['campanha', 'História'], ['escola', 'Escola de agentes'], ['dia', 'Caso do dia'], ['livre', 'Casos sem fim']], ajuda: 'A escola ensina o jogo em oito missões curtas. O caso do dia é igual para todo mundo. Os casos sem fim misturam tudo.' },
    { id: 'tempo', nome: 'Quanto tempo você tem', padrao: 'tanto', valores: [['tanto', 'Tanto faz'], ['3', 'Uns 3 minutos'], ['10', 'Uns 10'], ['30', 'Meia hora']], so: (op) => op.tipo === 'livre' },
    { id: 'nivel2', nome: 'Dificuldade', padrao: 'recruta', valores: [['recruta', 'Recruta'], ['agente', 'Agente'], ['lenda', 'Lenda']], so: (op) => op.tipo === 'livre' },
    { id: 'modo', nome: 'Com mais gente', padrao: 'juntos', valores: [['juntos', 'Mesma equipe'], ['corrida', 'Quem resolve primeiro']] },
    { id: 'memo', nome: 'Leis dos países imaginários', padrao: 'eu', valores: [['eu', 'Eu que lembre'], ['agencia', 'A Agência anota']], so: (op) => !['dia', 'escola'].includes(op.tipo) },
    { id: 'ordem', nome: 'Capítulos', padrao: 'ordem', valores: [['ordem', 'Abrir pela ordem'], ['todos', 'Todos abertos']], so: (op) => op.tipo === 'campanha' }, NIVEL,
  ],
  criar(js, op, agora) {
    const e = { v2: true, js, modo: op.modo, tipo: op.tipo || 'campanha', memo: op.memo, n: 100 + acaso(900), times: {}, fase: 'qg', ...(Array.isArray(op.roda) && op.roda.length > 1 && { roda: op.roda }) };
    if (e.tipo === 'dia') { const d = /^\d{4}-\d{1,2}-\d{1,2}$/.test(op.diaDe || '') && new Date(`${op.diaDe.replace(/-(\d)(?=-|$)/g, '-0$1')}T12:00`) <= new Date(agora || Date.now()) ? op.diaDe : hoje(agora), R = dados('dia' + d); e.dia = d; e.cfg = doDia(d, R); e.nomeDia = e.cfg.t; comeca(e, e.cfg, 'caso' + d); }
    else if (e.tipo === 'criado') { e.cria = op.cria.texto; comeca(e, op.cria.cfg, op.cria.s); }
    else if (e.tipo === 'livre') { const s = op.semente || `${agora}${Math.random()}`; if (op.semente) e.torneio = true; e.cfg = avulso(op.nivel2, dados(s), op.tempo); comeca(e, e.cfg, s + 'x'); }
    else if (e.tipo === 'escola' && proximaAula(lerCarreira()) >= 0) { e.aula = proximaAula(lerCarreira()); comeca(e, ESCOLA[e.aula], `e${agora}${Math.random()}`); }
    else { e.tipo = 'campanha'; e.aberto = op.ordem === 'todos' ? HISTORIA - 1 : abertoAte(lerCarreira()); e.prox = Math.min(HISTORIA - 1, proximoCap(lerCarreira())); }
    return e;
  },
  vez: (e) => (e.fase === 'qg' || e.modo === 'juntos' ? e.js : e.js.filter((p) => !e.times[p].fim)),
  jogar(e, pid, m) {
    if (e.fase === 'qg' && m.aula !== undefined) { if (!inteiro(m.aula, ESCOLA.length)) erro('Escolha uma missão da lista.'); e.aula = m.aula; comeca(e, ESCOLA[m.aula], `e${e.n}${Math.random()}`); return; }
    if (e.fase === 'qg' && m.pedido !== undefined) { if (!inteiro(m.pedido, PEDIDOS.length) || CAPITULOS[e.aberto].temp < PEDIDOS[m.pedido].temp) erro('Esse pedido ainda não chegou.'); e.pedido = m.pedido; comeca(e, PEDIDOS[m.pedido], `p${e.n}${Math.random()}`); return; }
    if (e.fase === 'qg') { if (!inteiro(m.cap, e.aberto + 1)) erro('Esse capítulo ainda está fechado.'); e.cap = m.cap; e.capid = CAPITULOS[m.cap].id; comeca(e, CAPITULOS[m.cap], `${e.n}${Math.random()}`); return; }
    if (m.cap !== undefined || m.aula !== undefined || m.pedido !== undefined) return;
    const c = e.caso, T = e.times[chave(e, pid)]; let aviso; if (T.impr && m.impr === undefined) erro('Primeiro resolva o que quebrou no caminho.');
    if (m.impr !== undefined) { if (!T.impr) return; aviso = conserta(T, m.impr); confere(e, pid, T); return aviso; }
    if (T.chefe) { // prender já, ou seguir a passagem até quem manda
      if (m.chefe === undefined) erro('Decida primeiro: a pessoa está algemada, e a passagem, na sua mão.'); if (m.chefe !== 'nao') { if (!inteiro(m.chefe, 3)) erro('Escolha uma cidade.'); T.t = chega(T.t, T.cid, c.chefe.op[m.chefe]) + 2; T.peixe = m.chefe === c.chefe.certa && T.t <= c.prazo + (T.mais || 0) ? 'sim' : m.chefe === c.chefe.certa ? 'tarde' : 'nao'; }
      encerra(e, pid, T, 'ok'); if (T.peixe) T.estrelas = Math.max(1, Math.min(3, T.estrelas + (T.peixe === 'sim' ? 1 : -1))); return; }
    if (m.aposta !== undefined) { // cada pessoa da mesa aposta uma vez; ninguém vê antes do fim
      const k = e.roda ? e.roda.find((x) => x.n === m.quem)?.n : pid; if (!k || !['prender', 'traidor'].includes(c.obj)) erro('Aqui não há aposta.'); if ((T.apostas ||= {})[k]) erro('Essa pessoa já apostou.'); if (!inteiro(m.aposta, quem(c).length)) erro('Escolha alguém da lista.'); T.apostas[k] = { i: m.aposta, em: T.idas.length }; return 'Aposta guardada. O resultado sai no jornal.';
    }
    if (m.desa !== undefined) { if (T.leilao) erro('O leilão começou: escolha a peça.'); desafia(c, T, m.desa); confere(e, pid, T); return; }
    if (m.mand !== undefined) {
      if (c.obj === 'reunir' || !inteiro(m.mand, quem(c).length)) erro('Escolha alguém da lista.');
      if (c.obj === 'autenticar') { if (!T.leilao) erro('Primeiro encontre o leilão, na última cidade.'); T.mandado = m.mand; encerra(e, pid, T, m.mand === c.culpado ? 'ok' : 'errado'); return; }
      aviso = mandado(e, T, m.mand, pid);
    } else if (m.inv !== undefined) { if (!inteiro(m.inv, c.lug[T.cid]?.length || 3)) erro('Escolha um lugar.'); if (T.leilao) erro('O leilão começou: escolha a peça.'); if (m.junto) junto(e, T, m.inv, pid); else aviso = investiga(e, T, m.inv, pid, m); }
    else if (m.vest !== undefined) examina(c, T);
    else if (m.cena !== undefined) encena(e, T, m.cena);
    else if (m.flagra !== undefined) flagra(c, T);
    else if (m.dica !== undefined) { if (T.leilao || !T.fim) pedeDica(e, T); }
    else if (m.frente !== undefined) { if (T.leilao) erro('O leilão começou: escolha a peça.'); acareia(e, T, m.frente); }
    else if (m.manda !== undefined) {
      const d = destinos(c, T), P = T.par; if (!P || !inteiro(m.manda, d.length)) erro('Escolha um destino.'); if (P.em) erro('Téo ainda está viajando.');
      const x = d[m.manda]; if (x === P.cid) erro('Téo já está lá.'); Object.assign(P, { em: T.t + voo(P.cid, x) + (c.obj === 'reunir' ? 4 : 1), cid: x, res: null }); T.log.push({ pid, par: x }); aviso = `Téo embarcou para ${LUGAR[x].nome}.`;
    } else if (m.espera !== undefined) { T.t = dorme(T.t + 3); }
    else if (m.ajuda !== undefined) aviso = socorro(e, T, m.ajuda);
    else if (m.olha !== undefined) { if (T.leilao) erro('O leilão começou: escolha a peça.'); aviso = olha(c, T, m.olha); }
    else {
      const d = destinos(c, T); if (!inteiro(m.voa, d.length)) erro('Escolha um destino.'); if (T.leilao) erro('O leilão começou: escolha a peça.');
      const de = T.cid, i = c.rota.indexOf(de), x = d[m.voa], cheia = voo(de, x); let hs = metade(T, cheia, x);
      if (m.com !== undefined) { hs = e.frota?.includes(m.com) ? horasCom(m.com, de, x) : null; if (hs == null) erro('Esse veículo não faz esse caminho.'); if (T.frota?.includes(m.com)) erro('Esse já foi usado neste caso.'); (T.frota ||= []).push(m.com); }
      const direto = dorme(T.t + hs); T.t = chega(T.t - cheia + hs, de, x); if (m.com === undefined) T.turbo = false; T.evento = null; T.cid = x; T.idas.push(x); T.modo = m.com || transporte(de, x).modo; if (x === c.estilo) T.estilo = GANGUE[c.culpado].estilo; T.entrou = T.t; if (T.par && T.par.cid === x && !T.par.em) T.par.res = null;
      if (T.t > direto) { aprende(T, x); T.notas.push({ lei: x }); aviso = 'A fronteira de Mirapasso estava fechada. Você esperou até as 7h.'; }
      if (c.reg.sabota && T.mandado !== null && !T.sabotou) { const l = c.obj === 'prender' ? c.elenco : seq(AGENCIA.length); T.mandado = l[(l.indexOf(T.mandado) + 1 + (T.t % (l.length - 1))) % l.length]; T.sabotou = true; T.evento = 'valdo'; }
      destinos(c, T); T.log.push({ pid, voo: x }); const k = c.rota.indexOf(x);
      if (c.obj !== 'reunir') { if (k < 0) T.erros++; T.sinal = k > 0 && (k === i + 1 || (i < 0 && k === T.achou + 1)); T.achou = Math.max(T.achou, k); }
      if (e.impr && (T.quebrou || 0) < e.impr[1]) { const S = dados(`${e.n}i${T.idas.length}${x}`); if (S.n() < e.impr[0]) { const q = imprevisto(S, T.modo); if (q) { T.impr = q; T.quebrou = (T.quebrou || 0) + 1; aviso = undefined; } } }
      relato(e, T, pid); recado(c, T, 'chega');
    }
    confere(e, pid, T); return aviso;
  },
  visao(e, pid) {
    if (!e.v2) throw new Error('caso de uma versão antiga');
    const geral = { fase: e.fase, js: e.js, modo: e.modo, n: e.n, tipo: e.tipo, memo: e.memo, dia: e.dia, nomeDia: e.nomeDia, cria: e.cria || null, roda: e.roda || null };
    if (e.fase === 'qg') return { ...geral, aberto: e.aberto, prox: e.prox };
    // casos guardados antes de alguma novidade não têm todos os campos
    const c = { elenco: seq(13), at: AT4, ...e.caso }, T = e.times[chave(e, pid)] || e.times[Object.keys(e.times)[0]], abre = !!e.fim || !!T.fim, L = c.ligou?.[T.cid];
    return {
      ...geral, cap: capReal(e), pedido: e.pedido ?? null, at: c.at, elenco: c.elenco, rival: c.quemRival || 'hugo', voz: c.voz || 'iris', evento: T.evento || null, mais: T.mais || 0, turbo: !!T.turbo, frota: (e.frota || []).filter((x) => !T.frota?.includes(x)), impr: T.impr ? { ...T.impr, certa: undefined } : null, desa: c.desa?.[T.cid] && !T.fez?.[T.cid] ? { ...c.desa[T.cid], certa: undefined } : null, aj: e.aj || null, ate: e.ate ?? 0, trunfo: e.trunfo || null, recado: e.recado || null, vale: T.vale?.cid === T.cid ? T.vale.i : null, consertou: T.consertou || 0, frotaUsada: T.frota?.length || 0, peixe: T.peixe || null, apostou: Object.keys(T.apostas || {}), apostas: abre ? T.apostas || {} : null, chefe: T.chefe ? { op: c.chefe.op, dicas: c.chefe.dicas, h: T.chefe.h, ...(abre && { certa: c.chefe.certa }) } : null, duplas: Math.max(0, (e.duplas || 0) - (T.duplas || 0)), dica: T.dica?.cid === T.cid ? T.dica : null, dicas: T.dicas?.[T.cid] || 0, entregou: !!T.dicas && Object.values(T.dicas).includes(3), ligacoes: c.ligou ? T.idas.filter((x, i, l) => l.indexOf(x) === i && c.ligou[x]).length : 0, tirou: e.tirou || null, casos: e.casos ?? null, contadas: e.aj?.oito && c.conta ? c.conta - (T.faladas || 0) : null, riscos: T.riscos || [], riscoIris: T.riscoIris || [], equipe: e.equipe || [], chamadas: Math.max(0, (e.chamadas || 0) - (T.ajudas?.length || 0)), ajudas: T.ajudas || [],
      olho: c.olho?.[T.cid] && c.obj !== 'reunir' ? { l: c.olho[T.cid].l, ok: !!T.olhou?.[T.cid]?.ok, nao: T.olhou?.[T.cid]?.nao || [] } : null, anon: c.anon?.[T.cid] || null, aula: e.aula ?? null, semPrazo: c.prazo === 9999, alvo: e.aula != null && ESCOLA[e.aula].pronto ? c.culpado : null, obj: c.obj, reg: Object.keys(c.reg), tribunal: c.tribunal, tesouro: c.tesouro, inicio: c.inicio || c.rota[0], cid: T.cid, t: T.t, prazo: c.prazo + (T.mais || 0), notas: c.reg.apaga && !abre ? T.notas.map((n) => ((n.a || n.meio) && n.cid !== T.cid ? { ...n, a: undefined, v: undefined, nega: undefined, ...(n.meio && { meio: undefined }), sumiu: true } : n)) : T.notas, vest: c.vest?.[T.cid] && !T.leilao ? { a: c.vest[T.cid].a, i: c.vest[T.cid].i } : null, cena: c.cena?.[T.cid] && !T.leilao ? Q.mostra(c.cena[T.cid], T.cenas?.[T.cid]) : null, curta: !!c.plan?.[T.cid]?.curta, porque: T.porque || {}, duelo: T.duelo || null, ganhou: !!T.ganhou, mandado: T.mandado, idas: T.idas, sinal: T.sinal, regiao: c.regiao || 'mundo', modo: T.modo || 'aviao', estilo: T.estilo || T.mania || null, dificil: perdido(c, T) && DIFICIL.has(T.cid), meu: T.fim, ult: T.log.at(-1) || null, leilao: !!T.leilao, erros: T.erros, leis: T.leis, perg: c.perg || false, rep: c.perg === 2 && !T.leilao ? repara(c, T.cid) : null, foto: !!c.foto, frente: !!c.frente && !T.frente, tem: [c.perg && 'assunto', c.plan && 'plantao', c.vest && 'vestigio', c.cena && 'cenas', c.foto && 'foto', c.frente && 'frente', c.desa && 'desafio', e.frota?.length && 'frota', e.impr && 'impr'].filter(Boolean),
      lug: c.lug[T.cid], visto: T.visto[T.cid] || [], fechado: seq(c.lug[T.cid]?.length || 3).filter((i) => !(T.visto[T.cid] || []).includes(i) && fechado(c, T, i)), voos: destinos(c, T).map((x) => [x, metade(T, voo(T.cid, x), x), transporte(T.cid, x).modo, ...(e.frota?.length ? [e.frota.filter((k) => !T.frota?.includes(k)).map((k) => [k, horasCom(k, T.cid, x)]).filter(([, h]) => h != null)] : [])]), total: c.rota.length, cat: c.cat || null,
      par: T.par ? { cid: T.par.cid, em: T.par.em, horas: destinos(c, T).map((x) => voo(T.par.cid, x)) } : null, ligou: L ? { para: L.para, senha: L.senha } : null, pane: c.pane && T.t >= c.pane[0] && T.t < c.pane[1] ? c.pane[1] : null,
      hugo: c.rival ? { cidade: c.rival.filter((x) => x <= T.t).length } : c.hugo ? { tem: doRival(c, T), vai: c.hugo.find(([, t]) => t > T.t) || null, levou: c.hugo.filter(([x]) => pego(c, T, x)).map(([x]) => x) } : null,
      cartas: c.cartas ? c.cartas.map((x, i) => (T.claras?.[i] ? { ...x, claro: T.claras[i] } : x)) : null, itens: T.itens, meta: c.meta,
      outros: e.modo === 'corrida' ? Object.fromEntries(e.js.map((p) => [p, e.times[p].fim === 'ok' ? 'resolveu!' : e.times[p].fim ? 'fora' : c.obj === 'reunir' ? `${e.times[p].itens.length} de ${c.meta}` : `cidade ${e.times[p].achou + 1} de ${c.rota.length}`])) : null,
      giro: abre ? e.giro || null : null, forma: e.forma || 0, culpado: abre ? c.culpado ?? null : null, rota: abre ? c.rota : null, estrelas: abre ? T.estrelas || 0 : null, ideal: abre ? c.ideal : null,
      mentiras: abre && c.gente ? T.notas.filter((n) => n.fato && c.gente[n.cid]?.find((w) => w.mente && w.fato === n.fato)).map((n) => ({ cid: n.cid, k: n.k, fato: n.fato })) : null, falsas: abre && c.ligou ? T.idas.filter((x, i, l) => l.indexOf(x) === i && c.ligou[x]?.falsa) : null, fim: e.fim,
    };
  },
  bot(e, pid, nivel) {
    if (e.fase === 'qg') return { cap: Math.min(e.prox, e.aberto) };
    const c = e.caso, T = e.times[chave(e, pid)], i = c.rota.indexOf(T.cid), vistos = T.visto[T.cid] || [], livre = seq(c.lug[T.cid]?.length || 3).filter((x) => !vistos.includes(x) && !fechado(c, T, x)), sabe = { facil: 0.55, medio: 0.78, dificil: 0.95 }[nivel], d = destinos(c, T), chuta = (n) => (Math.random() < sabe ? c.culpado : c.obj === 'prender' ? sorteia(c.elenco || seq(13)) : acaso(n)); if (T.chefe) return { chefe: Math.random() < sabe - 0.3 ? c.chefe.certa : 'nao' }; if (T.impr) return { impr: Math.random() < sabe ? T.impr.certa : 'espera' };
    if (T.leilao) return { mand: chuta(8) };
    if (c.obj === 'reunir') {
      const falta = c.rota.filter((x) => !T.itens.includes(x) && !pego(c, T, x));
      if (falta.includes(T.cid) && livre.length) { const certo = c.gente[T.cid].findIndex((w) => w.peca); return { inv: livre.includes(certo) && Math.random() < sabe ? certo : sorteia(livre) }; }
      const x = falta.filter((y) => y !== T.cid)[0]; return { voa: x && Math.random() < sabe ? d.indexOf(x) : acaso(d.length) };
    }
    if (i < 0) { const certo = d.indexOf(c.rota[T.achou + 1]), v = certo >= 0 && Math.random() < sabe ? certo : d.findIndex((x) => c.rota.includes(x)); return { voa: v >= 0 ? v : 0 }; }
    const ultimo = i === c.rota.length - 1, bom = !c.pane || T.t < c.pane[0] || T.t >= c.pane[1], lei = !c.tribunal || (LUGAR[T.cid].imag && T.cid !== 'ninhoalto' && !(T.cid === 'portobruma' && horaDe(T.t) >= 14) && !(T.cid === 'santelmo' && new Set(T.notas.filter((n) => n.a).map((n) => n.a)).size < 3));
    if (c.obj !== 'autenticar' && T.mandado === null && i >= c.rota.length - 2 && lei) return bom ? { mand: chuta(quem(c).length) } : { espera: 1 };
    if (ultimo && T.sabotou && T.mandado !== c.culpado && !T.revi && lei && bom) { T.revi = true; return { mand: chuta(quem(c).length) }; }
    if (ultimo) return { inv: livre.length ? sorteia(livre) : 0 };
    if (vistos.length < (nivel === 'dificil' ? 2 : 1 + acaso(2)) && livre.length) return { inv: sorteia(livre) };
    return { voa: Math.random() < sabe ? d.indexOf(c.rota[i + 1]) : acaso(d.length) };
  },
  demora: (e, pid, op) => (e.fase === 'qg' ? 60000 : ({ facil: 14000, medio: 10000, dificil: 7000 }[op.nivel] || 9000) * (0.7 + Math.random() * 0.6)),
  pontos: () => null,
  status: (v) => (v.fim ? '' : v.meu ? 'Seu caso terminou. Acompanhe os outros!' : null),
  denovo: (v) => (v.tipo === 'escola' ? (!v.fim?.venceu.length ? 'Tentar outra vez' : v.aula + 1 < ESCOLA.length ? 'Próxima missão' : 'Começar a história') : v.aula != null ? 'Voltar ao Quartel-General' : v.tipo !== 'campanha' ? null : v.pedido != null ? (v.fim?.venceu.length ? 'Voltar ao Quartel-General' : 'Tentar outra vez') : v.fim?.venceu.length ? (v.cap + 1 < HISTORIA ? 'Continuar a história' : 'Voltar ao Quartel-General') : 'Tentar outra vez'),
  // guarda a carreira neste aparelho
  terminou(v, ctx, guarda) {
    if (!v.js.includes(ctx.eu) || v.fase !== 'caso') return;
    const c = arruma(guarda.ler('miragem-carreira')), C = capDe(v), hj = diaNum(), mais = (k, n = 1) => { if (n) c.conta[k] = (c.conta[k] || 0) + n; }; subiram = []; ganhas = [];
    for (const x of v.idas) c.datas[x] ||= hj; c.conta.km = Math.round((c.conta.km || 0) + v.idas.slice(1).reduce((a, x, i) => a + km(LUGAR[v.idas[i]].c, LUGAR[x].c), 0)); mais('horas', Math.max(0, v.t - INICIO)); mais('falas', v.notas.filter((n) => n.k !== undefined && !n.frente).length); mais('erros', v.erros); mais('mentiras', v.mentiras?.length || 0); mais('desa', v.notas.filter((n) => n.desa && n.ok).length); mais('impr', v.consertou); mais('vest', v.notas.filter((n) => n.vest).length); mais('cena', v.notas.filter((n) => n.cena && !n.socorro).length); c.rec = { ...c.rec, cena: [...c.rec.cena, ...v.notas.filter((n) => n.cena).map((n) => n.cena)].slice(-14), lug: [...c.rec.lug, ...v.notas.filter((n) => n.k !== undefined && !n.sobre).map((n) => n.k)].slice(-11), gente: { ...c.rec.gente, ...Object.fromEntries(v.notas.filter((n) => n.k !== undefined && n.cid).map((n) => [`${n.cid}.${n.k}`, 1])) }, cul: v.obj === 'prender' && v.culpado != null && v.aula == null ? [...c.rec.cul, v.culpado].slice(-9) : c.rec.cul, giro: { ...c.rec.giro, ...v.giro } };
    if (v.aj?.ritmo === 'auto' && v.aula == null && !['dia', 'criado'].includes(v.tipo) && v.meu) c.forma = Math.max(-3, Math.min(3, (c.forma || 0) + (v.meu === 'ok' ? [0, -0.25, 0.15, 0.5][v.estrelas] || 0 : -1))); mais('flagra', v.notas.filter((n) => n.feito).length); mais('duelo', v.ganhou ? 1 : 0); mais('frente', v.notas.reduce((a, n) => a + (n.frente ? n.cala.length : 0), 0));
    if (v.meu === 'ok') { if (v.aj?.raiz) mais('raiz'); if (v.aj?.semalm) mais('semalm'); if (v.peixe === 'sim') mais('chefe'); if (v.tipo === 'dia') c.dias[`d${numDoDia(v.dia)}`] = Math.max(c.dias[`d${numDoDia(v.dia)}`] || 0, v.estrelas); }
    for (const x of v.idas) c.visitas[x] = Math.min(9999, (c.visitas[x] || (c.selos.includes(x) ? 1 : 0)) + 1);
    c.viu = [...new Set([...c.viu, ...ineditas(v, c)])]; c.selos = [...new Set([...c.selos, ...v.idas])]; c.leis = [...new Set([...c.leis, ...v.leis])];
    if (v.aula != null) { abaQG = -1; if (v.meu === 'ok') c.escola = { ...c.escola, [v.aula]: Math.max(c.escola[v.aula] || 0, v.estrelas) }; }
    else if (v.meu === 'ok') { abaQG = null; [c.equipe, subiram] = cresce(c); c.casos++; if (v.obj === 'prender') c.vezes[v.culpado] = (c.vezes[v.culpado] || 0) + 1; { const a = aprendeu(v); for (const k of ['dom', 'cifras']) for (const x in a[k]) c[k][x] = (c[k][x] || 0) + a[k][x]; c.senhas += v.ligacoes; } if (v.obj === 'prender') c.presos = [...new Set([...c.presos, v.culpado])]; if (C?.id) c.est = { ...c.est, [C.id]: Math.max(c.est[C.id] || 0, v.estrelas) }; if (v.cap != null) c.ult = { id: C.id, cid: v.cid }; }
    if (v.aula == null) { for (const r of [...v.reg, ...(v.tribunal ? ['juiz'] : [])]) c.regs[r] = (c.regs[r] || 0) + 1; if (v.hugo && ['ok', 'rival'].includes(v.meu)) { const k = v.rival + (v.meu === 'ok' ? 'v' : 'p'); c.placar[k] = (c.placar[k] || 0) + 1; } }
    ganhas = novas(c); c.medalhas = [...c.medalhas, ...ganhas]; guarda.por('miragem-carreira', c);
  },
  desenhar(v, ctx) {
    if (v.fase === 'qg') return quartel(v, ctx);
    const L = ctx.local, cid = LUGAR[v.cid], joga = v.js.includes(ctx.eu) && !v.meu && !v.fim, h = horaDe(v.t);
    if (v.meu || v.fim) return jornal(v, ctx);
    if (!L.viu) { const C = capDe(v); const ja = C && arruma(ctx.guarda.ler('miragem-carreira')).est[C.id]; return C && HQ[C.id] && (L.rehq || (!L.hq && !ja && v.idas.length === 1 && v.t < INICIO + 4)) ? quadrinhos(C) : briefing(v, ctx); }
    { const k = v.cena ? `${v.cid}${v.cena.S.nao.length}.${v.cena.S.achou.length}` : ''; if (ctx.novo && L.passoC && k && k !== L.passoC && L.cid === v.cid && !v.cena.ok) ctx.efeito(+k.split('.')[1] && k.split('.')[0] === L.passoC.split('.')[0] ? 'pista' : 'erro'); L.passoC = k; }
    const marca = v.notas.map((n) => `${n.ult || ''}${n.foto || ''}${n.feito ? 'f' : ''}`), mexeu = ctx.novo && L.marca && L.cid === v.cid && v.notas.length === L.nn ? marca.findIndex((x, k) => x !== L.marca[k]) : -1; L.marca = marca;
    if (ctx.novo && L.nn !== undefined && (v.notas.length !== L.nn || L.cid !== v.cid)) { L.desa = L.ouve = L.vai = L.tema = null; L.sel = []; }
    if (mexeu >= 0) { L.fala = L.leia = mexeu; L.aba = 'cidade'; L.album = L.dupla = null; L.tudo = false; ctx.efeito('pista'); }
    if (ctx.novo && L.nn !== undefined && (v.notas.length !== L.nn || L.cid !== v.cid)) { L.album = L.dupla = null; L.tudo = false; }
    if (ctx.novo && L.cid && L.cid !== v.cid) { L.indo = null; L.aba = 'cidade'; L.fala = null; } if (ctx.novo && L.cid && L.cid !== v.cid && jeitoVoo(ctx) === 'cinema') { L.voo = { de: L.cid, para: v.cid, k: v.idas.length }; const k = v.idas.length, dura = demoraVoo(v, L, ctx); L.voo.ms = dura; ctx.depois(dura, () => { if (L.voo?.k === k) L.voo = null; }); if (['aviao', 'jato', 'helicoptero'].includes(v.modo) && dura > 2000) ctx.efeito('aviao'); }
    if (ctx.novo && L.nn !== undefined && v.notas.length > L.nn) { const k = v.notas.findLastIndex((n, i) => i >= L.nn && !n.plan), n = v.notas[k >= 0 ? k : v.notas.length - 1]; if (k >= 0) L.fala = L.leia = k; else if (ajustes.liga('voz')) leia(leP(n, v)); if (!n.par || L.aba === undefined) L.aba = 'cidade'; ctx.efeito(v.evento === 'laco' ? 'vulto' : n.nada || n.ok === false ? 'erro' : n.perto || n.sosia ? 'vulto' : 'pista'); }
    if (ctx.novo && L.mand !== undefined && v.mandado !== L.mand && v.mandado !== null && v.evento !== 'valdo') ctx.efeito('carimbo'); L.mand = v.mandado;
    if (ctx.novo && v.leilao && !L.leiloou) { L.leiloou = true; L.aba = 'suspeitos'; }
    L.cid = v.cid; L.nn = v.notas.length;
    const pula = ajustes.liga('pula'); if (L.voo) return `<div class="rastro ${pula ? 'pulaV' : ''}">${v.modo !== 'aviao' ? trajeto(v.modo, h) : globo(L.voo.de, L.voo.para, h, Math.max(700, L.voo.ms - 200)) || mapa({ de: L.voo.de, para: [[L.voo.para, 0]], voa: true, k: L.voo.k, fora: v.reg.includes('fora') })}<p class="legendaV">${MODO[v.modo][1]} ${noLugar.para(cid, 'b')}…</p>${v.ate > 0 && v.aula == null && ajustes.liga('livros') && (v.n + v.idas.length) % 3 === 0 && L.voo.ms > 1500 ? `<p class="leituraV">Leitura de bordo: <b>${livro(v.n + v.idas.length)}</b>, de Hugo Presságio</p>` : ''}${pula ? '<button class="pulaB" data-a="pula" data-k="pula"><span>Pular</span></button>' : ''}</div>`;
    const aba = L.aba || 'cidade', gasto = Math.max(0, Math.min(1, (v.t - INICIO) / (v.prazo - INICIO))), falta = v.prazo - v.t;
    const E = v.aula != null ? ESCOLA[v.aula] : null, abas = [['cidade', 'cidade', 'Cidade'], ['mapa', 'mapa', 'Viajar'], ['caderno', 'caderno', `Pistas${v.notas.length ? ` (${v.notas.length})` : ''}`], ['suspeitos', v.obj, { prender: 'Suspeitos', autenticar: 'Peças', reunir: 'Coleção', traidor: 'Agência' }[v.obj]], ['almanaque', 'almanaque', 'Almanaque']].filter(([k]) => (!E || E.abas.includes(k)) && !(k === 'almanaque' && v.aj?.semalm)), dica = E && joga && (!E.calada || L.ajuda) ? conselho(v, L, aba) : null;
    L.brilha = dica?.[1];
    L.pronta = !E && !v.aj?.raiz && v.aj?.amara && v.equipe.includes('amara') ? (cif) => { const c = arruma(ctx.guarda.ler('miragem-carreira')), x = abreSo(c, cif.t) && aponta({ cif }, v.voos.map(([y]) => y).concat(v.cartas ? [v.cid] : [])); return x ? LUGAR[x].nome : null; } : null;
    const corpo = { cidade: () => (v.chefe ? paginaChefe(v, joga) : v.impr ? paginaImprevisto(v.impr, joga, v.semPrazo) : paginaCidade(v, ctx, joga, cid)), mapa: () => paginaMapa(v, ctx, joga && !v.impr), caderno: () => paginaCaderno(v, ctx), suspeitos: () => paginaSuspeitos(v, ctx, joga && !v.impr), almanaque: () => paginaAlmanaque(v, ctx), equipe: () => paginaEquipe(v, joga && !v.impr) }[aba]();
    // a cidade recebe cada chegada de um jeito; no lugar certo, quem foge quase é visto
    const chegada = v.visto.length || v.impr ? null : v.sinal ? (v.estilo && v.idas.length === 2 ? ESTILO_FUGA[v.estilo] : FUGAS[(v.n + v.idas.length) % FUGAS.length]) : ['', CALMAS[(v.n + v.idas.length) % CALMAS.length]], recado = joga && !v.impr ? recruta(v, ctx) : null, ev = !v.impr && v.evento && EVENTOS[v.evento], Rv = RIVAIS[v.rival], cartaN = !joga || v.impr || v.leilao || !P ? -1 : v.notas.findLastIndex((n, i) => n.plan && n.cid === v.cid && L.fala !== i && (n.plan === 'malandro' && !n.feito ? v.visto.length > 0 : !n.chega && !L.leuP?.[i] && v.visto.length > 0)), temM = v.mandado !== null && ['prender', 'traidor'].includes(v.obj) && !(v.alvo !== null && v.aula != null);
    const pv = joga && aba === 'cidade' && !v.impr && !v.olho && !v.chefe && v.aula == null && !(ev && !v.visto.length) ? quemPassa(cid, { ...v, imag: cid.imag, vultos: capDe(v)?.temp < 6 }, { gatos: ajustes.liga('gato'), bichos: ajustes.liga('bichos') }) : null; L.passa = pv;
    const extras = [v.roda && `<p class="rodaR">🎲 Vez de <b>${daVezR(v, aba)?.n || v.roda[0].n}</b>: ${(PAPEL[aba] || PAPEL.cidade)[0]}</p>`, v.contadas != null && `<p>🔢 Restam <b>${Math.max(0, v.contadas)}</b> conversas</p>`, v.pane && `<p class="alerta">📡 Sistema de mandados fora do ar até ${quando(v.pane)}.</p>`, v.hugo && `<p>🏁 <b>${Rv.curto}</b> ${v.hugo.cidade === 0 ? 'ainda está fazendo as malas' : v.hugo.cidade ? `está na cidade ${v.hugo.cidade} de ${v.total}` : `tem ${v.hugo.tem} de ${v.meta}${v.hugo.vai ? ` e vai ${noLugar.para(LUGAR[v.hugo.vai[0]], 'b')} (${quando(v.hugo.vai[1])})` : ''}`}</p>`, v.par && `<p>🧭 <b>Téo</b> ${v.par.em ? `chega a ${LUGAR[v.par.cid].nome} e dá notícias ${quando(v.par.em)}` : `está livre ${noLugar.em(LUGAR[v.par.cid])}`}</p>`, v.obj === 'reunir' && `<p>🧩 Você tem <b>${v.itens.length} de ${v.meta}</b></p>`,
      v.anon && aba !== 'equipe' && `<p>🪞 Bilhete ao contrário: <code>${v.anon}</code></p>`, v.turbo && '<p>🏍️ Kenji está de motor ligado</p>', joga && !v.impr && v.equipe.length && !v.leilao && aba !== 'equipe' && v.chamadas > 0 && `<button class="chamaE" data-a="aba" data-x="equipe" data-k="equipe"><span>${v.equipe.slice(0, 3).map((x) => retrato(ELENCO[x])).join('')}</span><u><i>Chamar a </i>equipe</u></button>`, joga && !v.impr && v.aula == null && !v.leilao && aba !== 'equipe' && v.aj && !v.aj.raiz && v.aj.dicas && v.dicas < 3 && `<button class="chamaE dicaE" data-k="dica" data-m="${jm({ dica: 1 })}">💡 ${['Dica', 'Outra dica', 'Resposta, −1 ★'][v.dicas]}</button>`].filter(Boolean);
    return `<div class="rastro">
      <div class="painelR"><div class="ladoA ${aba === 'cidade' && !emCena(v, L, joga) ? '' : 'fina'}"><div class="quadroC ${(v.olho || pv) && aba === 'cidade' && !emCena(v, L, joga) ? 'comOlho' : ''} chega chega${(v.n + v.idas.length) % 5}" data-novo="q${v.idas.length}${v.impr ? 'i' : ''}">${v.impr ? trajeto(v.modo === 'aviao' ? 'avariado' : v.modo, h) : cenaCidade(cid, h, { tempo: tempoDe(v, v.cid) })}${v.olho && aba === 'cidade' && !v.leilao && !v.impr ? camada(v.olho.l, { toca: joga && !v.olho.ok ? (i) => `data-m="${jm({ olha: i })}" data-k="o${i}"` : null, achou: v.olho.ok, errados: v.olho.nao, noite: h >= 20 || h < 5 }) : ''}${aba === 'cidade' && !v.impr && festa(v, v.cid) ? enfeite(h >= 19 || h < 6) : ''}${pv ? passa(pv, L.tocou === v.idas.length) : ''}${ev && (v.evento !== 'valdo' || !v.visto.length) ? ev[1]() : chegada?.[1]() || ''}<div class="placaC"><img src="${bandeira(cid, v.regiao)}" alt="Bandeira: ${terraDe(cid, v.regiao)}"><div><b>${cid.nome}</b><small>${terraDe(cid, v.regiao)}</small></div></div>${ev && (v.evento !== 'valdo' || !v.visto.length) ? `<p class="vulto">${v.sinal && !v.visto.length ? 'Você está na pista certa! ' : ''}${ev[0]}</p>` : chegada?.[0] ? `<p class="vulto">${chegada[0]} Você está na pista certa!</p>` : ''}
        ${cartaN >= 0 ? `<button class="mensP ${L.leuP?.[cartaN] ? '' : 'novaP'}" data-a="mensagem" data-x="${cartaN}" data-k="mens" data-novo="me${cartaN}" aria-label="${P.aviso(v.notas[cartaN]).slice(2).trim()}">${P.icone(v.notas[cartaN].plan)}<i>1</i></button>` : ''}${temM && aba === 'cidade' ? `<button class="seloM" data-a="aba" data-x="suspeitos" data-k="seloM" data-novo="sm${v.mandado}">📜 ${v.obj === 'prender' ? 'Mandado' : 'Acusação'}: <b>${(v.obj === 'prender' ? GANGUE : AGENCIA)[v.mandado].nome}</b></button>` : ''}${v.semPrazo ? '' : `<div class="relogioR"><b>${quando(v.t)}</b><span class="barraT ${falta < 14 ? 'pouco' : ''}"><i style="--p:${gasto}"></i>${v.duelo && !v.semPrazo ? `<em class="${v.t > v.duelo ? 'foiA' : ''}" style="--p:${Math.min(1, (v.duelo - INICIO) / (v.prazo - INICIO))}" title="Aposta: até ${quando(v.duelo)}">🎩</em>` : ''}</span><small>Prazo: ${quando(v.prazo)}</small></div>`}</div>
      ${extras.length ? `<div class="extrasR">${extras.join('')}</div>` : ''}
      ${dica ? `<div class="guia" role="status">${fala('iris', dica[0])}${E.calada ? '<button class="discreto" data-a="ajuda">Esconder a ajuda</button>' : ''}</div>` : E?.calada && joga ? '<p class="linha"><button class="discreto" data-a="ajuda" data-k="ajuda">Pedir ajuda à Íris</button></p>' : ''}
      ${v.dica && joga && L.fechaD !== `${v.cid}${v.dica.n}` ? `<div class="guia dicaI" role="status">${fala('iris', v.dica.txt)}<button class="fechaX" data-a="fechaD" data-x="${v.cid}${v.dica.n}" aria-label="Fechar a dica">✕</button></div>` : ''}
      ${recado ? `<div class="guia recruta" role="status">${retrato(ELENCO.cacau)}<p>${recado[0]}</p>${recado[1] !== undefined ? `<button class="bt" data-k="cacau" data-m="${jm({ mand: recado[1] })}">${v.obj === 'prender' ? 'Pedir mandado' : 'Acusar'}</button>` : ''}</div>` : ''}
      </div><div class="ladoB"><nav class="abasR" style="--n:${abas.length}" role="tablist">${abas.map(([k, ic, n]) => `<button role="tab" aria-selected="${aba === k}" data-k="ab${k}" class="${brilha(ctx, `ab${k}`)}" data-a="aba" data-x="${k}">${iconeAba(ic)}${n}${k === 'suspeitos' && temM ? `<em class="okM" aria-label="${v.obj === 'prender' ? 'mandado emitido' : 'acusação registrada'}">✓</em>` : ''}</button>`).join('')}</nav>
      <div class="corpoR" data-novo="${aba}">${['mapa', 'almanaque'].includes(aba) ? pistaNaMao(v, ctx) : ''}${corpo}</div>${aba === 'cidade' ? fichaDoCaso(v) : ''}</div></div>
      ${v.outros ? `<p class="dica">${v.js.map((p) => `${esc(ctx.nome(p, true))}: ${v.outros[p]}`).join('. ')}</p>` : v.ult && v.js.length > 1 ? `<p class="dica">${esc(ctx.nome(v.ult.pid))} ${v.ult.voo ? `escolheu ir ${noLugar.para(LUGAR[v.ult.voo])}` : v.ult.par ? `mandou Téo ${noLugar.para(LUGAR[v.ult.par])}` : `escolheu ${(v.obj === 'prender' ? GANGUE : AGENCIA)[v.ult.m].nome}`}.</p>` : ''}</div>`;
  },
  tecla(ctx, v, k) {
    if (v.fase !== 'caso') return false; const serve = (b) => b.offsetParent && !b.disabled && b.getAttribute('aria-disabled') !== 'true', D = document;
    if (/^[1-9]$/.test(k)) { const g = ['.atoC [data-m]', '.indaga:not(.depois) button', '.desafioF :is(.opD, .rostosD) button:not(.ouveD)', '.lugares button', '.voos .vooL > button:first-child', '.ganguE button'].map((q) => [...D.querySelectorAll(`.corpoR ${q}`)].filter(serve)).find((l) => l.length); g?.[k - 1]?.click(); return !!g?.[k - 1]; }
    if (k === 'ArrowLeft' || k === 'ArrowRight') { const l = [...D.querySelectorAll('.abasR button')], i = l.findIndex((b) => b.getAttribute('aria-selected') === 'true'); l[(i + (k === 'ArrowRight' ? 1 : l.length - 1)) % l.length]?.click(); return true; }
    if (k === 'Escape' || k === 'Enter') { const b = [...D.querySelectorAll(k === 'Escape' ? '.pulaB, [data-k=volta], [data-k=fica]' : '.pulaB, [data-k=comeca], [data-k=hq]')].find(serve); if (k === 'Enter' && D.activeElement?.closest?.('button')) return false; b?.click(); return !!b; }
    return false;
  },  acoes: {
    ajuda(ctx) { ctx.local.ajuda = !ctx.local.ajuda; ctx.redesenhar(); },
    comeca(ctx) { ctx.local.viu = true; ctx.redesenhar(); },
    hq(ctx) { ctx.local.hq = true; ctx.local.rehq = false; ctx.redesenhar(); },
    rehq(ctx) { ctx.local.rehq = true; ctx.redesenhar(); },
    palavra(ctx, x) { ctx.avisar(`${maiu(x)}: ${significado(x)}`); },
    tema(ctx, x) { ctx.local.tema = ctx.local.tema === x ? null : x; ctx.redesenhar(); },
    inteira(ctx, x) { const r = (ctx.local.inteira ||= {}); r[x] = !r[x]; ctx.redesenhar(); },
    par(ctx, x) { const L = ctx.local; if (!x) L.par = L.par ? null : []; else { const i = L.par.indexOf(x); if (i >= 0) L.par.splice(i, 1); else L.par = [...L.par.slice(-1), x]; } ctx.redesenhar(); },
    fechaD(ctx, x) { ctx.local.fechaD = x; ctx.redesenhar(); },
    vai(ctx, x) { const L = ctx.local, [i, com] = x.split(':'), eu = (L.vai = { x }); ctx.depois(3000, () => { if (L.vai === eu) { L.vai = null; ctx.jogar({ voa: +i, ...(com && { com }) }); } }); ctx.redesenhar(); },
    fica(ctx) { ctx.local.vai = null; ctx.redesenhar(); },
    voa(ctx, x) { const L = ctx.local, [i, com] = x.split(':'), eu = { x, cid: L.cid }; if (L.indo) return; L.indo = eu; ctx.efeito('zum'); ctx.depois(NO_MAPA, () => { if (L.indo !== eu) return; L.indo = null; if (L.cid === eu.cid) ctx.jogar({ voa: +i, ...(com && { com }) }); }); ctx.redesenhar(); },
    mensagem(ctx, x) { Object.assign(ctx.local, { aba: 'cidade', fala: +x, tudo: true, album: null, dupla: null, desa: null, ouve: null }); (ctx.local.leuP ||= {})[x] = true; ctx.local.leia = +x; ctx.redesenhar(); },
    reve(ctx, x) { Object.assign(ctx.local, { fala: +x, tudo: true, album: null, dupla: null, desa: null, ouve: null }); ctx.redesenhar(); }, // reler uma conversa já feita
    cat(ctx, x) { ctx.local.cat = ctx.local.cat === x ? null : x; ctx.redesenhar(); }, // abre um assunto da ficha
    verFora(ctx) { ctx.local.verFora = !ctx.local.verFora; ctx.redesenhar(); },
    album(ctx, x) { ctx.local.album = +x; ctx.redesenhar(); },
    dupla(ctx) { ctx.local.dupla = true; ctx.redesenhar(); },
    volta(ctx) { Object.assign(ctx.local, { album: null, dupla: null, desa: null, ouve: null }); ctx.redesenhar(); },
    pula(ctx) { ctx.local.voo = null; ctx.redesenhar(); },
    passa(ctx, x, v) { const L = ctx.local, q = L.passa; if (!q) return; ctx.avisar(q.txt); if (L.tocou === v.idas.length) return; L.tocou = v.idas.length; const c = arruma(ctx.guarda.ler('miragem-carreira')); c.conta[q.k] = (c.conta[q.k] || 0) + 1; ctx.guarda.por('miragem-carreira', c); ctx.efeito('toque'); ctx.redesenhar(); },
    poupa(ctx, x) { const c = arruma(ctx.guarda.ler('miragem-carreira')); if (!c.poupou.includes(+x)) c.poupou.push(+x); ctx.guarda.por('miragem-carreira', c); ctx.redesenhar(); },
    estante(ctx, x) { ctx.local.estante = x; ctx.local.pag = 0; ctx.redesenhar(); },
    folha(ctx, x) { ctx.local.pag = Math.max(0, (ctx.local.pag || 0) + +x); ctx.redesenhar(); },
    semcena(ctx) { (ctx.local.semC ||= {})[ctx.local.cid] = true; ctx.redesenhar(); },
    comcena(ctx) { delete ctx.local.semC?.[ctx.local.cid]; ctx.local.fala = null; ctx.local.voltaC = ctx.local.cid; ctx.redesenhar(); },
    desafio(ctx) { Object.assign(ctx.local, { desa: true, fala: null, sel: [] }); ctx.redesenhar(); },
    ouve(ctx, x) { ctx.local.ouve = ctx.local.ouve === x ? null : x; ctx.redesenhar(); },
    marca(ctx, x, v) { const l = (ctx.local.sel ||= []), i = l.indexOf(+x), max = quantos(v.desa.k); if (i >= 0) l.splice(i, 1); else { if (l.length >= max) l.shift(); l.push(+x); } ctx.redesenhar(); },
    aba(ctx, x) { Object.assign(ctx.local, { aba: x, fala: null, album: null, dupla: null, desa: null, ouve: null }); ctx.redesenhar(); },
    sala(ctx, x) { ctx.local.sala = x; ctx.redesenhar(); },
    temp(ctx, x) { ctx.local.temp = +x; ctx.redesenhar(); },
    filtro(ctx, x) { const f = (ctx.local.f ||= {}); f[x] = { undefined: 's', s: 'n', n: undefined }[f[x]]; ctx.redesenhar(); },
    todas(ctx) { ctx.local.todas = !ctx.local.todas; ctx.redesenhar(); },
    limpa(ctx) { ctx.local.f = {}; ctx.redesenhar(); },
    usa(ctx, x, v) { ctx.local.f = { ...(v.reg.includes('apaga') ? ctx.local.f : {}), ...filtroDe(v, ctx.local) }; ctx.redesenhar(); },
    ver(ctx, x) { ctx.local.alm = ctx.local.alm === x ? null : x; ctx.redesenhar(); },
    risca(ctx, x) { const r = (ctx.local.risca ||= {}); r[x] = !r[x]; ctx.redesenhar(); },
    roda(ctx, x) { const [id, d] = x.split(':'), r = (ctx.local.roda ||= {}); r[id] = ((r[id] || 0) + +d + 26) % 26; ctx.redesenhar(); },
    async copia(ctx, x, v) { const nome = ctx.nome(ctx.eu, true), txt = `🕵️ Rastro da Miragem, ${v.nomeDia || 'caso do dia'} (${v.dia.split('-').reverse().join('/')}): ${v.meu === 'ok' ? `${'⭐'.repeat(v.estrelas)} em ${duracao(v.t - INICIO)}` : 'escapou!'}\n${v.idas.map((y) => (v.rota.includes(y) ? '🟩' : '🟥')).join('')}\nSua vez: ${location.origin}${location.pathname}#dia=${v.dia}.${v.meu === 'ok' ? v.estrelas : 0}.${v.t - INICIO}.${encodeURIComponent(nome)}`; try { await navigator.clipboard.writeText(txt); ctx.avisar('Resultado copiado. É só colar no grupo.'); } catch { prompt('Copie o resultado:', txt); } },
  },
  digita(ctx, el) { if (el.dataset.nota) ctx.guarda.por('miragem-anotacoes', el.value.slice(0, 4000)); },
};
// o que esta pessoa ainda não conhece: no máximo duas novidades de cada vez
const ineditas = (v, car) => v.tem.filter((r) => !car.viu.includes(r)).slice(0, 2);
let ganhas = []; // medalhas do último caso
const diaNum = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5), numDoDia = (t) => { const [a, m, d] = t.split('-').map(Number); return Math.floor(Date.UTC(a, m - 1, d) / 864e5); }, diaDe = (n) => { const d = new Date(n * 864e5); return `${d.getUTCFullYear()}-${d.getUTCMonth() + 1}-${d.getUTCDate()}`; }, dataBr = (n) => { const d = new Date(n * 864e5); return `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}/${d.getUTCFullYear()}`; };
let subiram = []; // quem da equipe foi promovido com o último caso
let abaQG = null; // depois de um treino, o Quartel-General abre na escola
export const nomeDoCaso = (e) => (e.cria ? e.cria.t : e.aula != null ? `Escola: ${ESCOLA[e.aula].t}` : e.cap != null ? CAPITULOS[capReal(e)].t : e.pedido != null ? PEDIDOS[e.pedido].t : e.tipo === 'dia' ? e.nomeDia || 'Caso do dia' : `Caso ${e.n}`);
export const ondeParou = (e) => { const T = Object.values(e.times)[0]; return `${noLugar.em(LUGAR[T.cid])}${e.caso.prazo === 9999 ? '' : `, ${quando(T.t)}`}`; };
const duracao = (h) => `${h >= 24 ? `${Math.floor(h / 24)} dia${h >= 48 ? 's' : ''}` : ''}${h >= 24 && h % 24 ? ' e ' : ''}${h % 24 || h < 24 ? `${h % 24} h` : ''}`;
const PATENTES = [[0, 'Recruta'], [2, 'Agente'], [5, 'Detetive'], [10, 'Inspetor'], [18, 'Comissário'], [32, 'Superintendente'], [50, 'Diretor da Agência'], [75, 'Lenda da Agência']];
export const resumoCarreira = (car) => `${patente(car?.casos || 0)}, ${proximoCap(car) >= HISTORIA ? 'história completa' : proximoCap(car) ? `capítulo ${proximoCap(car) + 1} de ${HISTORIA}` : aulasFeitas(car) === ESCOLA.length ? 'escola completa' : aulasFeitas(car) ? `escola ${aulasFeitas(car)} de ${ESCOLA.length}` : 'começando agora'}`;
// quem já viajou bastante não espera: o avião atravessa o próprio mapa e pronto
const NO_MAPA = 620;
function jeitoVoo(ctx) { const k = ajustes.liga('voo'); return k !== 'auto' ? k : (ctx.guarda.ler('miragem-carreira')?.casos || 0) < 4 ? 'cinema' : ajustes.liga('calmo') || globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'direto' : 'mapa'; }
// de cinema: a primeira ida a um lugar mostra a viagem inteira; as outras são mais curtas
function demoraVoo(v, L, ctx) { if (!ajustes.liga('pula')) return 3200; const par = [L.voo.de, L.voo.para].sort().join('-'), ja = v.idas.slice(0, -1).some((x, i) => i && [v.idas[i - 1], x].sort().join('-') === par); return ja ? 900 : (arruma(ctx.guarda.ler('miragem-carreira')).visitas[v.cid] || 0) > 0 ? 1900 : 3200; }
// que música combina com o que está na tela
export function musica(v, L) {
  if (v.fase === 'qg') return { nome: 'quartel' }; if (v.meu || v.fim) return { nome: v.meu === 'ok' ? 'triunfo' : 'derrota', sem: v.n };
  const h = horaDe(v.t), c = LUGAR[v.cid]; if (!L.viu) return { nome: v.aula != null ? 'escola' : GANGUE[capDe(v)?.culpado]?.num !== undefined ? 'vilao' : 'abertura', sem: v.n }; if (L.voo) return { nome: 'voo', sem: v.idas.length }; if (L.ouve) return { nome: L.ouve.replace('?', ''), sem: 'ouve' };
  const falta = v.prazo - v.t, aperta = v.semPrazo ? 0 : Math.max(0, Math.min(1, (22 - falta) / 18)), perto = v.notas.some((n) => n.cid === v.cid && n.perto);
  return { nome: v.cid, sem: `${v.n}${v.idas.length}`, hora: h, tempo: tempoDe(v, v.cid), fundo: c.fundo, tensao: Math.max(aperta, perto ? 0.55 : 0) };
}
export const nivelPatente = (casos) => PATENTES.filter(([n]) => casos >= n).length - 1; // o aro do retrato muda com ela
export const patente = (casos) => PATENTES.filter(([n]) => casos >= n).at(-1)[1];
const tempoDe = (v, id) => { const t = clima(LUGAR[id], Math.floor(v.t / 24) + (v.n || 0)); return ajustes.liga('festas') && v.aula == null ? tempoReal(LUGAR[id], t, v.n || 0) : t; };
// festa de hoje nesta cidade, pela data do aparelho
const festa = (v, id) => (ajustes.liga('festas') && v.aula == null ? festaDe(id) : null);
const maiu = (s) => s[0].toUpperCase() + s.slice(1);
const estrelas = (n) => `<span class="estrelas" aria-label="${n} de 3 estrelas">${seq(3).map((i) => `<i class="${i < n ? 'tem' : ''}" style="--i:${i}">★</i>`).join('')}</span>`;
const brilha = (ctx, k) => (ctx.local.brilha === k ? 'brilhaG' : '');
export const rosto = (p) => retrato(alguem(p));
const alguem = (p) => ELENCO[p] || GANGUE[NA_HQ[p]];
const fala = (p, txt) => `<div class="balao">${retrato(alguem(p))}<p><b>${alguem(p).nome}</b>${txt.replace(/"([^"=]*)"/g, '‘$1’')}</p></div>`;

// ---------- Quartel-General ----------
function quartel(v, ctx) {
  const car = arruma(ctx.guarda.ler('miragem-carreira')), prox = v.prox, P = CAPITULOS[prox], aba = ctx.local.temp ?? abaQG ?? P.temp, S = TEMPORADAS[aba], feitas = aulasFeitas(car), tudo = proximoCap(car) >= HISTORIA, joga = v.js.includes(ctx.eu), ate = CAPITULOS[v.aberto].temp;
  const caps = CAPITULOS.map((c, i) => [c, i]).filter(([c]) => c.temp === aba), turma = liberados(car), pedidos = PEDIDOS.map((x, i) => [x, i]).filter(([x]) => x.temp <= ate).reverse(), sala = ctx.local.sala || 'historia';
  return `<div class="rastro qg"><nav class="salasQ" role="tablist" aria-label="Salas do Quartel-General">${[['historia', 'História', 0], ['amigos', 'Amigos', pedidos.filter(([x]) => !car.est[x.id]).length], ['equipe', 'Equipe', 0], ['trofeus', 'Troféus', 0]].map(([k, n, q]) => `<button role="tab" data-k="sala${k}" data-a="sala" data-x="${k}" aria-selected="${sala === k}">${n}${q ? `<em>${q}</em>` : ''}</button>`).join('')}<button class="jeitoQ" data-g="visual" data-x="jogo" data-k="jeitoQ">Do seu jeito</button></nav>
    ${sala !== 'historia' ? '' : `<section class="heroiQ"><div class="quadroC">${cenaCidade(LUGAR[TEMPORADAS[P.temp].heroi], 19)}</div><div class="textoQ"><p>${tudo ? 'História completa. Escolha um capítulo para jogar de novo.' : `Temporada ${P.temp + 1}, capítulo ${CAPITULOS.filter((c, i) => c.temp === P.temp && i <= prox).length}`}</p><h2>${P.t}</h2><p>${OBJ[P.obj][1]}</p>${joga ? `<button class="bt grande" data-k="cont" data-m="${jm({ cap: prox })}">${prox ? 'Continuar a história' : 'Começar a história'}</button>${!prox && feitas < ESCOLA.length ? `<button class="discreto" data-k="treina" data-m="${jm({ aula: proximaAula(car) })}">Primeira vez? Treine antes na Escola</button>` : ''}` : ''}</div></section>`}
    ${sala !== 'historia' ? '' : `<nav class="temporadas" role="tablist" aria-label="Temporadas"><button role="tab" data-k="tE" data-a="temp" data-x="-1" aria-selected="${aba === -1}" style="--cor:var(--sol)"><small>Pré-temporada</small><b>Escola de agentes</b><span>${feitas === ESCOLA.length ? '🎓 completa' : `${feitas} de ${ESCOLA.length}`}</span></button>${TEMPORADAS.map((s, i) => { const ids = CAPITULOS.map((c, j) => [c, j]).filter(([c]) => c.temp === i), fechada = ids[0][1] > v.aberto, n = ids.filter(([c]) => car.est[c.id]).length; return `<button role="tab" data-k="t${i}" data-a="temp" data-x="${i}" aria-selected="${aba === i}" style="--cor:var(--${s.cor})" class="${fechada ? 'fechada' : ''}"><small>Temporada ${i + 1}</small><b>${fechada ? REGIOES[s.regiao].nome : s.nome}</b><span>${fechada ? '🔒' : `${n} de ${ids.length}`}</span></button>`; }).join('')}</nav>
    ${aba === -1 ? turmaEscola(car, joga) : `<section class="papel capitulos" style="--cor:var(--${S.cor})"><h3>${REGIOES[S.regiao].nome}. ${caps[0][1] > v.aberto ? 'Continue a história para abrir esta temporada.' : S.frase}</h3><ol>${caps.map(([c, i], n) => { const ab = i <= v.aberto; return `<li class="${ab ? '' : 'fechado'} ${i === prox ? 'agora' : ''}">${ab && joga ? `<button data-k="cap${i}" data-m="${jm({ cap: i })}">` : '<div>'}<i>${n + 1}</i><span><b>${ab ? c.t : 'Capítulo fechado'}</b><small>${ab ? OBJ[c.obj][0] : ''}${ab && c.novo ? ', com novidade' : ''}</small></span>${ab ? estrelas(car.est[c.id] || 0) : '<em>🔒</em>'}${ab && joga ? '</button>' : '</div>'}</li>`; }).join('')}</ol></section>`}`}
    ${sala === 'historia' && ajustes.liga('postais') && car.presos.length && car.casos > 3 && car.casos % 3 === 0 ? ((i) => `<aside class="postalQ"><div><small>Postal da prisão</small><p>${postal(i, GANGUE[i].nome, car.casos)}</p></div>${retrato(GANGUE[i])}</aside>`)(car.presos[(car.casos / 3) % car.presos.length]) : ''}
    ${sala !== 'amigos' ? '' : `<section class="papel pedidosQ"><h3>Pedidos de amigos</h3><p>Casos curtos, fora da história. ${ate < TEMPORADAS.length - 1 ? 'Cada temporada traz mais gente pedindo ajuda.' : 'Todo mundo que você ajudou está aqui.'}</p><ul>${pedidos.map(([x, i]) => `<li>${joga ? `<button data-k="ped${i}" data-m="${jm({ pedido: i })}">` : '<div>'}${retrato(ELENCO[x.quem])}<span><b>${x.t}</b><small>${ELENCO[x.quem].nome}</small></span>${car.est[x.id] ? estrelas(car.est[x.id]) : '<em>novo</em>'}${joga ? '</button>' : '</div>'}</li>`).join('')}</ul></section>`}
    ${sala !== 'equipe' ? '' : `<section class="papel equipeQ"><h3>Sua equipe</h3><p>${turma.length ? 'Quem resolve casos com você sobe de patente. Fora a Cacau, que cuida da papelada, cada pessoa pode ser chamada no meio do caso.' : `Resolva ${RECRUTA_EM} casos e a primeira recruta aparece.`}</p><ul>${EQUIPE.map((x) => { const tem = turma.includes(x.id), n = car.equipe[x.id] || 0, pr = proximaPatente(n), P0 = ELENCO[x.id]; return `<li class="${tem ? '' : 'falta'}">${tem ? retrato(P0) : '<span class="retrato">?</span>'}<div><b>${tem ? P0.nome : 'Vaga aberta'}</b><small>${tem ? `${patenteDe(x.id, n)}, de ${x.de}` : x.id === 'cacau' ? `Chega com ${RECRUTA_EM} casos resolvidos` : `Chega na temporada ${x.temp + 1}`}</small>${tem ? `<p>${x.faz}</p><i class="barraE" style="--p:${pr ? n / pr : 1}" aria-label="${pr ? `Faltam ${pr - n} casos para a próxima patente` : 'Patente máxima'}"></i>${((l) => (l.length ? `<details class="cenasE"><summary>${l.length} de 3 lembranças</summary>${l.map((y) => `<p>${y}</p>`).join('')}</details>` : ''))(CENAS[x.id].filter((_, q) => n >= [1, 8, 18][q]))}` : ''}</div></li>`; }).join('')}</ul></section><section class="papel garagemQ"><h3>Garagem</h3><p>${ajustes.liga('frota') ? 'Cada veículo pode ser usado uma vez por caso, na aba Viajar.' : 'Desligada nos ajustes.'}</p><ul>${GARAGEM.map((g) => `<li class="${car.casos >= g.casos ? '' : 'falta'}"><i>${g.sinal}</i><div><b>${g.nome}</b><small>${car.casos >= g.casos ? g.frase : `Chega com ${g.casos} casos resolvidos`}</small></div></li>`).join('')}</ul></section>`}
    ${sala !== 'trofeus' ? '' : `${estante(v, ctx, car)}
    ${(ctx.local.estante || 'trofeus') !== 'trofeus' || !EM_BREVE.length ? '' : `<section class="papel breveQ"><h3>Em breve</h3><ul>${EM_BREVE.map(([i, t, d]) => `<li><i>${i}</i><p><b>${t}</b><br>${d}</p></li>`).join('')}</ul></section>`}`}</div>`;
}
// ---------- a estante: troféus, passaporte, pratos, medalhas, diário e o arquivo dos dias ----------
const ESTANTE = [['trofeus', 'Troféus'], ['passaporte', 'Passaporte'], ['pratos', 'Pratos'], ['medalhas', 'Medalhas'], ['diario', 'Diário da Íris'], ['dias', 'Casos do dia']];
function estante(v, ctx, car) {
  const L = ctx.local, k = L.estante || 'trofeus', selos = TODAS.filter((c) => car.selos.includes(c.id)), nav = `<nav class="estanteN" role="tablist" aria-label="Estante">${ESTANTE.map(([id, n]) => `<button role="tab" data-k="es${id}" data-a="estante" data-x="${id}" aria-selected="${k === id}">${n}</button>`).join('')}</nav>`;
  const folhas = (l, por, desenha) => { const n = Math.max(1, Math.ceil(l.length / por)), p = Math.min(n - 1, L.pag || 0); return `${desenha(l.slice(p * por, p * por + por))}${n > 1 ? `<p class="folhasN"><button data-k="fo-" data-a="folha" data-x="-1" ${p ? '' : 'disabled'} aria-label="Página anterior">‹</button><span>${p + 1} de ${n}</span><button data-k="fo+" data-a="folha" data-x="1" ${p < n - 1 ? '' : 'disabled'} aria-label="Próxima página">›</button></p>` : ''}`; };
  const corpo = {
    trofeus: () => { const N = numeros(car); return `<p><b>${patente(car.casos)}</b>, ${car.casos} caso${car.casos === 1 ? '' : 's'} resolvido${car.casos === 1 ? '' : 's'}, ${CAPITULOS.reduce((a, c) => a + (car.est[c.id] || 0), 0)} de ${HISTORIA * 3} estrelas</p><div class="presosQ">${GANGUE.map((s, i) => `<figure class="${car.presos.includes(i) ? '' : 'solto'}">${car.presos.includes(i) ? retrato(s) : '<span class="retrato">?</span>'}<figcaption>${car.presos.includes(i) ? s.nome : s.num ? `Número ${s.num}` : 'à solta'}${car.vezes[i] > 1 ? `<small>${car.vezes[i]} vezes</small>` : ''}</figcaption></figure>`).join('')}</div>
      ${N.l.length ? `<h3>Números curiosos</h3><ul class="numerosQ">${N.l.map(([i, t, d]) => `<li><i>${i}</i><p><b>${t}</b>${d}</p></li>`).join('')}${N.favorita ? `<li><i>📍</i><p><b>${LUGAR[N.favorita[0]].nome}</b>Você já foi ${N.favorita[1]} vezes. Daqui a pouco pedem para você tirar a carteira de lá.</p></li>` : ''}</ul>` : ''}${RIVAL_IDS.some((r) => car.placar[`${r}v`] || car.placar[`${r}p`]) ? `<h3>Placar com os rivais</h3><p>${RIVAL_IDS.filter((r) => car.placar[`${r}v`] || car.placar[`${r}p`]).map((r) => `Você ${car.placar[`${r}v`] || 0} × ${car.placar[`${r}p`] || 0} ${RIVAIS[r].curto}`).join('; ')}</p>` : ''}
      ${[...CAPITULOS, ...PEDIDOS].some((c) => (c.obj !== 'prender' || c.amigo) && car.est[c.id]) ? `<h3>De volta ao lugar</h3><div class="pecasQ">${[...CAPITULOS, ...PEDIDOS].map((c) => ((c.obj !== 'prender' || c.amigo) && car.est[c.id] ? `<details><summary>${maiu(c.tesouro)}</summary>${etiqueta(c.tesouro, car.est[c.id])}</details>` : '')).join('')}</div>` : ''}`; },
    passaporte: () => `<p>${selos.length} de ${TODAS.length} carimbos.</p>${selos.length ? folhas(selos.sort((a, b) => (car.datas[a.id] || 0) - (car.datas[b.id] || 0)), 9, (l) => `<div class="passaP">${l.map((c, i) => `<figure style="--g:${(sal(c.id) % 17) - 8}deg;--cs:var(--t${1 + (sal(c.id, 'c') % 6)})"><img src="${bandeira(c)}" alt=""><b>${c.nome}</b><small>${car.datas[c.id] ? dataBr(car.datas[c.id]) : 'data borrada'}</small><small>${car.visitas[c.id] > 1 ? `${car.visitas[c.id]} visitas` : 'primeira visita'}</small></figure>`).join('')}</div>`) : '<p>Ainda em branco. O primeiro carimbo sai quando você terminar um caso.</p>'}`,
    pratos: () => { const l = selos.filter((c) => !c.imag); return `<p>${l.length} de ${TODAS.filter((c) => !c.imag).length} pratos provados. Quem viaja a trabalho também almoça.</p>${folhas(l.sort((a, b) => a.nome.localeCompare(b.nome)), 12, (y) => `<ul class="pratosP">${y.map((c) => `<li><b>${maiu(c.comida)}</b><small>${c.nome}</small></li>`).join('')}</ul>`)}`; },
    medalhas: () => `<p>${car.medalhas.length} de ${MEDALHAS.length}. Nenhuma tem prazo.</p><ul class="medalhasP">${MEDALHAS.map(([id, ic, n, como]) => { const tem = car.medalhas.includes(id); return `<li class="${tem ? 'tem' : ''}"><i>${tem ? ic : '·'}</i><p><b>${n}</b>${como}</p></li>`; }).join('')}</ul>`,
    diario: () => { const fim = TEMPORADAS.map((_, t) => CAPITULOS.findLast((c) => c.temp === t).id), l = DIARIO.map((x, t) => [x, t]).filter(([, t]) => car.est[fim[t]]); return l.length ? folhas(l, 1, ([[x, t]]) => `<article class="diarioP"><small>Temporada ${t + 1}, ${TEMPORADAS[t].nome}</small><p>${x}</p></article>`) : '<p>Íris escreve uma página a cada temporada que termina. Ela deixou o caderno na gaveta e a gaveta aberta.</p>'; },
    dias: () => { const h = diaNum(); return `<p>Os últimos trinta dias. Perdeu algum? Ele espera.</p><div class="diasP">${seq(30).map((q) => { const n = h - q, e = car.dias[`d${n}`]; return `<button data-g="diaDe" data-x="${diaDe(n)}" data-k="di${n}" class="${e ? 'feito' : ''}"><b>${q ? dataBr(n).slice(0, 5) : 'Hoje'}</b><small>${e ? '★'.repeat(e) : 'jogar'}</small></button>`; }).join('')}</div>`; },
  }[k]();
  return `${nav}<section class="papel salaT"><h3>${ESTANTE.find(([id]) => id === k)[1]}</h3>${corpo}</section>`;
}
const RIVAL_IDS = Object.keys(RIVAIS);
// ---------- prender agora ou seguir até quem manda ----------
function paginaChefe(v, joga) {
  const s = GANGUE[v.mandado], sobra = v.prazo - v.t;
  return `<div class="desafioF chefeF" data-novo="chefe"><header>${retrato(s)}<p><b>${s.nome} está sob custódia</b>No bolso, uma passagem com o nome da cidade borrado. Quem encomendou o roubo está lá.</p></header><ul class="dicasD">${v.chefe.dicas.map((d) => `<li>Quem mandou ${d}.</li>`).join('')}</ul><div class="opD op3">${v.chefe.op.map((x, i) => `<button data-k="ch${i}" ${joga ? `data-m="${jm({ chefe: i })}"` : 'disabled'}>${LUGAR[x].nome}<small>${v.semPrazo ? 'seguir' : `${v.chefe.h[i]} h de viagem`}</small></button>`).join('')}</div><p class="saiD"><small>Acertou e chegou a tempo: uma estrela a mais. Errou ou atrasou: uma a menos.${v.semPrazo ? '' : ` Faltam ${sobra} horas para o prazo.`}</small></p>${joga ? `<button class="bt" data-k="chnao" data-m="${jm({ chefe: 'nao' })}">Encerrar o caso agora</button>` : ''}</div>`;
}
// ---------- quadrinhos que abrem temporadas e encontros importantes ----------
function quadrinhos(C) {
  const l = HQ[C.id];
  return `<div class="rastro"><article class="hq hq${l.length}"><h2>${C.amigo ? C.t : `${TEMPORADAS[C.temp].nome}: ${C.t}`}</h2><div class="tirasQ">${l.map((x, i) => `<figure class="quadrinho" style="--i:${i}"><div class="quadroC">${cenaCidade(LUGAR[x.c], x.h, { tempo: x.t, tag: `h${i}`, parada: true })}</div>${x.gente.map((g, k) => `<span class="bustoQ ${g[0] === '<' ? 'esqQ' : 'dirQ'}" style="--k:${k}">${retrato(alguem(g.slice(1)), 'busto')}</span>`).join('')}${x.f ? `<p class="balaoQ ${x.gente[0]?.[0] === '<' ? 'deE' : 'deD'}">${x.f}</p>` : ''}${x.n ? `<figcaption>${x.n}</figcaption>` : ''}</figure>`).join('')}</div><button class="bt grande" data-a="hq" data-k="hq">Continuar</button></article></div>`;
}
// ---------- chamar alguém da equipe ----------
function paginaEquipe(v, joga) {
  return `<p class="vazioR">${v.chamadas > 1 ? `Dá para chamar ${v.chamadas} pessoas neste caso.` : 'Dá para chamar uma pessoa neste caso. Escolha bem.'}</p><div class="chamarE">${v.equipe.map((id) => { const M = membro(id), ja = v.ajudas.includes(id), da = M.serve(v); return `<button data-k="aj${id}" ${joga && !ja && da && v.chamadas ? `data-m="${jm({ ajuda: id })}"` : 'aria-disabled="true"'} class="${ja || !da ? 'ja' : ''}">${retrato(ELENCO[id])}<span><b>${ELENCO[id].nome}</b><small>${ja ? 'Já ajudou neste caso.' : da ? M.faz : `${M.faz} Agora não há nada para isso.`}</small></span></button>`; }).join('')}</div><p class="linha"><button class="discreto" data-a="aba" data-x="cidade">Voltar para a cidade</button></p>`;
}
// o recado de quem criou o caso
const autor = (v, t) => (t ? `<div class="balao"><span class="retrato autorC">${v.cria.av}</span><p><b>${v.cria.de}</b>“${t}”</p></div>` : '');
// a mesa aposta; o jornal conta quem viu antes
function apostasJ(v, ctx) { const l = Object.entries(v.apostas || {}); return l.length ? `<p><b>Apostas da mesa:</b> ${l.map(([k, a]) => `${esc(v.roda ? k : ctx.nome(k, true))} apostou em ${(v.obj === 'prender' ? GANGUE : AGENCIA)[a.i].nome} na ${a.em}ª cidade${a.i === v.culpado ? ' e <b>acertou</b>' : ''}`).join('; ')}.</p>` : ''; }
// passa e joga: a cada cidade, os papéis andam
const PAPEL = { cidade: ['conversar', 0], mapa: ['escolher o voo', 1], suspeitos: ['decidir o mandado', 2], caderno: ['ler as pistas em voz alta', 1], almanaque: ['consultar o Almanaque', 0] };
const daVezR = (v, aba) => v.roda?.[(v.idas.length - 1 + PAPEL[aba || 'cidade'][1]) % v.roda.length];
const gente = (v, cid, k) => { const fam = v.cria?.nomes?.length ? v.cria.nomes : ajustes.familia(), s = sal(cid, k, 'nome'); return fam.length && (v.cria?.nomes?.length || s % 3 === 0) ? `${fam[(s >>> 4) % fam.length]}, ${LUGARES[k][2]}` : morador(LUGAR[cid], k) ? `${morador(LUGAR[cid], k)}, ${LUGARES[k][2]}` : maiu(LUGARES[k][2]); };
// quem volta a um caso pela metade lembra em três linhas
function ondeParamos(v) {
  const n = v.notas.findLast((x) => x.dest || x.vai || x.cif), tr = [...new Set(v.notas.filter((x) => x.a && x.selo !== false).map((x) => ACHADO(v, x)))], m = v.mandado != null && v.obj !== 'autenticar' ? (v.obj === 'prender' ? GANGUE : AGENCIA)[v.mandado].nome : null;
  return `<div class="paramos"><b>Onde paramos?</b><ul><li>Você está ${noLugar.em(LUGAR[v.cid], 'b')}, ${quando(v.t)}.</li>${v.obj === 'reunir' ? `<li>Tem ${v.itens.length} de ${v.meta} peças.</li>` : n ? `<li>Última pista: ${n.vai ? `a próxima cidade é ${LUGAR[n.vai].nome}` : n.cif ? 'um bilhete em código' : `a pessoa ${n.dest}`}.</li>` : ''}${tr.length ? `<li>O que já se sabe: ${tr.join(', ')}.</li>` : ''}${m ? `<li>${v.obj === 'prender' ? 'O mandado é contra' : 'Você acusa'} <b>${m}</b>.</li>` : ''}</ul></div>`;
}
function briefing(v, ctx) {
  if (v.aula != null) return aula(v, ctx);
  const c = LUGAR[v.inicio], C = capDe(v), ined = ineditas(v, arruma(ctx.guarda.ler('miragem-carreira'))), regs = [...ined, ...v.reg, ...(v.tribunal ? ['juiz'] : [])], novos = new Set([...ined, ...(C?.novo || [])]), dito = (x) => (typeof x === 'function' ? x(v) : x), nada = v.idas.length === 1 && v.t < INICIO + 4, car = arruma(ctx.guarda.ler('miragem-carreira')), sabidas = regs.filter((r) => !novos.has(r) && (car.regs[r] || 0) >= 2), daVez = regs.filter((r) => !sabidas.includes(r)), jogos = v.hugo && ['v', 'p'].map((k) => car.placar[v.rival + k] || 0), ajusta = (t) => (ajustes.liga('glossario') ? explica(t) : t);
  if (C && nada && !ctx.local.leuB && ajustes.liga('voz')) { ctx.local.leuB = true; leia(`${C.t}. ${C.abre}`); }
  const o = { prender: `Roubaram ${v.tesouro}!`, autenticar: `Em jogo: ${v.tesouro}`, reunir: `Para reunir: ${v.tesouro}`, traidor: 'Alguém nos traiu' }[v.obj];
  return `<div class="rastro"><article class="briefing"><div class="quadroC">${cenaCidade(c, 21, { tempo: 'limpo' })}</div><div class="textoB"><h2>${v.cria ? v.cria.t : C?.amigo ? `Pedido de ${ELENCO[C.quem].nome}: ${C.t}` : C ? `${TEMPORADAS[C.temp].nome}: ${C.t}` : v.tipo === 'dia' ? `${v.nomeDia || 'Caso do dia'}, ${v.dia.split('-').reverse().join('/')}` : `Caso ${v.n}`}</h2><p class="chamada">${o}</p>${v.cria ? autor(v, v.cria.abre) : C && nada ? fala(C.quem || 'iris', `“${ajusta(C.abre)}”`) : ''}${nada ? '' : ondeParamos(v)}${C && HQ[C.id] && car.est[C.id] ? '<button class="discreto" data-a="rehq" data-k="rehq">Rever os quadrinhos</button>' : ''}
    <p><b>${OBJ[v.obj][0]}.</b> ${OBJ[v.obj][1]} ${novos.has(v.obj) ? '<mark>Novo</mark>' : ''}</p><p>Você começa ${noLugar.em(c, 'b')} ${v.semPrazo ? 'e não tem pressa nenhuma' : `e tem até <b>${quando(v.prazo)}</b>`}.${v.mandado !== null && nada ? ` O mandado que está valendo é contra <b>${GANGUE[v.mandado].nome}</b>. Troque antes da última porta.` : ''}</p>${v.forma && nada ? `<p class="miudo">${v.forma < 0 ? `Os últimos casos foram duros. A chefia deu mais prazo${v.reg.includes('mentira') ? ', e há menos gente mentindo' : ''}.` : 'Você anda resolvendo tudo com folga. Desta vez, o prazo veio mais curto.'} Muda em Ajustes, Ritmo.</p>` : ''}
    ${temRecruta(v, ctx) ? fala('cacau', v.reg.includes('comando') ? 'Hoje a estrada é minha! E ainda separo os suspeitos no caminho.' : 'Eu separo os suspeitos e aviso quando sobrar um só. Você cuida da trilha.') : ''}${jogos && jogos[0] + jogos[1] ? `<p class="miudo">Placar até aqui: você ${jogos[0]}, ${RIVAIS[v.rival].curto} ${jogos[1]}.</p>` : ''}${sabidas.length ? `<div class="sabidasB">${sabidas.map((r) => `<details><summary>${REGRAS[r][0]} ${dito(REGRAS[r][1])}</summary><p>${dito(REGRAS[r][2])}</p></details>`).join('')}</div>` : ''}${daVez.length ? `<ul class="regrasB">${daVez.sort((a, b) => novos.has(b) - novos.has(a)).map((r) => `<li class="${novos.has(r) ? 'nova' : ''}"><i>${REGRAS[r][0]}</i><p><b>${dito(REGRAS[r][1])}</b>${novos.has(r) ? ' <mark>Novo</mark>' : ''}<br>${ajusta(dito(REGRAS[r][2]))}</p></li>`).join('')}</ul>` : ''}
    ${v.trunfo ? ((g) => `<p class="guardadoB"><i>${g.sinal}</i><span>${g.txt}${v.semPrazo ? '' : ' <b>Mais 5 horas.</b>'}</span></p>`)(GUARDADOS.find((x) => x.de === v.trunfo)) : ''}${v.recado ? `<div class="balao">${retrato(GANGUE[v.recado.de])}<p><b>${GANGUE[v.recado.de].nome}</b>“Você pediu pena leve para mim. Fico devendo. <b>${GANGUE[v.recado.nao].nome}</b> não foi: estava comigo no dominó.”</p></div>` : ''}${v.tirou ? `<p class="miudo">Do seu jeito, sem: ${v.tirou.filter((r) => REGRAS[r]).map((r) => dito(REGRAS[r][1]).toLowerCase()).join(', ')}.</p>` : ''}${v.contadas != null ? `<p class="miudo">Conversas contadas: ${v.contadas} neste caso. Cada uma a mais leva 3 horas extras.</p>` : ''}
    <button class="bt grande" data-a="comeca" data-k="comeca">${nada ? (C?.amigo ? 'Ajudar' : 'Aceitar o caso') : 'Continuar o caso'}</button></div></article></div>`;
}
const turmaEscola = (car, joga) => { const prox = proximaAula(car); return `<section class="papel capitulos" style="--cor:var(--sol)"><h3>Missões curtas para aprender o jogo. Cada uma acrescenta uma coisa.</h3><p class="paisesE"><span>Onde treinar</span>${PAISES.map(([iso, n, ok]) => `<span class="${ok ? 'sim' : ''}"><img src="img/bandeiras/${iso}.svg" alt="">${n}${ok ? '' : '<small>em breve</small>'}</span>`).join('')}</p><ol>${ESCOLA.map((x, i) => `<li class="${i === prox ? 'agora' : ''}">${joga ? `<button data-k="aula${i}" data-m="${jm({ aula: i })}">` : '<div>'}<i>${x.sinal}</i><span><b>${x.t}</b><small>${x.curso}: ${x.aprende.toLowerCase()}</small></span>${estrelas(car.escola[i] || 0)}${joga ? '</button>' : '</div>'}</li>`).join('')}</ol></section>`; };
function aula(v, ctx) {
  const E = ESCOLA[v.aula], s = v.alvo != null ? GANGUE[v.alvo] : null, anda = v.notas.length || v.idas.length > 1;
  return `<div class="rastro"><article class="briefing"><div class="quadroC">${cenaCidade(LUGAR[v.inicio], 7, { tempo: 'sol' })}</div><div class="textoB"><h2>${E.sinal} Escola de agentes: ${E.curso}</h2><p class="chamada">${E.t}</p><p class="passosE" aria-label="Missão ${v.aula + 1} de ${ESCOLA.length}">${ESCOLA.map((_, i) => `<i class="${i < v.aula ? 'foi' : i === v.aula ? 'e' : ''}"></i>`).join('')}</p>${fala('iris', E.abre)}
    <p><mark>Novo</mark> <b>${E.aprende}</b></p>${s ? `<div class="procura">${retrato(s)}<p>Quem procurar: um colega disfarçado de <b>${s.nome}</b>. O mandado já está assinado.</p></div>` : ''}<p>Você começa ${noLugar.em(LUGAR[v.inicio], 'b')}${v.semPrazo ? ', sem pressa.' : ` e tem até <b>${quando(v.prazo)}</b>.`}</p>
    <button class="bt grande" data-a="comeca" data-k="comeca">${anda ? 'Continuar a missão' : 'Começar a missão'}</button></div></article></div>`;
}
// ---------- pistas ----------
function caixaCifra(cif, id, ctx, claro) {
  if (!claro && ctx.local.pronta?.(cif)) return `<div class="cifra"><code>${cif.txt}</code><p>Você já conhece este código. Amara mandou pronto: <b>${ctx.local.pronta(cif)}</b>.</p></div>`;
  if (claro) return `<div class="cifra"><code>${cif.txt}</code><p>Amara decifrou: <b>${claro}</b>.</p></div>`;
  const k = ctx.local.roda?.[id] || 0;
  const como = { cesar: `Cada letra andou para a frente no alfabeto. Quantas casas? <b>${cif.conta}</b>.`, espelho: 'Este bilhete só faz sentido diante de um espelho.', vogais: 'Alguém comeu as vogais.', telefone: 'Teclado de telefone: 2 é A, 22 é B, 222 é C.', luz: 'Código de luz: ponto é piscada curta, traço é comprida.', numeros: 'Cada número é o lugar da letra no alfabeto: 1 é A, 2 é B.' }[cif.t], tabela = cif.t === 'telefone' ? TECLAS.map((l, i) => l && `<span><b>${i}</b>${l}</span>`).join('') : cif.t === 'luz' ? Object.entries(MORSE).map(([l, m]) => `<span><b>${l}</b>${[...m].map((y) => (y === '.' ? '•' : '–')).join('')}</span>`).join('') : cif.t === 'numeros' ? [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((l, i) => `<span><b>${i + 1}</b>${l}</span>`).join('') : '';
  return `<div class="cifra"><code>${cif.txt}</code><p>${como}</p>${cif.t === 'cesar' ? `<div class="rodaC"><button data-k="r-${id}" data-a="roda" data-x="${id}:-1" aria-label="Voltar uma casa">−</button><b>${k}</b><button class="${brilha(ctx, 'r+')}" data-k="r+${id}" data-a="roda" data-x="${id}:1" aria-label="Avançar uma casa">+</button><output>${gira(cif.txt, -k)}</output></div>` : ''}${tabela ? `<div class="tabC tab${cif.t}">${tabela}</div>` : ''}</div>`;
}
// o que cada nota diz, em partes. `ao vivo` traz também o jeito de falar da testemunha
function partesNota(n, v, aoVivo) {
  const F = FICHAS[v.obj], s = sal(v.n, n.cid, n.k), z = n.z ?? s >>> 4, alvo = v.obj === 'reunir', viu = n.dest || n.cif, so = !viu && !n.dois, solta = aoVivo && (viu || n.a) && !n.sosia && s % 3;
  const corpo = [n.peca && jeito('peca', z), n.levou && `Tarde demais: ${RIVAIS[v.rival].nome} já levou.`, n.em !== undefined && `Não está comigo, mas vi esconderem: ${LUGARES[n.em][1]}.`, n.nada && jeito(alvo ? 'nadaBusca' : 'nada', z), n.perto && jeito('perto', z), n.achou && jeito('leilao', z), n.cala && jeito('cala', z), n.sosia && `Vi alguém de capa, mas era um sósia! Ele riu e contou que o outro ${n.dest}.`, n.dois && jeito('dois', z), n.cif && jeito('bilhete', z), n.dest && !n.sosia && `${solta ? '' : `${VI[z % (VI.length - (horaDe(n.t ?? 12) < 19 ? 1 : 0))]} `}${maiu(n.dest)}.`].filter(Boolean).join(' ');
  const traco = !n.a ? '' : n.sumiu ? '<em>(Aqui dizia como a pessoa é. A tinta sumiu.)</em>' : v.obj === 'prender' ? so ? `${maiu(dizTraco(n.a, n.v, n.sobre ? sal(v.n, n.cid, n.k, n.a) : s >>> 5))}.` : `${jeito('ah', z)} ${dizTraco(n.a, n.v, s >>> 5)}.` : v.obj === 'autenticar' ? `Sei como é: ${F[n.a].f(n.v)}.` : `Quem vazou ${F[n.a].f(n.v, n.nega)}.`;
  return { abre: solta && !n.sobre ? (aoVivo.velho && z % 3 ? revi(z >> 1) : z % 2 ? oficio(n.k, z >> 1) || abre(n.cid, n.k, z >> 1) : abre(n.cid, n.k, z >> 1)) : '', fato: n.fato ? `${n.fato}.` : '', corpo, traco: [n.sumiu && !n.a ? '<em>(Aqui dizia como a pessoa é. A tinta sumiu.)</em>' : traco, n.peruca && `E veja o que achei no lixo: uma peruca. Cabelo ${n.peruca}!`].filter(Boolean).join(' ') };
}
const recadoTeo = (n, v) => (n.peca ? 'Achei! A peça está comigo.' : n.rastro ? `É por aqui! ${n.perto ? 'A pessoa está nesta cidade.' : `Já vai sair: ${n.dest}.`} Venha: já reservei tudo, e a viagem sai pela metade do tempo.` : n.sosia ? 'Era só um sósia! O caminho certo é o outro.' : v.obj === 'reunir' ? 'Revirei tudo. Não há nada aqui.' : 'Ninguém viu nada por aqui.');
const achadoOlho = (n, v) => { const p = partesNota({ ...n, peruca: null }, v); return `${maiu(OBJETOS[n.olho][0])}! Alguém deixou cair uma pista ali. ${n.sumiu ? '<em>A tinta sumiu.</em>' : p.traco}${n.peruca ? ` E, embaixo, uma peruca. Cabelo ${n.peruca}!` : ''}`; };
// o que uma cena rende: um destino e um jeito da pessoa
const partesCena = (n, v) => ({ corpo: n.vai ? `O destino era <b>${LUGAR[n.vai].nome}</b>.` : `A pessoa ${n.dest}.`, traco: n.sumiu ? '<em>(Aqui dizia como a pessoa é. A tinta sumiu.)</em>' : !n.a ? '' : v.obj === 'prender' ? `Quem viu contou: ${dizTraco(n.a, n.v, n.i)}.` : v.obj === 'autenticar' ? `E uma anotação: ${FICHAS[v.obj][n.a].f(n.v)}.` : `E uma anotação: quem vazou ${FICHAS[v.obj][n.a].f(n.v, n.nega)}.` });
const seloDe = (n) => (n.selo === undefined ? '' : `<span class="seloB ${n.selo ? '' : 'mentiu'}">${n.por === 'frente' ? 'Frente a frente' : 'Bento'}: ${n.selo ? 'falou a verdade' : 'mentiu'}</span>`);
// o que a pessoa já provou que sabe o jogo traduz sozinho
const ajudaD = (v, ctx) => v.aula == null && !v.aj?.raiz, traduz = (n, v, ctx) => { if (!ajudaD(v, ctx) || !n.d || !n.dest || n.cid !== v.cid || (!daVezR(v, 'cidade')?.k && !ajustes.liga('dominio')) || !(daVezR(v, 'cidade')?.k || domina(arruma(ctx.guarda.ler('miragem-carreira')), n.d))) return ''; const x = aponta(n, v.voos.map(([y]) => y)); return x ? `<span class="seloB sabeB">Esta você já sabe: ${LUGAR[x].nome}</span>` : ''; };
const fotoDe = (v, i) => (v.obj === 'prender' ? GANGUE : AGENCIA)[i];
const dizFrente = (n, v) => (n.sumiu ? '<em>A tinta sumiu.</em>' : n.a ? `A verdade: ${v.obj === 'prender' ? dizTraco(n.a, n.v, sal(v.n, n.cid)) : v.obj === 'autenticar' ? PECA[n.a].f(n.v) : `quem vazou ${ESCALA[n.a].f(n.v)}`}.` : n.dest ? `A verdade: a pessoa ${n.dest}.` : '');
const dizDesa = (n) => (n.ok ? (n.vai ? `Acertou! A próxima cidade é <b>${LUGAR[n.vai].nome}</b>.` : `Acertou! A chefia deu mais ${HORAS} horas.`) : 'Não era isso. Lá se foi 1 hora.');
function textoNota(n, i, v, ctx) { // no caderno e nas mensagens da recruta
  if (n.plan) return `${P.sinal[n.plan]} <b>${P.quemFala(n)}:</b> ${P.historia(n)} ${P.apurado(n, v.obj).join(' ')}`;
  if (n.cena) return `${Q.sinalC(n.cena)} <b>${Q.nomeC(n.cena)}:</b> ${partesCena(n, v).corpo} ${partesCena(n, v).traco}`;
  if (n.vest) return `🔍 <b>${P.nomeV(n, v.obj)}:</b> ${P.dizV(n, v.obj)}`;
  if (n.desa) return `${TIPOS[n.desa].sinal} <b>${TIPOS[n.desa].nome}:</b> ${dizDesa(n)}`;
  if (n.lei) return `⚖️ <b>${LUGAR[n.lei].nome}:</b> ${LUGAR[n.lei].lei}`;
  if (n.par) return `🧭 <b>Téo, ${noLugar.de(LUGAR[n.cid])}:</b> “${recadoTeo(n, v)}”`;
  if (n.olho) return `👀 <b>Fora do lugar:</b> ${achadoOlho(n, v)}`;
  if (n.frente) return `🎭 <b>Frente a frente:</b> ${n.frente.map((k) => LUGARES[k][2]).join(' e ')}. ${n.cala.length ? `${maiu(n.cala.map((k) => LUGARES[k][2]).join(' e '))} ${n.cala.length > 1 ? 'mentiram' : 'mentiu'}. ${dizFrente(n, v)}` : 'Ninguém mentiu.'}`;
  const p = partesNota(n, v); return `<b>${gente(v, n.cid, n.k)}:</b> “${[p.fato, p.corpo, p.traco].filter(Boolean).join(' ')}”${n.foto ? ` Foto de <b>${fotoDe(v, n.foto[0]).nome}</b>: ${n.foto[1] ? 'parecido' : 'nada a ver'}.` : ''}${seloDe(n)}${n.cif ? caixaCifra(n.cif, `n${i}`, ctx, n.claro) : ''}`;
}
const leP = (n, v) => (n.cena ? `${Q.desfecho(n)} ${partesCena(n, v).corpo} ${partesCena(n, v).traco}` : n.plan ? `${P.quemFala(n)}. ${P.historia(n)} ${P.apurado(n, v.obj).join(' ')}` : `${P.nomeV(n, v.obj)}. ${P.dizV(n, v.obj)}`); // recado ou prova, para ler em voz alta
// a conversa aberta, no formato que combina com o lugar. Logo depois de perguntar, só a resposta nova;
// ao reler, tudo o que a pessoa já disse
function conversaAberta(n, i, v, ctx) {
  if ((n.plan || n.vest || n.cena) && ctx.local.leia === i) { ctx.local.leia = null; if (ajustes.liga('voz')) leia(leP(n, v)); }
  if (n.plan) return P.cartaP(n, { obj: v.obj, joga: n.cid === v.cid && !v.meu, aberta: true, bt: jm({ flagra: 1 }), hora: quando(n.t) });
  if (n.cena) return `<div class="palco fimC" data-novo="fc${n.cid}"><header>${n.rosto ? retrato(n.rosto) : `<i>${Q.sinalC(n.cena)}</i>`}<p><b>${n.socorro ? 'Alguém da equipe ajudou' : Q.nomeC(n.cena)}</b>${Q.desfecho(n)}</p></header><p class="achadoC">${partesCena(n, v).corpo}${n.dest ? ` <span class="selosF">${traduz(n, v, ctx)}</span>` : ''}</p>${partesCena(n, v).traco ? `<p class="achadoC">${partesCena(n, v).traco}</p>` : ''}</div>`;
  if (n.vest) return `<div class="palco vestP" data-novo="ve${n.cid}"><div class="cenaVP">${P.desenhoV(n, v.obj)}</div><div class="ditoV"><b>${P.nomeV(n, v.obj)}</b><small>${P.ondeV(n, v.obj)}.</small><p>${P.dizV(n, v.obj)}</p></div></div>`;
  if (n.desa) return `<div class="desafioF feitoD ${n.ok ? '' : 'errouD'}"><header><i>${TIPOS[n.desa].sinal}</i><p><b>${TIPOS[n.desa].nome}</b>${dizDesa(n)}</p></header></div>`;
  const t = n.t ?? v.t, cid = LUGAR[n.cid || n.lei || v.cid], eu = n.par ? ELENCO.teo : n.lei || n.olho || n.frente ? null : testemunha(n.cid, n.k), hora = horaDe(t);
  if (n.frente) return frenteAFrente({ n, i, v, cid, hora, nomes: n.frente.map((k) => gente(v, n.cid, k)), rostos: n.frente.map((k) => retrato(testemunha(n.cid, k), 'busto')), traco: dizFrente(n, v) });
  const so = v.perg && n.ult && n.ult !== 'tudo' && !ctx.local.tudo ? n.ult : null, vista = !so ? n : so === 'onde' ? { ...n, a: undefined, sumiu: false, peruca: v.perg === 2 ? n.peruca : null, ...(v.perg === 2 || n.q ? {} : { fato: '' }) } : { ...n, dest: undefined, cif: undefined, dois: undefined, ...(n.q ? {} : { fato: '' }) }, rosto = (tam, outro) => (eu ? retrato(outro ? testemunha(`${n.cid}${outro}`, n.k + outro * 3) : eu, tam) : ''), quem = n.lei ? `⚖️ Lei ${noLugar.de(cid)}` : n.par ? 'Téo' : n.olho ? 'Fora do lugar' : gente(v, n.cid, n.k);
  if (so === 'foto') { const f = fotoDe(v, n.foto[0]); return palco('foto', { n, i, v, p: { corpo: jeito(n.foto[1] ? 'parecido' : 'nadaver', sal(v.n, n.k, n.foto[0])), fim: '' }, quem, cid, hora, quando: quando(t), rosto, marca: 'foto', foto: { retrato: retrato(f), nome: f.nome, sim: n.foto[1] } }); }
  const parte = n.lei ? { corpo: LUGAR[n.lei].lei } : n.par ? { corpo: recadoTeo(n, v) } : n.olho ? { corpo: achadoOlho(n, v) } : partesNota(vista, v, { velho: v.aula == null && !!arruma(ctx.guarda.ler('miragem-carreira')).rec.gente[`${n.cid}.${n.k}`] }); if (!so && n.foto) parte.traco = `${parte.traco || ''} Foto de <b>${fotoDe(v, n.foto[0]).nome}</b>: ${n.foto[1] ? 'parecido' : 'nada a ver'}.`;
  if (ctx.local.leia === i) { ctx.local.leia = null; const tom = 0.8 + (sal(n.cid, n.k ?? 'x') % 7) / 10; if (ajustes.liga('voz')) leia([parte.abre, parte.fato, parte.corpo, parte.traco].filter(Boolean).join(' '), tom); else if (ajustes.liga('resmungo')) resmunga(tom, [parte.fato, parte.corpo, parte.traco].join(' ').length); }
  return palco(!so && v.perg === true && n.ult ? 'cara' : formatoDe(v, n.sobre ? v.notas.indexOf(primeira(v, n)) : i), { feita: n.sobre ? FICHAS[v.obj][n.sobre].p : '', n, i, v, p: { ...parte, fim: `${((x) => (x ? `<div class="selosF">${x}</div>` : ''))(`${seloDe(n)}${vista.dest ? traduz(n, v, ctx) : ''}`)}${vista.cif ? caixaCifra(n.cif, `n${i}`, ctx, n.claro) : ''}` }, quem, cid, hora, quando: quando(t), rosto, marca: n.sobre || so || '', objeto: n.olho ? `<svg class="objR" viewBox="-46 -72 92 84" aria-hidden="true"><g transform="${n.olho === 'ovni' ? 'translate(0 118)' : ''}">${OBJETOS[n.olho][1]}</g></svg>` : '' });
}
// ---------- perguntas, foto e frente a frente ----------
const custa = (v, h) => (v.semPrazo ? '' : `<small>${h} hora${h > 1 ? 's' : ''}</small>`), primeira = (v, n) => daPessoa(v.notas, n)[0] || n;
const preco = (v) => custo({ reg: { persegue: v.reg.includes('persegue') }, plan: { [v.cid]: { curta: v.curta } } }, v.cid) + (v.contadas != null && v.contadas <= 0 ? 3 : 0);
// casos guardados antes de dez/2026 tinham só duas perguntas
const PERG = { onde: () => 'Para onde foi?', como: (v) => ({ prender: 'Como era a pessoa?', autenticar: 'Como é a verdadeira?', traidor: 'Quem anda vazando?' })[v.obj] };
const botaoP = (v, ctx, j, q, insiste) => `<button class="perg pComo ${brilha(ctx, `q${q}`)}" data-k="q${q}" data-m="${jm({ inv: j, q })}"><b>${insiste ? 'Insistir' : PERG[q](v)}</b>${custa(v, MAIS)}</button>`;
// cada pessoa repara em três coisas: um toque no assunto e ela conta. O que já foi dito fica escrito no botão
function assuntosDe(v, ctx, n, j) {
  const ja = daPessoa(v.notas, n), diz = (x) => (x.sumiu ? 'a tinta sumiu' : `${x.nega ? 'não: ' : ''}${x.v}`), aberta = v.notas[ctx.local.fala];
  return `<div class="indaga assuntosP" role="group" aria-label="Perguntar mais">${v.rep[j].map((a) => { const F = FICHAS[v.obj][a], x = ja.find((y) => y.sobre === a), antes = x ? null : v.notas.findLast((y, i) => y.a === a && !y.sumiu && y.selo !== false && !riscada(v, ctx.local, i));
    return x ? `<button class="perg ditoA" data-k="q${a}" data-a="reve" data-x="${v.notas.indexOf(x)}" ${aberta === x ? 'aria-current="true"' : ''}><b>${diz(x)}</b><small><i>${F.sinal}</i> ${F.nome}</small></button>` : `<button class="perg ${brilha(ctx, `q${a}`)} ${brilha(ctx, 'q')}" data-k="q${a}" data-m="${jm({ inv: j, q: a })}"><b>${F.p}</b><small><i>${F.sinal}</i> ${antes ? `ouviu: ${diz(antes)}` : v.semPrazo ? F.nome : `${MAIS} hora`}</small></button>`; }).join('')}</div>`;
}
const comFatos = (v) => v.notas.filter((n) => n.cid === v.cid && n.k !== undefined && n.fato);
const nadaViu = (n) => !(n.dest || n.cif || n.dois || n.a || n.sumiu || n.cala) || n.sosia || n.nada || n.perto || n.achou;
// depois da resposta: o que mais dá para fazer com a mesma pessoa
function maisPerguntas(v, ctx, n) {
  if (n.sobre) n = primeira(v, n); if (n.cid !== v.cid || n.lei || n.par || n.olho || n.desa || n.plan || v.leilao || (n.k !== undefined && nadaViu(n))) return '';
  const j = v.lug.indexOf(n.k), sobram = (j >= 0 || n.vest || n.cena) && !n.cala ? restam(v, ctx) : null, b = [j >= 0 && n.q && botaoP(v, ctx, j, n.q, n.cala), j >= 0 && v.foto && !n.foto && !n.cala && `<button class="perg pMais" data-k="album" data-a="album" data-x="${j}"><b>Foto</b>${custa(v, MAIS)}</button>`, v.frente && comFatos(v).length > 1 && '<button class="perg pMais" data-k="dupla" data-a="dupla"><b>Frente a frente</b><small>uma só vez</small></button>', v.duplas > 0 && !n.cacau && !n.cena && v.visto.length < v.lug.length && (() => { const q = seq(v.lug.length).find((x) => !v.visto.includes(x) && !v.fechado.includes(x)); return q === undefined ? '' : `<button class="perg pMais" data-k="junto" data-m="${jm({ inv: q, junto: 1 })}"><b>Cacau ouve</b><small>${LUGARES[v.lug[q]][2]}</small></button>`; })()].filter(Boolean);
  const fala1 = sobram && recruta(v, ctx); if (fala1?.[1] !== undefined) b.unshift(`<button class="perg pedeP" data-k="pede" data-m="${jm({ mand: fala1[1] })}"><b>${v.obj === 'prender' ? 'Pedir mandado' : 'Acusar'}</b><small>só sobra ${(v.obj === 'prender' ? GANGUE : AGENCIA)[fala1[1]].nome.split(' ')[0]}</small></button>`);
  else if (sobram) b.unshift(`<button class="perg sobraP" data-k="sobram" data-a="aba" data-x="suspeitos"><b>${sobram[0] === 1 ? 'Sobra 1' : `Sobram ${sobram[0]}`}</b><small>de ${sobram[1]}</small></button>`);
  return `${v.rep && j >= 0 && !n.cala ? assuntosDe(v, ctx, n, j) : ''}${b.length ? `<div class="indaga depois ${b.length > 3 ? 'quatroP' : ''}">${b.join('')}</div>` : ''}`;
}
function albumDe(v, ctx, j) {
  const f = filtroDe(v, ctx.local), l = v.obj === 'prender' ? v.elenco : v.cat.map((_, i) => i);
  return `<div class="albumF"><p><b>A foto de quem?</b> <small>“Parecido” são pelo menos dois traços iguais.</small></p><div class="fotosF">${l.map((i) => { const s = fotoDe(v, i), fora = i === v.recado?.nao || !Object.entries(f).every(([x, q]) => combina(v, i, x, q)); return `<button data-k="fo${i}" class="${fora ? 'fora' : ''}" data-m="${jm({ inv: j, foto: i })}">${retrato(s)}<b>${s.nome}</b></button>`; }).join('')}</div><p class="linha"><button class="discreto" data-a="volta" data-k="volta">Voltar</button></p></div>`;
}
function escolheDupla(v) {
  const l = comFatos(v), pares = l.flatMap((a, x) => l.slice(x + 1).map((b) => [a, b]));
  return `<div class="albumF"><p><b>Quem vai ficar frente a frente?</b> <small>Só uma vez por caso. Se ninguém mentiu, você perde 1 hora.</small></p><div class="duplasF">${pares.map((p, i) => `<button data-k="du${i}" data-m="${jm({ frente: p.map((n) => v.lug.indexOf(n.k)) })}">${p.map((n) => `<span>${retrato(testemunha(n.cid, n.k))}<b>${LUGARES[n.k][1]}</b><small>“${n.fato}”</small></span>`).join('<i>×</i>')}</button>`).join('')}</div><p class="linha"><button class="discreto" data-a="volta" data-k="volta">Voltar</button></p></div>`;
}
// uma visita em cada três traz um fato calculado na hora: relógio, sol, lua, distância
const temAgora = (v, cid) => v.aula == null && ajustes.liga('agora') && !cid.imag, agoraMesmo = (v, ctx) => { const x = jaEsteve(v, ctx); if (x % 3 !== 1 || !temAgora(v, LUGAR[v.cid])) return null; const q = agora(LUGAR[v.cid], sal(v.cid) + Math.floor(x / 3) * 3 + v.n, v.voos.map(([y]) => y)); return q && { fig: 14, ...q }; };
const jaEsteve = (v, ctx) => { const c = arruma(ctx.guarda.ler('miragem-carreira')); return Math.max(c.visitas[v.cid] || 0, c.selos.includes(v.cid) ? 1 : 0) + v.idas.filter((x) => x === v.cid).length - 1; };
// a cena da cidade está aberta? Quem prefere conversar fecha, e pode voltar
const emCena = (v, L, joga) => !!(joga && v.cena && !v.cena.ok && L.fala == null && !L.semC?.[v.cid] && (!v.visto.length || L.voltaC === v.cid));
function paginaCidade(v, ctx, joga, cid) {
  const L = ctx.local, feita = v.cena?.ok && !v.visto.length ? v.notas.findIndex((x) => x.cena && x.cid === v.cid) : -1, i = L.fala ?? (feita >= 0 ? feita : null), n = i != null ? v.notas[i] : null, espera = v.par?.em || v.pane || v.tribunal, h = horaDe(v.t), daqui = v.notas.map((x, k) => [x, k]).filter(([x]) => x.cid === v.cid && !x.par && !x.lei && !x.frente && !x.desa && !x.plan && !x.vest && !x.cena), varias = v.reg.includes('comando') && !(n && n.par) && daqui.length;
  const pn = v.visto.length || n ? null : v.notas.findLast((x) => x.plan && x.cid === v.cid); // o recado que chegou junto com você
  const C = varias || n || (joga && v.ligou && v.desa) ? null : pn ? { recado: true } : v.olho && !v.olho.ok ? { fig: 28, titulo: 'Olhe a paisagem.', txt: 'Se houver algo que não devia estar aqui, toque.' } : festa(v, v.cid) ? { fig: 11, titulo: 'É festa!', txt: festa(v, v.cid) } : ajustes.liga('festas') && v.aula == null && jaEsteve(v, ctx) % 4 === 2 && dizEstacao(cid, v.n) ? { fig: 24, titulo: '', txt: dizEstacao(cid, v.n) } : agoraMesmo(v, ctx) || cartao(cid, jaEsteve(v, ctx) - (temAgora(v, cid) ? Math.floor((jaEsteve(v, ctx) + 1) / 3) : 0), { hora: h, tempo: tempoDe(v, v.cid), dentro: !!REGIOES[v.regiao].dentro, roubado: v.tesouro });
  if (joga && L.album != null && n && v.foto && !n.foto) return albumDe(v, ctx, L.album);
  if (joga && L.dupla && v.frente && comFatos(v).length > 1) return escolheDupla(v);
  if (emCena(v, L, joga)) return Q.pagina(v.cena, { joga, h, semPrazo: v.semPrazo, custa: conversa(v.cid) });
  if (joga && L.desa && v.desa && !v.leilao) return paginaDesafio(v.desa, L, { joga, semPrazo: v.semPrazo, quemPede: retrato(ELENCO.cacau) });
  const convite = joga && v.desa && !v.leilao ? `<button class="${C ? 'convD' : 'bt claro convM'}" data-a="desafio" data-k="desafio"><i>${TIPOS[v.desa.k].sinal}</i> ${C ? `<b>${TIPOS[v.desa.k].nome}</b><small>opcional</small>` : `Desafio: ${TIPOS[v.desa.k].nome.toLowerCase()}`}</button>` : '';
  const lugar = (k, j) => { const [, nome, quem] = LUGARES[k], ja = v.visto.includes(j), foi = v.fechado.includes(j), olhos = v.rep && !direto(v) ? v.rep[j] : null, qual = daqui.find(([x]) => x.k === k)?.[1], fia = v.notas.find((x) => x.cid === v.cid && (x.conf === k || x.pula === k)), custa = v.semPrazo ? 'conversar' : v.reg.includes('caca') && v.visto.length === 2 && !v.notas.some((x) => x.cid === v.cid && x.perto) ? `${preco(v)} horas, mais 3 com a Jane` : `${C ? '<i>investigar, </i>' : ''}${preco(v)} hora${preco(v) > 1 ? 's' : ''}`;
    return `<button data-k="l${j}" ${joga && !ja && !foi ? `data-m="${jm({ inv: j })}"` : ja && qual !== undefined && !varias ? `data-a="reve" data-x="${qual}" ${n?.k === k && n.cid === v.cid ? 'aria-current="true"' : ''}` : 'aria-disabled="true"'} class="${ja || foi ? 'ja' : brilha(ctx, 'l')} ${brilha(ctx, `l${j}`)} ${(v.vale === j || fia?.conf === k) && !ja ? 'valeZ' : fia?.pula === k ? 'pulaL' : ''}">${C ? vitrine(k, h, retrato(testemunha(v.cid, k), 'busto')) : casa(k)}<span class="txtV"><b>${nome}</b>${C ? `<em>${foi ? 'Não há mais ninguém aqui.' : `${gente(v, v.cid, k).split(',')[0]} ${ja ? 'já contou o que sabe' : faz(k, sal(v.n, v.cid, k))}.`}</em>` : ''}${olhos && !ja && !foi ? `<span class="olhosL" aria-label="Repara em ${olhos.map((a) => FICHAS[v.obj][a].nome.toLowerCase()).join(', ')}">${olhos.map((a) => `<span>${FICHAS[v.obj][a].sinal}<u>${FICHAS[v.obj][a].nome.toLowerCase()}</u></span>`).join('')}</span>` : ''}<small>${ja ? (varias ? 'já ouvida' : C ? 'ver de novo' : 'rever') : foi ? `${RIVAIS[v.rival].curto} passou antes` : custa}</small></span></button>`; };
  // um lugar sem ninguém, com uma prova: ocupa a vaga de uma testemunha
  const jaV = v.notas.findIndex((x) => x.vest && x.cid === v.cid), prova = v.vest && !varias ? `<button data-k="vest" class="vestL ${jaV >= 0 ? 'ja' : ''}" ${jaV >= 0 ? `data-a="reve" data-x="${jaV}" ${n?.vest && n.cid === v.cid ? 'aria-current="true"' : ''}` : joga ? `data-m="${jm({ vest: 1 })}"` : 'aria-disabled="true"'}>${C ? `<span class="fotoV">${P.desenhoV(v.vest, v.obj)}</span>` : P.desenhoV(v.vest, v.obj)}<span class="txtV"><b>${P.nomeV(v.vest, v.obj)}</b>${C ? `<em>${P.ondeV(v.vest, v.obj)}.</em><span class="olhosL"><span>${FICHAS[v.obj][v.vest.a].sinal}<u>${FICHAS[v.obj][v.vest.a].nome.toLowerCase()}</u></span></span>` : ''}<small>${jaV >= 0 ? (C ? 'ver de novo' : 'rever') : v.semPrazo ? 'examinar' : `${C ? '<i>examinar, </i>' : ''}${MAIS} hora`}</small></span></button>` : '', quantosL = v.lug.length + (prova ? 1 : 0);
  return `${varias ? mensagens('Cacau', retrato(ELENCO.cacau), `na rua, ${noLugar.em(cid)}`, daqui.map(([x, k]) => [x.olho ? '' : retrato(testemunha(x.cid, x.k)), textoNota(x, k, v, ctx)]), cid, h) : n ? conversaAberta(n, i, v, ctx) + (joga && v.perg ? maisPerguntas(v, ctx, n) : '') : v.ligou ? '' : pn ? P.cartaP(pn, { obj: v.obj, joga, bt: jm({ flagra: 1 }) }) : `<div class="cartaoC">${casa(C.fig)}<p>${C.titulo ? `<b>${C.titulo}</b> ` : ''}${ajustes.liga('glossario') ? explica(C.txt) : C.txt}${cid.imag && C.k === 'sabia' ? ' <small>(País imaginário.)</small>' : ''}</p></div>`}${C ? convite : ''}
    ${v.ligou && n ? `<p class="recadoL">☎️ “${LUGAR[v.ligou.para].nome}. Senha: ${v.ligou.senha}.”</p>` : v.ligou ? fala(v.voz, `<em>ao telefone</em> “O caminho é ${LUGAR[v.ligou.para].nome}. Senha: ${v.ligou.senha}.”${ajudaD(v, ctx) && ajustes.liga('senha') && arruma(ctx.guarda.ler('miragem-carreira')).senhas >= SABE.senha ? `<br><small>Cacau conferiu: ${cid.nome} tem ${letras(v.cid)} letras. ${letras(v.cid) === v.ligou.senha ? 'Bate.' : 'Não bate!'}</small>` : ''}`) : ''}
    ${v.leilao ? '<div class="linha"><button class="bt grande" data-a="aba" data-x="suspeitos">Escolher a peça verdadeira</button></div>' : `<div class="lugares l${quantosL} ${C ? 'vit' : 'mini'} ${varias && v.visto.length === v.lug.length ? 'todas' : ''}">${v.lug.map(lugar).join('')}${prova}</div>`}
    <div class="linha">${(v.visto.length || v.cena?.ok) && !v.leilao ? '<button class="bt" data-a="aba" data-x="mapa">Escolher o destino</button>' : ''}${espera && joga && !v.leilao ? `<button class="bt claro" data-k="espera" data-m="${jm({ espera: 1 })}">Esperar 3 horas</button>` : ''}${C ? '' : convite}${joga && v.cena && !v.cena.ok && !v.leilao ? `<button class="bt claro" data-a="comcena" data-k="comcena">${Q.sinalC(v.cena.k)} ${Q.nomeC(v.cena.k)}</button>` : ''}${joga && !v.leilao ? embarque(v, ctx) : ''}</div>`;
}
// Kenji já deixa o motor ligado quando as pistas daqui só apontam para um lado, e a pessoa domina todas elas
function embarque(v, ctx) {
  if (!ajudaD(v, ctx) || !ajustes.liga('kenji') || v.ate < 8 || v.obj === 'reunir') return ''; const car = arruma(ctx.guarda.ler('miragem-carreira')), ops = v.voos.map(([x]) => x), mentem = ['mentira', 'blefe', 'avesso'].some((r) => v.reg.includes(r)), l = v.notas.filter((n) => n.cid === v.cid && !n.sosia && n.selo !== false && (n.dest || n.cif || n.vai || n.dois));
  if (!l.length || l.some((n) => n.dois || !(n.vai || ((!mentem || n.selo) && (n.cif ? abreSo(car, n.cif.t) : domina(car, n.d)))))) return ''; const alvo = new Set(l.map((n) => aponta(n, ops))), x = [...alvo][0]; return alvo.size === 1 && ops.includes(x) ? `<button class="bt claro" data-k="embarca" data-m="${jm({ voa: ops.indexOf(x) })}">Embarcar ${noLugar.para(LUGAR[x])}</button>` : '';
}
// Mapa recortado em volta dos pontos que interessam
export function mapa({ de, para, voa, indo = -1, k = 0, nomes = true, fora = false, tem = [], perto = false }) {
  const A = ponto(...LUGAR[de].c), P = para.map(([x]) => ponto(...LUGAR[x].c)), xs = [A[0], ...P.map((q) => q[0])], ys = [A[1], ...P.map((q) => q[1])];
  let w = Math.max(perto ? 84 : 230, (Math.max(...xs) - Math.min(...xs)) * (perto ? 1.5 : 1) + (perto ? 44 : 130)), h = Math.max(perto ? 42 : 115, (Math.max(...ys) - Math.min(...ys)) * (perto ? 1.25 : 1) + (perto ? 22 : 90)); if (w / h < 2) w = h * 2; else h = w / 2; if (w > 1000) { w = 1000; h = 500; }
  const x0 = Math.max(0, Math.min(1000 - w, (Math.min(...xs) + Math.max(...xs)) / 2 - w / 2)), y0 = Math.max(0, Math.min(500 - h, (Math.min(...ys) + Math.max(...ys)) / 2 - h / 2)), e = w / 1000;
  const arco = (q) => { const mx = (A[0] + q[0]) / 2, my = (A[1] + q[1]) / 2 - Math.hypot(q[0] - A[0], q[1] - A[1]) * 0.22; return `M${A[0].toFixed(1)} ${A[1].toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`; };
  const postos = [A, ...P].map((q) => [q[0] - 9 * e, q[1] - 9 * e, 18 * e, 18 * e]), bate = (a) => postos.some((b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3]);
  const nome = (q, t, c) => { // procura um lado livre para o nome não cobrir outro
    const L = t.length * 12.5 * e, H = 22 * e, op = [[q[0] + 12 * e, q[1] + 6 * e, 'start'], [q[0] - 12 * e, q[1] + 6 * e, 'end'], [q[0], q[1] - 15 * e, 'middle'], [q[0], q[1] + 29 * e, 'middle']], cx = ([x, y, an]) => [an === 'start' ? x : an === 'end' ? x - L : x - L / 2, y - 17 * e, L, H];
    const bom = op.find((o) => { const b = cx(o); return b[0] > x0 && b[0] + L < x0 + w && !bate(b); }) || op[(q[0] - x0) / w > 0.7 ? 1 : 0]; postos.push(cx(bom)); return `<text class="${c}" x="${bom[0]}" y="${bom[1]}" font-size="${23 * e}" text-anchor="${bom[2]}" stroke-width="${5 * e}">${t}</text>`; };
  return `<svg class="mapaR" data-novo="${voa ? `v${k}` : `m${de}${indo >= 0 ? `i${indo}` : ''}`}" viewBox="${x0.toFixed(1)} ${y0.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" role="img" aria-label="Mapa com ${LUGAR[de].nome} e os destinos"><path class="terra" d="${TERRA}"/><path class="front" d="${FRONTEIRAS}" stroke-width="${1.1 * e}"/>${fora ? IMAGINARIAS.map((x, i) => ilha(ponto(...x.c), i)).join('') : ''}
    ${P.map((q) => `<path class="mv rotaV" d="${arco(q)}" stroke-width="${3.5 * e}" stroke-dasharray="${9 * e} ${8 * e}"/>`).join('')}${voa ? '' : `<circle class="mv onda1" cx="${A[0]}" cy="${A[1]}" r="${9 * e}" stroke-width="${3 * e}"/>`}<circle class="aquiM" cx="${A[0]}" cy="${A[1]}" r="${8 * e}" stroke-width="${3 * e}"/>${P.map((q, i) => `<circle class="destM ${tem.includes(para[i][0]) ? 'temM' : ''}" cx="${q[0]}" cy="${q[1]}" r="${8 * e}" stroke-width="${3 * e}"/>`).join('')}
    ${nomes ? nome(A, LUGAR[de].nome, 'aquiT') + para.map(([x], i) => nome(P[i], LUGAR[x].nome, '')).join('') : ''}
    ${voa ? `<path class="mv rastroV" pathLength="100" d="${arco(P[0])}" stroke-width="${5 * e}"/><circle class="mv onda1" cx="${P[0][0]}" cy="${P[0][1]}" r="${9 * e}" stroke-width="${3 * e}"/><g><path class="aviao" d="M14 0L-6 -4 -11 -13h-4l3 13-3 13h4l5-9z" transform="scale(${1.7 * e})"/><animateMotion dur="2.300s" fill="freeze" rotate="auto" calcMode="spline" keyTimes="0;1" keySplines=".4 0 .3 1" path="${arco(P[0])}"/></g>` : ''}${indo >= 0 && P[indo] ? `<path class="mv rastroV rapidoV" pathLength="100" d="${arco(P[indo])}" stroke-width="${5 * e}"/><g><path class="aviao" d="M14 0L-6 -4 -11 -13h-4l3 13-3 13h4l5-9z" transform="scale(${1.7 * e})"/><animateMotion dur="${NO_MAPA / 1000}s" fill="freeze" rotate="auto" calcMode="spline" keyTimes="0;1" keySplines=".4 0 .3 1" path="${arco(P[indo])}"/></g>` : ''}</svg>`;
}
const cartas = (v, ctx) => `<ol class="cartas">${v.cartas.map((c, i) => `<li><b>Carta ${i + 1}</b>${c.cif ? caixaCifra(c.cif, `c${i}`, ctx, c.claro) : `<p>A peça ${c.txt}.</p>`}</li>`).join('')}</ol>`;
// resumo do caso: só aparece onde sobra espaço (tablet deitado e computador)
function fichaDoCaso(v) {
  const tr = v.obj === 'reunir' ? [] : sabidos(v), quem = v.mandado != null && v.obj !== 'autenticar' ? (v.obj === 'prender' ? GANGUE : AGENCIA)[v.mandado] : null;
  return `<aside class="fichaC"><div><b>Por onde você passou</b><p class="trilhaF">${v.idas.map((x) => `<span><img src="${bandeira(LUGAR[x], v.regiao)}" alt="">${LUGAR[x].nome}</span>`).join('')}</p></div>${tr.length ? `<div><b>O que já se sabe</b><p>${tr.join(', ')}</p></div>` : ''}${quem ? `<div class="mandF">${retrato(quem)}<p><b>${v.obj === 'prender' ? 'Mandado contra' : 'Você acusa'}</b><br>${quem.nome}</p></div>` : ''}</aside>`;
}
// as pistas desta cidade continuam à vista na hora de escolher o voo ou consultar o Almanaque
function pistaNaMao(v, ctx) {
  const l = v.notas.filter((n) => n.cid === v.cid && !n.par && !n.lei && n.selo !== false && (n.dest || n.cif || n.vai || n.pd)); if (!l.length || v.obj === 'reunir') return '';
  return `<div class="pistaM"><b>${l.length > 1 ? 'Suas pistas' : 'Sua pista'}</b>${l.map((n) => `<p>${n.pd ? `${P.sinal[n.plan]} ${P.dizPd(n.pd)}` : n.cena ? Q.nomeC(n.cena) : n.vai ? TIPOS[n.desa].nome : n.frente ? 'Frente a frente' : LUGARES[n.k][1]}${n.pd ? '.' : ': '}${n.pd ? '' : n.vai ? `<b>${LUGAR[n.vai].nome}</b>` : n.cif ? `<code>${n.cif.txt}</code>` : n.dest}${n.d && ajudaD(v, ctx) && ajustes.liga('comparar') && (ctx.local.aba === 'mapa') ? ` <button class="temaP" data-k="tema${n.k ?? 'f'}" data-a="tema" data-x="${n.d}" aria-pressed="${ctx.local.tema === n.d}">comparar</button>` : ''}</p>`).join('')}</div>`;
}
function paginaMapa(v, ctx, joga) {
  const tema = ctx.local.tema ?? (daVezR(v, 'mapa')?.k ? v.notas.findLast((n) => n.cid === v.cid && n.d && n.selo !== false)?.d : null) ?? null, espera = ajustes.liga('confirma') && !v.semPrazo, vai = ctx.local.vai, noMapa = jeitoVoo(ctx) === 'mapa', indo = joga && ctx.local.indo ? parseInt(ctx.local.indo.x, 10) : -1, manda = (i, com) => (espera || noMapa ? `data-a="${espera ? 'vai' : 'voa'}" data-x="${i}${com ? `:${com}` : ''}"` : `data-m="${jm({ voa: i, ...(com && { com }) })}"`);
  return `${vai && joga ? `<p class="alerta vaiJa">Embarcando ${noLugar.para(LUGAR[v.voos[parseInt(vai.x, 10)][0]], 'b')} em 3 segundos. <button class="bt claro" data-a="fica" data-k="fica">Desistir</button></p>` : ''}${mapa({ de: v.cid, para: v.voos, indo, fora: v.reg.includes('fora'), tem: v.itens, perto: ['brasil', 'sul', 'europa', 'africa'].includes(v.regiao) })}${v.dificil ? `<p class="alerta dificil">${LUGAR[v.cid].nome} é de difícil acesso: só dá para sair por onde você entrou.</p>` : ''}${v.obj === 'reunir' ? cartas(v, ctx) : ''}<div class="voos ${indo >= 0 ? 'indoV' : ''} ${v.aula === 0 ? 'comBand' : ''} ${v.voos.some((x) => (x[3]?.length || 0) + (v.par && !v.par.em ? 1 : 0) > 1) ? 'cheios' : ''}">${v.voos.map(([x, hs, md, fr], i) => { const c = LUGAR[x], est = v.itens.includes(x) ? ', peça recolhida' : v.hugo?.levou?.includes(x) ? `, ${RIVAIS[v.rival].curto} levou` : v.riscoIris.includes(x) ? ', Íris riscou' : v.porque[x] ? `, ${v.porque[x]}` : v.riscos.includes(x) ? ', Tainá riscou' : v.idas.includes(x) ? ', já visitada' : ''; return `<div class="vooL ${v.riscos.includes(x) ? 'riscadoV' : ''} ${i === indo ? 'escolhidoV' : ''}"><button data-k="v${i}" ${joga && !v.leilao ? manda(i) : 'aria-disabled="true"'}>${v.aula === 0 ? `<img src="${bandeira(c, v.regiao)}" alt="Bandeira ${v.regiao === 'brasil' ? c.bandEst : c.bandeira}">` : ''}<b>${c.nome}</b><small>${tema ? `<strong class="temaV">${c[tema]}</strong>` : terraDe(c, v.regiao)}, ${v.semPrazo ? MODO[md][0] : `${hs} h ${MODO[md][0]}`}${est}</small></button>${v.par && !v.par.em && x !== v.par.cid && joga && !v.leilao ? `<button class="mandaT" data-k="p${i}" data-m="${jm({ manda: i })}"><span><i>Mandar </i>Téo</span><small>${v.par.horas[i]} h</small></button>` : ''}${joga && !v.leilao && fr ? fr.map(([k, q]) => `<button class="garagemV" data-k="g${k}${i}" ${manda(i, k)} aria-label="${c.nome}, ${MODO[k][0]}, ${q} horas, uma vez por caso"><i>${veiculo(k).sinal}</i><small>${v.semPrazo ? '' : `${q} h`}</small></button>`).join('') : ''}</div>`; }).join('')}</div>`;
}
// ---------- a recruta: depois de alguns casos, alguém cuida da papelada ----------
const temRecruta = (v, ctx) => v.aula == null && ajustes.liga('cacau') && !v.aj?.raiz && !v.reg.includes('apaga') && ['prender', 'traidor'].includes(v.obj) && (ctx.guarda.ler('miragem-carreira')?.casos || 0) >= RECRUTA_EM;
// um suspeito passa por um filtro: um traço, ou a foto de alguém
const fichaS = (v, i) => (v.obj === 'prender' ? GANGUE[i] : v.cat[i]), combina = (v, i, x, q) => { const [k, y] = x.split(':'), ok = k === 'foto' ? parecido(v.obj === 'prender' ? v.at : Object.keys(ESCALA), fichaS(v, i), fichaS(v, y)) : fichaS(v, i)[k] === y; return ok === (q === 's'); };
// quem perde a confiança perde em tudo o que disse
const riscada = (v, L, i) => { const n = v.notas[i], r = L.risca || {}; return !!r[i] || (!!n?.sobre && !!r[v.notas.indexOf(primeira(v, n))]); };
const restam = (v, ctx) => { if (!temRecruta(v, ctx) || !['prender', 'traidor'].includes(v.obj)) return null; const f = Object.entries(filtroDe(v, ctx.local)), l = v.obj === 'prender' ? v.elenco : v.cat.map((_, i) => i); return f.length ? [l.filter((i) => i !== v.recado?.nao && f.every(([x, q]) => combina(v, i, x, q))).length, l.length] : null; };
const filtroDe = (v, L) => { const f = {}, r = { ...L.risca }, peruca = new Set(v.notas.map((n) => n.peruca)); v.notas.forEach((n, i) => { r[i] = riscada(v, L, i); if (n.a && !r[i] && n.selo !== false && !(n.a === 'cabelo' && peruca.has(n.v))) f[`${n.a}:${n.v}`] = n.nega ? 'n' : 's'; if (n.foto && !r[i] && n.selo !== false) f[`foto:${n.foto[0]}`] = n.foto[1] ? 's' : 'n'; }); 
  // “isto ou aquilo” descarta todo o resto, e vale mais do que a palavra de quem mentiu
  v.notas.forEach((n, i) => { if (n.meio && !r[i]) for (const x of opcoesDe(v, n.meio.a)) if (!n.meio.v.includes(x)) f[`${n.meio.a}:${x}`] = 'n'; }); if (v.estilo) f[`estilo:${v.estilo}`] = 's'; return f; };
const opcoesDe = (v, a) => ((l) => (Array.isArray(l) ? l : Object.keys(l)))(FICHAS[v.obj][a].v);
function recruta(v, ctx) { // o que Cacau diz: só o que já está nas pistas, e só quando ajuda
  if (!temRecruta(v, ctx) || v.leilao) return null; const f = filtroDe(v, ctx.local), sobra = (v.obj === 'prender' ? v.elenco : v.cat.map((_, i) => i)).filter((i) => i !== v.recado?.nao && Object.entries(f).every(([x, q]) => combina(v, i, x, q))), mentem = ['mentira', 'blefe', 'avesso'].some((k) => v.reg.includes(k)), nome = (i) => (v.obj === 'prender' ? GANGUE : AGENCIA)[i].nome;
  if (!Object.keys(f).length || (sobra.length === 1 && v.mandado === sobra[0])) return null;
  if (!sobra.length) return [mentem && v.reg.includes('peruca') ? 'As pistas brigam entre si. Mentira ou peruca? Marque no caderno a que não merece confiança.' : mentem ? 'As descrições brigam entre si: alguém está inventando. Descubra quem mentiu e marque no caderno.' : 'As pistas brigam entre si. Peruca, talvez? Marque no caderno a que não merece confiança.'];
  if (sobra.length > 1) return v.mandado !== null && !sobra.includes(v.mandado) ? [v.reg.includes('sabota') ? 'Esse nome no mandado não combina com nada. Foi você que pediu? Isso tem cara de Valdo.' : 'Esse nome não combina mais com as pistas. É bom rever.'] : null;
  if (v.pane) return [`Só sobra ${nome(sobra[0])}, mas o sistema está fora do ar.`]; if (v.tribunal && !LUGAR[v.cid].imag) return [`Só sobra ${nome(sobra[0])}. Falta chegar a um país fora do mapa para pedir o mandado.`];
  return [`${v.mandado !== null && v.reg.includes('sabota') ? 'Mexeram no mandado! ' : ''}Só sobra <b>${nome(sobra[0])}</b>${mentem ? ', se ninguém mentiu' : ''}.${v.tribunal ? ' Você confia no juiz daqui?' : ''}`, sobra[0]];
}
// a conversa em poucas palavras
const telegrama = (n, v) => [n.dest && `${n.sosia ? 'Era um sósia. ' : ''}<b>${n.d ? TEMA[n.d] : 'Destino'}:</b> ${n.dest}.`, n.dois && 'Viu duas pessoas iguais, uma para cada lado.', n.a && !n.sumiu && `<b>${FICHAS[v.obj][n.a].nome}:</b> ${n.nega ? 'não é ' : ''}${n.v}.`, n.sumiu && '<em>A tinta sumiu.</em>', n.peruca && `Achou uma peruca, cabelo ${n.peruca}.`, n.nada && 'Não viu ninguém.', n.perto && 'A pessoa está nesta cidade.', n.cala && 'Viu, mas não quis falar.', n.achou && 'O leilão é aqui.', n.peca && 'Entregou a peça.', n.levou && 'A peça já foi levada.', n.em !== undefined && `Está no lugar: ${LUGARES[n.em][1]}.`, n.foto && `Foto de ${fotoDe(v, n.foto[0]).nome}: ${n.foto[1] ? 'parecido' : 'nada a ver'}.`, n.fato && `<small>Disse: “${n.fato}.”</small>`, seloDe(n)].filter(Boolean).join(' ');
// o que já se sabe, sem repetir. “Isto ou aquilo” só entra enquanto ninguém disse qual dos dois
const sabidos = (v, L = {}) => { const l = v.notas.filter((n, i) => !riscada(v, L, i)), a = l.filter((n) => n.a), certos = new Set(a.filter((n) => !n.nega).map((n) => n.a)); return [...new Set([...a.map((n) => ACHADO(v, n)), ...l.filter((n) => n.meio && !certos.has(n.meio.a)).map((n) => `${FICHAS[v.obj][n.meio.a].nome.toLowerCase()}: <b>${n.meio.v.join(' ou ')}</b>`)])]; };
const ACHADO = (v, n) => `${FICHAS[v.obj][n.a].nome.toLowerCase()}: <b>${n.nega ? 'não é ' : ''}${n.v}</b>`;
function paginaCaderno(v, ctx) {
  const r = ctx.local.risca || {}, tr = sabidos(v, ctx.local), mais = (n) => (n.k === undefined || n.frente || n.par ? [] : daPessoa(v.notas, n).filter((x) => x.sobre));
  return `${v.estilo ? `<p class="perfilR"><b>Estilo de quem foge:</b> ${MANIAS[v.estilo]}</p>` : ''}${tr.length ? `<p class="perfilR"><b>O que já se sabe:</b> ${tr.join(', ')}</p>` : ''}${v.obj === 'reunir' ? cartas(v, ctx) : ''}
    ${v.notas.length ? `<ol class="notas">${v.notas.map((n, i) => [n, i]).filter(([n]) => !n.sobre).reverse().map(([n, i]) => `<li class="${r[i] ? 'riscada' : ''}">${n.lei || n.olho || n.frente || n.desa || n.plan || n.vest || n.cena ? '' : retrato(n.par ? ELENCO.teo : testemunha(n.cid, n.k), 'mini')}<small>${n.par || n.lei ? 'Recado' : n.olho ? `${LUGAR[n.cid].nome}, na paisagem` : n.frente || n.desa || n.plan || n.vest || n.cena ? LUGAR[n.cid].nome : `${LUGAR[n.cid].nome}, ${LUGARES[n.k][1].toLowerCase()}`}</small><div>${ajustes.liga('telegrama') && n.k !== undefined && !n.frente && !n.cif && !ctx.local.inteira?.[i] ? telegrama(n, v) : textoNota(n, i, v, ctx)}${mais(n).map((x) => `<p class="disseN">${FICHAS[v.obj][x.sobre].sinal} ${ajustes.liga('telegrama') && !ctx.local.inteira?.[i] ? telegrama({ ...x, selo: undefined }, v) : `“${partesNota(x, v).traco}”`}</p>`).join('')}</div><p class="acoesN">${ajustes.liga('telegrama') && n.k !== undefined && !n.frente && !n.cif ? `<button class="discreto" data-k="in${i}" data-a="inteira" data-x="${i}">${ctx.local.inteira?.[i] ? 'Resumir' : 'Conversa inteira'}</button>` : ''}${n.lei || n.desa || (n.plan && !n.meio) ? '' : `<button class="discreto" data-k="ri${i}" data-a="risca" data-x="${i}" aria-pressed="${!!r[i]}">${r[i] ? 'Voltar a confiar' : 'Não confio nesta'}</button>`}</p></li>`).join('')}</ol>` : v.obj === 'reunir' ? '' : '<p class="vazioR">Seu caderno está em branco. Converse com as testemunhas da cidade.</p>'}
    <label class="anota"><b>Minhas anotações</b><small>Ficam guardadas neste aparelho de um caso para o outro.</small><textarea data-nota="1" data-k="anota" rows="4" maxlength="4000" placeholder="O que vale a pena lembrar?">${esc(ctx.guarda.ler('miragem-anotacoes') || '')}</textarea></label>`;
}
function paginaSuspeitos(v, ctx, joga) {
  if (v.obj === 'reunir') return `<p class="vazioR">Você tem <b>${v.itens.length} de ${v.meta}</b>${v.hugo ? `. Quem juntar ${v.meta} primeiro fica com o caso. ${RIVAIS[v.rival].curto} tem ${v.hugo.tem}.` : '.'}</p>${cartas(v, ctx)}<div class="recolhidas">${v.itens.map((x) => `<figure><div class="quadroC">${cenaCidade(LUGAR[x], 11, { tag: 'r', parada: true })}</div><figcaption>🧩 ${LUGAR[x].nome}</figcaption></figure>`).join('')}</div>`;
  if (v.obj === 'autenticar') { const tr = sabidos(v, ctx.local); return `<p class="perfilR">${tr.length ? `<b>A verdadeira:</b> ${tr.join(', ')}` : 'Junte pistas de como é a peça verdadeira. Depois, olhe com atenção.'}</p><div class="pecas">${v.cat.map((p, i) => `<div>${peca(p)}${v.leilao && joga ? `<button class="bt" data-k="s${i}" data-m="${jm({ mand: i })}">É esta</button>` : `<small>Lote ${i + 1}</small>`}${ajustes.liga('legenda') ? `<small class="legP">${p.metal}, pedra ${p.pedra}, borda ${p.borda}, ${p.desenho}</small>` : ''}</div>`).join('')}</div>`; }
  const base = v.obj === 'prender' ? Object.fromEntries(v.at.map((k) => [k, TRACOS[k]])) : FICHAS[v.obj], fotos = [...new Set(v.notas.filter((n) => n.foto).map((n) => n.foto[0]))], F = { ...base, ...(v.estilo && { estilo: { nome: 'Estilo', sinal: '🏃', v: MANIAS } }), ...(fotos.length && { foto: { nome: 'Parecido com', sinal: '📷', v: Object.fromEntries(fotos.map((i) => [i, 1])) } }) };
  const L = ctx.local, cacau = temRecruta(v, ctx), f = L.f || (cacau ? filtroDe(v, L) : {}), ks = Object.keys(F), ativo = Object.values(f).some(Boolean), lista = v.obj === 'prender' ? v.elenco.map((i) => ({ ...GANGUE[i], i })) : AGENCIA.map((a, i) => ({ ...a, ficha: v.cat[i], i })), val = (s, k) => (s.ficha || s)[k], bate = (s) => s.i !== v.recado?.nao && Object.entries(f).every(([x, q]) => !q || combina(v, s.i, x, q));
  const ver = v.obj === 'prender' ? ['Emitir mandado', 'Mandado emitido', 'Trocar para esta pessoa'] : ['Acusar', 'Acusação registrada', 'Acusar esta pessoa'], opcoes = (k) => (Array.isArray(F[k].v) ? F[k].v : Object.keys(F[k].v)), nome = (k, x) => (k === 'estilo' ? MANIAS[x] : k === 'foto' ? fotoDe(v, x).nome : x);
  const aposta = !ajustes.liga('apostas') || v.idas.length < 2 ? null : v.roda ? v.roda.find((x) => !v.apostou.includes(x.n))?.n : v.js.length > 1 && joga && !v.apostou.includes(ctx.eu) ? ctx.eu : null;
  // a ficha: um botão por assunto, já com o que se sabe; tocar nele abre as opções
  // sabendo o que é, não interessa o que não é; e quando só sobram duas opções, é isto ou aquilo
  const marcados = (k) => { const l = opcoes(k), eh = l.filter((x) => f[`${k}:${x}`] === 's'), nao = l.filter((x) => f[`${k}:${x}`] === 'n'), resto = l.filter((x) => !f[`${k}:${x}`]); return eh.length ? eh.map((x) => nome(k, x)) : nao.length > 1 && resto.length === 2 ? [resto.map((x) => nome(k, x)).join(' ou ')] : nao.map((x) => `não ${nome(k, x)}`); }, cat = F[L.cat] ? L.cat : null, pode = v.notas.some((n) => n.a || n.foto || n.meio), minhas = JSON.stringify(Object.entries(filtroDe(v, L)).sort()) === JSON.stringify(Object.entries(f).filter(([, q]) => q).sort());
  const dentro = lista.filter(bate).sort((a, b) => (b.i === v.mandado) - (a.i === v.mandado)), fora = lista.filter((s) => !bate(s)), preso = lista.find((s) => s.i === v.mandado);
  const tags = (s) => `<ul class="tagsS">${ks.filter((k) => k !== 'foto').map((k) => { const x = k === 'estilo' ? s.estilo : val(s, k); return `<li class="${f[`${k}:${x}`] === 's' ? 'bate' : ''}">${k === 'estilo' ? MANIAS[x] : v.obj === 'prender' ? ficha(k, x) : `${F[k].nome.toLowerCase()}: ${x}`}</li>`; }).join('')}</ul>`;
  const carta = (s, ok) => { const { i } = s, meu = v.mandado === i; return `<article class="${ok ? '' : 'fora'} ${meu ? 'mandado' : ''}">${retrato(s)}<div><b>${s.nome}</b><small>${s.apelido}</small>${tags(s)}${aposta && ok ? `<button class="apostaB" data-k="ap${i}" data-m="${jm({ aposta: i, quem: aposta })}">Aposta de ${esc(v.roda ? aposta : 'você')}</button>` : ''}${meu ? `<strong class="feitoM" data-novo="m${i}">✓ ${ver[1]}</strong>` : ok ? `<button class="bt ${preso ? 'claro' : ''}" data-k="s${i}" ${joga ? `data-m="${jm({ mand: i })}"` : 'disabled'}>${ver[preso ? 2 : 0]}</button>` : ''}</div></article>`; };
  return `${preso ? `<div class="faixaM" role="status">${retrato(preso)}<p><b>✓ ${ver[1]}</b>${v.obj === 'prender' ? 'contra' : 'contra'} ${preso.nome}. ${v.obj === 'prender' ? 'Agora é só encontrar.' : 'Dá para trocar até o fim.'}</p></div>` : ''}
    <div class="fichaF" role="group" aria-label="Ficha de quem fugiu">${ks.map((k) => { const m = marcados(k); return `<button class="${m.length ? 'marc' : ''}" data-k="cat${k}" data-a="cat" data-x="${k}" aria-expanded="${cat === k}"><i>${F[k].sinal}</i>${m.length ? m.join(', ') : F[k].nome}</button>`; }).join('')}</div>
    ${cat ? `<div class="opcoesF"><p><b>${F[cat].nome}</b> Toque: tem. De novo: não tem.</p>${opcoes(cat).map((x) => { const q = f[`${cat}:${x}`]; return `<button data-k="f${cat}${x}" data-a="filtro" data-x="${cat}:${x}" aria-pressed="${q === 's'}" class="${q === 'n' ? 'nao' : ''}" ${q === 'n' ? `aria-label="não ${nome(cat, x)}"` : ''}>${nome(cat, x)}</button>`; }).join('')}</div>` : ''}
    <div class="contaF"><p>${!ativo ? `<b>${lista.length}</b> suspeitos` : dentro.length ? `${dentro.length > 1 ? 'Sobram' : 'Sobra'} <b>${dentro.length}</b> de ${lista.length}` : 'Ninguém combina com tudo isso.'}</p>${pode && !minhas ? `<button class="bt claro ${brilha(ctx, 'usa')}" data-a="usa" data-k="usa">Usar minhas pistas</button>` : ''}${ativo ? '<button class="discreto" data-a="limpa" data-k="limpa">Limpar tudo</button>' : ''}</div>
    ${v.reg.includes('apaga') ? '<p class="perfilR">🫥 A tinta some na viagem, mas o que você marcar aqui fica.</p>' : ''}${v.tribunal ? `<p class="perfilR">⚖️ Pedindo aqui: tribunal ${noLugar.de(LUGAR[v.cid], 'b')}, ${LUGAR[v.cid].pais}.</p>` : ''}
    <div class="ganguE">${dentro.map((s) => carta(s, true)).join('')}</div>
    ${fora.length ? `<div class="descarteF"><button class="discreto" data-a="verFora" data-k="verFora" aria-expanded="${!!L.verFora}">${L.verFora ? 'Esconder' : 'Ver'} quem está fora (${fora.length})</button>${L.verFora ? `<div class="ganguE">${fora.map((s) => carta(s, false)).join('')}</div>` : `<div class="rostosF" aria-hidden="true">${fora.map((s) => retrato(s)).join('')}</div>`}</div>` : ''}`;
}
function paginaAlmanaque(v, ctx) {
  const ab = ctx.local.alm, dentro = !!REGIOES[v.regiao].dentro, perto = new Set(v.voos.map(([x]) => x)), fora = v.reg.includes('fora'), sabidas = new Set(v.memo === 'agencia' ? [...(ctx.guarda.ler('miragem-carreira')?.leis || []), ...v.leis] : []);
  const ordem = (x) => (x.id === v.cid ? 2 : perto.has(x.id) ? 1 : 0), tudo = [...cidadesDe(v.regiao), ...(fora ? IMAGINARIAS : [])].sort((a, b) => ordem(b) - ordem(a) || a.nome.localeCompare(b.nome)), l = ctx.local.todas || (ab && !ordem(LUGAR[ab])) ? tudo : tudo.filter(ordem);
  const P = ctx.local.par, linhas = dentro ? [['bandEst', 'Bandeira'], ['apelido', 'Apelido'], ['festa', 'Festa'], ['comida', 'Comida'], ['famoso', 'Gente famosa'], ['esporte', 'Esporte'], ['giria', 'Jeito de falar'], ['marco', 'Para ver']] : [['moeda', 'Moeda'], ['lingua', 'Língua'], ['bandeira', 'Bandeira'], ['comida', 'Comida'], ['famoso', 'Gente famosa'], ['esporte', 'Esporte'], ['oi', 'Obrigado'], ['marco', 'Para ver']];
  if (P && ajustes.liga('comparar') && !v.aj?.raiz) return `<p class="vazioR">Escolha duas cidades para ver lado a lado. <button class="discreto" data-a="par" data-k="par">Voltar ao Almanaque</button></p><div class="escolheP">${tudo.filter(ordem).map((c) => `<button data-k="pa${c.id}" data-a="par" data-x="${c.id}" aria-pressed="${P.includes(c.id)}">${c.nome}</button>`).join('')}</div>${P.length === 2 ? `<table class="ladoP2"><thead><tr><th></th>${P.map((x) => `<th scope="col">${LUGAR[x].nome}</th>`).join('')}</tr></thead><tbody>${linhas.filter(([k]) => P.some((x) => LUGAR[x][k])).map(([k, n]) => `<tr><th scope="row">${n}</th>${P.map((x) => `<td>${LUGAR[x][k] || ''}</td>`).join('')}</tr>`).join('')}</tbody></table>` : ''}`;
  return `<p class="vazioR">A cidade em que você está e os destinos que saem daqui.${ajustes.liga('comparar') && !v.aj?.raiz && v.aula == null ? ' <button class="discreto" data-a="par" data-k="par">Comparar duas</button>' : ''}</p><div class="almanaque">${l.map((c) => `<div class="${perto.has(c.id) ? 'perto' : c.id === v.cid ? 'aquiA' : ''}"><button data-k="c${c.id}" class="${brilha(ctx, `c${c.id}`)}" data-a="ver" data-x="${c.id}" aria-expanded="${ab === c.id}"><img src="${bandeira(c, v.regiao)}" alt="" loading="lazy"><b>${c.nome}</b><small>${terraDe(c, v.regiao)}${c.imag ? ', imaginário' : ''}${c.id === v.cid ? ', você está aqui' : ''}</small></button>${ab === c.id ? `<dl>${dentro ? `<dt>Bandeira</dt><dd>${c.bandEst}</dd><dt>Apelido ou nome antigo</dt><dd>${c.apelido}</dd><dt>Festa</dt><dd>${c.festa}</dd>` : `<dt>Moeda</dt><dd>${c.moeda}</dd><dt>Língua</dt><dd>${c.lingua}</dd><dt>Bandeira</dt><dd>${c.bandeira}</dd>`}<dt>Comida</dt><dd>${c.comida}</dd>${c.famoso ? `<dt>Gente famosa</dt><dd>${c.famoso}</dd>` : ''}${c.esporte ? `<dt>Esporte e jogo</dt><dd>${c.esporte}</dd>` : ''}${dentro || c.uf ? (c.giria ? `<dt>Jeito de falar</dt><dd>${c.giria}</dd>` : '') : c.oi ? `<dt>Obrigado</dt><dd>${c.oi}</dd>` : ''}${c.brio ? `<dt>Todo mundo lá diz</dt><dd>${c.brio[0]}</dd>` : ''}<dt>Para ver</dt><dd>${c.marco}</dd><dt>Onde fica</dt><dd>${c.geo.replace(/^(ao|à|aos|às|a|para) /, (m) => ({ 'ao ': 'no ', 'à ': 'na ', 'aos ': 'nos ', 'às ': 'nas ', 'a ': 'em ' }[m] || m))}</dd><dt>Curiosidade</dt><dd>${c.sabia}</dd>${sabidas.has(c.id) ? `<dt>Lei</dt><dd>${c.lei}</dd>` : ''}</dl>` : ''}</div>`).join('')}</div>${tudo.length > l.length || ctx.local.todas ? `<p class="linha"><button class="discreto" data-a="todas" data-k="todas">${ctx.local.todas ? 'Mostrar só as daqui' : `Ver as outras ${tudo.length - l.length} cidades`}</button></p>` : ''}`;
}
// ---------- fim ----------
function jornal(v, ctx) {
  const bom = v.meu === 'ok', E = v.aula != null ? ESCOLA[v.aula] : null, c = LUGAR[v.cid], C = capDe(v), s = v.obj === 'prender' ? GANGUE[v.culpado] : v.obj === 'traidor' ? AGENCIA[v.culpado] : null, ele = s && (s.ele || /^(Comissário|Beto|Ivo|Davi)/.test(s.nome));
  const manchete = E && bom ? (v.aula + 1 === ESCOLA.length ? 'Agente formado!' : 'Missão cumprida!') : bom ? { prender: `${s?.nome} é ${ele ? 'preso' : 'presa'} em flagrante!`, traidor: `${s?.nome} é ${ele ? 'desmascarado' : 'desmascarada'}!`, autenticar: 'A peça verdadeira está salva', reunir: 'As peças estão juntas outra vez' }[v.obj] : { errado: v.obj === 'autenticar' ? 'Levaram a peça errada do leilão' : v.mandado == null ? 'Sem mandado, sem prisão' : 'Nome errado: a pessoa foi solta', prazo: 'Tempo esgotado: o rastro esfriou', rival: `${RIVAIS[v.rival].nome} resolve o caso` }[v.meu] || 'Outro detetive chegou primeiro';
  const ultimo = C && !C.amigo && (v.cap + 1 === HISTORIA || CAPITULOS[v.cap + 1].temp !== C.temp), corpo = {
    prender: () => E ? `${bom ? 'A mala de treino está de volta. ' : 'A mala de treino continua sumida, mas treino é para isso. '}Quem fugia era um colega disfarçado de <b>${s.nome}</b>: ${v.at.map((k) => ficha(k, s[k])).join(', ')}.` : `${bom ? `A Agência recuperou ${esc(v.tesouro)} ${noLugar.em(c)}. ` : `${esc(maiu(v.tesouro))} continua sumido. `}Quem fez isso foi <b>${s.nome}</b>: ${v.at.map((k) => ficha(k, s[k])).join(', ')}.`,
    traidor: () => `Quem passava as informações era <b>${s.nome}</b>: ${Object.values(v.cat[v.culpado]).join(', ')}.`, autenticar: () => `A verdadeira era o lote ${v.culpado + 1}: ${v.cat[v.culpado].metal}, pedra ${v.cat[v.culpado].pedra}, borda ${v.cat[v.culpado].borda}, com desenho de ${v.cat[v.culpado].desenho}.`,
    reunir: () => `Você juntou ${v.itens.length} de ${v.meta}. As peças estavam em ${v.rota.map((x) => LUGAR[x].nome).join(', ')}.${v.hugo || v.semPrazo ? '' : ` Uma ordem de viagem excelente leva cerca de ${duracao(v.ideal)}; a sua levou ${duracao(v.t - INICIO)}.`}` }[v.obj]();
  const car = arruma(ctx.guarda.ler('miragem-carreira')), L = (k) => ajustes.liga(k), i = v.culpado, preso = bom && !E && v.obj === 'prender', sub = E ? '' : subtitulo(v, v.notas.filter((n) => n.k !== undefined && !n.frente).length), vez = preso ? car.vezes[i] || 1 : 0, quinta = ultimo && bom ? C.temp : -1, dic = DICIONARIO[(v.n + v.idas.length) % DICIONARIO.length];
  return `<div class="rastro"><article class="jornal"><header><b>${E ? 'Jornal da Escola' : 'A Gazeta do Mundo'}</b><small>${quando(v.t)}, edição extra</small></header><h2>${manchete}</h2>${sub ? `<p class="subJ">${sub}</p>` : ''}${bom ? estrelas(v.estrelas) : ''}<div class="fotoJ">${cenaCidade(c, horaDe(v.t), { tempo: tempoDe(v, v.cid) })}<span>${s ? retrato(s) : v.obj === 'autenticar' ? peca(v.cat[v.culpado]) : ''}</span></div>
    <p>${corpo}</p>${v.obj === 'reunir' ? '' : `<p><b>O caminho:</b> ${v.rota.map((x) => LUGAR[x].nome).join(', ')}.</p>`}
    ${v.mentiras?.length ? `<p><b>Quem mentiu para você:</b> ${v.mentiras.map((m) => `${gente(v, m.cid, m.k)}, ${noLugar.em(LUGAR[m.cid])} (“${m.fato}”)`).join('; ')}.</p>` : ''}${v.falsas?.length ? `<p><b>Ligações falsas:</b> ${v.falsas.map((x) => `${LUGAR[x].nome} tem ${letras(x)} letras`).join('; ')}.</p>` : ''}
    ${preso ? `<div class="balao">${retrato(s)}<p><b>${s.nome}</b>“${vez > 1 && REENCONTRO[(vez + v.n) % REENCONTRO.length] || DESCULPA[i]}”</p></div>` : ''}${v.peixe ? `<p><b>A passagem no bolso:</b> ${{ sim: `você chegou a ${LUGAR[v.chefe.op[v.chefe.certa]].nome} a tempo e trouxe também quem encomendou o roubo. Uma estrela a mais.`, tarde: `era mesmo ${LUGAR[v.chefe.op[v.chefe.certa]].nome}, mas o chefe já tinha feito as malas. Uma estrela a menos.`, nao: `quem mandava estava ${noLugar.em(LUGAR[v.chefe.op[v.chefe.certa]])}. Uma estrela a menos.` }[v.peixe]}</p>` : ''}${!bom && !E && CARINHO[v.meu] ? fala('iris', `“${CARINHO[v.meu][v.n % 3]}”`) : ''}${!bom && !E && v.aj?.ritmo === 'auto' && !v.semPrazo && !['dia', 'criado'].includes(v.tipo) && car.casos >= 3 && Math.round(car.forma) < 0 ? '<p class="miudo">No próximo caso, a chefia dá mais prazo.</p>' : ''}
    ${v.cria ? (bom ? autor(v, v.cria.fecha) : '') : C && bom ? fala(C.quem || 'iris', `“${C.fecha}”`) : ''}${v.duelo ? `<p><b>A aposta:</b> ${v.ganhou ? `quem fugia duvidou que você chegasse até ${quando(v.duelo)}. Você chegou ${duracao(v.duelo - v.t) === '0 h' ? 'em cima da hora' : `${duracao(v.duelo - v.t)} antes`}, e a aposta foi paga: ${['um guarda-chuva quase novo', 'uma caixa de bombons, com dois faltando', 'um bigode postiço, sem uso', 'um cartão escrito “está bem, você ganhou”'][v.n % 4]}.` : `até ${quando(v.duelo)}, nada de você. Quem fugia passou o resto do dia rindo à toa. Perder aposta não tira estrela.`}</p>` : ''}${apostasJ(v, ctx)}${bom && !E ? subiram.map((id) => `<p class="insignia">${retrato(ELENCO[id])}<span><b>${ELENCO[id].nome}</b> subiu de patente: agora é <b>${patenteDe(id, arruma(ctx.guarda.ler('miragem-carreira')).equipe[id])}</b>.</span></p>`).join('') : ''}${E && bom ? `<p class="insignia"><i>${E.sinal}</i><span>Você aprendeu: <b>${E.aprende.toLowerCase()}</b>.</span></p>${fala('iris', E.fecha)}` : ''}${C && bom && ultimo ? `<p class="carreira"><b>${v.cap + 1 === HISTORIA ? 'Fim da história. Mas os casos não acabam: a página em branco do atlas é sua. Na tela inicial, “Criar um caso” começa por ela.' : `Fim da temporada “${TEMPORADAS[C.temp].nome}”. A próxima se chama “${TEMPORADAS[C.temp + 1].nome}”.${EQUIPE.filter((x) => x.temp === C.temp + 1).map((x) => ` ${ELENCO[x.id].nome} entra para a sua equipe.`).join('')}`}</b></p><ul class="epilogoJ">${EPILOGO[quinta].map((x) => `<li>${x}</li>`).join('')}</ul><p class="miudo">Há uma página nova no diário da Íris, na sala de troféus. E é uma boa hora para copiar o seu perfil: tela inicial, Perfis, Levar.</p>` : ''}${ganhas.length > 3 ? `<p class="insignia"><i>${ganhas.length}</i><span><b>Medalhas novas</b> ${ganhas.map((id) => MEDALHAS.find(([x]) => x === id)[1]).join(' ')}<br>Estão na sala de troféus.</span></p>` : ganhas.map((id) => MEDALHAS.find(([x]) => x === id)).map(([, ic, n, como]) => `<p class="insignia"><i>${ic}</i><span>Medalha nova: <b>${n}</b>. ${como}.</span></p>`).join('')}
    ${preso && L('poupar') && v.ate >= 3 && s.num === undefined && v.aj ? (car.poupou.includes(i) ? `<p class="miudo">Você pediu pena leve para ${s.nome}. Isso costuma voltar.</p>` : `<p class="linha"><button class="bt claro" data-livre="1" data-a="poupa" data-x="${i}" data-k="poupa">Pedir pena leve para ${s.nome}</button></p>`) : ''}
    ${!E && L('jornal') ? `<div class="miudezasJ">${[...miudezas(v.n * 7 + v.idas.length), ...(v.ate >= 8 ? [['Do dicionário do Avesso', `<b>${dic[0]}</b>: ${dic[1]}`]] : [])].map(([t, x]) => `<p><b>${t}</b>${x}</p>`).join('')}</div>` : ''}
    ${v.tipo === 'dia' ? ((l) => (l.length ? `<p><b>Quem já jogou este dia:</b> ${l.map((r) => `${esc(r.n)}, ${r.e ? `${'★'.repeat(r.e)} em ${duracao(r.h)}` : 'escapou'}`).join('; ')}. Você: ${bom ? `${'★'.repeat(v.estrelas)} em ${duracao(v.t - INICIO)}` : 'escapou'}.</p>` : ''))((ctx.guarda.ler('miragem-duelos') || {})[v.dia] || []) : ''}${v.tipo === 'dia' ? '<div class="linha"><button class="bt" data-livre="1" data-a="copia" data-k="copia">Copiar resultado</button></div>' : ''}</article></div>`;
}
