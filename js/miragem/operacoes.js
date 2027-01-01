// Operações: o que há para conseguir além de prender alguém. São três ciclos, um dentro do outro.
//   uma temporada     a base da quadrilha naquela região. Cada capítulo resolvido dá um fio; quatro fios apontam uma cidade só
//   duas temporadas   a cada duas bases, um cofre. Dentro, uma página do plano e uma hora a mais em todo caso da história
//   o jogo inteiro    com os seis cofres abertos, o Quartel-General da Miragem
// Só aparece um objetivo por vez. Não há data nem perda: errar custa uma estrela daquela etapa, e nunca a última.
// Mora só na carreira de quem joga (`carreira.ops`), fora das partidas. Ajuste: `ops`.
import { CAPITULOS, TEMPORADAS, arruma } from './campanha.js?v=d7ba46c3';
import { REGIOES, cidadesDe } from './mundo.js?v=d7ba46c3';
import { LUGAR, noLugar } from './imaginario.js?v=d7ba46c3';
import { dados } from './caso.js?v=d7ba46c3';
import { FRONTEIRAS, TERRA, ponto } from '../dados/mapa.js?v=d7ba46c3';
import { MEDALHAS, novas } from './memoria.js?v=d7ba46c3';
import { ELENCO } from './arte.js?v=d7ba46c3';
import { retrato } from '../cenario.js?v=d7ba46c3';
import { seq } from '../util.js?v=d7ba46c3';
import * as C from './charadas.js?v=d7ba46c3';

export const FIOS = 4, BASES = [ // [esconderijo, o que havia dentro, o que isso conta, desenho, cor, charada da porta]
  ['numa fábrica de empanadas que nunca vendeu uma', 'trezentas perucas penteadas e um secador', 'Cada peruca tem etiqueta: “lavar em casa”. Casa, pelo jeito, é outro lugar.', '💇', '#8a5fa8', 'br'],
  ['debaixo do palco de um salão de dança', 'um mapa-múndi com um alfinete faltando', 'O furo do alfinete está lá, mas alguém passou café por cima. De propósito.', '📍', '#c8703f', 'mx'],
  ['dentro de um carro alegórico estacionado', 'uma conta de luz de zero reais', 'Trinta anos de contas, todas zeradas. Alguém paga sem saber.', '💡', '#3f8f7a', 'pt'],
  ['no sótão de um chaveiro, atrás das chaves', 'três crachás de visitante da nossa Agência', 'Visitante, sim. Em três dias diferentes. E assinaram a lista com letra bonita.', '🎫', '#4b6fb0', 'gb'],
  ['numa caravana que nunca saiu do lugar', 'uma xícara com o nosso logotipo', 'A Cacau procura esta xícara desde o primeiro dia de trabalho.', '☕', '#c98f2c', 'eg'],
  ['num barco a remo com ar-condicionado', 'a ata de uma reunião secreta', 'Está escrito: “Pisar de leve. Eles andam logo ali em cima.” Em cima de quê?', '📜', '#2f7f9c', 'ru'],
  ['num aquário sem peixe, atrás da pedra', 'um relógio de ponto com o nosso horário', 'Eles entram às nove e dez. É quando a nossa recepção vai buscar pão.', '🕘', '#4f8fb0', 'jp'],
  ['numa barraca de pastel que só tem de vento', 'um pé de chinelo do Comissário', 'Ele jura que perdeu no corredor da garagem. Ninguém acreditou, na época.', '🩴', '#d98a2c', 'gr'],
  ['numa loja de tapetes, debaixo do terceiro', 'a planta de um elevador', 'Um elevador comum, igual ao nosso. Com um botão a mais.', '🛗', '#a0485c', 'cn'],
  ['dentro da própria prisão, numa cela com porta dos fundos', 'um molho de chaves com etiqueta', 'Cozinha, sala, cinema e uma só com um pontinho: “a de cima”.', '🗝️', '#5f6f8a', 'us'],
  ['numa sala de aula sem aluno nenhum', 'uma lousa cheia de desculpas', '“Foi o encanamento.” “Foi o gato.” “Foi o prédio assentando.” Já disseram essas três para nós.', '🧹', '#3f7f5a', 'za'],
  ['no armário de vassouras de uma maravilha do mundo', 'um convite com o seu nome', '“Quando achar os seis cofres, desça.” Não diz como. Diz só: desça.', '💌', '#b0485f', 'in'],
];
const PLANO = [
  'Página 1. A casa grande fica na mesma cidade desde o primeiro dia. Nunca mudamos, e nunca ninguém perguntou.', 'Página 2. Não usar o elevador entre oito e nove da manhã. É a hora em que <em>eles</em> chegam.', 'Página 3. O café deles é melhor. Pegar um pouco por dia, pelo cano, sem exagero.',
  'Página 4. Se a luz cair, esperar. Quem liga para reclamar é sempre o vizinho de cima.', 'Página 5. Se a Íris deixar cair um lápis e ele passar pela fresta, não devolver. Da última vez, quase descobriram.', 'Página 6. O botão certo não tem número. É aquele que todo mundo acha que está quebrado.',
];
export const FINAL = ['O elevador da Agência tem nove botões. O décimo, sem número, estava com um papel colado: “quebrado”. A letra era bonita demais.', 'Você apertou. Desceu. A porta abriu num salão com tapete, cinema, trezentas perucas e um cheiro bom de café. O nosso café.', 'O Quartel-General da Miragem fica embaixo do nosso. Sempre ficou.', 'Na mesa, um bolo de cenoura ainda morno e um bilhete: “Demorou. Fiz três bolos esta semana por sua causa. Sirva-se, e apague a luz ao sair. Ah, não: vocês é que pagam. M.”', 'A Íris desceu atrás de você, olhou tudo em silêncio e achou, no canto, dezessete lápis.'];

