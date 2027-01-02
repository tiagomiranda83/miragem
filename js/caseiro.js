// Em casa e por link: criar um caso, torneio de cinco casos e o passa e joga. Só é baixado quando alguém abre.
// Tudo o que chega por link passa por `limpo` e `confere`: só entra o que tem a forma certa.
import { esc } from './util.js?v=9b893730';
import { LUGAR } from './miragem/imaginario.js?v=9b893730';
import { REGIOES, cidadesDe } from './miragem/mundo.js?v=9b893730';
import { GANGUE, dados, distinta } from './miragem/caso.js?v=9b893730';
import { BRIGA, REGRAS } from './miragem/campanha.js?v=9b893730';
import { retrato } from './cenario.js?v=9b893730';

const limpo = (t, n) => String(t ?? '').replace(/[<>&"`\u0000-\u001f]/g, '').trim().slice(0, n);
const codigo = (o) => btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const abreCodigo = (c) => { try { return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(c.replace(/-/g, '+').replace(/_/g, '/')), (x) => x.charCodeAt(0)))); } catch { return null; } };
const semente = () => [...crypto.getRandomValues(new Uint8Array(5))].map((b) => b.toString(16).padStart(2, '0')).join('');

// ---------- criar um caso ----------
const ONDE = ['mundo', 'brasil', 'sul', 'americas', 'europa', 'africa', 'asia', 'maravilhas'];
const EXTRAS = ['mentira', 'cifra', 'cena', 'peruca', 'omite', 'persegue', 'apaga', 'caca', 'anonimo'];
const outra = (r) => (r === 'mundo' ? distinta : REGIOES[r].dentro ? (a, b) => (a.uf || a.id) !== (b.uf || b.id) : (a, b) => a.id !== b.id && a.pais !== b.pais);
export const vazio = () => ({ t: '', tes: '', abre: '', fecha: '', r: 'mundo', rota: [], c: -1, reg: [], d: 1, nomes: [], niver: '', s: semente() });
const combinam = (reg, x) => !BRIGA.some((b) => b.includes(x) && reg.some((y) => y !== x && b.includes(y)));
export const podeIr = (k) => { const f = outra(k.r), l = k.rota.map((x) => LUGAR[x]); return cidadesDe(k.r).filter((x) => l.every((y) => f(x, y))).sort((a, b) => a.nome.localeCompare(b.nome)); };
// devolve o que falta, ou null se o caso está pronto
export function falta(k) {
  if (k.t.length < 3) return 'Dê um título ao caso.'; if (k.tes.length < 3) return 'Diga o que foi levado.'; if (k.rota.length < 3) return `Escolha mais ${3 - k.rota.length} cidade${k.rota.length === 2 ? '' : 's'}.`;
  if (k.reg.includes('peruca') && k.rota.length < 5) return 'Com peruca, o caminho precisa de cinco cidades.'; return null;
}
// do rascunho, ou do que veio num link, para algo que o jogo entende
export function confere(o) {
  if (!o || o.v !== 1) return null; const r = ONDE.includes(o.r) ? o.r : null; if (!r || !Array.isArray(o.rota)) return null; const ids = new Set(cidadesDe(r).map((x) => x.id)), rota = o.rota.filter((x) => ids.has(x)).slice(0, 7), f = outra(r); if (rota.length !== o.rota.length || rota.length < 3 || rota.some((x, i) => rota.slice(0, i).some((y) => !f(LUGAR[x], LUGAR[y])))) return null;
  const reg = []; for (const x of Array.isArray(o.reg) ? o.reg : []) if (EXTRAS.includes(x) && !reg.includes(x) && combinam(reg, x) && !(x === 'peruca' && rota.length < 5)) reg.push(x);
  const k = { v: 1, r, rota, reg, t: limpo(o.t, 40), tes: limpo(o.tes, 60), abre: limpo(o.abre, 220), fecha: limpo(o.fecha, 220), c: Number.isInteger(o.c) && GANGUE[o.c] ? o.c : -1, d: [0, 1, 2].includes(o.d) ? o.d : 1, nomes: (Array.isArray(o.nomes) ? o.nomes : []).map((x) => limpo(x, 16)).filter(Boolean).slice(0, 8), niver: limpo(o.niver, 16), de: limpo(o.de, 14) || 'Alguém', av: limpo(o.av, 4) || '🕵️', s: /^[0-9a-f]{10}$/.test(o.s) ? o.s : null }; if (!k.t || !k.tes || !k.s) return null; return k;
}
export const linkCaso = (k, perfil) => `${location.origin}${location.pathname}#caso=${codigo({ v: 1, ...k, de: perfil.nome, av: perfil.avatar, s: k.s || semente() })}`;
export const leCaso = (c) => confere(abreCodigo(c));
// o que vai para a partida: textos já limpos e a configuração do sorteio
export function paraJogo(k) {
  const R = dados(k.s + 'e'), todos = GANGUE.map((_, i) => i).filter((i) => GANGUE[i].num === undefined || i === k.c), culpado = k.c >= 0 ? k.c : R.um(todos);
  return { s: k.s, texto: { t: k.t, de: k.de, av: k.av, abre: k.abre, fecha: k.fecha, nomes: k.nomes, niver: k.niver, temp: undefined, obj: 'prender' }, cfg: { obj: 'prender', rota: k.rota, passos: k.rota.length, reg: k.reg, regiao: k.r, culpado, nivel: k.d, folga: [2.1, 1.7, 1.42][k.d], tesouro: k.tes } };
}
const campo = (id, nome, v, n, dica, longo) => `<label class="campoC"><b>${nome}</b>${longo ? `<textarea data-ed="${id}" data-k="ed${id}" rows="2" maxlength="${n}" placeholder="${dica}">${esc(v)}</textarea>` : `<input data-ed="${id}" data-k="ed${id}" maxlength="${n}" placeholder="${dica}" value="${esc(v)}">`}</label>`;
export function editor(k, aberto) {
  const f = falta(k), ops = podeIr(k), regrasOk = EXTRAS.filter((x) => k.reg.includes(x) || combinam(k.reg, x));
  return `<main class="caseiro"><header><h1>Criar um caso</h1><p>Você escolhe o caminho e quem foi. O jogo cuida das testemunhas, das pistas e do prazo.</p></header>
    <section class="papel"><h2>A história</h2>${campo('t', 'Título', k.t, 40, 'O mistério do bolo de cenoura')}${campo('tes', 'O que foi levado', k.tes, 60, 'a receita do bolo de cenoura')}${campo('abre', 'Recado de abertura', k.abre, 220, 'Sumiu ontem, na hora do café. Só você pode ajudar.', true)}${campo('fecha', 'Recado do final', k.fecha, 220, 'O bolo está salvo. Venha buscar o seu pedaço.', true)}
      ${campo('niver', 'É aniversário de alguém? Escreva o nome', k.niver, 16, 'Deixe em branco se não for')}${campo('nomes', 'Testemunhas da família, separadas por vírgula', k.nomes.join(', '), 120, 'Vó Lina, Tio Beto, Duda')}</section>
    <section class="papel"><h2>O caminho da fuga</h2><div class="opA" role="radiogroup" aria-label="Região">${ONDE.map((r) => `<button role="radio" data-c="regiao" data-x="${r}" data-k="re${r}" aria-checked="${k.r === r}">${REGIOES[r].nome}</button>`).join('')}</div>
      <ol class="rotaC">${k.rota.map((x, i) => `<li><b>${LUGAR[x].nome}</b><small>${i === 0 ? 'começa aqui' : i === k.rota.length - 1 ? 'termina aqui' : ''}</small>${i === k.rota.length - 1 ? '<button class="discreto" data-c="tiraCidade" data-k="tc">Tirar</button>' : ''}</li>`).join('')}</ol>
      ${k.rota.length < 7 ? `<div class="linha"><button class="bt claro" data-c="abreCidades" data-k="ac">${aberto ? 'Fechar a lista' : 'Escolher a próxima cidade'}</button><button class="bt claro" data-c="sorteiaCidade" data-k="sc">Sortear uma</button></div>${aberto ? `<div class="escolheP listaC">${ops.map((x) => `<button data-c="poeCidade" data-x="${x.id}" data-k="pc${x.id}">${x.nome}</button>`).join('')}</div>` : ''}` : '<p class="miudo">Sete cidades é o máximo.</p>'}</section>
    <section class="papel"><h2>Quem foi</h2><div class="quemC"><button data-c="culpado" data-x="-1" data-k="cu-1" aria-pressed="${k.c < 0}"><span class="retrato">?</span><b>O jogo sorteia</b></button>${GANGUE.map((s, i) => `<button data-c="culpado" data-x="${i}" data-k="cu${i}" aria-pressed="${k.c === i}">${retrato(s)}<b>${s.nome}</b></button>`).join('')}</div></section>
    <section class="papel"><h2>Complicações</h2><ul class="regC">${EXTRAS.map((x) => `<li><button class="chaveA" role="switch" aria-checked="${k.reg.includes(x)}" aria-label="${REGRAS[x][1]}" data-c="extra" data-x="${x}" data-k="ex${x}" ${regrasOk.includes(x) ? '' : 'disabled'}><i></i></button><p><b>${REGRAS[x][0]} ${REGRAS[x][1]}</b>${regrasOk.includes(x) ? REGRAS[x][2] : 'Não combina com o que você já escolheu.'}</p></li>`).join('')}</ul><h2>Prazo</h2><div class="opA" role="radiogroup" aria-label="Prazo">${['Folgado', 'Justo', 'Apertado'].map((n, i) => `<button role="radio" data-c="prazo" data-x="${i}" data-k="pr${i}" aria-checked="${k.d === i}">${n}</button>`).join('')}</div></section>
    <div class="linha fimC">${f ? `<p class="miudo">${f}</p>` : `<button class="bt grande" data-c="mandaCaso" data-k="mc">Mandar por link</button><button class="bt claro" data-c="provaCaso" data-k="vc">Jogar antes de mandar</button>`}<button class="discreto" data-c="limpaCaso" data-k="lc">Limpar tudo</button><button class="discreto" data-g="casa">Voltar</button></div></main>`;
}
export const convite = (k) => [`${esc(k.av)} ${esc(k.de)} criou um caso para você`, `<b>${k.t}</b><br>${k.niver ? `É aniversário de ${k.niver}! ` : ''}Levaram ${k.tes}. A fuga passa por ${k.rota.length} cidades${k.reg.length ? `. Complicações: ${k.reg.map((x) => REGRAS[x][1].toLowerCase()).join(', ')}` : ''}.`];
// ações do editor: recebem o rascunho e devolvem o novo
export const EDITA = {
  regiao: (k, x) => ({ ...k, r: x, rota: [] }), tiraCidade: (k) => ({ ...k, rota: k.rota.slice(0, -1) }), poeCidade: (k, x) => (podeIr(k).some((y) => y.id === x) ? { ...k, rota: [...k.rota, x] } : k), sorteiaCidade: (k) => { const l = podeIr(k); return l.length ? { ...k, rota: [...k.rota, l[Math.floor(Math.random() * l.length)].id] } : k; },
  culpado: (k, x) => ({ ...k, c: +x }), extra: (k, x) => ({ ...k, reg: k.reg.includes(x) ? k.reg.filter((y) => y !== x) : [...k.reg, x] }), prazo: (k, x) => ({ ...k, d: +x }), limpaCaso: () => vazio(),
  texto: (k, id, v) => ({ ...k, [id]: id === 'nomes' ? v.split(',').map((x) => limpo(x, 16)).filter(Boolean).slice(0, 8) : limpo(v, { t: 40, tes: 60, niver: 16 }[id] || 220) }),
};

