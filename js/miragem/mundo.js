// Regiões de cada temporada e jeitos de viajar entre as cidades.
import { km } from '../dados/mapa.js?v=1abdb575';
import { CIDADES } from '../dados/cidades.js?v=1abdb575';
import { LUGAR } from './imaginario.js?v=1abdb575';
import { MARAVILHAS } from '../dados/novas.js?v=1abdb575';

const BR = CIDADES.filter((x) => x.uf).map((x) => x.id), SO_REGIAO = new Set(['saopaulo', 'brasilia', 'recife', 'ouropreto', 'belem', 'foz', 'portoalegre', 'fortaleza', 'natal', 'saoluis', 'florianopolis', 'curitiba', 'corumba', 'vitoria']);
const SUL = ['buenosaires', 'cusco', 'montevideu', 'santiago', 'lapaz', 'cartagena', 'quito', 'assuncao', 'caracas', 'pascoa'];
const MEIO = ['mexico', 'novayork', 'saofrancisco', 'toronto', 'havana', 'novaorleans', 'panama', 'sanjose', 'antigua', 'kingston', 'santodomingo', 'nassau', 'chichen', 'oaxaca'];
const EUROPA = ['lisboa', 'barcelona', 'paris', 'londres', 'amsterda', 'roma', 'atenas', 'reykjavik', 'istambul', 'moscou', 'veneza', 'berlim', 'viena', 'praga', 'estocolmo', 'cracovia', 'dublin', 'porto', 'olimpia', 'rodes', 'bodrum', 'stonehenge'];
const AFRICA = ['cairo', 'marrakech', 'nairobi', 'cabo', 'luanda', 'lagos', 'acra', 'dacar', 'lalibela', 'zanzibar', 'antananarivo', 'maputo', 'tombuctu', 'alexandria', 'luxor', 'assua'];
const ASIA = ['dubai', 'agra', 'pequim', 'toquio', 'bangkok', 'singapura', 'sydney', 'moscou', 'seul', 'hanoi', 'angkor', 'katmandu', 'petra', 'samarcanda', 'bali', 'auckland', 'jaipur', 'mumbai', 'quioto', 'osaka', 'halong', 'jeju', 'komodo', 'puertoprincesa', 'babilonia'];
export const REGIOES = {
  brasil: { nome: 'Brasil', l: BR, dentro: true },
  sul: { nome: 'América do Sul', l: [...BR, ...SUL] },
  americas: { nome: 'América do Norte e Central', l: [...MEIO, 'cartagena', 'quito', 'caracas', 'manaus', 'belem'] },
  europa: { nome: 'Europa', l: EUROPA },
  africa: { nome: 'África', l: AFRICA },
  mares: { nome: 'Sete mares e países imaginários', l: ['lisboa', 'dacar', 'cabo', 'zanzibar', 'maputo', 'luanda', 'kingston', 'nassau', 'auckland', 'sydney', 'reykjavik', 'dublin', 'singapura', 'bali', 'salvador', 'havana', 'montevideu', 'panama', 'funchal', 'veracruz', 'alexandria', 'rodes', 'bodrum', 'kochi', 'halong', 'jeju', 'komodo', 'puertoprincesa', 'pascoa', 'hiroshima'] },
  asia: { nome: 'Ásia e Oceania', l: ASIA },
  seda: { nome: 'A Rota da Seda', l: ['veneza', 'viena', 'praga', 'cracovia', 'berlim', 'moscou', 'istambul', 'atenas', 'cairo', 'petra', 'dubai', 'samarcanda', 'agra', 'katmandu', 'pequim', 'seul', 'toquio', 'hanoi', 'efeso', 'babilonia', 'alexandria', 'amritsar', 'varanasi', 'quioto', 'halong'] },
  maravilhas: { nome: 'As maravilhas do mundo', l: Object.values(MARAVILHAS).flatMap((g) => g.l.map((x) => x[0])) },
  ...Object.fromEntries([['mexico', 'México'], ['lisboa', 'Portugal'], ['cairo', 'Egito'], ['agra', 'Índia'], ['toquio', 'Japão']].map(([x, nome]) => [LUGAR[x].iso, { nome, l: [x, ...CIDADES.filter((y) => y.irma === x && y.iso === LUGAR[x].iso).map((y) => y.id)], dentro: true }])),
  mundo: { nome: 'O mundo todo', l: CIDADES.filter((x) => !SO_REGIAO.has(x.id)).map((x) => x.id) },
};
export const cidadesDe = (r) => REGIOES[r || 'mundo'].l.map((x) => LUGAR[x]);
// na escola do Brasil vale a bandeira do estado
export const bandeira = (c, r) => `img/bandeiras/${(REGIOES[r]?.dentro && (c.uf || c.est)) || c.iso}.svg`;
export const terraDe = (c, r) => (REGIOES[r]?.dentro && c.estado ? c.estado : c.pais);

