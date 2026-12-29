// Regiões de cada temporada e jeitos de viajar entre as cidades.
import { km } from '../dados/mapa.js?v=620dd2ce';
import { CIDADES } from '../dados/cidades.js?v=620dd2ce';
import { LUGAR } from './imaginario.js?v=620dd2ce';

const BR = CIDADES.filter((x) => x.uf).map((x) => x.id), SO_REGIAO = new Set(['saopaulo', 'brasilia', 'recife', 'ouropreto', 'belem', 'foz', 'portoalegre', 'fortaleza']);
const SUL = ['buenosaires', 'cusco', 'montevideu', 'santiago', 'lapaz', 'cartagena', 'quito', 'assuncao', 'caracas'];
const ASIA = ['dubai', 'agra', 'pequim', 'toquio', 'bangkok', 'singapura', 'sydney', 'istambul', 'moscou', 'cairo'];
export const REGIOES = {
  brasil: { nome: 'Brasil', l: BR, dentro: true },
  sul: { nome: 'América do Sul', l: [...BR, ...SUL] },
  americas: { nome: 'As Américas', l: ['salvador', 'rio', 'manaus', 'saopaulo', 'foz', ...SUL, 'mexico', 'novayork', 'saofrancisco', 'toronto', 'havana'] },
  europa: { nome: 'Europa', l: ['lisboa', 'barcelona', 'paris', 'londres', 'amsterda', 'roma', 'atenas', 'reykjavik', 'istambul', 'moscou', 'marrakech'] },
  africa: { nome: 'África', l: ['cairo', 'marrakech', 'nairobi', 'cabo', 'luanda', 'dubai', 'lisboa'] },
  asia: { nome: 'Ásia e Oceania', l: ASIA },
  mundo: { nome: 'O mundo todo', l: CIDADES.filter((x) => !SO_REGIAO.has(x.id)).map((x) => x.id) },
};
export const cidadesDe = (r) => REGIOES[r || 'mundo'].l.map((x) => LUGAR[x]);
// na escola do Brasil vale a bandeira do estado
export const bandeira = (c, r) => `img/bandeiras/${r === 'brasil' && c.uf ? c.uf : c.iso}.svg`;
export const terraDe = (c, r) => (r === 'brasil' && c.estado ? c.estado : c.pais);

// ---------- transporte: perto se vai por terra ou por água ----------
const CHAO = {}; for (const [k, l] of Object.entries({ sul: [...BR, ...SUL], norte: ['mexico', 'novayork', 'saofrancisco', 'toronto'], europa: ['lisboa', 'barcelona', 'paris', 'londres', 'amsterda', 'roma', 'atenas', 'istambul', 'moscou'], africa: ['cairo', 'marrakech', 'nairobi', 'cabo', 'luanda'], asia: ['dubai', 'agra', 'pequim', 'bangkok', 'singapura'] })) l.forEach((x) => { CHAO[x] = k; });
const TRILHO = new Set(['paris', 'londres', 'amsterda', 'barcelona', 'roma']), AGUA = new Set(['buenosaires-montevideu']);
// cidades de onde só se sai por onde se entrou, se a pessoa errou o caminho
export const DIFICIL = new Set(['manaus', 'cusco', 'reykjavik', 'sydney', 'selene', 'mirapasso']);
export function transporte(a, b) {
  const d = km(LUGAR[a].c, LUGAR[b].c), par = [a, b].sort().join('-'), junto = CHAO[a] && CHAO[a] === CHAO[b];
  if (AGUA.has(par)) return { modo: 'barco', h: Math.max(3, Math.round(d / 75)) };
  if (junto && TRILHO.has(a) && TRILHO.has(b) && d < 840) return { modo: 'trem', h: Math.max(2, Math.round(d / 140)) };
  if (junto && d <= 300) return { modo: 'carro', h: Math.max(2, Math.round(d / 55)) };
  if (junto && d <= 460) return { modo: 'onibus', h: Math.max(3, Math.round(d / 52)) };
  if (LUGAR[a].imag !== LUGAR[b].imag && d < 2300 && [a, b].every((x) => ['mar', 'floresta'].includes(LUGAR[x].fundo))) return { modo: 'barco', h: 3 + Math.round(d / 500) };
  return { modo: 'aviao', h: 2 + Math.round(d / 1700) };
}
export const MODO = { aviao: ['de avião', 'Voando'], trem: ['de trem', 'Nos trilhos'], onibus: ['de ônibus', 'Na estrada'], carro: ['de carro', 'Na estrada'], barco: ['de barco', 'Navegando'] };
