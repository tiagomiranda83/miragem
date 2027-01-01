// A última tentativa: às vezes, quem foi preso se solta no caminho da viatura, e a pessoa tem um lance para impedir.
// A resposta é uma só e está na tela. Acertou, o filme é da recaptura. Errou, a pessoa escapa, mas a peça já está a
// salvo, o caso continua resolvido, com as mesmas estrelas, e o nome volta para a lista de suspeitos.
// Ninguém da Justiça falha aqui: a escapada é sempre no meio da rua, com fumaça, tinta branca ou três malas iguais.
import { GANGUE, TRACOS } from './caso.js?v=d7ba46c3';
import { ficha } from './tracos.js?v=d7ba46c3';
import { retrato } from '../cenario.js?v=d7ba46c3';
import { jm, seq } from '../util.js?v=d7ba46c3';
import { B, C, D, O, Q, T, ator, claquete, poe, povo } from './estudio.js?v=d7ba46c3';
import { primeiro } from './bilheteria.js?v=d7ba46c3';

const X = '#2b2338', P = '#fffaf0', CZ = '#d8d3c8', CE = '#b4aea2';
const svg = (s, vb = '0 0 120 150') => `<svg viewBox="${vb}" aria-hidden="true">${s}</svg>`;
// ---------- as estátuas ----------
const RELIQUIA = [['uma lira', T('M78 62q-6 26 8 30 14-4 8-30M82 66v22M86 66v24M90 66v22', CE, 3)], ['uma espada', T('M88 44V98', CE, 5) + T('M80 84h16', CE, 5)], ['um escudo', O(86, 82, 17, CE) + O(86, 82, 7, CZ)], ['um pergaminho', B(76, 66, 20, 30, CE, 3) + T('M80 74h12M80 82h12', CZ, 2)], ['uma ânfora', D('M78 62h16q-3 6 3 12 5 14-11 26-16-12-11-26 6-6 3-12z', CE)], ['uma tocha', T('M86 98V70', CE, 6) + D('M86 42q12 14 0 28-12-14 0-28z', CE)]];
const MODERNO = [['óculos escuros', B(45, 29, 13, 9, X, 3) + B(62, 29, 13, 9, X, 3) + T('M58 32h4', X, 3)], ['fones de ouvido', T('M42 36q-2-24 18-24t18 24', X, 5) + B(36, 30, 9, 15, '#6fdcc0', 4) + B(75, 30, 9, 15, '#6fdcc0', 4)], ['um relógio de pulso', B(24, 78, 13, 9, X, 2) + O(30.5, 82.500, 5, '#6fdcc0')], ['um tênis', D('M58 120h26q12 3 12 16H58z', '#e4332b') + B(58, 133, 38, 5, P, 2) + T('M68 122l6 4M75 121l6 4', P, 2.500)], ['uma bola de chiclete', O(66, 47, 9, '#f7a8c4') + O(63, 44, 2.500, P)], ['um crachá', T('M50 58L60 78 70 58', '#4b86b8', 2.500) + B(53, 78, 15, 19, P, 2, 'stroke="#4b86b8" stroke-width="2"') + B(56, 82, 9, 6, '#4b86b8')]];
const estatua = ({ r, m, j }) => svg(B(18, 136, 84, 14, '#a59c92', 2) + D('M40 60q20-10 40 0l6 42q-4 6-8 2l2 32H40l2-32q-4 4-8-2z', CZ) + D('M60 55q10 0 20 5l6 42q-4 6-8 2l2 32H60z', CE, 'opacity=".55"') + T('M40 64q-12 8-10 22', CZ, 9) + T('M80 64q10 6 8 16', CZ, 9) + O(60, 34, 18, CZ) + D(j % 2 ? 'M42 32q0-20 18-20t18 20q-8-8-18-8t-18 8z' : 'M41 36q-4-26 19-26t19 26q4 10-2 14-2-20-17-20T43 50q-6-4-2-14z', CE) + O(54, 35, 2, '#8d877b') + O(66, 35, 2, '#8d877b') + T('M55 43q5 2 10 0', '#8d877b', 2) + RELIQUIA[r][1] + (m !== undefined ? MODERNO[m][1] : ''));
// ---------- as saídas ----------
const ROTAS = {
  canal: ['Canal', 'só água, sem calçada', B(0, 60, 120, 90, '#3f8fb0') + T('M0 84q10-8 20 0t20 0 20 0 20 0 20 0 20 0M0 112q10-8 20 0t20 0 20 0 20 0 20 0 20 0', '#bfe3ee', 4) + B(0, 50, 120, 12, '#a59c92')],
  terraco: ['Terraço', 'aberto, alto e com vento', B(0, 0, 120, 150, '#a9d8ee') + Q(34, 36, 22, 8, P) + Q(88, 58, 18, 7, P) + B(0, 112, 120, 38, '#b8663c') + T('M0 104H120M20 104v10M60 104v10M100 104v10', '#8a5230', 4)],
  lama: ['Estrada de terra', 'lama até o joelho', B(0, 50, 120, 100, '#8a6a4a') + D('M0 90q30-16 60 0t60 0v60H0z', '#6b4f36') + Q(34, 118, 20, 7, '#4f3a28') + Q(88, 132, 22, 7, '#4f3a28')],
  ciclo: ['Ciclovia', 'só passa quem pedala', B(0, 50, 120, 100, '#7d8794') + B(34, 50, 52, 100, '#d8574a') + `<circle cx="48" cy="104" r="9" fill="none" stroke="${P}" stroke-width="3"/><circle cx="72" cy="104" r="9" fill="none" stroke="${P}" stroke-width="3"/>` + T('M48 104l8-16h10l6 16M56 88l8 16', P, 3)],
  ladeira: ['Ladeira', 'lisa, comprida e encerada', B(0, 50, 120, 100, '#cfd6df') + D('M0 60L120 132V150H0z', '#8fb4c6') + T('M14 78L108 134M34 74L112 120', P, 3)],
  avenida: ['Avenida', 'larga, com posto de gasolina', B(0, 50, 120, 100, '#5f6272') + T('M10 100h20M50 100h20M90 100h20', '#ffd54a', 5) + B(84, 20, 22, 34, '#e4433b', 3) + B(88, 25, 14, 9, P, 1)],
  calcada: ['Calçada', 'plana, com rampa na esquina', B(0, 50, 120, 100, '#cfc6b8') + T('M0 80H120M0 112H120M30 50V150M74 50V150', '#a59c92', 2.500)],
  escadaria: ['Escadaria', 'cento e vinte degraus', B(0, 50, 120, 100, '#a59c92') + seq(6).map((i) => B(0, 54 + i * 16, 120 - i * 14, 8, '#e0d8cc')).join('')],
  tunel: ['Túnel', 'baixinho, sem céu nenhum', B(0, 50, 120, 100, '#7d8794') + D('M26 150V104a34 34 0 0 1 68 0v46z', '#171225')],
};
// de cada veículo: a única saída que serve e as que não servem de jeito nenhum
const SAIDA = { caiaque: ['canal', ['avenida', 'escadaria', 'ladeira', 'tunel']], balão: ['terraco', ['tunel', 'canal', 'escadaria']], trator: ['lama', ['canal', 'terraco', 'escadaria']], bicicleta: ['ciclo', ['canal', 'terraco', 'lama']], patins: ['ladeira', ['canal', 'terraco', 'lama', 'escadaria']], moto: ['avenida', ['canal', 'terraco', 'escadaria']], conversível: ['avenida', ['canal', 'terraco', 'escadaria', 'lama']], patinete: ['calcada', ['canal', 'terraco', 'lama', 'escadaria']] };
// ---------- as pegadas ----------
const SOLA = {
  chinelo: ['sola lisa, com três furos', D('M-11-34Q0-44 11-34 15-6 9 30 0 40-9 30-15-6-11-34z', X) + O(0, -24, 3, P) + O(-7, 0, 3, P) + O(7, 0, 3, P)],
  bota: ['sola grossa, de travas', D('M-13-36Q0-46 13-36L14 2H-14zM-12 12h24v22q-12 8-24 0z', X) + T('M-10-28h20M-11-18h22M-11-8h22M-9 20h18M-9 28h18', P, 3)],
  salto: ['bico fino e um pontinho atrás', D('M-10-10Q-6-38 0-42 6-38 10-10 6 6-6 4-12 2-10-10z', X) + O(0, 30, 4.500, X)],
  'tênis trocado': ['uma sola de cada tipo', D('M-22-30q9-10 18 0 3 30-2 58-7 8-14 0-5-28-2-58z', X) + T('M-19-18l12 6M-19-6l12 6M-18 6l11 6', P, 2.500) + D('M4-30q9-10 18 0 3 30-2 58-7 8-14 0-5-28-2-58z', X) + O(13, -16, 4, P) + O(13, 2, 4, P) + O(13, 18, 3, P)],
  'sapato lustrado': ['sola lisa e salto quadrado', D('M-11-20Q-8-42 0-44 8-42 11-20 11 0 8 6H-8Q-11 0-11-20zM-9 14h18v20q-9 5-18 0z', X) + T('M-3-34q-4 8-4 18', P, 2.500)],
  pantufa: ['redonda e peluda, com orelhas', D('M-17-22Q-17-36-10-46-6-38-4-38H4Q6-38 10-46 17-36 17-22 20 10 12 32 0 42-12 32-20 10-17-22z', X) + seq(7).map((i) => T(`M${-15 + i * 5} ${[30, 35, 38, 39, 38, 35, 30][i]}v6`, X, 3)).join('') + O(0, -6, 7, P)],
  'sandália': ['sola com tiras atravessadas', D('M-11-34Q0-44 11-34 15-6 9 30 0 40-9 30-15-6-11-34z', X) + T('M-11-22L11-10M11-22L-11-10M-11 8h21M-9 18h18', P, 4)],
};
// ---------- as sombras ----------
const BICHO = { papagaio: ['algo no ombro, de bico curvo', poe(D('M0-30q14 0 14 16 0 14-8 22l-6 22-6-20q-12-10-8-26 4-14 14-14z', X) + D('M12-22q12 2 8 14l-10-4z', X), 84, 52)], tartaruga: ['um casco baixinho', poe(D('M-22 0Q-20-20 0-20T22 0z', X) + Q(28, -5, 7, 5, X) + T('M-12 0v5M12 0v5', X, 6), 90, 142)], cachorro: ['quatro patas e rabo para cima', poe(C.cachorro(), 92, 146, 0.72)], iguana: ['corpo comprido e crista', poe(D('M-30 0q-16-2-22 8 14-2 24-2h34q12 0 20-10l10-4-2-8-14 2-8-6-4 6-5-6-5 6-5-6-5 6-5-6-5 6z', X), 88, 140)], gato: ['orelhas em pé e rabo em curva', poe(Q(0, -14, 15, 14, X) + O(8, -34, 10, X) + D('M0-38l1-13 7 7zM16-38l-1-13-7 7z', X) + T('M-12-6q-16-4-12-22', X, 5), 92, 146)], coruja: ['algo no ombro, de cabeça redonda', poe(Q(0, 2, 13, 19, X) + O(0, -16, 12, X) + D('M-11-22l1-10 7 6zM11-22l-1-10-7 6z', X), 84, 46)], 'porquinho-da-índia': ['uma bolinha de pelo sem rabo', poe(Q(0, -11, 19, 12, X) + O(15, -14, 9, X) + O(11, -23, 4, X), 92, 146)] };

