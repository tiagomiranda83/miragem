// Conversa de verdade: o interrogatório de quem foi preso e o “conte de novo”, que pega mentira pela contradição.
// Tudo dentro da lei: a defensora está sempre ao lado, ninguém é obrigado a falar, e ouvir com atenção vale mais do
// que apertar. Errar aqui não custa nada. Chega depois da abertura (`chegaResto`).
import { NOVOS } from './bandos.js?v=9b893730';
import { retrato } from '../cenario.js?v=9b893730';
import { GANGUE } from './caso.js?v=9b893730';
const jm = (m) => JSON.stringify(m).replace(/"/g, '&quot;'), um = (l, n) => l[n % l.length];

// ---------- jeitos de conversar: o que a pessoa diz mostra qual abre a porta ----------
export const JEITOS = {
  elogio: { sinal: '🎩', nome: 'Reconhecer o capricho', frase: 'Aquele plano tinha estilo.',
    pede: ['Ninguém reparou no laço que eu dei na corda. Era um laço duplo!', 'Fiquei três semanas ensaiando. Três! E o jornal escreveu “crime comum”.', 'Os colegas acham que foi sorte. Sorte! Eu desenhei até a sombra.', 'Se ao menos alguém tivesse visto a parte do telhado…', 'Meu bilhete tinha rima. Nem um comentário sobre a rima.', 'Escolhi a música da fuga. Ninguém ouviu, claro.'],
    abre: ['“Você reparou? O laço, a rima, tudo? Sente aí, que eu conto do começo.”', '“Até que enfim, alguém com bom gosto. Anote.”', '“Estilo, sim. Era só o que eu queria ouvir hoje.”'] },
  cafe: { sinal: '☕', nome: 'Oferecer um café', frase: 'Quer um café? E um pão com manteiga?',
    pede: ['Que sala fria. E eu, desde ontem, só com meia bolacha.', 'O meu estômago está falando mais do que eu. Escute só.', 'Vim de um trem, de um barco e de outro trem. Ninguém servia nada.', 'Não durmo desde terça. Isso aí é vapor de xícara?', 'Estou com as mãos geladas. Não é medo, é janeiro.', 'Na minha terra, conversa começa com a chaleira.'],
    abre: ['“Com açúcar. Dois. Bom… onde é que eu estava? Ah, na janela dos fundos.”', '“Faz tempo que ninguém me pergunta se eu quero alguma coisa.”', '“Este pão está bom demais para eu ficar mentindo.”'] },
  prova: { sinal: '📷', nome: 'Mostrar uma prova', frase: 'Esta foto é sua, não é?',
    pede: ['Provem! Vocês não têm nada. Nada!', 'Eu nunca pisei naquela cidade. Nem sei onde fica.', 'Era outra pessoa, de capa parecida. Capa é o que não falta.', 'Quem disse que fui eu? O papagaio? Papagaio não assina.', 'Estava em casa, com gripe. Pode perguntar à gripe.', 'Mostre uma coisa, uma só, e eu paro de rir.'],
    abre: ['“Ah. Essa foto. Bom, saí bem, pelo menos.”', '“Certo, era eu. Mas o chapéu era emprestado.”', '“O papagaio falou, então? Vamos poupar o tempo de todo mundo.”'] },
  silencio: { sinal: '🤫', nome: 'Ficar em silêncio', frase: 'Você puxa a cadeira e espera.',
    pede: ['Não vou dizer nada. Nada sobre a escada, por exemplo. Nem sobre a segunda escada.', 'Falo só o essencial. O essencial é que chovia, e o portão, e o cachorro, e…', 'Minha boca é um túmulo. Um túmulo que gosta de detalhes.', 'Eu não contaria nunca que a chave ficava debaixo do vaso. Ops.', 'Silêncio me dá nervoso. Vocês não vão perguntar nada? Nada mesmo?', 'Quando ficam me olhando assim, eu começo a completar as frases.'],
    abre: ['“…está bem, está bem! Foi pela segunda escada. Digam alguma coisa!”', '“Que silêncio comprido. Dá até para ouvir a minha consciência. Eu conto.”', '“Ninguém nunca me deixou terminar uma história. Então lá vai.”'] },
  piada: { sinal: '😄', nome: 'Contar uma piada', frase: 'Sabe o que o cofre disse para a chave?',
    pede: ['Que caras! Alguém morreu? Foi a graça?', 'Interrogatório é tudo igual. Mesa, lâmpada, gente séria. Bocejo.', 'Aqui ninguém ri? Nem do quadro torto?', 'A última pessoa que me fez perguntas também não ria. Ficou com a testa assim, para sempre.', 'Conheço uma do pinguim que entra no banco. Ninguém quer saber, pelo visto.', 'Se eu tiver de falar com essa cara de velório, prefiro o velório.'],
    abre: ['“‘Você me completa’! Essa eu não conhecia. Está bem, agora é a minha vez: era uma vez um cofre…”', '“Boa. Péssima, mas boa. Com gente assim, dá para conversar.”', '“Ri tanto que esqueci de negar. Pode anotar.”'] },
  casa: { sinal: '💌', nome: 'Perguntar da família', frase: 'Quem está esperando você em casa?',
    pede: ['Minha mãe acha que eu vendo enciclopédia. De porta em porta. Há vinte anos.', 'Hoje é quinta. Quinta tem sopa na casa da minha irmã.', 'Guardei um postal que não tive coragem de mandar. Está amassado.', 'O meu avô consertava relógios. Nunca atrasou um. Já eu…', 'A minha filha perguntou o que eu faço. Falei “viagens”. Ela pediu para ir junto.', 'Não apareço no Natal faz seis anos. Dizem que o bolo continua igual.'],
    abre: ['“Está todo mundo esperando, sim. Vou contar tudo, e depois quero dar um telefonema.”', '“Ela ia gostar de você. Escute, vou facilitar.”', '“A sopa… Está bem. Chega de porta dos fundos.”'] },
};
const TIPOS = Object.keys(JEITOS);
const FECHA = ['“Tenho o direito de ficar em silêncio. É um direito ótimo.”', '“Hum. Errou o tom. Pergunte ao vento.”', '“Isso não funciona comigo. Funcionava com o meu tio.”', '“Vou olhar para aquela parede um pouco.”', '“Próxima pergunta. Ou não.”', '“Doutora Alba, posso não responder? Posso? Obrigado, doutora.”'.replace('Obrigado, doutora', 'Então não respondo')];

// ---------- por que cada pessoa começou, e o que quer fazer agora (na ordem de GANGUE) ----------
export const VIDA = [
  'Ficava invisível até na foto da escola. Agora dá aulas de esconde-esconde num parque.', 'Aprendeu a entrar por janelas porque esquecia a chave de casa. Quer abrir um chaveiro.', 'Abria cofres para ver se havia cartas de amor. Havia sempre dinheiro. Decepção.', 'Tem medo do escuro. Trabalhava à noite para perder o medo. Agora dorme com o abajur aceso, e bem.',
  'Queria ser faroleira. O farol da cidade já foi avisado, e topou.', 'Some quando a conversa fica séria. Hoje ficou até o fim.', 'Teve trezentas perucas porque não gostava da própria cara. Pediu um espelho, sem peruca.', 'Conhece todos os becos porque se perdia em todas as avenidas. Está desenhando um mapa para quem se perde.',
  'Fez pistas falsas para alguém prestar atenção. Alguém prestou.', 'Devolvia o talher dos hotéis pelo correio, limpo. Agora quer devolver o resto.', 'Só saía com neblina, por vergonha. Pediu para a entrevista ser no pátio, no sol.', 'Imitava todas as vozes, menos a sua. Falou dez minutos com ela. É bonita.',
  'Foi professora de geografia. Juntava tesouros para que ninguém os vendesse. Quer uma sala, um mapa e uma turma.', 'Apostou com o irmão que ficaria rico. Perdeu o irmão na aposta. Escreveu para ele hoje.', 'Copiava porque diziam que o original dele não prestava. Fez um desenho só seu. Está na parede da Íris.', 'Ninguém sabia o nome dela na escola. Disse o nome hoje, bem alto. Prometemos não esquecer.',
  'Quis apagar o mundo porque uma vez o apagaram de uma foto. Pediu a foto de volta.', 'Subia em tudo para ver a casa da avó de longe. Vai visitar a avó de perto.', 'Sorria para esconder que não sabia nadar. Começou as aulas na terça.', 'Ficou muda no dia em que riram do seu sotaque. Hoje disse “bom dia”. Que sotaque lindo.',
  'Só queria aparecer. Agora fotografa os outros, e deixa que apareçam.', 'Cabia em malas porque em casa não havia espaço. Quer um quarto com janela.', 'Corria tanto que nunca viu a paisagem. Pediu para voltar de ônibus.', 'Guardava pérolas para a mãe, que preferia uma visita. Marcaram domingo.',
  'Deve dinheiro ao bairro inteiro. Fez uma lista e já riscou o padeiro.', 'Inventava uma vida por dia porque a sua parecia pequena. Está escrevendo um livro, e é ótimo.', 'Fugia de nós porque o pai era marinheiro e partia sempre. Aprendeu um nó que segura barco.', 'Tinha plano para tudo, menos para ser feliz. Escreveu o plano E.',
  'Roubava comida quando criança. Hoje cozinha, e a fila dá a volta no prédio.', 'Desafinou num concurso aos nove anos. Cantou de novo, para nós. Afinou.', 'Vendeu uma ponte três vezes e nunca atravessou nenhuma. Vai trabalhar na construção de uma.', 'Fugia em zigue-zague de uma pergunta. Era: “o que você quer da vida?”. Está pensando.',
  'Esquece metade de tudo desde pequeno. Ganhou uma agenda. Esqueceu a agenda.', 'Chegava em cima da hora porque tinha medo de esperar sozinha. Hoje chegou cedo, e havia gente.', 'Dava troco errado para ver se alguém conferia. Quer ensinar matemática às crianças. De verdade.',
  // quem chegou depois
  'O mágico da cidade não quis uma menina como aprendiz. Ela aprendeu sozinha, e agora ensina meninas.', 'Pintava saídas porque a casa não tinha janela. Está pintando o corredor do hospital.', 'Interrompiam todas as suas frases. Hoje terminou uma. Foi aplaudida.', 'Queria ser guia de museu. Sabia tudo, menos preencher a ficha. Ajudamos com a ficha.',
  'Sabia para que lado fugir, e nunca para que lado ficar. Escolheu um lado: este.', 'Olhava vitrines com o avô, que dizia “um dia”. Quer montar uma, com coisas que se possam tocar.', 'Anotava tudo para um dia devolver. O caderno tem o endereço de cada dono.', 'Perdeu o papel principal aos doze anos. O teatro da cidade precisa de um diretor.',
  'Desfazia o que os outros faziam porque ninguém a chamava para fazer junto. Foi chamada.', 'Andava na contramão atrás do cachorro que fugiu. Achou o cachorro. Estava em casa.', 'Desmontava tudo para entender. Consertou o relógio do Téo. Funcionou por uma hora.', 'Na escola, riam do nome igual dos dois lados. A turma do Vitinho achou o máximo.',
  'Apagava a luz para ninguém ver que chorava. Hoje deixou acesa.', 'Apagou tantos erros que apagou os acertos. Comprou uma caneta.', 'Dizia não porque um dia disse sim e deu errado. Perguntamos se queria um café. “Sim”, ela disse.', 'Era sempre o sétimo de oito irmãos na fila do banho. Trocou de fila e não soube parar.', 'Nunca teve pressa nem motivo. Pediu desculpas com calma, uma por uma. Levou a tarde.',
  ...NOVOS.map((x) => x[9]),
];

// ---------- o interrogatório ----------
export function novaSala(R) { const l = R.mistura(TIPOS).slice(0, 3); return { r: 0, ok: 0, hist: [], q: l.map((k) => ({ k, i: R.ate(60), op: R.mistura([k, ...R.mistura(TIPOS.filter((x) => x !== k)).slice(0, 3)]) })) }; }
export function pergunta(S, id) { // devolve false quando a escolha não existe
  const q = S.q[S.r]; if (!q || !q.op.includes(id)) return false; const certo = id === q.k; if (certo) S.ok++; S.hist.push({ f: um(JEITOS[q.k].pede, q.i), id, certo, r: certo ? um(JEITOS[q.k].abre, q.i) : um(FECHA, q.i + S.r) }); S.r++; return true;
}
export const mostraSala = (S) => ({ r: S.r, ok: S.ok, hist: S.hist, agora: S.q[S.r] ? { f: um(JEITOS[S.q[S.r].k].pede, S.q[S.r].i), op: S.q[S.r].op } : null });
export function paginaSala(S, i, joga) {
  const s = GANGUE[i], fim = !S.agora, u = S.hist.at(-1);
  const defesa = retrato({ cabelo: 'castanho', pele: 1, jeito: 3, roupa: '#35506b' });
  return `<div class="salaI" data-novo="si${S.r}"><header><i>🎙️</i><p><b>A conversa</b>${fim ? (S.ok > 1 ? `${s.nome} contou tudo.` : `${s.nome} preferiu o silêncio. É um direito, e está tudo bem.`) : `${s.nome} está sob custódia e só fala se quiser.`}</p><span class="pontosI" aria-label="Pergunta ${Math.min(3, S.r + 1)} de 3">${[0, 1, 2].map((q) => `<u class="${S.hist[q] ? (S.hist[q].certo ? 'simI' : 'naoI') : q === S.r ? 'jaI' : ''}"></u>`).join('')}</span></header>
    <div class="mesaI"><span class="reuI">${retrato(s, 'busto')}</span><i class="luzI" aria-hidden="true"></i><span class="defI" title="Doutora Alba Serena, defensora">${defesa}<small>Dra. Alba, defensora</small></span></div>
    ${u ? `<p class="disseI ${u.certo ? 'abriuI' : ''}"><small>${JEITOS[u.id].sinal} ${JEITOS[u.id].nome}</small>${u.r}</p>` : ''}
    ${fim ? `${S.ok > 1 ? `<div class="vidaI"><b>O que ficou na ficha</b><p>${VIDA[i]}</p></div>` : ''}${joga ? `<button class="bt grande" data-k="siF" data-m="${jm({ sala: 'fim' })}">Encerrar o caso</button>` : ''}`
      : `<p class="falaI">“${S.agora.f}”</p><div class="opI">${S.agora.op.map((k) => `<button data-k="si${k}" ${joga ? `data-m="${jm({ sala: k })}"` : 'disabled'}><i>${JEITOS[k].sinal}</i><span><b>${JEITOS[k].nome}</b><small>${JEITOS[k].frase}</small></span></button>`).join('')}</div>${joga ? `<p class="saiD"><small>Repare no que a pessoa disse: ela mostra o que falta.</small><button class="discreto" data-k="siS" data-m="${jm({ sala: 'fim' })}">Deixar para lá</button></p>` : ''}`}</div>`;
}

// ---------- conte de novo: quem inventa se contradiz ----------
// [assunto, primeira frase, a que combina, a que não combina]. Duas histórias do mesmo assunto nunca se misturam
const CONTOS = [
  ['hora', 'Cheguei às sete em ponto.', 'Às oito, já fazia uma hora que eu estava aqui.', 'Às oito, eu ainda estava dormindo em casa.'],
  ['gente', 'Não havia mais ninguém comigo.', 'Falei em voz alta, e só a parede ouviu.', 'O colega aqui do lado viu tudo junto comigo.'],
  ['luz', 'Faltou luz a manhã inteira.', 'Tive de acender uma vela.', 'Vi pela televisão ligada ali no canto.'],
  ['porta', 'A porta da frente estava trancada o dia todo.', 'Quem saiu, saiu pelos fundos.', 'A pessoa saiu pela porta da frente, sem esforço.'],
  ['vista', 'Eu estava sem óculos, e sem eles não leio nada.', 'De longe, vi só um borrão de capa.', 'Li até a letra miúda da etiqueta da mala.'],
  ['tempo', 'Chovia forte desde cedo.', 'Entrou todo mundo pingando.', 'Fazia sol, sem uma nuvem, e a calçada estava seca.'],
  ['mala', 'A mala era pequena, de mão.', 'Cabia embaixo da cadeira.', 'Foram precisas três pessoas para erguer a mala.'],
  ['som', 'Foi tudo em silêncio.', 'Dava para ouvir o relógio.', 'A conversa foi aos gritos, por uma hora.'],
  ['lugar', 'Não saí daqui o dia inteiro.', 'Almocei aqui mesmo, no balcão.', 'Eu voltava da feira quando vi.'],
  ['conhece', 'Nunca tinha visto aquela pessoa.', 'Perguntei o nome, e ela inventou um na hora.', 'Fomos da mesma turma na escola. Reconheci logo.'],
  ['hora', 'Era meio-dia em ponto.', 'O sol estava bem no alto.', 'A lua cheia iluminava tudo.'],
  ['subida', 'O elevador está parado há uma semana.', 'A pessoa subiu a pé e chegou bufando.', 'Subimos juntos no elevador, até o quinto.'],
  ['bebida', 'Eu não tomo café, faz mal para mim.', 'Fiquei olhando com a minha xícara de chá.', 'Eu estava no terceiro café quando a vi.'],
  ['gente', 'A rua estava vazia.', 'Dava para contar os pombos.', 'Era tanta gente que perdi a pessoa de vista.'],
  ['telefone', 'Meu telefone está sem bateria desde ontem.', 'Anotei tudo num papel de pão.', 'Liguei na mesma hora para a minha irmã.'],
  ['trabalho', 'Hoje é a minha folga.', 'Só passei para buscar o casaco.', 'Trabalhei sem parar desde as seis.'],
  ['som', 'A pessoa não disse uma palavra.', 'Só apontou com o dedo.', 'Ela me contou a vida inteira.'],
  ['porta', 'Aqui só há uma porta.', 'Entrou e saiu pelo mesmo lugar.', 'Entrou por uma porta e fugiu pela outra.'],
  ['mala', 'Estava de mãos vazias.', 'Abanava as duas mãos para chamar o táxi.', 'Segurava uma mala em cada mão.'],
  ['vista', 'Eu estava de costas o tempo todo.', 'Só ouvi os passos.', 'Olhei bem nos olhos da pessoa.'],
  ['dinheiro', 'A pessoa pagou com a última nota que tinha.', 'Ficou revirando os bolsos vazios.', 'Depois mostrou um maço de notas e comprou mais.'],
  ['bicho', 'O meu cachorro ficou em casa.', 'Senti falta dele para fazer barulho.', 'O meu cachorro latiu para ela, aqui na porta.'],
  ['tempo', 'Fazia um frio de rachar.', 'Eu estava de luvas e cachecol.', 'Estávamos os dois suando, de tanto calor.'],
  ['subida', 'Eu estava no térreo.', 'Vi os pés passarem pela janela da rua.', 'Da janela do décimo andar, vi a pessoa lá embaixo.'],
];
export function novoConto(R, mente) {
  const l = R.mistura(CONTOS), a = l[0], b = l.find((x) => x[0] !== a[0]), erra = mente ? R.ate(2) : -1;
  return { fr: [a[1], b[1], a[erra === 0 ? 3 : 2], b[erra === 1 ? 3 : 2]], par: erra < 0 ? null : [erra, erra + 2] };
}
export const paginaConto = (d, quem, rosto, joga) => `<div class="desafioF contoF" data-novo="conto"><header>${rosto}<p><b>Conte de novo</b>${quem} repete a história. Quem inventa se contradiz.</p></header><p class="vazioR">Alguma frase não pode ser verdade junto com as outras? Toque nela.</p><div class="frasesC">${d.fr.map((x, i) => `<button data-k="ct${i}" ${joga ? `data-m="${jm({ conto: i })}"` : 'disabled'}>“${x}”</button>`).join('')}</div>${joga ? `<button class="bt" data-k="ctN" data-m="${jm({ conto: 'nada' })}">Tudo combina</button>` : ''}</div>`;
