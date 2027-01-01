// O caderno do mundo: o que aconteceu em cada cidade, como se fala por lá e os roubos famosos de cada canto.
// Tudo de verdade (menos os seis países inventados): quem joga aprende sem perceber. Chega depois da abertura.
import { lista as listaM } from './costumes.js?v=6a2f96e8';
import { semSom } from './ajustes.js?v=6a2f96e8';
import { NOVAS } from '../dados/novas.js?v=6a2f96e8';
import { sal } from './falas.js?v=6a2f96e8';
import { LUGAR, noLugar } from './imaginario.js?v=6a2f96e8';

// ---------- história: [quando, o que houve]. Nunca cita o nome da cidade, porque também serve para pegar mentira ----------
export const HIST = {
  salvador: [['1549', 'Tomé de Sousa fundou a primeira capital do Brasil'], ['1798', 'alfaiates e soldados pediram igualdade na Revolta dos Búzios'], ['1823', 'as últimas tropas portuguesas foram embora, num 2 de julho'], ['1835', 'africanos muçulmanos se levantaram na Revolta dos Malês']],
  rio: [['1808', 'a família real portuguesa chegou e mudou a vida da cidade'], ['1904', 'o povo se revoltou contra a vacina obrigatória'], ['1931', 'inauguraram o Cristo Redentor']],
  manaus: [['1669', 'ergueram o forte que deu origem à cidade'], ['1896', 'abriram o Teatro Amazonas com o dinheiro da borracha'], ['1967', 'criaram a Zona Franca']],
  buenosaires: [['1810', 'uma reunião na praça começou a Revolução de Maio'], ['1913', 'correu o primeiro metrô da América Latina'], ['1977', 'as Mães da Praça de Maio começaram a marchar']],
  cusco: [['1533', 'os espanhóis tomaram a capital dos incas'], ['1650', 'um terremoto derrubou a cidade, e os muros incas ficaram de pé'], ['1911', 'Hiram Bingham saiu daqui e mostrou Machu Picchu ao mundo']],
  mexico: [['1325', 'os astecas fundaram Tenochtitlán numa ilha do lago'], ['1968', 'os Jogos Olímpicos chegaram pela primeira vez à América Latina'], ['1978', 'eletricistas que cavavam a rua deram com o Templo Maior dos astecas']],
  novayork: [['1886', 'inauguraram a Estátua da Liberdade, presente da França'], ['1904', 'abriu o metrô, e a passagem custava cinco centavos'], ['1931', 'terminaram o Empire State em pouco mais de um ano']],
  saofrancisco: [['1849', 'a corrida do ouro multiplicou a cidade em poucos meses'], ['1906', 'um terremoto e dias de fogo destruíram quase tudo'], ['1937', 'abriram a ponte Golden Gate']],
  toronto: [['1904', 'um incêndio destruiu mais de cem prédios do centro'], ['1921', 'Banting e Best isolaram a insulina numa universidade daqui'], ['1976', 'terminaram uma torre que foi a mais alta do mundo por mais de trinta anos']],
  havana: [['1519', 'os espanhóis fundaram a vila junto a este porto'], ['1762', 'os ingleses tomaram a cidade e a devolveram no ano seguinte'], ['1929', 'abriram um Capitólio com um diamante no chão']],
  lisboa: [['1497', 'Vasco da Gama partiu daqui para a Índia'], ['1755', 'um terremoto, um maremoto e um incêndio vieram no mesmo dia'], ['1974', 'cravos nos canos dos fuzis marcaram o fim de uma ditadura']],
  barcelona: [['1882', 'puseram a primeira pedra da Sagrada Família'], ['1888', 'uma Exposição Universal ocupou o parque da Ciutadella'], ['1992', 'os Jogos Olímpicos abriram a cidade para o mar']],
  paris: [['1789', 'o povo tomou a Bastilha'], ['1889', 'abriram a Torre Eiffel, que era para durar vinte anos'], ['1895', 'os irmãos Lumière cobraram ingresso pela primeira sessão de cinema']],
  londres: [['1666', 'um incêndio começou numa padaria e queimou por quatro dias'], ['1854', 'o médico John Snow descobriu que a cólera vinha da água de uma bomba'], ['1863', 'correu o primeiro metrô do mundo, a vapor']],
  amsterda: [['1602', 'nasceu uma companhia com ações para qualquer pessoa comprar'], ['1928', 'acenderam pela primeira vez uma pira olímpica'], ['1942', 'Anne Frank começou a escrever o diário']],
  roma: [['80', 'inauguraram o Coliseu com cem dias de jogos'], ['1508', 'Michelangelo começou a pintar o teto da Capela Sistina'], ['1960', 'o etíope Abebe Bikila ganhou a maratona correndo descalço']],
  atenas: [['438 a.C.', 'puseram a estátua de Atena dentro do Partenon'], ['399 a.C.', 'Sócrates foi condenado a beber cicuta'], ['1896', 'os Jogos Olímpicos voltaram, depois de quinze séculos']],
  reykjavik: [['1972', 'Bobby Fischer venceu Boris Spassky no xadrez'], ['1980', 'Vigdís Finnbogadóttir foi a primeira mulher eleita presidente no mundo'], ['1986', 'Reagan e Gorbachev conversaram numa casa branca à beira-mar']],
  istambul: [['330', 'o imperador Constantino fez daqui a nova capital de Roma'], ['537', 'terminaram a Santa Sofia em menos de seis anos'], ['1453', 'os otomanos tomaram a cidade, e acabou o Império Bizantino']],
  moscou: [['1812', 'Napoleão entrou numa cidade vazia e em chamas'], ['1935', 'abriram um metrô com estações que parecem palácios'], ['1980', 'o ursinho Misha, mascote olímpico, foi embora voando em balões']],
  cairo: [['969', 'os fatímidas fundaram a cidade'], ['1902', 'abriram um museu cor-de-rosa para os tesouros dos faraós'], ['1987', 'correu o primeiro metrô da África']],
  marrakech: [['1147', 'os almóadas tomaram a cidade e logo ergueram a Koutoubia'], ['1985', 'a cidade velha de barro vermelho virou patrimônio da humanidade'], ['1994', 'assinaram o acordo que criou a Organização Mundial do Comércio']],
  nairobi: [['1899', 'a cidade nasceu como parada de uma estrada de ferro'], ['1963', 'o Quênia festejou a independência'], ['1972', 'a ONU escolheu esta cidade para cuidar do meio ambiente do planeta']],
  cabo: [['1652', 'holandeses plantaram uma horta para abastecer os navios'], ['1967', 'fizeram o primeiro transplante de coração humano'], ['1990', 'Nelson Mandela discursou horas depois de sair da prisão']],
  luanda: [['1576', 'Paulo Dias de Novais fundou a cidade'], ['1648', 'uma frota vinda do Rio de Janeiro expulsou os holandeses'], ['1975', 'Angola ficou independente à meia-noite']],
  dubai: [['1966', 'acharam petróleo no fundo do mar'], ['1971', 'seis emirados assinaram a união, e um sétimo veio depois'], ['2010', 'abriram o prédio mais alto do mundo']],
  agra: [['1565', 'o imperador Akbar mandou erguer um forte de pedra vermelha'], ['1632', 'começaram o Taj Mahal, um túmulo feito por amor'], ['1983', 'o Taj Mahal virou patrimônio da humanidade']],
  pequim: [['1420', 'ficou pronta a Cidade Proibida'], ['1929', 'acharam perto daqui o crânio de um humano de centenas de milhares de anos'], ['2008', 'os Jogos Olímpicos começaram às oito e oito da noite, por sorte']],
  toquio: [['1603', 'o xogum fez daqui a sede do governo, quando a cidade se chamava Edo'], ['1923', 'um grande terremoto destruiu a cidade'], ['1964', 'o trem-bala estreou nove dias antes dos Jogos Olímpicos']],
  bangkok: [['1782', 'o rei Rama I fez daqui a capital'], ['1939', 'o país deixou de se chamar Sião'], ['1999', 'abriram um trem que passa por cima dos engarrafamentos']],
  singapura: [['1819', 'Stamford Raffles abriu um porto livre de impostos'], ['1942', 'os japoneses desceram a península de bicicleta e tomaram a ilha'], ['1965', 'a cidade virou um país inteiro']],
  sydney: [['1788', 'chegaram os primeiros navios com condenados ingleses'], ['1932', 'abriram a ponte em arco sobre a baía'], ['1973', 'inauguraram a Ópera, dez anos depois do combinado']],
  montevideu: [['1726', 'famílias das Ilhas Canárias vieram povoar a cidade'], ['1930', 'o Uruguai ganhou em casa a primeira Copa do Mundo'], ['1939', 'o navio alemão Graf Spee foi afundado em frente ao porto']],
  santiago: [['1541', 'Pedro de Valdivia fundou a cidade ao pé de um morro'], ['1863', 'depois de um incêndio, os vizinhos criaram os bombeiros voluntários'], ['1962', 'o Brasil ganhou aqui a sua segunda Copa']],
  lapaz: [['1548', 'os espanhóis deram à cidade o nome de Nossa Senhora da Paz'], ['1809', 'um grupo de patriotas se levantou contra a Espanha, num 16 de julho'], ['2014', 'abriram a primeira linha de um transporte que voa: o teleférico']],
  cartagena: [['1533', 'Pedro de Heredia fundou este porto'], ['1741', 'a cidade murada resistiu a uma enorme frota inglesa'], ['1984', 'as muralhas viraram patrimônio da humanidade']],
  quito: [['1736', 'cientistas franceses vieram medir o tamanho da Terra'], ['1809', 'deram o primeiro grito de independência, num 10 de agosto'], ['1978', 'o centro foi um dos primeiros patrimônios da humanidade']],
  assuncao: [['1537', 'ergueram um forte, e em volta dele cresceu a cidade'], ['1580', 'saiu daqui a expedição que fundou Buenos Aires de novo'], ['1811', 'o Paraguai ficou independente numa noite de maio']],
  caracas: [['1567', 'Diego de Losada fundou a cidade'], ['1783', 'nasceu Simón Bolívar'], ['1975', 'um maestro reuniu crianças numa garagem e criou uma rede de orquestras']],
  saopaulo: [['1554', 'jesuítas abriram um colégio no alto de um morro'], ['1917', 'uma greve parou as fábricas da cidade inteira'], ['1922', 'artistas foram vaiados e aplaudidos na Semana de Arte Moderna']],
  brasilia: [['1957', 'Lúcio Costa ganhou o concurso com um desenho em forma de cruz'], ['1960', 'inauguraram a capital, erguida em menos de quatro anos'], ['1987', 'a cidade virou patrimônio da humanidade com só 27 anos']],
  recife: [['1637', 'chegou Maurício de Nassau, com pintores e cientistas'], ['1817', 'uma revolução criou uma república que durou pouco mais de dois meses'], ['1636', 'abriram a primeira sinagoga das Américas']],
  ouropreto: [['1720', 'Filipe dos Santos liderou uma revolta contra o imposto do ouro'], ['1789', 'denunciaram os planos da Inconfidência Mineira'], ['1980', 'foi a primeira cidade do Brasil a virar patrimônio da humanidade']],
  belem: [['1616', 'ergueram um forte de madeira, e dele nasceu a cidade'], ['1793', 'saiu o primeiro Círio de Nazaré'], ['1835', 'os cabanos tomaram o governo da província'], ['2025', 'o mundo se reuniu para conversar sobre o clima']],
  foz: [['1542', 'Cabeza de Vaca viu as cataratas, guiado por guaranis'], ['1916', 'Santos Dumont visitou as cataratas e pediu que virassem parque'], ['1984', 'a usina de Itaipu começou a gerar energia']],
  portoalegre: [['1752', 'chegaram casais vindos dos Açores'], ['1835', 'os farroupilhas tomaram a cidade, num 20 de setembro'], ['1941', 'uma enchente cobriu o centro por semanas']],
  fortaleza: [['1649', 'holandeses ergueram um forte chamado Schoonenborch'], ['1881', 'jangadeiros se recusaram a embarcar pessoas escravizadas'], ['1884', 'o Ceará acabou com a escravidão quatro anos antes do resto do país']],
  natal: [['1598', 'começaram um forte em forma de estrela'], ['1599', 'a cidade foi fundada num 25 de dezembro'], ['1943', 'Vargas e Roosevelt se encontraram aqui, no meio da guerra']],
  saoluis: [['1612', 'franceses fundaram a cidade e deram a ela o nome do rei'], ['1615', 'os portugueses expulsaram os franceses'], ['1997', 'os casarões de azulejo viraram patrimônio da humanidade']],
  florianopolis: [['1748', 'famílias dos Açores começaram a povoar a ilha'], ['1894', 'a cidade mudou de nome'], ['1926', 'abriram a ponte Hercílio Luz']],
  curitiba: [['1693', 'a vila nasceu na terra das araucárias'], ['1972', 'fecharam a rua XV para os carros, e ela virou das pessoas'], ['1974', 'os ônibus ganharam uma pista só deles']],
  corumba: [['1778', 'fundaram uma vila para vigiar o rio Paraguai'], ['1867', 'a cidade foi retomada durante a Guerra do Paraguai'], ['2000', 'o Pantanal virou patrimônio da humanidade']],
  vitoria: [['1551', 'a vila foi fundada numa ilha, para se proteger melhor'], ['1558', 'frei Pedro Palácios chegou e começou o Convento da Penha, do outro lado da baía'], ['1625', 'Maria Ortiz, contam, expulsou holandeses com água fervendo']],
  novaorleans: [['1718', 'franceses fundaram a cidade numa curva do rio Mississippi'], ['1803', 'a França vendeu tudo isto aos Estados Unidos'], ['1901', 'nasceu Louis Armstrong']],
  panama: [['1519', 'os espanhóis fundaram a primeira cidade deles no Pacífico'], ['1671', 'o pirata Henry Morgan saqueou a cidade'], ['1914', 'o primeiro navio atravessou o canal']],
  sanjose: [['1884', 'a cidade acendeu luz elétrica, uma das primeiras das Américas'], ['1897', 'abriram o Teatro Nacional, orgulho da terra do café'], ['1948', 'a Costa Rica acabou com o próprio exército']],
  antigua: [['1543', 'fundaram a cidade entre três vulcões'], ['1773', 'um terremoto obrigou a capital a mudar de lugar'], ['1979', 'as ruínas e as ruas de pedra viraram patrimônio da humanidade']],
  kingston: [['1692', 'a vizinha Port Royal afundou no mar, e quem sobrou fundou esta cidade'], ['1907', 'um terremoto derrubou o centro'], ['1962', 'a Jamaica festejou a independência']],
  santodomingo: [['1538', 'nasceu a primeira universidade das Américas'], ['1586', 'Francis Drake ocupou a cidade e pediu resgate'], ['1990', 'a zona colonial virou patrimônio da humanidade']],
  nassau: [['1695', 'a cidade ganhou o nome de um príncipe holandês'], ['1718', 'um governador chegou para acabar com a república dos piratas'], ['1973', 'as Bahamas ficaram independentes']],
  veneza: [['1271', 'Marco Polo saiu rumo à China, com 17 anos'], ['1637', 'abriu o primeiro teatro de ópera em que qualquer pessoa podia entrar'], ['1797', 'Napoleão pôs fim a mais de mil anos de república']],
  berlim: [['1936', 'Jesse Owens ganhou quatro medalhas de ouro'], ['1961', 'ergueram um muro de um dia para o outro'], ['1989', 'o muro caiu numa noite de novembro']],
  viena: [['1683', 'a cidade resistiu a um cerco otomano'], ['1791', 'Mozart estreou A Flauta Mágica'], ['1824', 'Beethoven, já surdo, estreou a Nona Sinfonia']],
  praga: [['1348', 'fundaram a universidade mais antiga da Europa Central'], ['1410', 'instalaram um relógio que também mostra a lua e o zodíaco'], ['1989', 'uma revolução sem violência ganhou o apelido de Veludo']],
  estocolmo: [['1628', 'o navio Vasa afundou poucos minutos depois de zarpar'], ['1901', 'entregaram os primeiros prêmios Nobel'], ['1974', 'o grupo ABBA, daqui, ganhou o concurso da canção']],
  cracovia: [['1364', 'abriram uma das universidades mais antigas da Europa'], ['1491', 'um estudante chamado Nicolau Copérnico se matriculou'], ['1978', 'o arcebispo da cidade virou o papa João Paulo II']],
  dublin: [['1592', 'fundaram o Trinity College, que guarda um livro de mais de mil anos'], ['1759', 'Arthur Guinness alugou um terreno por nove mil anos'], ['1916', 'um levante na Páscoa pediu a independência']],
  lagos: [['1472', 'navegadores portugueses chegaram a estas lagoas'], ['1960', 'a Nigéria ficou independente, num 1º de outubro'], ['1977', 'um festival reuniu artistas negros de mais de cinquenta países']],
  acra: [['1661', 'os dinamarqueses construíram um castelo à beira-mar'], ['1957', 'Gana ficou independente, e Kwame Nkrumah discursou de madrugada'], ['1961', 'o escritor W. E. B. Du Bois se mudou para cá, aos 93 anos']],
  dacar: [['1444', 'os portugueses chegaram à ilha de Gorée, aqui em frente'], ['1966', 'recebeu o primeiro Festival Mundial de Artes Negras'], ['1978', 'a ilha de Gorée virou patrimônio da humanidade']],
  lalibela: [['Por volta de 1200', 'um rei mandou escavar onze igrejas na rocha'], ['Por volta de 1520', 'um padre português viu as igrejas e achou que ninguém ia acreditar nele'], ['1978', 'as igrejas de pedra foram dos primeiros patrimônios da humanidade']],
  zanzibar: [['1840', 'o sultão de Omã mudou a corte para cá'], ['1896', 'terminou aqui a guerra mais curta da história: menos de uma hora'], ['1946', 'nasceu Freddie Mercury']],
  antananarivo: [['Por volta de 1610', 'um rei ergueu uma fortaleza no alto do morro'], ['1960', 'Madagascar ficou independente, num 26 de junho'], ['1995', 'um incêndio destruiu o palácio da rainha']],
  maputo: [['1898', 'a cidade virou capital de Moçambique'], ['1975', 'Moçambique ficou independente'], ['1976', 'a cidade deixou de se chamar Lourenço Marques']],
  tombuctu: [['1327', 'terminaram a grande mesquita de barro Djinguereber'], ['1828', 'René Caillié voltou vivo e contou à Europa como era a cidade'], ['2012', 'bibliotecários esconderam milhares de manuscritos para salvá-los']],
  seul: [['1394', 'a cidade virou capital do reino de Joseon'], ['1446', 'o rei Sejong publicou um alfabeto fácil de aprender'], ['1988', 'os Jogos Olímpicos abriram com um menino rodando um aro']],
  hanoi: [['1010', 'um rei sonhou com um dragão e fez daqui a capital'], ['1070', 'ergueram o Templo da Literatura'], ['1902', 'terminaram a ponte Long Bien, sobre o rio Vermelho']],
  angkor: [['802', 'Jayavarman II se declarou rei dos reis, e começou o império Khmer'], ['1860', 'o naturalista Henri Mouhot descreveu os templos no meio da mata'], ['1992', 'os templos viraram patrimônio da humanidade']],
  katmandu: [['1934', 'um grande terremoto derrubou torres e templos'], ['1953', 'Hillary e Tenzing voltaram do Everest e foram recebidos em festa'], ['1979', 'os templos deste vale viraram patrimônio da humanidade']],
  petra: [['106', 'os romanos anexaram o reino dos nabateus'], ['1812', 'o viajante Burckhardt chegou disfarçado e reencontrou a cidade'], ['2007', 'a cidade de pedra foi eleita uma das novas sete maravilhas']],
  samarcanda: [['329 a.C.', 'Alexandre, o Grande, tomou a cidade'], ['1370', 'Tamerlão fez daqui a sua capital'], ['1420', 'o príncipe astrônomo Ulugh Beg abriu uma escola na praça Registan']],
  bali: [['1343', 'o império Majapahit conquistou a ilha'], ['1963', 'o vulcão Agung entrou em erupção'], ['2012', 'os canais dos arrozais viraram patrimônio da humanidade']],
  auckland: [['1840', 'a cidade nasceu para ser capital'], ['1865', 'a capital se mudou para Wellington'], ['1959', 'abriram a ponte do porto']],
  portobruma: [['1702', 'construíram um farol no meio da cidade, por engano'], ['1811', 'a neblina entrou e nunca mais saiu'], ['1950', 'proibiram buzinas: ninguém via, e todos se assustavam']],
  santelmo: [['1640', 'plantaram o primeiro sino numa árvore'], ['1777', 'votaram a favor do vento, por unanimidade'], ['1903', 'trocaram o hino por um assobio']],
  selene: [['1600', 'esqueceram de fazer o dia amanhecer, segundo a lenda'], ['1888', 'abriram uma fábrica de lampiões que não apaga'], ['1969', 'mandaram um telegrama de parabéns para a Lua']],
  mirapasso: [['1300', 'um camelo sentou, e fundaram a cidade ali mesmo'], ['1744', 'cobraram pedágio de uma miragem'], ['1920', 'choveu por onze minutos, e fizeram feriado']],
  altavigia: [['1512', 'subiram para ver melhor e nunca mais desceram'], ['1845', 'mediram a escada: 3.012 degraus'], ['1999', 'instalaram o primeiro elevador, que ainda está parado']],
  ninhoalto: [['1580', 'um falcão escolheu o lugar da prefeitura'], ['1833', 'trocaram os sinos por apitos'], ['1977', 'uma nuvem ficou presa na torre por uma semana']],
};
export const quandoH = (q) => (/^\d/.test(q) ? `Em ${q}` : q);
export const dizHist = ([q, f]) => `${quandoH(q)}, ${f}.`;

