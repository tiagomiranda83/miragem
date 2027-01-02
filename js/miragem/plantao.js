// Plantão: o que chega de fora no meio da investigação. Polícia, agente local, TV, o ladrão se exibindo e pequenos
// flagrantes de esquina. E os vestígios: um lugar sem ninguém, com uma prova.
// Duas regras valem para tudo daqui: **nunca mente** e **nunca resolve sozinho** (sempre sobram pelo menos duas saídas).
// Chega depois da abertura, junto com as frases (`chegaResto`).
import { fechaF, semAcento } from '../util.js?v=0e29fbf5';
import { ponto } from '../dados/mapa.js?v=0e29fbf5';
import { LUGAR } from './imaginario.js?v=0e29fbf5';
import { MODO, transporte } from './mundo.js?v=0e29fbf5';
import { ESCALA, GANGUE, INICIO, LUGARES, PECA, TRACOS, assuntos, letras, quando } from './caso.js?v=0e29fbf5';
import { sal } from './falas.js?v=0e29fbf5';
import { noLugar } from './imaginario.js?v=0e29fbf5';
import { abriu } from './rede.js?v=0e29fbf5';
import { LUXO, luxoDe } from './luxo.js?v=0e29fbf5';
import { dizTraco } from './tracos.js?v=0e29fbf5';
import { fala as falaE, quemE } from './parceria.js?v=0e29fbf5';
import { ROUBOS, contaRoubo, roubosDe } from './saber.js?v=0e29fbf5';

export const FONTES = ['policia', 'agente', 'tv', 'ladrao', 'malandro', 'estudo', 'esbanja', 'marca'];
const maiu = (s) => s[0].toUpperCase() + s.slice(1), FICHA = (obj) => ({ prender: TRACOS, autenticar: PECA, traidor: ESCALA })[obj], valores = (F, a) => (Array.isArray(F[a].v) ? F[a].v : Object.keys(F[a].v));

// ---------- meias verdades sobre o destino ----------
const claro = (x) => semAcento(LUGAR[x].nome), lado = (de, x) => { const a = ponto(...LUGAR[de].c), b = ponto(...LUGAR[x].c); return [b[0] - a[0], b[1] - a[1]]; };
const PD = {
  mais: { bate: (x, n) => letras(x) > n, diz: (n) => `O nome da próxima cidade tem mais de ${n} letras` },
  menos: { bate: (x, n) => letras(x) < n, diz: (n) => `O nome da próxima cidade tem menos de ${n} letras` },
  par: { bate: (x) => letras(x) % 2 === 0, diz: () => 'O nome da próxima cidade tem um número par de letras' },
  impar: { bate: (x) => letras(x) % 2 === 1, diz: () => 'O nome da próxima cidade tem um número ímpar de letras' },
  tem: { bate: (x, l) => claro(x).includes(l), diz: (l) => `O nome da próxima cidade tem a letra ${l}` },
  sem: { bate: (x, l) => !claro(x).includes(l), diz: (l) => `O nome da próxima cidade não tem a letra ${l}` },
  vogal: { bate: (x) => /^[AEIOU]/.test(claro(x)), diz: () => 'O nome da próxima cidade começa com vogal' },
  consoante: { bate: (x) => !/^[AEIOU]/.test(claro(x)), diz: () => 'O nome da próxima cidade começa com consoante' },
  norte: { bate: (x, _, de) => lado(de, x)[1] < 0, diz: () => 'A fuga seguiu para o norte: no mapa, para cima' }, sul: { bate: (x, _, de) => lado(de, x)[1] > 0, diz: () => 'A fuga seguiu para o sul: no mapa, para baixo' },
  oeste: { bate: (x, _, de) => lado(de, x)[0] < 0, diz: () => 'A fuga seguiu para oeste: no mapa, para a esquerda' }, leste: { bate: (x, _, de) => lado(de, x)[0] > 0, diz: () => 'A fuga seguiu para leste: no mapa, para a direita' },
  modo: { bate: (x, m, de) => transporte(de, x).modo === m, diz: (m) => `A pessoa saiu daqui ${MODO[m][0]}` },
  entre: { bate: (x, l) => l.includes(x), diz: (l) => `O destino é ${l.map((x) => LUGAR[x].nome).join(' ou ')}` },
};
export const batePd = (pd, de, x) => PD[pd.k].bate(x, pd.x, de), dizPd = (pd) => PD[pd.k].diz(pd.x);
// escolhe uma meia verdade que deixe de pé a cidade certa e pelo menos mais uma em que ninguém esteve ainda
function parcial(R, c, cid, grupo) {
  const i = c.rota.indexOf(cid), vai = c.rota[i + 1], volta = i ? c.rota[i - 1] : null, vivas = c.voos[cid].filter((x) => x !== volta), op = {}, poe = (g, k, x) => { const q = vivas.filter((y) => PD[k].bate(y, x, cid)); if (q.includes(vai) && q.length > 1 && q.length < vivas.length) (op[g] ||= []).push({ k, ...(x !== undefined && { x }) }); };
  if (vivas.length < 3) return null;
  if (grupo === 'letra') { for (let n = 4; n < 13; n++) { poe('conta', 'mais', n); poe('conta', 'menos', n); } poe('par', 'par'); poe('par', 'impar'); poe('som', 'vogal'); poe('som', 'consoante'); for (const l of 'AEIOURSNLMTC') { poe('tem', 'tem', l); poe('sem', 'sem', l); } }
  if (grupo === 'rumo') { // só vale o lado que se vê bem no mapa
    const d = vivas.map((x) => lado(cid, x)), larga = [0, 1].map((q) => Math.max(...d.map((y) => Math.abs(y[q])))); for (const [q, ks] of [[1, ['norte', 'sul']], [0, ['oeste', 'leste']]]) if (d.every((y) => Math.abs(y[q]) > larga[q] * 0.16 && Math.abs(y[q]) > (['brasil', 'sul', 'europa', 'africa'].includes(c.regiao) ? 4 : 9))) ks.forEach((k) => poe('lado', k));
    for (const m of new Set(vivas.map((x) => transporte(cid, x).modo))) { poe('modo', 'modo', m); poe('modo2', 'modo', m); } }
  if (grupo === 'entre') { const x = R.um(vivas.filter((y) => y !== vai)); poe('entre', 'entre', R.mistura([vai, x])); }
  const gs = Object.keys(op); return gs.length ? R.um(op[R.um(gs)]) : null;
}
// isto ou aquilo: um traço com duas possibilidades, uma delas verdadeira
function meia(R, c, ja) {
  const F = FICHA(c.obj), S = c.obj === 'prender' ? GANGUE[c.culpado] : c.cat[c.culpado], todos = c.obj === 'prender' ? c.elenco.map((i) => GANGUE[i]) : c.cat;
  for (const a of R.mistura(assuntos(c))) {
    if (ja.some((m) => m.a === a) || (c.reg.peruca && a === 'cabelo')) continue;
    const m = { a, v: R.mistura([S[a], R.um(valores(F, a).filter((x) => x !== S[a]))]) }; if (todos.filter((s) => [...ja, m].every((y) => y.v.includes(s[y.a]))).length < 3) continue;
    ja.push(m); return m;
  }
  return null;
}

