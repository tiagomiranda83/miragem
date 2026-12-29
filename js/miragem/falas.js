// Tudo o que se diz no jogo de mais de um jeito. O conteúdo é o mesmo; a forma muda a cada conversa
// e a cada visita. Nada aqui decide coisa alguma: quem quiser conferir uma pista usa `todas`.
const varia = (...fs) => { const f = (x, q = 0) => fs[q % fs.length](x); f.n = fs.length; return f; };
export const todas = (f, x) => Array.from({ length: f.n }, (_, q) => f(x, q));
// número estável a partir de qualquer coisa: a mesma conversa diz sempre a mesma frase
export const sal = (...l) => { let h = 2166136261; for (const x of l.join('|')) h = Math.imul(h ^ x.charCodeAt(0), 16777619) >>> 0; return (h ^ (h >>> 13)) >>> 0; };
const um = (l, n) => l[n % l.length];
const da = (x) => (/^(o|a|os|as) /.test(x) ? `d${x}` : `de ${x}`), para = (x) => x.geo.replace(/^perto/, 'para perto'), maiu = (t) => t[0].toUpperCase() + t.slice(1);

// ---------- para onde a pessoa foi ----------
export const FRASE = {
  moeda: varia((x) => `trocou todo o dinheiro por ${x.moeda}`, (x) => `abriu a carteira e só tinha ${x.moeda}`, (x) => `quis saber quanto custa um almoço em ${x.moeda}`, (x) => `contava ${x.moeda} em voz alta, sem o menor pudor`),
  lingua: varia((x) => `treinava frases em ${x.lingua}`, (x) => `folheava um dicionário de ${x.lingua}`, (x) => `via um filme em ${x.lingua}, sem legenda`, (x) => `cantava baixinho em ${x.lingua}, e desafinava`),
  comida: varia((x) => `não via a hora de provar ${x.comida}`, (x) => `já tinha mesa reservada para comer ${x.comida}`, (x) => `passou a noite sonhando com ${x.comida}`, (x) => `recusou o lanche: estava guardando a fome para ${x.comida}`),
  bandEst: varia((x) => `levava uma bandeirinha ${x.bandEst}`, (x) => `tinha costurado na mochila uma bandeira ${x.bandEst}`, (x) => `desenhou no guardanapo uma bandeira ${x.bandEst}`),
  apelido: varia((x) => `tinha escrito na mão: ${x.apelido}`, (x) => `guardou um cartão-postal que dizia: ${x.apelido}`, (x) => `assinou o livro de visitas assim: ‘a caminho de ${x.apelido}’`),
  festa: varia((x) => `não queria perder ${x.festa}`, (x) => `perguntou se ainda dava tempo de ver ${x.festa}`, (x) => `contou que a viagem era por causa ${da(x.festa)}`),
  marco: varia((x) => `queria ver de perto ${x.marco}`, (x) => `comprou um cartão-postal com ${x.marco}`, (x) => `desenhava no caderno ${x.marco}`, (x) => `já sabia o fundo da próxima foto: ${x.marco}`),
  bandeira: varia((x) => `embarcou num avião com a bandeira ${x.bandeira}`, (x) => `acenava com uma bandeirinha ${x.bandeira}`, (x) => `pintou no rosto uma bandeira ${x.bandeira}`, (x) => `colou na mala um adesivo com a bandeira ${x.bandeira}`),
  geo: varia((x) => `disse que ia ${para(x)}`, (x) => `perguntou como se chega ${x.geo}`, (x) => `estudava no mapa como chegar ${x.geo}`),
  famoso: varia((x) => `não parava de falar ${da(x.famoso)}`, (x) => `lia um livro sobre ${x.famoso}`, (x) => `levava na mala uma foto ${da(x.famoso)}`),
  esporte: varia((x) => `não perderia por nada ${x.esporte}`, (x) => `já tinha ingresso para ${x.esporte}`, (x) => `contava os dias para ver ${x.esporte}`),
  oi: varia((x) => `treinava dizer obrigado assim: ‘${x.oi}’`, (x) => `agradeceu o café com um ‘${x.oi}’`, (x) => `anotou na mão como se agradece por lá: ‘${x.oi}’`),
  giria: varia((x) => `se despediu com um ‘${x.giria}’`, (x) => `atendeu o telefone dizendo ‘${x.giria}’`, (x) => `respondia a tudo com ‘${x.giria}’`),
};
// onde está cada peça, nas cartas
export const ONDE = {
  moeda: varia((x) => `está onde se paga com ${x.moeda}`, (x) => `está num cofre cheio de ${x.moeda}`), lingua: varia((x) => `está onde se fala ${x.lingua}`, (x) => `está com alguém que só fala ${x.lingua}`),
  comida: varia((x) => `está onde o prato da casa é ${x.comida}`, (x) => `está escondida numa cozinha que serve ${x.comida}`), bandEst: varia((x) => `está no estado da bandeira ${x.bandEst}`, (x) => `está guardada debaixo de uma bandeira ${x.bandEst}`),
  apelido: varia((x) => `está na cidade que chamam de ${x.apelido}`, (x) => `está num lugar apelidado de ${x.apelido}`), festa: varia((x) => `está onde a tradição é ${x.festa}`, (x) => `está onde o povo passa o ano esperando ${x.festa}`),
  marco: varia((x) => `está perto ${da(x.marco)}`, (x) => `está num quarto com vista para ${x.marco}`), bandeira: varia((x) => `está sob a bandeira ${x.bandeira}`, (x) => `está num prédio com a bandeira ${x.bandeira}`),
  geo: varia((x) => `foi levada ${para(x)}`, (x) => `espera quem souber chegar ${x.geo}`), famoso: varia((x) => `está na terra ${da(x.famoso)}`, (x) => `está numa cidade ligada ao nome ${da(x.famoso)}`),
  esporte: varia((x) => `está onde ninguém perde ${x.esporte}`, (x) => `está onde todo mundo comenta ${x.esporte}`), oi: varia((x) => `está onde se agradece assim: ‘${x.oi}’`, (x) => `está com alguém que agradece dizendo ‘${x.oi}’`),
  giria: varia((x) => `está onde o povo diz ‘${x.giria}’`, (x) => `está com alguém que vive dizendo ‘${x.giria}’`),
};
// o que a testemunha diz da própria cidade: quem mente tropeça aqui
export const FATO = {
  moeda: varia((x) => `Aqui na cidade a gente paga em ${x.moeda}`, (x) => `Aqui o troco sempre vem em ${x.moeda}`, (x) => `Meu salário cai em ${x.moeda}, quando cai`),
  lingua: varia((x) => `Aqui na cidade se fala ${x.lingua}`, (x) => `Aqui até o papagaio fala ${x.lingua}`, (x) => `Na escola daqui a gente aprende ${x.lingua}`),
  comida: varia((x) => `O orgulho da nossa cozinha é ${x.comida}`, (x) => `Domingo, aqui, é dia de ${x.comida}`, (x) => `Ninguém sai desta cidade sem provar ${x.comida}`),
  bandeira: varia((x) => `A nossa bandeira? ${maiu(x.bandeira)}`, (x) => `Olhe a bandeira do país ali no mastro: ${x.bandeira}`), bandEst: varia((x) => `A bandeira do nosso estado é ${x.bandEst}`, (x) => `Olhe a bandeira do estado ali no mastro: ${x.bandEst}`),
  apelido: varia((x) => `Muita gente chama a nossa cidade de ${x.apelido}`, (x) => `Nos cartões-postais daqui escrevem: ${x.apelido}`), festa: varia((x) => `Aqui ninguém perde ${x.festa}`, (x) => `O assunto do ano todo, aqui, é ${x.festa}`),
  brio: varia((x) => x.brio[0]),
};
// ---------- como a pessoa é ----------
const TRACO = {
  cabelo: { ruivo: ['tinha cabelo ruivo', 'o cabelo era ruivo, cor de pôr do sol', 'ajeitou o cabelo ruivo no espelho'], preto: ['tinha cabelo preto', 'o cabelo era preto, da cor da noite', 'ajeitou o cabelo preto no espelho'], loiro: ['tinha cabelo loiro', 'o cabelo era loiro, cor de milho', 'ajeitou o cabelo loiro no espelho'], grisalho: ['tinha cabelo grisalho', 'o cabelo era grisalho, daqueles que já viram muita coisa', 'ajeitou o cabelo grisalho no espelho'] },
  paixao: { violão: ['carregava um violão nas costas', 'afinou um violão bem na minha frente', 'pagou a conta tocando violão'], xadrez: ['resolvia um problema de xadrez no guardanapo', 'jogava xadrez dos dois lados do tabuleiro, e perdia', 'levava um tabuleiro de xadrez debaixo do braço'], surfe: ['perguntou se dava para surfar por perto', 'passava parafina numa prancha de surfe', 'olhava qualquer poça como quem pensa em surfar'], astronomia: ['apontava as constelações pelo nome', 'montou um telescópio na calçada', 'ficou de olho no céu, contando estrelas'] },
  veiculo: { moto: ['chegou de moto', 'deixou a moto na calçada', 'entrou de capacete e chave de moto na mão'], balão: ['desceu de um balão', 'estacionou um balão no telhado, e ninguém multou', 'reclamou do vento: tinha vindo de balão'], patins: ['veio de patins', 'entrou de patins e só parou na parede', 'não tirou os patins nem para sentar'], conversível: ['estacionou um conversível', 'chegou num conversível, com o cabelo em pé', 'pediu para vigiar o conversível lá fora'] },
  gosto: { pimenta: ['pôs pimenta até na sobremesa', 'pediu mais pimenta, e depois mais', 'levava um vidrinho de pimenta no bolso'], sorvete: ['pediu três bolas de sorvete', 'tomou sorvete no frio, sem piscar', 'deixou cair sorvete no mapa'], café: ['tomou cinco cafés seguidos', 'pediu café, e outro, e outro', 'perguntou onde fica o melhor café, já com um na mão'], manga: ['comprou uma sacola de mangas', 'comia uma manga e se lambuzava com dignidade', 'cheirou todas as mangas antes de escolher uma'] },
  medo: { galinha: ['saiu correndo de uma galinha', 'subiu na cadeira quando viu uma galinha', 'perguntou três vezes se havia galinhas por perto'], palhaço: ['atravessou a rua para fugir de um palhaço', 'se escondeu quando passou um palhaço', 'suou frio diante do cartaz de um palhaço'], elevador: ['subiu doze andares de escada só para não pegar elevador', 'olhou o elevador, engoliu em seco e foi de escada', 'pediu quarto no térreo: tem pavor de elevador'], trovão: ['se escondeu embaixo da mesa quando trovejou', 'tapou os ouvidos no primeiro trovão', 'pulou no colo do garçom por causa de um trovão'] },
  mania: { assobiar: ['assobiava sem parar', 'assobiou a mesma música a tarde toda', 'até para pedir a conta, assobiava'], rimar: ['só falava rimando', 'rimava tudo, até o pedido do almoço', 'respondeu em versos, e rimavam'], 'três relógios': ['conferia a hora em três relógios', 'usava três relógios, cada um com uma hora', 'atrasou-se mesmo com três relógios no braço'], espirrar: ['espirrou onze vezes seguidas', 'espirrava a cada frase', 'espirrou tão forte que apagou a vela'] },
};
export const dizTraco = (a, v, n) => um(TRACO[a][v], n);
// ---------- o jeito de cada testemunha. É só o temperamento: não diz se ela mente ----------
const TEMPERO = [
  ['Rápido, que a fila anda.', 'Só tenho um minuto.', 'Falo andando, pode ser?', 'Vou resumir.'],
  ['Eu não sou de falar, mas…', 'Senta, que a história é boa.', 'Reparei sem querer querendo.', 'Você não ouviu isso de mim.'],
  ['Fale baixo.', 'Mostre o crachá. Certo.', 'Quem quer saber? Ah, é da Agência.', 'Aqui, não. Ali, sim.'],
  ['Hum? Ah, sim, eu vi.', 'Onde eu estava? Lembrei.', 'Espere… Isso, foi hoje.', 'Pensei que você fosse o encanador. Mas vi, sim.'],
  ['Foi uma cena de cinema!', 'Chegou como o vento!', 'Fiquei sem ar!', 'Se eu contar, ninguém acredita!'],
  ['Anotei tudo.', 'Vou ser breve.', 'Vi, sim.', 'Tenho boa memória.'],
];
export const abre = (cid, k, n) => { const t = TEMPERO[sal(cid, k) % TEMPERO.length]; return t[n % t.length]; };
export const PERGUNTA = ['Viu alguém estranho por aqui?', 'Procuro uma pessoa. Tem um minuto?', 'Agência. Posso fazer uma pergunta?', 'Passou alguém com pressa?', 'Boa! Você viu alguém fugindo?', 'Uma pergunta rápida, prometo.'];
// a pergunta feita, do jeito que aparece na conversa
export const FEITA = {
  onde: ['Para onde foi?', 'Você viu para onde foi?', 'Foi para que lado?', 'Sabe para onde ia?'],
  prender: ['Como era essa pessoa?', 'Dá para descrever?', 'Reparou em alguma coisa?', 'O que chamou a sua atenção?'], autenticar: ['Como é a peça verdadeira?', 'Como eu reconheço a verdadeira?'], traidor: ['O que se sabe de quem vazou?', 'Quem anda vazando?'],
};
export const SAUDA = ['Pois não?', 'Diga lá.', 'Em que posso ajudar?', 'Opa. É comigo?', 'Pode perguntar.', 'Hoje estou com tempo.', 'Se for rápido, eu respondo.', 'Veio pelo motivo que eu estou pensando?', 'Aviso logo: ando sem troco.', 'Ainda bem que apareceu alguém para conversar.'];
export const DITO = {
  parecido: ['Parecido, sim!', 'Olhe só… parecido!', 'Parecido. Até demais.', 'De longe, igual. De perto, parecido.'],
  nadaver: ['Nada a ver.', 'Essa pessoa? Nada a ver!', 'Nada a ver, nem no escuro.', 'Nada a ver. Bonita foto, aliás.'],
  confessa: ['Está bem, está bem! Eu inventei tudo.', 'Chega! Não aguento essa cara me olhando. Eu menti.', 'Tudo bem, eu menti. Pagaram o meu almoço.', 'Não me olhe assim! Eu inventei, pronto.'],
  triunfa: ['Eu não disse?', 'Eu sabia.', 'Que feio!', 'Na minha cara?'],
  ofende: ['Eu falei a verdade!', 'Que absurdo!', 'Eu tenho mais o que fazer!', 'Me chamou aqui para isto?'],
  nada: ['Não vi ninguém estranho por aqui. Acho que você está na cidade errada.', 'Por aqui? Ninguém. E olhe que eu reparo.', 'Hoje só passou o carteiro. Acho que não é nesta cidade.', 'Não vi nada. Meu primo também não. Procure em outra cidade.', 'Se passou, foi invisível. Tente outra cidade.', 'Aqui não. Aqui nunca acontece nada, aliás.'],
  cala: ['Vi. Mas não quero confusão.', 'Eu? Vi, e já me arrependi de ter visto.', 'Falar eu falo. Agora, não. Aqui, não.', 'Prometi ficar de boca fechada. Prometi mais ou menos.', 'Vi tudo, e justamente por isso não digo nada.', 'Se eu contar, amanhã o meu nome está no jornal.'],
  nadaBusca: ['Não sei de nada disso por aqui.', 'Nunca vi essa peça nesta cidade.', 'Aqui não está. Já perdi coisa parecida, mas não essa.', 'Procurei até no sofá. Aqui não tem.'],
  perto: ['Cuidado! Vi alguém suspeito aqui perto agora mesmo. Está na cidade!', 'Fale baixo: a pessoa que você procura está nesta cidade!', 'Acabou de sair daqui! Não foi longe, está na cidade!', 'Olhe para trás devagar. Não, agora não. Mas está nesta cidade!'],
  peca: ['Era você que vinha buscar? Está aqui, pode levar!', 'Achei que ninguém viria. Tome, cuide bem.', 'Guardei na gaveta das meias. Pronto, é sua!'],
  leilao: ['O leilão é aqui. Entre e escolha.', 'Chegou na hora: o leilão vai começar. Entre e escolha.'],
  dois: ['Vi duas pessoas iguais, uma para cada lado! Não sei qual era a verdadeira.', 'Limpei os óculos e continuavam sendo duas, iguais, uma para cada lado!', 'Eram duas, idênticas! Cada uma foi para um lado, e eu fiquei no meio.'],
  bilhete: ['Deixou cair este bilhete:', 'Isto estava debaixo da xícara:', 'O vento trouxe este papel:', 'Esqueceu isto aqui:'],
  ah: ['Ah, e', 'E mais:', 'Outra coisa:', 'Reparei também que'],
};
export const dito = (k, n) => um(DITO[k], n);
// gente em volta, na roda de conversa. Ninguém aqui sabe de nada
export const PALPITE = ['Também quero falar!', 'É da televisão?', 'A fila é por aqui?', 'Vai sair no jornal?', 'Eu só vim comprar pão.', 'Fala mais alto!', 'Meu cachorro concorda.', 'Que horas são?', 'Posso aparecer na foto?', 'Isso dá recompensa?', 'Perdi meu guarda-chuva.', 'Shh, deixa falar.'];

