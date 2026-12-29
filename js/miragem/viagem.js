// A garagem da Agência e o que pode dar errado no caminho. Imprevisto nunca é castigo da sorte:
// quem pensa conserta na hora; quem não quer pensar espera, e sabe antes quanto vai esperar.
import { km } from '../dados/mapa.js?v=8d22237a';
import { LUGAR } from './imaginario.js?v=8d22237a';
import { transporte } from './mundo.js?v=8d22237a';
import { esc, jm } from '../util.js?v=8d22237a';

export const GARAGEM = [
  { id: 'turbo', sinal: '🏎️', nome: 'Carro ultrarrápido', casos: 6, frase: 'Por terra, em menos da metade do tempo.', serve: (t) => ['carro', 'onibus', 'trem'].includes(t.modo), h: (t) => Math.max(1, Math.round(t.h * 0.4)) },
  { id: 'lancha', sinal: '🚤', nome: 'Lancha', casos: 10, frase: 'Entre portos, corta caminho pela água.', serve: (t, d, a, b) => t.modo === 'barco' || (d < 1800 && LUGAR[a].fundo === 'mar' && LUGAR[b].fundo === 'mar'), h: (t, d) => Math.max(1, Math.min(t.h - 1, Math.round(1 + d / 900))) },
  { id: 'helicoptero', sinal: '🚁', nome: 'Helicóptero', casos: 16, frase: 'Até 1.500 quilômetros, sem aeroporto e sem fila.', serve: (t, d) => d <= 1500 && t.h > 2, h: (t, d) => Math.max(1, Math.min(t.h - 1, Math.round(1 + d / 800))) },
  { id: 'jato', sinal: '🛩️', nome: 'Jato da Agência', casos: 26, frase: 'Longe vira perto: metade do tempo de avião.', serve: (t, d) => t.modo === 'aviao' && d > 1500, h: (t) => Math.max(1, Math.ceil(t.h / 2)) },
];
export const veiculo = (id) => GARAGEM.find((x) => x.id === id);
export const garagemDe = (casos) => GARAGEM.filter((x) => casos >= x.casos).map((x) => x.id);
// horas de porta a porta com aquele veículo, ou null se ele não serve para o trecho
export function horasCom(id, a, b) { const V = veiculo(id), t = transporte(a, b), d = km(LUGAR[a].c, LUGAR[b].c); if (!V || !V.serve(t, d, a, b)) return null; const h = V.h(t, d); return h < t.h ? h : null; }

