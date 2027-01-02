// Confere o código das telas, e não o texto: todo botão tem o que fazer, toda etiqueta aberta se fecha, nenhuma aspa de texto
// entra dentro de uma etiqueta (foi assim que o glossário ficou meses sem funcionar na abertura de alguns casos).
const SOLTAS = new Set(['br', 'hr', 'img', 'input', 'meta', 'link']);
export function problema(h, acoes, vistas = new Set()) {
  if (acoes) for (const [, a] of h.matchAll(/data-a="([^"]*)"/g)) if (!vistas.has(a)) { if (typeof acoes[a] !== 'function') return `botão sem ação: ${a}`; vistas.add(a); }
  const q = h.match(/<[a-z][^<>]*=[‘’“”][^<>]*>/); if (q) return `aspas no código: ${q[0].slice(0, 110)}`;
  const pilha = []; for (const [t, fim, nome, resto] of h.matchAll(/<(\/?)([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g)) {
    const n = nome.toLowerCase(); if (!fim) { if (!resto.endsWith('/') && !SOLTAS.has(n)) pilha.push([n, t]); continue; }
    const topo = pilha.pop(); if (topo?.[0] !== n) return `etiqueta trocada: fecha ${n}, aberta ${topo?.[0] || 'nenhuma'} ${(topo?.[1] || t).slice(0, 90)}`;
  }
  return pilha.length ? `etiqueta sem fechar: ${pilha.at(-1)[1].slice(0, 110)}` : null;
}
// embrulha o desenhar de um jogo: uma tela em cada `n` é conferida
export function vigia(G, n = 4) { const d = G.desenhar, vistas = new Set(); let k = 0; G.desenhar = function (...x) { const h = d.apply(this, x); if (k++ % n === 0) { const p = problema(h, G.acoes, vistas); if (p) throw new Error(p); } return h; }; return G; }
