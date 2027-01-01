// Regiões de cada temporada e jeitos de viajar entre as cidades.
import { km } from '../dados/mapa.js?v=0948fecd';
import { CIDADES } from '../dados/cidades.js?v=0948fecd';
import { LUGAR } from './imaginario.js?v=0948fecd';
import { MARAVILHAS } from '../dados/novas.js?v=0948fecd';

const BR = CIDADES.filter((x) => x.uf).map((x) => x.id), SO_REGIAO = new Set(['saopaulo', 'brasilia', 'recife', 'ouropreto', 'belem', 'foz', 'portoalegre', 'fortaleza', 'natal', 'saoluis', 'florianopolis', 'curitiba', 'corumba', 'vitoria', 'riobranco', 'maceio', 'macapa', 'pirenopolis', 'cuiaba', 'joaopessoa', 'saoraimundo', 'portovelho', 'boavista', 'aracaju', 'jalapao']);
const SUL = ['buenosaires', 'cusco', 'montevideu', 'santiago', 'lapaz', 'cartagena', 'quito', 'assuncao', 'caracas', 'pascoa', 'ushuaia', 'bogota', 'uyuni', 'chiloe', 'nazca', 'paramaribo'];
const MEIO = ['mexico', 'novayork', 'saofrancisco', 'toronto', 'havana', 'novaorleans', 'panama', 'sanjose', 'antigua', 'kingston', 'santodomingo', 'nassau', 'chichen', 'oaxaca', 'washington', 'chicago', 'losangeles', 'quebec', 'honolulu', 'copan', 'portodeespanha', 'nuuk'];
const EUROPA = ['lisboa', 'barcelona', 'paris', 'londres', 'amsterda', 'roma', 'atenas', 'reykjavik', 'istambul', 'moscou', 'veneza', 'berlim', 'viena', 'praga', 'estocolmo', 'cracovia', 'dublin', 'porto', 'olimpia', 'rodes', 'bodrum', 'stonehenge', 'salonica', 'santorini', 'heraclio', 'petersburgo', 'kazan', 'sochi', 'liverpool', 'oxford', 'stratford', 'bath', 'bergen', 'copenhague', 'rovaniemi', 'brasov', 'budapeste', 'inverness', 'lucerna', 'liubliana', 'napoles', 'hamelin', 'bruxelas', 'tbilisi'];
const AFRICA = ['cairo', 'marrakech', 'nairobi', 'cabo', 'luanda', 'lagos', 'acra', 'dacar', 'lalibela', 'zanzibar', 'antananarivo', 'maputo', 'tombuctu', 'alexandria', 'luxor', 'assua', 'joanesburgo', 'durban', 'pretoria', 'kimberley', 'bloemfontein', 'tunis', 'livingstone', 'mindelo', 'saotome'];
const ASIA = ['dubai', 'agra', 'pequim', 'toquio', 'bangkok', 'singapura', 'sydney', 'moscou', 'seul', 'hanoi', 'angkor', 'katmandu', 'petra', 'samarcanda', 'bali', 'auckland', 'jaipur', 'mumbai', 'quioto', 'osaka', 'halong', 'jeju', 'komodo', 'puertoprincesa', 'babilonia', 'xangai', 'xian', 'guilin', 'chengdu', 'harbin', 'irkutsk', 'vladivostok', 'melbourne', 'perth', 'cairns', 'hobart', 'uluru', 'ulanbator', 'paro', 'kandy', 'isfahan', 'mascate', 'dili', 'suva'];
// onde a Escola de Agentes tem turma, fora o Brasil: [código, nome, cidade de sempre]
export const ESCOLAS = [['mx', 'México', 'mexico'], ['us', 'Estados Unidos', 'novayork'], ['pt', 'Portugal', 'lisboa'], ['gb', 'Inglaterra', 'londres'], ['gr', 'Grécia', 'atenas'], ['ru', 'Rússia', 'moscou'], ['eg', 'Egito', 'cairo'], ['za', 'África do Sul', 'cabo'], ['in', 'Índia', 'agra'], ['cn', 'China', 'pequim'], ['jp', 'Japão', 'toquio'], ['au', 'Austrália', 'sydney']];
const dePais = (iso) => CIDADES.filter((y) => y.iso === iso && y.est).map((y) => y.id);
export const REGIOES = {
  brasil: { nome: 'Brasil', l: BR, dentro: true },
  sul: { nome: 'América do Sul', l: [...BR, ...SUL] },
  americas: { nome: 'América do Norte e Central', l: [...MEIO, 'cartagena', 'quito', 'caracas', 'manaus', 'belem'] },
  europa: { nome: 'Europa', l: EUROPA },
  africa: { nome: 'África', l: AFRICA },
  mares: { nome: 'Sete mares e países imaginários', l: ['lisboa', 'dacar', 'cabo', 'zanzibar', 'maputo', 'luanda', 'kingston', 'nassau', 'auckland', 'sydney', 'reykjavik', 'dublin', 'singapura', 'bali', 'salvador', 'havana', 'montevideu', 'panama', 'funchal', 'veracruz', 'alexandria', 'rodes', 'bodrum', 'kochi', 'halong', 'jeju', 'komodo', 'puertoprincesa', 'pascoa', 'hiroshima', 'santorini', 'heraclio', 'petersburgo', 'vladivostok', 'durban', 'xangai', 'losangeles', 'perth', 'liverpool', 'ushuaia', 'chiloe', 'honolulu', 'portodeespanha', 'nuuk', 'bergen', 'copenhague', 'napoles', 'mindelo', 'saotome', 'mascate', 'dili', 'suva', 'maceio', 'tunis'] },
  asia: { nome: 'Ásia e Oceania', l: ASIA },
  seda: { nome: 'A Rota da Seda', l: ['veneza', 'viena', 'praga', 'cracovia', 'berlim', 'moscou', 'istambul', 'atenas', 'cairo', 'petra', 'dubai', 'samarcanda', 'agra', 'katmandu', 'pequim', 'seul', 'toquio', 'hanoi', 'efeso', 'babilonia', 'alexandria', 'amritsar', 'varanasi', 'quioto', 'halong', 'xian', 'kazan', 'sochi', 'salonica', 'budapeste', 'brasov', 'tbilisi', 'isfahan', 'mascate', 'ulanbator', 'paro', 'kandy'] },
  maravilhas: { nome: 'As maravilhas do mundo', l: Object.values(MARAVILHAS).flatMap((g) => g.l.map((x) => x[0])) },
  ...Object.fromEntries(ESCOLAS.map(([iso, nome]) => [iso, { nome, l: dePais(iso), dentro: true }])),
  escolas: { nome: 'Os países que têm escola', l: [...BR.filter((x) => !SO_REGIAO.has(x) || ['recife', 'belem', 'foz', 'fortaleza', 'florianopolis'].includes(x)), ...ESCOLAS.flatMap(([iso]) => dePais(iso))] },
  mundo: { nome: 'O mundo todo', l: CIDADES.filter((x) => !SO_REGIAO.has(x.id)).map((x) => x.id) },
};
export const cidadesDe = (r) => REGIOES[r || 'mundo'].l.map((x) => LUGAR[x]);
// na escola do Brasil vale a bandeira do estado
export const bandeira = (c, r) => `img/bandeiras/${(REGIOES[r]?.dentro && (c.uf || c.est)) || c.iso}.svg`;
export const terraDe = (c, r) => (REGIOES[r]?.dentro && c.estado ? c.estado : c.pais);