// ---------- jeito de falar: [expressão, o que quer dizer, jeito de usar] ----------
// e: espanto; o: cumprimento; a: amigo; b: ótimo; c: palavra; d: dito
const FALAS = {
  salvador: ['Oxente|espanto, como “ué!”|e', 'Colé, meu bródi|“e aí, amigo?”|o', 'barril dobrado|situação muito difícil|c', 'massa|muito bom|b', 'De hoje a oito|daqui a uma semana|d'],
  rio: ['mermão|“meu irmão”: amigo|a', 'caô|mentira, conversa fiada|c', 'Já é|“combinado”|d', 'sinistro|impressionante, para o bem ou para o mal|b'],
  manaus: ['maninho|jeito carinhoso de chamar qualquer pessoa|a', 'Telezé|“você está maluco?”|e', 'pitiú|cheiro forte de peixe|c', 'leseira|distração, moleza de calor|c'],
  belem: ['Égua|espanto, alegria ou susto: serve para tudo|e', 'pai d’égua|excelente|b', 'carapanã|pernilongo|c', 'só o filé|muito bom|b'],
  recife: ['Oxe|espanto, primo do oxente|e', 'arretado|muito bom|b', 'mangar|zombar de alguém|c', 'Visse?|“ouviu?”, no fim da frase|d'],
  fortaleza: ['Arre égua|espanto, dos grandes|e', 'macho|amigo, mesmo que você não seja|a', 'botar boneco|fazer confusão|c', 'abirobado|meio doido|c'],
  natal: ['Eita|espanto de bolso|e', 'boy|rapaz, moço|a', 'liso|sem nenhum dinheiro|c'],
  saoluis: ['pequeno|jeito de chamar um amigo, de qualquer tamanho|a', 'Hein-hein|“sim, é isso mesmo”|e', 'triscar|encostar de leve|c'],
  ouropreto: ['Uai|espanto, dúvida ou só companhia para a frase|e', 'trem|qualquer coisa que exista|c', 'sô|“senhor”, já gasto pelo uso|a', 'Nó|espanto: é o começo de “Nossa Senhora”|e'],
  saopaulo: ['meu|amigo, no começo ou no fim da frase|a', 'rolê|passeio sem muito plano|c', 'treta|confusão, briga|c', 'Tá ligado?|“entendeu?”|d'],
  brasilia: ['véi|“velho”: amigo de qualquer idade|a', 'camelo|bicicleta|c', 'baú|ônibus|c', 'tesourinha|a alça que devolve o carro à avenida|c'],
  portoalegre: ['Bah|espanto para tudo|e', 'tchê|amigo|a', 'lagartear|ficar ao sol sem fazer nada|c', 'tri|muito, demais|b'],
  curitiba: ['piá|menino|a', 'vina|salsicha|c', 'penal|estojo de lápis|c'],
  florianopolis: ['Ô, mô quirido|“oh, meu querido”|o', 'istepô|pessoa chata, dito com carinho|c', 'Mofas com a pomba na balaia|“vai esperar sentado”|d'],
  vitoria: ['Iá|espanto capixaba|e', 'pocar|estourar ou arrasar, conforme o dia|c', 'taruíra|lagartixa|c'],
  corumba: ['guri|menino|a', 'tereré|mate gelado, e a conversa em volta dele|c', 'bolicho|vendinha|c'],
  foz: ['piá|menino|a', 'chipa|pão de queijo do outro lado da ponte|c', 'jaguara|pessoa malandra|c'],
  buenosaires: ['che|“ei, amigo”|a', 'bárbaro|ótimo|b', 'laburo|trabalho|c', 'copado|muito legal|b'],
  cusco: ['causa|amigo do peito|a', 'Al toque|“agora mesmo”|d', 'jato|casa|c'],
  mexico: ['¡Órale!|“vamos!” ou “que coisa!”|e', '¿Qué onda?|“e aí?”|o', 'padre|muito legal|b', 'ahorita|agora, daqui a pouco ou nunca|c'],
  novayork: ['bodega|vendinha de esquina, muitas vezes com um gato|c', 'schlep|carregar com esforço, palavra que veio do iídiche|c', 'the city|Manhattan, até para quem já está na cidade|c'],
  saofrancisco: ['Karl|o nome que deram à neblina|c', 'hella|muito, demais|b'],
  novaorleans: ['Laissez les bons temps rouler|“deixe os bons tempos rolarem”|d', 'lagniappe|um brinde a mais, de graça|c', 'Where y’at?|“e aí?”|o'],
  toronto: ['toque|gorro de lã|c', 'loonie|a moeda de um dólar, com uma ave|c', 'double-double|café com dois cremes e dois açúcares|c'],
  havana: ['asere|amigo|a', '¿Qué bolá?|“e aí?”|o', 'guagua|ônibus|c'],
  lisboa: ['fixe|legal|b', 'giro|bonito|b', 'autocarro|ônibus|c', 'pequeno-almoço|café da manhã|c'],
  barcelona: ['Déu-n’hi-do|“nossa, que coisa!”, em catalão|e', 'tío|cara, amigo|a', 'guiri|turista com cara de turista|c'],
  paris: ['Oh là là|“nossa!”|e', 'flâner|passear sem rumo e sem culpa|c', 'Métro, boulot, dodo|“metrô, trabalho, cama”: a rotina|d', 'chouette|legal; também quer dizer coruja|b'],
  londres: ['Cheers|“obrigado”, “tchau” ou “saúde”|o', 'Mind the gap|“cuidado com o vão”, o conselho do metrô|d', 'cuppa|xícara de chá|c', 'knackered|exausto|c'],
  dublin: ['Sláinte|“saúde!”|e', 'craic|diversão com boa conversa; fala-se “crék”|c', 'yoke|uma coisa qualquer|c'],
  amsterda: ['gezellig|aconchegante e entre amigos|b', 'lekker|gostoso, e também ótimo|b', 'Doei|“tchau”|d'],
  roma: ['Boh|“sei lá”|e', 'In bocca al lupo|“boa sorte”; ao pé da letra, “na boca do lobo”|d', 'Daje|“vamos lá!”|e', 'magari|“quem me dera”|c'],
  veneza: ['Ciao|nasceu aqui, e queria dizer “sou seu servo”|o', 'acqua alta|a maré que invade a praça|c', 'campo|praça: aqui, só uma se chama “piazza”|c'],
  atenas: ['Opa|alegria, susto ou “desculpe”|e', 'Siga-siga|“devagar, com calma”|d', 'kefi|alegria que contagia|c'],
  reykjavik: ['Þetta reddast|“no fim, dá certo”; fala-se “thétta rédast”|d', 'gluggaveður|“tempo de janela”: lindo de ver, gelado de sentir|c', 'Jæja|“pois é”|e'],
  istambul: ['Kolay gelsin|“que seja fácil”, para quem está trabalhando|o', 'Eline sağlık|“saúde às suas mãos”, para quem cozinhou|d', 'Vallahi|“juro!”|e'],
  moscou: ['Davai|“vamos”, “combinado” e “tchau”|e', 'avos|a esperança de que tudo dê certo sozinho|c', 'Nichevo|“não é nada”|d'],
  cairo: ['habibi|“meu querido”|a', 'Yalla|“vamos!”|e', 'Khalas|“pronto, acabou”|d'],
  dubai: ['Yalla|“vamos!”|e', 'Mafi mushkila|“sem problema”|d', 'habibi|“meu querido”|a'],
  marrakech: ['La bas?|“tudo bem?”|o', 'Safi|“está bem, chega”|d', 'bzaf|muito|c'],
  petra: ['Ahlan wa sahlan|“seja bem-vindo”|o', 'Sahtein|“duas saúdes”, para quem está comendo|d'],
  nairobi: ['Sasa?|“e aí?”; responde-se “poa”|o', 'poa|legal|b', 'matatu|van de passageiros, colorida e com música|c', 'Harambee|“todos juntos”|d'],
  zanzibar: ['Karibu|“bem-vindo”|o', 'Pole pole|“devagar, com calma”|d', 'Hakuna matata|“sem problemas”|d'],
  cabo: ['Howzit?|“como vai?”|o', 'robot|semáforo|c', 'Just now|“daqui a pouco”, sem promessa|d', 'braai|churrasco|c'],
  luanda: ['kamba|amigo|a', 'candongueiro|van azul e branca de passageiros|c', 'maka|problema|c', 'bué|muito|c'],
  maputo: ['Estamos juntos|“obrigado” e “conte comigo”|d', 'maningue|muito|c', 'chapa|van de passageiros|c'],
  agra: ['Chalo|“vamos”|e', 'jugaad|dar um jeito com o que se tem|c', 'Accha|“certo”, “entendi”, “é mesmo?”|e'],
  katmandu: ['Namaste|“olá”, de mãos juntas|o', 'bistarai|devagar|c', 'ramro|bom, bonito|b'],
  pequim: ['Chī le ma?|“já comeu?”: é um cumprimento|o', 'Jiāyóu|“ponha óleo!”: quer dizer “força!”|e', 'mǎmǎhūhū|“cavalo, cavalo, tigre, tigre”: mais ou menos|c'],
  toquio: ['Ganbatte|“dê o seu melhor!”|e', 'yabai|incrível ou terrível, conforme a cara|b', 'tsundoku|comprar livros e empilhar sem ler|c', 'komorebi|a luz do sol entre as folhas|c'],
  seul: ['Daebak|“incrível!”|e', 'Aigoo|“ai, ai, ai”|e', 'palli-palli|rápido, rápido|c'],
  bangkok: ['Mai pen rai|“não faz mal”|d', 'sanuk|a diversão que cabe em tudo o que se faz|c', 'sabai sabai|bem tranquilo|b'],
  hanoi: ['Trời ơi|“ó céus!”|e', 'xe ôm|mototáxi; ao pé da letra, “veículo de abraço”|c'],
  angkor: ['bong|irmão ou irmã mais velha, com respeito|a', 'Som tos|“desculpe”|d'],
  singapura: ['chope|guardar lugar na mesa com um pacote de lenços|c', 'kiasu|medo de ficar para trás|c', 'Can, lah|“pode, sim”|e'],
  bali: ['Pelan-pelan|“devagar”|d', 'jam karet|“hora de borracha”: o horário que estica|c', 'santai|relaxado|b'],
  sydney: ['No worries|“sem problema”|d', 'arvo|a tarde|c', 'mate|amigo|a', 'brekkie|café da manhã|c'],
  auckland: ['Kia ora|“olá” e “saúde”, em maori|o', 'Sweet as|“ótimo”; ninguém termina a comparação|d', 'jandals|chinelos|c'],
  montevideu: ['bo|“ei, amigo”|a', 'Ta|“está bem”|e', 'gurí|menino|c', 'salado|difícil demais ou bom demais|b'],
  santiago: ['¿Cachái?|“entendeu?”|d', 'Al tiro|“agora mesmo”|d', 'fome|chato, sem graça (e não vontade de comer)|c', 'pololo|namorado|c'],
  lapaz: ['yapa|um pouquinho a mais, de graça|c', 'wawa|bebê|c', 'chango|menino, rapaz|a'],
  cartagena: ['Eche|espanto do litoral|e', 'bacano|muito legal|b', 'dar papaya|facilitar para o ladrão|c', 'parce|amigo|a'],
  quito: ['Achachay|“que frio!”|e', 'ñaño|irmão|a', 'De ley|“com certeza”|d'],
  assuncao: ['Tranquilopa|“tudo tranquilo”: espanhol com guarani|d', 'mitã’i|menino|c', 'tereré|mate gelado, tomado em roda|c'],
  caracas: ['chamo|rapaz, amigo|a', 'chévere|legal|b', 'guayoyo|café bem fraquinho|c'],
  panama: ['¡Xopá!|“e aí?”; é “qué pasó” de trás para a frente|o', 'buco|muito; veio do francês|c'],
  sanjose: ['Pura vida|“oi”, “tchau” e “tudo ótimo”|o', 'mae|amigo|a', 'tuanis|legal|b', 'Diay|espanto, como “ué!”|e'],
  antigua: ['Púchica|“puxa!”|e', 'chilero|muito legal|b', 'patojo|menino|a', 'chapín|quem nasceu na Guatemala|c'],
  kingston: ['Wah gwaan?|“o que está acontecendo?”: e aí?|o', 'irie|tudo em paz|b', 'Soon come|“já chego”, sem dizer a hora|d'],
  santodomingo: ['¿Qué lo qué?|“e aí?”|o', 'colmado|vendinha com música|c', 'Tató|“está tudo bem”|d'],
  nassau: ['sip sip|fofoca|c', 'potcake|o vira-lata das ilhas|c', 'switcha|limonada bem doce|c'],
  berlim: ['Na?|“e aí?”, com duas letras|o', 'Feierabend|a hora sagrada em que o trabalho acaba|c', 'Kiez|o bairro da gente|c'],
  viena: ['Servus|“oi” e também “tchau”|o', 'leiwand|ótimo|b', 'Schmäh|o humor da cidade, dito com cara séria|c'],
  praga: ['Ahoj|“oi”, como marinheiro, num país sem mar|o', 'pohoda|sossego, paz|c', 'To nic|“não foi nada”|d'],
  estocolmo: ['fika|pausa para café, doce e conversa|c', 'lagom|nem muito nem pouco: na medida|b'],
  cracovia: ['Masakra|“que desastre!”|e', 'spoko|tranquilo|b', 'obwarzanek|a rosca vendida na rua|c'],
  lagos: ['How far?|“e aí?”; não é pergunta de distância|o', 'wahala|confusão|c', 'Abeg|“por favor!”|e', 'danfo|van amarela|c'],
  acra: ['Akwaaba|“bem-vindo”|o', 'chale|amigo|a', 'tro-tro|van de passageiros|c'],
  dacar: ['Nanga def?|“como vai?”|o', 'teranga|a arte de receber bem|c', 'Ndank ndank|“devagar, devagar”|d'],
  lalibela: ['Ishi|“está bem”|e', 'buna|café, e a cerimônia em volta dele|c', 'gursha|dar comida na boca de um amigo|c'],
  antananarivo: ['Mora mora|“devagar, com calma”|d', 'vazaha|estrangeiro|c', 'Misaotra|“obrigado”|d'],
  tombuctu: ['I ni ce|“obrigado” e “olá”|o', 'toubabou|estrangeiro|c'],
  samarcanda: ['Rahmat|“obrigado”|d', 'choyxona|casa de chá|c', 'mehmon|a visita, que vem antes de todos|c'],
  portobruma: ['brumou|“não vi nada, e tenho testemunhas”|c', 'Fala pro nariz|“siga em frente e não pergunte”|d'], santelmo: ['ventoso|pessoa que muda de ideia|c', 'Sino mudo|“segredo guardado”|d'], selene: ['meio-noite|qualquer hora do dia|c', 'Boa noite|cumprimento oficial, a qualquer hora|o'], mirapasso: ['areiar|chegar atrasado com boa desculpa|c', 'Já choveu?|“e aí?”|o'], altavigia: ['degrauzinho|um favor pequeno|c', 'Sobe e me conta|“duvido”|d'], ninhoalto: ['pena leve|boa notícia|c', 'Apita!|“fale logo!”|e'],
};
for (const x of NOVAS) { HIST[x.id] = x.hist; FALAS[x.id] = x.falas; }
export const GIRIAS = Object.fromEntries(Object.entries(FALAS).map(([k, l]) => [k, l.map((x) => { const [e, s, u] = x.split('|'); return { e, s, u }; })]));
const maiu = (s) => { const i = s.search(/[\p{L}]/u); return s.slice(0, i) + s[i].toUpperCase() + s.slice(i + 1); }, baixo = (s) => s[0].toLowerCase() + s.slice(1);
// [antes, depois] da expressão, por jeito de usar
const MOLDE = {
  e: [['', ' Que susto você me deu.'], ['', ' Eu conto, eu conto.'], ['', ' Nunca vi ninguém correr assim.'], ['', ' Até o café esfriou.']], o: [['', ' Chegue mais perto.'], ['', ' Aqui é assim que se cumprimenta.'], ['', ' Já sei por que você veio.']],
  a: [['Isto fica entre nós, ', '.'], ['Sente aqui, ', '.'], ['Vou dizer só uma vez, ', '.'], ['Você demorou, ', '.']], b: [['Hoje o dia está ', '.'], ['Um distintivo assim é ', '.'], ['A história é ', ', você vai ver.']],
  c: [['Aprenda uma palavra daqui: ', '.'], ['Se ouvir ', ' na rua, já sabe quem ensinou.'], ['Sem saber o que é ', ', ninguém vive nesta cidade.']], d: [['', ', dizia a minha avó.'], ['O meu lema é ', '.'], ['Aqui a resposta para tudo é ', '.']],
};
// o tempero da conversa: a expressão vem num botão que explica
export function tempero(cid, n) {
  const l = GIRIAS[cid]; if (!l) return ''; const i = n % l.length, g = l[i], [a, d] = MOLDE[g.u][Math.floor(n / l.length) % MOLDE[g.u].length], x = a ? g.e : maiu(g.e), ponto = g.u === 'e' || g.u === 'o' ? (/[?!.]$/.test(x) ? '' : g.u === 'e' ? '!' : '.') : '';
  return `${a}<button class="giriaB" data-a="giria" data-x="${cid}.${i}">${x}</button>${ponto}${/[?!]$/.test(x) ? d.replace(/^[.,]/, '') : d}`;
}
export const contaUma = (id) => (HIST[id]?.length ? dizHist(HIST[id][sal(id, 'museu') % HIST[id].length]) : ''); // para a etiqueta do museu
export const giria = (x) => { const [cid, i] = String(x).split('.'), g = GIRIAS[cid]?.[+i]; return g ? { ...g, cid } : null; };
const LING = { Brasil: 'pt-BR', Portugal: 'pt-PT', Angola: 'pt-PT', 'Moçambique': 'pt-PT', 'Estados Unidos': 'en-US', 'Canadá': 'en-CA', 'Reino Unido': 'en-GB', Irlanda: 'en-IE', 'Austrália': 'en-AU', 'Nova Zelândia': 'en-NZ', 'África do Sul': 'en-ZA', Singapura: 'en-SG', Jamaica: 'en-GB', Bahamas: 'en-GB', 'Nigéria': 'en-GB', Gana: 'en-GB', Argentina: 'es-AR', Uruguai: 'es-AR', 'México': 'es-MX', Espanha: 'es-ES', 'França': 'fr-FR', Senegal: 'fr-FR', Mali: 'fr-FR', Madagascar: 'fr-FR', 'Itália': 'it-IT', 'Países Baixos': 'nl-NL', 'Grécia': 'el-GR', 'Islândia': 'is-IS', Turquia: 'tr-TR', 'Rússia': 'ru-RU', Egito: 'ar-EG', Marrocos: 'ar-MA', 'Emirados Árabes Unidos': 'ar-AE', 'Jordânia': 'ar-JO', 'Quênia': 'sw-KE', 'Tanzânia': 'sw-TZ', 'Índia': 'hi-IN', Nepal: 'ne-NP', China: 'zh-CN', 'Japão': 'ja-JP', 'Tailândia': 'th-TH', 'Coreia do Sul': 'ko-KR', 'Vietnã': 'vi-VN', 'Indonésia': 'id-ID', Alemanha: 'de-DE', 'Áustria': 'de-AT', 'Tchéquia': 'cs-CZ', 'Suécia': 'sv-SE', 'Polônia': 'pl-PL', Noruega: 'nb-NO', Dinamarca: 'da-DK', 'Finlândia': 'fi-FI', 'Romênia': 'ro-RO', Hungria: 'hu-HU', 'Suíça': 'de-CH', 'Eslovênia': 'sl-SI', 'Bélgica': 'fr-BE', 'Geórgia': 'ka-GE', 'Tunísia': 'ar-TN', 'Zâmbia': 'en-GB', 'Cabo Verde': 'pt-PT', 'São Tomé e Príncipe': 'pt-PT', 'Mongólia': 'mn-MN', 'Sri Lanka': 'si-LK', 'Irã': 'fa-IR', 'Omã': 'ar-OM', 'Timor-Leste': 'pt-PT', Fiji: 'en-AU', 'Trinidad e Tobago': 'en-GB', Suriname: 'nl-NL' };
export const falaDe = (cid) => { const p = LUGAR[cid]?.pais; return LING[p] || (['Peru', 'Cuba', 'Chile', 'Bolívia', 'Colômbia', 'Equador', 'Paraguai', 'Venezuela', 'Panamá', 'Costa Rica', 'Guatemala', 'República Dominicana', 'Honduras'].includes(p) ? 'es-419' : 'pt-BR'); };