// ---------- imprevistos ----------
// [título, o que houve, para que veículos, o que consertar]
const CASOS = [
  ['O motor tossiu', 'O avião pousou de barriga num campo de girassóis. Todo mundo bem. A sua mala, nem tanto.', 'aviao jato', 'fio'],
  ['Pane no painel', 'As luzes da cabine piscaram em ritmo de samba, e o piloto achou melhor descer.', 'aviao jato helicoptero', 'fio'],
  ['Um pássaro curioso', 'Ele só queria ver de perto. O pouso foi de emergência, e o pássaro passa bem.', 'aviao helicoptero', 'ferramenta'],
  ['Trem de pouso teimoso', 'As rodas não querem descer. O comandante contou uma piada para acalmar. Não acalmou.', 'aviao jato', 'passos'],
  ['Vaca no trilho', 'Ela chegou primeiro e não pretende sair. O maquinista já pediu com educação.', 'trem', 'caminho'],
  ['Freio cantando', 'O trem parou no meio do nada. É um nada bonito, com vista.', 'trem', 'passos'],
  ['Pneu furado', 'O prego era antigo, mas a raiva é nova.', 'carro turbo onibus', 'ferramenta'],
  ['O motor ferveu', 'Dá para fritar um ovo no capô. Alguém perguntou se tinha ovo.', 'carro turbo onibus', 'passos'],
  ['Ponte fechada', 'A placa diz “volto já”. A ferrugem da placa diz outra coisa.', 'carro turbo onibus', 'caminho'],
  ['Rede na hélice', 'Pescaram o barco. Os peixes acharam graça.', 'barco lancha', 'ferramenta'],
  ['Neblina no mar', 'Não se vê nem a proa. O capitão jura que é por ali.', 'barco lancha', 'caminho'],
  ['Rádio mudo', 'Sem rádio, ninguém autoriza a descida. O copiloto tentou gritar.', 'helicoptero jato aviao', 'fio'],
];
const CORES = ['vermelho', 'azul', 'amarelo', 'verde'];
const FERRAMENTAS = { 'Pneu furado': ['o macaco e a chave de roda', ['uma colher', 'um guarda-chuva', 'a buzina reserva']], 'Rede na hélice': ['uma faca de mergulho', ['um remo quebrado', 'uma lata de tinta', 'um apito']], 'Um pássaro curioso': ['a tela que cobre o motor', ['um alpiste', 'um espelho', 'um par de meias']] };
const PASSOS = {
  'Trem de pouso teimoso': ['avisar a torre', 'baixar a velocidade', 'girar a manivela das rodas', 'pousar'], 'Freio cantando': ['descer do trem', 'achar a roda que range', 'pôr graxa', 'testar o freio'],
  'O motor ferveu': ['desligar o motor', 'esperar esfriar', 'pôr água', 'ligar de novo'],
};
// sorteia um imprevisto com solução única para aquela viagem
export function imprevisto(R, modo) {
  const l = CASOS.filter((x) => x[2].split(' ').includes(modo)); if (!l.length) return null; const [t, txt, , tipo] = R.um(l), x = { t, txt, tipo, h: 3 };
  if (tipo === 'ferramenta') { const [certa, outras] = FERRAMENTAS[t], op = R.mistura([certa, ...outras]); return { ...x, pede: 'O que você pega na caixa?', op, certa: op.indexOf(certa) }; }
  if (tipo === 'fio') { // três frases, cada uma elimina uma cor
    const op = R.mistura(CORES), certa = op[R.ate(4)], [a, b, c] = R.mistura(op.filter((y) => y !== certa)), i = op.indexOf(certa), viz = op[i ? i - 1 : 1], dicas = R.mistura([`Não é o ${a}.`, i ? `O certo vem logo depois do ${viz}.` : `O certo vem logo antes do ${viz}.`, `O ${b} e o ${c} são da cafeteira.`].slice(0, 3));
    return { ...x, pede: 'O manual só tem três linhas. Qual fio religa tudo?', dicas, fios: op, op: [...op], certa: i };
  }
  if (tipo === 'passos') { const certo = PASSOS[t], ordens = [certo]; while (ordens.length < 3) { const m = R.mistura(certo); if (!ordens.some((o) => o.join() === m.join())) ordens.push(m); } const op = R.mistura(ordens); return { ...x, pede: 'Em que ordem se resolve?', op: op.map((o) => o.map((y, i) => `${i + 1}. ${y}`).join('; ')), certa: op.indexOf(certo), longo: true }; }
  // caminho: três desvios; vale o que soma menos tempo
  const V = R.mistura([['de táxi', 'a pé pela ponte velha'], ['de carona num caminhão de melancias', 'de balsa'], ['de bicicleta emprestada', 'de ônibus escolar']]), somas = R.mistura([[20, 25], [15, 45], [40, 35]]); const op = V.map((v, i) => `${somas[i][0]} minutos ${v[0]} e ${somas[i][1]} ${v[1]}`), tot = somas.map(([a, b]) => a + b);
  return { ...x, pede: 'Três desvios. Qual chega antes?', op, certa: tot.indexOf(Math.min(...tot)), longo: true };
}
const COR = { vermelho: '#d9402f', azul: '#2f6fae', amarelo: '#e8b52a', verde: '#3f8f5a' };
export function paginaImprevisto(x, joga, semPrazo) { // no lugar da cidade, até resolver
  const fios = x.fios ? `<svg class="fiosI" viewBox="0 0 320 96" aria-hidden="true"><rect x="2" y="2" width="316" height="92" rx="12" fill="#262d3f"/>${x.fios.map((c, i) => `<path d="M${50 + i * 74} 10q${i % 2 ? 26 : -26} 38 0 76" stroke="${COR[c]}" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="${50 + i * 74}" cy="10" r="8" fill="#cfd5dc"/><circle cx="${50 + i * 74}" cy="86" r="8" fill="#cfd5dc"/>`).join('')}</svg>` : '';
  return `<div class="desafioF imprF" data-novo="impr"><header><i>${{ fio: '🔌', ferramenta: '🧰', passos: '🔧', caminho: '🚧' }[x.tipo]}</i><p><b>${x.t}</b>${x.txt}</p></header>${fios}<p class="pedeD"><b>${x.pede}</b></p>${x.dicas ? `<ul class="dicasD">${x.dicas.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>` : ''}
    <div class="opD ${x.longo ? 'longo' : x.fios ? 'fiosD' : ''}">${x.op.map((o, i) => `<button data-k="im${i}" ${joga ? `data-m="${jm({ impr: i })}"` : 'disabled'}>${esc(o)}</button>`).join('')}</div>
    <p class="saiD">${joga ? `<button class="discreto" data-k="imesp" data-m="${jm({ impr: 'espera' })}">Esperar o conserto${semPrazo ? '' : `, ${x.h} horas`}</button>` : ''}</p></div>`;
}