// ---------- sorteio ----------
const FAZ = {
  policia: (R, c, cid, S) => { for (const t of R.mistura(['nao', 'ou'])) { if (t === 'ou') { const m = meia(R, c, S.ja); if (m) return { t, meio: m }; } else { const l = c.voos[cid].filter((x) => !c.rota.includes(x) && !c.sosia[x]), i = c.rota.indexOf(cid); if (l.length > 1 && c.voos[cid].length - (i ? 1 : 0) > 2) return { t, nao: R.um(l) }; } } return null; },
  agente: (R, c, cid, S) => { const G = c.gente[cid]; if (!S.conf && G.some((w) => w.mente) && R.n() < 0.6) { const l = [...G.keys()].filter((k) => !G[k].mente && !G[k].omite && !G[k].dois); if (l.length) { S.conf = true; return { t: 'conf', conf: c.lug[cid][R.um(l)] }; } } const pd = parcial(R, c, cid, 'rumo'); return pd && { t: pd.k === 'modo' ? 'modo' : 'rumo', pd }; },
  tv: (R, c, cid, S) => { const q = c.lug[cid].length, t = q > 3 ? 'cheia' : q < 3 ? 'vazia' : 'vivo'; if (q > 3 && S.podeChegar && c.prazo !== 9999 && R.n() < 0.6) return { t, curta: true }; const m = meia(R, c, S.ja); return m && { t, meio: m }; },
  ladrao: (R, c, cid, S) => { for (const t of R.mistura(['letra', 'gaba', 'aposta'])) { if (t === 'gaba' && c.obj !== 'traidor') { const m = meia(R, c, S.ja); if (m) return { t, meio: m }; } if (t === 'gaba') continue; const pd = parcial(R, c, cid, 'letra'); if (t === 'letra' && pd) return { t, pd }; if (t === 'aposta' && !S.ate && c.prazo !== 9999 && c.rota.indexOf(cid) <= c.rota.length / 2 - 0.5) { S.ate = true; return { t, ate: S.alvo, ...(pd && { pd }) }; } } return null; },
  // quem foge se distraiu com um roubo famoso daquele país: rende tempo, e uma história de verdade
  estudo: (R, c, cid, S) => { if (S.estudou || c.prazo === 9999) return null; const novo = (l) => l.filter((i) => !S.lidos.includes(i)), da = roubosDe(cid), i = R.um(novo(da).length ? novo(da) : novo(ROUBOS.map((_, k) => k)).length ? novo(ROUBOS.map((_, k) => k)) : ROUBOS.map((_, k) => k)); S.estudou = true; return { t: 'leu', i, j: R.ate(60), horas: 2 }; },
  // alguém filmou quem foge gastando à toa. No vídeo sobra uma verdade
  esbanja: (R, c, cid, S) => { if (S.luxo) return null; const pd = R.n() < 0.5 ? parcial(R, c, cid, R.um(['letra', 'rumo'])) : null, meio = pd ? null : meia(R, c, S.ja); if (!pd && !meio) return null; S.luxo = true; return { t: 'luxo', ...(pd ? { pd } : { meio }) }; },
  // o que só aquela pessoa faria: o tabuleiro montado, a salada de frutas já paga. Conta do que ela gosta, e sobram outros assim
  marca: (R, c, cid, S) => { if (S.marca || c.obj !== 'prender' || c.turma) return null; const eu = GANGUE[c.culpado], a = R.um(['paixao', 'gosto'].filter((x) => assuntos(c).includes(x) && !S.ja.some((m) => m.a === x))); if (!a) return null; const m = { a, v: [eu[a]] }; if (c.elenco.filter((i) => [...S.ja, m].every((y) => y.v.includes(GANGUE[i][y.a]))).length < 2) return null; S.ja.push(m); S.marca = true; return { t: 'arte', a, v: eu[a] }; },
  malandro: (R, c, cid, S) => { const f = R.um(CENAS_M.map((_, i) => i).filter((i) => !S.cenas.includes(i))), pd = R.n() < 0.65 ? parcial(R, c, cid, 'entre') : null, meio = pd ? null : meia(R, c, S.ja); if (!pd && !meio) return null; S.cenas.push(f); return { t: 'flagra', i: f, premio: pd ? { pd } : { meio } }; },
};
// a hora da aposta: um bom ritmo chega antes, um passeio não. Nunca de madrugada
const horaDaAposta = (c) => { const t = Math.min(c.prazo - 1, INICIO + Math.round(c.ideal * 0.92)), h = t % 24; return h < 8 ? t - h - 2 : h === 23 ? t - 1 : t; };
export function semeia(c, R, aj, lidos = []) {
  if (c.reg.comando) return; const dentro = c.obj !== 'reunir', n = dentro ? c.rota.length : 0;
  if (aj.vestigio && dentro) semeiaVestigios(c, R);
  const fontes = FONTES.filter((f) => aj[`p_${f}`]), chance = { pouco: 0.5, muito: 1 }[aj.plantao] || 0; if (!chance || !fontes.length) return; const P = {};
  if (!dentro) { // procurar peças: alguém já descartou um lugar, ou a cidade está em festa
    for (const x of c.nos) { if (R.n() > chance * 0.6) continue; const L = c.lug[x], vaz = [...L.keys()].filter((k) => !c.gente[x][k].peca), t = L.length > 3 && fontes.includes('tv') && c.prazo !== 9999 && R.n() < 0.5 ? 'cheia' : L.length > 2 && fontes.includes('agente') ? 'pula' : null; if (t === 'cheia') P[x] = { q: 'tv', t, i: R.ate(60), curta: true, chega: true }; else if (t) P[x] = { q: 'agente', t, i: R.ate(60), pula: L[R.um(vaz)], chega: true }; }
    if (Object.keys(P).length) c.plan = P; return;
  }
  const S = { lidos, ja: [], conf: false, ate: false, alvo: horaDaAposta(c), cenas: [] }, certo = R.ate(n - 1); let fila = [];
  c.rota.slice(0, -1).forEach((cid, i) => {
    if (c.cena?.[cid] || (i !== certo && R.n() > chance)) return; S.podeChegar = i > 0 && !c.ligou?.[cid] && !c.olho?.[cid];
    for (let k = 0; k < fontes.length * 2; k++) { // as fontes não se repetem até todas aparecerem
      if (!fila.length) fila = R.mistura(fontes); const q = fila.shift(), x = FAZ[q](R, c, cid, S); if (!x) continue;
      P[cid] = { q, i: R.ate(60), ...x, ...((x.curta || (S.podeChegar && R.n() < (q === 'malandro' ? 0.5 : 0.7))) && { chega: true }) }; break;
    }
  });
  if (Object.keys(P).length) c.plan = P; if (fontes.includes('ladrao')) c.zomba = R.ate(60);
  if (aj.p_infiltra) semeiaVagalume(c, R, chance);
}
// Vaga-Lume trabalha disfarçada dentro da quadrilha. Nem sempre pode acender: em cada cidade boa, ou avisa que o embarque
// está errado, ou fica no escuro. O escuro não quer dizer nada, e o silêncio dela sai igual em cidade certa e errada
function semeiaVagalume(c, R, chance) {
  c.vaga = { i: R.ate(60), pode: Object.fromEntries(c.rota.slice(0, -1).map((x) => [x, R.n() < 0.35 + chance * 0.3])), mudo: 1 + R.ate(5) };
}
// quem está de malas prontas para o lugar errado: uma vez por caso, se ela puder falar
export const acende = (c, T, x) => !!c.vaga && !T.vaga && c.rota.includes(T.cid) && !!c.vaga.pode[T.cid] && !c.rota.includes(x) && !c.sosia?.[x];
function semeiaVestigios(c, R) { // sobretudo onde há pouca gente para ouvir; no máximo quatro cartões por cidade
  const F = FICHA(c.obj), S = c.obj === 'prender' ? GANGUE[c.culpado] : c.cat[c.culpado]; let fila = [];
  c.rota.slice(0, -1).forEach((cid) => {
    if (c.cena?.[cid] || R.n() > ({ 2: 0.85, 3: 0.28 }[c.lug[cid].length] || 0)) return; if (!fila.length) fila = R.mistura(assuntos(c).filter((a) => !(c.reg.peruca && a === 'cabelo'))); const a = fila.shift(); let v = S[a], nega = false;
    if (c.obj === 'traidor' && R.n() < 0.6) { v = R.um(valores(F, a).filter((x) => x !== v)); nega = true; }
    (c.vest ||= {})[cid] = { a, v, ...(nega && { nega }), i: R.ate(60) };
  });
}

