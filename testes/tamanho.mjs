// O que o aparelho baixa na primeira visita: o código que o jogo carrega ao abrir e os estilos, compactados.
// Só informa: o dono liberou o tamanho em dez/2026. O que só serve a um modo continua entrando com import().
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const R = path.dirname(path.dirname(new URL(import.meta.url).pathname)), vistos = new Map(), gz = (f) => zlib.gzipSync(fs.readFileSync(f), { level: 9 }).length;
const segue = (f) => { if (vistos.has(f)) return; const s = fs.readFileSync(f, 'utf8'); vistos.set(f, gz(f)); for (const [, x] of s.matchAll(/^(?:import|export)\b[^;'"]*?from '(\.[^'?]+)/gm)) segue(path.resolve(path.dirname(f), x)); };
segue(`${R}/js/app.js`); vistos.set(`${R}/css/estilo.css`, gz(`${R}/css/estilo.css`)); const kb = [...vistos.values()].reduce((a, b) => a + b, 0) / 1024;
console.log(`abertura: ${kb.toFixed(0)} KB compactados em ${vistos.size} arquivos`); if (process.argv[2]) console.log([...vistos].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([f, n]) => `  ${(n / 1024).toFixed(1)} ${path.relative(R, f)}`).join('\n'));
