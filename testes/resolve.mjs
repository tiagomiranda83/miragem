// Como uma pessoa atenta resolveria cada desafio e cada imprevisto, só com o que está na tela
import assert from 'node:assert/strict'; import { LUGAR } from '../js/miragem/imaginario.js'; import { FATO, FRASE, todas } from '../js/miragem/falas.js'; import { descreveMusica, TIPOS } from '../js/miragem/desafios.js'; import { transporte } from '../js/miragem/mundo.js'; import { chegamMonumentos, sombra } from '../js/cenario.js';
const so = (l, o) => { assert.equal(l.length, 1, `resposta não é única: ${JSON.stringify(o)} → ${l}`); return l[0]; }, quais = (op, f) => op.map((x, i) => (f(x, i) ? i : -1)).filter((i) => i >= 0);
const rumo = (a, b) => { const [x1, y1] = LUGAR[a].c, [x2, y2] = LUGAR[b].c, dx = ((x2 - x1 + 540) % 360) - 180, k = Math.cos((y1 + y2) / 2 * Math.PI / 180), g = (Math.atan2(y2 - y1, dx * k) * 180 / Math.PI + 360) % 360; return ['leste', 'nordeste', 'norte', 'noroeste', 'oeste', 'sudoeste', 'sul', 'sudeste'][Math.round(g / 45) % 8]; };
const FEIRA = { 'Pneu furado': /macaco/, 'Rede na hélice': /faca/, 'Um pássaro curioso': /tela/ }, INICIO = { 'Trem de pouso teimoso': '1. avisar a torre; 2. baixar a velocidade; 3. girar a manivela das rodas; 4. pousar', 'Freio cantando': '1. descer do trem; 2. achar a roda que range; 3. pôr graxa; 4. testar o freio', 'O motor ferveu': '1. desligar o motor; 2. esperar esfriar; 3. pôr água; 4. ligar de novo' };
export function resolveImpr(x) {
  if (x.tipo === 'ferramenta') return so(quais(x.op, (o) => FEIRA[x.t].test(o)), x); if (x.tipo === 'passos') return so(quais(x.op, (o) => o === INICIO[x.t]), x);
  if (x.tipo === 'caminho') { const s = x.op.map((o) => o.match(/\d+/g).reduce((a, b) => a + +b, 0)), m = Math.min(...s); return so(quais(s, (y) => y === m), x); }
  return so(quais(x.fios, (f, i) => x.dicas.every((d) => { let m; if ((m = d.match(/^Não é o (\S+)\.$/))) return f !== m[1]; if ((m = d.match(/logo depois do (\S+)\./))) return x.fios[i - 1] === m[1]; if ((m = d.match(/logo antes do (\S+)\./))) return x.fios[i + 1] === m[1]; m = d.match(/^O (\S+) e o (\S+) são da cafeteira/); return f !== m[1] && f !== m[2]; })), x);
}
const FALA = (p) => { const PENTE = ['cabelo comprido', 'cabelo curto', 'franja', 'coque'], R = { '#4f8a6d': 'verde', '#8a4f5e': 'vinho', '#4b6f9c': 'azul', '#c07a3c': 'laranja', '#7a5aa0': 'roxa' }, oc = p.jeito === 1 ? (p.pele + 1) % 3 === 1 : (p.pele + p.jeito) % 2 === 1; return [`cabelo ${p.cabelo}`, PENTE[p.jeito], `roupa ${R[p.roupa]}`, oc ? 'usa óculos' : 'sem óculos']; };
await chegamMonumentos();
export function resolveDesafio(d, cid) {
  switch (d.k) {
    case 'sombra': assert.equal(new Set(d.op.map(sombra)).size, d.op.length); return so(quais(d.op, (y) => sombra(y) === sombra(d.alvo)), d);
    case 'som': return so(quais(d.op, (y) => descreveMusica(y) === descreveMusica(d.alvo)), d);
    case 'papel': return so(quais(d.op, (y) => `2 × ${LUGAR[y].comida.split(',')[0]}` === d.papel.itens[0]), d);
    case 'caminho': { const l = quais(d.op, (y) => rumo(cid, y) === d.rumo); assert.equal(transporte(cid, d.op[l[0]]).h, d.h); return so(l, d); }
    case 'mala': { const M = { 'frio e gelo': /casaco|luvas|cachecol/, deserto: /cantil|areia|escuros/, 'beira de água': /chinelos|boia|protetor/, montanha: /botas|corda|agasalho/, 'mata e chuva': /repelente|capa|lanterna/, savana: /binóculo|aba larga|câmera/, 'cidade grande': /metrô|sapato|mapa/ }; return so(quais(d.pais, (p) => d.itens.every((x) => M[p].test(x))), d); }
    case 'clima': { const sul = (y) => LUGAR[y].c[1] < 0; return so(quais(d.op, (y) => (d.mes === 'julho') === sul(y) === d.frio), d); }
    case 'metade': return so(quais(d.op, (y) => { const n = LUGAR[y].nome.replace(/ /g, '').toLowerCase(); return n.slice(1, 3) === d.resto[0] && n.endsWith(d.resto[1]); }), d);
    case 'intruso': return so(quais(d.op, (x) => !Object.values(LUGAR[cid]).includes(x)), d);
    case 'cofre': return so(quais(d.op, (t) => { const [a, b, c] = t.split(' ').map(Number); return d.dicas.every((x) => (/dobro/.test(x) ? b === 2 * a : /mais/.test(x) ? c === a + +x.match(/\d+/)[0] : a + b + c === +x.match(/\d+/)[0])); }), d);
    case 'retrato': return so(quais(d.op, (p) => d.dicas.every((x) => FALA(p).includes(x))), d);
    case 'ordem': { let a, b, c, z; for (const x of d.dicas) { let m; if ((m = x.match(/^Quando (.+), ninguém ainda sabia que (.+)\.$/))) [, a, b] = m; else if ((m = x.match(/^Logo depois que (.+), (.+)\.$/))) [, , c] = m; else z = x.match(/^Só no fim (.+)\.$/)[1]; } return [a, b, c, z].map((x) => so(quais(d.op, (y) => y === x), d)); }
    case 'alibi': return so(quais(d.op, (y) => y.c - y.s < transporte(y.a, y.b).h), d);
    case 'aula': { const c = Object.values(LUGAR).find((x) => new RegExp(`d[eoa] ${x.nome}\\.`).test(d.pede)); return so(quais(d.op, (x) => !Object.entries(FATO).some(([k, f]) => c[k] !== undefined && todas(f, c).includes(x))), d); }
    case 'prova': { const A = { escrita: /bilhete|recibo|declaração|carta/, 'com a hora': /hora|relógio/, assinada: /bilhete assinado|declaração assinada/ }, q = Object.keys(A).filter((x) => d.pede.includes(x)); assert.equal(q.length, 2, d.pede); return so(quais(d.op, (x) => q.every((k) => A[k].test(x))), d); }
    case 'choque': return null; // depende de ler as frases: conferido por gente
    default: throw new Error('desafio sem jeito de resolver: ' + d.k);
  }
}
export const resolveChefe = (x) => so(quais(x.op, (y) => x.dicas.every((d) => Object.values(FRASE).some((f) => todas(f, LUGAR[y]).includes(d)))), x);
export { TIPOS };
// no fórum de verdade nada se cobra e todo pedido recebe protocolo
export const resolveBalcao = (b) => { const l = b.op.map((x, i) => [x.f, i]).filter(([f]) => /gratuito|taxa nenhuma|não custa nada|guardar a carteira/i.test(f) && /protocolo/i.test(f) && !/protocolo eu mando|nada de protocolo|protocolo\? /i.test(f)); assert.equal(l.length, 1, 'balcões ambíguos: ' + b.op.map((x) => x.f).join(' | ')); return l[0][1]; };
// quem foi preso mostra, no que diz, o que faz falta: uma pessoa atenta escolhe por estas palavras
const QUER = { elogio: /reparou no laço|crime comum|Sorte!|telhado…|rima|música da fuga/, cafe: /bolacha|estômago|servia nada|vapor de xícara|mãos geladas|chaleira/, prova: /Provem|nunca pisei|capa parecida|papagaio|com gripe|Mostre uma coisa/, silencio: /segunda escada|essencial é|túmulo|vaso\. Ops|dá nervoso|completar as frases/, piada: /Alguém morreu|Bocejo|quadro torto|testa assim|pinguim|velório/, casa: /Minha mãe|Quinta tem sopa|postal que não|O meu avô|A minha filha|Natal/ };
export const resolveSala = (a) => { const l = a.op.filter((k) => QUER[k].test(a.f)); assert.equal(l.length, 1, 'fala ambígua: ' + a.f); return l[0]; };

// a última tentativa: o que cada veículo pede, a sola de cada sapato e a sombra de cada companhia, como qualquer pessoa diria
import { GANGUE as TURMA_T } from '../js/miragem/caso.js';
const VAI = { caiaque: 'canal', 'balão': 'terraco', trator: 'lama', bicicleta: 'ciclo', patins: 'ladeira', moto: 'avenida', 'conversível': 'avenida', patinete: 'calcada' };
export function resolveFuga(f) {
  assert.equal(f.certa, undefined, 'a resposta vazou'); const s = TURMA_T[f.q];
  if (f.k === 'estatua') return so(quais(f.op, (o) => o.m !== undefined), f); if (f.k === 'rota') return so(quais(f.op, (o) => o === VAI[s.veiculo]), f);
  if (f.k === 'malas') return f.troca.reduce((p, [a, b]) => (p === a ? b : p === b ? a : p), f.ini); if (f.k === 'sosias') return so(quais(f.op, (o) => Object.keys(o).every((a) => o[a] === s[a])), f);
  return so(quais(f.op, (o) => o === (f.k === 'pegadas' ? s.sapato : s.companhia)), f);
}
