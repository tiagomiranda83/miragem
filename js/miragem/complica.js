// Complicações de relojoeiro (pedido de 01/01/2027): seis regras pequenas, ligadas a hora, duração e encaixe. Cada uma cabe em
// uma frase, está toda na tela e nunca depende de sorte. O nome é o dos relógios: “complicação” é tudo o que ele faz além das horas.
//   metade: cada pessoa dá duas opções de destino; a que se repete é a certa      acena: só responde sim ou não, apontando no mapa
//   duracao: a pista é quanto tempo a viagem leva                                 expresso: em certas horas, a viagem sai pela metade
//   turno: cada lugar tem hora para abrir                                          tempestade: anda pelo mapa com hora marcada
import { LUGAR } from './imaginario.js?v=0e29fbf5';
import { jm } from '../util.js?v=0e29fbf5';

export const LEVES = ['metade', 'acena', 'duracao', 'expresso', 'turno', 'tempestade'];
// a partir de que temporada (a primeira é 0) cada uma pode aparecer de surpresa
export const DESDE = { duracao: 1, metade: 1, expresso: 2, acena: 2, tempestade: 3, turno: 4 };

// ---------- o expresso: sai três vezes por dia ----------
export const PARTIDAS = [9, 15, 21];
export const noExpresso = (t) => PARTIDAS.some((h) => t % 24 === h || t % 24 === h + 1);
export const proximoExpresso = (t) => { if (noExpresso(t)) return 0; const h = t % 24, x = PARTIDAS.find((y) => y > h); return x === undefined ? 24 - h + PARTIDAS[0] : x - h; };

// ---------- a frente fria ----------
// Cada cidade fica debaixo dela 9 horas a cada 36. O horário vem da cidade e do caso, e não diz nada sobre o caminho.
const BLOCO = 9, VOLTA = 4;
const fase = (s, cid) => { let h = s | 0; for (const x of cid) h = (Math.imul(h ^ x.charCodeAt(0), 16777619)) >>> 0; h ^= h >>> 15; return h % VOLTA; };
export const chove = (s, cid, t) => (Math.floor(t / BLOCO) + fase(s, cid)) % VOLTA === 0;
export const estia = (s, cid, t) => { let x = t; while (chove(s, cid, x)) x++; return x; }; // a hora em que passa
export const ATRASO = 2;

// ---------- troca de turno ----------
export const TURNOS = [[7, 14], [13, 23]];
export const aberto = (T, t) => !T || (t % 24 >= T[0] && t % 24 < T[1]);
export const abreEm = (T, t) => { const h = t % 24; return h < T[0] ? T[0] - h : 24 - h + T[0]; };

// ---------- pela duração ----------
const HORAS_DIZ = [
  (h) => `comprou passagem para uma viagem de ${h}`, (h) => `reclamou que a viagem leva ${h}`, (h) => `perguntou se dava para dormir numa viagem de ${h}`, (h) => `escolheu um livro que durasse ${h} de viagem`,
  (h) => `levou lanche para ${h} de estrada, ou de céu`, (h) => `avisou a alguém que chegava dali a ${h}`, (h) => `pôs o despertador para tocar em ${h}, na hora da chegada`,
];
const emHoras = (h) => (h === 1 ? '1 hora' : `${h} horas`);
export const dizHoras = (h, q) => HORAS_DIZ[q % HORAS_DIZ.length](emHoras(h));
// ---------- meia palavra ----------
const OU = [(a, b) => `ou ${a}, ou ${b}: não deu para ouvir direito`, (a, b) => `ou ${a}, ou ${b}: uma das duas`, (a, b) => `ou ${a}, ou ${b}. Passou um caminhão bem na hora`];
export const dizOu = (a, b, q) => OU[q % OU.length](a, b);

