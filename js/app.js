import { JOGOS, MODOS, carregaJogo } from './jogos/lista.js?v=0e29fbf5';
import { Convidado, Dono, MAX_GENTE } from './sala.js?v=0e29fbf5';
import { desenho } from './desenhos.js?v=0e29fbf5';
import { monta } from './monta.js?v=0e29fbf5';
import { carrega, muda, painel, visual } from './aparencia.js?v=0e29fbf5';
import { LUZES, cena as cenaCidade, chegamMonumentos, temMonumento, usaMotor, vista as vistaDe } from './cenario.js?v=0e29fbf5';
import { aquece, podeGL } from './cena.js?v=0e29fbf5';
import * as trilha from './trilha.js?v=0e29fbf5';
import { chegaResto, musica, emblemaDe, nomeDoCaso, ondeParou, queVem, rosto, proximoCap, resumoCarreira } from './jogos/rastro.js?v=0e29fbf5';
import { ESCOLA, aulasFeitas, proximaAula } from './miragem/escola.js?v=0e29fbf5';
import { NUVEM } from './endereco.js?v=0e29fbf5';
import { aoGuardar, apagar, carreiraDe, chave, comecar, criar, desempacota, editar, empacota, guarda, perfilAtual, perfis, recebe, usar } from './perfis.js?v=0e29fbf5';
import { ZULMIRA } from './miragem/memoria.js?v=0e29fbf5';
import * as ajustes from './miragem/ajustes.js?v=0e29fbf5';
import { LUGAR } from './miragem/imaginario.js?v=0e29fbf5';
import { CAPITULOS, TEMPORADAS } from './miragem/campanha.js?v=0e29fbf5';
import { AVATARES, REACOES, acaso, esc, lista } from './util.js?v=0e29fbf5';

// Quem já jogava dentro do Quintal (mesmo endereço) traz o apelido e a carreira
try { for (const k of ['perfil', 'carreira', 'anotacoes', 'som']) if (!localStorage.getItem('miragem-' + k) && localStorage.getItem('quintal-' + k)) localStorage.setItem('miragem-' + k, localStorage.getItem('quintal-' + k)); } catch { /* navegação privada */ }

const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
carrega(); usaMotor(() => visual.cenas !== 'leves' && podeGL(), aquece); document.body.insertAdjacentHTML('beforeend', LUZES);
// a paisagem da abertura muda a cada hora; sem moldura, porque o título vai por cima
const vistaAgora = (id) => { if (!ajustes.liga('vistas')) return ''; const q = vistaDe(id, Math.floor(Date.now() / 3.6e6) % 11, 'capa'); return /janela|arco|balao/.test(q) ? '' : q; };
let perguntaQuem = comecar(), perfil = perfilAtual(); ajustes.veste();
let som = guarda.ler('miragem-som') ?? true;
// Uma trava por navegador: a segunda aba vira outra pessoa em vez de brigar com a primeira.
const segura = (nome) => new Promise((ok) => {
  if (!navigator.locks) return ok(() => {});
  navigator.locks.request(nome, { ifAvailable: true }, (l) => (l ? new Promise((solta) => ok(solta)) : ok(null))).catch(() => ok(() => {}));
});
const novoToken = () => [...crypto.getRandomValues(new Uint8Array(12))].map((b) => b.toString(16).padStart(2, '0')).join('');
let token = guarda.ler('miragem-token', sessionStorage);
if (!token) {
  token = guarda.ler('miragem-token') || novoToken();
  if (await segura('miragem-' + token)) guarda.por('miragem-token', token); else token = novoToken();
  guarda.por('miragem-token', token, sessionStorage);
} else segura('miragem-' + token);
let soltaDono = null; // só uma aba por vez cuida da turma guardada

let sala = null, foto = null, fotoEm = 0, estado = '', local = {}, ultimoV = '', ultimaPartida = null, regrasAbertas = false;
const eu = () => ({ token, nome: perfil.nome, avatar: perfil.avatar });

// ---------- avisos, sons, reações ----------
let tAviso, surgiu = 0;
function avisar(msg) {
  const a = $('#aviso'); if (!a.className) surgiu = performance.now(); a.textContent = msg; a.className = 'mostra';
  clearTimeout(tAviso); tAviso = setTimeout(() => { a.className = ''; }, Math.max(3200, 1400 + msg.length * 62)); // tempo de ler com calma; um toque tira antes
}
// um toque tira o aviso. Se ele acabou de aparecer, o dedo já ia para o botão que ficou atrás: o toque vale para o botão
$('#aviso').addEventListener('click', (ev) => {
  const a = $('#aviso'); clearTimeout(tAviso); a.className = ''; if (performance.now() - surgiu > 700 || !ev.detail) return;
  a.style.visibility = 'hidden'; const b = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('#app button, #app svg [data-m], #app svg [data-a]'); a.style.visibility = ''; b?.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
});
trilha.liga(som && !ajustes.semSom());
const toca = (l) => trilha.notas(l);
// a música acompanha a tela: início, sala, cidade, voo, final
function tocaTrilha() { const h = new Date().getHours(); trilha.toca(!sala || !foto ? { nome: 'casa', hora: h } : foto.fase === 'jogo' ? (JOGOS[foto.jogo].musica || musica)(foto.v, local) : { nome: 'quartel' }); }
const REAGE = { cacau: 'Confio em você!', iris: 'Respire. E pense.', hugo: 'Eu já sabia.', zulmira: 'Já comeu?', vitinho: 'Foi ele! Ou ela!', miragem: 'Que pena…' };
function voa(e, pid) {
  const s = document.createElement('span'), j = foto?.jogs.find((x) => x.id === pid);
  s.className = 'falaR'; s.innerHTML = `${rosto(e)}<b>${REAGE[e]}</b><small>${esc(j?.nome || '')}</small>`;
  s.style.left = 10 + acaso(75) + '%';
  $('#voo').append(s); setTimeout(() => s.remove(), 2400);
}
function confete() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || ajustes.liga('calmo')) return;
  for (let i = 0; i < 40; i++) {
    const c = document.createElement('i');
    c.style.cssText = `left:${acaso(100)}%;background:${`var(--t${(i % 6) + 1})`};animation-delay:${acaso(500)}ms;--g:${acaso(720) - 360}deg`;
    $('#voo').append(c); setTimeout(() => c.remove(), 3200);
  }
}

// ---------- perfil ----------
// atual: quem está sendo editado; sem ninguém, cria um perfil novo e passa a usar
function pedePerfil({ titulo = 'Quem é você?', botao = 'Pronto', atual = null, local: outro = false } = {}) {
  return new Promise((ok) => {
    const d = $('#perfil'); let av = atual?.avatar || AVATARES[acaso(AVATARES.length)], valor = null;
    d.innerHTML = `<form method="dialog"><h2>${titulo}</h2><label>Apelido<input name="nome" maxlength="14" required autocomplete="off" value="${esc(atual?.nome || '')}"></label>
      ${outro ? '' : '<p class="miudo">Seu progresso fica guardado neste perfil. Use um apelido: quem jogar com você vai ver.</p>'}
      <div class="avatares" role="radiogroup" aria-label="Figurinha">${AVATARES.map((a) => `<label><input type="radio" name="av" value="${a}" ${a === av ? 'checked' : ''}><span>${a}</span></label>`).join('')}</div>
      <div class="linha"><button type="button" class="bt claro" data-cancela>Cancelar</button><button class="bt">${botao}</button></div></form>`;
    const f = $('form', d);
    f.onsubmit = () => { const nome = f.nome.value.trim(); if (nome) valor = { nome, avatar: f.av.value }; };
    $('[data-cancela]', d).onclick = () => d.close();
    d.onclose = () => { if (valor && !outro) { if (atual?.id) editar(atual.id, valor); else { criar(valor); perguntaQuem = false; } perfil = perfilAtual(); } ok(valor); };
    d.showModal(); f.nome.focus();
  });
}

// ---------- entrar e sair ----------
let trava;
async function acordado() { try { if (sala && document.visibilityState === 'visible') trava = await navigator.wakeLock?.request('screen'); } catch { /* nem todo aparelho tem */ } }
document.addEventListener('visibilitychange', acordado);

