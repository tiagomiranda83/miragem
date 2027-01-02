// Boas maneiras e o jeito de cada lugar: país fechado, frio de doer, sol de rachar, cidade em guerra. Chega depois da abertura.
// Tudo aqui é costume de verdade, contado com respeito: a graça é com quem chega sem saber, nunca com quem mora lá.
import { LUGAR } from './imaginario.js?v=0e29fbf5';
import { fechaF } from '../util.js?v=0e29fbf5';
import { sal } from './falas.js?v=0e29fbf5';

// nome | o que acontece | pergunta | resposta certa | outra | outra | por quê
const T = {
  // ---------- Oriente Médio e Ásia Central ----------
  riade: 'A xícara que dança|Você já tomou três cafezinhos, e o bule está voltando.|Como dizer “chega” sem falar nada?|Balançar a xícara de um lado para o outro|Virar a xícara na cabeça|Fingir que dormiu|Xícara parada quer dizer “mais um”. Balançou, param de servir.',
  dubai: 'A mão que espera|Você vai cumprimentar uma senhora de lenço.|O que é mais educado?|Esperar para ver se ela estende a mão|Dar um abraço apertado|Dar três beijinhos|Muita gente prefere não tocar quem não é da família. Se a mão não vier, leve a sua ao peito.',
  teera: 'O “não precisa” do taxista|O taxista diz: “Não precisa pagar, não vale nada”.|E agora?|Agradecer e insistir em pagar|Sair sem pagar|Pedir o troco|É o taarof, uma gentileza de ida e volta. Ele diz que não precisa, você insiste, e ele aceita.',
  cabul: 'A mão no coração|Você entra numa casa de chá cheia.|Como dizer oi a todos de uma vez?|Pôr a mão direita no coração|Bater na mesa|Assobiar|A mão no peito diz “salaam” a quem está longe e também a quem não se toca.',
  beirute: 'Um, dois ou três?|Uma amiga chega para dar beijo no rosto.|Quantos são por aqui?|Três|Um|Sete|De um lado, do outro e de novo do primeiro. Quem para no segundo deixa um beijo no ar.',
  jerusalem: 'O papelzinho no muro|Muita gente reza diante de um muro antigo, com papeizinhos nas frestas.|O que se faz com os papeizinhos?|Nada: são pedidos, e não se leem|Ler em voz alta|Trocar por figurinha|É lugar de oração. Ombro e joelho cobertos servem para os lugares santos das três religiões.',
  istambul: 'O copinho de chá|O dono da loja de tapetes oferece um chá.|O que isso quer dizer?|Boas-vindas, sem obrigação de comprar|Que você já comprou o tapete|Que a loja vai fechar|Recusar de cara fica feio. Aceite, segure o copo pela borda, que queima, e converse.',
  samarcanda: 'O pão na mesa|Puseram na mesa um pão redondo e enfeitado.|Como ele deve ficar?|Com o desenho para cima|Virado para baixo|Em pé, como roda|Pão de cabeça para baixo é falta de respeito. E se parte com a mão, não com a faca.',
  tbilisi: 'O dono do brinde|No jantar, um senhor se levanta e começa um discurso.|Quem é ele?|O tamada, que conduz os brindes|O dono da conta|O irmão do garçom|Ele brinda à paz, aos avós, aos amigos, às crianças. Vale suco, mas não vale beber antes dele.',
  // ---------- Ásia ----------
  pyongyang: 'A foto da estátua|O guia deixa fotografar a estátua de um líder do país.|Como se enquadra?|A estátua inteira, dos pés à cabeça|Só os sapatos|Imitando a pose ao lado|Aqui, cortar a estátua na foto ou brincar com ela é falta grave. E só se fotografa quando o guia deixa.',
  toquio: 'O troco que voltou correndo|Você deixou gorjeta na mesa, e a garçonete vem correndo atrás de você.|Por quê?|Para devolver o dinheiro esquecido|Para pedir mais|Para dobrar a nota direito|No Japão não se dá gorjeta. Servir bem já está na conta.',
  quioto: 'O degrau da entrada|Na entrada da casa há um degrau e uma fila de chinelos.|O que vem primeiro?|Tirar os sapatos|Subir na ponta dos pés|Calçar o chinelo por cima do sapato|Sapato não passa da entrada. No tatame, nem chinelo: só meia. Confira se não está furada.',
  seul: 'Com as duas mãos|Uma senhora bem idosa lhe entrega um presente.|Como receber?|Com as duas mãos e a cabeça baixa|Com uma só, rapidinho|Pedindo para pôr no chão|Duas mãos mostram respeito. À mesa, quem tem mais idade começa a comer.',
  pequim: 'Os palitinhos|O arroz chegou, e você quer descansar os palitinhos.|Onde eles não podem ficar?|Espetados em pé no arroz|No descanso, ao lado|Deitados na beira do prato|Em pé no arroz, lembram o incenso dos funerais. Ninguém briga, mas a mesa inteira repara.',
  hongkong: 'Os dedos na mesa|Enchem a sua xícara de chá, e você está de boca cheia.|Como agradecer?|Batendo dois dedos na mesa|Batendo o pé|Com um assobio|Contam que um imperador, disfarçado, serviu chá aos criados. Como não podiam se ajoelhar, ajoelharam os dedos.',
  taipe: 'O metrô que brilha|Você vai entrar no metrô com um chá de bolinhas.|Pode beber lá dentro?|Nem água: só depois de sair|Só se dividir|Só de canudo|Comer ou beber no metrô dá multa. Por isso o chão parece de hospital.',
  ulanbator: 'A porta da tenda|A porta da tenda redonda é baixinha e tem uma soleira de madeira.|Como se entra?|Por cima, sem pisar na soleira|Pisando com força, para dar sorte|De costas|Pisar na soleira é como pisar no pescoço do dono, dizem. E ninguém quer isso antes do chá.',
  lhasa: 'O lenço branco|Alguém estende a você um lenço branco comprido.|O que é?|Um presente de boas-vindas|Um guardanapo|Um pedido de trégua|É a khata. Recebe-se com as duas mãos e a cabeça baixa.',
  katmandu: 'A volta certa|Todos andam em volta de uma cúpula branca com olhos pintados.|Para que lado?|No sentido do relógio|Ao contrário, para ver os rostos|Em zigue-zague|As rodas de oração também giram assim. Quem vai ao contrário dá de cara com todo mundo.',
  kochi: 'A mão do almoço|O almoço chega numa folha de bananeira, sem talher.|Com que mão se come?|Com a direita|Com a esquerda|Com as duas, para render|A direita é a da comida e a de entregar presentes. A esquerda descansa no colo.',
  amritsar: 'Cabeça e pés|Você vai almoçar de graça no templo dourado.|O que é preciso?|Cobrir a cabeça e tirar os sapatos|Pagar na entrada|Levar o próprio prato|Vale para todo mundo, e há lenço na porta. Depois, quem quer ajuda a lavar a louça.',
  bangkok: 'Os pés e o altar|Você se senta no chão, de frente para um altar.|Para onde vão os pés?|Para trás ou para o lado|Esticados para o altar|Para cima|Os pés são a parte menos nobre do corpo, e a cabeça, a mais. Não se aponta um nem se toca na outra.',
  hanoi: 'O rio de motos|Passam cem motos por minuto, e não há semáforo.|Como os moradores atravessam?|Devagar, no mesmo passo, sem voltar|Correndo|Esperando acabar|As motos desviam de quem anda com calma. Visita vai de mão dada com alguém daqui.',
  luangprabang: 'A fila do amanhecer|Os monges passam em silêncio, recebendo arroz.|Como assistir?|De longe, em silêncio e sem flash|No meio da fila|Pedindo autógrafo|Não é espetáculo, é oração. Quem quer participar se ajoelha e oferece arroz.',
  bagan: 'O chão do templo|Você vai entrar num templo de mil anos.|O que fica na porta?|Os sapatos e as meias|Só o chapéu|Só a mochila|Descalço de verdade. Ao meio-dia a pedra ferve, e o segredo é ir cedo.',
  kualalumpur: 'Aquele prédio ali|Você quer apontar um prédio.|Com o que se aponta?|Com o polegar da mão direita|Com o dedo indicador|Com o pé|Indicador parece bronca, e pé é pior ainda. O polegar resolve com elegância.',
  singapura: 'A loja sem chiclete|Você procura chiclete no mercado e não acha.|Por quê?|A venda é proibida desde 1992|Acabou ontem|Só vendem de noite|Grudavam chiclete na porta do metrô. Hoje, só o de tratar os dentes, na farmácia.',
  manila: 'A bênção|A avó do seu amigo estende a mão.|O que se faz?|Encostar a testa nas costas da mão dela|Bater na palma|Ler a sorte|É o “mano po”. Esse “po” é uma palavrinha de respeito e cabe em quase toda frase.',
  bali: 'A cestinha no chão|Há uma cestinha com flores e arroz no meio da calçada.|O que fazer?|Desviar, sem pisar|Levar de lembrança|Pôr na mesa do café|São oferendas, feitas todo dia. Pisar sem querer acontece. Por querer, é feio.',
  // ---------- Oceania e Antártida ----------
  apia: 'O toque da concha|No fim da tarde alguém sopra uma concha, e a aldeia para.|O que fazer?|Parar também, em silêncio|Sair correndo|Soprar de volta|É o sa, a hora da oração em casa. Uns vinte minutos depois, a vida volta.',
  suva: 'A cuia de kava|Passam a você uma cuia de kava, a bebida de raiz dos adultos.|Como é o ritual?|Uma palma, beber tudo e três palmas|Beber e fazer careta|Passar adiante sem olhar|Antes se diz “bula!”, que é “vida”. Criança só bate palma, e já está ótimo.',
  rotorua: 'Nariz com nariz|Uma senhora maori chega perto e encosta o nariz no seu.|O que é isso?|Um cumprimento: os dois dividem o ar|Um concurso de não piscar|Ela perdeu os óculos|É o hongi. Quem divide o sopro da vida deixa de ser visita.',
  uluru: 'A rocha sagrada|Você chega ao pé da grande rocha vermelha.|O que os donos da terra pedem?|Dar a volta a pé, sem subir|Subir correndo|Levar uma pedrinha|O povo Anangu pediu por décadas, e desde 2019 ninguém sobe. Muita gente até devolve, pelo correio, a pedrinha que levou.',
  nukualofa: 'Domingo no reino|Você planejou compras, mergulho e futebol para o domingo.|O que dá para fazer?|Quase nada: a lei manda descansar|Tudo, e com desconto|Só o futebol|É dia de igreja, almoço de família e sono. O comércio abre na segunda.',
  borabora: 'A flor na orelha|Deram a você uma flor branca para pôr na orelha.|O que diz a orelha esquerda?|Que o coração está ocupado|Que você é canhoto|Que está ouvindo mal|Esquerda, o lado do coração: comprometido. Direita: disponível. Escolha com calma.',
  ferraz: 'A vez do pinguim|Um pinguim vem andando pela trilha, na sua direção.|Quem passa primeiro?|O pinguim, e você fica a cinco metros|Você, que é maior|Vai no cara ou coroa|Não se fecha o caminho de pinguim. Se for ele que chegar perto, sorte sua: fique parado.',
  // ---------- gelo ----------
  yakutsk: 'A maçaneta de ferro|Faz 40 graus abaixo de zero, e a maçaneta é de ferro.|Qual é o segredo?|Nunca pegar sem luva|Encostar a língua|Pegar bem depressa|A pele gruda no metal gelado. Por isso óculos de metal também ficam em casa.',
  longyearbyen: 'Depois da última placa|Você quer passear para lá da última placa da vila.|O que é preciso?|Ir com um guia preparado para urso|Ir de patins|Levar peixe no bolso|Há urso-polar na ilha toda. O melhor passeio é aquele em que o urso nem soube que você foi.',
  reykjavik: 'O banho antes do banho|Você chega à piscina de água quente.|O que é obrigatório antes de entrar?|Tomar uma ducha com sabão|Fazer aquecimento|Cantar o hino|A água quase não leva cloro, então todo mundo entra limpo. Há até cartaz mostrando onde esfregar.',
  // ---------- Europa ----------
  paris: 'A palavra mágica|Você pede o pão direto, e a moça da padaria congela.|O que faltou?|Dizer “bonjour” antes de tudo|Bater palma|Cantar o pedido|Sem “bonjour” não há conversa. De noite, “bonsoir”.',
  roma: 'O café da tarde|São três horas, e você acabou de almoçar.|Qual café não estranha ninguém?|Um espresso no balcão|Um cappuccino duplo|Um balde de café com leite|Cappuccino é de manhã. À tarde ninguém proíbe, mas vão perguntar se você acordou agora.',
  vaticano: 'Ombro de fora|Faz 35 graus, e você vai entrar na basílica.|O que precisa estar coberto?|Ombros e joelhos|Só o nariz|Nada, está calor|Vale para todo mundo. Por isso tanta gente leva um lenço na bolsa.',
  berlim: 'O brinde|Todos erguem o copo e dizem “Prost!”.|O que não pode faltar?|Olhar nos olhos de quem brinda|Fechar os olhos|Olhar o fundo do copo|Brindar sem olhar nos olhos dá azar, dizem. Com suco também vale.',
  sofia: 'A cabeça ao contrário|Você pergunta se a loja está aberta, e o moço balança a cabeça de um lado para o outro.|E aí?|Está aberta: aquilo foi um “sim”|Está fechada|Ele está com torcicolo|Aqui, de um lado para o outro é “sim”, e para cima é “não”. Na dúvida, ouça: “da” é sim.',
  madri: 'A mesa vazia|São sete e meia da noite, e o restaurante está vazio.|O que houve?|Ainda é cedo: janta-se às nove ou dez|A comida é ruim|É feriado|Sete e meia é hora de lanche. Às dez, não vai haver mesa.',
  londres: 'A escada rolante|Você está parado do lado esquerdo da escada rolante do metrô.|O que vão dizer?|“Com licença”: parado é à direita|“Que postura bonita!”|“Feliz aniversário!”|Direita para quem descansa, esquerda para quem tem pressa. É a regra mais séria da cidade.',
  lisboa: 'O pão que apareceu|Você se senta, e chegam pão, queijo e azeitona sem ninguém pedir.|É de graça?|Não: paga-se o que comer|Sim, é presente|Sim, se cantar um fado|É o couvert. Não quer? É só dizer, e ele volta para a cozinha sem mágoa.',
  amsterda: 'A faixa vermelha|Você para numa faixa vermelha para olhar o mapa.|O que você ouve?|A campainha de vinte bicicletas|Aplausos|Um trem|A faixa vermelha é das bicicletas. Mapa se olha na calçada.',
  atenas: 'Cinco cafés|Você quer mostrar o número cinco ao garçom.|O que é melhor evitar?|A palma aberta virada para ele|Contar nos dedos, um a um|Dizer “pente”|Palma aberta na cara de alguém é a moutza, um xingamento antigo. Vire a mão, e são só cinco cafés.',
  moscou: 'Onze rosas|Você vai levar flores a uma amiga.|Quantas?|Um número ímpar|Um número par|Tanto faz, se forem vermelhas|Número par é de funeral. A florista confere para você, e com cara séria.',
  varsovia: 'A mão na porta|O dono da casa abre a porta, e a sua mão já vai estendida.|O que ele espera?|Que você entre primeiro|Um aperto por cima da soleira|Um tapinha no teto|Cumprimentar por cima da soleira dá azar. Entre, e aí, sim, aperte a mão.',
  helsinque: 'O convite quente|Convidaram você para a sauna.|O que isso quer dizer?|Amizade: é convite de honra|Que você precisa de banho|Que faltou luz|Na sauna não se fala de trabalho nem de briga. Fala-se pouco, aliás, e todo mundo sai amigo.',
  lucerna: 'Domingo, silêncio|É domingo, e você resolve furar a parede para um quadro.|O que o vizinho vai achar?|Ruim: domingo é dia de silêncio|Ótimo, vem ajudar|Nem vai ouvir|Nada de furadeira nem de cortar grama. Em muito lugar, nem de jogar vidro no lixo, que tilinta.',
  dublin: 'Ao descer do ônibus|O ônibus parou no seu ponto.|O que quase todo mundo diz ao descer?|“Obrigado!” ao motorista|O nome da rua|Nada, e corre|Velho, criança ou apressado: ninguém desce calado. O motorista acena de volta.',
  nicosia: 'A rua com fronteira|No meio da rua de lojas há um posto de controle.|Do que você precisa para seguir?|Do passaporte ou da identidade|De um ingresso|Da senha do dia|Dos dois lados se toma quase o mesmo café. Muda o nome dele, e é melhor não discutir.',
  kiev: 'A sirene|Toca a sirene no meio da conversa.|O que as pessoas fazem?|Vão para o abrigo, que pode ser o metrô|Continuam sentadas|Vão olhar do telhado|As estações são bem fundas e têm luz e água. A conversa continua lá embaixo, e o café também.',
  // ---------- África ----------
  marrakech: 'O preço que dança|O vendedor pede um preço alto por um bule.|O que ele espera de você?|Que pechinche, com calma e bom humor|Que pague sem falar|Que vá embora zangado|O primeiro preço é um convite. Só não vale pechinchar e depois não comprar.',
  cairo: 'O prato que enche sozinho|Você limpou o prato, e a dona da casa encheu de novo.|Como dizer que está satisfeito?|Deixando um restinho no prato|Comendo mais depressa|Escondendo o prato|Prato vazio pede mais. Um restinho diz que sobrou, de tão generoso que foi.',
  lalibela: 'O bocado na boca|No almoço, a dona da casa enrola um bocado e leva à sua boca.|O que fazer?|Abrir a boca e aceitar|Pegar com o guardanapo|Dizer que já sabe comer sozinho|É a gursha: quanto maior o bocado, maior o carinho.',
  lagos: 'Primeiro os mais velhos|Na sala há um avô, uma tia e três primos.|Quem se cumprimenta primeiro?|O avô|O primo mais engraçado|Quem está perto da comida|Começa-se por quem tem mais idade, e com calma: a família, a saúde, o trabalho. O assunto vem depois.',
  dacar: 'A tigela de todos|O arroz com peixe vem numa tigela só, para seis pessoas.|Onde você come?|Só na parte à sua frente|No meio, onde está o peixe|Onde ninguém mexeu|Cada um tem a sua fatia imaginária. Quem cuida da casa empurra os melhores pedaços para a visita.',
  agadez: 'Três copos|Um tuaregue serve a você um copinho de chá.|Quantos se tomam?|Três|Um só, correndo|Nove|Cada copo sai mais doce que o anterior. Ir embora antes do terceiro fica feio.',
  nairobi: 'A sacola proibida|Você traz na mala umas sacolas de plástico.|O que acontece no aeroporto?|Elas ficam: são proibidas desde 2017|Ganham um carimbo|Viram brinde|A lei do Quênia contra sacola plástica é das mais duras do mundo. As girafas agradecem.',
  kigali: 'O último sábado|É sábado de manhã, e a cidade inteira está limpando a rua.|O que é isso?|O umuganda, o mutirão de todo mês|Uma aposta perdida|Estão procurando uma chave|No último sábado do mês, das oito às onze, todo mundo ajuda. Presidente também pega na pá.',
  zanzibar: 'Ô de casa!|Você chega a uma casa de porta aberta.|O que se diz antes de entrar?|“Hodi!”, e se espera o “karibu!”|Nada, vai entrando|O nome completo|“Karibu” quer dizer “bem-vindo”. Só depois dele se passa da porta.',
  kinshasa: 'As cores do sapeur|Você vai desfilar com os homens mais elegantes da cidade.|Quantas cores a roupa pode ter?|No máximo três|Pelo menos nove|Nenhuma|É a regra das três cores. E sapeur de verdade é gentil e não briga: amassa o terno.',
  // ---------- Américas ----------
  novayork: 'A conta não é a conta|A conta do restaurante deu 40 dólares.|Quanto se costuma deixar a mais?|De 15 a 20 por cento|Nada|Uma moeda e um sorriso|Lá a gorjeta é boa parte do salário de quem serve.',
  mexico: 'Entre as mesas|Você passa por um restaurante cheio de desconhecidos almoçando.|O que dizer?|“Provecho!”|Nada, de cabeça baixa|O nome de cada prato|Desejar bom apetite a quem não se conhece é normal. Eles respondem “gracias” de boca cheia.',
  havana: 'A fila sem fila|Vinte pessoas esperam o ônibus, espalhadas pela sombra.|Como entrar na fila?|Perguntar “¿El último?” e guardar quem respondeu|Ficar na frente de todos|Começar outra fila|Você vem depois de quem levantou a mão. Todos ficam na sombra, e ninguém fura.',
  buenosaires: 'A roda de mate|Passam a você a cuia de mate.|O que não se faz?|Mexer na bomba|Tomar até fazer barulho|Devolver a cuia a quem serve|Mexer na bomba entope. E “gracias” só se diz quando não se quer mais.',
  cusco: 'O primeiro gole|Antes de beber, seu amigo derrama um pouquinho no chão.|Por quê?|É o gole da Pachamama, a Mãe Terra|Estava quente demais|Ele é desastrado|Nos Andes, a terra bebe primeiro. Depois, quem está em volta.',
  lima: 'Peixe às nove da noite|Você pede ceviche no jantar, e o garçom estranha.|Por quê?|Ceviche é do almoço, com peixe da manhã|Acabou o limão|Ele não gosta de peixe|O peixe chega de madrugada. À noite, dizem, ele já foi dormir.',
  salvador: 'A fitinha|Amarram no seu pulso uma fitinha colorida.|Quantos nós, e para quê?|Três, com um pedido em cada|Um, bem apertado|Nenhum|Não vale cortar: ela tem de arrebentar sozinha. Quem tem pressa faz pedido fácil.',
};
export const COSTUMES = Object.fromEntries(Object.entries(T).map(([id, t]) => { const [nome, g, q, ...r] = t.split('|'); return [id, { id, nome, g, q, op: r.slice(0, 3), p: r[3] }]; }));
export const TODOS = Object.keys(COSTUMES);
// a ordem das respostas muda de caso para caso
const gira = (cid, s) => { const g = sal(cid, s, 'modos') % 6; return [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]][g]; };
export const certo = (cid, s, i) => gira(cid, s)[i] === 0;
// o que vai para a tela: nunca diz qual é a certa antes da hora
export const mostra = (cid, s, r) => { const x = COSTUMES[cid]; return x && { nome: x.nome, g: x.g, q: x.q, op: gira(cid, s).map((k) => x.op[k]), ...(r && { r: r.r, ok: r.ok, p: x.p, boa: x.op[0] }) }; };
export function pagina(m, joga, extra = '') {
  const feito = m.r !== undefined;
  return `<div class="desafioF modoF ${feito ? (m.ok ? 'feitoD' : 'errouD') : ''}"><header><i>🎩</i><p><b>${m.nome}</b>${m.g}</p></header>${feito ? `<p class="porqueM"><b>${m.ok ? 'Isso mesmo!' : `Era: ${fechaF(m.boa.charAt(0).toLowerCase() + m.boa.slice(1))}`}</b> ${m.p}</p>${extra}` : `<p><b>${m.q}</b></p><div class="opD umD">${m.op.map((t, i) => `<button ${joga ? `data-m='{"jeito":${i}}'` : 'disabled'} data-k="jt${i}">${t}</button>`).join('')}</div>`}<p class="linha">${feito ? '' : '<small>Errar não custa nada.</small>'}<button class="${feito ? 'bt' : 'discreto'}" data-a="volta" data-k="volta">${feito ? 'Continuar' : 'Agora não'}</button></p></div>`;
}

