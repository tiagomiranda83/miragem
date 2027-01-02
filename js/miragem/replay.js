// Melhores momentos: o caso que acabou de ser jogado vira um filme de uns quinze segundos, com as duas trilhas no mapa (a
// de quem foge e a de quem joga), a foto de cada cidade e o lance que decidiu. Dá para guardar e mandar como vídeo ou
// imagem. Tudo é desenhado e gravado no próprio aparelho: nada sai dele sem a pessoa mandar.
// Não depende de som, e com pouco movimento mostra direto o quadro final.
import { TERRA, FRONTEIRAS, km, ponto } from '../dados/mapa.js?v=0e29fbf5';
import { LUZES, cidade, retrato } from '../cenario.js?v=0e29fbf5';
import { LUGAR, noLugar } from './imaginario.js?v=0e29fbf5';
import { GANGUE } from './caso.js?v=0e29fbf5';
import { liga } from './ajustes.js?v=0e29fbf5';

export const L = 720, A = 1280;
const COR = { mar: '#211436', terra: '#4d3c70', linha: '#2f2150', eu: '#ffd873', ela: '#ff8fab', papel: '#fffaf0', tinta: '#2b2338', erro: '#ff6f5e', ok: '#6fdcb0' };
const maiu = (s) => s[0].toUpperCase() + s.slice(1), limpa = (s) => s.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&');
const suave = (x) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x)), entre = (a, b, t) => a + (b - a) * t;

// ---------- o roteiro: uma cena por cidade, com o que houve de mais marcante em cada uma ----------
const COMUM = ['Uma pista, um café e para a estrada.', 'Conversa rápida, resposta boa.', 'O caderno ganhou mais uma página.', 'Alguém viu. Alguém sempre vê.', 'Deu tempo até de comprar um postal.', 'Mala na mão outra vez.'];
export function roteiro(v, nome = 'Você') {
  const ok = v.meu === 'ok', idas = v.idas.filter((x, i, l) => x !== l[i - 1]), rota = [...(v.rota || []), ...(v.virou ? [v.virou.cid] : [])], busca = v.obj === 'reunir'; let achou = 0, mentiras = 0, ultimaBoa = idas[0], desvio = null;
  const cenas = idas.map((cid, i) => {
    const notas = v.notas.filter((n) => n.cid === cid), k = rota.indexOf(cid), certa = busca || k >= 0, fim = i === idas.length - 1, mentiu = v.mentiras?.find((m) => m.cid === cid), onde = noLugar.em(LUGAR[cid]); let t, tipo = certa ? 'boa' : 'erro', peso = 0;
    if (i === 0) t = `${/^(os|as|dois|duas|três|quatro|cinco) /.test(v.tesouro || '') ? 'Sumiram' : 'Sumiu'} ${v.tesouro}.`; else if (v.virou && fim) { t = 'A pessoa postou. Três enigmas depois, a porta certa.'; peso = 5; }
    else if (!certa) { t = `Desvio. A trilha não passava por aqui.`; if (!desvio) desvio = { de: ultimaBoa, para: cid, certo: rota[rota.indexOf(ultimaBoa) + 1] }; }
    else if (notas.some((n) => n.peca)) { t = 'Mais uma peça na mala.'; peso = 2; }
    else if (fim && ok) { t = busca ? 'A última peça.' : v.obj === 'autenticar' ? 'Oito iguais, e o dedo foi na verdadeira.' : v.escapou ? 'Preso, solto, e a peça salva.' : v.fugiu ? 'Tentou escapar. Não deu.' : 'Mandado certo, porta certa.'; if (v.escapou) t = 'Algemas, fumaça, e a peça salva.'; peso = 5; }
    else if (idas.indexOf(cid) < i && !(fim && !ok)) t = 'De volta: faltava ouvir alguém.';
    else if (mentiu && mentiras++ < 3) { t = `Alguém mentiu: “${limpa(mentiu.fato)}”.`; peso = 4; } else if (notas.some((n) => n.sosia)) { t = 'Duas pessoas iguais. Uma era sósia.'; peso = 4; } else if (notas.some((n) => n.peruca)) { t = 'Uma peruca no lixo. Muda tudo.'; peso = 4; } else if (notas.some((n) => n.clic)) { t = 'Flagrante, com foto e tudo.'; peso = 3; }
    else if (notas.some((n) => n.plan === 'infiltra' && n.t0 === 'psiu')) { t = 'Vaga-Lume acendeu na hora certa.'; peso = 4; } else if (notas.some((n) => n.ch)) { t = 'A escola parceira ajudou, com uma charada.'; peso = 3; } else if (notas.some((n) => n.cena && !n.socorro)) { t = 'Desafio resolvido no olho.'; peso = 3; } else if (notas.some((n) => n.desa && n.ok)) { t = 'Um enigma no caminho, e nenhum problema.'; peso = 3; } else if (notas.some((n) => n.frente)) { t = 'Duas testemunhas, frente a frente.'; peso = 3; }
    else if (fim) t = v.meu === 'rival' ? 'Fanfarra na rua. Alguém chegou antes.' : v.meu === 'errado' ? 'Era aqui. O nome é que não era.' : 'O relógio chegou primeiro.'; else t = COMUM[(v.n + i) % COMUM.length];
    if (certa) { achou = Math.max(achou, k); ultimaBoa = cid; } return { cid, t, tipo, peso, onde, ela: busca ? null : rota[Math.min(rota.length - 1, achou + (v.virou && fim ? 0 : 1))] };
  });
  const dist = idas.slice(1).reduce((a, x, i) => a + km(LUGAR[idas[i]].c, LUGAR[x].c), 0), falas = v.notas.filter((n) => n.k !== undefined && !n.frente && !n.sobre).length;
  const fecho = ok ? (v.virou ? 'DE VIRADA!' : v.bando ? (v.bando.jeito && v.bando.presos.length < v.bando.n ? 'QUASE TODOS' : 'BANDO PRESO') : v.escapou ? 'PEÇA SALVA' : 'RESOLVIDO') : 'EM ABERTO', lance = !ok && desvio && desvio.certo ? `O lance que decidiu: ${noLugar.de(LUGAR[desvio.de])}, a trilha ia para ${LUGAR[desvio.certo].nome}.` : !ok ? (v.meu === 'errado' ? 'A trilha estava certa. Faltou o nome.' : 'A trilha estava certa. Faltou relógio.') : cenas.filter((c) => c.peso >= 4).length > 1 ? 'Não foi fácil. Por isso teve graça.' : 'Trilha limpa, do começo ao fim.';
  // muitas cidades: as sem novidade passam depressa
  return { v, nome, idas, rota, busca, cenas, fecho, ok, lance, tesouro: v.tesouro, quem: v.obj === 'prender' && v.culpado != null ? v.culpado : null, pasta: v.pasta, nums: [[idas.filter((x, i, l) => l.indexOf(x) === i).length, 'cidades'], [dist.toLocaleString('pt-BR'), 'km'], [falas, 'conversas']], dura: cenas.map((c, i) => (i === 0 ? 2100 : cenas.length > 9 && c.peso < 3 ? 1250 : 1750)) };
}
export const resumo = (R) => `${R.cenas.length} cidades em uns ${Math.round((1900 + R.dura.reduce((a, b) => a + b, 0) + 3600) / 1000)} segundos. Sem som, com legenda.`;