// ---------- torneio de cinco casos ----------
// Os cinco têm a mesma medida para todos (tipo, tamanho, complicações), mas cidades, pessoa e peça são de cada um. Por isso a
// comparação é a parte do prazo que cada pessoa usou, e não as horas.
const media = (x) => (x[2] ? Math.round(x[1] / x[2]) : 0);
const NIVEIS = [['recruta', 'Recruta'], ['agente', 'Agente'], ['lenda', 'Lenda']];
export const novoTorneio = (nivel, nome) => ({ id: semente(), nivel, nome: limpo(nome, 24) || 'Torneio da família', feitos: [null, null, null, null, null], mesa: {} });
export const sementeDe = (t, i) => `torneio${t.id}${i}`;
const soma = (t) => { const f = t.feitos.filter(Boolean); return [f.filter((x) => x[0]).length, f.reduce((a, x) => a + x[1], 0), f.length]; };
export function leTorneio(c) {
  const o = abreCodigo(c); if (!o || o.v !== 1 || !/^[0-9a-f]{10}$/.test(o.id) || !NIVEIS.some(([n]) => n === o.nivel)) return null; const mesa = {}; for (const x of Array.isArray(o.mesa) ? o.mesa.slice(0, 30) : []) if (Array.isArray(x) && [1, 2, 3].every((i) => Number.isInteger(x[i]) && x[i] >= 0 && x[i] < 5000) && x[3] <= 5 && x[1] <= 15 && limpo(x[0], 14)) mesa[limpo(x[0], 14)] = x.slice(1, 4);
  return { id: o.id, nivel: o.nivel, nome: limpo(o.nome, 24) || 'Torneio', feitos: [null, null, null, null, null], mesa };
}
// quem já estava no mesmo torneio junta os placares; fica o mais completo de cada pessoa
export const juntaTorneio = (meu, novo) => (meu?.id !== novo.id ? novo : { ...meu, mesa: Object.fromEntries([...new Set([...Object.keys(meu.mesa), ...Object.keys(novo.mesa)])].map((n) => [n, [meu.mesa[n], novo.mesa[n]].filter(Boolean).sort((a, b) => b[2] - a[2] || b[0] - a[0])[0]])) });
export const linkTorneio = (t, eu) => `${location.origin}${location.pathname}#torneio=${codigo({ v: 1, id: t.id, nivel: t.nivel, nome: t.nome, mesa: Object.entries({ ...t.mesa, [eu]: soma(t) }).map(([n, x]) => [n, ...x]) })}`;
export function torneio(t, eu) {
  if (!t) return `<main class="caseiro"><header><h1>Torneio por link</h1><p>Cinco casos com a mesma medida para todo mundo, e cada pessoa com as próprias cidades e os próprios suspeitos. Cada um joga quando puder e manda o placar pelo mesmo link.</p></header><section class="papel">${campo('torneio', 'Nome do torneio', '', 24, 'Copa dos primos')}<div class="linha">${NIVEIS.map(([k, n]) => `<button class="bt" data-c="criaTorneio" data-x="${k}" data-k="ct${k}">${n}</button>`).join('')}</div></section><p class="linha"><button class="discreto" data-g="casa">Voltar</button></p></main>`;
  const mesa = Object.entries({ ...t.mesa, [eu]: soma(t) }).sort((a, b) => b[1][0] - a[1][0] || media(a[1]) - media(b[1]));
  return `<main class="caseiro"><header><h1>${t.nome}</h1><p>Cinco casos de nível ${t.nivel}. Vale quem resolver mais casos; no empate, quem usou menos do prazo.</p></header><section class="papel"><h2>Seus casos</h2><div class="cincoT">${t.feitos.map((x, i) => `<button data-c="jogaTorneio" data-x="${i}" data-k="jt${i}" ${x ? 'disabled' : ''}><b>Caso ${i + 1}</b><small>${x ? `${x[0] ? 'resolvido' : 'escapou'}, ${x[1]}% do prazo` : 'jogar'}</small></button>`).join('')}</div><p class="miudo">Cada caso vale uma tentativa.</p></section>
    <section class="papel quadro"><h2>Placar</h2><table><tbody>${mesa.map(([n, x], i) => `<tr><td>${i + 1}</td><th scope="row">${esc(n)}</th><td class="quebraT">${x[0]} ${x[0] === 1 ? 'resolvido' : 'resolvidos'} em ${x[2]} de 5</td><td class="quebraT">${media(x)}% do prazo</td></tr>`).join('')}</tbody></table></section>
    <div class="linha"><button class="bt grande" data-c="mandaTorneio" data-k="mt">Mandar o placar</button><button class="discreto" data-c="esqueceTorneio" data-k="et">Encerrar este torneio</button><button class="discreto" data-g="casa">Voltar</button></div></main>`;
}