// ---------- o sorteio, depois que o caminho e as testemunhas já existem ----------
// c: o caso; R: o sorteio; garfo: cidades em que a trilha se divide; horas(a, b): quanto leva a viagem
export function semeia(c, R, garfo, horas) {
  const reg = c.reg, n = c.rota.length; let extra = 0;
  c.rota.forEach((x, i) => {
    if (i === n - 1) return; const vai = c.rota[i + 1], G = c.gente[x], L = [...G.keys()], honestos = L.filter((k) => !G[k].mente && !G[k].dois && !G[k].cif), livre = !garfo.has(i), ops = c.voos[x];
    if (reg.metade && livre && honestos.length > 1 && R.n() < 0.7) { // todo mundo que fala a verdade dá duas opções; a falsa muda de uma pessoa para outra
      const fora = R.mistura(ops.filter((y) => y !== vai)), l = honestos.filter((k) => G[k].d !== 'fica'); if (l.length > 1 && fora.length > 1) { l.forEach((k, q) => { G[k].ou = fora[q % fora.length]; G[k].vira = R.n() < 0.5; }); (c.meia ||= []).push(x); extra += 2; }
    }
    if (reg.duracao && livre && R.n() < 0.85) { const h = horas(x, vai), unica = ops.filter((y) => horas(x, y) === h).length === 1, l = honestos.filter((k) => G[k].ou === undefined); if (unica) R.mistura(l).slice(0, Math.ceil(l.length * 0.6)).forEach((k) => { G[k].horas = true; }); for (const k of L) if (G[k].mente && R.n() < 0.4 && ops.filter((y) => horas(x, y) === horas(x, G[k].para)).length === 1) G[k].horas = true; }
    if (reg.acena && livre && R.n() < 0.7) { const l = honestos.filter((k) => G[k].ou === undefined && !G[k].horas && !G[k].omite); if (l.length) { G[R.um(l)].acena = true; extra++; } }
    if (reg.turno && i < n - 2) { // alguém que fala a verdade está sempre de plantão
      const fixo = R.um(honestos.length ? honestos : L), l = R.mistura(L.filter((k) => k !== fixo)).slice(0, Math.max(1, Math.ceil(L.length / 2))); if (l.length) { (c.turno ||= {})[x] = L.map((k) => (l.includes(k) ? R.um(TURNOS) : null)); extra++; }
    }
    if (reg.tempestade) extra += 1;
  });
  if (reg.tempestade) c.frio = 1 + R.ate(1e6); return extra; // quantas horas a mais o prazo precisa prever
}

// ---------- na tela ----------
export const faixaExpresso = (v, joga) => { const q = proximoExpresso(v.t), h = ((v.t + q) % 24); return `<p class="alerta expressoC ${q ? '' : 'jaE'}">🚄 ${q ? `O próximo expresso sai às <b>${h}h</b>, daqui a ${emHoras(q)}.${joga ? ` <button class="bt claro" data-k="expr" data-m="${jm({ espera: 'expresso' })}">Esperar</button>` : ''}` : '<b>Expresso na plataforma!</b> Embarque agora e viaje na metade do tempo.'}</p>`; };
export const avisoChuva = (x) => (x ? `<span class="chuvaV" title="A frente fria estará lá">⛈️ +${ATRASO} h, até ${String(x % 24).padStart(2, '0')}h</span>` : '');
export const aponte = (v, n, j, pergunta, custa) => { // quem só mexe a cabeça
  const ja = Object.fromEntries(n.acena), sim = n.acena.find(([, s]) => s); return `<div class="indaga acenaC" role="group" aria-label="Aponte uma cidade">${v.voos.map(([x], i) => `<button class="perg ${x in ja ? (ja[x] ? 'simA' : 'naoA') : ''}" data-k="ac${i}" ${x in ja || sim || !pergunta ? 'aria-disabled="true"' : `data-m="${jm({ inv: j, sim: i })}"`}><b>${x in ja ? (ja[x] ? '👍 ' : '👎 ') : ''}${LUGAR[x].nome}</b><small>${x in ja ? (ja[x] ? 'sim' : 'não') : sim ? '' : custa}</small></button>`).join('')}</div>`;
};