// ---------- transporte: perto se vai por terra ou por água ----------
const CHAO = {}; for (const [k, l] of Object.entries({ sul: [...BR, ...SUL], norte: ['mexico', 'novayork', 'saofrancisco', 'toronto', 'novaorleans', 'antigua', 'chichen', 'guadalajara', 'oaxaca', 'guanajuato', 'veracruz'], centro: ['panama', 'sanjose'], europa: EUROPA.filter((x) => !['reykjavik', 'dublin', 'estocolmo', 'rodes'].includes(x)).concat('coimbra', 'evora', 'sintra', 'efeso'), africa: AFRICA.filter((x) => !['zanzibar', 'antananarivo'].includes(x)).concat('siwa', 'sinai'), japao: ['toquio', 'quioto', 'osaka', 'hiroshima', 'nara', 'sapporo'], asia: ['babilonia', 'petra', 'halong', 'jaipur', 'varanasi', 'mumbai', 'kochi', 'amritsar', 'dubai', 'agra', 'pequim', 'bangkok', 'singapura', 'hanoi', 'angkor', 'katmandu', 'samarcanda'] })) l.forEach((x) => { CHAO[x] = k; });
const TRILHO = new Set(['paris', 'londres', 'amsterda', 'barcelona', 'roma', 'veneza', 'berlim', 'viena', 'praga', 'cracovia', 'lisboa', 'porto', 'coimbra', 'toquio', 'quioto', 'osaka', 'nara', 'hiroshima', 'agra', 'jaipur', 'varanasi', 'mumbai', 'amritsar', 'cairo', 'alexandria', 'luxor', 'assua']), AGUA = new Set(['bodrum-rodes', 'hiroshima-osaka', 'jeju-osaka', 'mumbai-kochi', 'kochi-mumbai', 'funchal-lisboa', 'buenosaires-montevideu', 'nairobi-zanzibar', 'havana-nassau', 'havana-kingston', 'kingston-santodomingo', 'bali-singapura']);
// cidades de onde só se sai por onde se entrou, se a pessoa errou o caminho
export const DIFICIL = new Set(['manaus', 'cusco', 'reykjavik', 'sydney', 'selene', 'mirapasso', 'corumba', 'katmandu', 'tombuctu', 'antananarivo', 'auckland', 'pascoa', 'komodo']);
export function transporte(a, b) {
  const d = km(LUGAR[a].c, LUGAR[b].c), par = [a, b].sort().join('-'), junto = CHAO[a] && CHAO[a] === CHAO[b];
  if (AGUA.has(par)) return { modo: 'barco', h: Math.max(3, Math.round(d / 75)) };
  if (junto && TRILHO.has(a) && TRILHO.has(b) && d < 840) return { modo: 'trem', h: Math.max(2, Math.round(d / 140)) };
  if (junto && d <= 300) return { modo: 'carro', h: Math.max(2, Math.round(d / 55)) };
  if (junto && d <= 460) return { modo: 'onibus', h: Math.max(3, Math.round(d / 52)) };
  if (LUGAR[a].imag !== LUGAR[b].imag && d < 2300 && [a, b].every((x) => ['mar', 'floresta'].includes(LUGAR[x].fundo))) return { modo: 'barco', h: 3 + Math.round(d / 500) };
  return { modo: 'aviao', h: 2 + Math.round(d / 1700) };
}
export const MODO = { aviao: ['de avião', 'Voando'], trem: ['de trem', 'Nos trilhos'], onibus: ['de ônibus', 'Na estrada'], carro: ['de carro', 'Na estrada'], barco: ['de barco', 'Navegando'], turbo: ['de carro ultrarrápido', 'Pé na tábua'], lancha: ['de lancha', 'Cortando onda'], helicoptero: ['de helicóptero', 'Voando baixo'], jato: ['no jato da Agência', 'Mais rápido que o fuso'] };
