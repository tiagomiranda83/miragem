// Desenhos do Rastro da Miragem que não são cidades: peças do leilão, elenco e ilhas.
const METAL = { ouro: ['#f0be4a', '#b9832a'], prata: ['#dfe4ea', '#98a3b0'], cobre: ['#dd8a5c', '#9c5230'], 'aço azul': ['#7fa0c9', '#456690'] };
const PEDRA = { vermelha: '#d63a4a', verde: '#2f9d66', azul: '#2f62d0', amarela: '#ffe14d' };
const volta = (n, f) => Array.from({ length: n }, (_, i) => f((i / n) * 360, i)).join('');
export function peca({ metal, pedra, borda, desenho }) {
  const [a, b] = METAL[metal], E = '#2b2338', u = `m${metal.replace(' ', '')}`;
  const aro = {
    lisa: `<circle cx="60" cy="60" r="50" fill="${a}" stroke="${b}" stroke-width="5"/>`,
    'de pontas': `<path d="${volta(18, (g, i) => { const r = (g * Math.PI) / 180, s = r + Math.PI / 18; return `${i ? 'L' : 'M'}${(60 + 56 * Math.cos(r)).toFixed(1)} ${(60 + 56 * Math.sin(r)).toFixed(1)}L${(60 + 45 * Math.cos(s)).toFixed(1)} ${(60 + 45 * Math.sin(s)).toFixed(1)}`; })}z" fill="${a}" stroke="${b}" stroke-width="3" stroke-linejoin="round"/>`,
    'de bolinhas': `<circle cx="60" cy="60" r="46" fill="${a}" stroke="${b}" stroke-width="3"/>${volta(16, (g) => `<circle cx="60" cy="9" r="6.5" fill="${a}" stroke="${b}" stroke-width="2.5" transform="rotate(${g} 60 60)"/>`)}`,
    'de cordão': `<circle cx="60" cy="60" r="50" fill="${a}"/><circle cx="60" cy="60" r="50" fill="none" stroke="${b}" stroke-width="10"/><circle cx="60" cy="60" r="50" fill="none" stroke="${a}" stroke-width="7" stroke-dasharray="9 6.7"/>`,
  }[borda];
  const marca = { sol: '<circle cx="60" cy="25" r="5"/>' + volta(8, (g) => `<path d="M60 13v-3.5" transform="rotate(${g} 60 25)"/>`), lua: '<path d="M65 32a9 9 0 1 1 0-15 8 8 0 0 0 0 15z"/>', estrela: '<path d="M60 15l3 6.6 7 .8-5.2 4.8 1.4 7-6.2-3.5-6.2 3.5 1.4-7-5.2-4.8 7-.8z"/>', onda: '<path d="M48 25q6-9 12 0t12 0M50 31q5-7 10 0t10 0" fill="none"/>' }[desenho];
  return `<svg class="pecaL" viewBox="0 0 120 120" role="img" aria-label="Peça de ${metal}, pedra ${pedra}, borda ${borda}, desenho de ${desenho}"><defs><radialGradient id="${u}" cx=".35" cy=".28" r=".85"><stop stop-color="#fff" stop-opacity=".62"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="${b}" stop-opacity=".45"/></radialGradient></defs>${aro}<circle cx="60" cy="60" r="46" fill="url(#${u})"/><circle cx="60" cy="60" r="40" fill="none" stroke="${b}" stroke-width="1.5"/>
    <g fill="${E}" stroke="${E}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${volta(3, (g) => `<g transform="rotate(${g} 60 60)">${marca}</g>`)}</g><circle cx="60" cy="60" r="17" fill="${PEDRA[pedra]}" stroke="${b}" stroke-width="4"/><path d="M50 56a11 11 0 0 1 9-8" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".8"/></svg>`;
}
const f = (nome, cabelo, pele, jeito, roupa, chapeu) => ({ nome, cabelo, pele, jeito, roupa, chapeu });
export const ELENCO = {
  iris: f('Íris Valença', 'preto', 5, 3, '#2f7d74'), teo: f('Téo Compasso', 'ruivo', 0, 1, '#3e6fb0'), cacau: f('Cacau Andrade', 'preto', 3, 0, '#e08a2e'),
  // rivais e gente que disputa os casos
  hugo: f('Hugo Presságio', 'preto', 4, 1, '#8a3d3d'), ingrid: f('Ingrid Norte', 'loiro', 0, 2, '#5f8fb0', 'gorro'), ramon: f('Ramón Rapidez', 'preto', 2, 1, '#c9982f', 'boina'), jane: f('Jane Laço', 'ruivo', 4, 0, '#a8623a', 'vaqueiro'), valdo: f('Valdo Vantagem', 'loiro', 2, 1, '#4a4f63', 'gel'), brandao: f('Comissário Brandão', 'grisalho', 4, 1, '#38506b'),
  // a equipe
  taina: f('Tainá Rios', 'preto', 5, 2, '#2f8c6b', 'flor'), bento: f('Bento Faro', 'grisalho', 0, 1, '#7a5a8c', 'boina'), amara: f('Amara Diallo', 'preto', 3, 3, '#d98a2c', 'turbante'), kenji: f('Kenji Mori', 'preto', 4, 1, '#c03f4f', 'capacete'), zofia: f('Zofia Nowak', 'loiro', 0, 3, '#6b4fb0', 'fone'),
  // amigos
  zulmira: f('Dona Zulmira', 'grisalho', 3, 3, '#c9486b', 'flor'), vitinho: f('Vitinho', 'preto', 1, 2, '#f0b33f', 'boina'), carmo: f('Mestre Carmo', 'grisalho', 1, 1, '#4f7f5a', 'palha'),
};
// as ilhas dos países imaginários, no mapa
const FORMA = ['M-13 2c-2-8 6-12 13-11s15 1 14 8-7 10-15 9-11 1-12-6z', 'M-10-8c7-6 18-2 20 5s-3 12-11 11-7-4-13-3-6-7 4-13z', 'M-14 4c0-6 5-6 7-11s13-5 15 1 8 5 5 10-8 3-13 5-14 2-14-5z'];
export const ilha = ([x, y], i) => `<path class="ilhaM" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" d="${FORMA[i % 3]}"/>`;