// ---------- roubos que o mundo não esqueceu: [cidades, quando, título, o que houve, o que quem foge comenta] ----------
export const ROUBOS = [
  [['paris'], '1911', 'A Mona Lisa sumiu', 'Vincenzo Peruggia trabalhava no Louvre, escondeu-se num armário e saiu com o quadro debaixo do avental. Foi pego dois anos depois, ao tentar vendê-lo em Florença.', 'Roubar é fácil. Difícil é achar comprador que não reconheça a moça.'],
  [['paris'], '2025', 'As joias do Louvre', 'Ladrões encostaram um caminhão com elevador de mudança na parede do museu, de manhã, e saíram em menos de oito minutos. Quatro suspeitos foram presos nas semanas seguintes.', 'Oito minutos de fama e muitos anos de processo. Mau negócio.'],
  [['paris'], '1925', 'Torre Eiffel à venda', 'Victor Lustig fingiu ser do governo e “vendeu” a torre como sucata a um comerciante. Tentou de novo e quase foi preso. Acabou na cadeia por dinheiro falso.', 'Vendeu o que não era dele. Isso eu chamo de criatividade ilegal.'],
  [['rio'], '1983', 'A Jules Rimet derretida', 'A taça que o Brasil ganhou para sempre em 1970 foi levada da sede da confederação. O vidro da frente era à prova de balas, mas o fundo do móvel era de madeira. Nunca mais foi vista.', 'Todo mundo olha a porta. Ninguém olha o fundo do armário.'],
  [['rio'], '2006', 'Quadros no Carnaval', 'Na Sexta-feira de Carnaval, levaram um Picasso, um Dalí, um Matisse e um Monet do Museu da Chácara do Céu e sumiram no meio de um bloco. Os quadros continuam desaparecidos.', 'Fuga perfeita, mas onde se pendura um quadro que ninguém pode ver?'],
  [['saopaulo'], '2007', 'Três minutos no MASP', 'Com um macaco de carro, abriram a porta do museu e levaram um Picasso e um Portinari. A polícia achou os dois inteiros, encostados numa parede, menos de três semanas depois.', 'Três minutos para levar, vinte dias para devolver. Que conta ruim.'],
  [['fortaleza'], '2005', 'O túnel do Banco Central', 'Uma falsa loja de grama escondia um túnel de quase 80 metros até o cofre. Levaram mais de 160 milhões de reais, e dezenas de pessoas foram presas depois, porque gastaram depressa demais.', 'Cavaram três meses e se entregaram na primeira loja de carros.'],
  [['recife'], '2010', 'O Portinari de Olinda', 'O quadro “Enterro” sumiu de um museu sem câmeras, na cidade vizinha. Duas semanas depois, a polícia o achou no Rio de Janeiro, com um homem que foi preso.', 'Viajou mais do que eu nas férias.'],
  [['ouropreto'], '1973', 'A madrugada do Pilar', 'Ladrões levaram peças de ouro e prata da Matriz do Pilar, algumas do tempo do Triunfo Eucarístico. O crime nunca foi esclarecido, e as peças ainda são procuradas.', 'Quem leva o que é de uma cidade inteira arranja uma cidade inteira de inimigos.'],
  [['salvador'], '2026', 'O caminho de volta', 'Nem tudo o que parte se perde: mais de 660 obras de arte afro-brasileira, que estavam nos Estados Unidos havia décadas, voltaram para um museu do Centro Histórico.', 'Devolver dá manchete maior do que levar. Fiquei com inveja.'],
  [['londres'], '1966', 'O cão que achou a taça', 'A taça da Copa sumiu de uma exposição, meses antes do torneio. Quem achou foi Pickles, um cachorro, embrulhada em jornal debaixo de uma cerca. Ganhou ração por um ano.', 'Perder para um cachorro. Não desejo isso a ninguém.'],
  [['londres'], '1671', 'As joias da Torre', 'O coronel Blood amassou a coroa com um martelo para caber debaixo da capa e foi pego na saída. O rei achou tanta graça que o perdoou.', 'Coroa não se amassa! Que falta de modos.'],
  [['londres'], '2015', 'A quadrilha dos aposentados', 'Num feriado de Páscoa, senhores de mais de sessenta anos furaram a parede de um cofre com uma broca enorme. Foram presos em poucas semanas: usaram o próprio carro.', 'Setenta anos nas costas e esqueceram a câmera da esquina.'],
  [['viena'], '2003', 'O saleiro de ouro', 'Um especialista em alarmes subiu por um andaime e levou o saleiro de Cellini, a maior joia do museu. Três anos depois, mostrou à polícia onde o enterrara: numa floresta.', 'Um saleiro no mato. Nem as formigas tinham o que temperar.'],
  [['mexico'], '1985', 'Noite de Natal no museu', 'Dois estudantes entraram pelo ar-condicionado do Museu de Antropologia e levaram mais de cem peças numa mala. Quase tudo voltou em 1989: estava num armário de casa.', 'Ficou quatro anos no guarda-roupa, ao lado das meias.'],
  [['santiago'], '2005', 'O Rodin de uma noite', 'Um estudante de arte saiu do museu com uma escultura de Rodin na mochila. Devolveu no dia seguinte e disse que era uma obra sobre a ausência.', 'A desculpa era boa. O processo, nem tanto.'],
  [['barcelona'], '2011', 'O livro do caminho', 'O Códice Calixtino, um guia de viagem do século 12, sumiu da catedral de Santiago de Compostela. Um ano depois, estava na garagem do antigo eletricista, dentro de um saco de lixo.', 'Oitocentos anos de história, e ele guardou com as ferramentas.'],
  [['saofrancisco'], '1883', 'O bandido poeta', 'Black Bart assaltava diligências sem dar um tiro e deixava versos no lugar do dinheiro. Foi achado pela marca de uma lavanderia num lenço que caiu.', 'Rimava bem. Devia ter lavado a roupa em casa.'],
  [['novayork'], '1964', 'A Estrela da Índia', 'Surfistas entraram por uma janela do museu de história natural e levaram uma safira gigante. A bateria do alarme estava descarregada. Foram presos em dois dias.', 'Pilha nova, meus amigos. Tudo se resolve com pilha nova.'],
  [['novayork', 'novaorleans'], '1990', 'As molduras vazias', 'Em Boston, dois homens vestidos de policiais levaram treze obras do museu Gardner, entre elas um Vermeer. Nunca voltaram. As molduras vazias continuam na parede, à espera.', 'Olhar aquelas molduras dá até remorso. Quase.'],
  [['toronto'], '2012', 'O roubo do xarope', 'Durante meses, esvaziaram barris de xarope de bordo da reserva do Canadá e puseram água no lugar. Foram quase três mil toneladas. Descobriram quando um fiscal subiu num barril, e ele balançou.', 'Milhões de panquecas choraram naquele dia.'],
  [['angkor'], '1923', 'O escritor e as pedras', 'O jovem André Malraux arrancou esculturas do templo de Banteay Srei e foi preso no caminho. As pedras voltaram ao lugar. Anos depois, ele virou ministro da Cultura da França.', 'Começou roubando arte e acabou cuidando dela. Que ideia.'],
  [['estocolmo'], '2000', 'A fuga de lancha', 'Três homens levaram um Rembrandt e dois Renoir, espalharam pregos na rua para parar os carros e fugiram de lancha. As três obras foram recuperadas.', 'Lancha é bonito. Mas todo mundo olha para uma lancha.'],
  [['estocolmo'], '2018', 'Coroas de bicicleta', 'Levaram coroas do século 17 de uma catedral perto daqui e fugiram de bicicleta, até um barco. Meses depois, elas apareceram em cima de uma lata de lixo.', 'Uma coroa no lixo. Isso ofende a categoria.'],
  [['amsterda'], '2002', 'Uma escada para Van Gogh', 'Dois ladrões subiram ao telhado do museu com uma escada e levaram dois quadros. Reapareceram em 2016, na Itália, embrulhados em panos, e já estão de volta à parede.', 'Quatorze anos embrulhados. Coitados dos girassóis, digo, do mar.'],
  [['veneza'], '828', 'O santo na carne de porco', 'Diz a tradição que mercadores levaram de Alexandria o corpo de São Marcos, escondido debaixo de carne de porco, para os fiscais não mexerem. Por isso existe a basílica.', 'Ninguém revista o que não quer tocar. Anotei.'],
  [['istambul'], '1204', 'Os cavalos que viajaram', 'Cruzados saquearam a cidade e levaram quatro cavalos de bronze para Veneza. Napoleão os levou para Paris, e depois eles voltaram a Veneza.', 'Quatro cavalos roubados duas vezes. E sem andar um passo.'],
  [['roma'], '1969', 'O Caravaggio que falta', 'Numa noite de chuva, em Palermo, cortaram da moldura uma pintura enorme de Caravaggio. Ela nunca foi encontrada. No lugar dela, há uma cópia.', 'Cortar da moldura! Eu tenho os meus defeitos, mas isso, não.'],
  [['berlim'], '2017', 'A moeda de cem quilos', 'Levaram uma moeda de ouro do tamanho de um pneu, com escada, corda e carrinho de mão. Prenderam os culpados, mas a moeda deve ter sido derretida.', 'Cem quilos! As minhas costas doeram só de ler.'],
  [['dublin'], '1907', 'As joias da coroa irlandesa', 'Sumiram de um cofre do castelo, dias antes da visita do rei. A porta não tinha marca nenhuma. Até hoje ninguém sabe quem foi.', 'Eu também não sei quem foi. Juro. E olhe que perguntei.'],
  [['moscou'], '2019', 'O quadro debaixo do braço', 'No meio do público, um homem tirou uma paisagem da parede da galeria Tretyakov e saiu andando. Todos acharam que era funcionário. Foi preso no dia seguinte.', 'Ande como quem trabalha ali. Só não ande até em casa.'],
  [['pequim'], '2011', 'Um intruso na Cidade Proibida', 'Um homem se escondeu, passou a noite no palácio e levou caixinhas de ouro de uma exposição. A polícia o achou em três dias, num café com internet.', 'Escapou de um palácio e foi pego vendo o correio eletrônico.'],
  [['toquio'], '1968', 'O falso policial', 'Um motociclista vestido de policial parou um carro-forte, gritou que havia uma bomba e fugiu com o carro e 300 milhões de ienes. Nunca descobriram quem era.', 'Uniforme falso é coisa séria. Bom… era só uma opinião.'],
  [['bangkok'], '1988', 'A pedra que voltou', 'Uma viga esculpida do templo de Phanom Rung sumiu nos anos 1960 e foi reconhecida num museu de Chicago. O país inteiro pediu, até em música, e ela voltou.', 'Quando um país inteiro canta contra você, é melhor devolver.'],
  [['agra'], '1950', 'O homem que vendeu o Taj Mahal', 'Conta-se que Natwarlal, mestre dos disfarces, “vendeu” o Taj Mahal várias vezes a turistas. Fugiu da prisão mais de uma vez, a última já de cadeira de rodas.', 'Dizem que assinava igual a qualquer pessoa. Eu mal assino igual a mim.'],
  [['sydney', 'auckland'], '1986', 'O Picasso no guarda-volumes', 'Um grupo levou um Picasso do museu de Melbourne e pediu mais dinheiro para jovens artistas. O quadro apareceu inteiro no armário de uma estação de trem.', 'Guarda-volumes número 227. Eu teria escolhido um mais perto da saída.'],
  [['auckland'], '1997', 'O mural sequestrado', 'Levaram um mural de Colin McCahon de um centro de visitantes, como protesto pela terra do povo Tūhoe. Um ano depois, ele foi devolvido.', 'Há roubo que é recado. Mas quem paga a conta é o quadro.'],
  [['cairo'], '2010', 'Alarmes de enfeite', 'Levaram uma pintura de flores de Van Gogh de um museu em que quase nenhuma câmera e nenhum alarme funcionavam. Ela já tinha sido roubada uma vez. Ainda está sumida.', 'Quando o alarme é de enfeite, até o vigia fica com vergonha.'],
  [['cabo'], '2012', 'O quadro que não coube', 'Em Pretória, ladrões fingiram ser um grupo de estudantes e pagaram a entrada do museu. Um dos quadros não coube no carro e ficou na calçada.', 'Meça a mala antes. É a primeira lição.'],
  [['lalibela'], '1997', 'A cruz que não quis ir', 'Uma cruz de sete quilos, de uns oitocentos anos, sumiu de uma das igrejas de pedra. Foi achada com um colecionador belga, dois anos depois, e voltou com festa.', 'O nome dela quer dizer que não aceita vergonha. Funcionou.'],
  [['tombuctu'], '2012', 'O contrabando do bem', 'Com a cidade ocupada, bibliotecários tiraram centenas de milhares de manuscritos às escondidas, em baús, carroças e barcos. Salvaram séculos de livros.', 'Os maiores contrabandistas da história. E eram bibliotecários!'],
  [['acra'], '1874', 'O ouro do rei axânti', 'Tropas britânicas saquearam o palácio de Kumasi e levaram joias reais. Em 2024, parte delas voltou ao país, por empréstimo, depois de 150 anos.', 'Emprestado pelo dono de quem levou. Leia de novo, que dá nó.'],
  [['lagos'], '1897', 'Os bronzes do Benim', 'Soldados britânicos levaram milhares de placas e cabeças de bronze de um reino que hoje fica na Nigéria. Mais de cem anos depois, museus começaram a devolvê-las.', 'Levar é rápido. Devolver leva cento e tantos anos.'],
  [['luanda'], '2016', 'As máscaras que voltaram', 'Peças do povo Chokwe sumiram do museu do Dundo durante a guerra. Um colecionador passou a procurá-las pelo mundo, e as primeiras voltaram para casa.', 'Um colecionador que devolve. Isso deveria ser proibido. Brincadeira.'],
  [['katmandu'], '2021', 'A deusa voltou para casa', 'Uma escultura roubada de um templo em 1984 foi reconhecida num museu do Texas. Na volta, os vizinhos a receberam com flores e a puseram de novo no templo.', 'Trinta e sete anos esperando. Paciência de pedra.'],
  [['buenosaires'], '1980', 'Os impressionistas do Natal', 'Na madrugada de Natal, levaram dezesseis quadros do Museu Nacional de Belas Artes. Só três voltaram, vinte e cinco anos depois.', 'Treze ainda faltam. Se eu achar um, conto a você. Talvez.'],
  [['buenosaires', 'montevideu'], '2006', 'Armas de brinquedo', 'Uma quadrilha entrou num banco perto da capital argentina com armas de brinquedo, pediu pizza para os reféns e fugiu por um túnel, de bote. A esposa de um deles contou tudo.', 'O plano pensou em tudo, menos em lavar a louça de casa.'],
  [['lapaz'], '2018', 'A medalha na igreja', 'A medalha dos presidentes da Bolívia, de 1825, sumiu de uma mochila esquecida num carro. No dia seguinte, alguém avisou por telefone: estava na porta de uma igreja.', 'Existe roubo tão grande que assusta até o ladrão.'],
  [['havana'], '1946', 'O diamante do chão', 'O brilhante que marcava o quilômetro zero, no piso do Capitólio, sumiu apesar da guarda. Quinze meses depois, apareceu na mesa do presidente. Ninguém explicou como.', 'Quem devolveu tinha a chave do gabinete. Pense nisso.'],
  [['assuncao'], '2002', 'Um túnel até o museu', 'Alugaram uma loja em frente ao museu de belas-artes e cavaram uns trinta metros por baixo da rua. Levaram cinco quadros, e quase nenhum voltou.', 'Pagaram o aluguel em dia. Ladrão pontual é um perigo.'],
  [['caracas'], '2002', 'A Odalisca trocada', 'Descobriram que o Matisse da parede do museu era falso: alguém tinha trocado o quadro, e ninguém notara. O verdadeiro foi achado em Miami, dez anos depois.', 'Trocar em vez de levar. O Florindo chorou de emoção.'],
  [['cartagena'], '1697', 'O barão e os piratas', 'O barão de Pointis tomou a cidade com ajuda de piratas do Caribe, levou o tesouro e não dividiu direito. Os piratas voltaram para buscar a parte deles.', 'Regra número um: nunca passe a perna em quem tem um navio.'],
  [['panama'], '1671', 'O altar disfarçado', 'Conta a lenda que um frade pintou de preto um altar de ouro para enganar o pirata Morgan e ainda pediu uma esmola a ele. O altar brilha até hoje numa igreja.', 'O frade enganou o pirata. Tiro o chapéu, com o altar dentro.'],
  [['sanjose'], '2021', 'As caixas do Brooklyn', 'Um dono de ferrovia levou milhares de peças antigas da Costa Rica, mais de cem anos atrás. Em 2021, um museu de Nova York devolveu mais de mil e trezentas.', 'Mil e trezentas! Imagine preencher a etiqueta de cada uma.'],
  [['kingston', 'nassau'], '1696', 'O pirata que sumiu', 'Henry Every chegou às Bahamas com o tesouro de um navio indiano, o maior roubo do seu tempo. Subornou o governador, dividiu o ouro e nunca mais foi visto.', 'Nunca mais foi visto. Ah, quem me dera.'],
  [['santodomingo'], '1586', 'O resgate de Drake', 'Francis Drake ocupou a cidade por um mês e foi queimando casas até receber o resgate. Como o ouro era pouco, levou também os sinos das igrejas.', 'Levou os sinos. Imagine fugir em silêncio com aquilo.'],
  [['reykjavik'], '2018', 'Os computadores do gelo', 'Roubaram centenas de computadores que fabricavam dinheiro digital. O chefe saiu pela janela da prisão e pegou um avião em que também estava a primeira-ministra.', 'Sentar perto da primeira-ministra. Isso, sim, é sangue-frio.'],
  [['lisboa'], '1925', 'O banco que imprimia de verdade', 'Alves dos Reis falsificou cartas do Banco de Portugal e convenceu a gráfica oficial a imprimir notas para ele. Eram falsas e perfeitas: tinham números repetidos.', 'Falsas de verdade, ou verdadeiras de mentira? Dormi mal pensando.'],
  [['atenas'], '2012', 'Sete minutos na galeria', 'Um homem distraiu o guarda com alarmes falsos e levou um Picasso e um Mondrian. Nove anos depois, um pedreiro foi preso. Os quadros estavam numa ravina.', 'O alarme gritou tantas vezes que ninguém mais ouviu.'],
  [['dubai'], '2007', 'Dois carros no shopping', 'A quadrilha conhecida como Panteras Cor-de-Rosa entrou de carro num shopping, limpou uma joalheria em menos de dois minutos e saiu de ré. Várias pessoas foram presas depois.', 'Estacionar dentro da loja é falta de educação.'],
  [['seul'], '1907', 'Um pagode na mala', 'Um funcionário japonês mandou desmontar um pagode de mármore de dez andares e o levou de navio. Jornalistas denunciaram, e ele voltou anos depois.', 'Dez andares! E reclamam da minha bagagem de mão.'],
  [['cracovia'], '1939', 'A Dama com Arminho', 'Na guerra, os nazistas levaram o quadro de Leonardo da Vinci. Em 1946, ele voltou para casa, com uma marca de sapato de presente.', 'Pisaram num Leonardo. Isso não se perdoa.'],
  [['antigua'], '2021', 'O pedaço de pedra', 'Um fragmento de estela maia, tirado da selva nos anos 1960, ia a leilão em Paris. O país protestou, e o colecionador resolveu devolvê-lo.', 'Leilão cancelado, pedra em casa. Final feliz para a pedra.'],
  [['cusco'], '2011', 'Machu Picchu de volta', 'Peças levadas para a universidade de Yale por Hiram Bingham, para “estudo”, ficaram lá quase cem anos. Voltaram em 2011 e têm um museu só delas.', 'Cem anos de empréstimo. Eu devolvo livro mais rápido.'],
];
export const roubosDe = (cid) => { const p = LUGAR[cid]?.pais, i = ROUBOS.map((_, k) => k), da = i.filter((k) => ROUBOS[k][0].includes(cid)); return da.length ? da : LUGAR[cid]?.imag ? [] : i.filter((k) => LUGAR[ROUBOS[k][0][0]]?.pais === p); };

