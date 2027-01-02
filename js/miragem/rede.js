// Bandos que andam juntos ou se separam. Três jeitos de roubar em bando:
//   fila    quem é preso entrega o próximo (o de sempre)
//   junto   todos viajam juntos e são achados na mesma cidade: um mandado para cada pessoa, e quem não tem mandado certo sai andando
//   separa  começam juntos e, no ponto de encontro, cada um vai para um lado, com hora marcada para sumir do mapa
// Quando se separam, a ordem é com quem joga. Sempre existe uma ordem que pega todo mundo, e a conta está na tela: quanto
// falta para cada pessoa sumir, quanto tempo leva ir atrás dela e quem está com a peça. Quem some volta para a lista de
// suspeitos; se levava a peça, ela vai para a sala Resgate. Nada fica solto.
import { GANGUE, MAIS, chega, custo, dorme, quando, voo } from './caso.js?v=0e29fbf5';
import { LUGAR, noLugar } from './imaginario.js?v=0e29fbf5';
import { ficha } from './tracos.js?v=0e29fbf5';
import { retrato } from '../cenario.js?v=0e29fbf5';
const jm = (m) => JSON.stringify(m).replace(/"/g, '&quot;'), seq = (n) => [...Array(n).keys()], um = (l, n) => l[n % l.length], maiu = (s) => s[0].toUpperCase() + s.slice(1);

// enquanto ninguém sabe o nome, cada pessoa é o que ela carrega. Nenhum destes objetos é assunto da ficha
export const ROT = { mala: ['🧳', 'a mala'], chuva: ['☂️', 'o guarda-chuva'], caixa: ['📦', 'a caixa'], mochila: ['🎒', 'a mochila'], bolo: ['🎂', 'o bolo'], vaso: ['🪴', 'o vaso de planta'], bola: ['⚽', 'a bola'], cesta: ['🧺', 'a cesta'] };
export const quemE = (r) => `quem leva ${ROT[r][1]}`, sinalR = (r) => ROT[r][0];
// o papel de cada um no plano: só o primeiro importa para a peça
export const PAPEL = {
  peca: ['💎', 'está com a peça', 'Se esta pessoa sumir, a peça vai junto.'], isca: ['📣', 'faz barulho para ninguém olhar os outros', 'Quer ser vista. Repare: quem quer ser visto esconde alguma coisa.'],
  barco: ['🛟', 'foi abastecer o barco da fuga', 'Sem ela, os outros remam.'], mapa: ['🗺️', 'leva o mapa do esconderijo', 'E segura o mapa de cabeça para baixo.'], chave: ['🗝️', 'leva a chave do cofre', 'O cofre é outro, mas ninguém avisou.'], lanche: ['🥪', 'leva o lanche de todo mundo', 'Os outros vão voltar por causa disso.'],
};
const SOME = ['embarca num cargueiro', 'pega o último trem da noite', 'sobe num balão', 'entra num caminhão de mudança', 'zarpa num veleiro', 'some no meio de um desfile', 'parte com uma excursão de aposentados', 'vai embora com o circo', 'entra num submarino alugado', 'troca de peruca e de passaporte'];
const ABRIU = ['Chegamos dez minutos depois. Na mesa, três xícaras, um mapa rasgado em pedaços e as portas ainda balançando: cada pessoa saiu por uma.', 'O ponto de encontro era aqui. Dividiram o lanche, brigaram pelo último pão de queijo e saíram cada um para um lado.', 'O vigia viu tudo: “Contaram até três e correram. Cada um para um lado. Um deles voltou para buscar o chapéu.”', 'No chão, a tampa de uma caneta e um plano em guardanapo: “Juntos chamamos atenção. Cada um por si, e nos vemos na praia.”'];
export const abriu = (i) => um(ABRIU, i);

// quanto leva ir atrás de alguém, para quem joga bem: viajar, ouvir, perguntar, viajar de novo e achar
export function dura(c, de, t, feito = 0) {
  const r = c.rota.slice(feito); let x = de === r[0] ? t : chega(t, de, r[0]);
  r.forEach((cid, i) => { const fim = i === r.length - 1; for (let k = 0; k < (fim ? Math.max(2, (c.lug[cid]?.length || 3) - 1) : 2); k++) x = dorme(x + custo(c, cid)); if (!fim) { x = dorme(x + 3 * MAIS); x = chega(x, cid, r[i + 1]); } }); return x - t;
}
const ordens = (l) => (l.length < 2 ? [l] : l.flatMap((x, i) => ordens([...l.slice(0, i), ...l.slice(i + 1)]).map((r) => [x, ...r])));
const fins = (e, cid, t, o) => { let x = t, de = cid; const f = {}; for (const k of o) { x += dura(e.etapas[k], de, x); f[k] = x; de = e.etapas[k].rota.at(-1); } return f; };
// as horas de cada um: escolhe-se uma ordem que pega todos com folga, e, se der, em que nem toda ordem serve
export function arma(e, T, R, folga) {
  const ks = seq(e.etapas.length - 1).map((i) => i + 1), os = ordens(ks), t = T.t, cid = T.cid; let melhor = null;
  for (const o of R.mistura(os)) {
    const f = fins(e, cid, t, o), sai = Object.fromEntries(ks.map((k) => [k, t + Math.ceil((f[k] - t) * (1 + (folga - 1) * 0.62)) + 2])), serve = os.filter((p) => { const g = fins(e, cid, t, p); return ks.every((k) => g[k] <= sai[k]); }).length, nota = Math.abs(serve - os.length / 2);
    if (!melhor || nota < melhor.nota) melhor = { nota, sai, serve };
  }
  const papeis = R.mistura(Object.keys(PAPEL).filter((x) => x !== 'peca')), dono = ks[R.ate(ks.length)];
  T.rede = { sai: melhor.sai, est: Object.fromEntries(ks.map((k) => [k, 'solto'])), papel: Object.fromEntries(ks.map((k, i) => [k, k === dono ? 'peca' : papeis[i]])), some: R.mistura(seq(SOME.length)).slice(0, ks.length), peca: dono, escolhe: true, onde: cid, pausa: {}, abriu: R.ate(60), desde: t };
}
export const vivos = (T) => Object.keys(T.rede.est).map(Number).filter((k) => T.rede.est[k] === 'solto');
export const limite = (c, T) => (T.rede ? T.rede.sai[T.etapa] ?? Math.min(...Object.values(T.rede.sai)) : c.prazo) + (T.mais || 0);
// quem passou da hora sumiu do mapa. Devolve as que sumiram agora
export function passou(T) { const l = vivos(T).filter((k) => T.t > T.rede.sai[k] + (T.mais || 0)); for (const k of l) T.rede.est[k] = 'fugiu'; return l; }

// ---------- o que a tela recebe: nada do que ainda não se sabe ----------
export function mostra(e, T, rot, fim) {
  const D = T.rede; return { escolhe: !!D.escolhe && !fim, atual: T.etapa || 0, abriu: D.abriu, agora: D.agora || [], l: Object.keys(D.est).map(Number).map((k, i) => {
    const c = e.etapas[k], p = D.pausa[k], aqui = T.etapa === k, cid = aqui ? T.cid : p ? p.cid : c.rota[0], feito = Math.max(0, c.rota.indexOf(cid)), solto = D.est[k] === 'solto';
    return { k, rot: rot[k - 1], papel: D.papel[k], est: D.est[k], cid, some: D.some[i], sai: D.sai[k] + (T.mais || 0), ...(solto && !fim && { h: cid === T.cid ? 0 : chega(T.t, T.cid, cid) - T.t, dura: dura(c, T.cid, T.t, feito) }), sabe: c.entrega && !p && !aqui ? c.entrega.a : null, mand: (aqui ? T.mandado : p ? p.mandado : T.mands?.[k - 1]) ?? null, ...(fim && { q: c.culpado }) };
  }) };
}
// ---------- telas ----------
const NUM = ['', 'uma', 'duas', 'três', 'quatro'];
export function pagina(v, joga, aberto, filme) {
  const D = v.rede, l = D.l, soltos = l.filter((x) => x.est === 'solto'), ate = Math.max(...soltos.map((x) => x.sai), v.t + 1) - v.t, larg = (h) => `${Math.max(2, Math.min(100, (100 * h) / ate)).toFixed(1)}%`, primeira = l.every((x) => x.est === 'solto') && !aberto;
  return `<div class="redeP" data-novo="rede${soltos.length}${D.atual}"><header><i>🕸️</i><p><b>${primeira ? 'Eles se separaram!' : soltos.length > 1 ? `Ainda há ${NUM[soltos.length]} pessoas na rua` : 'Falta uma pessoa'}</b>${primeira ? um(ABRIU, D.abriu) : 'O relógio não parou para ninguém.'}</p></header>
    ${soltos.length > 1 ? `<p class="miudo">${primeira ? 'Barra clara: o que resta até a pessoa sumir. Escura: o que leva para pegá-la. ' : ''}Por quem você ${primeira ? 'começa' : 'vai agora'}?</p>` : ''}
    <div class="trilhasP">${l.map((x) => { const s = ROT[x.rot], P = PAPEL[x.papel], resta = x.sai - v.t, aperta = x.est === 'solto' && x.dura > resta, eu = x.k === D.atual && !D.escolhe;
    return `<button class="t-${x.est} ${aperta ? 'apertaT' : ''} ${eu ? 'euT' : ''}" data-k="tr${x.k}" ${x.est === 'solto' && joga && !eu ? `data-m="${jm({ trilha: x.k })}"` : 'disabled'}><i class="rotT">${s[0]}</i><span class="txtT"><b>${maiu(quemE(x.rot))}</b>${x.est === 'solto' ? `<small>${P[0]} ${maiu(P[1])}. ${eu ? `Você está atrás desta pessoa, ${noLugar.em(LUGAR[x.cid])}.` : `${maiu(noLugar.em(LUGAR[x.cid], 'b'))}${x.h ? `, a ${x.h} h` : ', bem aqui'}.`}</small><span class="barraTr" aria-hidden="true"><s style="width:${larg(resta)}"></s><u style="width:${larg(x.dura)}"></u></span><small class="contaT"><span>Resta${resta === 1 ? '' : 'm'} <b>${resta} h</b></span><span>Pegar leva <b>${x.dura} h</b></span></small><small>${maiu(SOME[x.some])} ${quando(x.sai)}.${x.mand != null ? ` ✓ Mandado: ${GANGUE[x.mand].nome}.` : ''}</small>` : `<small>${x.est === 'preso' ? '✓ Sob custódia' : '💨 Sumiu do mapa. O nome volta para a lista.'}</small>`}</span></button>`; }).join('')}</div>
    ${primeira && filme ? '<button class="bt claro filmeB" data-a="racha" data-livre="1" data-k="racha">▶ Ver como foi<small>sem som, com legenda</small></button>' : ''}${primeira ? '<p class="dicaT">💡 Faça a conta de trás para a frente: depois da primeira, ainda dá tempo de alcançar a outra? Sempre existe uma ordem que pega todo mundo.</p>' : ''}${aberto ? '<p class="linha"><button class="discreto" data-a="rede" data-k="rede0">Continuar atrás desta pessoa</button></p>' : ''}</div>`;
}
// no alto da tela: quem é quem, e quanto falta para cada um
export const faixa = (v, joga) => { const D = v.rede, l = D.l; return `<button class="bandoR redeR" data-a="rede" data-k="redeF" ${joga && !D.escolhe ? '' : 'disabled'} aria-label="As trilhas do bando">${l.map((x) => `<span class="${x.est === 'preso' ? 'pegoB' : x.est === 'fugiu' ? 'foiB' : x.k === D.atual ? 'alvoB' : ''}">${ROT[x.rot][0]}${x.est === 'solto' ? `<small>${Math.max(0, x.sai - v.t)} h</small>` : ''}</span>`).join('')}<b>Trilhas</b></button>`; };
// alguém sumiu enquanto a pessoa seguia outra trilha: avisa na hora, uma vez
export const adeus = (v) => { const l = v.rede.l.filter((x) => v.rede.agora.includes(x.k)); return l.length ? `💨 ${maiu(l.map((x) => quemE(x.rot)).join(' e '))} sumi${l.length > 1 ? 'ram' : 'u'} do mapa${l.some((x) => x.papel === 'peca') ? ', com a peça' : ''}.` : ''; };
// dois ou três suspeitos ao mesmo tempo: um botão por pessoa
export const abasT = (v, L) => `<nav class="turmaT" role="tablist" aria-label="De quem é a ficha">${v.turma.map((r, p) => `<button role="tab" aria-selected="${(L.alvoT || 0) === p}" data-a="alvoT" data-x="${p}" data-k="at${p}"><i>${ROT[r][0]}</i><span>${maiu(quemE(r))}</span>${v.mands?.[p] != null ? '<u>✓ mandado</u>' : ''}</button>`).join('')}</nav>`;
// o mesmo caso, visto pelo lado de uma das pessoas
export const doAlvo = (v, p = 0) => (!v.turma ? v : { ...v, notas: v.notas.map((n) => (n.vs ? { ...n, v: n.vs[p] } : n)), mandado: v.mands?.[p] ?? null, alvoT: p });
// “quem leva a mala: cabelo ruivo; quem leva o guarda-chuva: careca”
export const curto = (n, rot) => n.vs.map((x, i) => `${ROT[rot[i]][0]} ${x}`).join(', ');
export const fala = (n, rot, dito) => { const l = n.vs.map((x, i) => [rot[i], x]); return new Set(n.vs).size === 1 ? `${maiu(quemE(rot[0]))} e ${l.slice(1).map(([r]) => quemE(r)).join(' e ')} eram iguais nisso: ${ficha(n.a, n.vs[0])}` : l.map(([r, x], i) => `${maiu(quemE(r))}? ${maiu(dito(n.a, x, i))}`).join('. '); };
export const rostos = (v) => v.bando.todos.map((q, i) => { const ok = v.bando.presos.includes(q); return `<figure class="${ok ? '' : 'solto'}">${retrato(GANGUE[q])}<figcaption>${GANGUE[q].nome}<small>${ok ? 'sob custódia' : 'à solta'}</small></figcaption></figure>`; }).join('');
export const frase = (v) => { const n = v.bando.todos.length, k = v.bando.presos.length, grupo = { 2: 'a dupla', 3: 'o trio', 4: 'o quarteto' }[n]; return k === n ? `${maiu(grupo)} inteir${n === 2 ? 'a' : 'o'} atrás das grades` : k ? `${maiu(NUM[k])} de ${NUM[n]}: o resto d${grupo} sumiu do mapa` : `${maiu(grupo)} escapou`; };
