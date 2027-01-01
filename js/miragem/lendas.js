// As lendas de cada lugar: o encontro na paisagem, o filminho no estilo de lá e o álbum no Caderno do mundo.
// Encontrar é de graça: a figura aparece num canto da cidade, e tocar nela conta a história. Não dá pista nem gasta hora.
// Quem aparece (`mito`) também é tipo de pista e está no Almanaque. O álbum guarda ainda o símbolo e a pessoa da história.
import { LENDAS } from '../dados/lendas.js?v=6a2f96e8';
import { LUGAR, TODAS, noLugar } from './imaginario.js?v=6a2f96e8';
import { figura } from './mitos.js?v=6a2f96e8';
import { sal } from './falas.js?v=6a2f96e8';
import { ELENCO } from './arte.js?v=6a2f96e8';
import { T, ator, chao, mexe, poe, vai } from './estudio.js?v=6a2f96e8';

export const espalha = (L) => { for (const id in LENDAS) if (L[id]) Object.assign(L[id], { mito: LENDAS[id].mito, simbolo: LENDAS[id].simbolo, figura: LENDAS[id].figura }); };
espalha(LUGAR);
export { LENDAS, figura };
const maiu = (s) => s[0].toUpperCase() + s.slice(1);
// cada canto do mundo conta do seu jeito
const ONDE = { cordel: 'br', egito: 'eg', grego: 'gr', sombra: 'id my th kh vn cn jp kr sg in np lk bt mn', livro: 'gb ie no dk fi se is ru pl cz de at ch nl be hu ro si', tapecaria: 'fr es pt it tr ge uz ir om ae jo iq ma tn', giz: 'mx gt hn cr pa us ca gl', fantoche: 'ar uy cl py bo pe ec co ve sr cu do jm bs tt', oito: 'au nz fj tl ph' };
const ESTILO = Object.fromEntries(Object.entries(ONDE).flatMap(([e, l]) => l.split(' ').map((x) => [x, e])));
export const estiloDe = (c) => (c.imag ? 'livro' : ESTILO[c.iso] || 'giz');
// três quadros: a história no estilo de lá, e no fim a Cacau diante da figura
export function filme(id) {
  const L = LENDAS[id], c = LUGAR[id]; if (!L || !c) return null; const f = figura(id), e = estiloDe(c), s = sal(id, 'lenda'), k = 2.5 * f.alto, fig = (x, y, q = 1, vira = false) => poe(mexe(f.svg, { flutua: 'flutua', boia: 'onda', quica: 'pula', arde: 'treme2', balanca: 'balanca' }[f.mexe] || 'respira'), x, y, k * q, 0, vira);
  const entra = s % 3, um = () => (entra === 0 ? vai(poe(f.svg, 0, 0, k), [[-170, 386], [400, 386]], { dur: 2.6 }) : entra === 1 ? vai(poe(f.svg, 0, 0, k), [[400, 760], [400, 386]], { dur: 2 }) : vai(poe(f.svg, 0, 0, k * 0.16), [[400, 360, 0, 1], [400, 386, 0, 6.2]], { dur: 2.2 }));
  return { titulo: maiu(L.mito), id: `l${id}`, m: { cid: id, h: 19, s: s % 900, hora: '', lugar: c.nome, giro: false, curto: '', faixa: '' }, l: [
    { e, faz: () => chao('#6b6578') + um(), txt: L.f[0] }, { e, faz: () => chao('#6b6578') + fig(400, 386, 1.12, s % 2 === 1), txt: L.f[1] },
    { e: 'normal', h: 17, faz: () => chao('#8f8798') + fig(520, 388, 0.94) + poe(ator(ELENCO.cacau, { acao: ['acena', 'aponta', 'rende', 'treme'][(s >>> 3) % 4] }), 210, 388, 1.3), txt: L.f[2] }] };
}
// ---------- o encontro ----------
// aparece sempre que a pessoa ainda não conhece a lenda dali e o canto da paisagem está livre
export const encontro = (c, car) => { const L = LENDAS[c.id]; if (!L || car.lendas.includes(c.id)) return null; const f = figura(c.id); return { k: 'lenda', nome: L.mito, svg: `<g transform="scale(${(0.82 * (f.alto > 1 ? 1.25 : 1)).toFixed(2)})"><g class="mv ${f.mexe}">${f.svg}</g></g>` + [[-44, -70], [48, -84], [40, -12]].map(([x, y], i) => `<path class="mv brilho" style="animation-delay:-${i * 0.6}s" d="M${x} ${y - 9}l2.600 6.400 6.400 2.600-6.400 2.600-2.600 6.400-2.600-6.400-6.400-2.600 6.400-2.600z" fill="#ffe28a"/>`).join(''), txt: '' }; };
export const conhece = (car, id) => { if (!LENDAS[id] || car.lendas.includes(id)) return false; car.lendas = [...car.lendas, id]; return true; };
export const retratoL = (id, lado = 150) => { const f = figura(id), q = 1.05 * f.alto; return `<svg class="figL" viewBox="${-lado / 2} -128 ${lado} 142" aria-hidden="true"><g transform="scale(${q.toFixed(2)})">${f.svg}</g></svg>`; };
// ---------- o álbum ----------
const ALAS = [['br', 'Brasil'], ['am', 'Américas'], ['eu', 'Europa'], ['af', 'África'], ['as', 'Ásia e Oceania'], ['im', 'Imaginárias']];
const AF = new Set('eg ma ke tz ao ng gh sn et mg mz ml za tn zm cv st'.split(' ')), EU = new Set('pt es fr gb nl it gr is ru de at cz se pl ie no dk fi ro hu ch si be ge'.split(' '));
const ala = (c) => (c.imag ? 'im' : c.iso === 'br' ? 'br' : AF.has(c.iso) ? 'af' : EU.has(c.iso) ? 'eu' : c.c[0] < -30 ? 'am' : 'as');
export function album(car, L, folhas, comFilme = true) {
  const a = ALAS.some(([k]) => k === L.lenA) ? L.lenA : 'br', tem = new Set(car.lendas), foi = new Set(car.selos), da_ = (k) => TODAS.filter((c) => ala(c) === k), l = da_(a).sort((x, y) => (tem.has(y.id) - tem.has(x.id)) || (foi.has(y.id) - foi.has(x.id)) || x.nome.localeCompare(y.nome));
  const ficha = (c) => { const t = LENDAS[c.id], ok = tem.has(c.id); return ok ? `<article class="lendaF"><${comFilme ? `button data-a="filme" data-x="lenda:${c.id}" data-k="len${c.id}" aria-label="Ver de novo: ${t.mito}"` : 'div'} class="fotoL">${retratoL(c.id)}${comFilme ? '<i>▶</i></button>' : '</div>'}<div><h4>${maiu(t.mito)}</h4><small>${c.nome}${c.imag ? ', país imaginário' : ''}</small><p>${t.f.join(' ')}</p><p class="fimL"><b>Símbolo:</b> ${t.simbolo}. <b>Gente da história:</b> ${t.figura}.</p></div></article>` : foi.has(c.id) ? `<article class="lendaF faltaL"><div class="fotoL">?</div><div><h4>${c.nome}</h4><p>Alguém de lenda passeia por lá. Na próxima visita, procure na paisagem e toque.</p><p class="fimL"><b>Símbolo:</b> ${t.simbolo}. <b>Gente da história:</b> ${t.figura}.</p></div></article>` : ''; };
  const ver = l.filter((c) => tem.has(c.id) || foi.has(c.id));
  return `<p>${car.lendas.length ? `<b>${car.lendas.length}</b> de ${TODAS.length} lendas encontradas.` : 'Cada lugar tem uma lenda passeando pela paisagem.'} Quando uma aparecer num canto da cidade, toque nela: a história vem para cá.</p><p class="maravN">${ALAS.map(([k, n]) => `<button data-a="lenA" data-x="${k}" data-k="la${k}" aria-pressed="${a === k}">${n} <small>${da_(k).filter((c) => tem.has(c.id)).length} de ${da_(k).length}</small></button>`).join('')}</p>${ver.length ? folhas(ver, 5, (y) => `<div class="lendasA">${y.map(ficha).join('')}</div>`) : '<p class="miudo">Nenhuma cidade daqui visitada, por enquanto.</p>'}`;
}
void T; void noLugar;