// ---------- as imagens ----------
const DEFS = LUZES.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
const img = (svg, w, h) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.replace(/^<svg /, `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" `).replace(/>/, `>${DEFS}`))}`; });
async function prepara(R) {
  const hora = (i) => [8, 11, 15, 18, 21][i % 5], fotos = {}; await Promise.all(R.cenas.map(async (c, i) => { c.h = hora(i); c.foto = fotos[`${c.cid}${c.h}`] ||= await img(cidade(LUGAR[c.cid], c.h, `rp${i}`).replace(' preserveAspectRatio="xMidYMax slice"', ''), 1280, 640); }));
  if (R.quem != null) R.rosto = await img(retrato(GANGUE[R.quem]), 360, 360); return R;
}

// ---------- o desenho de cada instante ----------
let terra, linhas; const vira = (p, x0) => { let x = p[0]; while (x - x0 > 500) x -= 1000; while (x - x0 < -500) x += 1000; return [x, p[1]]; };
function caminho(ids) { let x0 = null; return ids.map((c) => { const p = vira(ponto(...LUGAR[c].c), x0 ?? ponto(...LUGAR[c].c)[0]); x0 = p[0]; return p; }); }
const quebra = (g, t, w) => { const l = []; let a = ''; for (const p of t.split(' ')) { const b = a ? `${a} ${p}` : p; if (g.measureText(b).width > w && a) { l.push(a); a = p; } else a = b; } return a ? [...l, a] : l; };
const caixa = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const fonte = (g, n, p = 800, t = 'Bricolage') => { g.font = `${p} ${n}px ${t}, system-ui, sans-serif`; };
function textoC(g, t, x, y, n, c, { w = 620, p = 800, f = 'Bricolage', lin = 1.18, al = 'center', max = 3 } = {}) { fonte(g, n, p, f); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'alphabetic'; let l = quebra(g, t, w); if (l.length > max && n > 22) return textoC(g, t, x, y, n - 3, c, { w, p, f, lin, al, max }); l.forEach((s, i) => g.fillText(s, x, y + i * n * lin)); return y + (l.length - 1) * n * lin; }
const arco = (a, b) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, d = Math.hypot(b[0] - a[0], b[1] - a[1]); return [mx, my - d * 0.18]; }, em = (a, c, b, t) => [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1]];
function trecho(g, a, b, t, cor, e, tracejado, grosso = 5) { if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.01) return; const c = arco(a, b), N = 28; g.beginPath(); for (let i = 0; i <= N * t; i++) { const p = em(a, c, b, i / N); i ? g.lineTo(...p) : g.moveTo(...p); } if (t < 1) g.lineTo(...em(a, c, b, t)); g.strokeStyle = cor; g.lineWidth = grosso / e; g.lineCap = 'round'; g.setLineDash(tracejado ? [2 / e, 11 / e] : []); g.stroke(); g.setLineDash([]); }
const selo = (g, p, s, e, cor, r = 24) => { g.save(); g.translate(...p); g.scale(1 / e, 1 / e); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = cor; g.fill(); g.lineWidth = 4; g.strokeStyle = COR.tinta; g.stroke(); g.font = `${r * 1.15}px system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, 2); g.restore(); };
const ABRE = 1900, FECHA = 3600;
export const total = (R) => ABRE + R.dura.reduce((a, b) => a + b, 0) + FECHA;
export function quadro(g, R, ms) {
  terra ||= new Path2D(TERRA); linhas ||= new Path2D(FRONTEIRAS); R.pt ||= caminho(R.idas); R.foco ||= ponto(...LUGAR[R.idas[0]].c);
  let i = -1, t = 0, r = ms - ABRE; if (r >= 0) { i = 0; while (i < R.cenas.length && r >= R.dura[i]) r -= R.dura[i++]; t = i < R.cenas.length ? r / R.dura[i] : r / FECHA; }
  const fim = i >= R.cenas.length, k = Math.max(0, Math.min(R.cenas.length - 1, i)), P = R.pt, ida = k && !fim ? suave(t / 0.55) : 1, de = P[Math.max(0, k - 1)], para = P[k];
  const perto = (a, b) => Math.max(1.5, Math.min(9, 400 / Math.max(28, Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1]) * 1.3))), escala = (j) => (j <= 0 ? 5 : perto(P[j - 1], P[j])); let e, cx, cy;
  const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), todo = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], eT = Math.max(0.66, Math.min(5, 560 / Math.max(60, Math.max(...xs) - Math.min(...xs)), 360 / Math.max(40, Math.max(...ys) - Math.min(...ys))));
  if (i < 0) { const u = suave(ms / ABRE); e = entre(1.3, 5, u); cx = R.foco[0]; cy = R.foco[1]; } else if (fim) { const u = suave(t * 3); e = Math.exp(entre(Math.log(escala(k)), Math.log(eT), u)); cx = entre(para[0], todo[0], u); cy = entre(para[1], todo[1], u); }
  else { const meio = escala(k), u = suave(t / 0.5); e = Math.exp(entre(Math.log(escala(k - 1)), Math.log(meio), u)); cx = entre(de[0], (para[0] * 1.6 + de[0] * 0.4) / 2, u); cy = entre(de[1], (para[1] * 1.6 + de[1] * 0.4) / 2, u); if (!k) { cx = para[0]; cy = para[1]; } }
  const Y0 = 420; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = COR.mar; g.fillRect(0, 0, L, A); g.save(); g.translate(L / 2, Y0); g.scale(e, e); g.translate(-cx, -cy);
  for (const d of [-1000, 0, 1000]) { const a = (d - cx) * e + L / 2; if (a > L || a + 1000 * e < 0) continue; g.save(); g.translate(d, 0); g.fillStyle = COR.terra; g.fill(terra); g.strokeStyle = COR.linha; g.lineWidth = 0.9 / e; g.stroke(linhas); g.restore(); }
  // a trilha de quem foge, pontilhada, e sempre um passo à frente
  if (!R.busca && i >= 0) { const ate = R.rota.indexOf(R.cenas[k].ela), l = R.rota.slice(0, fim ? R.rota.length : ate + 1); let x0 = P[0][0], ant = null; for (const [j, c] of l.entries()) { const p = vira(ponto(...LUGAR[c].c), x0); x0 = p[0]; if (ant) trecho(g, ant, p, !fim && j === l.length - 1 && R.cenas[k - 1]?.ela !== R.cenas[k].ela ? suave((t - 0.3) / 0.6) : 1, COR.ela, e, true, 7); ant = p; } if (ant && !fim) selo(g, ant, '🎩', e, COR.ela, 22); }
  for (let j = 1; j <= k; j++) trecho(g, P[j - 1], P[j], j === k ? ida : 1, R.cenas[j].tipo === 'erro' ? COR.erro : COR.eu, e, false, 6);
  for (let j = 0; j <= k; j++) { if (j === k && ida < 1) continue; g.beginPath(); g.arc(...P[j], 8 / e, 0, 7); g.fillStyle = R.cenas[j].tipo === 'erro' ? COR.erro : COR.papel; g.fill(); }
  const eu = k ? em(de, arco(de, para), para, ida) : para; if (i >= 0) selo(g, eu, R.avatar || '🔎', e, COR.eu, 26); g.restore();
  // o alto
  const gr = g.createLinearGradient(0, 0, 0, 190); gr.addColorStop(0, 'rgba(23,14,40,.95)'); gr.addColorStop(1, 'rgba(23,14,40,0)'); g.fillStyle = gr; g.fillRect(0, 0, L, 190);
  textoC(g, 'Rastro da Miragem', 40, 66, 34, COR.papel, { al: 'left', max: 1 }); textoC(g, R.pasta ? `Pasta nº ${R.pasta}` : 'Melhores momentos', L - 40, 64, 25, COR.eu, { al: 'right', p: 700, f: 'Figtree', max: 1, w: 320 });
  if (i < 0) { const u = suave(ms / 500), y = 830; g.globalAlpha = u; caixa(g, 40, y - 90, L - 80, 400, 34, COR.papel); textoC(g, 'Melhores momentos', L / 2, y - 18, 30, '#8a4a6a', { p: 800, f: 'Figtree' }); const z = textoC(g, maiu(R.tesouro || 'O caso'), L / 2, y + 62, 56, COR.tinta, { w: 560, max: 3, lin: 1.08 }); textoC(g, `Com ${R.nome}`, L / 2, Math.min(y + 270, z + 62), 30, COR.tinta, { p: 600, f: 'Figtree', max: 1 }); g.globalAlpha = 1; return; }
  if (!fim) {
    const s = k ? suave((t - 0.38) / 0.22) : suave(t / 0.14), y = 790 + (1 - s) * 560; if (k && s < 1) cartao(g, R, k - 1, 790, 1 - s); g.save(); cartao(g, R, k, y, 1); g.restore();
    return;
  }
  // o fecho: o carimbo, o rosto e os três números
  const s = suave((t - 0.12) / 0.12), y = 760 + (1 - suave(t / 0.14)) * 600; caixa(g, 36, y, L - 72, 480, 36, COR.papel); const cara = R.rosto && (R.ok || R.v.aberto) ? R.rosto : null; if (cara) { g.save(); g.beginPath(); g.roundRect(70, y + 36, 190, 190, 28); g.clip(); g.drawImage(cara, 70, y + 36, 190, 190); g.restore(); }
  const mx = cara ? 290 : 70, lw = L - 72 - mx + 10; textoC(g, R.quem != null ? GANGUE[R.quem].nome : maiu(R.tesouro || ''), mx, y + 88, 42, COR.tinta, { al: 'left', w: lw, max: 2, lin: 1.05 }); textoC(g, R.lance, mx, y + 178, 25, '#5a4a68', { al: 'left', w: lw, p: 600, f: 'Figtree', max: 3, lin: 1.22 });
  R.nums.forEach(([n, q], j) => { const x = 36 + (L - 72) * ((j + 0.5) / 3), u = suave((t - 0.2 - j * 0.05) / 0.15); g.globalAlpha = u; textoC(g, String(n), x, y + 352, 58, COR.tinta, { max: 1, w: 210 }); textoC(g, q, x, y + 396, 26, '#5a4a68', { p: 700, f: 'Figtree', max: 1 }); g.globalAlpha = 1; });
  if (s > 0) { g.save(); g.translate(L / 2, y - 36); g.rotate(-0.07); g.scale(2.2 - 1.2 * s, 2.2 - 1.2 * s); g.globalAlpha = s; fonte(g, 62, 800); const w = g.measureText(R.fecho).width + 64, c = R.ok ? '#1f7a55' : '#b4472f'; caixa(g, -w / 2, -48, w, 96, 18, c); g.lineWidth = 5; g.strokeStyle = COR.papel; g.beginPath(); g.roundRect(-w / 2 + 9, -39, w - 18, 78, 12); g.stroke(); g.fillStyle = COR.papel; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(R.fecho, 0, 4); g.restore(); g.globalAlpha = 1; }
  textoC(g, 'tiagomiranda83.github.io/miragem', L / 2, y + 450, 22, '#8a7a94', { p: 600, f: 'Figtree', max: 1 });
}
function cartao(g, R, k, y, alfa) {
  const c = R.cenas[k]; g.globalAlpha = alfa; caixa(g, 36, y, L - 72, 440, 34, COR.papel); g.save(); g.beginPath(); g.roundRect(56, y + 20, L - 112, 268, 22); g.clip(); if (c.foto) g.drawImage(c.foto, 56, y - 10, L - 112, 304); else { g.fillStyle = '#8fd0ee'; g.fillRect(56, y + 20, L - 112, 268); } g.restore();
  fonte(g, 32, 800); const n = `${k + 1}. ${LUGAR[c.cid].nome}`, w = Math.min(520, g.measureText(n).width + 44); caixa(g, 76, y + 236, w, 62, 16, c.tipo === 'erro' ? '#b4472f' : COR.tinta); textoC(g, n, 98, y + 278, 32, COR.papel, { al: 'left', w: 480, max: 1 });
  textoC(g, c.t, L / 2, y + 348, 31, COR.tinta, { w: 590, p: 700, f: 'Figtree', max: 2, lin: 1.25 }); g.globalAlpha = 1;
}