// a história entra na ficha de cada cidade: vira cartão, Almanaque e fato para conferir
export function espalha(L) { for (const k in HIST) if (L[k]) L[k].hist = [...HIST[k]].sort((a, b) => ano(a[0]) - ano(b[0])).map(dizHist); }
espalha(LUGAR);
function ano(q) { const n = +(q.match(/\d+/)?.[0] || 0); return /a\.C\./.test(q) ? -n : n; }

// ---------- o caderno do mundo: o que a pessoa já ouviu, visitou e leu ----------
const ABAS = [['trilhas', 'Grandes trilhas'], ['lendas', 'Lendas'], ['maravilhas', 'Maravilhas'], ['modos', 'Boas maneiras'], ['girias', 'Gírias'], ['historia', 'História'], ['roubos', 'Roubos'], ['prova', 'Prova da Íris']];
const TOTAL_G = Object.values(GIRIAS).flat().length, seq = (n) => [...Array(n).keys()], jx = (x) => String(x).replace(/"/g, '&quot;');
const fatos = (selos) => selos.flatMap((id) => (HIST[id] || []).map(([q, f]) => ({ id, q, f }))).sort((a, b) => ano(a.q) - ano(b.q));
export function caderno(car, L, folhas, maravilhas, lendas, trilhas) {
  const k = L.cad && (L.cad !== 'lendas' || lendas) && (L.cad !== 'trilhas' || trilhas) ? L.cad : trilhas ? 'trilhas' : lendas ? 'lendas' : car.girias.length ? 'girias' : 'maravilhas', gs = [...new Set(car.girias)].map((x) => ({ x, ...giria(x) })).filter((g) => g.e), H = fatos(car.selos.filter((id) => LUGAR[id])), Rb = car.roubos.filter((i) => ROUBOS[i]), porC = [...new Set(gs.map((g) => g.cid))].sort((a, b) => LUGAR[a].nome.localeCompare(LUGAR[b].nome));
  const corpo = {
    trilhas: () => trilhas?.() || '', lendas: () => lendas?.() || '', maravilhas: () => maravilhas?.() || '',
    modos: () => listaM(car),
    girias: () => (gs.length ? `<p>${gs.length} de ${TOTAL_G} expressões colhidas por aí, com o que cada uma quer dizer.${semSom() ? '' : ' O alto-falante lê na língua de lá, se você quiser.'}</p>${folhas(porC, 6, (l) => l.map((c) => `<section class="giriasC"><h4>${LUGAR[c].nome}</h4><dl>${gs.filter((g) => g.cid === c).map((g) => `<div><dt><button data-a="ouve" data-x="${g.x}" data-k="ov${g.x}"><span class="altoS">🔊 </span>${g.e}</button></dt><dd>${g.s}</dd></div>`).join('')}</dl></section>`).join(''))}` : '<p>As expressões que as testemunhas soltarem aparecem aqui, com o que querem dizer.</p>'),
    historia: () => (H.length ? `<p>${H.length} acontecimentos, nas cidades por onde você passou, do mais antigo ao mais novo.</p>${folhas(H, 9, (l) => `<ol class="linhaH">${l.map((h) => `<li><b>${h.q}</b><p><small>${LUGAR[h.id].nome}${LUGAR[h.id].imag ? ', país imaginário' : ''}</small>${maiu(h.f)}.</p></li>`).join('')}</ol>`)}` : '<p>Cada cidade visitada acrescenta páginas a esta linha do tempo.</p>'),
    roubos: () => (Rb.length ? `<p>${Rb.length} de ${ROUBOS.length} histórias que distraíram quem fugia. Todas aconteceram.</p>${folhas([...Rb].reverse(), 3, (l) => l.map((i) => contaRoubo(i)).join(''))}` : '<p>De vez em quando, quem foge perde a hora lendo sobre roubos famosos. O que a pessoa leu fica guardado aqui.</p>'),
    prova: () => paginaProva(car, L, gs, H),
  }[k]();
  return `<nav class="cadN" role="tablist" aria-label="Caderno do mundo">${ABAS.filter(([id]) => (id !== 'lendas' || lendas) && (id !== 'trilhas' || trilhas)).map(([id, n]) => `<button role="tab" data-k="cad${id}" data-a="cad" data-x="${id}" aria-selected="${k === id}">${n}</button>`).join('')}</nav>${corpo}`;
}
export const contaRoubo = (i) => { const [c, q, t, h, f] = ROUBOS[i]; return `<article class="rouboR"><header><b>${t}</b><small>${LUGAR[c[0]].nome}, ${q}</small></header><p>${h}</p><p class="margemR">“${f}”</p></article>`; };

// ---------- prova da Íris: cinco perguntas sobre o que a pessoa já viu. Só por gosto ----------
export function novaProva(car, sorte) {
  const gs = [...new Set(car.girias)].map((x) => ({ x, ...giria(x) })).filter((g) => g.e), H = fatos(car.selos.filter((id) => LUGAR[id] && !LUGAR[id].imag)), mist = (l) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(sorte() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const cidades = Object.keys(HIST).filter((x) => LUGAR[x] && !LUGAR[x].imag), outras = (id) => mist(cidades.filter((x) => x !== id && LUGAR[x].pais !== LUGAR[id].pais)).slice(0, 2), qs = [];
  for (const h of mist(H).slice(0, 3)) qs.push({ p: `Onde foi? “${quandoH(h.q)}, ${h.f}.”`, op: mist([h.id, ...outras(h.id)]).map((x) => LUGAR[x].nome), c: LUGAR[h.id].nome, d: '' });
  for (const g of mist(gs.filter((y) => !LUGAR[y.cid].imag)).slice(0, 4)) { const falsos = mist([...new Set(Object.values(GIRIAS).flat().filter((y) => y.s !== g.s && y.u !== g.u).map((y) => y.s))]).slice(0, 2); qs.push(sorte() < 0.5 ? { p: `O que quer dizer “${g.e}”?`, op: mist([g.s, ...falsos]), c: g.s, d: `Ouvido ${noLugar.em(LUGAR[g.cid])}.` } : { p: `Em que cidade se diz “${g.e}”?`, op: mist([g.cid, ...outras(g.cid).filter((x) => !(GIRIAS[x] || []).some((y) => y.e === g.e))]).map((x) => LUGAR[x].nome), c: LUGAR[g.cid].nome, d: `Quer dizer ${g.s}.` }); }
  return mist(qs.filter((q) => new Set(q.op).size > 1)).slice(0, 5);
}
const NOTA = ['Nem todo mundo nasce sabendo. Eu, por exemplo, nasci sem falar nada.', 'Um começo. Já vi gente se formar com menos.', 'Você prestou atenção em metade. A outra metade sente saudade.', 'Muito bem! Já dá para corrigir os outros à mesa.', 'Quase perfeito. O “quase” dá charme.', 'Tudo certo! Vou pendurar esta prova na geladeira da Agência.'];
function paginaProva(car, L, gs, H) {
  const P = L.provaI; if (gs.length + H.length < 6) return '<p>Íris prepara a prova quando você tiver viajado um pouco mais.</p>';
  if (!P) return `<p>Cinco perguntas sobre o que você já viu e ouviu por aí. Não vale nota para nada, a não ser para o seu orgulho.</p>${car.conta.prova ? `<p class="miudo">Respostas certas até hoje: ${car.conta.prova}.</p>` : ''}<button class="bt" data-a="provaI" data-x="nova" data-k="pvN">Fazer a prova</button>`;
  if (P.i >= P.qs.length) return `<div class="fimPv"><b>${P.ok} de ${P.qs.length}</b><p>“${NOTA[Math.round((P.ok / P.qs.length) * 5)]}”</p><button class="bt" data-a="provaI" data-x="nova" data-k="pvN">Outra prova</button></div>`;
  const q = P.qs[P.i], r = P.r; return `<div class="provaI" data-novo="pv${P.i}"><p class="passosE">${seq(P.qs.length).map((i) => `<i class="${i < P.i ? 'foi' : i === P.i ? 'e' : ''}"></i>`).join('')}</p><p class="pergPv">${q.p}</p><div class="opPv">${q.op.map((x, i) => `<button data-a="provaI" data-x="${i}" data-k="pv${i}" ${r != null ? 'disabled' : ''} class="${r == null ? '' : x === q.c ? 'certaPv' : i === r ? 'erradaPv' : ''}">${jx(x)}</button>`).join('')}</div>${r != null ? `<p class="respPv">${q.op[r] === q.c ? 'Isso mesmo!' : `Era “${q.c}”.`} ${q.d}</p><button class="bt" data-a="provaI" data-x="segue" data-k="pvS">${P.i + 1 < P.qs.length ? 'Próxima' : 'Ver o resultado'}</button>` : ''}</div>`;
}
