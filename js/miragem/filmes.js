// Minivídeos: três ou quatro quadros desenhados na hora, com a câmera andando e a legenda sempre escrita.
// Não têm som e não prendem ninguém: dá para pausar, voltar, pular e fechar. Com pouco movimento, só andam no toque.
// `quadros(tipo, x, v)` monta o filme; `tela(L, v)` desenha; `acoes` são os botões. Chega depois da abertura.
import { LUGAR, noLugar } from './imaginario.js?v=0e29fbf5';
import { MARAVILHAS, maravilhaDe } from '../dados/novas.js?v=0e29fbf5';
import { ERA, aqueceVista, cena, cidade, vista } from '../cenario.js?v=0e29fbf5';
import { B, G, O, T, Q, figurao, luxoDe, moeda, rep } from './luxo.js?v=0e29fbf5';
export { gente } from './luxo.js?v=0e29fbf5';
import { apurado } from './plantao.js?v=0e29fbf5';
import { liga } from './ajustes.js?v=0e29fbf5';
import { ESTILOS, VERSO, claquete } from './estudio.js?v=0e29fbf5';
import { roteiro } from './bilheteria.js?v=0e29fbf5';
import { filme as umDia } from './umdia.js?v=0e29fbf5';
import { filme as lenda } from './lendas.js?v=0e29fbf5';
export * as lendas from './lendas.js?v=0e29fbf5';
export * as temas from './temas.js?v=0e29fbf5';
export * as cine from './bilheteria.js?v=0e29fbf5';