// ---------- o estado ----------
const NOVA = `${Date.now()}${Math.random()}`.slice(0, 22); // até o primeiro toque, o mesmo mistério em todas as telas
const S0 = () => ({ s: NOVA, bases: [], cofres: [], fim: false, err: 0, passo: 0, risca: [] });
export const de = (car) => ({ ...S0(), ...(car.ops || {}) });
const resolvidos = (car, t) => CAPITULOS.filter((c) => c.temp === t && car.est[c.id]).length;
// o objetivo de agora: um só
export function agora(car) {
  const o = de(car), nb = o.bases.length, nc = o.cofres.length; if (o.fim) return { tipo: 'fim' };
  if (nc < Math.floor(nb / 2)) return { tipo: 'cofre', k: nc }; if (nb < BASES.length) { const fios = Math.min(FIOS, resolvidos(car, nb) + Math.max(0, (car.conta.fio || 0) - (o.fioU || 0))); return { tipo: 'base', k: nb, fios, passo: o.passo || 0, cedo: !resolvidos(car, nb) && !fios }; }
  return { tipo: 'qg', k: o.passo || 0 };
}
export const pronto = (car) => { const a = agora(car); return a.tipo === 'cofre' || a.tipo === 'qg' || (a.tipo === 'base' && a.fios >= FIOS); };
export const comecou = (car) => car.casos > 0 || !!car.ops?.bases?.length;
export const abre = (ctx) => { const car = arruma(ctx.guarda.ler('miragem-carreira')); if (!car.ops) { car.ops = de(car); ctx.guarda.por('miragem-carreira', car); } };
export const regalia = (car) => de(car).cofres.length; // horas a mais em cada caso da história