// o que chega depois da primeira tela tem de estar aqui antes de uma partida. Sem internet, tenta de novo a cada pedido
async function completo() { try { await chegaResto(); return true; } catch { avisar('Falta baixar uma parte do jogo. Confira a internet e toque de novo.'); return false; } }
function liga(s) {
  sala = s; local = {}; ultimoV = ''; ultimaPartida = null; foto = null;
  estado = ''; s.aoMudar = chegou; s.aoAvisar = avisar; s.aoReagir = voa;
  acordado();
}
async function abreMesa(jogo) {
  if (!perfil && !(await pedePerfil())) return; if (!(await completo())) return;
  soltaDono ||= await segura('miragem-dono'); const id = MODOS.some(([m]) => m === jogo) ? jogo : 'rastro'; await carregaJogo(id);
  const turma = soltaDono && guarda.ler('miragem-turma'); if (turma) await carregaJogo(turma.jogo);
  liga(new Dono(eu(), id, { turma, guardar: !!soltaDono }));
  location.hash = 'mesa'; sala.mudou(); scrollTo(0, 0);
}
// ---------- casos guardados ----------
// Cada perfil guarda um caso em andamento de cada tipo. Sair guarda; parar a partida desiste.
const tipoSalvo = (st) => (st.quem.length < 2 && st.e.modo === 'equipes' ? 'times' : st.quem.length > 1 ? 'equipe' : st.e.tipo === 'campanha' && st.e.aula != null ? 'escola' : st.e.tipo);
const salvos = () => { const s = guarda.ler('miragem-salvo') || {}; return Object.fromEntries(Object.entries(s).filter(([, x]) => x?.st?.e?.caso && !x.st.e.fim)); };
function guardaCaso() {
  const { st } = sala; if (st.fase !== 'jogo' || !st.e?.caso) return;
  const s = salvos(), k = tipoSalvo(st); if (st.e.fim) delete s[k]; else s[k] = { em: Date.now(), st: { ...st, hist: [], oferta: null, voto: null } };
  guarda.por('miragem-salvo', s);
}
// ---------- nuvem: só existe com um endereço em endereco.js, e só para o perfil que a pessoa ligar ----------
let N$, nuvemT, nuvemE = ''; const nuvem$ = async () => (N$ ||= await import('./nuvem.js?v=0e29fbf5')), naNuvem = (id) => NUVEM && perfis().find((p) => p.id === id)?.nuvem;
async function sobe(id = perfilAtual()?.id) { clearTimeout(nuvemT); nuvemT = null; if (!naNuvem(id)) return; try { const chegou = await (await nuvem$()).sincroniza(id); nuvemE = ''; if (chegou && !sala && $('.entradaM')) desenhaCasa(); } catch { nuvemE = 'Sem contato com a nuvem agora. O progresso está guardado aqui e sobe depois.'; } if ($('.perfisT')) desenhaPerfis(); }
if (NUVEM) { aoGuardar((id) => { if (naNuvem(id)) { clearTimeout(nuvemT); nuvemT = setTimeout(sobe, 4000, id); } }); document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' || nuvemT) sobe(); }); addEventListener('online', () => sobe()); }
function esqueceCaso(k) { const s = salvos(); delete s[k]; guarda.por('miragem-salvo', s); }
async function retoma(k) {
  const x = salvos()[k]; if (!x) return casa(); if (!(await completo())) return;
  soltaDono ||= await segura('miragem-dono');
  const { st } = x, turma = soltaDono && guarda.ler('miragem-turma'), p1 = st.jogs.find((j) => j.id === 'p1');
  // a turma e o placar podem ter mudado depois que o caso foi guardado
  if (turma) { const tem = new Set(turma.jogs.map((j) => j.id)); st.jogs = [...turma.jogs, ...st.jogs.filter((j) => !tem.has(j.id) && st.quem.includes(j.id))]; st.placar = turma.placar; st.cod = turma.cod; st.prox = Math.max(st.prox, turma.prox); } else if (k !== 'equipe') { st.jogs = [p1]; st.cod = null; }
  Object.assign(st.jogs.find((j) => j.id === 'p1'), eu()); st.contado = false; st.querem = [];
  liga(new Dono(null, null, { salvo: st, guardar: !!soltaDono }));
  location.hash = 'mesa'; sala.mudou(); scrollTo(0, 0);
}
function fechaSala() { sala?.sair(); sala = null; foto = null; soltaDono?.(); soltaDono = null; trava?.release?.(); }
async function entra(cod) {
  if (!perfil) {
    desenhaRecado('Você foi convidado para jogar!', `Sala ${esc(cod)}`);
    if (!(await pedePerfil({ titulo: 'Como você quer aparecer?', botao: 'Entrar na sala' }))) { location.hash = ''; return casa(); }
  }
  if (!(await completo())) return casa();
  liga(new Convidado(eu(), cod));
  estado = 'Entrando na sala…';
  sala.aoLigar = (ok, porque) => { estado = ok ? '' : { entrando: 'Ainda tentando entrar…', pausa: 'A sala está fechada agora. Fique aqui: quando ela abrir, você volta sozinho.', caiu: 'A conexão caiu. Tentando voltar…' }[porque]; desenha(); };
  sala.aoCodigo = (c) => { history.replaceState(null, '', '#sala=' + c); };
  sala.aoFechar = (t) => {
    sala = null; foto = null; trava?.release?.();
    if (t === 'fora') localStorage.removeItem('miragem-visita');
    desenhaRecado({
      fora: 'Você saiu da sala', cheia: 'A sala está cheia',
      'nao-achou': 'Não achei essa sala', rede: 'Não deu para conectar',
    }[t], {
      'nao-achou': 'Confira as cinco letras do código e se o aparelho de quem criou a sala está com o site aberto.',
      rede: 'A internet pode estar bloqueando a conversa entre os aparelhos. Tente os dois no mesmo Wi-Fi, ou troque entre Wi-Fi e dados do celular.',
    }[t] || '', ['nao-achou', 'rede'].includes(t) ? cod : null);
  };
  desenha();
}
let chegouPerfil = null;
function desenhaRecado(titulo, texto, cod, mais = '') {
  app.innerHTML = `<main class="recado"><h1>${titulo}</h1><p>${texto}</p><div class="linha">${mais}${cod ? `<button class="bt" data-g="denovo" data-x="${esc(cod)}">Tentar de novo</button>` : ''}<button class="bt claro" data-g="casa">Voltar ao início</button></div></main>`;
}
function sai() { fechaSala(); casa(); }
function casa() { if (location.hash) history.replaceState(null, '', location.pathname + location.search); if (perguntaQuem) desenhaPerfis(); else desenhaCasa(); }
const codigoDoHash = () => /^#sala=([A-Za-z]{5})$/.exec(location.hash)?.[1].toUpperCase();
async function rota() {
  const cod = codigoDoHash(), salvo = guarda.ler('miragem-dono', sessionStorage); if (salvo) { await carregaJogo(salvo.jogo); if (!sala) await completo(); }
  if (sala) {
    if (sala.souDono && (location.hash === '#mesa' || (cod && cod === foto?.cod))) return;
    if (!sala.souDono && cod === sala.cod) return;
    if (!cod && !confirm(perguntaSair())) { history.pushState(null, '', sala.souDono ? '#mesa' : '#sala=' + sala.cod); return; }
    fechaSala();
  }
  if (salvo && JOGOS[salvo.jogo] && (location.hash === '#mesa' || (cod && salvo.cod === cod))) { soltaDono = await segura('miragem-dono'); liga(new Dono(null, null, { salvo, guardar: !!soltaDono })); return sala.mudou(); }
  if (cod && perfil && guarda.ler('miragem-turma')?.cod === cod && (soltaDono = await segura('miragem-dono'))) return abreMesa(); // o link da própria turma
  if (cod) return entra(cod);
  const pacote = /^#perfil=([\w-]+)$/.exec(location.hash)?.[1];
  if (pacote) {
    history.replaceState(null, '', location.pathname + location.search); const d = desempacota(pacote);
    if (!d) desenhaRecado('Esse link de perfil não funcionou', 'Peça para copiar e enviar de novo, inteiro.'); else { chegouPerfil = d; desenhaRecado(`Trazer ${esc(d.avatar)} ${esc(d.nome)} para este aparelho?`, `${esc(resumoCarreira(d.car))}. ${perfis().some((p) => p.id === d.id) ? 'Este perfil já existe aqui: fica o melhor resultado dos dois.' : 'Os outros perfis daqui não mudam.'}`, null, '<button class="bt" data-g="trazer">Trazer perfil</button>'); }
    return;
  }
  const cloud = NUVEM && /^#nuvem=(\w+)$/.exec(location.hash)?.[1];
  if (cloud) {
    history.replaceState(null, '', location.pathname + location.search); let d = null, rede = true; try { d = await (await nuvem$()).espia(cloud); } catch { rede = false; }
    if (!d) return desenhaRecado(rede ? 'Não achei esse perfil na nuvem' : 'A nuvem não respondeu', rede ? 'Peça para copiar e enviar o link de novo, inteiro.' : 'Confira a internet e abra o link outra vez.');
    chegouPerfil = Object.assign(d, { cloud }); return desenhaRecado(`Jogar como ${esc(d.avatar)} ${esc(d.nome)} neste aparelho também?`, `${esc(resumoCarreira(d.car))}. O progresso passa a andar junto nos dois aparelhos.`, null, '<button class="bt" data-g="trazer">Trazer perfil</button>');
  }
  const porLink = /^#(caso|torneio|dia)=(.+)$/.exec(location.hash); if (porLink) { history.replaceState(null, '', location.pathname + location.search); return CHEGA[porLink[1]](decodeURIComponent(porLink[2])); }
  casa();
}
addEventListener('hashchange', rota);
addEventListener('cenas-leves', () => { if (sala) desenha(false); else if ($('.entradaM')) desenhaCasa(); }); // aparelho que não acompanha o motor de luz

// ---------- chegada de estado ----------
const casoAberto = () => sala.souDono && foto?.fase === 'jogo' && !foto.fim && foto.v?.fase === 'caso';
const perguntaSair = () => (casoAberto() ? 'Sair agora? O caso fica guardado, e você continua de onde parou.' : sala.souDono && foto?.cod ? 'Fechar a sala por agora? A turma, o código e o placar ficam guardados.' : 'Sair desta sala? Você pode voltar pela tela inicial.');
function chegou(f) {
  if (!JOGOS[f.jogo]) return void carregaJogo(f.jogo).then((ok) => ok && sala && chegou(f));
  if (!sala.souDono) guarda.por('miragem-visita', { cod: sala.cod, dono: f.jogs.find((j) => j.id === 'p1')?.nome });
  const antes = foto; foto = f; fotoEm = Date.now(); if (sala.souDono) { estado = ''; guardaCaso(); }
  if (f.partida !== ultimaPartida) { local = {}; ultimaPartida = f.partida; }
  if (f.fase !== antes?.fase || (f.partida !== antes?.partida && antes)) scrollTo(0, 0);
  const v = JSON.stringify({ ...f.v, resta: 0 }), novo = v !== ultimoV; ultimoV = v;
  if (f.fim && antes && !antes.fim) { JOGOS[f.jogo].terminou?.(f.v, { eu: f.eu }, guarda); if (sala.souDono && Number.isInteger(f.op.torneio)) anotaTorneio(f.op.torneio, f.v); }
  const minha = f.vez.includes(f.eu), era = antes?.partida === f.partida && antes?.vez.includes(antes.eu) && antes.eu === f.eu;
  if (f.fim && !antes?.fim && antes) {
    const ganhei = f.fim.venceu.some((p) => p === f.eu || (sala.souDono && sala.daqui(p)));
    toca(ganhei ? [523, 659, 784, 1047] : [392, 330]); if (ganhei) confete();
  } else if (minha && !era && !JOGOS[f.jogo].ritmo) { toca([660]); if (som && antes?.fase === 'jogo') navigator.vibrate?.(25); }
  desenha(novo);
}

// ---------- telas ----------
// o navegador avisa quando o jogo pode virar aplicativo; o iPhone não avisa, então a dica fica escrita
let convida = null; addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); convida = e; if (!sala && $('.entradaM')) desenhaCasa(); }); addEventListener('appinstalled', () => { convida = null; if (!sala && $('.entradaM')) desenhaCasa(); });
const iphone = () => /iPhone|iPad|iPod/.test(navigator.userAgent) && !navigator.standalone && !matchMedia('(display-mode: standalone)').matches;
// o trailer passa por cima da entrada, com o mesmo projetor dos filmes do jogo
async function trailer() {
  const F = await import('./miragem/filmes.js?v=0e29fbf5').catch(() => null); if (!F) return avisar('O trailer não chegou. Confira a internet.'); await chegamMonumentos().catch(() => {});
  const d = document.createElement('div'), L = {}, sai = () => { removeEventListener('keydown', tecla); d.remove(); }, pinta = () => (L.filme ? monta(d, F.tela(L, {})) : sai()), ctx = { local: L, depois: (ms, f) => setTimeout(() => d.isConnected && f(), ms), redesenhar: pinta };
  function tecla(e) { if (e.key === 'Escape') { L.filme = null; pinta(); } else if (e.key === 'ArrowRight') F.acoes.fvai(ctx, 1); else if (e.key === 'ArrowLeft') F.acoes.fvai(ctx, -1); }
  document.body.append(d); addEventListener('keydown', tecla); d.addEventListener('click', (e) => { const b = e.target.closest('[data-a]'); if (b) F.acoes[b.dataset.a]?.(ctx, b.dataset.x); }); F.programa(ctx, [F.cine.trailer()]);
}
function desenhaCasa() {
  tocaTrilha();
  const turma = guarda.ler('miragem-turma'), visita = guarda.ler('miragem-visita'), car = guarda.ler('miragem-carreira'), n = proximoCap(car), C = CAPITULOS[Math.min(n, CAPITULOS.length - 1)], gente = (turma?.jogs || []).filter((j) => j.id !== 'p1');
  const S = salvos(), hj = new Date(), antigo = S.dia && S.dia.st.e.dia?.split('-').map(Number).join('-') !== `${hj.getFullYear()}-${hj.getMonth() + 1}-${hj.getDate()}` ? S.dia : null; if (antigo) delete S.dia; // o de outro dia vira um cartão, e o botão mostra o de hoje
  const aula = proximaAula(car), novato = !n && aula >= 0 && !S.campanha;
  const cartoes = [
    S.criado && `<p><span>${esc(S.criado.st.e.cria.av)} Caso de ${esc(S.criado.st.e.cria.de)}: <b>${esc(nomeDoCaso(S.criado.st.e))}</b>, ${ondeParou(S.criado.st.e)}</span> <button class="bt" data-g="retoma" data-x="criado">Continuar</button></p>`,
    S.equipe && `<p><span>Caso em equipe: <b>${esc(nomeDoCaso(S.equipe.st.e))}</b>, ${ondeParou(S.equipe.st.e)}</span> <button class="bt" data-g="retoma" data-x="equipe">Continuar</button></p>`,
    antigo && `<p><span>Caso de outro dia: <b>${esc(nomeDoCaso(antigo.st.e))}</b>, ${ondeParou(antigo.st.e)}</span> <button class="bt" data-g="retoma" data-x="dia">Continuar</button></p>`,
    visita && `<p><span>Sala de <b>${esc(visita.dono)}</b></span> <button class="bt" data-g="visita" data-x="${esc(visita.cod)}">Voltar para a sala</button></p>`,
    turma && `<p><span>${gente.length ? `Sua equipe: <b>${esc(lista(gente.map((j) => j.nome)))}</b>` : `Sua sala <b>${esc(turma.cod)}</b>`}</span> <button class="bt" data-g="turma">Abrir a sala</button><button class="discreto" data-g="esquecer">Esquecer esta equipe</button></p>`,
  ].filter(Boolean);
  // quem deixou um caso pela metade continua dele; os outros começam um novo
  const bt = (k, titulo, sub, cl = '') => (S[k] ? `<button class="${cl}" data-g="retoma" data-x="${k}"><small>Continuar, ${ondeParou(S[k].st.e)}</small><b>${esc(nomeDoCaso(S[k].st.e))}</b></button>` : `<button class="${cl}" data-g="direto" data-x="${k}">${cl ? `<small>${sub}</small><b>${titulo}</b>` : `<b>${titulo}</b><small>${sub}</small>`}</button>`);
  const historia = (cl) => bt('campanha', n ? (n >= CAPITULOS.length ? 'Rever a história' : queVem(C)) : cl ? 'Começar a história' : 'História', n >= CAPITULOS.length ? 'História completa' : `Temporada ${C.temp + 1}: ${TEMPORADAS[C.temp].nome}`, cl);
  const escola = (cl) => (aula < 0 && !S.escola ? '' : bt('escola', cl ? (aula ? ESCOLA[aula].t : 'Escola de agentes') : 'Escola de agentes', cl && !aula ? 'Comece aqui: oito missões curtas' : `${aulasFeitas(car)} de ${ESCOLA.length} missões`, cl));
  const cod = $('#cod'), letras = cod?.value, nele = cod && cod === document.activeElement; // o resto do jogo chega enquanto a pessoa digita o código: as letras ficam
  app.innerHTML = `<main class="entradaM"><div class="fundoM">${temMonumento(TEMPORADAS[C.temp].heroi) ? cenaCidade(LUGAR[TEMPORADAS[C.temp].heroi], new Date().getHours() + new Date().getMinutes() / 60, { tempo: 'sol', vista: vistaAgora(TEMPORADAS[C.temp].heroi) }) : ''}</div>
    <header><h1>Rastro da Miragem</h1><p>Siga pistas pelo mundo, desconfie de testemunhas e descubra quem é ela.</p></header>
    ${perfil ? `<button class="eu" data-g="perfis"><span class="comEmb">${esc(perfil.avatar)}<i>${emblemaDe(car)}</i></span><b>${esc(perfil.nome)}<small>${esc(resumoCarreira(car))}</small></b><u>Perfis</u></button>` : ''}
    <div class="modosM">${novato ? escola('principalM') + historia('') : historia('principalM') + escola('')}
      ${bt('dia', 'Caso do dia', 'Um novo a cada dia, só seu')}${bt('livre', 'Casos sem fim', 'Tudo misturado')}</div>
    ${novato ? '' : `<div class="tempoM"><span>Quanto tempo você tem?</span>${[['3', '3 min'], ['10', '10 min'], ['30', 'Meia hora']].map(([k, n]) => `<button data-g="tempo" data-x="${k}">${n}</button>`).join('')}</div>`}
    ${perfil && n ? '' : '<button class="trailerB" data-g="trailer"><i>▶</i><span><b>Ver o trailer</b><small>Meio minuto, sem som, com legenda</small></span></button>'}
    ${novato ? '<details class="maisM"><summary>Mais jeitos de jogar</summary>' : ''}${ajustes.liga('e_posts') || ajustes.liga('e_lapso') || ajustes.liga('e_inverso') ? `<h2 class="subM">Casos especiais</h2><div class="modosM genteM espM">${ajustes.liga('e_posts') ? `<button data-g="especial" data-x="posts"><i>📱</i><b>Rastro digital</b><small>Quem fugiu não para de postar</small></button>` : ''}${ajustes.liga('e_lapso') ? `<button data-g="especial" data-x="lapso"><i>🍌</i><b>O dia que sumiu</b><small>Um tombo bobo e o seu próprio dia para remontar</small></button>` : ''}${ajustes.liga('e_inverso') ? `<button data-g="especial" data-x="inverso"><i>⏪</i><b>De trás para a frente</b><small>Começa pela prisão</small></button>` : ''}</div>` : ''}
    <h2 class="subM">Com mais gente</h2><div class="modosM genteM"><button data-g="abrir" data-x="rastro"><b>Em equipe</b><small>Cada um no seu aparelho</small></button><button data-g="passa"><b>Passa e joga</b><small>Todos neste aparelho</small></button><button data-g="ladrao"><b>Você é o ladrão</b><small>Fuja e plante pistas</small></button>${ajustes.liga('e_times') ? (S.times ? `<button data-g="retoma" data-x="times"><b>Miragem contra Avesso</b><small>Continuar, ${ondeParou(S.times.st.e)}</small></button>` : '<button data-g="times"><b>Miragem contra Avesso</b><small>Duas equipes, a mesma peça</small></button>') : ''}${ajustes.liga('e_dupla') ? '<button data-g="dupla"><b>Praça em dupla</b><small>Uma pessoa lê, a outra procura</small></button>' : ''}<button data-g="criarCaso"><b>Criar um caso</b><small>E mandar por link</small></button><button data-g="torneio"><b>Torneio</b><small>${guarda.ler('miragem-torneio')?.nome ? esc(guarda.ler('miragem-torneio').nome) : 'Cinco casos por link'}</small></button></div>${novato ? '</details>' : ''}
    ${cartoes.length ? `<section class="voltar papel">${cartoes.join('')}</section>` : ''}
    <div class="entrada"><form data-s="codigo"><label for="cod">Já tem sala?</label><input id="cod" name="cod" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Código" required pattern="[A-Za-z]{5}" title="As cinco letras do código"><button class="bt claro">Entrar</button></form>
      <button class="discreto" data-g="visual" data-x="jogo">Do seu jeito: ajustes, cores e som</button></div>
    <footer class="peM">${convida ? '<button class="bt claro" data-g="instala">Instalar neste aparelho</button>' : ''}${!convida && iphone() ? '<p>No iPhone e no iPad: toque em Compartilhar e em “Adicionar à Tela de Início”, e o jogo abre como aplicativo, até sem internet.</p>' : ''}<p>Versão 1.0${perfil && n ? ' <button class="discreto" data-g="trailer">Ver o trailer</button>' : ''}</p></footer></main>`;
  if (letras) $('#cod').value = letras; if (nele) $('#cod').focus({ preventScroll: true });
}
function desenhaPerfis() {
  const l = perfis();
  app.innerHTML = `<main class="perfisT"><h1>Quem vai jogar?</h1><p>Cada perfil tem a própria história, a patente e os casos pela metade.</p>
    <ul>${l.map((p) => `<li><button class="usaP" data-g="usar" data-x="${p.id}"><span>${esc(p.avatar)}</span><b>${esc(p.nome)}</b><small>${esc(resumoCarreira(carreiraDe(p.id)))}</small></button>
      <p><button class="discreto" data-g="editar" data-x="${p.id}" aria-label="Editar ${esc(p.nome)}">Editar</button><button class="discreto" data-g="levar" data-x="${p.id}" aria-label="Levar ${esc(p.nome)} para outro aparelho">Levar</button><button class="discreto" data-g="apagar" data-x="${p.id}" aria-label="Apagar ${esc(p.nome)}">Apagar</button>${NUVEM ? `<button class="discreto nuvemP" data-g="nuvem" data-x="${p.id}" aria-pressed="${!!p.nuvem}">${p.nuvem ? '☁️ Na nuvem' : 'Guardar na nuvem'}</button>` : ''}</p></li>`).join('')}
      <li><button class="usaP novoP" data-g="novoPerfil"><span>+</span><b>Novo perfil</b></button></li></ul>
    <p class="miudo">${nuvemE || (l.some((p) => p.nuvem) && NUVEM ? 'Quem está na nuvem continua de onde parou em qualquer aparelho: use “Levar” e abra o link no outro. O link é a chave do perfil, então mande só para quem joga com ele.' : 'O progresso mora neste navegador. “Levar” cria um link que abre o perfil em outro aparelho e também serve de cópia de segurança.')}</p>${perfil && !perguntaQuem ? '<button class="bt claro" data-g="casa">Voltar</button>' : ''}</main>`;
}
const jogador = (id) => foto.jogs.find((j) => j.id === id) || { id, nome: 'Alguém', avatar: '👤', cor: '#888' };
const varios = () => sala.souDono && foto.quem.filter((p) => sala.daqui(p)).length > 1;

