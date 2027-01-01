// Praça em dupla: uma pessoa lê as charadas, a outra vê a multidão. No meio do caminho, trocam de lugar. Serve para conversar
// na sala de casa, para jogar longe (a charada vai por escrito) e para um aparelho só, passando de mão em mão.
import { erro, inteiro, jm, seq } from '../util.js?v=1abdb575';
import { dados } from '../miragem/caso.js?v=1abdb575';
import { LUGAR, TODAS, noLugar } from '../miragem/imaginario.js?v=1abdb575';
import { LARG, VINHETAS, cenaPraca, dizAlguem, dizVin, lupa, monta } from '../miragem/praca.js?v=1abdb575';
import { estrelas, notaDe, novaPeca, premia } from '../miragem/especial.js?v=1abdb575';

const N = 6, METADE = 3, FUNDO = ['bem lá no fundo', 'bem lá no fundo', 'do meio para o fundo', 'do meio para o fundo', 'do meio para a frente', 'do meio para a frente', 'bem na frente', 'bem na frente'];
const alvoDe = (e) => e.alvos[e.ja.length], lugarDe = (e) => { const v = e.vagas.find((x) => x[0] === 'v' && x[3] === alvoDe(e)); return [`Está ${v[2] < LARG / 3 ? 'do lado esquerdo' : v[2] > (LARG * 2) / 3 ? 'do lado direito' : 'pelo meio'} da praça.`, `Está ${FUNDO[v[1]]}.`]; };
const dicas = (e) => [...dizVin(alvoDe(e)).r, ...lugarDe(e)];
const HISTORIA = [(c) => `Seis pessoas ${noLugar.em(c)} viram tudo e combinaram um jeito de não chamar atenção: só atendem por charada.`, (c) => `O bilhete da Íris foi rasgado em seis, e cada pedaço está com alguém na praça ${noLugar.de(c)}. No verso, em vez de nomes, charadas.`, (c) => `Vaga-Lume espalhou seis amigos pela praça ${noLugar.de(c)}. Para achar cada um, só por charada.`];
export default {
  id: 'dupla', nome: 'Praça em dupla', cor: '#2f8c5b', min: 1, max: 6, semPc: true,
  resumo: 'Uma pessoa lê a charada, a outra procura na multidão. Na metade, trocam de lugar.',
  regras: ['Metade da equipe lê as charadas e a outra metade vê a praça cheia. Ninguém vê as duas coisas.', 'Quem lê pode falar em voz alta ou mandar por escrito: nada depende de som nem de estar na mesma sala.', 'Quem procura toca na figura e confirma. São seis ao todo, e depois da terceira os papéis se invertem.', 'Com um aparelho só, ele passa de mão em mão: a charada some antes de a praça aparecer.'],
  criar(js) {
    const R = dados(`${Math.random()}`), cid = R.um(TODAS.filter((c) => c.tesouro)).id; for (;;) { const alvos = R.mistura(VINHETAS).slice(0, N), vagas = monta(R, { cid: LUGAR[cid], alvos, n: 16, cheia: 0.62 }); if (vagas) return { js, um: js.length < 2, cid, h: R.um([9, 11, 14, 16, 20]), vagas, alvos, ja: [], erros: 0, mandou: [], quase: null, le: js.filter((_, i) => i % 2 === 0), q: R.ate(60) }; }
  },
  vez: (e) => e.js,
  jogar(e, pid, m) {
    const le = e.um || e.le.includes(pid), ve = e.um || !e.le.includes(pid);
    if (m.manda !== undefined) { if (!le) erro('Quem lê é que manda.'); if (!inteiro(m.manda, 4) || e.mandou.includes(m.manda)) erro('Essa já foi.'); e.mandou.push(m.manda); return; }
    if (!ve) erro('Quem procura é a outra metade da equipe.'); const v = inteiro(m.toca, e.vagas.length) ? e.vagas[m.toca] : null; if (!v || v[0] !== 'v' || e.ja.includes(v[3])) erro('Toque em alguém da praça.');
    if (v[3] !== alvoDe(e)) { e.erros++; e.quase = v[3]; return `Não era. ${dizVin(v[3]).z}`; } e.quase = null; e.ja.push(v[3]); e.mandou = [];
    if (e.ja.length === N) { e.fim = { venceu: [...e.js], texto: 'Os seis foram encontrados!' }; return; } if (e.ja.length === METADE && !e.um) { e.le = e.js.filter((p) => !e.le.includes(p)); return 'Metade do caminho: agora os papéis se invertem!'; } return 'Achou! Vamos à próxima charada.';
  },
  // quem lê não recebe a praça; quem procura não recebe a charada, só o que mandaram por escrito
  visao(e, pid) { const fim = !!e.fim, le = e.um || e.le.includes(pid), ve = fim || e.um || !e.le.includes(pid), d = fim ? [] : dicas(e); return { js: e.js, um: e.um, cid: e.cid, h: e.h, ja: e.ja, erros: e.erros, q: e.q, le: e.le, papel: e.um ? 'tudo' : le ? 'le' : 've', vagas: ve ? e.vagas : null, dicas: le && !fim ? d : null, mandou: e.mandou, recados: ve && !fim ? e.mandou.map((i) => d[i]) : [], quase: e.quase, fim: e.fim || null }; },
  pontos: () => null, denovo: () => 'Outra praça', status: (v, ctx) => (v.fim ? '' : v.um ? '' : v.papel === 'le' ? `Você lê. Procura: ${v.js.filter((p) => !v.le.includes(p)).map((p) => ctx.nome(p, true)).join(', ')}` : `Você procura. Lê: ${v.le.map((p) => ctx.nome(p, true)).join(', ')}`).replace(/[<>&]/g, ''),
  musica: (v) => (v.fim ? { nome: 'triunfo', sem: v.q } : { nome: v.cid, sem: v.q, hora: v.h, tempo: 'sol', fundo: LUGAR[v.cid].fundo }),
  terminou(v) { premia('dupla', notaDe(Math.floor(v.erros / 2)), v.cid); },
  desenhar(v, ctx) {
    const L = ctx.local, c = LUGAR[v.cid]; if (L.n !== v.ja.length) Object.assign(L, { n: v.ja.length, quem: null, praca: false });
    const placar = `<ol class="achadosD" aria-label="${v.ja.length} de ${N} encontrados">${seq(N).map((i) => `<li class="${v.ja[i] ? 'tem' : ''}">${v.ja[i] ? lupa(['v', 0, 0, v.ja[i]]) : i + 1}</li>`).join('')}</ol>`, alto = `<header class="altoD"><h3>${c.nome}, ${v.h}h</h3><p>${HISTORIA[v.q % HISTORIA.length](c)}</p>${placar}</header>`;
    if (v.fim) return `<div class="rastro especialE duplaD">${alto}<section class="papel">${estrelas(notaDe(Math.floor(v.erros / 2)))}<h3>Seis charadas, seis abraços.</h3><p>${v.erros ? `Pelo caminho, ${v.erros} ${v.erros > 1 ? 'pessoas foram cumprimentadas' : 'pessoa foi cumprimentada'} por engano. Todas gostaram.` : 'Nenhum engano. Vocês ensaiaram?'}</p><ul class="quemD">${v.ja.map((k) => `<li>${lupa(['v', 0, 0, k])}<b>${dizVin(k).n}</b></li>`).join('')}</ul>${novaPeca()}</section></div>`;
    const charada = `<section class="papel charadaD" data-novo="ch${v.ja.length}"><h3>${v.ja.length + 1}ª charada</h3><blockquote>${v.dicas?.[0] || ''}</blockquote>${v.dicas ? v.dicas.map((t, i) => (i && (v.mandou.includes(i) || (v.um && L.mais?.[`${v.ja.length}.${i}`])) ? `<p class="extraD">${t}</p>` : '')).join('') : ''}`;
    const praca = () => { const quem = L.quem, x = quem != null ? v.vagas[quem] : null, marca = (y) => (v.ja.includes(y[3]) ? 'achouP' : ''), toque = (y, i) => (y[0] === 'v' && v.ja.includes(y[3]) ? '' : `role="button" tabindex="0" aria-label="${y[0] === 'v' ? 'Alguém ocupado' : 'Alguém de passagem'}" data-k="pp${i}" data-a="quem" data-x="${i}"`), chave = [v.cid, 'dupla', v.h, v.ja.join('.')].join('|'), s = globalThis.document?.querySelector?.('.pracaS'), tem = !!s?.firstChild && s.dataset.fixo === chave;
      return `<div class="palcoP ${L.pertoP ? 'pertoP' : ''}"><div class="rolaP" data-rola="${v.cid}" tabindex="-1">${tem ? `<svg class="pracaS" data-fixo="${chave}"></svg>` : cenaPraca(v.vagas, c, v.h, { toque, marca, chave })}</div>${quem == null ? '' : `<style>.pracaS [data-k="pp${quem}"] .alvoP { fill: rgba(255, 246, 200, .55); stroke: #d9402f; stroke-width: 3; }</style>`}<button class="zoomP" data-a="zoom" data-k="zoomP" aria-label="${L.pertoP ? 'Afastar' : 'Aproximar'}" aria-pressed="${!!L.pertoP}">${L.pertoP ? '−' : '+'}</button>${x ? `<div class="bolhaP" data-novo="bo${quem}">${lupa(x)}<p>${x[0] === 'v' ? 'É quem a charada descreve?' : dizAlguem(quem)}</p>${x[0] === 'v' ? `<button class="bt" data-k="esse" data-m="${jm({ toca: quem })}">É!</button>` : ''}<button class="discreto" data-a="quem" data-x="-1" data-k="calaP" aria-label="Fechar">✕</button></div>` : ''}</div>`; };
    if (v.um) {
      if (!L.praca) return `<div class="rastro especialE duplaD">${alto}${charada}<p class="miudo">Leia em voz alta para quem vai procurar, ou mostre rapidinho. Depois, passe o aparelho: a charada some.</p><div class="linha">${[1, 2, 3].filter((i) => !L.mais?.[`${v.ja.length}.${i}`]).slice(0, 1).map((i) => `<button class="bt claro" data-a="mais" data-x="${v.ja.length}.${i}" data-k="mais">${i === 1 ? 'Outra charada' : i === 2 ? 'De que lado?' : 'Na frente ou no fundo?'}</button>`).join('')}<button class="bt" data-a="vira" data-k="vira">Passar para quem procura</button></div></section></div>`;
      return `<div class="rastro especialE duplaD vendoD">${alto}${praca()}<p class="linha"><button class="bt claro" data-a="vira" data-k="vira">Voltar para a charada</button></p></div>`;
    }
    if (v.papel === 'le') return `<div class="rastro especialE duplaD">${alto}${charada}<p class="miudo">Leia em voz alta, ou mande por escrito para quem está vendo a praça.</p><div class="mandaD">${['Mandar esta charada', 'Mandar outra charada', 'Dizer de que lado está', 'Dizer se está na frente ou no fundo'].map((t, i) => `<button class="bt ${i ? 'claro' : ''}" data-k="ma${i}" ${v.mandou.includes(i) ? 'disabled' : `data-m="${jm({ manda: i })}"`}>${v.mandou.includes(i) ? 'Enviado' : t}</button>`).join('')}</div></section></div>`;
    return `<div class="rastro especialE duplaD vendoD">${alto}${v.recados.length ? `<ul class="recadosD">${v.recados.map((t) => `<li>✉️ ${t}</li>`).join('')}</ul>` : '<p class="miudo esperaD">Ouça a charada de quem está lendo, ou peça que mande por escrito. O recado aparece aqui.</p>'}${praca()}</div>`;
  },
  acoes: {
    quem(ctx, x) { const L = ctx.local; L.quem = +x < 0 || L.quem === +x ? null : +x; ctx.redesenhar(); }, vira(ctx) { const L = ctx.local; L.praca = !L.praca; L.quem = null; ctx.redesenhar(); }, mais(ctx, x) { (ctx.local.mais ||= {})[x] = true; ctx.redesenhar(); },
    zoom(ctx) { const e = document.querySelector('.rolaP'), L = ctx.local, w = e?.scrollWidth, x = e ? e.scrollLeft + e.clientWidth / 2 : 0, y = e ? e.scrollTop + e.clientHeight / 2 : 0; L.pertoP = !L.pertoP; ctx.redesenhar(); const d = document.querySelector('.rolaP'); if (d && w) { const k = d.scrollWidth / w; d.scrollLeft = x * k - d.clientWidth / 2; d.scrollTop = y * k - d.clientHeight / 2; } },
  },
};
