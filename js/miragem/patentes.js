// As patentes de quem joga. Uma família por temporada, feita do que ajuda a achar caminho, e três graus em cada uma:
// Andante, Intermezzo e Avanti. No fim da temporada vem a formatura, com UM objetivo entre três, à escolha de quem joga.
// Tudo é conta feita a partir da carreira: nada aqui tranca a história, vence ou se perde. `car.dipl` só guarda os
// diplomas já entregues, para o jornal e o filme saberem o que é novo.
import { CAPITULOS, jogado, PEDIDOS, TEMPORADAS } from './campanha.js?v=e0476f1b';
import { REGIOES } from './mundo.js?v=e0476f1b';

export const GRAUS = ['Andante', 'Intermezzo', 'Avanti'];
const p = (d, c, x = '') => `<path d="${d}" fill="${c}"${x}/>`, t = (d, c, w = 4) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, o = (x, y, r, c, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"${e}/>`;
const A = '#fff4d0', B = '#2b2338', estrela = (x, y, r, c = A) => p(`M${x} ${y - r}L${x + r * 0.28} ${y - r * 0.28}L${x + r} ${y}L${x + r * 0.28} ${y + r * 0.28}L${x} ${y + r}L${x - r * 0.28} ${y + r * 0.28}L${x - r} ${y}L${x - r * 0.28} ${y - r * 0.28}z`, c);
// [nome, artigo, o que se diz dela, cor, desenho no meio de um círculo de raio 40]
export const FAMILIAS = [
  ['Aprendiz', 'de', 'Ainda na escola, com o lápis atrás da orelha.', '#8c93a8', p('M-20 14L10-22l12 10L-8 24l-16 4z', A) + p('M10-22l7-8q8 0 12 9l-7 9z', '#e4576b') + t('M-16 18l8 8', B, 3)],
  ['Pegada', 'da', 'Aprende a olhar para o chão.', '#b0703c', p('M-4 26q-14 0-13-20Q-16-24 0-24t14 30q-2 20-18 20z', A) + [[-13, -33, 4], [-3, -37, 4.500], [7, -35, 4], [15, -29, 3.500]].map(([x, y, r]) => o(x, y, r, A)).join('')],
  ['Lanterna', 'da', 'Chega onde a luz não chega sozinha.', '#c9962c', p('M-10-4h20l5 30h-30z', A) + p('M-14-12h28v8h-28z', '#e4576b') + t('M-9-12q0-18 9-18t9 18', A, 4) + p('M-7 4h14l3 16h-20z', '#ffb84a')],
  ['Bússola', 'da', 'Sabe para onde ir antes de saber por quê.', '#3f8f7a', o(0, 0, 30, A) + o(0, 0, 24, '#2f6f60') + p('M0-22L7 0H-7z', '#e4576b') + p('M0 22L7 0H-7z', A) + o(0, 0, 3.500, B)],
  ['Lupa', 'da', 'Vê o que estava na cara de todo mundo.', '#4f7fc0', t('M12 12l18 18', A, 9) + o(-4, -4, 23, A) + o(-4, -4, 17, '#bfe0f2') + t('M-14-8q3-8 11-9', '#fff', 4)],
  ['Farol', 'do', 'Fica de pé, e os outros chegam por causa dele.', '#c0504a', p('M-9-14H9l5 42h-28z', A) + p('M-10-4h20l1 9h-22zM-12 14h24l1 9h-26z', '#e4576b') + p('M-10-24h20v10h-20z', '#ffd54a') + p('M-12-24L0-34 12-24z', A) + p('M10-20l22-8v16zM-10-20l-22-8v16z', '#ffe9a8', ' opacity=".8"')],
  ['Astrolábio', 'do', 'Lê o céu quando o mapa acaba.', '#8a6a3c', o(0, 2, 28, A) + o(0, 2, 22, '#6b4f28') + t('M-20 2h40M0-18v40', '#d9b877', 2.500) + t('M-14-12L14 16', A, 5) + o(0, 2, 4, '#e4576b') + t('M-5-28q5-9 10 0', A, 4)],
  ['Sextante', 'do', 'Mede a distância entre a pressa e a pressa certa.', '#5a6fb0', t('M0-26L-24 20M0-26L24 20', A, 5) + t('M-26 18Q0 34 26 18', A, 6) + t('M0-26L8 24', '#ffd54a', 4) + t('M-14 4h26', A, 4) + o(0, -26, 5, '#e4576b')],
  ['Luneta', 'da', 'Enxerga longe e pede desculpas de perto.', '#8456a0', p('M-30 8L-4-6l8 15-26 14z', A) + p('M-5-8L16-19l10 18L5 10z', '#ffd54a') + p('M14-22l10-5 12 22-10 5z', A) + t('M-4 12l-10 18M0 12l10 18', A, 4)],
  ['Cometa', 'do', 'Passa depressa, e mesmo assim todo mundo lembra.', '#2f6f9a', p('M-34-26Q-4-22 8-2L-4 10Q-22-2-34-26z', '#9fd4f2') + p('M-26-8Q-8-4 2 6l-8 8Q-20 8-26-8z', A, ' opacity=".7"') + estrela(12, 12, 20, '#ffd54a')],
  ['Constelação', 'da', 'Descobre que estava tudo ligado.', '#3f3f8a', t('M-26-10L-10-24 6-6 24-18M6-6L0 16 20 24', '#aab4ff', 2.500) + [[-26, -10], [-10, -24], [6, -6], [24, -18], [0, 16], [20, 24]].map(([x, y], i) => estrela(x, y, i % 2 ? 8 : 11, i % 3 ? A : '#ffd54a')).join('')],
  ['Aurora', 'da', 'Acende o céu inteiro sem acordar ninguém.', '#2f8a80', t('M-30 16Q-22-26-10 4T10-4 30-22', '#9df0c8', 9) + t('M-30 26Q-20-10-6 14T14 8 30-6', '#c9a0f2', 7) + [[-20, -26], [4, -30], [22, 20]].map(([x, y]) => estrela(x, y, 6)).join('')],
  ['Horizonte', 'do', 'Chega perto, e ele anda mais um pouco.', '#d07a3c', p('M-32 6a32 32 0 0 1 64 0z', '#ffd54a') + t('M-36 8H36', A, 5) + t('M-26 18H26M-14 27H14', A, 4)],
  ['Estrela Polar', 'da', 'Não se mexe. É o resto que gira em volta.', '#1f2a5a', estrela(0, 0, 34, '#ffd54a') + estrela(0, 0, 18, '#fff') + [[-26, -22], [26, -24], [-24, 24], [27, 22]].map(([x, y]) => o(x, y, 2.500, A)).join('')],
];
// o emblema: cor e desenho da família, e um, dois ou três gomos para o grau
export const emblema = (f, g = 0, { ouro = false, px = 64 } = {}) => { const [n, , , c, d] = FAMILIAS[f], gom = f === 0 || f === FAMILIAS.length - 1 ? 0 : 3;
  return `<svg class="emblemaP" viewBox="-52 -52 104 104" width="${px}" height="${px}" role="img" aria-label="${n}${gom ? ` ${GRAUS[g]}` : ''}"><circle r="50" fill="${ouro ? '#e9b93c' : '#e9e3d6'}"/><circle r="45" fill="${c}"/><circle r="45" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"/>${d}${[...Array(gom)].map((_, i) => `<circle cx="${(i - 1) * 15}" cy="46" r="5.500" fill="${i <= g ? '#ffd54a' : '#fff'}" stroke="${B}" stroke-width="2"/>`).join('')}</svg>`; };

// ---------- a conta ----------
const caps = TEMPORADAS.map((_, k) => CAPITULOS.filter((c) => c.temp === k)), peds = TEMPORADAS.map((_, k) => PEDIDOS.filter((c) => c.temp === k));
const soma = (x) => Object.values(x || {}).reduce((a, b) => a + b, 0), conta = (k) => (c) => c.conta?.[k] || 0;
export const naTemp = (car, k) => caps[k].filter((c) => car.est[c.id]).length, todosCap = (k) => caps[k].length;
// casos que contam para o grau: capítulos da temporada e pedidos de amigos dela
export const casosDe = (car, k) => Math.min(caps[k].length, naTemp(car, k) + peds[k].filter((c) => car.est[c.id]).length);
export const degraus = (k) => [0, Math.ceil(caps[k].length / 3), Math.ceil((caps[k].length * 2) / 3)];
export const grau = (car, k) => degraus(k).filter((n) => casosDe(car, k) >= n).length - 1;
// o terceiro objetivo de cada temporada: [sinal, o que fazer, quanto, a conta]. Sempre algo que se faz jogando como der vontade
const TERCEIRO = [
  ['🧚', 'Encontre lendas pelo mundo', 5, (c) => c.lendas.length], ['🔍', 'Examine vestígios', 4, conta('vest')], ['💬', 'Ouça expressões de lugares diferentes', 15, (c) => c.girias.length], ['🎬', 'Resolva cenas no lugar da conversa', 6, conta('cena')],
  ['🏺', 'Guarde peças no museu', 20, (c) => c.museu.length], ['🎭', 'Faça pessoas confessarem, frente a frente', 2, conta('frente')], ['🎓', 'Complete intercâmbios', 1, (c) => Object.values(c.inter || {}).filter((l) => l.every((x) => x)).length], ['🧩', 'Resolva charadas dos países', 5, (c) => soma(c.char)],
  ['📸', 'Prenda pessoas diferentes', 25, (c) => c.presos.length], ['🔁', 'Prenda quem já tinha escapado, ou impeça fugas', 2, (c) => conta('revanche')(c) + conta('impediu')(c)], ['👥', 'Prenda bandos inteiros num caso só', 3, (c) => conta('turma')(c) + conta('quarteto')(c)], ['🌍', 'Visite cidades diferentes', 90, (c) => c.selos.length],
];
// os três objetivos da formatura: bastam o que a pessoa preferir
export function objetivos(car, k, { ops = true } = {}) {
  const N = caps[k].length, [s, t3, q, f] = TERCEIRO[k], l = [['🏁', 'Resolva todos os capítulos desta temporada', N, naTemp(car, k)]];
  if (ops) l.push(['🗺️', k ? `Entre em ${k + 1} bases da quadrilha, em Operações` : 'Entre na primeira base da quadrilha, em Operações', k + 1, car.ops?.bases?.length || 0]); l.push([s, t3, q, f(car)]);
  return l.map(([sinal, txt, meta, tem]) => ({ sinal, txt, meta, tem: Math.min(meta, tem), ok: tem >= meta }));
}
// forma-se quem jogou a temporada até o fim, resolveu pelo menos dois terços e cumpriu um objetivo
export const jogados = (car, k) => caps[k].filter((c) => jogado(car, c.id)).length, minimo = (k) => Math.ceil((caps[k].length * 2) / 3);
const pronta = (car, k) => jogados(car, k) === caps[k].length && naTemp(car, k) >= minimo(k);
export const formado = (car, k, x) => pronta(car, k) && objetivos(car, k, x).some((y) => y.ok);
// diploma entregue não se perde, nem quando a temporada ganha um capítulo novo
export const diplomas = (car, x) => caps.map((_, k) => k).filter((k) => car.dipl?.includes(k) || formado(car, k, x));
// capítulos que chegaram junto com as patentes: quem já tinha fechado a temporada sem eles se forma do mesmo jeito
const RECENTES = ['doisrumos', 'motim', 'nuvem', 'caravanas', 'casamento', 'quatroventos'], fechouAntes = (car, k, x) => caps[k].every((c) => car.est[c.id] || RECENTES.includes(c.id)) && objetivos(car, k, x).some((y) => y.ok);
// onde a pessoa está: a temporada mais adiantada em que já resolveu um capítulo; depois da última formatura, a Estrela Polar
export function posto(car, x) {
  const dip = diplomas(car, x), k = caps.findLastIndex((l) => l.some((c) => jogado(car, c.id))); if (dip.length === caps.length) return { f: FAMILIAS.length - 1, k: null, g: 2, dip };
  if (k < 0) return { f: 0, k: null, g: 0, dip }; const fim = dip.includes(k) && k + 1 < caps.length ? k + 1 : k; return { f: fim + 1, k: fim, g: grau(car, fim), dip };
}
export const nome = (q) => (q.k === null ? FAMILIAS[q.f][0] : `${FAMILIAS[q.f][0]} ${GRAUS[q.g]}`);
export const titulo = (car) => (car?.est ? nome(posto(car)) : FAMILIAS[0][0]);
// o que falta para o próximo passo, em uma linha
export function falta(car, q = posto(car)) {
  if (q.k === null) return q.f ? 'Não há patente acima desta. Só a paisagem.' : 'Resolva o primeiro capítulo para ganhar a primeira patente.';
  const n = casosDe(car, q.k), d = degraus(q.k), N = caps[q.k].length, prox = d.find((x) => x > n); if (prox !== undefined) return `${prox - n > 1 ? `Faltam ${prox - n} casos` : 'Falta um caso'} para ${FAMILIAS[q.f][0]} ${GRAUS[d.indexOf(prox)]}.`;
  const f = N - jogados(car, q.k), r = minimo(q.k) - naTemp(car, q.k); return f > 0 ? `${f > 1 ? `Faltam ${f} capítulos` : 'Falta um capítulo'} e um objetivo para a formatura.` : r > 0 ? `${r > 1 ? `Faltam ${r} casos em aberto` : 'Falta um caso em aberto'} e um objetivo para a formatura.` : 'Falta um objetivo, só um, para a formatura.';
}
// cada punhado de diplomas dá à equipe mais uma ajuda por caso
export const BONUS = [3, 8]; export const bonus = (car) => BONUS.filter((n) => (car.dipl || []).length >= n).length;
// quem já jogava antes recebe os diplomas que merece, sem filme atrás de filme
export function confere(car, x) { if (!car.dipl) car.dipl = caps.map((_, k) => k).filter((k) => fechouAntes(car, k, x)); return car.dipl; }
export function novos(car, antes, x) { // { subiu, l }: patente nova e diplomas novos desde `antes`
  const l = diplomas(car, x).filter((k) => !car.dipl.includes(k)); car.dipl = [...car.dipl, ...l]; const q = posto(car, x); return { l, subiu: antes !== nome(q) ? q : null };
}

// ---------- telas ----------
const barra = (n, m) => `<i class="barraE" style="--p:${Math.min(1, n / m).toFixed(3)}" aria-hidden="true"></i>`;
export const faixa = (car, x) => { const q = posto(car, x); return `<button class="avisoS avisoPt" data-a="patentes" data-k="avisoPt">${emblema(q.f, q.g, { ouro: q.k === null && q.f > 0 })}<span><b>${nome(q)}</b><small>${falta(car, q)}</small></span></button>`; };
export function sala(car, L, x, quem) {
  const q = posto(car, x), v = L.ptV !== undefined && L.ptV < caps.length ? L.ptV : q.k ?? (q.f ? caps.length - 1 : 0), [n, art, diz, cor] = FAMILIAS[v + 1], N = caps[v].length, feitos = casosDe(car, v), d = degraus(v), g = grau(car, v), dip = q.dip.includes(v), comecou = caps[v].some((c) => jogado(car, c.id)), alcancou = v <= (q.k ?? caps.length), ob = objetivos(car, v, x), todos = pronta(car, v);
  return `<div class="patH"><span>${emblema(q.f, q.g, { px: 92, ouro: q.k === null && q.f > 0 })}</span><p><b>${nome(q)}</b><small>${FAMILIAS[q.f][2]}</small><em>${falta(car, q)}</em></p></div>
    <div class="fileiraPt" role="tablist" aria-label="Uma família por temporada">${caps.map((_, k) => `<button role="tab" aria-selected="${k === v}" data-a="ptV" data-x="${k}" data-k="pt${k}" class="${q.dip.includes(k) ? 'temP' : k <= (q.k ?? 99) ? '' : 'longeP'}">${emblema(k + 1, grau(car, k), { px: 48, ouro: q.dip.includes(k) })}<small>${k + 1}</small></button>`).join('')}</div>
    <div class="familiaP" style="--cor:${cor}"><h4>Temporada ${v + 1}: patente ${art} ${n}</h4><p class="miudo">${diz} ${TEMPORADAS[v].nome}, ${REGIOES[TEMPORADAS[v].regiao].nome}.</p>
      <ol class="grausP">${GRAUS.map((y, i) => `<li class="${alcancou && comecou && g >= i ? 'temG' : ''}"><b>${y}</b><small>${i ? `${d[i]} casos` : 'ao resolver o primeiro caso'}</small></li>`).join('')}<li class="${dip ? 'temG' : ''}"><b>Formatura</b><small>jogar os ${N}, resolver ${minimo(v)} e 1 objetivo</small></li></ol>${barra(feitos, N)}<p class="miudo">${feitos} de ${N} casos. Pedidos de amigos desta temporada também contam para o grau.</p>
      ${dip ? `<div class="diplomaP"><small>Escola Livre de Achar Caminho</small><b>Diploma ${art} ${n}</b><p>A Agência reconhece que ${quem || 'a pessoa da lupa'} completou a temporada “${TEMPORADAS[v].nome}” e chegou aonde queria, às vezes pelo caminho errado.</p><span>Íris Valença, diretora de caminhos</span>${emblema(v + 1, 2, { px: 74, ouro: true })}</div>` : `<h4>Para se formar, cumpra um destes três</h4>`}
      <ul class="objP">${ob.map((y) => `<li class="${y.ok ? 'temG' : ''}"><i>${y.ok ? '✓' : y.sinal}</i><p><b>${y.txt}</b><small>${y.tem} de ${y.meta}</small>${barra(y.tem, y.meta)}</p></li>`).join('')}</ul>${dip || !todos ? '' : '<p class="miudo">Os capítulos já estão prontos. Falta o objetivo, sem prazo. A história continua enquanto isso.</p>'}</div>
    <p class="miudo">${q.dip.length} de ${caps.length} diplomas. Com ${BONUS[0]}, a equipe ajuda uma vez a mais em cada caso. Com ${BONUS[1]}, outra.</p>`;
}
export const noJornal = (r) => `${r.l.map((k) => `<div class="insignia diplJ">${emblema(k + 1, 2, { ouro: true, px: 56 })}<span><b>Formatura! Diploma ${FAMILIAS[k + 1][1]} ${FAMILIAS[k + 1][0]}.</b> ${FAMILIAS[k + 1][2]} Está em Troféus, na gaveta Patentes.</span></div>`).join('')}${r.subiu && r.subiu.f ? `<div class="insignia diplJ">${emblema(r.subiu.f, r.subiu.g, { px: 56 })}<span><b>Patente nova: ${nome(r.subiu)}.</b> ${FAMILIAS[r.subiu.f][2]}</span></div>` : ''}`;
