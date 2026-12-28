// Aparência: vale só para este aparelho. Cada pessoa joga com o visual que preferir.
const P = (id, nome, piso, piso2, texto, papel, tinta, sol, status, t) => ({ id, nome, piso, piso2, texto, papel, tinta, sol, status, t });
export const PALETAS = [
  P('mare', 'Maré', '#174652', '#103843', '#f8f4ea', '#fffdf8', '#12323c', '#ffb977', '#ffc48c', ['#f0c7a2', '#efd894', '#c5c5ec', '#a3d0d8', '#b4d8b0', '#efb3ab']),
  P('jabuticaba', 'Jabuticaba', '#3a2547', '#2d1b38', '#faf1f4', '#fffaf9', '#2f1c3a', '#f4b3bd', '#f7c3ca', ['#e8c2ab', '#ecd59c', '#cbb9ec', '#aecbe2', '#bcd7b8', '#eeabbb']),
  P('mata', 'Mata', '#1f5a45', '#174837', '#f5f6ea', '#fdfdf7', '#143a2c', '#f2cd69', '#f6d886', ['#e9c49a', '#eedb8e', '#c3c4e4', '#a5d2d0', '#b3d99c', '#eeb09c']),
  P('oceano', 'Oceano', '#1b3f77', '#143262', '#f3f7fc', '#fbfdff', '#142f59', '#8fdcd3', '#a5e5dd', ['#f1c5a3', '#f0dc93', '#bcc6f3', '#9bd6e6', '#aadcbf', '#f3b0b6']),
  P('pitanga', 'Pitanga', '#7a2638', '#631c2c', '#fdf3ee', '#fffbf8', '#4a1522', '#f9c784', '#fbd39b', ['#f3c3a4', '#f3da9c', '#d3c0e6', '#b3d2d8', '#c4d8a8', '#f4aeae']),
  P('noite', 'Lua cheia', '#20273a', '#171d2c', '#eef1f8', '#f8f9fd', '#1d2436', '#a9c6ff', '#bcd2ff', ['#dcc6b8', '#e4d9a8', '#bdbfee', '#a6cde4', '#b0d8c8', '#e6b4c4']),
  P('cafe', 'Café', '#4b342b', '#3c2822', '#f9f1e7', '#fffcf7', '#3a261f', '#e9b872', '#efc78e', ['#e3bd97', '#e9d39b', '#cbbfd9', '#b2cbd0', '#bfd0a8', '#e6b0a0']),
  P('dende', 'Dendê', '#94391a', '#7b2d12', '#fff5ea', '#fffcf6', '#57220e', '#ffd98a', '#ffe0a0', ['#f5c69d', '#f5db8b', '#d3c3ea', '#aad6d6', '#c2dba0', '#f7b0a0']),
  P('areia', 'Areia', '#efe7d9', '#e1d5c1', '#3b3029', '#fffefb', '#3b3029', '#eda763', '#99461a', ['#e9bf98', '#eed58c', '#c7c3e6', '#a9cfd4', '#b9d3a6', '#ebaea2']),
  P('jacaranda', 'Jacarandá', '#e7e0f4', '#d5caeb', '#38295a', '#fffefe', '#38295a', '#f3bf5e', '#693da0', ['#efc4a6', '#f0d88f', '#bfafec', '#a7cde6', '#b5d9b6', '#f0afc3']),
  P('algodao', 'Algodão-doce', '#fbe3ea', '#f3cdd8', '#5a2541', '#fffdfd', '#5a2541', '#ffb38f', '#a42f62', ['#f8c9ab', '#f7df99', '#cdc0f1', '#aedcf0', '#bde4c4', '#f8afc4']),
  P('brisa', 'Brisa', '#dcebee', '#c4dce1', '#173f4a', '#fdfeff', '#173f4a', '#ff9f80', '#a33f1c', ['#f2c4a4', '#efda92', '#c2c5ef', '#8fcfdb', '#afdab8', '#f2aeb0']),
  P('mate', 'Erva-mate', '#e2e9d9', '#cdd8c0', '#2b4231', '#fefffb', '#2b4231', '#e7b04f', '#8a4a12', ['#e7c19a', '#ead890', '#c6c5e0', '#a6d0cd', '#a9cf96', '#e8af9f']),
  P('giz', 'Giz', '#f4f4f1', '#e4e5e0', '#23292e', '#ffffff', '#23292e', '#f3c14f', '#1f5f8b', ['#ecc3a0', '#f1da85', '#c4c4ee', '#a0d1e3', '#afdab0', '#f0aeb0']),
];
const PADRAO = { paleta: 'jabuticaba', cenas: 'ricas' };
export const CENAS = [{ id: 'ricas', nome: 'Iluminadas' }, { id: 'leves', nome: 'Leves' }];
const LISTAS = { paleta: PALETAS, cenas: CENAS };
export const visual = { ...PADRAO };
const de = (k) => LISTAS[k].find((x) => x.id === visual[k]) || LISTAS[k][0];
const mistura = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
export function variaveis() {
  const p = de('paleta');
  const claro = parseInt(p.piso.slice(1, 3), 16) + parseInt(p.piso.slice(3, 5), 16) + parseInt(p.piso.slice(5, 7), 16) > 480;
  return {
    '--piso': p.piso, '--piso2': p.piso2, '--luz': mistura(p.piso, '#ffffff', claro ? 0.5 : 0.12), '--texto': p.texto, '--papel': p.papel, '--tinta': p.tinta, '--sol': p.sol, '--sol2': mistura(p.sol, p.tinta, 0.34), '--status': p.status,
    '--borda': mistura(p.papel, p.tinta, 0.22), '--fraco': mistura(p.papel, p.tinta, 0.07), '--sombra': claro ? 'rgba(60, 45, 35, .2)' : 'rgba(0, 0, 0, .34)', ...Object.fromEntries(p.t.map((c, i) => [`--t${i + 1}`, c])),
  };
}
export function aplica() {
  for (const [k, v] of Object.entries(variaveis())) document.documentElement.style.setProperty(k, v);
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', de('paleta').piso2);
}
export function carrega() { try { Object.assign(visual, JSON.parse(localStorage.getItem('miragem-visual')) || {}); } catch { /* usa o padrão */ } for (const k in LISTAS) if (!LISTAS[k].some((x) => x.id === visual[k])) visual[k] = PADRAO[k]; aplica(); }
export function muda(k, id) { if (!LISTAS[k]?.some((x) => x.id === id)) return; visual[k] = id; aplica(); try { localStorage.setItem('miragem-visual', JSON.stringify(visual)); } catch { /* navegação privada */ } }

