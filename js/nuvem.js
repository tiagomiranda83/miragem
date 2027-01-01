// Progresso na nuvem, para quem quiser. Cada perfil guardado tem um código comprido e secreto: quem tem o
// código lê e escreve aquele perfil, e ninguém consegue listar os outros. Não há conta, senha nem e-mail.
// Dois aparelhos com o mesmo perfil nunca se apagam: antes de mandar, junta o melhor dos dois.
import { NUVEM } from './endereco.js?v=6a2f96e8';
import { desempacota, empacota, marca, perfis, recebe, salvosDe } from './perfis.js?v=6a2f96e8';

const LETRAS = 'abcdefghijkmnpqrstuvwxyz23456789', novoCodigo = () => [...crypto.getRandomValues(new Uint8Array(26))].map((b) => LETRAS[b % 32]).join('');
export const codigoBom = (c) => /^[a-km-np-z2-9]{26}$/.test(c || '');
async function pede(cod, op = {}) { const r = await fetch(`${NUVEM}/perfis/${cod}.json`, { cache: 'no-store', ...op }); if (!r.ok) throw new Error(`nuvem ${r.status}`); return op.method === 'DELETE' ? null : r.json(); }
const visto = { ler: (id) => +localStorage.getItem(`miragem-nuvem@${id}`) || 0, por: (id, em) => localStorage.setItem(`miragem-nuvem@${id}`, em) };
// a mesma coisa em outra ordem não é novidade: sem isto, dois aparelhos ficariam se avisando à toa
const igual = (a, b) => { const c = (x) => JSON.stringify(x, (_, v) => (Array.isArray(v) ? (v.every((y) => typeof y !== 'object') ? [...v].sort() : v) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).sort(([p], [q]) => (p < q ? -1 : 1))) : v)); return c(a) === c(b); };
const abre = (t) => { try { return JSON.parse(t); } catch { return null; } };
const doc = (id) => ({ d: empacota(id), s: JSON.stringify(salvosDe(id)) });
// os casos pela metade: vale o mais novo de cada tipo. O que foi terminado ou apagado num aparelho some no outro
function juntaSalvos(id, txt, em, antes) {
  let deLa = {}; try { if (!/[<>]/.test(txt)) deLa = JSON.parse(txt) || {}; } catch { return; } const daqui = salvosDe(id), fica = {};
  for (const k of ['campanha', 'escola', 'dia', 'livre', 'equipe', 'criado']) { const a = daqui[k], b = deLa[k]?.st?.e?.caso ? deLa[k] : null; const x = a && b ? (a.em >= b.em ? a : b) : a ? (a.em > antes ? a : null) : b ? (b.em > antes ? b : null) : null; if (x) fica[k] = x; }
  salvosDe(id, fica);
}
let fila = Promise.resolve();
// devolve true quando chegou alguma coisa de outro aparelho
export const sincroniza = (id) => (fila = fila.catch(() => {}).then(async () => {
  const p = perfis().find((x) => x.id === id); if (!p?.nuvem) return false; const la = await pede(p.nuvem), antes = visto.ler(id); let chegou = false;
  if (la && la.em !== antes) { const d = desempacota(la.d); if (d && d.id === id) { recebe(d, false); juntaSalvos(id, la.s || '{}', la.em, antes); chegou = true; } }
  const x = doc(id); if (la && igual(desempacota(la.d), desempacota(x.d)) && igual(abre(la.s), abre(x.s))) { visto.por(id, la.em); return chegou; }
  const em = Date.now(); await pede(p.nuvem, { method: 'PUT', body: JSON.stringify({ em, ...x }), keepalive: x.d.length + x.s.length < 50000 }); visto.por(id, em); return chegou;
}));
export async function liga(id) { const nuvem = novoCodigo(); marca(id, nuvem); try { await sincroniza(id); } catch (e) { marca(id, null); throw e; } }
export async function desliga(id) { const p = perfis().find((x) => x.id === id); await pede(p.nuvem, { method: 'DELETE' }); marca(id, null); localStorage.removeItem(`miragem-nuvem@${id}`); }
export async function espia(cod) { const la = codigoBom(cod) ? await pede(cod) : null; return la ? desempacota(la.d) : null; } // de quem é o perfil deste link
export async function traz(cod, d) { recebe(d); marca(d.id, cod); await sincroniza(d.id); }