// ---------- textos ----------
const AGENTES = ['Girassol', 'Guarda-Chuva', 'Terça-Feira', 'Meia-Noite', 'Canela', 'Vírgula', 'Pantufa', 'Binóculo', 'Caramelo', 'Rodapé', 'Sete Chaves', 'Pé de Meia'];
const nome = (x) => LUGAR[x].nome;
const TXT = {
  esbanja: { luxo: LUXO.map((l) => () => l[1]) },
  infiltra: {
    psiu: [(n) => `Não embarque. Estou na cozinha do esconderijo, e ninguém aqui falou ${noLugar.de(LUGAR[n.nao])}.`, (n) => `Psiu! Passei a roupa de quem você procura. Não havia nada nos bolsos sobre ${nome(n.nao)}.`, (n) => `Desfaça a mala. Ouvi atrás da porta: ${nome(n.nao)} não está nos planos.`, (n) => `Servi o café da reunião. Riram de você, a caminho ${noLugar.de(LUGAR[n.nao])}.`, (n) => `Volte dois passos. O mapa daqui tem alfinetes, e nenhum fica ${noLugar.em(LUGAR[n.nao])}.`],
    mudo: [() => 'Hoje não posso falar. Estão contando os guardanapos.', () => 'Agora não dá. O chefe resolveu ajudar na cozinha.', () => 'Só escrevi para dizer que não posso escrever.', () => 'Estou no escuro. Tente não levar para o lado pessoal.', () => 'Há três pessoas lendo por cima do meu ombro. Oi, pessoal. Receita de pudim: seis ovos.'],
  },
  policia: {
    nao: [(n) => `Revistamos o embarque para ${nome(n.nao)}. Só havia uma excursão de aposentados, todos cantando.`, (n) => `A barreira na saída para ${nome(n.nao)} pegou dois fugitivos. Eram pombos-correio.`, (n) => `Nosso cão farejador dormiu na fila para ${nome(n.nao)}. Quando passa ladrão, ele acorda.`, (n) => `A lista de quem foi para ${nome(n.nao)}: três dentistas, uma noiva e um palhaço. Conferimos até o nariz.`, (n) => `Só saiu uma pessoa daqui para ${nome(n.nao)}: a sogra do delegado. Ele insistiu em levar as malas.`],
    ou: [() => 'Duas pessoas ligaram para a delegacia e viram a mesma fuga. Só não concordam num ponto.', () => 'O retrato falado ficou ótimo. Pena o café derramado na parte importante.', () => 'O guarda anotou tudo na palma da mão. Depois, lavou a mão.', () => 'Tínhamos a descrição completa. O cachorro da delegacia comeu metade.', () => 'Nosso desenhista é excelente em paisagens. No retrato, ficou em dúvida.'],
  },
  agente: {
    conf: [() => 'Cresci neste bairro. Sei quem fala a verdade e quem vende geladeira usada como nova.', () => 'Joguei dominó com todo mundo daqui. Quem rouba no dominó, mente no resto.', () => 'Tem gente de sapato novo por aqui, comprado ontem. Esta pessoa, não.', () => 'Fiz aquelas perguntas que só quem é daqui responde. Uma pessoa passou com louvor.'],
    rumo: [() => 'Subi no telhado com o binóculo. Perdi o chapéu, mas vi para que lado foi.', () => 'Segui a pessoa até a saída da cidade. Depois, acabou o meu sanduíche.', () => 'Perguntei ao vento. Brincadeira: perguntei ao fiscal da estrada.', () => 'Um cata-vento, uma bússola e um menino curioso concordaram comigo.'],
    modo: [() => 'Na bilheteria, ninguém lembra da cidade. Lembram só do resto.', () => 'Achei o canhoto da passagem. O nome da cidade rasgou, o transporte não.', () => 'Um carregador de malas ainda está com dor nas costas. Lembra bem do embarque.', () => 'Fiquei de tocaia na saída, disfarce de vaso de planta. Regaram-me duas vezes.'],
    pula: [() => 'Cheguei antes e já revirei um dos lugares. Até embaixo do tapete.', () => 'Tomei café em cada balcão da cidade. Um deles já dá para riscar.', () => 'Um lugar eu garanto: olhei gaveta por gaveta.', () => 'Fiquei de tocaia desde cedo. Num dos lugares, ninguém entrou nem saiu.'],
  },
  tv: {
    cheia: ['Final do campeonato de dominó! A cidade inteira está na rua.', 'Um bolo de trinta metros parou o centro. Todo mundo veio com o próprio garfo.', 'É dia do desfile de cachorros fantasiados. O favorito é um abacaxi.', 'O circo chegou! O elefante estacionou em fila dupla.', 'Inauguraram uma escada rolante. A fila para subir já dobra o quarteirão.', 'Um cantor famoso foi visto comprando meias. As ruas estão lotadas.'].map((x) => () => x),
    vazia: ['Último capítulo da novela: a cidade está em casa, e quase nada abriu.', 'Hoje é o dia municipal da soneca. Falem baixo.', 'Faltou luz, e todo mundo aproveitou para conhecer a família.', 'Previram chuva de granizo. Vieram três gotas, mas ninguém saiu.', 'Anunciaram pizza de graça na cidade vizinha. Ficaram dois.'].map((x) => () => x),
    vivo: ['Interrompemos a receita de bolo para um plantão. O bolo passa bem.', 'Nosso repórter foi cobrir uma feira de queijos e filmou uma fuga.', 'Imagens exclusivas! Tremidas, mas exclusivas.', 'O helicóptero da emissora procurava uma vaga e achou uma pessoa correndo.', 'Durante a previsão do tempo, alguém de capa passou atrás da moça.'].map((x) => () => x),
  },
  ladrao: {
    letra: ['Você procura pistas. Eu distribuo. Já reparou como isso é triste?', 'Estou com tanta vantagem que parei para almoçar. Duas vezes. Tome uma migalha.', 'Ganhar assim está sem graça. Vou deixar uma dica e fingir que foi descuido.', 'Já roubei sete museus e nunca me roubaram a calma. Aproveite a generosidade.', 'Meu espelho me disse que sou um gênio. Para você não desistir, uma ajudinha.', 'Se você corresse como lê, já teria chegado. Leia mais isto.'].map((x) => () => x),
    gaba: ['Vão dizer por aí como eu sou. Adianto o serviço, mas não muito.', 'Falam demais de mim. Metade é inveja, e a outra metade sou eu que espalho.', 'Minha maior qualidade é a modéstia. A segunda, você escolhe.', 'Posei para um retrato e saí muito bem de costas. Quer um detalhe? Leve dois.', 'Uma pessoa como eu merece estátua. Para o escultor não errar, anote.'].map((x) => () => x),
    aposta: ['Aposto o meu melhor guarda-chuva que você não me alcança a tempo.', 'Duvido. Assim, com todas as letras: du-vi-do.', 'Vamos deixar isso divertido? Marquei uma hora na agenda e escrevi “rir de quem me procura”.', 'Aposto uma caixa de bombons. Já comi dois, mas ela é grande.'].map((x) => () => x),
    zomba: ['Cidade errada! Mandei este bilhete para você não se sentir só.', 'Eu nunca pisei aí, mas me disseram que a praça é linda. Tire fotos.', 'Errar é humano. Errar de cidade já é um estilo.', 'Que vista, hein? Pena que eu não estou nela.', 'Achei que você viria parar aí. Deixei pago um cafezinho. Mentira.'].map((x) => () => x),
  },
};
// pequenos flagrantes: título, o que acontece, o botão e o desfecho
const CENAS_M = [
  ['Relógio de ouro', 'Um vendedor oferece relógios de ouro. O da vitrine está derretendo no sol.', 'Provar o relógio', 'Era chocolate. Ele guardou a mercadoria e achou melhor colaborar.'],
  ['Carteira voadora', 'Um batedor de carteiras tropeçou no próprio cadarço, bem na sua frente.', 'Devolver a carteira', 'A dona da carteira viu tudo da janela, o dia inteiro, e quis agradecer.'],
  ['Praça à venda', 'Um senhor muito elegante está vendendo a praça, em doze vezes sem juros.', 'Cancelar a venda', 'Ele devolveu o sinal aos compradores e, para você esquecer o assunto, contou o que sabe.'],
  ['Guia que não guia', 'O guia cobra caro para mostrar a torre mais antiga da cidade. É um poste.', 'Salvar os turistas', 'Os turistas mostraram as fotos do dia. Adivinhe quem passou atrás.'],
  ['Três tampinhas', 'Onde está a bolinha? Em nenhuma das três: está na manga dele.', 'Sacudir a manga', 'A bolinha caiu, o jogo acabou, e o dono das tampinhas resolveu ajudar.'],
  ['Fiscal de pombos', 'Um homem de crachá multa quem dá pão aos pombos. Os pombos estão indignados.', 'Ler o crachá', 'Era de uma pizzaria. Em troca do seu silêncio, ele abriu o bico.'],
  ['Estátua viva', 'A estátua piscou. E está segurando três bolsas que não são dela.', 'Cumprimentar a estátua', 'Ela desceu do caixote e devolveu as bolsas. Passou o dia parada: viu tudo.'],
  ['Bilhete premiado', 'Uma moça chora na esquina: tem um bilhete premiado e vende pela metade do preço.', 'Conferir a data', 'O sorteio foi há trinta anos. Ela riu, você riu, e ela contou o que viu.'],
  ['Fila fantasma', 'Um rapaz cobra para guardar lugar na fila. A fila não vai a lugar nenhum.', 'Ir até o começo', 'No começo havia só um cone. O rapaz pediu desculpas e se lembrou de uma coisa.'],
  ['Água milagrosa', 'Um frasquinho promete saúde, dinheiro e chuva. Até agora, só molhou o vendedor.', 'Cheirar o frasco', 'Água da torneira, com um toque de torneira. Ele preferiu falar de outro assunto.'],
];
export const cenasM = CENAS_M.length;
const um = (l, i) => l[i % l.length];
// quem foge deixa a sua marca: [quem conta, o que aconteceu]. O filme mostra o resto
const MARCAS = {
  'violão': ['Show na praça', 'Alguém de capa tocou no palco, olhando para você do começo ao fim. Entre vocês havia trezentas pessoas. Quando você chegou, só restava o violão.'], xadrez: ['Mesa de pedra', 'Um tabuleiro montado, com um bilhete debaixo do cavalo: “As brancas jogam e ganham. Eu também.” A cadeira ainda balançava.'], surfe: ['Turma da areia', 'Uma pessoa de capa pegou a maior onda do dia. Você gritou da areia, e a onda gritou mais alto.'], astronomia: ['Fila do telescópio', 'Alguém montou um telescópio na praça e deu a vez a você. Saturno estava lindo. Foram vinte segundos.'],
  'dança': ['Baile na praça', 'Seu quinto par da noite usava capa e conduzia muito bem. Num giro, sumiu.'], pescaria: ['Píer, fim de tarde', 'Ofereceram a você uma vara e um banquinho. Você fisgou uma bota. O banquinho do lado ficou vazio.'], 'mágica': ['Plateia do teatro', '“Conte até dez de olhos fechados”, pediu alguém no palco. No dez, aplaudiram de pé. Você também.'], origami: ['Mesa do café', 'A mesa ficou cheia de pássaros de guardanapo. Um deles dizia: “Eu já dobrei a esquina.”'],
  pimenta: ['Barraca da esquina', 'Deixaram uma empadinha paga para você, com o bilhete “essa é a fraquinha”. Não era.'], sorvete: ['Carrinho de sorvete', 'Um sorvete de duas bolas esperava por você no banco, já derretendo. Seria um desperdício.'], 'café': ['Garçom do café', 'Seis xícaras vazias e uma conta no seu nome. “Disse que são da mesma família.”'], manga: ['Feirante', 'Uma salada de frutas já paga, com muita manga, para “quem chegasse correndo, de gabardine”. Estava ótima.'],
  queijo: ['Queijeiro', 'Provou doze queijos, elogiou os doze e saiu com um no bolso furado. Você seguiu os farelos até um cachorro muito satisfeito.'], pipoca: ['Cinema ao ar livre', 'Terceira fila, de capa, com um balde gigante. Você chegou bem na melhor parte do filme, e fizeram “shhh”.'], 'limão': ['Concurso de careta', 'Chupou quatro limões sem mexer uma sobrancelha. Ofereceram um a você. Você ganhou o concurso.'], brigadeiro: ['Festa infantil', 'Entre os convidados, uma criança de um metro e oitenta. Apagaram a luz para o parabéns, e sobraram as forminhas.'],
};
export const quemFala = (n) => ({ policia: `Polícia, ${nome(n.cid)}`, agente: `Agente ${um(AGENTES, sal(n.cid, 'agente'))}`, tv: `TV ${nome(n.cid)}`, ladrao: n.t0 === 'zomba' ? 'Um postal' : 'Um bilhete sem assinatura', malandro: CENAS_M[(n.i || 0) % CENAS_M.length][0], estudo: 'Quem foge se distraiu', esbanja: luxoDe(n.i || 0)[0], marca: MARCAS[n.v]?.[0] || 'Um recado molhado', infiltra: 'Vaga-Lume, infiltrada', escola: n.iso && quemE(n), bando: { separou: 'O ponto de encontro', camera: 'Câmera da estação', junto: 'Do tempo em que andavam juntos' }[n.t0] || (GANGUE[n.q] && `${GANGUE[n.q].nome}, sob custódia`) })[n.plan];
export const aviso = (n) => ({ escola: '🎓 Recado da escola parceira', bando: { separou: '🕸️ Eles se separaram', camera: '📹 A câmera viu uma coisa', junto: '👥 O que já se sabia' }[n.t0] || '👥 Uma pessoa a menos no bando', policia: '📻 Recado da polícia local', agente: '🕵️ Recado do agente local', tv: '📺 Plantão na TV', ladrao: '🎩 Um bilhete para você', malandro: '🕶️ Tem coisa estranha na esquina', estudo: '📚 Quem foge perdeu a hora lendo', esbanja: '🎞️ Filmaram quem foge gastando à toa', marca: '🎩 Quem foge deixou uma marca', infiltra: n.t0 === 'mudo' ? '✨ Vaga-Lume não pode falar agora' : '✨ Vaga-Lume acendeu' })[n.plan];
export const sinal = { policia: '📻', agente: '🕵️', tv: '📺', ladrao: '🎩', malandro: '🕶️', estudo: '📚', esbanja: '🎞️', marca: '🎩', infiltra: '✨', escola: '🎓', bando: '👥' };
const LENDO = ['Passou a tarde na biblioteca daqui. A página marcada:', 'Foi ao museu “só para olhar” e ficou horas diante desta história:', 'Comprou um livro usado, sentou num banco e esqueceu da fuga. O capítulo era este:', 'Entrou numa palestra sobre crimes famosos e ainda fez pergunta. O assunto:', 'Deixou aberto, na mesa do café, um recorte de jornal:'];
const ENTREGA = ['“Se eu vou, a turma inteira vai. Anote aí.”', '“Cela sem companhia é muito chata. Vou ajudar você a resolver isso.”', '“Prometemos nunca entregar ninguém. Foi na segunda. Hoje já é outro dia.”', '“Eu só seguro a minha língua se me derem um suco. Não deram? Então lá vai.”', '“A ideia nem foi minha! Quer saber de quem foi? Eu conto.”', '“Ainda me devem o almoço. Pode ir atrás.”', '“Combinamos de nos encontrar. Agora vão encontrar você.”'];
const CAMERA = ['A imagem é ruim, mas dá para ver uma coisa.', 'Dois segundos de filme, de costas. Valeu a pena.', 'O guarda da catraca assistiu comigo e reparou primeiro.', 'Passou olhando para a câmera. Depois se lembrou de que estava fugindo.', 'A câmera estava torta. O detalhe, não.'];
export const historia = (n) => (n.plan === 'escola' ? falaE(n) : n.t0 === 'separou' ? abriu(n.i) : n.t0 === 'camera' ? um(CAMERA, n.i) : n.t0 === 'junto' ? (n.deK !== undefined ? `Contaram ${noLugar.em(LUGAR[n.cid])}, ${LUGARES[n.deK][1].toLowerCase()}.${n.fato ? ` Quem contou disse também: “${fechaF(n.fato)}”` : ''}` : `Achado ${noLugar.em(LUGAR[n.cid])}.`) : n.plan === 'bando' ? um(ENTREGA, n.i || 0) : n.plan === 'estudo' ? `${um(LENDO, n.j || 0)} “${ROUBOS[n.i][2]}” (${nome(ROUBOS[n.i][0][0])}, ${ROUBOS[n.i][1]}).` : n.plan === 'marca' ? MARCAS[n.v]?.[1] || 'Alguém de capa aprontou alguma coisa por aqui. O resto do recado sumiu.' : n.plan === 'malandro' ? (n.feito ? CENAS_M[n.i % CENAS_M.length][3] : CENAS_M[n.i % CENAS_M.length][1]) : um(TXT[n.plan][n.t0], n.i)(n));
// o que se tira de cada recado, em uma linha
export function apurado(n, obj) {
  const F = FICHA(obj), l = [];
  if (n.so) l.push(`É <b>${GANGUE[n.so[0]].nome}</b> ou <b>${GANGUE[n.so[1]].nome}</b>.`);
  if (n.plan === 'bando' && n.vai) l.push(`A próxima pessoa foi para <b>${nome(n.vai)}</b>.`);
  if (n.plan === 'bando' && n.a) l.push(`E mais: ${dizTraco(n.a, n.v, n.i || 0)}.`);
  if (n.plan === 'marca') l.push(n.a && !n.sumiu ? `<b>${F[n.a].nome}:</b> ${n.v}.` : '<em>O resto a tinta apagou.</em>');
  if (n.nao) l.push(`Risque <b>${nome(n.nao)}</b> do mapa.`);
  if (n.meio) l.push(`<b>${F[n.meio.a].nome}:</b> ${n.meio.v.join(' ou ')}.`);
  if (n.pd) l.push(`${dizPd(n.pd)}.`);
  if (n.conf !== undefined) l.push(`Pode confiar: <b>${LUGARES[n.conf][2]}</b> (${LUGARES[n.conf][1].toLowerCase()}).`);
  if (n.pula !== undefined) l.push(`Pode pular: <b>${LUGARES[n.pula][1]}</b>.`);
  if (n.horas) l.push(`A pessoa se atrasou, e você ganhou <b>${n.horas} horas</b>.`);
  if (n.curta) l.push('Ninguém quer perder a festa: aqui, cada conversa leva <b>1 hora a menos</b>.');
  if (n.ate) l.push(`A aposta: achar a pessoa até <b>${quando(n.ate)}</b>. Perder não custa nada.`);
  if (n.t0 === 'mudo') l.push('<em>Isso não quer dizer nada sobre esta cidade.</em>');
  if (n.t0 === 'zomba') l.push('A pessoa não passou por aqui.');
  if (n.sumiu) l.push('<em>Aqui dizia como a pessoa é. A tinta sumiu.</em>');
  return l;
}
// o cartão do recado: na chegada, no lugar do “Você sabia?”; depois, aberto como mensagem
export function cartaP(n, { obj, joga, aberta = false, bt = '', hora = '', filme = null, extra = '' }) {
  const l = apurado(n, obj);
  return `<div class="plantaoP pl-${n.plan} ${aberta ? 'abertaP' : ''}" data-novo="pl${n.cid}${n.t0}${n.feito ? 'f' : ''}">${ICONE[n.plan]}<div><small>${quemFala(n)}${n.plan === 'tv' ? ' <mark>ao vivo</mark>' : ''}${aberta && hora ? `<i>${hora}</i>` : ''}</small><p>${n.plan === 'estudo' ? um(LENDO, n.j || 0) : historia(n)}</p>${n.plan !== 'estudo' ? '' : aberta ? contaRoubo(n.i) : `<details class="rouboD"><summary><b>${ROUBOS[n.i][2]}</b> <small>${nome(ROUBOS[n.i][0][0])}, ${ROUBOS[n.i][1]}</small></summary>${contaRoubo(n.i)}</details>`}${l.length ? `<p class="apuradoP">${l.join(' ')}</p>` : ''}${n.plan === 'esbanja' && filme != null ? `<button class="bt claro filmeB" data-a="filme" data-x="luxo:${filme}" data-k="fl${filme}">▶ Ver o vídeo<small>sem som, com legenda</small></button>` : ''}${n.plan === 'marca' && filme != null ? `<button class="bt claro filmeB" data-a="filme" data-x="marca:${filme}" data-k="fl${filme}">▶ Ver como foi<small>sem som, com legenda</small></button>` : ''}${n.plan === 'malandro' && !n.feito && joga ? `<button class="bt" data-k="flagra" data-m="${bt}">${CENAS_M[n.i % CENAS_M.length][2]}<small>1 hora, e alguém fica devendo</small></button>` : ''}${extra}</div></div>`;
}