// ---------- achar a base: seis cidades, quatro fios ----------
const DIR = (a, b) => b[0] - a[0], sul = (x) => x.c[1] < 0;
const FIO = { // [texto, serve?], x é a resposta e l as seis cidades
  norte: (x, l, R) => { const y = R.um(l.filter((z) => z !== x && Math.abs(z.c[1] - x.c[1]) > 2.5)); return y && [`Fica mais ao ${x.c[1] > y.c[1] ? 'norte' : 'sul'} do que ${y.nome}.`, (z) => z !== y && (z.c[1] > y.c[1]) === (x.c[1] > y.c[1])]; },
  leste: (x, l, R) => { const y = R.um(l.filter((z) => z !== x && Math.abs(DIR(z.c, x.c)) > 3.5)); return y && [`Fica mais para o ${x.c[0] > y.c[0] ? 'leste' : 'oeste'} do que ${y.nome}.`, (z) => z !== y && (z.c[0] > y.c[0]) === (x.c[0] > y.c[0])]; },
  hemis: (x) => [`Fica ${sul(x) ? 'abaixo' : 'acima'} da linha do equador.`, (z) => sul(z) === sul(x)],
  letras: (x, l, R) => { const n = (z) => z.nome.replace(/[ -]/g, '').length, k = n(x) + R.um([-1, 1]); return n(x) > k ? [`O nome tem mais de ${k} letras.`, (z) => n(z) > k] : [`O nome tem menos de ${k} letras.`, (z) => n(z) < k]; },
  vogal: (x) => { const v = (z) => /^[aeiou]/i.test(z.nome.normalize('NFD')); return [`O nome começa com ${v(x) ? 'vogal' : 'consoante'}.`, (z) => v(z) === v(x)]; },
  fim: (x) => { const f = (z) => z.nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').at(-1).toLowerCase(); return [`A última letra do nome é ${f(x).toUpperCase()}.`, (z) => f(z) === f(x)]; },
  moeda: (x, l, R) => { const y = R.um(l.filter((z) => z.moeda !== x.moeda)); return y && [`O recibo do aluguel não está em ${y.moeda}.`, (z) => z.moeda !== y.moeda]; },
  lingua: (x, l, R) => { const y = R.um(l.filter((z) => z.lingua !== x.lingua)); return y && [`O vizinho não fala ${y.lingua}.`, (z) => z.lingua !== y.lingua]; },
  palavra: (x) => { const d = (z) => / /.test(z.nome); return [`O nome tem ${d(x) ? 'mais de uma palavra' : 'uma palavra só'}.`, (z) => d(z) === d(x)]; },
};
export function mapaDaBase(s, k) {
  const r = TEMPORADAS[k].regiao, R = dados(`${s}b${k}`), dentro = !!REGIOES[r].dentro, usa = Object.keys(FIO).filter((f) => !dentro || !['moeda', 'lingua', 'hemis'].includes(f));
  for (;;) { const l = []; for (const x of R.mistura(cidadesDe(r))) if (l.length < 6 && !x.imag && l.every((y) => Math.hypot(y.c[0] - x.c[0], y.c[1] - x.c[1]) > (dentro ? 3 : 6) && (dentro || y.pais !== x.pais))) l.push(x); if (l.length < 6) continue;
    const x = l[0], fios = []; let sobra = [...l]; for (const f of R.mistura([...usa, ...usa])) { if (fios.length === FIOS) break; const g = FIO[f](x, l, R); if (!g || fios.some(([t]) => t === g[0])) continue; const fica = sobra.filter(g[1]), falta = FIOS - fios.length - 1; if (fica.length === sobra.length || (falta ? fica.length < 1 + falta : fica.length !== 1)) continue; fios.push(g); sobra = fica; }
    if (fios.length === FIOS && sobra.length === 1) return { cid: x.id, op: R.mistura(l).map((y) => y.id), fios: fios.map(([t]) => t), serve: fios.map(([, f]) => l.filter((y) => f(y)).map((y) => y.id)) }; }
}
export const porta = (s, k) => C.nova(BASES[k][5], dados(`${s}p${k}`), k < 3 ? 1 : k < 8 ? 2 : 3);
// ---------- o cofre: três ou quatro algarismos, e as tentativas de quem não conseguiu abrir ----------
export const compara = (a, b) => { const certo = a.filter((x, i) => x === b[i]).length; return [certo, a.filter((x) => b.includes(x)).length - certo]; };
const todosN = (n) => { let l = [[]]; for (let i = 0; i < n; i++) l = l.flatMap((x) => seq(9).map((q) => q + 1).filter((q) => !x.includes(q)).map((q) => [...x, q])); return l; };
export const combinam = (n, pistas) => todosN(n).filter((x) => pistas.every(([t, r]) => { const c = compara(t, x); return c[0] === r[0] && c[1] === r[1]; }));
export function cofre(s, k) {
  const n = k < 4 ? 3 : 4, R = dados(`${s}c${k}`), todos = todosN(n); for (;;) { const certa = R.um(todos), pistas = []; let sobra = todos; for (const t of R.mistura(todos).slice(0, 60)) { if (sobra.length === 1 || pistas.length === (n === 3 ? 4 : 5)) break; const r = compara(t, certa); if (r[0] === n || (pistas.length < 2 && r[0] + r[1] === n)) continue; const f = sobra.filter((x) => { const c = compara(t, x); return c[0] === r[0] && c[1] === r[1]; }); if (f.length < sobra.length * 0.45) { pistas.push([t, r]); sobra = f; } } if (sobra.length === 1) return { n, pistas, certa }; }
}
// ---------- o Quartel-General: quatro portas ----------
export const PORTAS = 4;
export const portaQG = (s, i) => { const R = dados(`${s}q`), l = R.mistura(Object.keys(C.CHARADAS)).slice(0, PORTAS); return C.nova(l[i], dados(`${s}q${i}`), i < 2 ? 2 : 3); };

// ---------- desenhos ----------
function mapinha(l, fora) {
  const P = l.map((x) => ponto(...LUGAR[x].c)), xs = P.map((q) => q[0]), ys = P.map((q) => q[1]); let w = Math.max(90, (Math.max(...xs) - Math.min(...xs)) * 1.45 + 40), h = Math.max(45, (Math.max(...ys) - Math.min(...ys)) * 1.35 + 26); if (w / h < 1.9) w = h * 1.9; else h = w / 1.9; if (w > 1000) { w = 1000; h = 526; } const x0 = Math.max(0, Math.min(1000 - w, (Math.min(...xs) + Math.max(...xs)) / 2 - w / 2)), y0 = Math.max(-10, Math.min(510 - h, (Math.min(...ys) + Math.max(...ys)) / 2 - h / 2)), e = w / 1000, feitos = P.map((q) => [q[0] - 14 * e, q[1] - 14 * e, 28 * e, 28 * e]), bate = (a) => feitos.some((b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3]);
  const nome = (q, t) => { const L = t.length * 17 * e, H = 32 * e, cx = ([x, y, an]) => [an === 'start' ? x : an === 'end' ? x - L : x - L / 2, y - 26 * e, L, H], op = [[q[0] + 18 * e, q[1] + 10 * e, 'start'], [q[0] - 18 * e, q[1] + 10 * e, 'end'], [q[0], q[1] - 22 * e, 'middle'], [q[0], q[1] + 42 * e, 'middle']], bom = op.find((o) => { const b = cx(o); return b[0] > x0 && b[0] + L < x0 + w && !bate(b); }) || op[(q[0] - x0) / w > 0.6 ? 1 : 0]; feitos.push(cx(bom)); return `x="${bom[0].toFixed(1)}" y="${bom[1].toFixed(1)}" text-anchor="${bom[2]}"`; };
  return `<svg class="mapaR mapaO" viewBox="${x0.toFixed(1)} ${y0.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" role="img" aria-label="Mapa com as seis cidades"><path class="terra" d="${TERRA}"/><path class="front" d="${FRONTEIRAS}" stroke-width="${1.1 * e}"/>${y0 < 262 && y0 + h > 262 ? `<path d="M0 262H1000" stroke="rgba(60,40,90,.35)" stroke-width="${2 * e}" stroke-dasharray="${8 * e} ${8 * e}"/>` : ''}${P.map((q, i) => `<g class="${fora.includes(l[i]) ? 'foraO' : ''}"><circle class="destM" cx="${q[0]}" cy="${q[1]}" r="${12 * e}" stroke-width="${4 * e}"/><text ${nome(q, LUGAR[l[i]].nome)} font-size="${30 * e}" stroke-width="${7 * e}">${LUGAR[l[i]].nome}</text></g>`).join('')}</svg>`;
}
const quarto = ([, , , ic, cor], cid) => `<svg class="quartoO" viewBox="0 0 360 180" role="img" aria-label="Dentro da base"><rect width="360" height="180" fill="${cor}"/><path d="M0 128H360V180H0z" fill="rgba(30,15,30,.35)"/><path d="M0 128l60-20H300l60 20z" fill="rgba(30,15,30,.2)"/><path d="M180 0v26" stroke="#2b2338" stroke-width="3"/><path d="M158 44q0-20 22-20t22 20z" fill="#f2c94c"/><path d="M158 44L96 180H264L202 44z" fill="#fff3c4" opacity=".28"/><g transform="translate(28 46)"><rect width="74" height="62" rx="3" fill="#fffaf0"/><path d="M8 14h40M8 24h52M8 34h30M8 44h46" stroke="#a99fb8" stroke-width="3"/><circle cx="62" cy="10" r="4" fill="#d9402f"/></g><g transform="translate(262 40)"><rect width="66" height="70" rx="3" fill="#6b4636"/><path d="M4 22h58M4 46h58" stroke="#3f2a22" stroke-width="3"/>${seq(9).map((i) => `<rect x="${6 + (i % 5) * 11}" y="${i < 5 ? 5 : 28}" width="8" height="${15 - (i % 3) * 2}" fill="${['#e4576b', '#4b86b8', '#f2c94c', '#4f9a7a'][i % 4]}"/>`).join('')}</g><path d="M110 150h140l-12-30H122z" fill="#8a5a3c"/><path d="M118 150h8v24h-8zM234 150h8v24h-8z" fill="#5f3f2c"/><text x="180" y="138" font-size="40" text-anchor="middle">${ic}</text><text x="180" y="172" font-size="12" font-weight="700" text-anchor="middle" fill="#fffaf0">${LUGAR[cid].nome}</text></svg>`;
const est = (n) => `<span class="estrelas" aria-label="${n} de 3 estrelas">${[0, 1, 2].map((i) => `<i class="${i < n ? 'tem' : ''}">★</i>`).join('')}</span>`, nota = (err) => Math.max(1, 3 - Math.ceil(err / 2));
const regiaoDe = (k) => { const n = REGIOES[TEMPORADAS[k].regiao].nome; return `${n}${TEMPORADAS.slice(0, k).some((t) => t.regiao === TEMPORADAS[k].regiao) ? ', outra vez' : ''}`; };

// ---------- a sala ----------
export function sala(car, joga, L) {
  const o = de(car), a = agora(car), feitas = o.bases.length + o.cofres.length, pe = '<small>Sem relógio. Errar só tira estrela, e nunca a última.</small>';
  const corpo = {
    base: () => { const B = BASES[a.k]; if (a.cedo) return `<p>Nenhum fio por enquanto. Resolva um capítulo da temporada ${a.k + 1}, <b>${TEMPORADAS[a.k].nome}</b>, e volte aqui.</p>`;
      if (o.passo === 2) { const cid = mapaDaBase(o.s, a.k).cid; return `${quarto(B, cid)}<p>A base ficava ${noLugar.em(LUGAR[cid], 'b')}, ${B[0]}. Lá dentro havia <b>${B[1]}</b>.</p><p>${B[2]}</p>${joga ? '<p class="linha"><button class="bt grande" data-a="opFecha" data-k="opfecha">Guardar a prova</button></p>' : ''}`; }
      if (o.passo === 1) { const d = C.mostra(porta(o.s, a.k)); return `<p class="certo">Achou! É ${noLugar.em(LUGAR[mapaDaBase(o.s, a.k).cid], 'b')}, ${B[0]}. Falta abrir a porta.</p>${C.pagina(d, L, { joga, id: `b${a.k}`, env: (r) => `data-a="opPorta" data-x="${encodeURIComponent(JSON.stringify(r))}"`, pe, cab: L.opErro ? '<p class="erroC">A porta nem se mexeu. Olhe de novo, com calma.</p>' : '' })}`; }
      const M = mapaDaBase(o.s, a.k); return `${mapinha(M.op, o.risca)}<ol class="fiosO">${seq(FIOS).map((i) => `<li class="${i < a.fios ? '' : 'faltaO'}"><i>🧵</i>${i < a.fios ? M.fios[i] : 'Mais um caso resolvido, e este fio aparece.'}</li>`).join('')}</ol><p class="miudo">${a.fios < FIOS ? 'Cada capítulo desta temporada dá um fio. Charada de escola parceira, resolvida sem ajuda, também. Com menos de quatro, dá para arriscar.' : 'Os quatro fios juntos só combinam com uma cidade.'} Toque em ✕ para riscar.</p><div class="opO">${M.op.map((x) => { const y = LUGAR[x], fora = o.risca.includes(x); return `<div class="${fora ? 'foraO' : ''}"><button data-k="opc${x}" ${joga && !fora ? `data-a="opCid" data-x="${x}"` : 'disabled'} aria-pressed="${L.opCid === x}"><b>${y.nome}</b><small>${REGIOES[TEMPORADAS[a.k].regiao].dentro ? y.estado : `${y.moeda}, ${y.lingua}`}</small></button><button class="xO" data-k="opx${x}" data-a="opRisca" data-x="${x}" aria-label="${fora ? 'Voltar com' : 'Riscar'} ${y.nome}">${fora ? '↺' : '✕'}</button></div>`; }).join('')}</div>${L.opErro ? `<p class="erroC">${L.opErro}</p>` : ''}<p class="saiD">${joga && L.opCid && !o.risca.includes(L.opCid) ? `<button class="bt" data-a="opVai" data-k="opvai">A base fica ${noLugar.em(LUGAR[L.opCid])}</button>` : ''}${o.risca.length ? '<button class="discreto" data-a="opLimpa" data-k="oplimpa">Limpar tudo</button>' : ''}${pe}</p>`; },
    cofre: () => { const c = cofre(o.s, a.k), d = L.opN || []; return `<p>As duas últimas bases tinham, cada uma, metade da chave deste cofre. Falta a senha: ${c.n === 3 ? 'três' : 'quatro'} algarismos diferentes, de 1 a 9. Alguém já tentou, e anotou tudo:</p><ul class="senhasO">${c.pistas.map(([t, r]) => `<li><b>${t.join(' ')}</b><span>${r[0] + r[1] ? [r[0] && `${r[0]} ${r[0] > 1 ? 'certos no lugar certo' : 'certo no lugar certo'}`, r[1] && `${r[1]} ${r[1] > 1 ? 'certos no lugar errado' : 'certo no lugar errado'}`].filter(Boolean).join(', ') : 'nenhum certo'}</span></li>`).join('')}</ul><div class="visorO">${seq(c.n).map((i) => `<i>${d[i] || ''}</i>`).join('')}</div><div class="opCh q9">${seq(9).map((i) => `<button data-k="opn${i}" data-a="opNum" data-x="${i + 1}" ${!joga || d.includes(i + 1) || d.length === c.n ? 'disabled' : ''}>${i + 1}</button>`).join('')}</div>${L.opErro ? `<p class="erroC">${L.opErro}</p>` : ''}<p class="saiD">${d.length === c.n && joga ? '<button class="bt" data-a="opAbre" data-k="opabre">Girar</button>' : ''}${d.length ? '<button class="discreto" data-a="opLimpa" data-k="oplimpa">Limpar tudo</button>' : ''}${pe}</p>`; },
    qg: () => `<p>${a.k ? `Porta ${a.k + 1} de ${PORTAS}. Dá para parar e voltar outro dia: o que já abriu fica aberto.` : 'As seis páginas do plano dizem a mesma coisa: desça. No fundo do corredor há quatro portas, uma atrás da outra.'}</p>${C.pagina(C.mostra(portaQG(o.s, a.k)), L, { joga, id: `q${a.k}`, env: (r) => `data-a="opPorta" data-x="${encodeURIComponent(JSON.stringify(r))}"`, pe, cab: L.opErro ? '<p class="erroC">Ainda não. A porta fez cara de pouco caso.</p>' : '' })}`,
    fim: () => `<div class="finalO">${FINAL.map((x) => `<p>${x}</p>`).join('')}</div><div class="balao">${retrato(ELENCO.iris)}<p><b>Íris Valença</b>“Trinta anos procurando no mundo inteiro. Estava debaixo do meu pé. Passe um pedaço desse bolo.”</p></div>`,
  }[a.tipo]();
  const titulo = { base: a.tipo === 'base' && `Achar a base: ${regiaoDe(a.k)}`, cofre: `Abrir o cofre ${a.k + 1} de 6`, qg: 'O Quartel-General da Miragem', fim: 'Operação encerrada' }[a.tipo];
  return `<section class="papel opsQ" style="--cor:var(--t4)"><h3>${titulo}</h3><div class="cicloO" role="group" aria-label="Andamento"><p><b>${o.bases.length} de ${BASES.length}</b>bases, uma por temporada</p><p><b>${o.cofres.length} de 6</b>cofres, um a cada duas</p><p><b>${o.fim ? '✓' : '?'}</b>o Quartel-General</p></div>${corpo}</section>
    ${feitas ? `<section class="papel opsQ"><h3>O que já se sabe</h3>${o.cofres.length ? `<div class="planoO">${PLANO.slice(0, o.cofres.length).map((x) => `<p>${x}</p>`).join('')}</div><p class="miudo">O que estava nos cofres deixou a Agência mais rápida: ${o.cofres.length} hora${o.cofres.length > 1 ? 's' : ''} a mais em todo caso da história.</p>` : ''}<ul class="provasO">${o.bases.map((b, k) => `<li><i>${BASES[k][3]}</i><p><b>${BASES[k][1][0].toUpperCase()}${BASES[k][1].slice(1)}</b><small>${LUGAR[b.cid]?.nome || ''}, ${BASES[k][0]}</small></p>${est(b.e)}</li>`).join('')}</ul></section>` : ''}`;
}
// uma linha no Quartel, quando há o que fazer
export const aviso = (car) => { const a = agora(car); return a.tipo === 'fim' || a.cedo ? '' : `<button class="avisoS avisoO" data-a="sala" data-x="operacoes" data-k="avisoO"><i>${{ base: '🧵', cofre: '🔐', qg: '🛗' }[a.tipo]}</i><span><b>${a.tipo === 'base' ? (a.passo ? 'A base foi achada' : a.fios >= FIOS ? 'Já dá para achar a base' : `Base da quadrilha: ${a.fios} de ${FIOS} fios`) : a.tipo === 'cofre' ? 'Um cofre para abrir' : 'O Quartel-General da Miragem'}</b><small>${a.tipo === 'base' ? regiaoDe(a.k) : a.tipo === 'cofre' ? 'As duas metades da chave já estão aqui.' : 'Falta descer.'}</small></span></button>`; };
// o jornal conta quando um caso trouxe um fio novo. `antes` é o que `agora` dizia
export const fioNovo = (antes, car) => { const a = agora(car); return antes?.tipo === 'base' && a.tipo === 'base' && a.k === antes.k && a.fios > antes.fios ? { k: a.k, n: a.fios } : null; };
export const noJornal = (f) => `<p class="insignia"><i>🧵</i><span><b>${f.n >= FIOS ? 'O quarto fio!' : 'Um fio novo.'}</b> ${f.n >= FIOS ? 'Já dá para achar a base da quadrilha' : `Faltam ${FIOS - f.n} para achar a base da quadrilha`}: ${regiaoDe(f.k)}. Está em Operações, no Quartel-General.</span></p>`;

// ---------- o que os toques fazem ----------
const grava = (ctx, f) => { const car = arruma(ctx.guarda.ler('miragem-carreira')), o = de(car); f(o, car); car.ops = o; const m = novas(car); car.medalhas = [...car.medalhas, ...m]; ctx.guarda.por('miragem-carreira', car); if (m.length) ctx.avisar(`Medalha nova: ${m.map((id) => MEDALHAS.find(([x]) => x === id)[2]).join(', ')}.`); ctx.redesenhar(); };
const limpo = (L) => { L.opErro = L.opCid = null; L.opN = []; L.ch = {}; L.chK = null; };
export const acoes = {
  opCid(ctx, x) { ctx.local.opCid = ctx.local.opCid === x ? null : x; ctx.local.opErro = null; ctx.redesenhar(); },
  opRisca(ctx, x) { grava(ctx, (o) => { o.risca = o.risca.includes(x) ? o.risca.filter((y) => y !== x) : [...o.risca, x]; }); },
  opLimpa(ctx) { const L = ctx.local; L.opN = []; L.opErro = null; grava(ctx, (o) => { o.risca = []; }); },
  opVai(ctx) { const L = ctx.local, x = L.opCid; grava(ctx, (o, car) => { const a = agora(car), M = mapaDaBase(o.s, a.k); if (a.tipo !== 'base' || o.passo || !M.op.includes(x)) return; if (x === M.cid) { limpo(L); o.passo = 1; o.risca = []; ctx.efeito('pista'); } else { o.err++; o.risca = [...new Set([...o.risca, x])]; L.opErro = `${LUGAR[x].nome}? Era uma padaria. O pão estava ótimo, e a base não era lá.`; L.opCid = null; ctx.efeito('erro'); } }); },
  opPorta(ctx, x) { const L = ctx.local; let r; try { r = JSON.parse(decodeURIComponent(x)); } catch { return; } grava(ctx, (o, car) => { const a = agora(car), d = a.tipo === 'qg' ? portaQG(o.s, a.k) : a.tipo === 'base' && o.passo === 1 ? porta(o.s, a.k) : null; if (!d) return; if (!C.certo(d, r)) { o.err++; L.opErro = true; ctx.efeito('erro'); return; } car.char[d.k] = (car.char[d.k] || 0) + 1; limpo(L); ctx.efeito('pista'); if (a.tipo === 'base') o.passo = 2; else { o.passo = (o.passo || 0) + 1; if (o.passo >= PORTAS) { o.fim = true; o.passo = 0; } } }); },
  opFecha(ctx) { limpo(ctx.local); grava(ctx, (o, car) => { const a = agora(car); if (a.tipo !== 'base' || o.passo !== 2) return; o.bases = [...o.bases, { cid: mapaDaBase(o.s, a.k).cid, e: nota(o.err) }]; o.passo = 0; o.err = 0; o.risca = []; o.fioU = car.conta.fio || 0; }); },
  opNum(ctx, x) { const L = ctx.local; L.opErro = null; L.opN = [...(L.opN || []), +x].slice(0, 4); ctx.redesenhar(); },
  opAbre(ctx) { const L = ctx.local, d = L.opN || []; grava(ctx, (o, car) => { const a = agora(car); if (a.tipo !== 'cofre') return; const c = cofre(o.s, a.k); if (d.join() === c.certa.join()) { o.cofres = [...o.cofres, { e: nota(o.err) }]; o.err = 0; limpo(L); ctx.efeito('pista'); } else { o.err++; L.opN = []; L.opErro = 'O cofre nem piscou. Confira a senha com cada uma das tentativas.'; ctx.efeito('erro'); } }); },
};
