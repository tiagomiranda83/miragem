// Perfis: cada pessoa que usa este aparelho tem a própria carreira, as próprias anotações
// e os próprios casos guardados. Cada aba do navegador lembra quem está jogando nela.
import { AVATARES } from './util.js?v=9b893730';

const DE_CADA_UM = ['miragem-relogio', 'miragem-carreira', 'miragem-anotacoes', 'miragem-salvo', 'miragem-ajustes', 'miragem-familia', 'miragem-torneio'];
let atual = null, avisa = null;
export const aoGuardar = (f) => { avisa = f; }; // a nuvem quer saber quando o progresso muda
export const chave = (k) => (atual && DE_CADA_UM.includes(k) ? `${k}@${atual}` : k);
export const guarda = {
  ler(k, onde) { try { return JSON.parse((onde || localStorage).getItem(chave(k))); } catch { return null; } },
  por(k, v, onde) { try { (onde || localStorage).setItem(chave(k), JSON.stringify(v)); if (!onde && atual && DE_CADA_UM.includes(k)) avisa?.(atual); return true; } catch { return false; /* navegação privada ou sem espaço */ } },
};
const de = (id, k) => { try { return JSON.parse(localStorage.getItem(`${k}@${id}`)); } catch { return null; } };
const poe = (id, k, v) => { try { localStorage.setItem(`${k}@${id}`, JSON.stringify(v)); } catch { /* sem espaço */ } };
const novoId = () => [...crypto.getRandomValues(new Uint8Array(5))].map((b) => b.toString(16).padStart(2, '0')).join('');

export const perfis = () => guarda.ler('miragem-perfis') || [];
export const perfilAtual = () => perfis().find((p) => p.id === atual) || null;
export const carreiraDe = (id) => de(id, 'miragem-carreira') || {};
export function usar(id) { atual = id; try { sessionStorage.setItem('miragem-atual', id); localStorage.setItem('miragem-atual', id); } catch { /* navegação privada */ } }
export function criar({ nome, avatar }) { const p = { id: novoId(), nome, avatar }; guarda.por('miragem-perfis', [...perfis(), p]); usar(p.id); try { navigator.storage?.persist?.(); } catch { /* nem todo navegador tem */ } return p; }
export function editar(id, { nome, avatar }) { guarda.por('miragem-perfis', perfis().map((p) => (p.id === id ? { ...p, nome, avatar } : p))); }
export function marca(id, nuvem) { guarda.por('miragem-perfis', perfis().map((p) => (p.id === id ? { ...p, nuvem: nuvem || undefined } : p))); }
export const salvosDe = (id, x) => (x === undefined ? de(id, 'miragem-salvo') || {} : poe(id, 'miragem-salvo', x));
export function apagar(id) {
  guarda.por('miragem-perfis', perfis().filter((p) => p.id !== id)); DE_CADA_UM.forEach((k) => localStorage.removeItem(`${k}@${id}`));
  if (atual === id) { const p = perfis()[0]; if (p) usar(p.id); else { atual = null; sessionStorage.removeItem('miragem-atual'); localStorage.removeItem('miragem-atual'); } }
}
// true quando é preciso perguntar quem vai jogar
export function comecar() {
  if (!guarda.ler('miragem-perfis')) { // antes havia uma pessoa só por aparelho: ela vira o primeiro perfil
    const velho = guarda.ler('miragem-perfil');
    if (velho?.nome) { const car = guarda.ler('miragem-carreira'), an = guarda.ler('miragem-anotacoes'), p = criar(velho); if (car) poe(p.id, 'miragem-carreira', car); if (an) poe(p.id, 'miragem-anotacoes', an); }
  }
  const l = perfis(), tem = (id) => l.some((p) => p.id === id); let aba = null, ultimo = null;
  try { aba = sessionStorage.getItem('miragem-atual'); ultimo = localStorage.getItem('miragem-atual'); } catch { /* navegação privada */ }
  if (tem(aba)) { usar(aba); return false; }
  atual = tem(ultimo) ? ultimo : l[0]?.id || null; return l.length > 1;
}