// ---------- passa e joga ----------
export function passa(l) { return `<main class="caseiro"><header><h1>Passa e joga</h1><p>Um aparelho e até seis pessoas. A cada cidade os papéis andam: uma pessoa conversa, outra escolhe o voo, outra decide o mandado.</p></header><section class="papel"><ul class="rodaC2">${l.map((x, i) => `<li><input data-roda="${i}" data-k="ro${i}" maxlength="14" placeholder="${['Quem começa?', 'Quem mais?'][i] || 'Mais alguém?'}" value="${esc(x.n)}" aria-label="Nome ${i + 1}"><label><input type="checkbox" data-pequeno="${i}" ${x.k ? 'checked' : ''}> Mais ajuda</label></li>`).join('')}</ul><p class="miudo">“Mais ajuda” é para quem está começando, criança ou não: na vez dela, o jogo traduz a pista e compara os destinos.</p></section>
  <div class="linha">${[['campanha', 'História'], ['dia', 'Caso do dia'], ['livre', 'Sem fim']].map(([k, n]) => `<button class="bt" data-c="comecaRoda" data-x="${k}" data-k="cr${k}">${n}</button>`).join('')}<button class="discreto" data-g="casa">Voltar</button></div></main>`; }
export const rodaLimpa = (l) => l.map((x) => ({ n: limpo(x.n, 14), k: !!x.k })).filter((x, i, t) => x.n && t.findIndex((y) => y.n === x.n) === i).slice(0, 6);
