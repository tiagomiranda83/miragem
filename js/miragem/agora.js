// O que é verdade neste minuto: hora, sol, lua e distâncias calculados na hora, no aparelho.
// É curiosidade, nunca pista: não cita nenhum dos destinos que estão no mapa.
import { km } from '../dados/mapa.js?v=9b893730';
import { NOVAS } from '../dados/novas.js?v=9b893730';
import { LUGAR, TODAS, noLugar } from './imaginario.js?v=9b893730';

const A = 'America/', E = 'Europe/', F = 'Africa/', S = 'Asia/', SP = `${A}Sao_Paulo`;
export const FUSO = {
  salvador: `${A}Bahia`, rio: SP, saopaulo: SP, brasilia: SP, ouropreto: SP, foz: SP, portoalegre: SP, florianopolis: SP, curitiba: SP, vitoria: SP, manaus: `${A}Manaus`, recife: `${A}Recife`, belem: `${A}Belem`, fortaleza: `${A}Fortaleza`, natal: `${A}Fortaleza`, saoluis: `${A}Fortaleza`, corumba: `${A}Campo_Grande`,
  buenosaires: `${A}Argentina/Buenos_Aires`, cusco: `${A}Lima`, montevideu: `${A}Montevideo`, santiago: `${A}Santiago`, lapaz: `${A}La_Paz`, cartagena: `${A}Bogota`, quito: `${A}Guayaquil`, assuncao: `${A}Asuncion`, caracas: `${A}Caracas`,
  mexico: `${A}Mexico_City`, novayork: `${A}New_York`, saofrancisco: `${A}Los_Angeles`, toronto: `${A}Toronto`, havana: `${A}Havana`, novaorleans: `${A}Chicago`, panama: `${A}Panama`, sanjose: `${A}Costa_Rica`, antigua: `${A}Guatemala`, kingston: `${A}Jamaica`, santodomingo: `${A}Santo_Domingo`, nassau: `${A}Nassau`,
  lisboa: `${E}Lisbon`, barcelona: `${E}Madrid`, paris: `${E}Paris`, londres: `${E}London`, amsterda: `${E}Amsterdam`, roma: `${E}Rome`, veneza: `${E}Rome`, atenas: `${E}Athens`, reykjavik: 'Atlantic/Reykjavik', istambul: `${E}Istanbul`, moscou: `${E}Moscow`, berlim: `${E}Berlin`, viena: `${E}Vienna`, praga: `${E}Prague`, estocolmo: `${E}Stockholm`, cracovia: `${E}Warsaw`, dublin: `${E}Dublin`,
  cairo: `${F}Cairo`, marrakech: `${F}Casablanca`, nairobi: `${F}Nairobi`, cabo: `${F}Johannesburg`, luanda: `${F}Luanda`, lagos: `${F}Lagos`, acra: `${F}Accra`, dacar: `${F}Dakar`, lalibela: `${F}Addis_Ababa`, zanzibar: `${F}Dar_es_Salaam`, antananarivo: 'Indian/Antananarivo', maputo: `${F}Maputo`, tombuctu: `${F}Bamako`,
  dubai: `${S}Dubai`, agra: `${S}Kolkata`, pequim: `${S}Shanghai`, toquio: `${S}Tokyo`, bangkok: `${S}Bangkok`, singapura: `${S}Singapore`, seul: `${S}Seoul`, hanoi: `${S}Ho_Chi_Minh`, angkor: `${S}Phnom_Penh`, katmandu: `${S}Kathmandu`, petra: `${S}Amman`, samarcanda: `${S}Samarkand`, bali: `${S}Makassar`, sydney: 'Australia/Sydney', auckland: 'Pacific/Auckland',
};
for (const x of NOVAS) FUSO[x.id] = x.fuso || FUSO[x.irma];
const RAD = Math.PI / 180, mil = (n) => Math.round(n).toLocaleString('pt-BR');
// hora local de verdade; devolve null se o aparelho não conhece o fuso
export function relogio(id, d = new Date()) {
  try { const p = Object.fromEntries(new Intl.DateTimeFormat('pt-BR', { timeZone: FUSO[id], weekday: 'long', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(d).map((x) => [x.type, x.value])); return { h: +p.hour, m: +p.minute, dia: p.weekday, min: Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) / 60000 }; } catch { return null; }
}
// quanto tempo o sol fica no céu hoje, em horas (com a refração da atmosfera)
export function solNoCeu(lat, d = new Date()) {
  const dia = (d - Date.UTC(d.getUTCFullYear(), 0, 1)) / 864e5, x = (2 * Math.PI / 365.24) * (dia + 10), dec = -Math.asin(0.39779 * Math.cos(x + 0.0334 * Math.sin((2 * Math.PI / 365.24) * (dia - 2)))), c = (Math.sin(-0.833 * RAD) - Math.sin(lat * RAD) * Math.sin(dec)) / (Math.cos(lat * RAD) * Math.cos(dec));
  return c <= -1 ? 24 : c >= 1 ? 0 : (2 * Math.acos(c)) / RAD / 15;
}
const duraSol = (h) => { const m = Math.round((h * 60) / 5) * 5; return `${Math.floor(m / 60)} horas${m % 60 ? ` e ${m % 60} minutos` : ''}`; };
// idade da lua em dias, desde a lua nova de 6 de janeiro de 2000
export const lua = (d = new Date()) => { const L = 29.530588; return ((((d - Date.UTC(2000, 0, 6, 18, 14)) / 864e5) % L) + L) % L; };
const FASE = (i) => (i < 1.5 || i > 28 ? 'nova: não adianta procurar' : i < 6 ? 'crescente, um fiapo' : i < 9 ? 'em quarto crescente' : i < 13.3 ? 'quase cheia' : i < 16.3 ? 'cheia' : i < 20.500 ? 'começando a minguar' : i < 24 ? 'em quarto minguante' : 'minguante, um fiapo');
const HORA = [[5, 'A cidade dorme, menos o padeiro e quem foge.'], [8, 'O café está quase pronto.'], [12, 'Todo mundo no trabalho, ou fingindo bem.'], [14, 'Hora do almoço, com fila.'], [18, 'A tarde vai no meio.'], [21, 'Acenderam as luzes da rua.'], [24, 'Quem está acordado devia estar dormindo.']];

export function agora(c, qual, evita = [], d = new Date()) {
  if (!FUSO[c.id]) return null; // país inventado não tem relógio de verdade
  const outras = TODAS.filter((x) => FUSO[x.id] && x.id !== c.id && !evita.includes(x.id)), outra = outras[(qual * 7 + c.id.length * 13) % outras.length], [lo, la] = c.c, onde = noLugar.em(c), t = relogio(c.id, d);
  const tipos = [
    () => t && `São ${t.h}h${String(t.m).padStart(2, '0')} de ${t.dia} ${onde}, no relógio de verdade. ${HORA.find(([h]) => t.h < h)[1]}`,
    () => { const x = km(c.c, outra.c); return `${noLugar.de(c, 1)} a ${outra.nome} são uns ${mil(Math.round(x / 10) * 10)} km em linha reta. A pé, sem parar nem para dormir: ${mil(x / 120)} dias.`; },
    () => { const h = solNoCeu(la, d), k = solNoCeu(outra.c[1], d); return `Hoje, ${onde}, o sol fica ${duraSol(h)} no céu. ${noLugar.em(outra, 1)}, ${Math.abs(h - k) < 0.1 ? 'quase a mesma coisa' : `${duraSol(k)}`}.`; },
    () => `Hoje a lua está ${FASE(lua(d))}. É a mesma lua no mundo todo, mas ${la < 0 ? 'quem mora no hemisfério norte' : 'quem mora no hemisfério sul'} vê o desenho dela virado.`,
    () => { const o = relogio(outra.id, d); if (!t || !o) return null; const f = t.min - o.min, h = Math.abs(f) / 60, diz = `${Math.floor(h)} hora${Math.floor(h) === 1 ? '' : 's'}${h % 1 ? ` e ${Math.round((h % 1) * 60)} minutos` : ''}`; return f ? `Agora mesmo, o relógio ${onde} está ${diz} ${f > 0 ? 'na frente' : 'atrás'} do relógio ${noLugar.de(outra)}.` : `Agora mesmo, o relógio ${onde} e o ${noLugar.de(outra)} marcam a mesma hora.`; },
    () => { const vel = 1670 * Math.cos(la * RAD); return `Parece tudo parado, mas o giro da Terra leva quem está ${onde} a uns ${mil(Math.round(vel / 10) * 10)} km por hora. Segure o chapéu.`; },
    () => { const p = [lo > 0 ? lo - 180 : lo + 180, -la], perto = outras.map((x) => [x, km(p, x.c)]).sort((a, b) => a[1] - b[1])[0]; return `Se alguém cavasse um buraco daqui até o outro lado do mundo, sairia a uns ${mil(Math.round(perto[1] / 50) * 50)} km ${noLugar.de(perto[0])}.`; },
    () => { const l = outras.filter((x) => Math.abs(x.c[1] - la) < 1.2 && x.pais !== c.pais).sort((a, b) => Math.abs(a.c[1] - la) - Math.abs(b.c[1] - la))[0]; return l && `Quem viaja daqui sempre para ${l.c[0] > lo ? 'o leste' : 'o oeste'}, sem mudar de latitude, uma hora passa a uns ${Math.max(10, Math.round(Math.abs(l.c[1] - la) * 11.1) * 10)} km ${noLugar.de(l)}.`; },
  ];
  for (let i = 0; i < tipos.length; i++) { const txt = tipos[(qual + i) % tipos.length](); if (txt) return { k: 'agora', titulo: 'Agora, de verdade:', txt }; }
  return null;
}