// ---------- a cidade, a cada visita ----------
// o mesmo fato de cidades.js e imaginario.js, contado de outro jeito
const DE_NOVO = {
  salvador: 'Desde 1873 o Elevador Lacerda poupa pernas: são 72 metros num piscar de olhos.', rio: 'Em 1912 já havia gente pendurada num cabo para ver o Rio do alto: era o bondinho do Pão de Açúcar.', manaus: 'Um rio é escuro, o outro é barrento. O Negro e o Solimões andam juntos por quilômetros e não se misturam.',
  buenosaires: 'Atravessar a avenida Nove de Julho é quase uma viagem: ela é das mais largas do mundo.', cusco: 'Subiu a escada e cansou? É a altitude: Cusco fica a uns 3.400 metros.', mexico: 'Debaixo da Cidade do México há outra cidade: Tenochtitlán, a capital asteca, que ficava numa ilha.',
  novayork: 'Presente grande dá trabalho: a Estátua da Liberdade veio da França em 350 peças.', saofrancisco: 'Vermelha? Não. A cor da Golden Gate se chama laranja internacional, e é de propósito, por causa da neblina.', toronto: 'Por mais de trinta anos, nenhuma torre do mundo olhou a CN Tower de cima.',
  havana: 'O mecânico de Havana faz milagre: carros dos anos 1950 continuam rodando por aqui.', lisboa: 'A Torre de Belém não nasceu para enfeitar: no século XVI, ela vigiava a entrada do Tejo.', barcelona: 'Obra demorada? A da Sagrada Família começou em 1882.',
  paris: 'A Torre Eiffel cresce no verão. São só alguns centímetros: o ferro dilata com o calor.', londres: 'Quem se chama Big Ben é o sino. A torre atende por Elizabeth Tower.', amsterda: 'Conte as bicicletas de Amsterdã, depois os moradores. As bicicletas ganham.',
  roma: 'O Coliseu tinha até cobertura: uma lona contra o sol, para dezenas de milhares de pessoas.', atenas: 'O Partenon está de pé há quase 2.500 anos. Nenhum condomínio chegou perto.', reykjavik: 'Todo gêiser do mundo tem nome islandês: a palavra vem de Geysir, uma fonte daqui.',
  istambul: 'Dá para tomar café na Europa e almoçar na Ásia sem sair de Istambul: é só cruzar o Bósforo.', moscou: 'Quando alguém acorda de um lado da Rússia, do outro já é noite. São onze fusos.', cairo: 'Por mais de 3.800 anos, ninguém construiu nada mais alto do que a Grande Pirâmide.',
  marrakech: 'Muralha avermelhada, casa avermelhada: o apelido só podia ser Cidade Vermelha.', nairobi: 'Em Nairóbi, dá para ver leão, girafa e rinoceronte a poucos quilômetros do centro.', cabo: 'Nuvem sobre a Table Mountain? Os moradores avisam: puseram a toalha na mesa.',
  luanda: 'Se o ritmo parece conhecido, não é à toa: o semba daqui é parente do samba.', dubai: 'O Burj Khalifa tem 828 metros. Limpar aquelas janelas não é para qualquer um.', agra: 'O Taj Mahal troca de roupa três vezes: rosado de manhã, branco à tarde, dourado sob a lua.',
  pequim: 'Junte todos os trechos da Grande Muralha e dá mais de 21 mil quilômetros.', toquio: 'Poucos lugares do planeta juntam tanta gente quanto a Grande Tóquio.', bangkok: 'O nome cerimonial de Bangkok é tão comprido que está entre os maiores do mundo. Cansa ler em voz alta.',
  singapura: 'Singapura quer dizer cidade do leão, em sânscrito.', sydney: 'Alguém contou: são mais de um milhão de azulejos no telhado da Ópera de Sydney.', montevideu: 'A primeira final de Copa do Mundo foi aqui, em 1930, no Centenário.',
  santiago: 'O Chile é um país esticado: mais de 4 mil quilômetros de ponta a ponta e, em média, menos de 200 de largura.', lapaz: 'Aqui o ônibus voa. Em La Paz, muita gente vai trabalhar de teleférico.', cartagena: 'Quem mandou erguer estas muralhas tinha um bom motivo: os piratas.',
  quito: 'As duas primeiras cidades da lista do Patrimônio Mundial, em 1978: Cracóvia e Quito.', assuncao: 'No Paraguai se conversa em guarani na rua, na feira e em casa. O espanhol vem junto.', caracas: 'É na Venezuela que a água cai mais alto: 979 metros no Salto Ángel.',
  saopaulo: 'Mais de 70 metros sem uma coluna no meio: é o vão livre do Masp.', brasilia: 'Do alto, Brasília parece um avião. Pousou em 1960.', recife: 'Para andar pelo centro de Recife, você troca de ilha sem perceber, de ponte em ponte.',
  ouropreto: 'Em 1980, Ouro Preto abriu a lista: foi o primeiro Patrimônio Mundial do Brasil.', belem: 'Ver-o-Peso é nome e instrução: ali se pesava a mercadoria para cobrar o imposto.', foz: 'São cerca de 275 quedas, e dois países dividem o espetáculo.',
  portoalegre: 'Todo fim de tarde tem plateia ao pé da chaminé do Gasômetro, que passa dos 100 metros.', fortaleza: 'Em 1884 o Ceará já tinha acabado com a escravidão. O resto do Brasil levou mais quatro anos.', natal: 'O nome é por causa da data: 25 de dezembro de 1599.',
  saoluis: 'O São Luís do nome era homenagem ao rei da França. E a cidade fica numa ilha.', florianopolis: 'Nenhuma ponte pênsil do Brasil é maior que a Hercílio Luz, de 1926.', curitiba: 'Aquele ponto de ônibus em forma de tubo já foi copiado mundo afora.',
  corumba: 'De asas abertas, o tuiuiú pode ter quase três metros. É o símbolo do Pantanal.', vitoria: 'O jeito de fazer panela de barro em Goiabeiras virou patrimônio cultural do Brasil.', novaorleans: 'Pergunte onde nasceu o jazz. Em Nova Orleans, todo mundo aponta para o chão.',
  panama: 'Navio também anda de elevador: no Canal do Panamá são 26 metros, para cima e para baixo.', sanjose: 'Desde 1948 a Costa Rica vive sem exército.', antigua: 'Na Guatemala, quetzal voa e também paga a conta: é pássaro e é moeda.',
  kingston: 'Sem um floco de neve no país, a Jamaica montou um time de trenó e foi aos Jogos de Inverno.', santodomingo: 'Entre as cidades permanentes fundadas por europeus nas Américas, Santo Domingo foi a primeira.', nassau: 'No começo do século XVIII, quem mandava em Nassau eram os piratas.',
  veneza: 'No centro de Veneza não passa carro. Passam barcos, e mais de 400 pontes por cima deles.', berlim: '9 de novembro de 1989: a noite em que o Muro caiu.', viena: 'A lista de moradores ilustres de Viena parece um concerto: Mozart, Beethoven, Schubert.',
  praga: 'Robô é palavra de teatro: estreou numa peça tcheca de 1920.', estocolmo: 'O Vasa era tão imponente que afundou na estreia, em 1628. Levou 333 anos para voltar à tona.', cracovia: 'Toda hora cheia, o trompetista da igreja toca e para no meio. De propósito.',
  dublin: 'Outros países escolhem leão ou águia. A Irlanda escolheu uma harpa.', lagos: 'Filme atrás de filme: por ano, Nollywood lança mais do que Hollywood.', acra: 'Em 1957, Gana abriu caminho: foi dos primeiros países africanos ao sul do Saara a conquistar a independência.',
  dacar: 'Goreia, a ilha em frente, guarda a memória dos africanos que dali foram levados à força.', lalibela: 'Na Etiópia o ano tem treze meses, e o calendário está uns sete anos atrás do nosso.', zanzibar: 'Se cheira a cravo, há motivo: a ilha já foi a maior produtora do mundo.',
  antananarivo: 'Quer ver lêmure solto na natureza? Só em Madagascar e nas ilhas vizinhas.', maputo: 'Há quem perca o trem de tanto olhar: a estação daqui já foi eleita uma das mais bonitas do mundo.', tombuctu: 'No meio do deserto, uma biblioteca: centenas de milhares de manuscritos antigos passaram por Tombuctu.',
  seul: 'No século XV, um rei achou que todo mundo devia saber ler e criou um alfabeto. É o coreano.', hanoi: 'Os bonecos de Hanói dançam em cima da água, e ninguém vê quem os segura.', angkor: 'Nenhum monumento religioso do mundo é maior que Angkor Wat.',
  katmandu: 'Há catorze montanhas com mais de 8 mil metros. Oito ficam no Nepal.', petra: 'O que se vê de Petra é só um pedaço: o resto continua debaixo da areia.', samarcanda: 'Sem computador, no século XV, um rei astrônomo daqui mediu o ano e errou por menos de um minuto.',
  bali: 'Uma vez por ano, no Dia do Silêncio, nem avião pousa em Bali.', auckland: 'Mulher votando? Em 1893, a Nova Zelândia foi o primeiro país a dizer que sim.', portobruma: 'Aqui se anda de ouvido: cada rua tem um sino, para ninguém se perder na neblina.',
  ninhoalto: 'Sete torres, nenhuma reta. Dizem que é de propósito, e quem diz está meio inclinado.', santelmo: '“Encontro você na sombra das três.” Em Santelmo isso é um endereço.', mirapasso: 'O portão não tem muro. Mesmo assim, todo mundo espera ele abrir.', selene: 'Em Selene, criança aprende primeiro as constelações. O alfabeto vem depois.', altavigia: 'A balança de pedra de Altavigia nunca pendeu para lado nenhum. Já tentaram.',
};
const SABIA = ['Você sabia?', 'Anote esta:', 'Coisa que ninguém perguntou:', 'Do caderno da Íris:', 'Para contar no almoço:'];
const VOLTA = ['De volta!', 'Olha quem voltou.', 'Já conhecem você por aqui.', 'Outra vez por estas ruas.', 'O pessoal da banca já dá bom-dia.', 'Você já tem até lugar preferido aqui.'];
const HORA = [
  [5, ['A cidade dorme. Só o padeiro e você estão de pé.', 'Rua vazia. Um gato olha para você como se fosse dono da calçada.', 'Madrugada: até o semáforo parece com sono.']],
  [12, ['Manhã cheia: gente com pressa, café na mão e cadarço solto.', 'As lojas abrem as portas, e alguém varre a calçada devagar.', 'Cheiro de café por toda parte. É difícil investigar assim.']],
  [18, ['A tarde passa sem pressa. Duas senhoras comentam a sua chegada.', 'Sombra disputada, sorvete derretendo, criança correndo.', 'Alguém dorme sentado no banco e finge que está pensando.']],
  [25, ['As luzes se acendem uma a uma. Alguém toca música atrás de uma janela.', 'Noite: os restaurantes enchem, e o seu estômago reclama.', 'As vitrines iluminadas fazem todo mundo parecer suspeito.']],
];
const TEMPO = {
  chuva: ['Chove. Metade da cidade correu para baixo do mesmo toldo.', 'Guarda-chuvas por todo lado. Um deles virou do avesso.'], garoa: ['Garoa fina: molha, mas com educação.', 'Um chuvisco que ninguém respeita, e todo mundo sai molhado.'],
  neve: ['Neva. Alguém fez um boneco de neve com a cara do prefeito.', 'O frio aqui tem opinião. Ande depressa.'], neblina: ['Neblina: a três passos, todo mundo é suspeito.', 'Mal dá para ver a placa da rua. Ótimo dia para fugir.'],
  poeira: ['O vento traz areia. Fale com a boca quase fechada.', 'Areia no sapato, no bolso e no bloco de notas.'], sol: ['Sol forte. Quem é daqui já sabe por qual calçada andar.', 'Dia claro, sombra curta, sorveteiro feliz.'],
  nublado: ['Céu fechado. Todo mundo olha para cima e ninguém trouxe guarda-chuva.', 'Nuvem baixa, luz macia. Bom para foto, ruim para varal.'], limpo: ['Nem uma nuvem. O céu parece recém-lavado.', 'Tempo firme. Até o termômetro tirou folga.'],
};
const aqui = (t) => t.replace(/ lá(?=[ ,.]|$)/, ' aqui');
const OLHAR = {
  famoso: [(c) => `Nome que todo mundo conhece por aqui: ${aqui(c.famoso)}.`, (c) => `Na parede do café há um retrato ${da(aqui(c.famoso))}.`, (c) => `Quem é daqui fala com orgulho ${da(aqui(c.famoso))}.`],
  marco: [(c) => `Da janela do táxi, você vê ${c.marco}.`, (c) => `Turistas fazem fila para fotografar ${c.marco}.`, (c) => `O cartão-postal mais vendido mostra ${c.marco}.`],
  esporte: [(c) => `No rádio, o assunto é ${c.esporte}.`, (c) => `Um cartaz meio rasgado anuncia ${c.esporte}.`, (c) => `Dois amigos discutem no balcão por causa ${da(c.esporte)}.`],
  oi: [(c) => `Alguém segura a porta para você. Responda com um ‘${c.oi}’.`, (c) => `Aprenda antes de sair: ‘${c.oi}’ é obrigado.`],
  giria: [(c) => `Na esquina, alguém solta um ‘${c.giria}’. Você está mesmo aqui.`, (c) => `‘${c.giria}’, diz o motorista. Você finge que entendeu.`],
  tesouro: [(c) => `No museu, um segurança não tira o olho ${da(c.tesouro)}.`, (c) => `Vitrine nova no museu: ${c.tesouro}. Por enquanto, ninguém levou.`],
};
const FIGURA = { sabia: 1, denovo: 22, famoso: 12, marco: 19, esporte: 10, oi: 11, giria: 25, hora: 14, tempo: 24, tesouro: 3 }; // desenho de arte.js que acompanha
// vez: quantas vezes a pessoa já esteve ali antes. A primeira é sempre o fato da cidade; depois,
// um rodízio. Nada daqui serve de prova contra testemunha: moeda, língua e comida ficam de fora.
const SERIO = ['dacar', 'fortaleza', 'amsterda']; // assuntos que não combinam com piada
export function cartao(c, vez, { hora, tempo, dentro, roubado = '' }) {
  const n = sal(c.id), serio = SERIO.includes(c.id), ordem = ['famoso', 'hora', 'marco', dentro || c.uf ? 'giria' : 'oi', 'tempo', 'esporte', 'tesouro'].filter((k) => (k === 'hora' || k === 'tempo' || c[k]));
  const giro = n % ordem.length, volta = ['sabia', ...ordem.slice(giro), ...ordem.slice(0, giro)]; volta.splice(5, 0, 'denovo'); const k = volta[vez % volta.length], q = Math.floor(vez / volta.length) + n, fato = k === 'sabia' || k === 'denovo';
  const txt = k === 'sabia' ? c.sabia : k === 'tesouro' && c.tesouro === roubado ? 'No museu, uma vitrine vazia e um segurança muito sem graça.' : k === 'denovo' ? DE_NOVO[c.id] || c.sabia : k === 'hora' ? um(HORA.find(([h]) => hora < h)[1], q) : k === 'tempo' ? um(TEMPO[tempo] || TEMPO.limpo, q) : serio && k === 'famoso' ? OLHAR.famoso[0](c) : um(OLHAR[k], q)(c);
  return { k, fig: FIGURA[k], titulo: fato ? (vez && !serio ? um(SABIA, q) : SABIA[0]) : vez % 2 ? um(VOLTA, vez + n) : '', txt };
}
// ---------- o que a pessoa está fazendo quando você chega; mesma ordem de LUGARES ----------
const FAZ = [
  ['conta moedas pela terceira vez', 'procura a chave do cofre no bolso', 'carimba papéis com raiva'], ['carimba livros atrasados', 'pede silêncio para uma mosca', 'cochila atrás de um dicionário'], ['prova o molho e faz careta', 'discute com uma panela', 'corta cebola e jura que não é choro'], ['explica um quadro para ninguém', 'limpa o nariz de uma estátua', 'conta visitantes: um, você'],
  ['pesa uma mala que late', 'procura o voo que já saiu', 'lê um passaporte ao contrário'], ['dá um nó que nem ele desfaz', 'conversa com uma gaivota', 'pinta o nome de um barco, com erro'], ['toca a campainha para testar', 'guarda uma mala sem dono', 'finge que há quartos com vista'], ['anuncia promoção de um item só', 'empilha laranjas até caírem', 'negocia com um papagaio'],
  ['limpa o apito com carinho', 'acerta o relógio pela barriga', 'acena para um trem que não vem'], ['rasga ingressos com elegância', 'ensaia aplausos', 'procura o ator que sumiu'], ['apita sem motivo', 'enche bolas até ficar tonta', 'desenha uma tática com tampinhas'], ['prova um sabor novo e se arrepende', 'espanta pombos com a colher', 'toca o sininho do carrinho'],
  ['grita “ação!” para um cachorro', 'refaz a mesma cena pela nona vez', 'briga com o tripé'], ['escolhe o tomate mais bonito', 'espanta uma abelha com uma alface', 'dá uma prova de queijo a quem passa'], ['tira pão do forno e queima o dedo', 'dá forma de jacaré a uma rosca', 'tem farinha até na orelha'], ['corrige provas e suspira', 'apaga o quadro com a manga', 'procura o giz que está na orelha'],
  ['fala ao vivo e pede silêncio com a mão', 'tosse com o microfone aberto', 'dedica uma música a si mesmo'], ['afia a tesoura e a língua', 'varre cabelo de três cores', 'corta sem olhar, contando um caso'], ['lambe selos com concentração', 'procura a rua que mudou de nome', 'separa amor de um lado, conta do outro'], ['entrega um mapa ao contrário', 'indica a todos o mesmo lugar', 'arruma folhetos por cor'],
  ['faz conta com os dedos', 'segura uma nota contra a luz', 'troca moedas olhando o relógio'], ['ajeita a bandeira pela décima vez', 'procura uma caneta que funcione', 'carimba a própria mão'], ['esconde o final de um livro', 'lê em pé, de costas para o caixa', 'arruma a vitrine por cor de capa'], ['conta os abdominais dos outros', 'levanta peso e finge que é leve', 'procura o par de um tênis'],
  ['conversa com as roseiras', 'rega o sapato sem querer', 'poda um arbusto em forma de pato'], ['dorme de boné no rosto', 'limpa o retrovisor com o cotovelo', 'conta um caso, e o taxímetro roda'], ['lustra a lente do farol', 'anota navios num caderno velho', 'responde ao apito de um barco'], ['procura chinelos perdidos', 'olha o mar sem piscar', 'enche uma boia até perder o fôlego'],
  ['confere cordas e nós', 'aponta uma nuvem que parece peixe', 'gira a manivela do bondinho'], ['dá água a um camelo teimoso', 'lê o caminho nas estrelas', 'sacode areia do turbante'], ['imita um pássaro, e ele responde', 'segue pegadas de um bicho pequeno', 'anota árvores num caderno molhado'],
];
export const faz = (k, n) => um(FAZ[k], n);