// ---------- painel ----------
const am = (k, x, dentro) => `<label class="am"><input type="radio" name="${k}" value="${x.id}" ${visual[k] === x.id ? 'checked' : ''}><span>${dentro}</span><small>${x.nome}</small></label>`;
const TRILHOS = [['musica', 'Música'], ['ambiente', 'Som do lugar'], ['efeitos', 'Efeitos']];
export const painel = (vol) => `<form method="dialog"><header><h2>Ajustes</h2><button class="bt">Pronto</button></header><p class="miudo">Mudam só neste aparelho.</p>
  <fieldset class="somV"><legend>Som</legend>${TRILHOS.map(([k, n]) => `<label><span>${n}</span><input type="range" min="0" max="100" value="${Math.round(vol[k] * 100)}" data-vol="${k}"></label>`).join('')}</fieldset>
  <fieldset><legend>Cenários</legend><div>${CENAS.map((x) => `<label><input type="radio" name="cenas" value="${x.id}" ${visual.cenas === x.id ? 'checked' : ''}><span>${x.nome}</span></label>`).join('')}</div><p class="miudo">Leves gastam menos bateria em aparelhos antigos.</p></fieldset>
  <fieldset class="ams"><legend>Paleta</legend><div>${PALETAS.map((x) => am('paleta', x, `<i class="aCor" style="background:${x.piso}"><b style="background:${x.papel}"></b><b style="background:${x.sol}"></b>${[0, 2, 3, 5].map((i) => `<b style="background:${x.t[i]}"></b>`).join('')}</i>`)).join('')}</div></fieldset></form>`;
