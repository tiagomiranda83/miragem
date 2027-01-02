// Peças à solta: perder um caso não é o fim. A peça fica com quem a levou, e há três jeitos de recuperá-la: resolver o
// capítulo de novo, esbarrar na mesma pessoa em outro caso, ou sair em missão. Nada aqui tem data para acabar.
import { retrato } from '../cenario.js?v=0e29fbf5';
import { GANGUE, dados, primeiro as curtoN } from './caso.js?v=0e29fbf5';
import { LUGAR, TODAS, noLugar } from './imaginario.js?v=0e29fbf5';
const jm = (m) => JSON.stringify(m).replace(/"/g, '&quot;'), maiu = (s) => s[0].toUpperCase() + s.slice(1), MAX = 12, primeiro = (i) => curtoN(GANGUE[i]), lista = (l) => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} e ${l.at(-1)}`);

// ---------- o que muda na carreira quando um caso acaba ----------
export const conta = (v) => v.aula == null && !v.time && ['campanha', 'livre'].includes(v.tipo) && ['prender', 'autenticar', 'reunir'].includes(v.obj) && !!v.tesouro;
const volta = (c, l, dia) => { const novas = l.filter(({ t }) => t && !c.acervo.some((x) => x.t === t)); c.acervo = [...c.acervo, ...novas.map(({ t, q = -1 }) => ({ t, q, d: dia }))].slice(-150); c.soltas = c.soltas.filter((x) => !l.some((y) => y.t === x.t)); return l.map((x) => x.t); };
// devolve { fugiu, voltaram }: o que o jornal conta
// quando o bando se separa: quem sumiu levando a peça, ou nada se ela voltou
const sumiuCom = (v) => (v.bando?.jeito && v.bando.peca != null && !v.bando.presos.includes(v.bando.peca) ? v.bando.peca : null);
export const comQuem = (v) => (v.meu === 'ok' ? sumiuCom(v) : null);
export function fecha(c, v, id, dia, liga) {
  const out = { fugiu: null, voltaram: [] }; if (v.aula != null) return out;
  if (v.resgate) {
    if (v.rastroS && v.meu !== 'ok') return out;
    const { modo, l } = v.resgate; if (modo === 'todas') out.voltaram = volta(c, (v.achadas || []).map((i) => l[i]).filter(Boolean), dia); else if (v.meu === 'ok') out.voltaram = volta(c, [...l, ...c.soltas.filter((x) => x.q === l[0].q)], dia);
    if (v.meu === 'ok' && v.confessou && modo === 'uma') out.voltaram.push(...delata(c, dia)); return { ...out, voltaram: [...new Set(out.voltaram)] };
  }
  // o bando se separou e quem levava a peça sumiu: o caso conta, mas a peça fica à solta com essa pessoa
  const leva = sumiuCom(v);
  if (leva !== null && conta(v)) {
    out.voltaram = volta(c, c.soltas.filter((x) => x.t !== v.tesouro && v.bando.presos.includes(x.q)), dia);
    if (liga && !c.soltas.some((x) => x.t === v.tesouro)) { out.fugiu = { t: v.tesouro, q: leva, cid: v.cid, d: dia, ...(id && { id }) }; c.soltas = [...c.soltas, out.fugiu].slice(-MAX); c.acervo = c.acervo.filter((x) => x.t !== v.tesouro); }
    return out;
  }
  if (v.meu === 'ok') {
    out.voltaram = volta(c, c.soltas.filter((x) => x.t === v.tesouro || (id && x.id === id) || (v.obj === 'prender' && (v.bando?.jeito ? v.bando.presos.includes(x.q) : x.q === v.culpado))), dia); if (v.confessou) out.voltaram.push(...delata(c, dia));
  } else if (liga && conta(v) && ['errado', 'prazo', 'rival'].includes(v.meu) && !c.soltas.some((x) => x.t === v.tesouro)) {
    const foi = v.idas.findLast((x) => !v.rota.includes(x)); // quem escapou se lembra de como foi
    out.fugiu = { t: v.tesouro, q: v.obj === 'prender' ? v.culpado : v.aberto?.q ?? -1, cid: v.rota.at(-1), d: dia, por: v.meu, ...(foi && { foi }), ...(id && { id }) }; c.soltas = [...c.soltas, out.fugiu].slice(-MAX); c.acervo = c.acervo.filter((x) => x.t !== v.tesouro);
  }
  return out;
}
// quem confessa conta onde está a peça de outra pessoa
const delata = (c, dia) => { const x = c.soltas[0]; return x ? volta(c, [x], dia) : []; };

// ---------- as missões ----------
export function prepara(car, qual, semente, ate) {
  const R = dados(semente), l = car.soltas; if (qual === 'todas') { const p = l.slice(0, 4); if (p.length < 2) return null; return { r: { modo: 'todas', l: p }, cfg: { obj: 'reunir', pecas: p.length, reg: [], folga: 2, nivel: 0, tesouro: `${p.length} peças que estavam à solta` } }; }
  const x = Number.isInteger(qual) ? l[qual] : null; if (!x) return null; const livres = GANGUE.map((_, i) => i).filter((i) => GANGUE[i].num === undefined && i !== 7 && !car.cad?.l.includes(i)), q = x.q >= 0 ? x.q : R.um(livres), ja = new Set([...l, ...car.acervo].map((y) => y.t)), extra = R.um(TODAS.filter((c) => c.tesouro && !ja.has(c.tesouro))); // enquanto fugia, levou mais uma coisa
  return { r: { modo: 'uma', l: [{ ...x, q }, ...(extra ? [{ t: extra.tesouro, q, cid: extra.id }] : [])] }, cfg: { obj: 'prender', passos: ate >= 5 ? 5 : 4, reg: ate >= 1 ? R.um([[], ['mentira'], ['cifra'], ['cena']]) : [], folga: 2.1, nivel: ate >= 6 ? 2 : ate >= 2 ? 1 : 0, culpado: q, pronto: true, tesouro: x.t } };
}
// a missão se apresenta como um capítulo
export function capitulo(r) {
  if (r.modo === 'todas') return { amigo: true, titulo: 'Operação Resgate', t: 'De uma vez só', quem: 'iris', abre: `Descobrimos onde estão ${r.l.length} peças que escaparam: ${lista(r.l.map((x) => x.t))}. Ache o que der. O que você encontrar fica encontrado, mesmo que o prazo acabe.`, fecha: 'Todas de volta. A prateleira dos fracassos está vazia, e eu já pus um vaso de flor nela.' };
  const [a, b] = r.l, p = GANGUE[a.q]; return { amigo: true, titulo: 'Operação Resgate', t: `Atrás de ${p.nome}`, quem: 'iris', abre: `${p.nome} apareceu ${noLugar.em(LUGAR[a.cid])} com ${a.t} debaixo do braço. ${b ? `E não perdeu tempo: no caminho, levou também ${b.t}. ` : ''}O mandado já está assinado. É só não perder o rastro.`, fecha: `${b ? 'Duas peças numa viagem só.' : 'Peça de volta.'} ${primeiro(a.q)} perguntou como você achou o esconderijo. Eu disse que você não desiste. É verdade.` };
}
export const novoEncontro = (car, elenco, R, menos) => { const l = car.soltas.filter((x) => x.q >= 0 && x.q !== menos && GANGUE[x.q].num === undefined && (!elenco || elenco.includes(x.q))); return l.length && R.n() < 0.4 ? R.um(l).q : null; };

// ---------- telas ----------
export function sala(car, joga, br, celular) {
  const l = car.soltas;
  return `<section class="papel resgateQ"><h3>Peças à solta</h3>${l.length ? `<p>Perder um caso não perde a peça: ela fica com quem a levou, e dá para buscar quando você quiser: pelo celular, em três enigmas, ou viajando, num caso curto. Não há data.</p>${l.length > 1 && joga ? `<button class="bt" data-k="rgT" data-m="${jm({ resgate: 'todas' })}">Buscar ${Math.min(4, l.length)} de uma vez</button>` : ''}<ul>${l.map((x, i) => `<li>${x.q >= 0 ? retrato(GANGUE[x.q]) : '<span class="retrato">?</span>'}<div><b>${maiu(x.t)}</b><small>${x.q >= 0 ? `Com ${GANGUE[x.q].nome}` : 'Com alguém da quadrilha'}, ${noLugar.em(LUGAR[x.cid] || LUGAR.paris)}, desde ${br(x.d)}</small></div>${joga ? `<span class="duasR">${celular ? `<button class="bt" data-k="ra${i}" data-m="${jm({ rastro: i })}">Rastro digital</button>` : ''}<button class="bt claro" data-k="rg${i}" data-m="${jm({ resgate: i })}">Viajar atrás</button></span>` : ''}</li>`).join('')}</ul>` : '<p>Nada escapou por enquanto. Se um dia escapar, a peça espera aqui até você ir buscar.</p>'}${car.acervo.length ? `<p class="miudo">${car.acervo.length} ${car.acervo.length > 1 ? 'peças já foram resgatadas e estão' : 'peça já foi resgatada e está'} em Troféus, Resgatadas.</p>` : ''}</section>`;
}
export const jornal = (x, v) => `${x.fugiu ? `<p class="insignia soltaJ"><i>🧭</i><span><b>Ainda dá para recuperar.</b> ${maiu(x.fugiu.t)} está ${x.fugiu.q >= 0 ? `com ${GANGUE[x.fugiu.q].nome}` : 'com a quadrilha'}. No Quartel-General, a sala Resgate espera por você, sem data.</span></p>` : ''}${x.voltaram.length && (v.resgate || x.voltaram.some((t) => t !== v.tesouro)) ? `<p class="insignia"><i>🏺</i><span><b>${x.voltaram.length > 1 ? 'Voltaram para casa' : 'Voltou para casa'}:</b> ${lista(x.voltaram)}.</span></p>` : ''}`;
export const acervo = (car, br) => (car.acervo.length ? `<p>${car.acervo.length} ${car.acervo.length > 1 ? 'peças que tinham escapado e voltaram' : 'peça que tinha escapado e voltou'}.</p><ul class="acervoP">${[...car.acervo].reverse().map((x) => `<li><i>🏺</i><p><b>${maiu(x.t)}</b><small>${x.q >= 0 && GANGUE[x.q] ? `Estava com ${GANGUE[x.q].nome}. ` : ''}Voltou em ${br(x.d)}.</small></p></li>`).join('')}</ul>` : '<p>Quando uma peça escapar e você for buscá-la, ela ganha um lugar aqui, com etiqueta e tudo.</p>');