// ---------- a janela, com gravar e mandar ----------
const TIPOS = ['video/mp4;codecs=avc1.42E01E', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'];
export const podeGravar = () => { try { return !!HTMLCanvasElement.prototype.captureStream && typeof MediaRecorder !== 'undefined' && TIPOS.some((x) => MediaRecorder.isTypeSupported(x)); } catch { return false; } };
async function manda(blob, nome, ctx) {
  const f = new File([blob], nome, { type: blob.type }); try { if (navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f], title: 'Rastro da Miragem' }); return; } } catch (e) { if (e.name === 'AbortError') return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 20000); ctx.avisar('Guardado nos seus arquivos.');
}
let aberto = null;
// uma janela só para tudo o que passa em tela de celular: `F` diz o que pintar, quanto dura, onde estão as paradas e como chamar o arquivo
async function janela(F, ctx) {
  aberto?.fecha(); const d = document.createElement('div'); d.className = 'replayR'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', F.titulo);
  d.innerHTML = `<div class="molduraR"><canvas width="${L}" height="${A}" role="img"></canvas><p class="esperaR">Revelando o filme…</p></div><nav><button data-r="fecha" aria-label="Fechar">✕</button><button data-r="toca">Pausar</button><button data-r="imagem" class="bt claro" aria-label="Mandar imagem">Imagem</button>${podeGravar() ? '<button data-r="video" class="bt" aria-label="Mandar vídeo">Vídeo</button>' : ''}</nav>`;
  document.body.append(d); const c = d.querySelector('canvas'), g = c.getContext('2d'), q = (x) => d.querySelector(`[data-r=${x}]`), quieto = liga('calmo') || matchMedia('(prefers-reduced-motion: reduce)').matches, antes = document.activeElement; c.setAttribute('aria-label', F.legenda); let ms = 0, roda = false, ult = 0, vivo = true, grava = null, fim = 0, video = null;
  const pinta = () => F.pinta(g, Math.min(ms, fim - 1)), rotulo = () => { q('toca').textContent = grava ? 'Gravando…' : roda ? 'Pausar' : ms >= fim ? 'Ver de novo' : 'Continuar'; };
  const anda = (t) => { if (!vivo) return; if (roda) { ms += Math.max(0, Math.min(80, t - ult)); ult = t; pinta(); if (ms >= fim) { roda = false; rotulo(); grava?.(); } } requestAnimationFrame(anda); }, toca = (de) => { if (de !== undefined) ms = de; ult = performance.now(); roda = true; rotulo(); };
  const fecha = () => { if (!vivo) return; vivo = false; d.remove(); aberto = null; removeEventListener('keydown', tecla, true); antes?.focus?.({ preventScroll: true }); };
  // com paradas (a retrospectiva), tocar na beirada vai e volta; sem paradas, tocar pausa
  const pula = (k) => { const l = F.paradas, j = l.findLastIndex((x) => x <= ms), x = Math.max(0, Math.min(l.length - 1, j + k)); ms = quieto ? (l[x + 1] ?? fim) - 60 : l[x]; if (quieto) { roda = false; pinta(); rotulo(); } else toca(); };
  function tecla(e) { if (e.key === 'Escape') { e.stopPropagation(); fecha(); } else if (F.paradas && !grava && ['ArrowRight', 'ArrowLeft'].includes(e.key)) { e.stopPropagation(); pula(e.key === 'ArrowRight' ? 1 : -1); } } aberto = { fecha }; addEventListener('keydown', tecla, true); q('fecha').focus();
  const faz = {
    fecha, toca() { if (grava) return; if (roda) { roda = false; rotulo(); } else toca(ms >= fim ? 0 : undefined); },
    async imagem() { if (grava) return; roda = false; if (!F.paradas) ms = fim; else ms = Math.min(fim - 1, (F.paradas.find((x) => x > ms) ?? fim) - 60); pinta(); rotulo(); const b = await new Promise((ok) => c.toBlob(ok, 'image/png')); if (b) manda(b, `${F.arquivo}.png`, ctx); },
    async video() {
      if (grava) return; const tipo = TIPOS.find((x) => MediaRecorder.isTypeSupported(x)), fluxo = c.captureStream(30), m = new MediaRecorder(fluxo, { mimeType: tipo, videoBitsPerSecond: 5e6 }), l = []; m.ondataavailable = (e) => { if (e.data.size) l.push(e.data); };
      const acabou = new Promise((ok) => { m.onstop = ok; }); d.classList.add('gravaR'); grava = () => { setTimeout(() => m.state !== 'inactive' && m.stop(), 350); }; ms = 0; pinta(); m.start(500); toca(0); await acabou; grava = null; d.classList.remove('gravaR'); fluxo.getTracks().forEach((t) => t.stop()); if (!vivo) return; rotulo();
      video = new Blob(l, { type: tipo.split(';')[0] }); const b = q('video'); b.textContent = 'Mandar agora'; b.removeAttribute('aria-label'); b.dataset.r = 'pronto'; ctx.avisar('Vídeo pronto. Toque em “Mandar agora”.'); // mandar precisa de um toque novo
    },
    pronto() { manda(video, `${F.arquivo}.${video.type.includes('mp4') ? 'mp4' : 'webm'}`, ctx); },
  };
  d.addEventListener('click', (e) => { const b = e.target.closest('[data-r]'); if (b) faz[b.dataset.r]?.(); else if (e.target === d) fecha(); else if (e.target === c && !grava) { if (!F.paradas) faz.toca(); else { const k = c.getBoundingClientRect(); pula(e.clientX - k.left < k.width * 0.3 ? -1 : 1); } } });
  await F.prepara(); try { await Promise.all([document.fonts.load('800 40px Bricolage'), document.fonts.load('700 30px Figtree')]); } catch { /* vai com a letra do aparelho */ } if (!vivo) return null; fim = F.dura(); d.classList.add('prontoR'); if (quieto) { ms = F.paradas ? (F.paradas[1] ?? fim) - 60 : fim; pinta(); rotulo(); } else toca(0); requestAnimationFrame(anda);
  return { c, fim, vai: (x) => { roda = false; ms = x; pinta(); }, video: () => video };
}
export async function abre(v, ctx) {
  const eu = ctx.jog?.(ctx.eu), R = roteiro(v, v.roda ? v.roda.map((x) => x.n).join(', ') : eu?.nome || 'você'); R.avatar = eu?.avatar;
  const z = await janela({ titulo: 'Melhores momentos', arquivo: 'miragem-caso', legenda: `${R.cenas.map((c) => `${LUGAR[c.cid].nome}: ${c.t}`).join(' ')} ${R.lance}`, prepara: () => prepara(R), dura: () => total(R), pinta: (g, ms) => quadro(g, R, ms) }, ctx); return z && { ...z, R };
}