// ---------- transporte: perto se vai por terra ou por água ----------
const CHAO = {}; for (const [k, l] of Object.entries({ sul: [...BR, ...SUL], norte: ['mexico', 'novayork', 'saofrancisco', 'toronto', 'novaorleans', 'antigua', 'chichen', 'guadalajara', 'oaxaca', 'guanajuato', 'veracruz', 'washington', 'chicago', 'losangeles', 'quebec', 'copan'], centro: ['panama', 'sanjose'], europa: EUROPA.filter((x) => !['reykjavik', 'dublin', 'estocolmo', 'rodes', 'santorini', 'heraclio'].includes(x)).concat('coimbra', 'evora', 'sintra', 'efeso'), africa: AFRICA.filter((x) => !['zanzibar', 'antananarivo', 'mindelo', 'saotome'].includes(x)).concat('siwa', 'sinai'), japao: ['toquio', 'quioto', 'osaka', 'hiroshima', 'nara', 'sapporo'], asia: ['babilonia', 'petra', 'halong', 'jaipur', 'varanasi', 'mumbai', 'kochi', 'amritsar', 'dubai', 'agra', 'pequim', 'bangkok', 'singapura', 'hanoi', 'angkor', 'katmandu', 'samarcanda', 'xangai', 'xian', 'guilin', 'chengdu', 'harbin', 'mascate', 'isfahan', 'paro', 'ulanbator'], australia: ['sydney', 'melbourne'] })) l.forEach((x) => { CHAO[x] = k; });
const TRILHO = new Set(['inverness', 'bruxelas', 'copenhague', 'hamelin', 'budapeste', 'liubliana', 'lucerna', 'napoles', 'brasov', 'quebec', 'toronto', 'paris', 'londres', 'amsterda', 'barcelona', 'roma', 'veneza', 'berlim', 'viena', 'praga', 'cracovia', 'lisboa', 'porto', 'coimbra', 'toquio', 'quioto', 'osaka', 'nara', 'hiroshima', 'agra', 'jaipur', 'varanasi', 'mumbai', 'amritsar', 'cairo', 'alexandria', 'luxor', 'assua', 'oxford', 'liverpool', 'stratford', 'bath', 'atenas', 'salonica', 'moscou', 'petersburgo', 'kazan', 'joanesburgo', 'pretoria', 'washington', 'novayork', 'xian', 'chengdu']), AGUA = new Set(['napoles-tunis', 'bergen-copenhague', 'bali-dili', 'mindelo-dacar', 'dacar-mindelo', 'bodrum-rodes', 'atenas-santorini', 'heraclio-santorini', 'atenas-heraclio', 'heraclio-rodes', 'rodes-santorini', 'hiroshima-osaka', 'jeju-osaka', 'mumbai-kochi', 'kochi-mumbai', 'funchal-lisboa', 'buenosaires-montevideu', 'nairobi-zanzibar', 'havana-nassau', 'havana-kingston', 'kingston-santodomingo', 'bali-singapura']);
// cidades de onde só se sai por onde se entrou, se a pessoa errou o caminho
export const DIFICIL = new Set(['nuuk', 'jalapao', 'suva', 'manaus', 'cusco', 'reykjavik', 'sydney', 'selene', 'mirapasso', 'corumba', 'katmandu', 'tombuctu', 'antananarivo', 'auckland', 'pascoa', 'komodo', 'uluru', 'irkutsk', 'hobart']);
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