// ---------- levar para outro aparelho: tudo vai dentro do próprio link ----------
export function empacota(id) {
  const p = perfis().find((x) => x.id === id), txt = JSON.stringify({ v: 1, id, nome: p.nome, avatar: p.avatar, car: { ...carreiraDe(id), visitas: undefined, rec: undefined, cine: undefined }, an: de(id, 'miragem-anotacoes') || '' });
  return btoa(String.fromCharCode(...new TextEncoder().encode(txt))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
const numeros = (l, max) => (Array.isArray(l) ? [...new Set(l.filter((x) => Number.isInteger(x) && x >= 0 && x < max))] : []);
const palavras = (l) => (Array.isArray(l) ? [...new Set(l.filter((x) => typeof x === 'string' && /^[a-z]{2,20}$/.test(x)))].slice(0, 800) : []);
const notas = (o) => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([k, x]) => /^([a-z]{2,20}|\d{1,2}|[a-z]{2}\d)$/.test(k) && [1, 2, 3].includes(x)));
const contas = (o) => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([k, x]) => /^[a-zA-Z0-9]{1,12}$/.test(k) && Number.isInteger(x) && x >= 0 && x < 1e8));
const GENTE = 400; // teto do número de suspeitos
const LIVRE = /^[^<>&"`]{3,90}$/, dia = (x) => (Number.isInteger(x) && x > 0 && x < 1e6 ? x : 0), pecas = (l, max) => (Array.isArray(l) ? l.filter((x) => x && LIVRE.test(x.t) && Number.isInteger(x.q) && x.q >= -1 && x.q < GENTE).slice(-max).map((x) => ({ t: x.t, q: x.q, d: dia(x.d), ...(/^[a-z]{2,20}$/.test(x.cid) && { cid: x.cid }), ...(/^[a-z]{2,20}$/.test(x.id) && { id: x.id }) })) : []);
const codigos = (l, re, max) => (Array.isArray(l) ? [...new Set(l.filter((x) => typeof x === 'string' && re.test(x)))].slice(-max) : []), GIRIA = /^[a-z]{2,20}\.\d$/, FOTO = /^\d{1,3}\.[a-z]{2,20}\.\d{10}$/;
const CONTAS = ['dom', 'cifras', 'regs', 'placar', 'vezes', 'conta', 'dias', 'datas']; // contagens que vão junto com o perfil
const palavras2 = (l) => (Array.isArray(l) ? [...new Set(l.filter((x) => typeof x === 'string' && /^[a-z]{2,20}$/.test(x)))].slice(0, 600) : []);
const telas = (o) => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([k, x]) => /^[A-Z]{2,8}\.[a-z0-9]{1,16}$/.test(k) && Number.isInteger(x) && x > 0 && x < 1e6).slice(0, 300));
const viagens = (o) => Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).filter(([k, x]) => /^[a-z]{2}$/.test(k) && Array.isArray(x) && x.length === 2 && x.every((y) => [0, 1, 2, 3].includes(y))));
// quem mudou de bando, com a história recente; e as cartas das grandes trilhas
const BANDO_V = /^(Miragem|Avesso|por conta|Picadeiro|Maré Mansa|Crochê|lobo|Olimpo|Nuvem|Meia-Noite)$/, aliancas = (o) => ({ d: Object.fromEntries(Object.entries(o.d || {}).filter(([k, v]) => /^\d{1,3}$/.test(k) && +k < GENTE && BANDO_V.test(v)).slice(0, 300)), h: (Array.isArray(o.h) ? o.h : []).filter((x) => x && (x.t === 'volta' || (['uniao', 'traicao'].includes(x.t) && BANDO_V.test(x.a) && BANDO_V.test(x.b) && Array.isArray(x.q) && x.q.length && x.q.every((y) => Number.isInteger(y) && y >= 0 && y < GENTE)))).slice(-30).map((x) => ({ t: x.t, c: dia(x.c), ...(x.q && { a: x.a, b: x.b, q: x.q.slice(0, 2), n: Number.isInteger(x.n) ? Math.min(99, Math.max(1, x.n)) : 1 }) })), u: dia(o.u) }), CARTA = /^[a-z]{2,12}\.\d{1,2}$/;
const cadeia = (o) => ({ l: numeros(o.l, GENTE), f: contas(o.f), s: numeros(o.s, GENTE), n: !!o.n });
const estr3 = (x) => ([1, 2, 3].includes(x) ? x : 1), operacoes = (o) => ({ s: typeof o.s === 'string' && /^[\w.-]{1,40}$/.test(o.s) ? o.s : Number.isFinite(o.s) ? o.s : 1, bases: (Array.isArray(o.bases) ? o.bases : []).filter((x) => x && /^[a-z]{2,20}$/.test(x.cid)).slice(0, 12).map((x) => ({ cid: x.cid, e: estr3(x.e) })), cofres: (Array.isArray(o.cofres) ? o.cofres : []).slice(0, 6).map((x) => ({ e: estr3(x?.e) })), fim: !!o.fim, err: 0, passo: 0, risca: [], fioU: contas({ s: o.fioU }).s || 0 });
export function desempacota(cod) { // o link pode ter vindo de qualquer lugar: só passa o que tem a forma certa
  try {
    const d = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(cod.replace(/-/g, '+').replace(/_/g, '/')), (x) => x.charCodeAt(0)))), nome = String(d.nome || '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, 14);
    if (d.v !== 1 || !/^[0-9a-f]{10}$/.test(d.id) || !nome) return null; const c = d.car || {};
    return { id: d.id, nome, avatar: AVATARES.includes(d.avatar) ? d.avatar : AVATARES[0], an: String(d.an || '').slice(0, 4000), car: { casos: Number.isInteger(c.casos) && c.casos > 0 ? Math.min(c.casos, 99999) : 0, selos: palavras(c.selos), leis: palavras(c.leis), viu: palavras(c.viu), presos: numeros(c.presos, GENTE), est: notas(c.est), ...(Array.isArray(c.pass) && { pass: palavras(c.pass) }), ...(Array.isArray(c.modos) && { modos: palavras(c.modos) }), ...(Array.isArray(c.museu) && { museu: [...new Set(c.museu.filter((x) => typeof x === 'string' && /^_?[a-z]{2,20}$/.test(x)))].slice(0, 700), caixas: contas({ s: c.caixas }).s || 0 }), escola: notas(c.escola), turmas: notas(c.turmas), equipe: contas(c.equipe), ...Object.fromEntries(CONTAS.map((k) => [k, contas(c[k])])), senhas: contas({ s: c.senhas }).s || 0, medalhas: palavras(c.medalhas), poupou: numeros(c.poupou, GENTE), soltas: pecas(c.soltas, 12).filter((x) => x.cid), acervo: pecas(c.acervo, 150), girias: codigos(c.girias, GIRIA, 400), fotos: codigos(c.fotos, FOTO, 40), roubos: numeros(c.roubos, 400), char: contas(c.char), telas: telas(c.telas), lendas: palavras2(c.lendas), temas: codigos(c.temas, CARTA, 200), ...(Array.isArray(c.dipl) && { dipl: numeros(c.dipl, 12) }), ...(c.ali && { ali: aliancas(c.ali) }), inter: viagens(c.inter), ...(c.cad && { cad: cadeia(c.cad) }), ...(c.ops && { ops: operacoes(c.ops) }) } };
  } catch { return null; }
}
export function recebe(d, usa = true) { // se o perfil já existe aqui, fica o melhor dos dois
  const c = carreiraDe(d.id), an = de(d.id, 'miragem-anotacoes') || '', junta = (k) => [...new Set([...(c[k] || []), ...(d.car[k] || [])])], maior = (k) => { const o = { ...c[k] }; for (const x in d.car[k]) o[x] = Math.max(o[x] || 0, d.car[k][x]); return o; };
  poe(d.id, 'miragem-carreira', { casos: Math.max(c.casos || 0, d.car.casos), selos: junta('selos'), leis: junta('leis'), viu: junta('viu'), presos: junta('presos'), est: maior('est'), ...((c.museu || d.car.museu) && { museu: [...new Set([...(c.museu || []), ...(d.car.museu || [])])], caixas: Math.max(c.caixas || 0, d.car.caixas || 0) }), escola: maior('escola'), turmas: maior('turmas'), equipe: maior('equipe'), ...Object.fromEntries(CONTAS.map((k) => [k, maior(k)])), senhas: Math.max(c.senhas || 0, d.car.senhas), medalhas: junta('medalhas'), poupou: junta('poupou'), girias: junta('girias'), fotos: junta('fotos').slice(-40), roubos: junta('roubos'), ...(() => { const une = (a, b) => [...a, ...b.filter((x) => !a.some((y) => y.t === x.t))], acervo = une(c.acervo || [], d.car.acervo || []); return { acervo, soltas: une(c.soltas || [], d.car.soltas || []).filter((x) => !acervo.some((y) => y.t === x.t)).slice(-12) }; })(), char: maior('char'), telas: maior('telas'), lendas: junta('lendas'), pass: junta('pass'), modos: junta('modos'), temas: junta('temas'), ...((c.dipl || d.car.dipl) && { dipl: junta('dipl') }), ...((m) => (m ? { ali: m } : {}))(d.car.ali && (!c.ali || d.car.casos >= (c.casos || 0)) ? d.car.ali : c.ali), inter: (() => { const o = { ...(c.inter || {}) }; for (const k in d.car.inter) o[k] = d.car.inter[k].map((x, i) => Math.max(x, o[k]?.[i] || 0)); return o; })(), ...((a, b) => { const q = (o) => (o ? (o.bases?.length || 0) + (o.cofres?.length || 0) + (o.fim ? 1 : 0) : -1), m = q(b) > q(a) ? b : a; return m ? { ops: m } : {}; })(c.ops, d.car.ops), ...((m) => (m ? { cad: m } : {}))(d.car.cad && (!c.cad || d.car.casos >= (c.casos || 0)) ? d.car.cad : c.cad), ...(c.rec && { rec: c.rec }), ...(c.cine && { cine: c.cine }), ...(c.forma && { forma: c.forma }), ...(c.bonus && { bonus: c.bonus }), visitas: c.visitas || {} });
  poe(d.id, 'miragem-anotacoes', (an.includes(d.an) ? an : d.an.includes(an) ? d.an : `${an}\n${d.an}`).slice(0, 4000));
  if (!perfis().some((p) => p.id === d.id)) guarda.por('miragem-perfis', [...perfis(), { id: d.id, nome: d.nome, avatar: d.avatar }]);
  if (usa) usar(d.id);
}