// Lugares para investigar, na mesma ordem de LUGARES
const E = '#2b2338', B = (x, y, w, h, c, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${e}/>`, D = (d, c, e = '') => `<path d="${d}" fill="${c}" ${e}/>`, T = (d, c, w = 2) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const rp = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const CASAS = [
  B(16, 30, 64, 36, '#f4e6c8') + D('M10 30L48 9l38 21z', '#e0c794') + rp(4, (i) => B(21 + i * 15, 34, 8, 28, '#fffaf0') + B(26 + i * 15, 34, 3, 28, '#d9c39a')) + B(12, 62, 72, 6, '#c9ad78') + '<circle cx="48" cy="22" r="6" fill="#f0b93e"/>' + T('M48 19v6', '#8a5a14'), // banco
  B(14, 20, 68, 48, '#a9694c') + B(14, 20, 68, 6, '#8a5038') + rp(3, (i) => B(20 + i * 20, 32, 16, 28, '#5b3426') + rp(4, (k) => B(21.5 + i * 20 + k * 3.4, 34 + (k % 2) * 2, 2.8, 11, ['#e4576b', '#f2bd4b', '#4f9a7a', '#4b86b8'][(k + i) % 4]) + B(21.5 + i * 20 + k * 3.4, 48, 2.8, 11, ['#4b86b8', '#fffaf0', '#e4576b', '#f2bd4b'][(k + i) % 4]))) + B(10, 66, 76, 4, '#6b4636'), // biblioteca
  B(16, 26, 64, 42, '#fbe3cf') + B(24, 42, 20, 16, '#8ac0cf') + B(54, 42, 16, 26, '#7c3a33') + rp(6, (i) => D(`M${12 + i * 12} 24h12v10a6 6 0 0 1-12 0z`, i % 2 ? '#fffaf0' : '#d9503f')) + B(12, 20, 72, 5, '#a83a2f') + '<circle cx="48" cy="12" r="7" fill="#fffaf0"/>' + T('M45.5 9v3.5M48 8.5v7M50.5 9v3.5', '#a83a2f', 1.5), // restaurante
  D('M10 28L48 8l38 20z', '#cfd6df') + B(12, 28, 72, 6, '#e9edf2') + rp(5, (i) => B(17 + i * 14, 34, 7, 28, '#fff') + B(21.5 + i * 14, 34, 2.5, 28, '#c4ccd6')) + B(10, 62, 76, 6, '#b4bdc9') + D('M42 62V46a6 6 0 0 1 12 0v16z', '#6b7687'), // museu
  D('M8 68V52q40-18 80 0v16z', '#8fb4c9') + D('M14 66V55q34-14 68 0v11z', '#d8ecf4') + B(63, 18, 8, 34, '#9aa7b5') + D('M56 18h22l-4-10H60z', '#4b86b8') + D('M8 30l30-8 8-10q4-2 5 1l-5 9 9-2q4 1 2 4L16 38z', '#fffaf0', 'stroke="#6d8296" stroke-width="1.5" stroke-linejoin="round"'), // aeroporto
  B(0, 56, 96, 16, '#4aa0bd') + T('M6 63q6-4 12 0t12 0M52 66q6-4 12 0t12 0', '#fff', 1.8) + D('M12 44h58l-8 16H22z', '#c4483d') + B(26, 32, 22, 12, '#fffaf0') + B(32, 20, 8, 12, '#f2bd4b') + B(29, 35, 4, 4, '#4b86b8') + B(36, 35, 4, 4, '#4b86b8') + T('M82 60V14L58 26', '#5b5568', 3) + T('M60 26v10', '#5b5568', 1.5), // porto
  B(26, 10, 44, 58, '#e3b6cb') + rp(3, (l) => rp(3, (c) => B(31 + c * 13, 18 + l * 13, 8, 8, (l + c) % 2 ? '#ffe39a' : '#7f8fb8'))) + B(42, 56, 12, 12, '#6b3a55') + B(34, 52, 28, 4, '#b8557e') + B(16, 30, 10, 38, '#cf9bb4') + B(70, 30, 10, 38, '#cf9bb4') + T('M40 10V4h16v6', '#b8557e', 2.5), // hotel
  T('M20 34v34M76 34v34', '#8a5a3c', 4) + B(14, 50, 68, 18, '#b9794a') + rp(6, (i) => D(`M${10 + i * 12.7} 18l3-6h8l1.7 6v14a6 6 0 0 1-12.7 0z`, i % 2 ? '#fffaf0' : '#4f9a7a')) + rp(5, (i) => `<circle cx="${22 + i * 13}" cy="47" r="6" fill="${['#e4576b', '#f2bd4b', '#f08a4b', '#7fb35c', '#b77ad0'][i]}"/>`), // mercado
  D('M12 66V36a36 28 0 0 1 72 0v30z', '#b6c3d4') + D('M20 66V40a28 22 0 0 1 56 0v26z', '#5a6679') + D('M32 64V36q0-8 16-8t16 8v28z', '#e2b23c') + B(37, 35, 22, 13, '#cfeaf2') + '<circle cx="39" cy="55" r="3" fill="#fff6c9"/><circle cx="57" cy="55" r="3" fill="#fff6c9"/>' + T('M30 70l6-6M66 70l-6-6', E, 2.5), // estação
  B(12, 16, 72, 52, '#7c2f45') + B(20, 24, 56, 36, '#2d1a33') + D('M20 24h20q-2 24-20 34zM76 24H56q2 24 20 34z', '#d13d50') + D('M20 24h56v6q-7 6-14 0-7 6-14 0-7 6-14 0-7 6-14 0z', '#ef6a6f') + '<circle cx="48" cy="47" r="8" fill="#ffe9a8" opacity=".85"/>' + B(16, 60, 64, 6, '#c99a4a') + D('M40 14q8-10 16 0z', '#f0b93e'), // teatro
  '<ellipse cx="48" cy="50" rx="42" ry="17" fill="#8fa0b3"/>' + rp(13, (i) => B(7 + i * 6.6, 36 - 7 * Math.sin((i + 0.5) / 4.1), 4, 24, i % 2 ? '#fffaf0' : '#c9d3dd')) + '<ellipse cx="48" cy="36" rx="42" ry="12" fill="#5d6f86"/><ellipse cx="48" cy="37" rx="32" ry="8" fill="#5fae5a"/>' + T('M48 29v16M40 37a8 3 0 1 0 16 0a8 3 0 1 0-16 0', '#fffaf0', 1.3) + T('M12 34V10M84 34V10', '#5b5568', 2.5) + B(6, 5, 13, 7, '#ffe9a8') + B(77, 5, 13, 7, '#ffe9a8') + '<circle cx="66" cy="62" r="7" fill="#fff"/>' + D('M66 58l3.5 2.5-1.3 4h-4.4l-1.3-4z', E), // estádio
  '<ellipse cx="48" cy="60" rx="38" ry="9" fill="#cfc3b0"/><ellipse cx="48" cy="57" rx="30" ry="6.5" fill="#5fb0c9"/>' + B(44, 30, 8, 28, '#e8dcc8') + '<ellipse cx="48" cy="32" rx="17" ry="4.5" fill="#e8dcc8"/>' + T('M48 28V16M48 16q-12 0-14 16M48 16q12 0 14 16M48 16q-5 2-6 15M48 16q5 2 6 15', '#8fd0e4', 2) + '<circle cx="16" cy="34" r="13" fill="#5f9a63"/><circle cx="82" cy="32" r="13" fill="#4f8a56"/>' + T('M16 46v18M82 44v20', '#6b4636', 4) + B(66, 52, 20, 3, '#a9703c') + T('M69 55v7M83 55v7', '#6b4636', 2), // praça
  B(12, 24, 72, 44, '#3b2f63') + B(18, 30, 60, 22, '#fffaf0') + D('M42 34l14 7-14 7z', '#e4576b') + B(8, 14, 80, 13, '#e4576b') + rp(9, (i) => `<circle cx="${14 + i * 8.5}" cy="20.5" r="2.4" fill="#ffe9a8"/>`) + B(40, 54, 16, 14, '#1d1530') + B(20, 56, 14, 12, '#f2bd4b') + B(62, 56, 14, 12, '#5aa9a6') + D('M30 14l4-9h28l4 9z', '#f2bd4b'), // cinema
];
export const casa = (k) => `<svg class="casaL" viewBox="0 0 96 72" aria-hidden="true"><ellipse cx="48" cy="68" rx="42" ry="4" fill="#2b2338" opacity=".14"/>${CASAS[k]}</svg>`;
const ABAS = {
  cidade: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>', mapa: '<path d="M21 3L3 10.5l6.5 3L12.5 20z"/><path d="M21 3L9.5 13.5"/>', caderno: '<path d="M6 3h13v18H6zM3.5 7H7M3.5 12H7M3.5 17H7M10.5 8h5M10.5 12h5"/>',
  prender: '<path d="M4 10h16M7 10l1.5-6h7L17 10"/><circle cx="8" cy="15.5" r="3"/><circle cx="16" cy="15.5" r="3"/><path d="M11 15.5h2"/>', autenticar: '<circle cx="12" cy="14.5" r="6"/><path d="M8 9L5.5 3M16 9l2.5-6M12 12v5"/>', reunir: '<path d="M4 9h4.5a2 2 0 1 1 4 0H17v4a2 2 0 1 1 0 4v4H4z"/>', traidor: '<path d="M5 21V4h9v17M14 10h5v11M8 8h3M8 12h3M8 16h3M3 21h18"/>', almanaque: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18z"/>',
};
export const iconeAba = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ABAS[k]}</svg>`;
// rosto de cada testemunha: sempre o mesmo naquele lugar daquela cidade
const HOMEM = [1, 4, 5, 7, 8, 11];
export function testemunha(cid, k) {
  let h = k * 7; for (const x of cid) h = (h * 31 + x.charCodeAt(0)) >>> 0; const pele = h % 6;
  return { cabelo: ['preto', 'preto', 'loiro', 'ruivo', 'grisalho'][(h >>> 3) % 5], pele, jeito: HOMEM.includes(k) ? 1 : [0, 2, 3][(h >>> 6) % 3], roupa: ['#4f8a6d', '#8a4f5e', '#4b6f9c', '#c07a3c', '#7a5aa0', '#2f8c9c'][(h >>> 9) % 6] };
}