function contexto(novo) {
  const minhaVez = foto.vez.includes(foto.eu) && !estado;
  return {
    eu: foto.eu, minhaVez, novo, varios: varios(), local, jog: jogador, avisar, efeito: trilha.efeito,
    nome: (p, sempre) => (p === foto.eu && !sempre && !varios() ? 'Você' : jogador(p).nome),
    jogar: (m) => sala.enviar(m), redesenhar: () => desenha(false), dica: foto.ajuda, toca, guarda,
    depois: (ms, f) => { const p = foto.partida; setTimeout(() => { if (foto?.partida === p) { f(); desenha(false); } }, ms); },
  };
}
const visaoAgora = () => (foto.v?.resta != null ? { ...foto.v, resta: Math.max(0, foto.v.resta - (Date.now() - fotoEm)) } : foto.v);

const IC = {
  regras: '<circle cx="12" cy="12" r="9.500"/><path d="M9 9.500c0-4 6-4 6-.500 0 2.500-3 2.500-3 5M12 17.500v.100"/>', visual: '<path d="M12 2.500a9.500 9.500 0 1 0 0 19c2 0 2-1.500 1.200-2.600-1-1.500 0-3 1.800-3h2.500c2.500 0 4-1.700 4-4.200 0-5-4.200-9.200-9.500-9.200z"/><path d="M7.500 12v.100M9.500 7.500v.100M14.500 7.500v.100M17 11.500v.100"/>',
  som: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9c1.500 1.500 1.500 4.500 0 6M18 6.500c3 3 3 8 0 11"/>', mudo: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/>', tela: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>', sair: '<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>',
};
const icone = (g, ic, nome, extra = '') => `<button data-g="${g}" data-k="b${g}" title="${nome}" aria-label="${nome}" ${extra}><svg viewBox="0 0 24 24" aria-hidden="true">${IC[ic]}</svg><span>${nome}</span></button>`;
function barra() {
  return `<header class="barra"><button class="marca-site" data-g="sair" aria-label="Sair da sala"><em class="longo">Rastro da&nbsp;</em>Miragem</button>
    <span>${foto.rede === 'on' && foto.cod ? `<i class="cod">${foto.cod}</i>` : ''}${icone('regras', 'regras', 'Regras', `aria-expanded="${regrasAbertas}"`)}${icone('visual', 'visual', 'Ajustes')}${icone('som', som ? 'som' : 'mudo', som ? 'Som' : 'Mudo', `aria-pressed="${som}"`)}${document.fullscreenEnabled ? icone('tela', 'tela', 'Tela cheia') : ''}${icone('sair', 'sair', 'Sair')}</span></header>
    ${regrasAbertas ? `<section class="papel regras"><ul>${JOGOS[foto.jogo].regras.map((r) => `<li>${r}</li>`).join('')}</ul>${sala.souDono && foto.fase === 'jogo' && !foto.fim && foto.v?.fase === 'caso' ? '<p class="linha"><button class="bt claro" data-g="parar">Desistir deste caso</button><button class="discreto" data-g="estranho">Algo estranho? Copiar o caso</button></p>' : ''}</section>` : ''}
    ${estado ? `<p class="faixa-aviso">${estado}</p>` : ''}${faixaVoto()}${faixaEmpate()}`;
}
function faixaVoto() {
  const { voto } = foto;
  if (!voto) return '';
  const voteiSim = voto.sim.includes(euMesmo()), nome = (p) => esc(jogador(p).nome);
  return `<p class="faixa-aviso">${voto.de === euMesmo() ? 'Você pediu' : `${nome(voto.de)} pediu`} para zerar o placar. ${voteiSim ? `Falta a resposta de ${esc(lista(voto.falta.map((p) => jogador(p).nome)))}. <button data-g="votar" data-x="nao">Cancelar</button>` : '<button data-g="votar" data-x="sim">Concordo</button> <button data-g="votar" data-x="nao">Não, manter</button>'}</p>`;
}
function faixaEmpate() {
  const o = foto.oferta;
  if (!o || foto.fase !== 'jogo') return '';
  const meu = (p) => (sala.souDono ? sala.daqui(p) : p === foto.eu), p = o.falta.find(meu), nome = (x) => esc(jogador(x).nome);
  if (p) return `<p class="faixa-aviso">${nome(o.de)} ${o.tipo === 'volta' ? 'quer voltar o último lance' : 'oferece empate'}. ${varios() ? `${nome(p)}, aceita?` : 'Aceita?'} <button data-g="empatar" data-x="aceita:${p}">Aceitar</button> <button data-g="empatar" data-x="recusa:${p}">Seguir jogando</button></p>`;
  return `<p class="faixa-aviso">${o.tipo === 'volta' ? (meu(o.de) ? 'Você pediu para voltar' : `${nome(o.de)} pediu para voltar`) : meu(o.de) ? 'Empate oferecido' : `${nome(o.de)} ofereceu empate`}. Falta a resposta de ${esc(lista(o.falta.map((x) => jogador(x).nome)))}.</p>`;
}
const euMesmo = () => (sala.souDono ? 'p1' : foto.eu);
function painelPlacar() {
  const { placar } = foto, js = foto.jogs.filter((j) => j.tipo !== 'pc').sort((a, b) => b.pts - a.pts);
  if (!placar.jogadas) return '<section class="papel quadro"><h2>Placar da turma</h2><p class="miudo">Começa na primeira partida com duas pessoas ou mais e fica guardado para os próximos dias.</p></section>';
  return `<section class="papel quadro"><h2>Placar da turma</h2><table><tbody>${js.map((j) => `<tr><td><span class="bola" style="--cor:${j.cor}">${esc(j.avatar)}</span></td><th scope="row">${esc(j.nome)}</th><td>${Object.entries(placar.vit[j.id] || {}).sort((a, b) => b[1] - a[1]).map(([g, n]) => `${JOGOS[g]?.nome || g} ${n}`).join(', ')}</td><td><b>${j.pts}</b></td></tr>`).join('')}</tbody></table>
    <p class="miudo">${placar.jogadas} partida${placar.jogadas > 1 ? 's' : ''}${placar.empates ? `, ${placar.empates} empate${placar.empates > 1 ? 's' : ''},` : ''} desde ${new Date(placar.desde).toLocaleDateString('pt-BR')}. ${foto.voto ? '' : '<button class="discreto" data-g="zerar">Zerar placar</button>'}</p></section>`;
}
function telaLobby() {
  const G = JOGOS[foto.jogo], dono = sala.souDono, js = foto.jogs, gente = js.filter((j) => j.tipo !== 'pc');
  const link = `${location.origin}${location.pathname}${location.search}#sala=${foto.cod}`;
  const jogam = js.filter((j) => j.on && (j.tipo !== 'local' || G.aparelho)).length;
  const falta = Math.max(0, G.min - jogam), temPc = js.some((j) => j.tipo === 'pc') || falta > 0;
  const status = { gente: '', pc: 'computador', local: 'neste aparelho' };
  let qr = '';
  if (dono && foto.rede === 'on') { const q = qrcode(0, 'M'); q.addData(link); q.make(); qr = q.createSvgTag({ cellSize: 4, margin: 3, scalable: true }); }
  const convite = !dono ? '' : foto.rede === 'on' ? `<section class="convite"><div class="qr">${qr}</div><div><p>Aponte a câmera, abra o link ou digite o código:</p><strong>${foto.cod}</strong><button class="bt" data-g="link" data-x="${esc(link)}">Enviar link</button><p class="miudo">Deixe esta tela aberta: a sala mora neste aparelho. O código é sempre o mesmo. <button class="discreto" data-g="codigo">Trocar código</button></p></div></section>`
    : foto.rede === 'abrindo' ? '<section class="convite"><p>Abrindo a sala…</p></section>'
      : `<section class="convite"><p>${foto.rede === 'erro' ? 'Não consegui abrir a sala. Verifique a internet e tente de novo.' : 'Cada um no seu aparelho, em casa ou longe.'}</p><button class="bt" data-g="convidar">Convidar por link</button></section>`;
  return `${barra()}<main class="lobby" style="--cor:var(--t3)">
    <section class="cabeca">${desenho(G.id)}<div><h1>${G.nome}</h1><p>${G.resumo}</p></div></section>
    ${convite}
    <div class="colunas"><section class="papel turma"><h2>Quem joga</h2><ul>${js.map((j) => `<li class="${j.on ? '' : 'caiu'}"><span class="bola" style="--cor:${j.cor}">${esc(j.avatar)}</span><b>${esc(j.nome)}</b><small>${j.id === foto.eu ? 'você' : j.on ? (j.tipo === 'local' && !G.aparelho ? 'este jogo pede um aparelho por pessoa' : status[j.tipo]) : 'fora do ar'}</small>${dono && j.id !== 'p1' ? `<button data-g="remover" data-x="${j.id}" aria-label="Tirar ${esc(j.nome)}">Tirar</button>` : ''}</li>`).join('')}</ul>
      ${dono && js.length < MAX_GENTE ? `<div class="linha">${G.semPc ? '' : '<button class="bt claro" data-g="pc">Pôr um robô</button>'}${G.aparelho ? '<button class="bt claro" data-g="local">Pôr alguém neste aparelho</button>' : ''}</div>` : ''}
      ${jogam > G.max ? `<p class="miudo">Jogam ${G.max} por vez. Os outros assistem e entram na próxima.</p>` : ''}</section>
    <section class="papel ajustes"><h2>Como vai ser</h2>${dono ? `<div class="opA modoL">${MODOS.map(([k, n]) => `<button data-g="troca" data-x="${k}" data-k="mo${k}" aria-checked="${foto.jogo === k}" role="radio">${n}</button>`).join('')}</div>` : ''}${(G.opcoes || []).filter((o) => (!o.soComPc || (temPc && !G.semPc)) && (!o.so || o.so(foto.op))).map((o) => o.tipo === 'texto' ? `<label class="texto">${o.nome}${dono ? `<textarea data-op="${o.id}" data-k="o${o.id}" rows="6" placeholder="Pergunta; certa; errada; errada; errada">${esc(foto.op[o.id])}</textarea>` : '<small>Escritas por quem criou a sala.</small>'}<small>${o.ajuda}</small></label>` : `<fieldset ${dono ? '' : 'disabled'}><legend>${o.nome}</legend><div>${o.valores.map(([v, t]) => `<label><input type="radio" name="${o.id}" data-op="${o.id}" data-k="o${o.id}${v}" value='${JSON.stringify(v)}' ${foto.op[o.id] === v ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>${o.ajuda ? `<p class="miudo">${o.ajuda}</p>` : ''}</fieldset>`).join('')}</section></div>
    <section class="papel regras"><h2>Como se joga</h2><ul>${G.regras.map((r) => `<li>${r}</li>`).join('')}</ul></section>
    ${painelPlacar()}
    <div class="comeca">${dono ? `<button class="bt grande" data-g="iniciar">${falta && G.semPc ? 'Convide mais alguém' : falta ? (falta === 1 ? 'Jogar contra o computador' : `Começar com ${falta} robôs`) : 'Começar'}</button>` : `<p class="tema">Esperando ${esc(jogador('p1').nome)} começar…</p>`}</div></main>`;
}
function telaJogo(novo) {
  const G = JOGOS[foto.jogo], ctx = contexto(novo), v = visaoAgora(), pts = G.pontos?.(v), dono = sala.souDono;
  const joga = foto.quem.includes(foto.eu);
  const vezTxt = ctx.minhaVez ? (varios() ? `Vez de ${esc(ctx.nome(foto.eu, true))}` : 'Sua vez') : `Vez de ${esc(lista(foto.vez.map((p) => jogador(p).nome)))}`;
  const status = foto.fim ? '' : G.status ? G.status(v, ctx) : vezTxt;
  const caidos = foto.quem.map(jogador).filter((j) => !j.on && !j.assumido && foto.vez.includes(j.id));
  let fim = '';
  if (foto.fim) {
    const nomes = foto.fim.venceu.map((p) => jogador(p).nome), frase = nomes.length ? `${lista(nomes)} ${nomes.length > 1 ? 'venceram' : 'venceu'}!` : '';
    const t = foto.fim.texto, titulo = t && !foto.fim.comNome ? t : frase;
    fim = `<section class="papel final"><h2>${esc(titulo)}</h2>${foto.fim.comNome ? `<p>${esc(t)}</p>` : ''}
      <p class="placar">${foto.jogs.filter((j) => j.pts).sort((a, b) => b.pts - a.pts).map((j) => `<span><i class="bola" style="--cor:${j.cor}">${esc(j.avatar)}</i>${esc(j.nome)} <b>${j.pts}</b></span>`).join('')}</p>
      ${dono ? `<div class="linha">${Number.isInteger(foto.op.torneio) ? '<button class="bt" data-g="torneio">Voltar ao torneio</button>' : `<button class="bt" data-g="iniciar">${G.denovo?.(v) || 'Jogar de novo'}</button>`}<button class="discreto" data-g="lobby">Voltar para a sala</button></div>` : `<div class="linha"><button class="bt" data-g="denovoja" ${foto.querem.includes(foto.eu) ? 'disabled' : ''}>${foto.querem.includes(foto.eu) ? 'Avisado!' : 'Quero de novo'}</button></div>`}
      ${foto.querem.length ? `<p class="miudo">Quer${foto.querem.length > 1 ? 'em' : ''} de novo: ${esc(lista(foto.querem.map((p) => jogador(p).nome)))}</p>` : ''}</section>`;
  }
  const so = foto.jogs.filter((j) => j.tipo !== 'pc').length < 2;
  return `${barra()}<main class="jogo j-${G.id} ${so ? 'so' : ''}">
    <ul class="gentes">${foto.quem.map((p) => { const j = jogador(p); return `<li class="${foto.vez.includes(p) ? 'vez' : ''} ${j.on ? '' : 'caiu'}" style="--cor:${j.cor}"><span class="bola" style="--cor:${j.cor}">${esc(j.avatar)}</span><b>${esc(j.nome)}</b>${pts ? `<i>${pts[p].toLocaleString('pt-BR')}</i>` : ''}</li>`; }).join('')}</ul>
    ${fim}${status ? `<p class="status ${ctx.minhaVez ? 'minha' : ''}" role="status">${status}</p>` : ''}
    ${caidos.map((j) => `<p class="faixa-aviso">${esc(j.nome)} está fora do ar. ${dono ? `<button data-g="assumir" data-x="${j.id}">Robô joga no lugar</button>` : ''}</p>`).join('')}
    <div class="mesa">${G.desenhar(v, ctx)}</div>
    ${foto.podeVoltar || foto.podeDica ? `<div class="linha ferramentas">${foto.podeVoltar && !foto.oferta ? '<button class="bt claro" data-g="voltarLance" data-k="volta">Voltar lance</button>' : ''}${foto.podeDica ? '<button class="bt claro" data-g="dica" data-k="dica">Dica</button>' : ''}</div>` : ''}
    ${joga ? '' : '<p class="dica">Você está assistindo e entra na próxima partida.</p>'}
    <div class="reacoes">${REACOES.map((r) => `<button data-g="reacao" data-x="${r}" aria-label="Reagir: ${REAGE[r]}">${rosto(r)}<span>${REAGE[r]}</span></button>`).join('')}</div>
    ${foto.fim || v.vir ? '' : `<p class="linha">${G.empate && joga ? `${foto.oferta ? '' : '<button class="discreto" data-g="ofertar">Oferecer empate</button>'}${foto.quem.length === 2 ? '<button class="discreto" data-g="desistir">Desistir</button>' : ''}` : ''}${dono ? `<button class="discreto" data-g="parar">${v.fase === 'qg' ? 'Voltar para a sala' : foto.jogo === 'ladrao' ? 'Encerrar a partida' : 'Desistir deste caso'}</button>` : ''}</p>`}</main>`;
}
function desenha(novo = false) {
  if (!sala) return;
  if (!foto) { app.innerHTML = `<main class="recado"><h1>${estado || 'Entrando na sala…'}</h1><p>Isso leva alguns segundos.</p><button class="bt claro" data-g="sair">Cancelar</button></main>`; return; }
  // monta() só troca o que mudou: não perde o foco nem o que está sendo digitado
  const foco = document.activeElement?.dataset?.k;
  monta(app, foto.fase === 'jogo' ? telaJogo(novo) : telaLobby());
  rola(); if (foto.fase === 'jogo') JOGOS[foto.jogo].pinta?.(app, visaoAgora(), contexto(false));
  if (foco && document.activeElement?.dataset?.k !== foco) { const x = $(`[data-k="${CSS.escape(foco)}"]`); if (x && !x.disabled) { x.focus({ preventScroll: true });  } else document.activeElement?.blur?.(); }
  app.querySelectorAll('[data-conta]').forEach((x) => { x.ate = Date.now() + +x.dataset.conta; });
  contar(); tocaTrilha();
}
function contar() { app.querySelectorAll('[data-conta]').forEach((x) => { const s = Math.max(0, Math.ceil((x.ate - Date.now()) / 1000)); x.textContent = `${(s / 60) | 0}:${String(s % 60).padStart(2, '0')}`; }); }
setInterval(contar, 500);
// depois de 45 minutos de jogo seguidos, Dona Zulmira telefona. Uma pausa de dez minutos zera a conta
let jogandoEm = 0, tocouEm = Date.now(), ligou = 0; addEventListener('pointerdown', () => { if (Date.now() - tocouEm > 6e5) jogandoEm = Date.now(); tocouEm = Date.now(); }, { passive: true });
setInterval(() => { if (!sala || foto?.fase !== 'jogo' || document.hidden) { jogandoEm = 0; return; } jogandoEm ||= Date.now(); if (Date.now() - jogandoEm > 27e5 && ajustes.liga('zulmira')) { jogandoEm = Date.now(); avisar(`☎️ Dona Zulmira: “${ZULMIRA[ligou++ % ZULMIRA.length]}”`); } }, 60000);

// ---------- ajustes: o jogo do jeito de cada um, e a aparência ----------
let abaAj = 'jogo', grupoAj = null;
function desenhaAjustes() {
  const bt = (k, n) => `<button role="tab" data-aj="aba" data-x="${k}" aria-selected="${abaAj === k}">${n}</button>`;
  monta($('#visual'), `<form method="dialog"><header><h2>Ajustes</h2><button class="bt">Pronto</button></header></form><nav class="abasV" role="tablist">${bt('jogo', 'O jogo')}${bt('visual', 'Aparência e som')}</nav><div class="corpoV" data-novo="aj${abaAj}">${abaAj === 'jogo' ? ajustes.pagina(grupoAj) : painel(trilha.volumes())}</div>`);
}
const AJ = {
  aba: (x) => { abaAj = x; $('#visual').scrollTop = 0; }, grupo: (x) => { grupoAj = grupoAj === x ? null : x; }, padrao: () => ajustes.troca({}),
  ajuste: (x) => { const [k, v] = x.split(':'); ajustes.muda(k, v === 'true' ? true : v === 'false' ? false : v); }, jeito: (x) => ajustes.troca(ajustes.comJeito(x)),
};
// ---------- em casa e por link: criar um caso, torneio, passa e joga ----------
let C$ = null, rasc = null, listaAberta = false, roda = [{ n: '', k: false }, { n: '', k: false }], chegouCaso = null, telaC = null;
const casa$ = async () => (C$ ||= await import('./caseiro.js?v=0e29fbf5'));
const desenhaC = () => { if (sala) return; monta(app, telaC === 'editor' ? C$.editor(rasc, listaAberta) : telaC === 'passa' ? C$.passa(roda) : C$.torneio(guarda.ler('miragem-torneio'), perfil.nome)); };
async function abreC(t) { if (!perfil && !(await pedePerfil())) return; await casa$(); telaC = t; if (t === 'editor') rasc ||= { ...C$.vazio(), ...(guarda.ler('miragem-rascunho') || {}) }; if (t === 'passa') while (roda.length < 3) roda.push({ n: '', k: false }); app.innerHTML = ''; desenhaC(); scrollTo(0, 0); }
async function envia(titulo, texto, url) { if (navigator.share) { try { await navigator.share({ title: titulo, text: texto, url }); return; } catch (e) { if (e.name === 'AbortError') return; } } try { await navigator.clipboard.writeText(`${texto} ${url}`); avisar('Link copiado. É só colar na conversa.'); } catch { prompt('Copie o link:', url); } }
function anotaTorneio(i, v) { const t = guarda.ler('miragem-torneio'); if (!t || t.feitos[i]) return; t.feitos[i] = [v.meu === 'ok' ? 1 : 0, Math.max(0, Math.min(999, v.uso ?? v.t - 32))]; guarda.por('miragem-torneio', t); }
const CASEIRO = {
  abreCidades() { listaAberta = !listaAberta; }, criaTorneio(x) { guarda.por('miragem-torneio', C$.novoTorneio(x, $('[data-ed=torneio]')?.value)); }, esqueceTorneio() { if (confirm('Encerrar este torneio? O placar some deste aparelho.')) localStorage.removeItem(chave('miragem-torneio')); },
  jogaTorneio(x) { const t = guarda.ler('miragem-torneio'); GERAL.direto('livre', { semente: C$.sementeDe(t, +x), nivel2: t.nivel, torneio: +x }); return true; }, mandaTorneio() { const t = guarda.ler('miragem-torneio'); envia('Rastro da Miragem', `${t.nome}: cinco casos com a mesma medida, e cada um com o seu. Já joguei. Sua vez!`, C$.linkTorneio(t, perfil.nome)); },
  mandaCaso() { envia('Rastro da Miragem', `Criei um caso para você: ${rasc.t}`, C$.linkCaso(rasc, perfil)); }, provaCaso() { const k = C$.leCaso(C$.linkCaso(rasc, perfil).split('#caso=')[1]); GERAL.direto('criado', { cria: C$.paraJogo(k) }); return true; },
  comecaRoda(x) { const l = C$.rodaLimpa(roda); if (l.length < 2) { avisar('Escreva pelo menos dois nomes.'); return true; } GERAL.direto(x, { roda: l }); return true; },
};
app.addEventListener('click', (ev) => { const b = ev.target.closest('[data-c]'); if (!b || b.disabled || !C$) return; const { c, x } = b.dataset; if (CASEIRO[c]) { if (CASEIRO[c](x) === true) return; } else { rasc = C$.EDITA[c](rasc, x); guarda.por('miragem-rascunho', rasc); } desenhaC(); });
app.addEventListener('input', (ev) => { const { ed, roda: r } = ev.target.dataset; if (ed && ed !== 'torneio' && rasc) { rasc = C$.EDITA.texto(rasc, ed, ev.target.value); guarda.por('miragem-rascunho', rasc); desenhaC(); } if (r !== undefined) { roda[+r].n = ev.target.value; if (+r === roda.length - 1 && roda.length < 6 && ev.target.value) { roda.push({ n: '', k: false }); desenhaC(); } } });
app.addEventListener('change', (ev) => { const { pequeno } = ev.target.dataset; if (pequeno !== undefined) roda[+pequeno].k = ev.target.checked; });
// o que chega por link
const CHEGA = {
  async caso(cod) { await casa$(); chegouCaso = C$.leCaso(cod); if (!chegouCaso) return desenhaRecado('Esse link de caso não funcionou', 'Peça para copiar e mandar de novo, inteiro.'); desenhaRecado(...C$.convite(chegouCaso), null, '<button class="bt" data-g="aceitaCaso">Investigar</button>'); },
  async torneio(cod) { await casa$(); const t = C$.leTorneio(cod); if (!t) return desenhaRecado('Esse link de torneio não funcionou', 'Peça para copiar e mandar de novo, inteiro.'); if (!perfil && !(await pedePerfil({ titulo: 'Como você quer aparecer no placar?' }))) return casa(); const meu = guarda.ler('miragem-torneio'); if (meu && meu.id !== t.id && !confirm(`Trocar o torneio “${meu.nome}” por “${t.nome}”?`)) return casa(); guarda.por('miragem-torneio', C$.juntaTorneio(meu, t)); abreC('torneio'); },
  dia(x) { const m = /^(\d{4}-\d{1,2}-\d{1,2})\.([0-3])\.(p?\d{1,3})\.(.{1,40})$/.exec(x); if (!m) return casa(); const n = m[4].replace(/[<>&"]/g, '').slice(0, 14), d = guarda.ler('miragem-duelos') || {}; d[m[1]] = [...(d[m[1]] || []).filter((y) => y.n !== n), { n, e: +m[2], ...(m[3][0] === 'p' ? { p: +m[3].slice(1) } : { h: +m[3] }) }].slice(-20); guarda.por('miragem-duelos', Object.fromEntries(Object.entries(d).slice(-30))); desenhaRecado(`${esc(n)} ${+m[2] ? `resolveu usando ${m[3][0] === 'p' ? `${m[3].slice(1)}% do prazo` : `${m[3]} horas`}` : 'deixou escapar'}`, `É o caso do dia ${m[1].split('-').reverse().join('/')}, com a mesma medida para todo mundo: as cidades e os suspeitos são só seus. Sua vez?`, null, `<button class="bt" data-g="diaDe" data-x="${m[1]}">Jogar o meu</button>`); },
};
// ---------- cliques ----------
const GERAL = {
  criarCaso: () => abreC('editor'), torneio: () => { if (sala) fechaSala(); return abreC('torneio'); }, passa: () => abreC('passa'), ladrao: () => abreMesa('ladrao'), dupla: () => abreMesa('dupla'),
  times: () => GERAL.direto('livre', { modo: 'equipes', nivel2: (guarda.ler('miragem-carreira')?.casos || 0) > 14 ? 'agente' : 'recruta' }),
  trailer, async instala() { const c = convida; convida = null; await c?.prompt(); if (!sala) desenhaCasa(); },
  async especial(x) { await abreMesa(x); if (sala) { const n = guarda.ler('miragem-carreira')?.casos || 0; sala.opcao('nivel', n > 20 ? 2 : n > 5 ? 1 : 0); sala.iniciar(); } },
  async aceitaCaso() { if (!perfil && !(await pedePerfil({ titulo: 'Quem vai investigar?' }))) return; GERAL.direto('criado', { cria: C$.paraJogo(chegouCaso) }); },
  async troca(x) { await carregaJogo(x); sala.trocarJogo(x); },
  abrir: (x) => abreMesa(x), casa, denovo: (x) => { location.hash = 'sala=' + x; if (!sala) entra(x); },
  visual(x) { abaAj = x || abaAj; desenhaAjustes(); const d = $('#visual'); if (!d.open) d.showModal(); }, voltarLance: () => sala.pede('volta', foto.eu), dica: () => sala.pede('dica', foto.eu),
  tela() { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.().catch(() => {}); },
  // da entrada direto para o jogo, sem passar pela sala
  async direto(x, mais = {}) { await abreMesa('rastro'); if (sala) { for (const [k, v] of Object.entries({ tempo: 'tanto', modo: 'juntos', diaDe: null, roda: null, semente: null, torneio: null, cria: null, ...mais })) sala.opcao(k, v); sala.opcao('tipo', x); sala.iniciar(); } },
  tempo: (x) => GERAL.direto('livre', { tempo: x }),
  async diaDe(x) { if (sala && foto?.quem.length > 1) return avisar('Os casos do arquivo são para jogar sozinho.'); if (sala) { sala.opcao('tipo', 'dia'); sala.opcao('diaDe', x); sala.lobby(); sala.iniciar(); } else await GERAL.direto('dia', { diaDe: x }); },
  perfis: () => { desenhaPerfis(); scrollTo(0, 0); }, retoma: (x) => retoma(x),
  usar(x) { usar(x); perguntaQuem = false; perfil = perfilAtual(); ajustes.veste(); casa(); sobe(x); },
  async novoPerfil() { if (await pedePerfil({ titulo: 'Novo perfil', botao: 'Criar' })) casa(); },
  async editar(x) { if (await pedePerfil({ titulo: 'Editar perfil', atual: perfis().find((p) => p.id === x) })) desenhaPerfis(); },
  apagar(x) { const p = perfis().find((y) => y.id === x); if (!confirm(`Apagar o perfil ${p.nome}? A história, a patente e os casos guardados somem deste aparelho e não dá para desfazer.`)) return; apagar(x); perfil = perfilAtual(); if (!perfis().length) { perguntaQuem = false; casa(); } else desenhaPerfis(); },
  async levar(x) {
    const p = perfis().find((y) => y.id === x), url = `${location.origin}${location.pathname}#${naNuvem(x) ? `nuvem=${p.nuvem}` : `perfil=${empacota(x)}`}`;
    if (navigator.share) { try { await navigator.share({ title: 'Rastro da Miragem', text: `Perfil ${p.nome}`, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(url); avisar('Link copiado. Abra no outro aparelho ou guarde como cópia.'); } catch { prompt('Copie o link:', url); }
  },
  async nuvem(x) {
    const p = perfis().find((y) => y.id === x); if (p.nuvem && !confirm(`Tirar ${p.nome} da nuvem? O progresso continua neste aparelho, e os outros param de receber.`)) return;
    try { const n = await nuvem$(); await (p.nuvem ? n.desliga(x) : n.liga(x)); avisar(p.nuvem ? 'Fora da nuvem.' : 'Pronto: guardado na nuvem.'); } catch { avisar('A nuvem não respondeu. Tente de novo daqui a pouco.'); } desenhaPerfis();
  },
  async trazer() { if (!chegouPerfil) return casa(); const d = chegouPerfil; try { if (d.cloud) await (await nuvem$()).traz(d.cloud, d); else recebe(d); } catch { avisar('O perfil veio, mas a nuvem não respondeu. Ela tenta de novo sozinha.'); } chegouPerfil = null; perguntaQuem = false; perfil = perfilAtual(); casa(); },
  sair() { if (!foto || (sala.souDono && !foto.cod && !casoAberto()) || confirm(perguntaSair())) sai(); },
  turma: () => abreMesa(), visita: (x) => { location.hash = 'sala=' + x; },
  esquecer() { if (confirm('Esquecer esta turma? O código e o placar guardados neste aparelho serão apagados.')) { localStorage.removeItem('miragem-turma'); desenhaCasa(); } },
  zerar() { if (foto.jogs.filter((j) => j.tipo === 'gente' && j.on).length > 1 || confirm('Zerar o placar da turma?')) sala.pede('zerar'); },
  ofertar: () => sala.pede('empate', foto.eu), empatar(x) { const [q, p] = x.split(':'); sala.pede(q, p); },
  desistir() { if (confirm(varios() ? `${jogador(foto.eu).nome} desiste e perde esta partida?` : 'Desistir? A vitória vai para o outro lado.')) sala.pede('desiste', foto.eu); },
  votar: (x) => sala.pede(x), denovoja: () => sala.pede('denovo'),
  codigo() { if (confirm('Trocar o código? O link antigo para de funcionar. Quem está na sala agora continua.')) sala.trocarCodigo(); },
  som() { som = !som; guarda.por('miragem-som', som); trilha.liga(som && !ajustes.semSom()); desenha(); },
  regras() { regrasAbertas = !regrasAbertas; desenha(); },
  reacao: (x) => sala.reacao(x),
  // quem achar um defeito manda este texto: ele traz o caso inteiro, sem nada da pessoa
  async estranho() { const e = sala.st.e, txt = `Rastro da Miragem, caso para conferir (${nomeDoCaso(e)}):\n${btoa(unescape(encodeURIComponent(JSON.stringify({ ...e, js: e.js.length }))))}`; try { await navigator.clipboard.writeText(txt); avisar('Caso copiado. Cole na conversa com quem cuida do jogo.'); } catch { prompt('Copie o caso:', txt); } },
  convidar: () => sala.convidar(),
  async link(x) {
    if (navigator.share) { try { await navigator.share({ title: 'Rastro da Miragem', text: `Preciso de reforço num caso! Código ${foto.cod}`, url: x }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(x); avisar('Link copiado. É só colar na conversa.'); } catch { prompt('Copie o link:', x); }
  },
  pc: () => sala.addPc(),
  async local() { const p = await pedePerfil({ titulo: 'Quem mais vai jogar aqui?', botao: 'Pôr na roda', atual: null, local: true }); if (p) sala.addLocal(p.nome, p.avatar); },
  remover: (x) => sala.remover(x), assumir: (x) => sala.assumir(x),
  iniciar() { guarda.por('miragem-ultimo', foto.jogo); sala.iniciar(); },
  lobby: () => sala.lobby(),
  parar() { if (foto.v.fase === 'qg' || confirm('Desistir deste caso e voltar para a sala? Para continuar outro dia, use Sair.')) { if (sala.st.e?.caso) esqueceCaso(tipoSalvo(sala.st)); sala.lobby(); } },
};
$('#visual').addEventListener('change', (ev) => { if (ev.target.dataset.fam) { ajustes.poeFamilia(ev.target.value); return; } if (ev.target.dataset.vol) return; muda(ev.target.name, ev.target.value); if (sala) desenha(false); else if (ev.target.name === 'cenas' && $('.entradaM')) desenhaCasa(); });
$('#visual').addEventListener('input', (ev) => { const k = ev.target.dataset.vol; if (k) trilha.volume(k, ev.target.value / 100); });
$('#visual').addEventListener('click', (ev) => {
  if (ev.target.id === 'visual') return ev.target.close(); const b = ev.target.closest('button[data-aj], button[data-a]'); if (!b) return;
  AJ[b.dataset.aj || b.dataset.a]?.(b.dataset.x); ajustes.veste(); trilha.liga(som && !ajustes.semSom()); desenhaAjustes(); if (sala) desenha(false);
});
// deslizar o dedo sobre o quadro
let dedo = null;
// a praça cheia abre no meio, mostra o brilho pedido e pode ser arrastada com o mouse
function rola() {
  const e = $('.rolaP'); if (!e) return; const vazia = e.querySelector('.pracaS:empty'); if (vazia) { vazia.remove(); return desenha(); } const luz = e.querySelector('.luzP'), k = luz?.dataset.k || ''; if (e._foi !== e.dataset.rola) { e._foi = e.dataset.rola; e.scrollTo((e.scrollWidth - e.clientWidth) / 2, e.scrollHeight); }
  if (luz && e._luz !== k) { const a = luz.getBoundingClientRect(), b = e.getBoundingClientRect(); e.scrollBy({ left: a.x + a.width / 2 - b.x - b.width / 2, top: a.y + a.height / 2 - b.y - b.height / 2, behavior: 'smooth' }); } e._luz = k;
}
let puxa = null, soltou = 0;
app.addEventListener('pointerdown', (ev) => { const e = ev.pointerType === 'mouse' && ev.target.closest('.rolaP'); puxa = e ? { e, x: ev.clientX, y: ev.clientY, l: e.scrollLeft, t: e.scrollTop, foi: false } : null; });
addEventListener('pointermove', (ev) => { if (!puxa) return; const dx = ev.clientX - puxa.x, dy = ev.clientY - puxa.y; if (Math.abs(dx) + Math.abs(dy) > 6) { puxa.foi = true; puxa.e.classList.add('pegaP'); } if (puxa.foi) puxa.e.scrollTo(puxa.l - dx, puxa.t - dy); });
addEventListener('pointerup', () => { if (puxa?.foi) { puxa.e.classList.remove('pegaP'); soltou = performance.now(); } puxa = null; });
app.addEventListener('pointerdown', (ev) => { if (ev.target.closest('[data-desliza]')) dedo = [ev.clientX, ev.clientY]; });
addEventListener('pointermove', (ev) => {
  if (!dedo) return; const dx = ev.clientX - dedo[0], dy = ev.clientY - dedo[1]; if (Math.max(Math.abs(dx), Math.abs(dy)) < 26) return;
  dedo = JOGOS[foto?.jogo]?.ritmo ? [ev.clientX, ev.clientY] : null; if (foto?.fase === 'jogo' && !foto.fim) JOGOS[foto.jogo].desliza?.(contexto(false), visaoAgora(), Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'd' : 'e') : dy > 0 ? 'b' : 'c');
});
addEventListener('pointerup', () => { dedo = null; });
app.addEventListener('click', (ev) => {
  if (foto?.fase === 'jogo' && !foto.fim && ev.target.closest('[data-mapa]')) return JOGOS[foto.jogo].toque?.(contexto(false), ev, visaoAgora());
  if (performance.now() - soltou < 60) return; const b = ev.target.closest('button, svg [data-m], svg [data-a]');
  if (!b || b.disabled || (b.type === 'submit' && b.form)) return;
  const { g, m, a, x } = b.dataset;
  if (g) return GERAL[g](x);
  if (!foto || (foto.fim && !b.dataset.livre) || b.getAttribute('aria-disabled') === 'true') return;
  if (m) { local.promo = local.val = local.ponta = null; return sala.enviar(JSON.parse(m)); }
  if (a) JOGOS[foto.jogo].acoes[a](contexto(false), x, visaoAgora());
});
app.addEventListener('keydown', (ev) => { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.closest?.('svg [data-m], svg [data-a]')) { ev.preventDefault(); ev.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); } }); // objetos da paisagem também pelo teclado
app.addEventListener('submit', (ev) => {
  ev.preventDefault();
  const f = ev.target, dados = Object.fromEntries(new FormData(f));
  if (f.dataset.s === 'codigo') { location.hash = 'sala=' + dados.cod.toUpperCase(); return; }
  if (f.dataset.f) { if (!f.dataset.guarda) f.querySelectorAll('input').forEach((i) => { i.value = ''; }); JOGOS[foto.jogo].acoes[f.dataset.f](contexto(false), dados, visaoAgora()); }
});
app.addEventListener('change', (ev) => { const { op } = ev.target.dataset; if (op && sala?.souDono) { const x = ev.target.value; if (ev.target.tagName === 'TEXTAREA') { guarda.por('miragem-perguntas', x.slice(0, 20000)); sala.opcao(op, x.slice(0, 20000)); } else { sala.opcao(op, JSON.parse(x)); if (x === '"minhas"' && !foto.op.minhas) sala.opcao('minhas', guarda.ler('miragem-perguntas') || ''); } } });
app.addEventListener('input', (ev) => { if (foto?.fase === 'jogo' && ev.target.closest('.mesa')) JOGOS[foto.jogo].digita?.(contexto(false), ev.target); });
addEventListener('keydown', (ev) => {
  if (!foto?.v || foto.fim || ev.ctrlKey || ev.metaKey || ev.altKey || ev.target.closest('input,textarea,dialog')) return;
  if (JOGOS[foto.jogo].tecla?.(contexto(false), visaoAgora(), ev.key)) ev.preventDefault();
});

// guarda o jogo no aparelho, para abrir sem internet
if ('serviceWorker' in navigator && (location.protocol === 'https:' || new URLSearchParams(location.search).has('sw'))) setTimeout(() => navigator.serviceWorker.register('sw.js').catch(() => { /* sem ele, só precisa de internet */ }), 2500);
rota();
chegaResto().then(() => { if (!sala && $('.entradaM')) desenhaCasa(); }).catch(() => { /* completo() tenta de novo */ }); sobe();