// ---------- a retrospectiva: a carreira inteira em telas que passam sozinhas ----------
const conta = (n, t) => Math.round(n * suave(t / 0.45)).toLocaleString('pt-BR'), pl = (n, a, b) => (n === 1 ? a : b);
// que tipo de detetive é: sai do que a pessoa mais fez, e nenhum é melhor que o outro
const TIPO = [
  ['Ouvido de ouro', '👂', (c, n) => c.falas / n / 9, 'Fala com todo mundo, até com quem não perguntou nada.'], ['Faro para mentira', '🕵️', (c, n) => (c.frente + (c.mentiras || 0) * 0.15) / n / 0.35, 'Mentiu perto de você, você levanta a sobrancelha.'], ['Olho de lince', '🔎', (c, n) => (c.cena + c.vest + c.flagra) / n / 1.3, 'Acha um relógio de bolso numa multidão.'],
  ['Mestre da virada', '📱', (c, n) => (c.virada * 3) / n, 'Perde o primeiro tempo só para ganhar no segundo.'], ['Explorador sem mapa', '🧭', (c, n) => c.erros / n / 2.2, 'Errou o caminho e conheceu três cidades a mais. Valeu.'], ['Cabeça de gelo', '🧊', (c, n) => (c.reto || 0) / n / 0.5, 'Vai direto, sem desvio e sem pressa.'], ['Coração mole', '💛', (c, n, car) => car.poupou?.length / 3, 'Prende e pede pena leve. A cela tem até almofada.'],
];
function telasR(car, nome, avatar, titulo) {
  const c = new Proxy(car.conta, { get: (o, k) => o[k] || 0 }), n = Math.max(1, car.casos), selos = car.selos.filter((x) => LUGAR[x]), vis = Object.entries(car.visitas).filter(([x]) => LUGAR[x]).sort((a, b) => b[1] - a[1])[0], fre = Object.entries(car.vezes).filter(([x]) => GANGUE[x]).sort((a, b) => b[1] - a[1])[0], tipo = TIPO.map((t) => [t, t[2](c, n, car) || 0]).sort((a, b) => b[1] - a[1])[0][0], voltas = c.km / 40075, D = {};
  const gente = (g, t, y, s, cor, x = {}) => { g.globalAlpha = suave((x.t ?? 1) / 0.16); const z = textoC(g, t, L / 2, y, s, cor, x); g.globalAlpha = 1; return z; }, b = (t, k) => Math.max(0, t - k * 0.09), rotulo = (g, t, tx, cor = COR.papel) => gente(g, tx, 210, 36, cor, { p: 700, f: 'Figtree', t, w: 580, lin: 1.25 });
  const l = [
    ['#5f43a8', `A volta ao mundo de ${nome}.`, (g, t) => { bolas(g, t, '#7a5cc8'); g.font = `${200 * suave(t / 0.2)}px system-ui`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(avatar || '🔎', L / 2, 440); gente(g, 'A volta ao mundo de', 660, 40, '#e6dcff', { p: 700, f: 'Figtree', t: b(t, 1) }); gente(g, nome, 760, 92, COR.papel, { t: b(t, 1.5), max: 2, lin: 1 }); gente(g, titulo, 920, 38, COR.eu, { p: 700, f: 'Figtree', t: b(t, 2.4) }); }],
    ['#1c3f5f', `${selos.length} lugares visitados.`, (g, t) => { const e = 0.7; terra ||= new Path2D(TERRA); g.save(); g.translate(10, 400); g.scale(e, e); g.fillStyle = '#3a6a8f'; g.fill(terra); g.restore(); const q = Math.ceil(selos.length * suave(t / 0.6)); selos.slice(0, q).forEach((x, i) => { const [a, y] = ponto(...LUGAR[x].c), novo = i > q - 4 && t < 0.6; g.beginPath(); g.arc(10 + a * e, 400 + y * e, novo ? 13 : 6.5, 0, 7); g.fillStyle = novo ? '#fff' : COR.eu; g.fill(); }); rotulo(g, t, 'Você já pôs o pé em'); gente(g, conta(selos.length, t), 340, 130, COR.eu, { t: b(t, 0.5) }); gente(g, `${pl(selos.length, 'lugar', 'lugares')} do mapa, de ${TUDO}`, 860, 40, COR.papel, { p: 700, f: 'Figtree', t: b(t, 2) }); gente(g, selos.length >= TUDO ? 'Acabou o mapa. Que tal inventar um país?' : selos.length < 20 ? 'O passaporte ainda cheira a novo.' : 'O passaporte pediu mais páginas.', 930, 30, '#bcd6ea', { p: 600, f: 'Figtree', t: b(t, 3) }); }],
    ['#c9484f', `${Math.round(c.km)} quilômetros.`, (g, t) => { rotulo(g, t, 'Somando todas as viagens, foram'); gente(g, `${conta(c.km, t)}`, 350, 122, COR.papel, { t: b(t, 0.5), max: 1 }); gente(g, 'quilômetros', 410, 42, '#ffd9d2', { p: 700, f: 'Figtree', t: b(t, 0.8) }); g.save(); g.translate(L / 2, 720); g.beginPath(); g.arc(0, 0, 170, 0, 7); g.fillStyle = '#2f6fb0'; g.fill(); g.clip(); terra ||= new Path2D(TERRA); g.scale(0.9, 0.9); g.translate(-((t * 900) % 1000) - 200, -230); g.fillStyle = '#6fb58a'; g.fill(terra); g.translate(1000, 0); g.fill(terra); g.restore(); const a = -Math.PI / 2 + Math.PI * 2 * Math.min(voltas >= 1 ? 3 : voltas, 3) * suave(t / 0.7); g.beginPath(); g.arc(L / 2, 720, 215, -Math.PI / 2, a); g.strokeStyle = COR.eu; g.lineWidth = 9; g.lineCap = 'round'; g.stroke(); g.font = '58px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('✈️', L / 2 + Math.cos(a) * 215, 720 + Math.sin(a) * 215); gente(g, voltas >= 1 ? `São ${voltas.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} voltas na Terra. Ela ficou tonta.` : `Faltam ${Math.round(40075 - c.km).toLocaleString('pt-BR')} para a primeira volta na Terra.`, 1030, 38, COR.papel, { p: 700, f: 'Figtree', t: b(t, 3), lin: 1.25 }); }],
    vis && ['#1f6b57', `Lugar mais visitado: ${LUGAR[vis[0]].nome}.`, (g, t) => { rotulo(g, t, 'O lugar que já conhece você pelo nome é'); if (D.cid) { const u = suave(t / 0.25); g.save(); g.translate(L / 2, 620); g.rotate(-0.05 * u); g.scale(u, u); caixa(g, -320, -200, 640, 430, 18, COR.papel); g.beginPath(); g.rect(-300, -180, 600, 320); g.clip(); g.drawImage(D.cid, -330, -180, 660, 330); g.restore(); } gente(g, LUGAR[vis[0]].nome, 1000, 74, COR.eu, { t: b(t, 2), max: 2, lin: 1.02 }); gente(g, `${vis[1]} ${pl(vis[1], 'visita', 'visitas')}. Já dá para pedir o café sem falar nada.`, 1130, 32, COR.papel, { p: 700, f: 'Figtree', t: b(t, 3), lin: 1.25 }); }],
    fre && ['#e0a63a', `Quem você mais prendeu: ${GANGUE[fre[0]].nome}.`, (g, t) => { rotulo(g, t, 'Quem mais andou no seu banco de trás foi', COR.tinta); if (D.fre) { const u = suave(t / 0.25); g.save(); g.translate(L / 2, 600); g.scale(u, u); g.beginPath(); g.arc(0, 0, 214, 0, 7); g.fillStyle = COR.papel; g.fill(); g.beginPath(); g.arc(0, 0, 196, 0, 7); g.clip(); g.drawImage(D.fre, -196, -196, 392, 392); g.restore(); } gente(g, GANGUE[fre[0]].nome, 930, 66, COR.tinta, { t: b(t, 2), max: 2, lin: 1.05 }); gente(g, `${fre[1]} ${pl(fre[1], 'prisão', 'prisões')}. ${fre[1] > 2 ? 'Já pergunta pela sua família.' : 'Mandou um cartão no seu aniversário.'}`, 1070, 34, COR.tinta, { p: 700, f: 'Figtree', t: b(t, 3), lin: 1.25 }); }],
    c.falas > 0 && ['#7a2f5a', `${c.falas} conversas.`, (g, t) => { rotulo(g, t, 'Você ouviu'); gente(g, conta(c.falas, t), 380, 170, COR.papel, { t: b(t, 0.5) }); gente(g, pl(c.falas, 'pessoa', 'pessoas'), 450, 46, '#f6cfe2', { p: 700, f: 'Figtree', t: b(t, 0.8) }); const k = Math.min(40, c.falas), m = Math.min(k, Math.round(k * (c.mentiras / Math.max(1, c.falas)))); for (let i = 0; i < k; i++) { const u = suave((t - 0.15 - i * 0.008) / 0.1); g.globalAlpha = u; g.font = '44px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(i < m ? '🤥' : '🙂', 90 + (i % 8) * 77, 590 + Math.floor(i / 8) * 76); g.globalAlpha = 1; } gente(g, c.mentiras ? `${c.mentiras.toLocaleString('pt-BR')} ${pl(c.mentiras, 'mentiu', 'mentiram')} para você. ${pl(c.mentiras, 'A pessoa manda', 'Todas mandam')} desculpas.` : 'Ninguém mentiu. Ou você ainda não percebeu.', 1060, 36, COR.papel, { p: 700, f: 'Figtree', t: b(t, 3.4), lin: 1.25 }); }],
    c.virada > 0 && ['#2b2338', `${c.virada} casos de virada.`, (g, t) => { rotulo(g, t, 'Quando parecia perdido, você virou'); gente(g, conta(c.virada, t), 560, 300, COR.eu, { t: b(t, 0.6) }); gente(g, pl(c.virada, 'caso', 'casos'), 660, 60, COR.papel, { p: 700, f: 'Figtree', t: b(t, 1) }); g.font = '130px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('📱', L / 2, 840 + Math.sin(t * 20) * 8); gente(g, 'Quem fugiu postou. Você leu.', 1030, 38, '#d8cff0', { p: 700, f: 'Figtree', t: b(t, 3) }); }],
    ['#2f6fb0', `Tipo de detetive: ${tipo[0]}.`, (g, t) => { bolas(g, t, '#4a8ac8'); rotulo(g, t, 'E, juntando tudo, o seu tipo de detetive é'); g.font = `${220 * suave((t - 0.12) / 0.15)}px system-ui`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(tipo[1], L / 2, 520); gente(g, tipo[0], 790, 82, COR.eu, { t: b(t, 2.4), max: 2, lin: 1.02 }); gente(g, tipo[3], 960, 38, COR.papel, { p: 700, f: 'Figtree', t: b(t, 3.2), lin: 1.28 }); }],
    ['#2d1b38', 'O resumo.', (g, t) => { rotulo(g, t, `${nome}, ${titulo}`, COR.eu); caixa(g, 50, 290, L - 100, 720, 36, COR.papel); [[String(car.casos), pl(car.casos, 'caso resolvido', 'casos resolvidos')], [String(selos.length), pl(selos.length, 'lugar', 'lugares')], [Math.round(c.km).toLocaleString('pt-BR'), 'quilômetros'], [String(car.presos.length), pl(car.presos.length, 'pessoa presa', 'pessoas presas')]].forEach(([x, q], i) => { const u = suave((t - 0.06 - i * 0.05) / 0.12); g.globalAlpha = u; textoC(g, x, 105, 410 + i * 132, 84, COR.tinta, { al: 'left', max: 1 }); textoC(g, q, L - 105, 404 + i * 132, 31, '#6a5a78', { al: 'right', p: 700, f: 'Figtree', max: 1, w: 260 }); g.globalAlpha = 1; }); g.fillStyle = '#e8ddc8'; g.fillRect(105, 860, L - 210, 3); textoC(g, `${tipo[1]} ${tipo[0]}`, L / 2, 940, 42, COR.tinta, { max: 1, w: 540 }); gente(g, 'Rastro da Miragem', 1110, 50, COR.papel, { t: b(t, 2) }); gente(g, 'tiagomiranda83.github.io/miragem', 1160, 27, '#c9bcd8', { p: 600, f: 'Figtree', t: b(t, 2) }); }],
  ].filter(Boolean);
  return { l, async prepara() { await Promise.all([vis && img(cidade(LUGAR[vis[0]], 17, 'rt').replace(' preserveAspectRatio="xMidYMax slice"', ''), 1320, 660).then((x) => { D.cid = x; }), fre && img(retrato(GANGUE[fre[0]]), 400, 400).then((x) => { D.fre = x; })]); } };
}
const TUDO = Object.values(LUGAR).filter((c) => !c.imag).length, TELA_MS = 4300;
const bolas = (g, t, c) => { g.fillStyle = c; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc((i * 167) % 760 - 20, 120 + ((i * 263) % 1100) + Math.sin(t * 5 + i) * 18, 40 + (i % 4) * 34, 0, 7); g.globalAlpha = 0.35; g.fill(); } g.globalAlpha = 1; };
export const podeRetro = (car) => car.casos >= 3 && car.selos.length > 2;
export async function retro(car, titulo, ctx) {
  const eu = ctx.jog?.(ctx.eu), T = telasR(car, eu?.nome || 'você', eu?.avatar, titulo), n = T.l.length, paradas = T.l.map((_, i) => i * TELA_MS);
  return janela({ titulo: 'Retrospectiva', arquivo: 'miragem-retrospectiva', legenda: T.l.map((x) => x[1]).join(' '), prepara: T.prepara, dura: () => n * TELA_MS, paradas, pinta(g, ms) { const i = Math.min(n - 1, Math.floor(ms / TELA_MS)), t = (ms - i * TELA_MS) / TELA_MS; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = T.l[i][0]; g.fillRect(0, 0, L, A); T.l[i][2](g, t); for (let j = 0; j < n; j++) { const w = (L - 60 - (n - 1) * 8) / n, x = 30 + j * (w + 8); caixa(g, x, 34, w, 9, 4, 'rgba(255,255,255,.34)'); if (j <= i) caixa(g, x, 34, Math.max(9, w * (j < i ? 1 : t)), 9, 4, '#fff'); } } }, ctx);
}