// ---------- o jeito do lugar ----------
// graus abaixo de zero, em média, nos três meses mais frios
const FRIO = { yakutsk: 37, oimiakon: 45, longyearbyen: 12, harbin: 17, ulanbator: 20, ferraz: 6 };
const DESERTO = new Set(['riade', 'alula', 'doha', 'dubai', 'agadez', 'tombuctu', 'chinguetti', 'meroe', 'siwa', 'luxor', 'assua', 'asgabate', 'petra', 'swakopmund', 'sinai', 'mascate']);
const VIDEO = new Set(['sana', 'meroe', 'portoprincipe', 'cabul']);
const no = (m, l) => l.includes(m);
// `jl` é { m: mês de 1 a 12, d: dia da semana }, gravado quando o caso começa. `d` é quanto a conversa encurta ou estica, em horas
export function jeitoDe(cid, t, jl) {
  if (!jl) return null; const h = ((t % 24) + 24) % 24;
  if (cid === 'pyongyang') return { k: 'guia', d: 0, s: '🧭', b: 'Visita com guia:', txt: 'só os lugares do programa, e sem mostrar fotos.' };
  if (cid === 'kiev') return { k: 'abrigo', d: 0, s: '🚇', b: 'Há uma guerra:', txt: 'se toca a sirene, a conversa segue no abrigo do metrô.' };
  if (VIDEO.has(cid)) return { k: 'video', d: 0, s: '📱', b: 'Por segurança,', txt: 'aqui os moradores falam com você por vídeo.' };
  if (FRIO[cid] && no(jl.m, cid === 'ferraz' ? [6, 7, 8] : [12, 1, 2])) return { k: 'frio', d: -1, s: '❄️', b: `Uns ${FRIO[cid]} graus negativos:`, txt: 'conversa 1 hora mais curta.' };
  if (DESERTO.has(cid)) {
    const quente = cid === 'swakopmund' ? no(jl.m, [11, 12, 1, 2, 3]) : no(jl.m, [4, 5, 6, 7, 8, 9, 10]);
    if (quente && h >= 12 && h < 16) return { k: 'sol', d: 1, s: '☀️', b: 'Sol do meio-dia:', txt: 'até as 16h, conversa 1 hora mais comprida.' };
    if (h >= 19) return { k: 'fogueira', d: -1, s: '🔥', b: 'Noite no deserto:', txt: 'em volta do fogo a conversa rende. 1 hora a menos.' };
    return { k: 'deserto', d: 0, s: '🏜️', b: 'Cidade de deserto:', txt: quente ? 'das 12h às 16h a conversa demora. Depois das 19h, rende.' : 'depois das 19h, em volta do fogo, a conversa rende mais.' };
  }
  if (cid === 'nukualofa' && jl.d === 0) return { k: 'domingo', d: 0, s: '⛪', b: 'Hoje é domingo:', txt: 'quase tudo fecha por lei. Conversa, só na saída da igreja.' };
  return null;
}
export const deltaDe = (cid, t, jl) => jeitoDe(cid, t, jl)?.d || 0;
export const guiado = (c, cid) => !!(c.jl && cid === 'pyongyang');
// de que modo se conversa ali, quando o lugar manda
export const formatoDaqui = (cid, t, jl) => ({ video: 'zap', abrigo: 'cochicho' })[jeitoDe(cid, t, jl)?.k] || null;
// com guia ao lado, primeiro vem a frase do programa; depois, o que a pessoa viu
const PROGRAMA = ['“Nossa cidade é a mais limpa do mundo”, diz primeiro, olhando para o guia. Depois:', 'O guia confere a folha e acena que pode. Só então:', '“O passeio está dentro do horário”, avisa o guia. E a pessoa conta:', 'Primeiro, duas frases sobre o metrô, decoradas. Em seguida:', 'O guia ajeita o broche e dá um passo para trás. A pessoa aproveita:'];
export const abre = (cid, t, jl, n) => (jeitoDe(cid, t, jl)?.k === 'guia' ? PROGRAMA[n % PROGRAMA.length] : '');
export const faixa = (cid, t, jl) => { const j = jeitoDe(cid, t, jl); return j ? `<p class="jeitoL"><i>${j.s}</i><span><b>${j.b}</b> ${j.txt}</span></p>` : ''; };
// no Caderno do mundo: o que já se aprendeu
export const lista = (car) => { const l = (car.modos || []).filter((id) => COSTUMES[id]); return `<div class="modosA"><p>${l.length ? `${l.length} de ${TODOS.length} boas maneiras aprendidas. Onde você já sabe se portar, a primeira conversa sai 1 hora mais curta.` : 'Nas viagens, às vezes alguém põe você à prova: como se recusa o quarto cafezinho? O que se faz com os sapatos? O que você acertar fica guardado aqui.'}</p>${l.map((id) => `<article><b>${LUGAR[id].nome}</b><span>${COSTUMES[id].nome}</span><p>${COSTUMES[id].p}</p></article>`).join('')}</div>`; };