// ---------- as maravilhas: três legendas para cada uma ----------
export const CONTO = {
  cairo: ['Há uns 4.500 anos, a Grande Pirâmide era branca e lisa, coberta de calcário polido.', 'Foi a construção mais alta do mundo por uns 3.800 anos.', 'Das sete maravilhas do mundo antigo, é a única ainda de pé.'],
  babilonia: ['Contam que um rei mandou plantar jardins em terraços, para uma rainha com saudade das montanhas.', 'Ninguém achou ruínas certas. Há quem procure em outra cidade, Nínive.', 'Até alguém provar, é a mais misteriosa das sete.'],
  olimpia: ['Zeus tinha doze metros, em ouro e marfim, e mal cabia no templo. E olhe que estava sentado.', 'A estátua se perdeu há uns 1.500 anos, mas acharam a oficina de Fídias, o escultor.', 'O estádio ainda está lá. Dá para correr nele, sem medalha.'],
  efeso: ['O templo de Ártemis tinha mais de cem colunas, cada uma da altura de um prédio de seis andares.', 'Queimaram, reconstruíram, desmontaram. Sobrou uma coluna, remontada com pedaços.', 'Conta a lenda que o incêndio foi na noite em que nasceu Alexandre, o Grande.'],
  bodrum: ['O rei Mausolo ganhou um túmulo de uns 45 metros, com uma carruagem no topo.', 'Terremotos derrubaram a obra, e cavaleiros usaram as pedras para fazer um castelo.', 'Quem diz “mausoléu” está falando dele, mesmo sem saber.'],
  rodes: ['O Colosso, uma estátua do deus Sol, tinha mais de trinta metros de bronze.', 'Ficou de pé por 54 anos. Um terremoto o quebrou na altura dos joelhos.', 'Hoje, dois cervos de bronze tomam conta da entrada do porto.'],
  alexandria: ['O farol passava dos cem metros. À noite, um fogo no topo guiava os navios.', 'Resistiu por mais de mil anos, até os terremotos. No lugar dele há uma fortaleza.', 'Em 1994, mergulhadores acharam pedras enormes no fundo do porto.'],
  chichen: ['Os maias ergueram a pirâmide há uns mil anos. São 365 degraus: um para cada dia.', 'Nos equinócios, a sombra vira uma serpente que desce a escada.', 'Dentro da pirâmide há outra, menor. E dentro dela, mais uma.'],
  rio: ['O Cristo foi inaugurado em 1931. As pedrinhas que o cobrem foram coladas à mão.', 'Muita gente escreveu nomes no verso das pedrinhas, e eles continuam lá, escondidos.', 'Os raios adoram a estátua: quase todo ano ela leva alguns.'],
  roma: ['O Coliseu ficou pronto no ano 80. Cabiam umas 50 mil pessoas.', 'Elevadores puxados por cordas faziam feras aparecerem no meio da arena.', 'Um pedaço caiu num terremoto, e as pedras foram parar em palácios da cidade.'],
  pequim: ['A muralha foi feita aos pedaços, durante mais de dois mil anos.', 'Somando todos os trechos, passa de 21 mil quilômetros.', 'Na massa de alguns trechos há arroz grudento. Colou muito bem.'],
  cusco: ['Os incas ergueram Machu Picchu por volta de 1450, com pedras encaixadas sem massa nenhuma.', 'A cidade foi abandonada uns cem anos depois, e a mata cobriu quase tudo.', 'Em 1911, um menino da região mostrou as ruínas ao explorador Hiram Bingham.'],
  petra: ['Os nabateus esculpiram a cidade na pedra cor-de-rosa há uns dois mil anos.', 'Canais escondidos levavam água para milhares de pessoas no meio do deserto.', 'Para chegar, é preciso atravessar uma fenda de mais de um quilômetro.'],
  agra: ['O Taj Mahal é uma declaração de amor: o túmulo da imperatriz Mumtaz Mahal, do século XVII.', 'Contam que trabalharam ali umas vinte mil pessoas e mil elefantes.', 'O mármore muda de cor: rosado de manhã, branco de dia, dourado com a lua.'],
  manaus: ['A Amazônia é a maior floresta tropical do mundo.', 'Uma em cada dez espécies conhecidas do planeta mora ali.', 'As árvores soltam tanta água no ar que formam rios voadores.'],
  halong: ['A lenda: um dragão desceu do céu e cuspiu joias no mar.', 'A ciência: a chuva e o mar esculpiram a pedra por milhões de anos.', 'São quase duas mil ilhas, e há cavernas dentro delas.'],
  foz: ['São cerca de 275 quedas, e o número muda com a água do rio.', 'A mais alta é a Garganta do Diabo, com uns 80 metros.', 'Dois países dividem o espetáculo: o Brasil e a Argentina.'],
  jeju: ['A ilha nasceu de um vulcão, o Hallasan, a montanha mais alta da Coreia do Sul.', 'A lava cavou túneis de quilômetros por baixo da terra.', 'Os avôs de pedra guardavam a entrada das aldeias.'],
  komodo: ['O maior lagarto do mundo mora em poucas ilhas da Indonésia.', 'Ele corre uns 20 quilômetros por hora. Não aposte corrida.', 'Os filhotes vivem em cima das árvores, longe da fome dos adultos.'],
  puertoprincesa: ['O rio corre uns oito quilômetros por dentro da montanha.', 'Perto da saída, a maré entra na caverna, e a água doce encontra a do mar.', 'Os visitantes entram de barco, de capacete e com uma lanterna.'],
  cabo: ['O topo da montanha é tão reto que parece passado a ferro: uns três quilômetros de ponta a ponta.', 'Quando as nuvens descem pela borda, dizem que puseram a toalha na mesa.', 'Moram ali umas 1.500 espécies de planta.'],
  pascoa: ['Quase todos os moais foram esculpidos na encosta de um vulcão e levados até o lugar deles.', 'Como? A tradição diz que eles andavam. Balançando, com cordas, talvez andassem mesmo.', 'Muitos têm corpo inteiro: só a cabeça ficou de fora da terra.'],
  stonehenge: ['Começou há uns cinco mil anos, com um fosso redondo. As pedras vieram depois.', 'As maiores pesam mais ou menos o mesmo que quatro elefantes.', 'No dia mais comprido do ano, o sol nasce alinhado com as pedras.'],
  angkor: ['Angkor Wat, do século XII, é o maior monumento religioso do mundo.', 'Nasceu hindu e depois virou budista.', 'Nas ruínas vizinhas, raízes de árvore abraçam as paredes.'],
  istambul: ['Santa Sofia ficou pronta no ano 537, em menos de seis anos de obra.', 'Durante quase mil anos, foi a maior catedral do mundo.', 'Já foi igreja, mesquita, museu e mesquita outra vez.'],
  atenas: ['O Partenon tem quase 2.500 anos, e era todo colorido.', 'As colunas são um pouquinho tortas, de propósito, para parecerem retas.', 'Já foi templo, igreja, mesquita e até depósito de pólvora.'],
  lalibela: ['São onze igrejas talhadas na rocha, de cima para baixo, há uns 800 anos.', 'A mais famosa tem forma de cruz, e o teto dela fica na altura do chão.', 'Contam que os anjos trabalhavam no turno da noite.'],
  quioto: ['O santuário é de Inari, que protege o arroz. As raposas levam os recados.', 'Cada portal foi presente de alguém: o nome e a data estão escritos nele.', 'O caminho sobe a montanha por uns quatro quilômetros.'],
};
// a cidade ao fundo dos filmes também muda de paisagem; só não entram as que têm moldura, porque tapariam os atores
const FUNDO = (id, s) => { const q = liga('vistas') ? vista(id, Math.abs(Math.trunc(+s || 0)) % 16, 'filme') : ''; return /janela|arco|rua|balao|estrada/.test(q) ? '' : q; };
const maiu = (s) => s[0].toUpperCase() + s.slice(1), semHtml = (s) => s.replace(/<[^>]*>/g, '');
const epoca = (id) => `<rect width="800" height="400" fill="#8fc9e8"/><rect y="250" width="800" height="80" fill="#cfe6ee"/>${O(640, 86, 40, '#ffe9a8')}${Q(170, 90, 74, 16, '#fff', 'opacity=".7"')}${Q(240, 78, 50, 13, '#fff', 'opacity=".7"')}<rect y="316" width="800" height="84" fill="${{ cairo: '#e6bb80', babilonia: '#e2b878', rodes: '#5fa3c4', alexandria: '#4f94b8', bodrum: '#8fae6f', efeso: '#8fae6f', olimpia: '#6b4a3c' }[id]}"/><g transform="translate(400 330) scale(1.3)">${ERA[id]('#ffd873')}</g>`;
export const temFilme = (cid) => !!CONTO[cid];
// cada quadro: { c: cidade ou nada, h: hora, cam: jeito da câmera, frente: desenho por cima, fundo: desenho no lugar da cidade, txt }
export function quadros(tipo, x, v) {
  if (tipo === 'mar') { const m = maravilhaDe(x), t = CONTO[x], antes = ERA[x]; return { titulo: m ? m.nome : LUGAR[x].nome, l: [{ ...(antes ? { fundo: epoca(x), velho: true } : { c: x, h: 6 }), cam: 'a', txt: t[0] }, { c: x, h: 12, cam: 'b', txt: t[1] }, { c: x, h: antes ? 17 : 20, cam: 'c', txt: t[2] }] }; }
  if (tipo === 'luxo') { const n = v.notas[x], [t, o, conta, f, h] = luxoDe(n.i), a = apurado(n, v.obj).map(semHtml).join(' '); return { titulo: t, l: [{ c: n.cid, h: 15, cam: 'a', txt: `Vídeo de um turista, ${noLugar.em(LUGAR[n.cid])}. A pessoa de cartola é quem você procura.` }, { c: n.cid, h: h || 13, cam: 'z', frente: f(), txt: o }, { c: n.cid, h: h || 18, cam: 'c', frente: G(400, 372, 2.7, figurao({ pose: 1 }), 'respira') + rep(6, (i) => moeda(280 + i * 46, 250 + (i % 3) * 30, i)), txt: conta }, { c: n.cid, h: h || 18, cam: 'z', frente: B(110, 60, 580, 220, '#fffaf0', 14) + B(110, 60, 580, 40, '#2b2338', 14) + `<text x="400" y="88" text-anchor="middle" font-size="22" font-weight="700" fill="#ffd873">O que o vídeo mostra</text>` + G(400, 200, 1.5, O(0, -10, 34, 'none', 'stroke="#8a5230" stroke-width="7"') + T('M24 14L48 38', '#8a5230', 10) + O(0, -10, 30, '#cfe6ee')) , txt: `Olhando com calma: ${a}` }] }; }
  if (tipo === 'marca') { const n = v.notas[x]; return n?.v ? roteiro({ g: 'MARCA', k: `${n.a}.${n.v}`, cid: n.cid, h: 16, s: n.i }) : null; }
  if (tipo === 'dia') return umDia(x); if (tipo === 'cine') return roteiro(x); if (tipo === 'lenda') return lenda(x);
  return typeof x === 'object' && x.l ? x : null; // filme montado por quem chama (memória, de trás para a frente)
}
const dura = (t) => Math.max(4800, 1900 + t.length * 66), parado = () => liga('calmo') || !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
let atual = null; // o que a pessoa está vendo agora, para o filme do recado
// um quadro do estúdio: cidade ou fundo do estilo, gente que se mexe e a moldura por cima
function quadroE(F, k, q) {
  const S = ESTILOS[k.e] || ESTILOS.normal, m = { ...F.m, q }; claquete(q, parado(), F.m.s); const ato = k.faz();
  return `<div class="telaF telaE est-${k.e}" data-novo="fe${F.id}${q}">${S.cidade && F.m.cid ? `<div class="fundoE">${cidade(LUGAR[F.m.cid], k.h ?? F.m.h, `f${q}`, FUNDO(F.m.cid, F.m.s))}</div>` : ''}<svg class="palcoE" viewBox="0 0 800 450" aria-hidden="true">${S.fundo ? S.fundo() : ''}<g class="atoE">${ato}</g>${S.sobre ? S.sobre(m) : ''}</svg></div>`;
}
// um quadro de “Um dia em…”: a cena de verdade, com a luz da hora, gente passando e o relógio do dia
function diaria(F, k, q) {
  claquete(q, parado(), 1); const a = (k.h / 24) * 360 - 90, prox = F.l[q + 1]; if (prox) aqueceVista(prox.c, prox.vista);
  return `<div class="telaF diaF" data-novo="di${k.c}${q}"><div class="fundoF cam-${parado() ? 'n' : k.cam}">${cena(LUGAR[k.c], k.h, { tempo: k.tempo, tag: `f${q}`, vista: k.vista, parada: parado() })}<svg class="genteD" viewBox="44.5 0 711 400" aria-hidden="true">${k.gente()}</svg></div><span class="horaD" aria-hidden="true"><svg viewBox="-20 -20 40 40"><circle r="18" fill="#16214d"/><path d="M-18 0a18 18 0 0 1 36 0z" fill="#8fd0f2"/><g transform="rotate(${a.toFixed(0)})"><path d="M0 0H12" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><circle cx="13" r="4" fill="#ffd54a"/></g></svg>${Math.floor(k.h)}h${k.h % 1 ? String(Math.round((k.h % 1) * 60)).padStart(2, '0') : ''}</span>${q ? '' : `<b class="nomeD">${F.titulo}</b>`}</div>`;
}
const vozE = (F, k, q) => { const S = ESTILOS[k.e]; return S?.verso && F.giro ? `<span class="versoF">${VERSO[F.m.s % VERSO.length][q % 3]}</span>` : S?.voz && F.giro ? `<span class="vozF">${S.voz[q % S.voz.length]}</span>` : ''; };
export function tela(L, v) {
  atual = v; const f = L.filme; if (!f) return ''; const F = quadros(f.tipo, f.x, v); if (!F) return ''; const q = Math.min(f.q, F.l.length - 1), k = F.l[q], fim = q === F.l.length - 1;
  return `<div class="filmeF ${f.pausa ? 'pausaF' : ''}" role="dialog" aria-modal="true" aria-label="${F.titulo}" data-novo="filme${f.tipo}"><div class="caixaF"><header><b>🎞️ ${F.titulo}</b><button data-a="ffecha" data-livre="1" data-k="ffecha" aria-label="Fechar o filme">✕</button></header>
    ${k.vivo ? diaria(F, k, q) : k.faz ? quadroE(F, k, q) : `<div class="telaF ${k.velho ? 'velhoF' : ''}" data-novo="ff${q}"><div class="fundoF cam-${parado() ? 'n' : k.cam || 'n'}">${k.fundo ? `<svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${k.fundo}</svg>` : cidade(LUGAR[k.c], k.h ?? 12, `f${q}`)}</div>${k.frente ? `<svg class="frenteF" viewBox="0 0 800 400" aria-hidden="true">${k.frente}</svg>` : ''}</div>`}
    <p class="legF" aria-live="polite">${k.faz ? vozE(F, k, q) : ''}<span class="dizF">${maiu(k.txt)}</span></p><p class="pontosF" aria-label="Quadro ${q + 1} de ${F.l.length}">${F.l.map((_, i) => `<i class="${i < q ? 'foi' : i === q ? 'e' : ''}"></i>`).join('')}</p>
    <nav><button data-a="fvai" data-livre="1" data-x="-1" data-k="fant" ${q ? '' : 'disabled'}>Voltar</button>${parado() ? '' : `<button data-a="fpausa" data-livre="1" data-k="fpausa" aria-pressed="${!!f.pausa}">${f.pausa ? 'Continuar' : 'Pausar'}</button>`}<button class="bt" data-a="${fim ? 'fsegue' : 'fvai'}" data-livre="1" data-x="1" data-k="fprox">${fim ? (f.fila?.length ? 'Próximo filme' : 'Fechar') : 'Próximo'}</button></nav></div></div>`;
}
function agenda(ctx) { const L = ctx.local, f = L.filme; if (!f || f.pausa || parado()) return; const F = quadros(f.tipo, f.x, atual), q = f.q, t = (f.t = {}); if (!F || q >= F.l.length - 1) return; ctx.depois(dura(F.l[q].txt), () => { if (L.filme === f && f.t === t && !f.pausa) { f.q++; agenda(ctx); ctx.redesenhar(); } }); }
export const abre = (ctx, tipo, x) => { ctx.local.filme = { tipo, x, q: 0 }; agenda(ctx); ctx.redesenhar(); };
// uma sessão: os filmes passam em fila. `poe` só prepara (para quem está desenhando a tela); `programa` também redesenha
export const poe = (ctx, bs) => { const [x, ...fila] = bs; if (!x) return; ctx.local.filme = { tipo: 'cine', x, q: 0, fila }; agenda(ctx); };
export const programa = (ctx, bs) => { poe(ctx, bs); ctx.redesenhar(); };
export const acoes = {
  fsegue(ctx) { const f = ctx.local.filme; ctx.local.filme = null; if (f?.fila?.length) poe(ctx, f.fila); ctx.redesenhar(); },
  filme(ctx, x) { const [t, y] = x.split(':'); abre(ctx, t, t === 'luxo' || t === 'marca' ? +y : y); },
  ffecha(ctx) { ctx.local.filme = null; ctx.redesenhar(); },
  fpausa(ctx) { const f = ctx.local.filme; if (!f) return; f.pausa = !f.pausa; agenda(ctx); ctx.redesenhar(); },
  fvai(ctx, x) { const f = ctx.local.filme; if (!f) return; const F = quadros(f.tipo, f.x, atual); f.q = Math.max(0, Math.min(F.l.length - 1, f.q + +x)); agenda(ctx); ctx.redesenhar(); },
};
// ---------- a página das maravilhas, no Caderno do mundo ----------
export function maravilhas(selos, comFilme, grupo = 'antigas') {
  const ja = new Set(selos), todas = Object.values(MARAVILHAS).flatMap((g) => g.l), n = todas.filter(([c]) => ja.has(c)).length, g = MARAVILHAS[grupo] || MARAVILHAS.antigas, conta = (l) => l.filter(([c]) => ja.has(c)).length;
  return `<p>${n ? `Você já esteve em ${n} de ${todas.length}.` : `São ${todas.length}, espalhadas pelo mundo. Cada uma que você visitar ganha cor aqui.`}${comFilme ? ' Toque numa visitada para ver o filminho, sem som e com legenda.' : ''}</p><p class="maravN">${Object.entries(MARAVILHAS).map(([k, x]) => `<button data-a="maravG" data-x="${k}" data-k="mg${k}" aria-pressed="${g === x}">${x.nome} <small>${conta(x.l)} de ${x.l.length}</small></button>`).join('')}</p><div class="maravL">${g.l.map(([c, m]) => { const foi = ja.has(c), corpo = foi ? `<span class="fotoM">${cidade(LUGAR[c], 12, `m${c}`)}</span><b>${m}</b><small>${LUGAR[c].nome}</small>` : `<span class="fotoM vaziaM" aria-hidden="true">?</span><b>${m}</b><small>${LUGAR[c].pais}, ainda não visitada</small>`; return foi && comFilme && CONTO[c] ? `<button data-a="filme" data-x="mar:${c}" data-k="mar${c}">${corpo}</button>` : `<div class="${foi ? '' : 'faltaM'}">${corpo}</div>`; }).join('')}</div>`;
}