// ---------- vestígios ----------
// de cada assunto: dois achados (título e onde estava), o desenho e o que cada opção deixa para trás
const VEST = {
  cabelo: { o: 'pente', l: [['Pente esquecido', 'Ficou na pia do banheiro público'], ['Escova de cabelo', 'Caiu atrás do banco da rodoviária']], v: { ruivo: 'Um fio ruivo, enrolado feito mola.', preto: 'Fios pretos. Nem a lanterna clareou.', loiro: 'Fios loiros, soltos como macarrão.', grisalho: 'Fios grisalhos. Um deles parecia cansado.', castanho: 'Fios castanhos, da cor de um bom chocolate.', careca: 'Novinho, sem um fio, e cheirando a cera: é de quem é careca.', colorido: 'Fios azuis, verdes e rosa, todos da mesma pessoa.' } },
  paixao: { o: 'mochila', l: [['Mochila aberta', 'Largada num guarda-volumes'], ['Bolso furado', 'Uma trilha de coisas pela calçada']], v: { violão: 'Uma palheta e uma corda de violão.', xadrez: 'Um peão de xadrez e um plano contra o bispo.', surfe: 'Parafina de prancha e areia de três praias: pega onda.', astronomia: 'Um mapa do céu, com a Lua marcada como “voltar aqui”.', dança: 'Uma sapatilha gasta e passos desenhados no papel: dança.', pescaria: 'Anzol, linha e a foto de um peixe deste tamanho.', 'mágica': 'Um baralho com cinco ases e um lenço que não acaba: faz mágica.', 'origami': 'Onze pássaros de papel, feitos com a conta do hotel: dobra papel.' } },
  veiculo: { o: 'rastro', l: [['Marcas no chão', 'Começam na garagem e somem na esquina'], ['Rastro na poeira', 'Bem na porta dos fundos']], v: { moto: 'Dois pneus largos e uma gota de óleo: moto.', balão: 'Nenhum pneu. Só uma corda cortada e um saquinho de areia: balão.', patins: 'Oito rodinhas pequenas: patins.', conversível: 'Pneu de carro e um lenço que voou lá de dentro: conversível.', bicicleta: 'Um risco fininho e uma campainha caída: bicicleta.', trator: 'Pneus enormes e um pé de alface no caminho: trator.', 'patinete': 'Duas rodinhas em linha e um guidão torto no lixo: patinete.', 'caiaque': 'Um remo, um colete e uma poça no segundo andar: caiaque.' } },
  gosto: { o: 'prato', l: [['Mesa por limpar', 'O garçom pediu para ninguém mexer'], ['Lanche pela metade', 'Ficou no banco da praça']], v: { pimenta: 'O vidro de pimenta está vazio. A jarra de água, também.', sorvete: 'Três palitos e uma poça cor-de-rosa: sorvete.', café: 'Cinco xícaras de café, uma dentro da outra.', manga: 'Um caroço de manga, sem um fiapo sobrando.', queijo: 'Casca de queijo com marca de dente. Não foi rato.', pipoca: 'Pipoca até debaixo do tapete.', 'limão': 'Meio limão, chupado até a casca. Só de olhar, dói.', 'brigadeiro': 'Trinta forminhas de brigadeiro, todas vazias.' } },
  medo: { o: 'bilhete', l: [['Bilhete amassado', 'Estava no cesto do hotel'], ['Pedido na recepção', 'Escrito com letra tremida']], v: { galinha: '“Se houver galinha no quintal, eu fico na rua.”', palhaço: '“Tirem o cartaz do circo. Aquele palhaço está me olhando.”', elevador: '“Quero quarto no térreo. Elevador, jamais.”', trovão: '“Avisem se for trovejar. Preciso de uma mesa para ficar embaixo.”', borboleta: '“Fechem a janela, depressa: vi uma borboleta!”', dentista: '“Se o dentista ligar, eu me mudei. De planeta.”', 'aspirador': '“Avisem antes de ligar o aspirador. Preciso subir na cama.”', 'gelatina': '“Nada de gelatina na sobremesa. Aquilo se mexe.”' } },
  mania: { o: 'caderno', l: [['Caderno de bolso', 'Esquecido na cabine telefônica'], ['Agenda perdida', 'Achados e perdidos, prateleira de cima']], v: { assobiar: 'Só tem partitura para assobio.', rimar: '“Levar a mesa, deixar a conta, sair de fininho na hora da ponta.” Rima até por escrito.', 'três relógios': 'Três horários na mesma linha, um de cada pulso: usa três relógios.', espirrar: 'Lista de compras: lenço, lenço, lenço. Espirra sem parar.', 'contar degraus': '“Hotel, 48 degraus. Praça, 17.” Conta todos.', 'falar com plantas': '“Pedir desculpas à samambaia.” Conversa com plantas.', 'estalar os dedos': '“Estalar cinco dedos agora, cinco às seis.” Anota até os estalos dos dedos.', 'bocejar': 'A anotação começa bem e termina num risco comprido: dormiu. Boceja sem parar.' } },
  voz: { o: 'fone', l: [['Secretária eletrônica', 'Uma mensagem nova, sem nome'], ['Orelhão fora do gancho', 'A gravação ainda está rodando']], v: { grossa: 'O recado fez o copo tremer: voz grossa.', fininha: 'Parecia apito. Era um recado: voz fininha.', rouca: 'A gravação soa como lixa: voz rouca.', cantada: 'O recado tem refrão: fala cantando.', sussurro: 'Volume no máximo, e mal se ouve: fala sussurrando.', 'de locutor': '“Boa noite, amigos do outro lado da linha.” Era só um recado. Voz de locutor.' } },
  sapato: { o: 'pegada', l: [['Pegadas', 'No barro, atrás do prédio'], ['Tapete pisado', 'Alguém entrou com o pé molhado']], v: { chinelo: 'Pegada de chinelo, com a tira arrebentada.', bota: 'Pegada funda, de bota.', salto: 'Uma fileira de furinhos: salto alto.', 'tênis trocado': 'Pé esquerdo de uma marca, direito de outra: tênis trocados.', 'sapato lustrado': 'Pegada lisinha, com respingo de graxa: sapato lustrado.', 'pantufa': 'Pegada fofa, com orelhas de coelho: pantufas.', 'sandália': 'Pegada com desenho de tiras cruzadas: sandálias.' } },
  cheiro: { o: 'lenco', l: [['Lenço caído', 'Preso na porta giratória'], ['Travesseiro do hotel', 'A camareira ainda não passou']], v: { lavanda: 'Cheira a lavanda. Duas abelhas já se mudaram.', naftalina: 'Cheira a naftalina. Uma traça saiu correndo.', alho: 'Cheira a alho. Nenhum vampiro à vista.', chiclete: 'Cheira a chiclete, e está grudando.', maresia: 'Cheira a maresia, e tem sal na ponta.', 'hortelã': 'Cheira a hortelã. Dá até para respirar melhor.', 'gasolina': 'Cheira a gasolina. Melhor não acender nada por perto.' } },
  marca: { o: 'foto', l: [['Foto três por quatro', 'Caiu da máquina, borrada'], ['Espelho embaçado', 'Alguém passou a mão no vapor']], v: { tatuagem: 'O rosto não aparece. A tatuagem, sim.', 'dente de ouro': 'Um brilho no lugar do sorriso: dente de ouro.', cicatriz: 'Está tudo borrado, menos a cicatriz.', sardas: 'Parecia respingo. São sardas.', pinta: 'Parecia sujeira. É uma pinta.', 'covinha': 'Não dá para ver quem é, só o sorriso: tem covinhas.' } },
  companhia: { o: 'pote', l: [['Potinho de água', 'Do lado de fora da porta'], ['Banco arranhado', 'O taxista está inconsolável']], v: { papagaio: 'Uma pena verde e meio biscoito: papagaio.', tartaruga: 'Meia folha de alface e um rastro sem pressa: tartaruga.', cachorro: 'Pelo no tapete e um sapato roído: cachorro.', iguana: 'Um pedaço de pele verde e um talo de couve: iguana.', gato: 'Pelo em tudo, até no teto: gato.', 'coruja': 'Uma pena parda e dois olhos no escuro: coruja.', 'porquinho-da-índia': 'Um fiapo de feno e um assobio dentro da caixa: porquinho-da-índia.' } },
  bando: { o: 'cartao', l: [['Cartão de visita', 'Embaixo do vaso, na recepção'], ['Broche perdido', 'Preso no tapete da entrada']], v: { 'Miragem': 'Um olho desenhado, sem nome: é da turma da Miragem.', 'Avesso': 'Está impresso de cabeça para baixo, de propósito: é da turma do Avesso.', 'por conta': '“Trabalho por conta própria. Não insista.” Está escrito à mão.', 'Picadeiro': 'Purpurina, meia entrada e um nariz vermelho: é da Trupe do Picadeiro.', 'Maré Mansa': 'Uma bandeira de caveira com boia de braço: é dos Piratas da Maré Mansa.', 'Crochê': 'Um paninho de crochê com as iniciais bordadas: é do Clube do Crochê.', 'lobo': '“Mesa para um.” Três reservas, todas para um: é lobo solitário.', 'Olimpo': '“Deus em treinamento. Milagres só com hora marcada.” É do Olimpo de Araque.', 'Nuvem': 'Só um código quadriculado e “me siga”. É da Nuvem Pirata.', 'Meia-Noite': 'Um cardápio com a hora do roubo anotada na sobremesa: Confraria da Meia-Noite.' } },
  andar: { o: 'passos', l: [['Passos no jardim', 'Ainda frescos na terra molhada'], ['Chão encerado', 'Acabaram de passar o pano']], v: { 'na ponta dos pés': 'Só a ponta do pé marcou o chão: anda na ponta dos pés.', 'saltitando': 'Um pé, um vão, o outro pé: anda saltitando.', 'marchando': 'Passos iguais, medidos a régua: anda marchando.', 'arrastando os pés': 'Dois riscos compridos, sem fim: arrasta os pés.', 'de lado': 'As pegadas vão todas de lado, feito caranguejo.' } },
  risada: { o: 'gravador', l: [['Gravador ligado', 'Esquecido no camarim'], ['Fita sem nome', 'Dentro da caixa do correio']], v: { 'de trem': 'A risada começa devagar e vai pegando velocidade, feito trem.', 'silenciosa': 'A fita está muda, mas dá para ouvir os ombros: risada silenciosa.', 'soluçada': 'Ri, soluça, ri de novo: risada soluçada.', 'contagiosa': 'Na fita, a sala inteira ri junto: risada contagiosa.', 'de porquinho': 'No fim da risada há um ronco. Dois. De porquinho.' } },
  acessorio: { o: 'chapeleira', l: [['Achados e perdidos', 'Na gaveta de baixo, com etiqueta de hoje'], ['Chapeleira', 'No canto do vestiário']], v: { 'bengala': 'A ponta de borracha de uma bengala, bem gasta.', 'leque': 'Uma vareta de leque, com um pedaço de seda.', 'luvas': 'Uma luva só. A outra deve estar com saudade.', 'lenço de bolinhas': 'Um retalho de pano com bolinhas.', 'relógio de bolso': 'Uma correntinha dourada, sem o relógio na ponta: relógio de bolso.' } },
  letra: { o: 'livroV', l: [['Livro de hóspedes', 'Aberto na página de hoje'], ['Ficha de cadastro', 'Colada no vidro da recepção']], v: { 'caprichada': 'Parece convite de casamento. Letra caprichada.', 'garrancho': 'Isto é um nome ou uma aranha? Letra de garrancho.', 'maiúsculas': 'TUDO ASSIM, EM MAIÚSCULAS, ATÉ O “COM CARINHO”.', 'miudinha': 'Precisa de lupa. Letra miudinha.', 'com corações': 'Cada pingo do “i” é um coração.' } },
  rosto: { o: 'foto', l: [['Sombra na parede', 'Contornada com giz, no corredor'], ['Foto três por quatro', 'Só se vê o contorno']], v: { 'redondo': 'O contorno é um círculo: rosto redondo.', 'comprido': 'Não coube no quadrinho: rosto comprido.', 'quadrado': 'Quatro cantos: rosto quadrado.', 'de coração': 'Largo em cima, fino embaixo: rosto de coração.', 'oval': 'Um ovo de pé: rosto oval.' } },
  olhos: { o: 'foto', l: [['Foto pela fechadura', 'Só saiu um olho'], ['Lente de contato', 'No chão do banheiro']], v: { 'castanhos': 'Um olho castanho, espiando.', 'verdes': 'Um olho verde, arregalado.', 'azuis': 'Um olho azul, piscando.', 'pretos': 'Um olho preto, e o reflexo da lanterna.', 'cor de mel': 'Um olho cor de mel, no sol.' } },
  nariz: { o: 'lenco', l: [['Marca no vidro', 'Alguém encostou o nariz na vitrine'], ['Máscara de gesso', 'Da oficina de carnaval']], v: { 'arrebitado': 'A ponta ficou mais alta: nariz arrebitado.', 'comprido': 'A marca começa muito antes da testa: nariz comprido.', 'de batatinha': 'Uma bolinha perfeita: nariz de batatinha.', 'fininho': 'Um risquinho só: nariz fininho.', 'de gancho': 'Uma curva, feito gancho.' } },
  boca: { o: 'prato', l: [['Marca no copo', 'Ninguém lavou ainda'], ['Maçã mordida', 'Em cima do balcão']], v: { 'carnuda': 'A marca ocupa meio copo: boca carnuda.', 'fininha': 'Parece um fio de cabelo. É a marca: boca fininha.', 'de coração': 'Um coração perfeito, na borda.', 'torta': 'Só um lado encostou: sorriso torto.', 'larga': 'Meia maçã numa mordida: boca larga.' } },
  cabeca: { o: 'chapeleira', l: [['Cabide da entrada', 'O porteiro anota tudo'], ['Chapelaria', 'O caderninho de hoje']], v: { 'nada': '“Não deixou nada: veio sem chapéu”, diz a anotação.', 'chapéu': '“Um chapéu. Não quis tirar.”', 'gorro': '“Um gorro. Ou boina. Brigamos por isso.”', 'lenço': '“Um lenço na cabeça, com dois nós.”', 'enfeite': '“Enfeite no cabelo. Arranhou o teto.”', 'capacete': '“Capacete. Perguntei da obra. Mudou de assunto.”' } },
};
const OUTROS = { autenticar: { o: 'molde', l: [['Molde de gesso', 'Alguém copiou a peça às pressas'], ['Rascunho do leilão', 'Estava dobrado dentro de um livro']] }, traidor: { o: 'carbono', l: [['Papel-carbono', 'No lixo da sala de rádio da Agência'], ['Folha de ponto', 'Rasgada, e colada de novo']] } };
const achadoDe = (obj, a) => (obj === 'prender' ? VEST[a] : OUTROS[obj]);
export const nomeV = (x, obj) => um(achadoDe(obj, x.a).l, x.i)[0], ondeV = (x, obj) => um(achadoDe(obj, x.a).l, x.i)[1], desenhoV = (x, obj) => cenaV(achadoDe(obj, x.a).o);
export const dizV = (n, obj) => (n.sumiu || !n.a ? '<em>Aqui dizia como a pessoa é. A tinta sumiu.</em>' : obj === 'prender' ? VEST[n.a].v[n.v] : obj === 'autenticar' ? `Dá para ver bem: ${PECA[n.a].f(n.v)}.` : `Dá para ler: quem vazou ${ESCALA[n.a].f(n.v, n.nega)}.`);
export const temV = (a, v) => !!VEST[a]?.v[v];
const p = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`, li = (d, c, w = 2) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, r = (x, y, w, h, f, q = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`, o = (x, y, q, f) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`, E = '#3a3052';
const COISA = {
  pente: r(24, 34, 48, 9, '#d9503f', 3) + [...Array(12)].map((_, i) => r(26 + i * 3.8, 42, 2, 11, '#d9503f', 1)).join('') + li('M40 50q8 12 20 4', '#c98f4c', 1.6),
  mochila: r(30, 24, 36, 34, '#4f7a8a', 8) + r(35, 40, 26, 14, '#3d6270', 4) + li('M40 24q0-9 8-9t8 9', '#3d6270', 3) + p('M30 30q18 9 36 0v-2q0-6-8-6H38q-8 0-8 6z', '#66a0b3') + o(48, 40, 2.4, '#f2bd4b'),
  rastro: li('M8 62Q34 48 46 26', '#5c4a42', 5) + li('M30 68Q56 52 66 24', '#5c4a42', 5) + li('M8 62Q34 48 46 26M30 68Q56 52 66 24', '#8f7a6d', 1.4),
  prato: `<ellipse cx="46" cy="50" rx="28" ry="10" fill="#fffaf0"/><ellipse cx="46" cy="49" rx="18" ry="6" fill="#e6ddcc"/>` + o(40, 48, 2.6, '#c98f4c') + o(50, 50, 2, '#a96a3c') + o(47, 46, 1.6, '#c98f4c') + li('M80 34v22M77 34v7M83 34v7', '#8d99a6', 2.4),
  bilhete: p('M26 26l38-6 8 32-42 8z', '#fffaf0') + li('M34 33l28-4M36 41l28-5M38 49l16-3', '#8a7fa3', 2) + p('M26 26l10 6-4 10z', '#e0d6c4'),
  caderno: r(30, 20, 34, 40, '#b8467a', 3) + r(34, 20, 30, 40, '#fffaf0', 2) + li('M39 29h20M39 36h20M39 43h13', '#8a7fa3', 2) + [26, 34, 42, 50].map((y) => o(32, y, 1.8, E)).join(''),
  fone: p('M24 34q24-22 48 0l-7 9-10-6v-5q-7-3-14 0v5l-10 6z', '#2f3550') + li('M48 38q-14 8 0 13t2 12', '#2f3550', 2.4) + li('M74 24q6 5 4 12M80 19q9 8 6 20', '#e4576b', 2.4),
  pegada: [[34, 50, -14], [56, 34, 10]].map(([x, y, g]) => `<g transform="translate(${x} ${y}) rotate(${g})"><ellipse rx="7" ry="10" fill="#6b5148"/><ellipse cy="15" rx="5.4" ry="6" fill="#6b5148"/><path d="M-4-4h8M-5 1h10M-3 14h6" stroke="#9a7d70" stroke-width="1.5"/></g>`).join(''),
  lenco: p('M24 34q12-14 26-8 16-4 24 10-4 18-22 20-22 2-28-22z', '#c9a7e0') + li('M34 36q8-6 14 0t16-2M36 46q10-6 24 0', '#a57fc4', 1.8) + li('M66 20q-5-5 0-9M75 22q-5-6 1-11', '#8fbf6a', 2),
  foto: `<g transform="rotate(-8 48 40)">${r(32, 18, 32, 42, '#fffaf0', 2)}${r(35, 21, 26, 28, '#9fc7de', 1)}${o(48, 32, 6, '#8a7fa3')}${p('M38 49q2-10 10-10t10 10z', '#8a7fa3')}</g>`,
  pote: p('M26 40h44l-6 18H32z', '#4b86b8') + `<ellipse cx="48" cy="40" rx="22" ry="6" fill="#bfe3f2"/><ellipse cx="48" cy="40" rx="16" ry="3.6" fill="#8fcbe6"/>` + [[78, 60], [84, 52], [74, 53]].map(([x, y]) => o(x, y, 2.4, '#6b5148')).join(''),
  cartao: `<g transform="rotate(-8 48 40)">${r(24, 24, 48, 30, '#fffaf0', 3)}${p('M36 39q12-11 24 0-12 11-24 0z', '#5a4790')}${o(48, 39, 4.6, '#fffaf0')}${o(48, 39, 2.4, E)}</g>`,
  passos: [[22, 58, 20], [36, 48, 28], [50, 40, 34], [64, 30, 40]].map(([x, y, g], i) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(.62)"><ellipse rx="6" ry="10" fill="#6b5148" opacity="${0.5 + i * 0.16}"/><ellipse cy="15" rx="5" ry="5" fill="#6b5148" opacity="${0.5 + i * 0.16}"/></g>`).join(''),
  gravador: r(22, 26, 52, 32, '#3d4a6b', 5) + r(28, 32, 40, 15, '#dfe6f2', 3) + o(38, 39.500, 5, '#8a7fa3') + o(58, 39.500, 5, '#8a7fa3') + o(38, 39.500, 1.800, '#fffaf0') + o(58, 39.500, 1.800, '#fffaf0') + [0, 1, 2, 3].map((i) => r(30 + i * 9.500, 50, 7, 5, i ? '#aab4c8' : '#e4344a', 1)).join(''),
  chapeleira: p('M22 34h52l-5 26H27z', '#c98f4c') + p('M20 28h56v8H20z', '#e0ab66') + li('M34 28q14-22 28 0', '#a96a3c', 2.6) + r(41, 40, 14, 9, '#fffaf0', 2) + li('M44 44.500h8', '#8a7fa3', 1.6),
  livroV: p('M12 28q18-8 36 0 18-8 36 0v28q-18-8-36 0-18-8-36 0z', '#fffaf0') + li('M48 28v28', '#cbb896', 2) + li('M19 34q11-4 22 0M19 41q11-4 22 0M19 48q11-4 22 0M55 34q11-4 22 0', '#a99fb8', 1.8) + li('M56 45q4-7 7 0t7-2 6 1', '#3f5fae', 2.2),
  molde: r(26, 26, 44, 32, '#efe9dd', 5) + `<circle cx="48" cy="42" r="12" fill="#d3cabb"/><circle cx="48" cy="42" r="8" fill="none" stroke="#b7ac99" stroke-width="2" stroke-dasharray="2 3"/>` + o(48, 42, 3, '#b7ac99'),
  carbono: p('M28 20h34l8 8v34H28z', '#39406b') + li('M35 31h22M35 38h28M35 45h18M35 52h24', '#8e97cf', 2) + p('M62 20l8 8h-8z', '#6b74ad'),
};
// a cena isolada: fita, marcador numerado e a coisa no meio
const cenaV = (k) => `<svg class="cenaVe" viewBox="0 0 96 72" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect x="-300" width="696" height="72" fill="#d8cfe6"/><path d="M-300 46h696v26h-696z" fill="#b9accf"/><ellipse cx="48" cy="60" rx="34" ry="6" fill="#2b2338" opacity=".16"/>${COISA[k]}<g transform="translate(14 56)">${p('M-7 8L-3-6h7l5 14z', '#f7c843')}<text y="6" x="1" text-anchor="middle" font-size="10" font-weight="700" fill="#2b2338">1</text></g><g transform="rotate(-7 48 8)"><path d="M-200 8h500" stroke="#f7c843" stroke-width="8"/><path d="M-200 8h500" stroke="#2b2338" stroke-width="8" stroke-dasharray="5 11"/></g></svg>`;
const ic = (x) => `<svg class="iconeP" viewBox="0 0 80 72" aria-hidden="true">${x}</svg>`;
const ICONE = {
  escola: ic(p('M12 34L40 20l28 14v30H12z', '#f2dcae') + p('M8 35L40 18l32 17-3 5-29-15-29 15z', '#c8503f') + r(34, 46, 12, 18, '#8a5a3c', 1) + r(19, 42, 9, 9, '#8fcbe6', 1) + r(52, 42, 9, 9, '#8fcbe6', 1) + li('M40 18V4', '#8a5a3c', 2.4) + `<g class="mv tremula">${p('M40 4h17l-5 5 5 5H40z', '#3f8f5a')}</g>` + o(40, 33, 4.4, '#fffaf0')),
  bando: ic([[22, '#8a4f5e', '#e2a877'], [58, '#4f8a6d', '#b97a4f'], [40, '#5a4790', '#e8b98a']].map(([x, c, q]) => p(`M${x - 15} 66q0-22 15-22t15 22z`, c) + o(x, 34, 9, q) + r(x - 10, 30, 20, 6, '#2b2338', 3) + p(`M${x - 8} 27q8-10 16 0z`, '#2b2338')).join('') + li('M18 62q8 6 16 0M46 62q8 6 16 0', '#cfd6ea', 3)),
  esbanja: ic(p('M10 22h60v40H10z', '#2b2338') + r(16, 28, 48, 28, '#ffe9b8', 2) + [0, 1, 2, 3, 4, 5, 6].map((i) => r(12 + i * 8.6, 23.5, 4, 3, '#fffaf0', 1) + r(12 + i * 8.6, 57.5, 4, 3, '#fffaf0', 1)).join('') + r(31, 24, 18, 14, '#2b2338', 1) + r(26, 37, 28, 3.4, '#2b2338', 1.6) + r(31, 33, 18, 3, '#d8433b') + o(40, 46, 7, '#e8b98a') + r(33, 43, 6, 4, '#14101f', 1) + r(41, 43, 6, 4, '#14101f', 1) + o(58, 34, 4, '#f2bd4b') + o(22, 48, 4, '#f2bd4b')),
  marca: ic(p('M14 64q26-10 52 0', '#d8b06a') + r(24, 20, 32, 26, '#2b2338', 2) + r(16, 44, 48, 6, '#2b2338', 3) + r(24, 38, 32, 5, '#c9484f') + p('M30 58l8 6 14-14', 'none') + o(60, 60, 9, '#ffd54a') + p('M60 53l2 5 5 0-4 3 2 5-5-3-5 3 2-5-4-3 5 0z', '#fffaf0')),
  infiltra: ic(`<g class="mv brilho">${o(40, 50, 26, 'rgba(255, 230, 120, .35)')}</g>` + p('M32 34q8-6 16 0l3 20q-11 14-22 0z', '#ffe27a') + p('M31 24q9-10 18 0l2 14q-11 6-22 0z', '#3a3052') + o(40, 18, 8, '#2b2338') + li('M36 11l-6-7M44 11l6-7', '#2b2338', 2) + `<g class="mv respira">${p('M30 26Q8 14 10 34q8 10 21 4zM50 26q22-12 20 8-8 10-21 4z', '#cfe0fb', 'opacity=".85"')}</g>` + o(37, 18, 1.7, '#fff') + o(43, 18, 1.7, '#fff')),
  estudo: ic(r(14, 40, 52, 26, '#fffaf0', 2) + p('M12 38q14-6 28 2 14-8 28-2v28q-14-6-28 2-14-8-28-2z', '#fff6e0') + li('M40 40v28M18 45q9-3 17 1M18 52q9-3 17 1M18 59q9-3 17 1M45 46q9-4 17-1M45 53q9-4 17-1', '#b8a37a', 1.8) + o(40, 22, 13, '#e8b98a') + p('M26 20q14-6 28 0-1 8-7 8-5 0-7-4-2 4-7 4-6 0-7-8z', '#2b2338') + o(33, 21, 2, '#fff') + o(47, 21, 2, '#fff') + p('M27 14q3-10 13-10t13 10q-13-5-26 0z', '#4b3a56')),
  policia: ic(li('M56 26V6', '#cfd6ea', 3) + o(56, 6, 3, '#ff8a8a') + r(12, 22, 56, 42, '#8fb4e8', 9) + r(18, 28, 28, 30, '#2b3560', 5) + [0, 1, 2, 3].map((y) => [0, 1, 2, 3].map((x) => o(23 + x * 6, 34 + y * 6, 1.7, '#cfe0fb')).join('')).join('') + `<circle class="mv ledP" cx="57" cy="34" r="4.4" fill="#e4344a"/>` + r(51, 44, 12, 4, '#2b3560', 2) + r(51, 51, 12, 4, '#2b3560', 2)),
  agente: ic(p('M22 26q18-20 36 0z', '#5a4636') + r(14, 24, 52, 5, '#5a4636', 2.5) + o(40, 34, 11, '#e2a877') + p('M6 34h68v32H6z', '#fffaf0') + li('M40 34v32', '#cfc5b2', 1.6) + li('M11 56h23M11 61h18M46 56h23M46 61h15', '#a99fb8', 2) + r(11, 38, 23, 3, E, 1) + `<g class="mv olhosP"><circle cx="28" cy="48" r="4.6" fill="${E}"/><circle cx="52" cy="48" r="4.6" fill="${E}"/><circle cx="29" cy="47" r="1.6" fill="#fff"/><circle cx="53" cy="47" r="1.6" fill="#fff"/></g>`),
  tv: ic(li('M28 6l12 12L54 4', '#cfd6ea', 2.6) + r(6, 16, 68, 48, '#f0b429', 8) + r(11, 21, 58, 34, '#4b9fc4', 4) + o(40, 34, 7, '#e2a877') + p('M33 32q0-9 8-9t7 10q-6-5-15-1z', '#6b3f2a') + p('M27 55q2-13 13-13t13 13z', '#b8467a') + r(11, 47, 58, 8, '#d9503f') + `<path class="mv faixaP" d="M15 51h12M31 51h20M55 51h10" stroke="#fff" stroke-width="2.4"/>` + r(18, 64, 8, 4, '#c98f1c', 1) + r(54, 64, 8, 4, '#c98f1c', 1)),
  ladrao: ic(`<g transform="rotate(-5 40 44)">${r(8, 28, 64, 38, '#fffaf0', 4)}${li('M10 31l30 20 30-20', '#d8cdb8', 2.4)}${o(40, 51, 6, '#b03040')}${li('M37 51l2.400 2.400 4-5', '#f3c6c6', 1.6)}</g>` + p('M27 24l2-19h22l2 19z', '#2b2338') + r(27, 17, 26, 5, '#b8467a') + `<ellipse cx="40" cy="25" rx="22" ry="4" fill="#2b2338"/>`),
  malandro: ic(p('M18 70l4-38q18-12 36 0l4 38z', '#7a6248') + p('M22 34L10 58l6 10 10-22zM58 34l12 24-6 10-10-22z', '#8d7354') + p('M30 32h20l2 38H28z', '#4b3a56') + [[34, 42], [46, 42], [34, 54], [46, 54]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="none" stroke="#f2bd4b" stroke-width="2"/>`).join('') + o(40, 20, 11, '#d79a6b') + r(29, 16, 10, 6, '#2b2338', 2) + r(41, 16, 10, 6, '#2b2338', 2) + li('M38 18h4', '#2b2338', 2) + li('M36 26q4 3 9-1', '#7a3f2a', 1.8) + p('M28 13q12-14 24 0z', '#5a4636') + r(25, 11, 30, 4, '#5a4636', 2)),
};
export const icone = (k) => ICONE[k];