// ---------- o sorteio ----------
export const NOMES = { estatua: 'Estátua que respira', rota: 'Por onde?', malas: 'Três malas', sosias: 'Gente repetida', pegadas: 'Pegadas', sombra: 'Sombras na parede' };
export const TIPOS = Object.keys(NOMES);
export function nova(R, { culpado, at }, nivel = 1, k = R.um(TIPOS)) {
  const s = GANGUE[culpado], f = { k, q: culpado, i: R.ate(60) };
  if (k === 'estatua') { const rs = R.mistura(seq(RELIQUIA.length)).slice(0, 5); f.certa = R.ate(5); f.op = rs.map((r, i) => ({ r, j: R.ate(2), ...(i === f.certa && { m: R.ate(MODERNO.length) }) })); }
  if (k === 'rota') { const [boa, nao] = SAIDA[s.veiculo]; f.v = s.veiculo; f.op = R.mistura([boa, ...R.mistura(nao).slice(0, 2)]); f.certa = f.op.indexOf(boa); }
  if (k === 'malas') { let p = f.ini = R.ate(3), ant = -1; f.troca = seq(2 + nivel).map(() => { let par; do { par = R.ate(3); } while (par === ant); ant = par; const t = [[0, 1], [1, 2], [0, 2]][par]; if (t.includes(p)) p = t[0] === p ? t[1] : t[0]; return t; }); f.certa = p; f.op = [0, 1, 2]; }
  if (k === 'sosias') { const tem = at.filter((a) => a !== 'cabelo' && a !== 'bando'), ficha0 = Object.fromEntries(['cabelo', ...tem].map((a) => [a, s[a]])), muda = R.mistura(['cabelo', ...tem]).slice(0, 3), l = muda.map((a) => ({ ...ficha0, [a]: R.um(Object.keys(TRACOS[a].v).filter((x) => x !== s[a] && x !== 'careca')) })); f.op = R.mistura([ficha0, ...l]); f.certa = f.op.indexOf(ficha0); f.tem = tem; }
  if (k === 'pegadas') { f.op = R.mistura([s.sapato, ...R.mistura(Object.keys(SOLA).filter((x) => x !== s.sapato)).slice(0, 3)]); f.certa = f.op.indexOf(s.sapato); }
  if (k === 'sombra') { f.op = R.mistura([s.companhia, ...R.mistura(Object.keys(BICHO).filter((x) => x !== s.companhia)).slice(0, 3)]); f.certa = f.op.indexOf(s.companhia); }
  return f;
}
export const mostra = (f) => ({ ...f, certa: undefined });
// ---------- a tela ----------
const CENA = ['Uma cortina de fumaça. Quando baixou, só havia as algemas no chão, ainda fechadas.', 'Passou um bloco de carnaval. Quando passou, a algema estava presa num surdo.', 'Tropeçou, rolou, pediu desculpas a um hidrante e saiu correndo.', 'Espirrou com tanta força que a algema abriu. Ninguém sabia que isso era possível.', 'Pediu para amarrar o sapato. O sapato era de mola.', 'Disse “olhem, um balão!”. E havia mesmo um balão. Foi o pior.'];
const FALA = {
  estatua: (n) => `${n} se cobriu de tinta branca e subiu num pedestal. São cinco estátuas antigas. Uma delas usa uma coisa que os antigos não tinham.`,
  rota: (n, f) => `${n} correu até onde deixou o veículo. Na ficha: <b>${ficha('veiculo', f.v)}</b>. Há três saídas, e só uma serve. Onde a viatura espera?`,
  malas: (n, f) => `${n} entrou na <b>mala ${f.ini + 1}</b>. O carregador trocou as malas de lugar, nesta ordem. Em que lugar ${n} foi parar?`,
  sosias: (n) => `Três sósias de aluguel, cada um com um erro na ficha. Quem é ${n} de verdade?`,
  pegadas: (n, f) => `O jardim acabou de ser regado, e quatro pessoas passaram. Na ficha: <b>${ficha('sapato', GANGUE[f.q].sapato)}</b>. Que pegadas seguir?`,
  sombra: (n, f) => `Quatro sombras no muro. Na ficha: <b>${ficha('companhia', GANGUE[f.q].companhia)}</b>. Qual é a sombra de ${n}?`,
};
const veste = (s, t) => ({ ...s, cabelo: t.cabelo });
const DESENHO = {
  estatua: (f, i) => [estatua(f.op[i]), '', `Estátua ${i + 1}: ${RELIQUIA[f.op[i].r][0]}${f.op[i].m !== undefined ? ` e ${MODERNO[f.op[i].m][0]}` : ''}`],
  rota: (f, i) => [svg(B(0, 0, 120, 62, '#a9d8ee') + Q(88, 24, 20, 7, P) + ROTAS[f.op[i]][2], '0 10 120 130'), `<b>${ROTAS[f.op[i]][0]}</b><small>${ROTAS[f.op[i]][1]}</small>`, ''],
  malas: (f, i) => [svg(poe(C.mala(['#b8663c', '#b8663c', '#b8663c'][i]), 60, 128, 1.35), '0 44 120 92'), `<b>Lugar ${i + 1}</b>`, ''],
  sosias: (f, i) => [retrato(veste(GANGUE[f.q], f.op[i])), `<small>${f.tem.map((a) => `<i>${ficha(a, f.op[i][a])}</i>`).join('')}</small>`, ''],
  pegadas: (f, i) => [svg(B(0, 0, 120, 150, '#c9a878', 8) + poe(SOLA[f.op[i]][1], 42, 52, 0.95, -8) + poe(SOLA[f.op[i]][1], 80, 104, 0.95, 8)), '', `Pegadas: ${SOLA[f.op[i]][0]}`],
  sombra: (f, i) => [svg(B(0, 0, 120, 150, '#f2d49a', 8) + `<g style="filter:brightness(0)" opacity=".82">${poe(ator(povo(1), { acao: 'para' }), 48, 146, 0.86)}${BICHO[f.op[i]][1]}</g>`), '', `Sombra com ${BICHO[f.op[i]][0]}`],
};
export function pagina(f, joga) {
  claquete('u', true); const s = GANGUE[f.q], n = primeiro(s), at = f.k === 'sosias' ? `<p class="fichaU"><b>Ficha de ${n}:</b> ${['cabelo', ...f.tem].map((a) => ficha(a, s[a])).join(', ')}.</p>` : '';
  const troca = f.troca ? `<ol class="trocaU" aria-label="Trocas, na ordem">${f.troca.map(([a, b]) => `<li><b>${a + 1}</b>⇄<b>${b + 1}</b></li>`).join('')}</ol>` : '';
  return `<div class="desafioF ultU u-${f.k}" data-novo="ult${f.k}"><header>${retrato(s)}<p><b>Ainda não acabou!</b>${CENA[f.i % CENA.length]}</p></header><p>${FALA[f.k](n, f)}</p>${at}${troca}<div class="opU n${f.op.length}">${f.op.map((_, i) => { const [d, t, l] = DESENHO[f.k](f, i); return `<button data-k="fu${i}" ${joga ? `data-m="${jm({ fuga: i })}"` : 'disabled'} ${l ? `aria-label="${l}"` : ''}>${d}${t ? `<span>${t}</span>` : ''}</button>`; }).join('')}</div><p class="saiD"><small>A peça já está a salvo, e as estrelas não mudam. Se escapar, ${n} volta para a lista de suspeitos.</small></p></div>`;
}
// no jornal: qual era o lance
export function revela({ f, foi }) {
  const nome = (i) => { const [, t, l] = DESENHO[f.k](f, i); return (l || t.replace(/<\/b><small>/g, ', ').replace(/<[^>]*>/g, '')).replace(/^(Estátua|Lugar) /, (x) => x.toLowerCase()); }; claquete('v', true);
  return foi === f.certa ? `<p class="insignia"><i>🎯</i><span><b>${NOMES[f.k]}.</b> Lance perfeito. ${primeiro(GANGUE[f.q])} nem chegou à esquina.</span></p>` : `<p class="miudo"><b>${NOMES[f.k]}.</b> O lance certo era: ${f.k === 'malas' ? `lugar ${f.certa + 1}` : f.k === 'sosias' ? `a ${f.certa + 1}ª pessoa` : nome(f.certa)}.</p>`;
}
