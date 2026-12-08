// Roteiro estruturado: narração (txt) + direção visual (v) por parágrafo.
// v   = troca de visual (novo bloco)        add = revela o próximo item do bloco atual
// hold = segundos de silêncio (sem narração) hud = estado do cabeçalho (filme atual)
// Linhas: orig (azul), alt (amarelo), amb (cinza, Logan), multi (roxo), mcu (roxo)

export const FILMS = [
  null,
  { n: 1, t: 'X-MEN', y: 2000, line: 'orig', story: 'ANOS 2000', img: 'xmen2000' },
  { n: 2, t: 'X2: X-MEN UNITED', y: 2003, line: 'orig', story: 'ANOS 2000', img: 'x2' },
  { n: 3, t: 'X-MEN: O CONFRONTO FINAL', y: 2006, line: 'orig', story: 'ANOS 2000', img: 'confronto' },
  { n: 4, t: 'X-MEN ORIGENS: WOLVERINE', y: 2009, line: 'orig', story: '1979', img: 'origens' },
  { n: 5, t: 'X-MEN: PRIMEIRA CLASSE', y: 2011, line: 'shared', story: '1962', img: 'primeira' },
  { n: 6, t: 'WOLVERINE: IMORTAL', y: 2013, line: 'orig', story: 'APÓS 2006', img: 'imortal' },
  { n: 7, t: 'X-MEN: DIAS DE UM FUTURO ESQUECIDO', y: 2014, line: 'split', story: '2023 ⇄ 1973', img: 'dofp' },
  { n: 8, t: 'DEADPOOL', y: 2016, line: 'alt', story: '2016', img: 'deadpool' },
  { n: 9, t: 'X-MEN: APOCALIPSE', y: 2016, line: 'alt', story: '1983', img: 'apocalipse' },
  { n: 10, t: 'LOGAN', y: 2017, line: 'amb', story: '2029', img: 'logan' },
  { n: 11, t: 'DEADPOOL 2', y: 2018, line: 'alt', story: '2018', img: null },
  { n: 12, t: 'X-MEN: FÊNIX NEGRA', y: 2019, line: 'alt', story: '1992', img: null },
  { n: 13, t: 'OS NOVOS MUTANTES', y: 2020, line: 'alt', story: 'ANOS 2020', img: 'novos' },
  { n: 14, t: 'DEADPOOL & WOLVERINE', y: 2024, line: 'multi', story: '2024 · MULTIVERSO', img: 'dw' },
];

export const CREDITS = {
  xmen2000: 'X-Men (2000) · Fonte: Comics Beat',
  x2: 'X2 (2003) · Fonte: Bulletproof Action',
  confronto: 'X-Men: O Confronto Final (2006) · Fonte: TIME',
  origens: 'X-Men Origens: Wolverine (2009) · Fonte: Reddit',
  primeira: 'X-Men: Primeira Classe (2011) · Fonte: X-Men Movies Wiki – Fandom',
  imortal: 'Wolverine: Imortal (2013) · Fonte: Villains Wiki – Fandom',
  dofp: 'Dias de um Futuro Esquecido (2014) · Fonte: Villains Wiki – Fandom',
  deadpool: 'Deadpool (2016) · Fonte: SSP Thinks Film',
  apocalipse: 'X-Men: Apocalipse (2016) · Fonte: Villains Wiki – Fandom',
  logan: 'Logan (2017) · Fonte: AdoroCinema',
  novos: 'Os Novos Mutantes (2020) · Fonte: FlickDirect',
  dw: 'Deadpool & Wolverine (2024) · Fonte: ComicBook.com',
};

// pronúncia para o sintetizador (o texto da legenda permanece o original)
export const PRON = [
  [/\bX2\b/g, 'Équis Dois'], [/X-24/g, 'Équis vinte e quatro'], [/X-Force/g, 'Équis Fórce'],
  [/Arma XI\b/g, 'Arma Onze'], [/Arma X\b/g, 'Arma Xis'], [/Professor X\b/g, 'Professor Xis'], [/Mansão X\b/g, 'Mansão Xis'],
  [/Terra-838/g, 'Terra oito três oito'], [/Terra-616/g, 'Terra seis um seis'],
  [/Logan/g, 'Lôgan'], [/Charles Xavier/g, 'Tchárles Xavier'], [/Charles/g, 'Tchárles'],
  [/Patrick Stewart/g, 'Pétrik Stiúart'], [/Ian McKellen/g, 'Íen Mequélen'], [/James Marsden/g, 'Djêims Mársden'],
  [/Kelsey Grammer/g, 'Quélsi Grâmer'], [/Alan Cumming/g, 'Élan Câming'], [/Rebecca Romijn/g, 'Rebéca Romêin'],
  [/Channing Tatum/g, 'Tchéning Têitum'], [/Robert Downey Jr\./g, 'Róbert Dáuni Júnior'], [/Ryan Reynolds/g, 'Ráian Rénolds'],
  [/James McAvoy/g, 'Djêims Mécavói'], [/Michael Fassbender/g, 'Máicol Fásbender'],
  [/Kurt Wagner/g, 'Kúrt Vágner'], [/William Stryker/g, 'Uíliam Stráiker'], [/Stryker/g, 'Stráiker'], [/Robert Kelly/g, 'Róbert Quéli'],
  [/Victor Creed/g, 'Víctor Críd'], [/James Howlett/g, 'Djêims Ráulet'], [/Erik Lehnsherr/g, 'Érik Lênxer'], [/Erik/g, 'Érik'],
  [/Sebastian Shaw/g, 'Sebástian Xó'], [/Shaw/g, 'Xó'], [/Raven/g, 'Rêiven'], [/Hank McCoy/g, 'Rénk Mecói'],
  [/Yashida/g, 'Iachída'], [/Bolivar Trask/g, 'Bolívar Trésk'], [/Trask/g, 'Trésk'], [/Wade Wilson/g, 'Uêid Uílson'], [/Wade/g, 'Uêid'],
  [/Francis/g, 'Frâncis'], [/Colossus/g, 'Colóssus'], [/En Sabah Nur/g, 'En Sabá Nur'], [/Psylocke/g, 'Sailóque'],
  [/Transigen/g, 'Transíguen'], [/Russell Collins/g, 'Râssel Cólins'], [/Russell/g, 'Râssel'], [/Firefist/g, 'Fáier Físt'],
  [/Cable/g, 'Quêibol'], [/Dani Moonstar/g, 'Déni Múnstar'], [/Rahne Sinclair/g, 'Râne Sinclér'], [/Sam Guthrie/g, 'Sém Gâtri'],
  [/Illyana Rasputin/g, 'Iliana Rasputín'], [/Dani/g, 'Déni'], [/\bTVA\b/g, 'tê vê á'], [/\bMCU\b/g, 'ême cê u'], [/Loki/g, 'Lôqui'],
  [/Blade/g, 'Blêid'], [/Gambit/g, 'Gâmbit'], [/Johnny Storm/g, 'Djôni Stórm'], [/The Marvels/g, 'Dê Márvels'], [/Marvel/g, 'Márvel'],
  [/Victor von Doom/g, 'Víctor fon Dúm'], [/Disney/g, 'Dísnei'], [/\bFox\b/g, 'Fócs'], [/Thanos/g, 'Tânos'], [/geek/g, 'guíqui'],
  [/Ilha Ellis/g, 'Ilha Élis'], [/Cerebro/g, 'Cérebro'], [/Vuk/g, 'Vúk'], [/AVENGERS: DOOMSDAY/g, 'Avêndjers Dúmsdei'],
  [/Nagasaki/g, 'Nagasáqui'], [/Ajax/g, 'Ájax'], [/adamantium/g, 'adamântium'],
];

const S = []; // segmentos
const P = (txt, v, extra = {}) => (v && v.add) ? S.push({ txt, add: true, all: !!v.all }) : S.push({ txt, v, ...extra });
const ADD = (txt) => S.push({ txt, add: true });
const HOLD = (s, v) => S.push({ txt: '', hold: s, v });
const F = n => ({ film: n });

// ───────────────────────── INTRO DO CANAL + ABERTURA
HOLD(6.4, { k: 'intro' });
P('Antes de Homem de Ferro, antes dos Vingadores e antes de Thanos, existia uma outra grande franquia de super-heróis que marcou gerações no cinema: os X-Men.',
  { k: 'montage', imgs: ['origens', 'xmen2000', 'confronto', 'primeira'], lines: ['ANTES DOS VINGADORES…', '…EXISTIAM OS X-MEN'] });
P('Durante mais de duas décadas, acompanhamos histórias de mutantes, guerras entre humanos e super-humanos, amizades destruídas, viagens no tempo e personagens que se tornaram verdadeiros ícones da cultura geek.',
  { k: 'words', lines: ['MUTANTES', 'GUERRAS', 'AMIZADES DESTRUÍDAS', 'VIAGENS NO TEMPO'], stagger: 1 });
P('Mas existe um problema: a cronologia dos X-Men é uma das mais confusas da história do cinema.',
  { k: 'fx', fx: 'glitch', lines: ['A CRONOLOGIA MAIS', 'CONFUSA DO CINEMA'] });
P('Temos duas gerações de atores, filmes que voltam no tempo, personagens que morrem e reaparecem, futuros alternativos e até mesmo uma franquia inteira conectada ao multiverso da Marvel.',
  { k: 'list', title: 'O PROBLEMA', items: ['2 gerações de atores', 'Filmes que voltam no tempo', 'Mortes que não são definitivas', 'Futuros alternativos', 'Conexão com o multiverso'], auto: 1 });
P('E agora, com Vingadores: Doutor Destino, personagens clássicos estão de volta.',
  { k: 'fx', fx: 'doom', lines: ['VINGADORES:', 'DOUTOR DESTINO'], sub: 'Os mutantes clássicos estão de volta' });
P('Então, antes de assistir ao novo filme, precisamos entender exatamente o que aconteceu.');
P('Esta é a história completa dos X-Men no cinema.', { k: 'title' });
HOLD(4.2, { k: 'words', lines: ['14 FILMES.', 'DUAS LINHAS TEMPORAIS.', 'UMA HISTÓRIA.'], stagger: 1, big: 1 });

// ───────────────────────── PARTE 1
P('Parte um. A primeira geração dos X-Men.', { k: 'part', n: 1, title: 'A PRIMEIRA GERAÇÃO DOS X-MEN' });
// 1. X-MEN (2000)
P('Filme um. X-Men, de 2000.', { k: 'film', n: 1 }, F(1));
P('Nossa história começa em 2000, com o primeiro filme dos X-Men.', { k: 'fx', fx: 'cerebro', lines: ['MANSÃO X'], sub: 'Escola Xavier para Jovens Superdotados' });
P('Aqui conhecemos um mundo no qual os mutantes já existem há algum tempo, mas ainda enfrentam forte preconceito da sociedade.', { k: 'words', lines: ['MUTANTES EXISTEM.', 'O PRECONCEITO TAMBÉM.'], stagger: 1 });
P('A história acompanha principalmente Logan, também conhecido como Wolverine, um homem misterioso que possui garras retráteis, sentidos aguçados e uma capacidade extraordinária de regeneração.',
  { k: 'cards', items: [{ name: 'LOGAN', alias: 'WOLVERINE', actor: 'Hugh Jackman', power: 'Garras retráteis · sentidos aguçados · regeneração', face: ['origens', .5, .45, .55] }] });
P('Durante sua jornada, ele conhece uma jovem mutante chamada Marie, conhecida como Vampira.',
  { k: 'cards', items: [{ name: 'LOGAN', alias: 'WOLVERINE', actor: 'Hugh Jackman', power: 'Garras · sentidos · regeneração', face: ['origens', .5, .45, .55] }, { name: 'MARIE', alias: 'VAMPIRA', actor: 'Anna Paquin', power: 'Absorve poderes e memórias pelo toque' }], from: 1 });
P('Ela possui a habilidade de absorver os poderes e até as memórias de outras pessoas pelo contato físico. Por isso, não consegue tocar alguém sem colocar essa pessoa em risco.');
P('Os dois acabam cruzando o caminho de Charles Xavier, o Professor X, fundador de uma escola que acolhe jovens mutantes.',
  { k: 'cards', items: [{ name: 'CHARLES XAVIER', alias: 'PROFESSOR X', actor: 'Patrick Stewart', power: 'Telepatia · usa o Cerebro' }] });
P('Na escola, Logan conhece outros integrantes dos X-Men: Ciclope, Jean Grey e Tempestade.',
  { k: 'img', src: 'xmen2000', f: [[.5, .45], [.5, .4]], z: [1, 1.12], tags: [['TEMPESTADE', .17, .85], ['JEAN GREY', .47, .85], ['CICLOPE', .76, .85]] });
P('Mas o grande conflito envolve Magneto, um poderoso mutante capaz de controlar o magnetismo.',
  { k: 'cards', items: [{ name: 'ERIK LEHNSHERR', alias: 'MAGNETO', actor: 'Ian McKellen', power: 'Controle do magnetismo e dos metais', villain: 1 }] });
P('Magneto acredita que os humanos nunca aceitarão os mutantes e pretende usar uma máquina para transformar líderes mundiais em mutantes durante uma reunião na Ilha Ellis, nos Estados Unidos.',
  { k: 'words', lines: ['O PLANO DE MAGNETO'], sub: 'Transformar líderes mundiais em mutantes · Ilha Ellis, EUA' });
P('O problema é que o processo de transformação é extremamente perigoso e pode matar as pessoas submetidas a ele.', { k: 'words', lines: ['RISCO:', 'MORTE'], warn: 1 });
P('Enquanto isso, o senador Robert Kelly, um político contrário aos mutantes, acaba sendo capturado e submetido a um experimento semelhante.',
  { k: 'cards', items: [{ name: 'ROBERT KELLY', alias: 'SENADOR', actor: 'Bruce Davison', power: 'Humano · político antimutante', human: 1 }] });
P('Wolverine, Vampira e os X-Men tentam impedir os planos de Magneto.', { k: 'img', src: 'xmen2000', f: [[.3, .4], [.7, .45]], z: [1.25, 1.3] });
P('No confronto final, Logan enfrenta a Irmandade de Mutantes e consegue ajudar a salvar os líderes mundiais.');
P('Magneto acaba preso, mas a rivalidade entre ele e Xavier continua.',
  { k: 'status', title: 'FIM DE X-MEN (2000)', items: [['Magneto', 'PRESO'], ['Senador Kelly', 'MORTO'], ['Wolverine', 'VIVO'], ['Vampira', 'VIVA']] });
P('E assim começa uma das maiores histórias da Marvel no cinema.');

// 2. X2
P('Filme dois. X2: X-Men United, de 2003.', { k: 'film', n: 2 }, F(2));
P('Três anos depois, os mutantes enfrentam uma ameaça ainda maior.', { k: 'fx', fx: 'teleport', lines: ['CASA BRANCA'], sub: 'Washington, D.C.' });
P('Em X2, conhecemos Kurt Wagner, o Noturno, um mutante capaz de se teletransportar.',
  { k: 'cards', items: [{ name: 'KURT WAGNER', alias: 'NOTURNO', actor: 'Alan Cumming', power: 'Teletransporte', face: ['x2', .42, .3, .42] }] });
P('Ele realiza um ataque à Casa Branca, mas logo descobrimos que existe uma manipulação por trás do ocorrido.', { k: 'img', src: 'x2', f: [[.5, .45], [.42, .35]], z: [1, 1.25] });
P('O responsável pelo verdadeiro plano é William Stryker, um militar que desenvolveu um ódio profundo pelos mutantes.',
  { k: 'cards', items: [{ name: 'WILLIAM STRYKER', alias: 'MILITAR', actor: 'Brian Cox', power: 'Humano · ódio aos mutantes', villain: 1, human: 1 }] });
P('Stryker invade a escola de Xavier, sequestra estudantes e consegue acesso ao Cerebro, a máquina utilizada pelo Professor X para localizar mutantes em qualquer lugar do planeta.',
  { k: 'fx', fx: 'cerebro', lines: ['CEREBRO'], sub: 'Localiza mutantes em qualquer lugar do planeta' });
P('Mas por que ele quer o Cerebro?', { k: 'words', lines: ['POR QUÊ?'], big: 1 });
P('Porque pretende utilizar a capacidade telepática de Charles para localizar e eliminar os mutantes de todo o mundo.', { k: 'fx', fx: 'cerebro', red: 1, lines: ['ALVO: TODOS', 'OS MUTANTES'] });
P('E existe algo ainda mais pessoal nessa história: Stryker possui uma ligação direta com o passado de Wolverine.', { k: 'img', src: 'origens', f: [[.5, .45], [.5, .4]], z: [1, 1.2] });
P('Foi ele quem participou dos experimentos responsáveis por transformar Logan em uma arma, implantando adamantium em seu esqueleto.', { k: 'words', lines: ['ADAMANTIUM'], sub: 'O metal implantado no esqueleto de Logan', metal: 1 });
P('Durante a fuga, Wolverine descobre mais informações sobre sua origem, enquanto os X-Men acabam precisando fazer algo impensável: trabalhar junto com Magneto e sua equipe.',
  { k: 'words', lines: ['X-MEN', '+', 'MAGNETO'], sub: 'Uma aliança impensável', stagger: 1 });
P('Sim, até mesmo antigos inimigos precisam se unir.');
P('No confronto final, Jean Grey utiliza seus poderes para segurar uma enorme quantidade de água e permitir que seus companheiros escapem de uma inundação.', { k: 'fx', fx: 'water', lines: ['O SACRIFÍCIO', 'DE JEAN GREY'] });
P('Ela aparentemente morre.');
P('Mas, nos momentos finais, vemos uma silhueta semelhante a uma fênix surgir na água.', { k: 'fx', fx: 'phoenix', soft: 1 });
P('Era uma pista do que estava por vir.');
P('Jean Grey ainda não havia mostrado todo o seu poder.',
  { k: 'status', title: 'FIM DE X2', items: [['Jean Grey', 'MORTA?'], ['William Stryker', 'MORTO'], ['Magneto', 'LIVRE'], ['Noturno', 'VIVO']] });

// 3. O CONFRONTO FINAL
P('Filme três. X-Men: O Confronto Final, de 2006.', { k: 'film', n: 3 }, F(3));
P('E chegamos a um dos acontecimentos mais importantes e trágicos da primeira trilogia.', { k: 'fx', fx: 'phoenix', soft: 1, lines: ['O FIM DA', 'PRIMEIRA TRILOGIA'] });
P('X-Men: O Confronto Final apresenta duas grandes ameaças.', { k: 'list', title: 'DUAS AMEAÇAS', items: ['1 · A cura mutante', '2 · A Fênix'] });
P('A primeira é uma descoberta científica: uma cura para a mutação.', { k: 'words', lines: ['A CURA', 'MUTANTE'], sub: 'Um tratamento que suprime a mutação', lab: 1 });
P('A empresa responsável desenvolve um tratamento capaz de suprimir as características mutantes.');
P('Isso divide a comunidade.', { k: 'split', left: ['ACEITAR A CURA', 'Viver como humanos'], right: ['RECUSAR A CURA', 'Não apagar quem são'] });
P('Alguns mutantes desejam abandonar seus poderes e viver como humanos.', { add: true });
P('Outros consideram a cura uma tentativa de apagar aquilo que são.', { add: true });
P('Magneto interpreta essa descoberta como uma ameaça e começa a organizar uma ofensiva contra os humanos.', { k: 'cards', items: [{ name: 'ERIK LEHNSHERR', alias: 'MAGNETO', actor: 'Ian McKellen', power: 'Organiza uma ofensiva contra os humanos', villain: 1 }] });
P('Mas a segunda ameaça é muito mais perigosa.', { k: 'words', lines: ['AMEAÇA Nº 2'], warn: 1, big: 1 });
P('Jean Grey retorna.', { k: 'img', src: 'confronto', f: [[.5, .5], [.48, .42]], z: [1, 1.35] });
P('Depois dos acontecimentos de X2, descobrimos que ela sobreviveu, mas seus poderes estão fora de controle.');
P('Uma personalidade extremamente poderosa, conhecida como Fênix, emerge de sua mente.', { k: 'img', src: 'confronto', f: [[.47, .45], [.47, .4]], z: [1.6, 2.2], tags: [['FÊNIX', .47, .2]] });
P('Professor X acredita que precisa controlá-la, enquanto Magneto pretende utilizar seu poder.', { k: 'split', left: ['PROFESSOR X', 'Quer controlá-la'], right: ['MAGNETO', 'Quer usar seu poder'], both: 1 });
P('A situação piora quando Jean mata Ciclope e, posteriormente, o próprio Charles Xavier.', { k: 'status', title: 'VÍTIMAS DA FÊNIX', items: [['Ciclope', 'MORTO'], ['Charles Xavier', 'MORTO']] });
P('É uma das cenas mais impactantes de toda a franquia.');
P('Wolverine percebe que Jean perdeu completamente o controle e que talvez seja o único capaz de detê-la.', { k: 'fx', fx: 'phoenix', lines: ['SÓ LOGAN', 'PODE DETÊ-LA'] });
P('No confronto final, ele se aproxima dela e utiliza suas garras para matá-la.', { k: 'fx', fx: 'claws' });
P('Enquanto isso, Magneto também é atingido por uma dose da cura mutante, mas a cena final sugere que seus poderes podem estar retornando.', { k: 'words', lines: ['MAGNETO CURADO?'], sub: 'Na cena final, uma peça de xadrez se move…' });
P('E uma cena após os créditos sugere que a consciência de Xavier sobreviveu, sendo transferida para outro corpo.', { k: 'fx', fx: 'cerebro', lines: ['CENA PÓS-CRÉDITOS'], sub: 'A consciência de Xavier em outro corpo' });
P('Portanto, mesmo depois de sua aparente morte, Charles ainda pode estar vivo.');
P('O filme termina deixando um universo completamente transformado.',
  { k: 'status', title: 'FIM DE O CONFRONTO FINAL', items: [['Ciclope', 'MORTO'], ['Jean Grey / Fênix', 'MORTA'], ['Charles Xavier', 'VIVO?'], ['Magneto', 'SEM PODERES?'], ['Wolverine', 'VIVO']] });
P('Mas essa não seria a última vez que veríamos esses personagens.');

// ───────────────────────── PARTE 2
P('Parte dois. O passado dos mutantes.', { k: 'part', n: 2, title: 'O PASSADO DOS MUTANTES' }, F(0));
P('Filme quatro. X-Men Origens: Wolverine, de 2009.', { k: 'film', n: 4 }, F(4));
P('Agora voltamos no tempo para entender a origem de um dos personagens mais importantes da franquia.', { k: 'clock', from: 2006, to: 1845, label: 'DE VOLTA AO SÉCULO XIX' });
P('James Howlett nasceu no século XIX, mas ficou conhecido como Logan.', { k: 'cards', items: [{ name: 'JAMES HOWLETT', alias: 'LOGAN', actor: 'Hugh Jackman', power: 'Nascido no século XIX' , face: ['origens', .5, .45, .55]}] });
P('Quando criança, descobre que possui habilidades regenerativas e garras ósseas que saem de suas mãos.', { k: 'img', src: 'origens', f: [[.5, .5], [.53, .45]], z: [1, 1.3], tags: [['GARRAS DE OSSO', .3, .2]] });
P('Ele também descobre que Victor Creed, conhecido como Dentes-de-Sabre, possui habilidades semelhantes.',
  { k: 'cards', items: [{ name: 'JAMES HOWLETT', alias: 'LOGAN', actor: 'Hugh Jackman', power: 'Regeneração · garras', face: ['origens', .5, .45, .55] }, { name: 'VICTOR CREED', alias: 'DENTES-DE-SABRE', actor: 'Liev Schreiber', power: 'Regeneração · garras · ferocidade', villain: 1 }], from: 1 });
P('Os dois crescem juntos e atravessam diferentes guerras ao longo da história.', { k: 'fx', fx: 'wars' });
P('Victor e Logan desenvolvem uma relação complicada: são praticamente irmãos, mas suas personalidades e seus valores são muito diferentes.', { k: 'split', left: ['LOGAN', 'Tem limites'], right: ['VICTOR', 'Não tem limites'], both: 1 });
P('Em determinado momento, Logan abandona uma equipe militar liderada por William Stryker.', { k: 'cards', items: [{ name: 'WILLIAM STRYKER', alias: 'MILITAR', actor: 'Danny Huston', power: 'Humano · líder da equipe', villain: 1, human: 1 }] });
P('Entretanto, quando pessoas importantes de seu passado são ameaçadas, ele acaba envolvido novamente nos experimentos de Stryker.');
P('É nesse contexto que acontece o famoso projeto Arma X.', { k: 'words', lines: ['PROJETO', 'ARMA X'], lab: 1, big: 1 });
P('Logan é submetido a um procedimento no qual seu esqueleto recebe um revestimento de adamantium, um metal extremamente resistente.', { k: 'fx', fx: 'lab', lines: ['ADAMANTIUM'], sub: 'Revestimento do esqueleto' });
P('O problema é que o procedimento transforma seu corpo em uma arma, mas também aumenta sua ligação com a violência e com o sofrimento.');
P('Ele precisa enfrentar Victor, Stryker e outros mutantes envolvidos no projeto.', { k: 'img', src: 'origens', f: [[.4, .5], [.62, .5]], z: [1.3, 1.3] });
P('O filme também apresenta uma versão de Deadpool, interpretada por Ryan Reynolds, que passa por experimentos e acaba transformada em uma espécie de superarma chamada Arma XI.',
  { k: 'cards', items: [{ name: 'WADE WILSON', alias: 'ARMA XI', actor: 'Ryan Reynolds', power: 'Versão experimental de Deadpool', villain: 1 }] });
P('Essa versão é muito diferente do Deadpool que conheceríamos posteriormente.');
P('No final, Logan consegue derrotar essa ameaça, mas Stryker dispara balas de adamantium em sua cabeça.', { k: 'fx', fx: 'shot' });
P('O impacto provoca uma perda de memória.', { k: 'fx', fx: 'glitch', lines: ['MEMÓRIA', 'APAGADA'] });
P('E é por isso que, nos primeiros filmes dos X-Men, Logan não se lembra claramente de seu passado.');
P('Esse filme é fundamental para compreender o passado do Wolverine, embora alguns detalhes tenham sido posteriormente contraditos pelos próprios filmes da franquia.',
  { k: 'status', title: 'FIM DE ORIGENS: WOLVERINE', items: [['Logan', 'SEM MEMÓRIA'], ['Arma XI', 'DERROTADO'], ['Stryker', 'VIVO'], ['Dentes-de-Sabre', 'VIVO']] });

// 5. PRIMEIRA CLASSE
P('Filme cinco. X-Men: Primeira Classe, de 2011.', { k: 'film', n: 5 }, F(5));
P('Agora deixamos de acompanhar Patrick Stewart e Ian McKellen e conhecemos versões jovens de Professor X e Magneto.',
  { k: 'split', left: ['GERAÇÃO CLÁSSICA', 'Patrick Stewart · Ian McKellen'], right: ['GERAÇÃO JOVEM', 'James McAvoy · Michael Fassbender'], both: 1 });
P('A história acontece principalmente em 1962, durante a Guerra Fria.', { k: 'clock', from: 1845, to: 1962, label: 'GUERRA FRIA' });
P('Charles Xavier é um jovem pesquisador que já possui habilidades telepáticas extraordinárias.', { k: 'cards', items: [{ name: 'CHARLES XAVIER', alias: 'JOVEM PROFESSOR X', actor: 'James McAvoy', power: 'Telepatia' }] });
P('Erik Lehnsherr, por sua vez, passou por uma infância traumática durante o Holocausto e possui uma capacidade impressionante de controlar metais.',
  { k: 'cards', items: [{ name: 'CHARLES XAVIER', alias: 'JOVEM PROFESSOR X', actor: 'James McAvoy', power: 'Telepatia' }, { name: 'ERIK LEHNSHERR', alias: 'JOVEM MAGNETO', actor: 'Michael Fassbender', power: 'Controle de metais' }], from: 1 });
P('Os dois acabam se conhecendo e descobrem que possuem um objetivo em comum: proteger os mutantes.', { k: 'words', lines: ['OBJETIVO COMUM:', 'PROTEGER OS MUTANTES'], stagger: 1 });
P('Mas existe uma ameaça chamada Sebastian Shaw.', { k: 'cards', items: [{ name: 'SEBASTIAN SHAW', alias: 'CLUBE DO INFERNO', actor: 'Kevin Bacon', power: 'Absorve energia', villain: 1 }] });
P('Shaw é um mutante capaz de absorver energia e pretende provocar uma guerra nuclear entre Estados Unidos e União Soviética.', { k: 'fx', fx: 'missiles', lines: ['EUA × URSS'], sub: 'O plano: uma guerra nuclear' });
P('Sua intenção é fazer com que os mutantes assumam o controle do mundo após a destruição da humanidade.');
P('Charles e Erik começam a recrutar outros mutantes.', { k: 'fx', fx: 'cerebro', lines: ['RECRUTAMENTO'] });
P('Entre eles estão Raven, que futuramente será conhecida como Mística, e Hank McCoy, o Fera.',
  { k: 'cards', items: [{ name: 'RAVEN', alias: 'MÍSTICA', actor: 'Jennifer Lawrence', power: 'Muda de forma' }, { name: 'HANK McCOY', alias: 'FERA', actor: 'Nicholas Hoult', power: 'Gênio · força e agilidade' }] });
P('A equipe tenta impedir os planos de Shaw durante a crise dos mísseis de Cuba.', { k: 'fx', fx: 'missiles', lines: ['CRISE DOS', 'MÍSSEIS DE CUBA'], sub: 'Outubro de 1962' });
P('Durante a batalha final, Erik consegue matar Shaw, mas sua relação com Charles se rompe.', { k: 'img', src: 'primeira', f: [[.5, .5], [.55, .55]], z: [1, 1.3], tags: [['A PRAIA DE CUBA', .5, .15]] });
P('Uma bala perdida durante o confronto atinge a coluna de Xavier, deixando-o sem os movimentos das pernas.', { k: 'fx', fx: 'shot' });
P('Erik acredita que os humanos continuarão sendo uma ameaça aos mutantes e decide seguir seu próprio caminho.', { k: 'img', src: 'primeira', f: [[.3, .5], [.78, .55]], z: [1.5, 1.5] });
P('Raven também se aproxima de Erik e passa a defender a ideia de que os mutantes não precisam esconder suas características.');
P('É assim que nasce a divisão entre Professor X e Magneto.', { k: 'split', left: ['PROFESSOR X', 'Coexistência'], right: ['MAGNETO', 'Proteção pela força'], vs: 1 });
P('Um quer coexistência.', { add: true });
P('O outro acredita na superioridade e na proteção dos mutantes pela força.', { add: true });
P('Essa história explica a origem da rivalidade mais importante da franquia.',
  { k: 'status', title: 'FIM DE PRIMEIRA CLASSE', items: [['Sebastian Shaw', 'MORTO'], ['Charles Xavier', 'PARAPLÉGICO'], ['Erik', 'VIRA MAGNETO'], ['Raven', 'VIRA MÍSTICA']] });

// 6. IMORTAL
P('Filme seis. Wolverine: Imortal, de 2013.', { k: 'film', n: 6 }, F(6));
P('Depois dos acontecimentos de O Confronto Final, Wolverine está profundamente abalado pela morte de Jean Grey.', { k: 'fx', fx: 'snow', lines: ['APÓS O', 'CONFRONTO FINAL'] });
P('Ele se isola e passa a viver carregando a culpa por ter matado a mulher que amava.');
P('Nesse período, recebe um convite para visitar o Japão.', { k: 'fx', fx: 'japan', lines: ['JAPÃO'] });
P('O convite vem de Yashida, um homem que Logan salvou durante a Segunda Guerra Mundial, quando a bomba atômica foi lançada sobre Nagasaki.', { k: 'clock', from: 2006, to: 1945, label: 'NAGASAKI · FLASHBACK' });
P('Yashida está envelhecido e deseja oferecer a Logan uma solução para sua imortalidade.', { k: 'cards', items: [{ name: 'ICHIRO YASHIDA', alias: 'O HOMEM SALVO EM NAGASAKI', actor: 'Hal Yamanouchi', power: 'Humano · quer o fator de cura', human: 1 }] });
P('Ele pretende remover o fator de cura do mutante e assumir para si essa capacidade.', { k: 'words', lines: ['FATOR DE CURA'], sub: 'O que Yashida realmente quer', lab: 1 });
P('Inicialmente, Logan perde sua regeneração e se torna vulnerável a ferimentos.', { k: 'fx', fx: 'heal', lines: ['REGENERAÇÃO', 'DESLIGADA'] });
P('Durante o filme, precisa enfrentar inimigos ligados à família Yashida, incluindo a Víbora e o Samurai de Prata.', { k: 'img', src: 'imortal', f: [[.5, .45], [.5, .35]], z: [1, 1.25], tags: [['SAMURAI DE PRATA', .5, .1]] });
P('A história representa uma fase em que Logan precisa aprender a viver sem depender da própria imortalidade.', { k: 'fx', fx: 'japan' });
P('No final, ele consegue recuperar seu fator de cura e derrotar seus adversários.', { k: 'status', title: 'FIM DE IMORTAL', items: [['Logan', 'CURA RECUPERADA'], ['Yashida', 'MORTO']] });
P('Mas a parte mais importante acontece depois dos créditos.', { k: 'words', lines: ['CENA PÓS-CRÉDITOS'], big: 1 });
P('Logan está em um aeroporto quando percebe que consegue movimentar objetos metálicos.', { k: 'fx', fx: 'metal', lines: ['DOIS ANOS DEPOIS…'] });
P('Magneto reaparece e avisa que existe uma ameaça envolvendo a humanidade e os mutantes.', { k: 'cards', items: [{ name: 'MAGNETO', alias: 'PODERES DE VOLTA', actor: 'Ian McKellen', power: 'Traz um aviso' }, { name: 'PROFESSOR X', alias: 'VIVO', actor: 'Patrick Stewart', power: 'Retorna após O Confronto Final' }], from: 1 });
P('Em seguida, Professor X também surge.', { add: true });
P('Os dois parecem precisar da ajuda de Wolverine para enfrentar um inimigo muito maior.');
P('E essa ameaça será apresentada no próximo filme.', { k: 'fx', fx: 'sentinel', lines: ['A AMEAÇA'] });

// 7. DIAS DE UM FUTURO ESQUECIDO
P('Filme sete. X-Men: Dias de um Futuro Esquecido, de 2014.', { k: 'film', n: 7 }, F(7));
P('Se existe um filme fundamental para entender a cronologia dos X-Men, é este.', { k: 'words', lines: ['O FILME MAIS', 'IMPORTANTE DA', 'CRONOLOGIA'], stagger: 1 });
P('Dias de um Futuro Esquecido começa em um futuro devastado.', { k: 'clock', from: 2013, to: 2023, label: 'UM FUTURO DEVASTADO' });
P('A humanidade criou máquinas conhecidas como Sentinelas.', { k: 'img', src: 'dofp', f: [[.5, .45], [.5, .3]], z: [1, 1.3], tags: [['SENTINELA', .5, .12]] });
P('Essas máquinas foram desenvolvidas para identificar e combater mutantes, mas evoluíram a ponto de representar uma ameaça para qualquer pessoa que carregue características genéticas relacionadas aos mutantes.', { k: 'fx', fx: 'sentinel', lines: ['ALVO:', 'GENE MUTANTE'] });
P('O planeta está praticamente dominado.', { k: 'img', src: 'dofp', f: [[.5, .7], [.5, .6]], z: [1.4, 1.6] });
P('Os X-Men sobreviventes vivem escondidos e tentam resistir.');
P('Entre eles estão Professor X, Magneto, Tempestade, Wolverine e outros integrantes da equipe.', { k: 'list', title: 'SOBREVIVENTES DE 2023', items: ['Professor X', 'Magneto', 'Tempestade', 'Wolverine', '…e outros'], auto: 1 });
P('A solução encontrada é enviar a consciência de Wolverine ao passado.', { k: 'fx', fx: 'timetravel' });
P('Graças ao seu fator de cura, Logan consegue sobreviver ao procedimento de viagem mental no tempo.');
P('Sua missão é voltar a 1973 e impedir um acontecimento decisivo.', { k: 'clock', from: 2023, to: 1973, label: 'MISSÃO: MUDAR O PASSADO' });
P('Naquele período, Mística está prestes a matar Bolivar Trask, um cientista responsável pelo desenvolvimento dos Sentinelas.',
  { k: 'cards', items: [{ name: 'RAVEN', alias: 'MÍSTICA', actor: 'Jennifer Lawrence', power: 'Quer matar Trask' }, { name: 'BOLIVAR TRASK', alias: 'CRIADOR DOS SENTINELAS', actor: 'Peter Dinklage', power: 'Humano · cientista', human: 1, villain: 1 }] });
P('O problema é que, se Trask morrer, sua morte poderá transformar Mística em uma referência para a construção das máquinas capazes de combater mutantes.', { k: 'chain', items: ['Mística mata Trask', 'Mística é capturada', 'Seu DNA vira modelo', 'Sentinelas imbatíveis'] });
P('Wolverine precisa encontrar o jovem Charles Xavier e o jovem Erik Lehnsherr.', { k: 'cards', items: [{ name: 'CHARLES', alias: '1973', actor: 'James McAvoy', power: 'Desanimado' }, { name: 'ERIK', alias: '1973', actor: 'Michael Fassbender', power: 'Preso' }] });
P('Mas Charles está profundamente desanimado, enquanto Erik está preso.');
P('A missão é extremamente complicada.');
P('Enquanto isso, os acontecimentos fazem com que Mística e Magneto entrem em conflito.', { k: 'split', left: ['MÍSTICA', '1973'], right: ['MAGNETO', '1973'], vs: 1 });
P('No final, Mística tem a oportunidade de matar Trask, mas decide não fazê-lo.', { k: 'words', lines: ['ELA NÃO ATIRA.'], big: 1 });
P('Essa escolha altera o futuro.', { k: 'fx', fx: 'timetravel', lines: ['O FUTURO MUDA'] });
P('A linha temporal em que os Sentinelas dominavam o planeta deixa de acontecer.', { k: 'fx', fx: 'sentinel', erase: 1 });
P('E temos uma das cenas mais importantes da franquia.');
P('Wolverine desperta em um futuro completamente diferente.', { k: 'clock', from: 1973, to: 2023, label: 'UM NOVO 2023', gold: 1 });
P('A escola de Xavier está funcionando novamente.', { k: 'status', title: 'O NOVO 2023', items: [['Escola Xavier', 'ABERTA'], ['Professor X', 'VIVO'], ['Jean Grey', 'VIVA'], ['Ciclope', 'VIVO']], gold: 1 });
P('Professor X está vivo.', { add: true });
P('Jean Grey está viva.', { add: true });
P('Ciclope também está vivo.', { add: true });
P('E muitos dos personagens que haviam morrido no futuro anterior aparecem novamente.');
P('Esse é o grande ponto de virada.', { k: 'map', stage: 'split' });
P('Os acontecimentos de Dias de um Futuro Esquecido alteram a continuidade dos filmes anteriores.');
P('O passado foi modificado e um novo futuro passou a existir.');
P('A partir daqui, precisamos entender que não há mais uma única linha temporal simples para toda a franquia.');

// ───────────────────────── PARTE 3
P('Parte três. A nova linha temporal.', { k: 'part', n: 3, title: 'A NOVA LINHA TEMPORAL' }, F(0));
P('Filme oito. Deadpool, de 2016.', { k: 'film', n: 8 }, F(8));
P('Enquanto os X-Men tradicionais vivem suas próprias histórias, conhecemos um personagem que mudaria completamente o estilo dessa franquia.', { k: 'fx', fx: 'fourth', lines: ['OI, SOU EU.'] });
P('Wade Wilson é um mercenário que descobre estar com câncer.', { k: 'cards', items: [{ name: 'WADE WILSON', alias: 'MERCENÁRIO', actor: 'Ryan Reynolds', power: 'Diagnóstico: câncer', human: 1 }] });
P('Desesperado para encontrar uma solução, aceita participar de um procedimento experimental.', { k: 'fx', fx: 'lab', lines: ['PROCEDIMENTO', 'EXPERIMENTAL'] });
P('O responsável pelo experimento é Ajax, também conhecido como Francis.', { k: 'cards', items: [{ name: 'FRANCIS', alias: 'AJAX', actor: 'Ed Skrein', power: 'Não sente dor', villain: 1 }] });
P('Wade é submetido a situações extremas que ativam seu fator de cura, mas deixam seu corpo completamente desfigurado.', { k: 'fx', fx: 'heal', lines: ['FATOR DE CURA', 'ATIVADO'] });
P('Em vez de simplesmente morrer, ele se transforma em Deadpool.', { k: 'img', src: 'deadpool', f: [[.6, .5], [.75, .5]], z: [1, 1.5], tags: [['DEADPOOL', .75, .2]] });
P('A partir daí, começa uma busca por vingança contra Francis e pelas respostas sobre o experimento.');
P('Durante sua jornada, conhecemos também Colossus e Míssil Adolescente Megassônico.', { k: 'img', src: 'deadpool', f: [[.5, .5], [.35, .5]], z: [1, 1.35], tags: [['MÍSSIL ADOLESCENTE MEGASSÔNICO', .32, .18]] });
P('Os dois são integrantes dos X-Men e tentam recrutar Deadpool para a equipe.', { k: 'cards', items: [{ name: 'COLOSSUS', alias: 'X-MEN', actor: 'Stefan Kapičić (voz)', power: 'Corpo de aço orgânico' }, { name: 'MÍSSIL ADOLESCENTE', alias: 'MEGASSÔNICO', actor: 'Brianna Hildebrand', power: 'Explosões de energia' }] });
P('É uma participação importante porque mostra que, nessa continuidade, os X-Men ainda estão presentes e possuem sua própria escola.', { k: 'fx', fx: 'cerebro', lines: ['A ESCOLA', 'CONTINUA ABERTA'] });
P('Mas Wade não tem exatamente o perfil de um herói tradicional.', { k: 'fx', fx: 'fourth', lines: ['HERÓI?', 'NEM TANTO.'] });
P('E é justamente essa mistura de humor, violência e referências à cultura pop que transforma o personagem em um fenômeno.',
  { k: 'status', title: 'FIM DE DEADPOOL', items: [['Francis / Ajax', 'MORTO'], ['Vanessa', 'VIVA'], ['Deadpool', 'VIVO']] });

// 9. APOCALIPSE
P('Filme nove. X-Men: Apocalipse, de 2016.', { k: 'film', n: 9 }, F(9));
P('Agora avançamos para 1983, na nova linha temporal criada depois de Dias de um Futuro Esquecido.', { k: 'clock', from: 1973, to: 1983, label: 'LINHA ALTERADA', gold: 1 });
P('Conhecemos En Sabah Nur, também conhecido como Apocalipse.', { k: 'img', src: 'apocalipse', f: [[.5, .45], [.5, .3]], z: [1, 1.3], tags: [['EN SABAH NUR', .5, .08]] });
P('Ele é considerado um dos primeiros e mais poderosos mutantes da história.', { k: 'cards', items: [{ name: 'EN SABAH NUR', alias: 'APOCALIPSE', actor: 'Oscar Isaac', power: 'Um dos primeiros mutantes', villain: 1, face: ['apocalipse', .5, .3, .35] }] });
P('Depois de permanecer adormecido por milhares de anos, desperta em uma sociedade completamente diferente daquela que conhecia.', { k: 'fx', fx: 'pyramid' });
P('Ao observar a humanidade, conclui que o mundo está corrompido e precisa ser destruído para que uma nova ordem seja construída.', { k: 'words', lines: ['DESTRUIR', 'PARA RECOMEÇAR'], warn: 1 });
P('Para realizar seus planos, começa a recrutar quatro seguidores, conhecidos como seus Cavaleiros.', { k: 'list', title: 'OS 4 CAVALEIROS', items: ['Magneto', 'Tempestade', 'Psylocke', 'Arcanjo'] });
P('Entre eles estão Magneto, Tempestade, Psylocke e Arcanjo.', { add: true, all: true });
P('Magneto havia tentado abandonar a violência e viver uma vida tranquila, mas uma tragédia pessoal o faz voltar a odiar os humanos.', { k: 'cards', items: [{ name: 'ERIK LEHNSHERR', alias: 'MAGNETO', actor: 'Michael Fassbender', power: 'Volta a odiar os humanos', villain: 1 }] });
P('Enquanto isso, Charles Xavier continua desenvolvendo sua escola e treinando novos mutantes.', { k: 'fx', fx: 'cerebro', lines: ['ESCOLA XAVIER', '1983'] });
P('Entre os jovens estão Jean Grey, Ciclope, Noturno e Mercúrio.', { k: 'list', title: 'A NOVA GERAÇÃO', items: ['Jean Grey · Sophie Turner', 'Ciclope · Tye Sheridan', 'Noturno · Kodi Smit-McPhee', 'Mercúrio · Evan Peters'], auto: 1 });
P('Apocalipse sequestra Xavier e tenta usar seus poderes para dominar o mundo.', { k: 'img', src: 'apocalipse', f: [[.5, .6], [.5, .45]], z: [1.3, 1.6] });
P('A equipe precisa se unir para impedir a destruição da humanidade.');
P('Durante o confronto final, Jean Grey libera uma parte extraordinária de seu potencial e consegue derrotar Apocalipse.', { k: 'fx', fx: 'phoenix', lines: ['JEAN GREY'], sub: 'Um primeiro vislumbre da Fênix' });
P('Ao final, Magneto decide abandonar a missão de destruir a humanidade.');
P('E vemos uma nova geração dos X-Men se formando.', { k: 'status', title: 'FIM DE APOCALIPSE', items: [['Apocalipse', 'DESTRUÍDO'], ['Magneto', 'DEIXA A LUTA'], ['Professor X', 'MENTOR'], ['Nova equipe', 'FORMADA']], gold: 1 });
P('Entre os integrantes mais importantes dessa equipe estão Ciclope, Jean Grey, Tempestade e Noturno.');
P('Professor X continua como mentor.');

// 10. LOGAN
P('Filme dez. Logan, de 2017.', { k: 'film', n: 10 }, F(10));
P('Agora chegamos a um dos filmes mais emocionantes de toda a história dos X-Men.', { k: 'fx', fx: 'road' });
P('Logan acontece em um futuro no qual os mutantes praticamente desapareceram.', { k: 'clock', from: 2023, to: 2029, label: 'UM FUTURO SEM MUTANTES', gray: 1 });
P('O próprio Wolverine está envelhecido, com seu fator de cura enfraquecido.', { k: 'fx', fx: 'heal', weak: 1, lines: ['FATOR DE CURA', 'ENFRAQUECIDO'] });
P('Seu esqueleto de adamantium começa a causar problemas ao organismo, e ele já não consegue se regenerar como antes.');
P('Professor X também está muito debilitado.', { k: 'fx', fx: 'cerebro', red: 1, lines: ['PROFESSOR X'], sub: 'Crises que liberam a telepatia sem controle' });
P('Sua condição neurológica provoca episódios de perda de controle de seus poderes telepáticos, podendo causar consequências catastróficas.');
P('Logan está tentando proteger Charles e mantê-lo escondido.', { k: 'fx', fx: 'road' });
P('Mas tudo muda quando uma menina chamada Laura aparece.', { k: 'img', src: 'logan', f: [[.5, .5], [.48, .45]], z: [1, 1.35], tags: [['LAURA · X-23', .45, .12]] });
P('Ela possui habilidades muito semelhantes às de Wolverine.', { k: 'cards', items: [{ name: 'LAURA', alias: 'X-23', actor: 'Dafne Keen', power: 'Garras · regeneração', face: ['logan', .45, .3, .35] }] });
P('Descobrimos que ela foi criada a partir de material genético de Logan, como parte de um projeto experimental.', { k: 'fx', fx: 'dna', lines: ['DNA DE LOGAN'] });
P('Laura é uma das crianças produzidas por uma organização chamada Transigen.', { k: 'words', lines: ['TRANSIGEN'], sub: 'Crianças mutantes criadas como armas', lab: 1 });
P('Essas crianças possuem habilidades mutantes extraordinárias, mas são perseguidas por aqueles que pretendem utilizá-las como armas.');
P('Logan acaba desenvolvendo uma relação afetiva com Laura e precisa protegê-la.', { k: 'img', src: 'logan', f: [[.4, .55], [.55, .5]], z: [1.3, 1.4] });
P('Durante a jornada, Charles morre após um episódio trágico, e Logan perde seu último grande amigo.', { k: 'status', title: 'UMA PERDA', items: [['Charles Xavier', 'MORTO']] });
P('No confronto final, Logan enfrenta uma versão clonada de si mesmo, chamada X-24.', { k: 'split', left: ['LOGAN', 'Envelhecido'], right: ['X-24', 'O clone'], vs: 1 });
P('Ele consegue salvar Laura e as outras crianças, mas acaba sendo mortalmente ferido.', { k: 'fx', fx: 'road', dusk: 1 });
P('Laura permanece ao lado dele até sua morte.');
P('O filme termina com Laura e os jovens mutantes seguindo em busca de um lugar seguro.', { k: 'status', title: 'FIM DE LOGAN', items: [['Logan', 'MORTO'], ['Charles Xavier', 'MORTO'], ['X-24', 'MORTO'], ['Laura', 'VIVA']] });
P('É o fim de uma versão de Wolverine, e uma despedida extremamente importante para o personagem.', { k: 'fx', fx: 'grave', lines: ['LOGAN'] });
P('Mas existe uma questão: Logan não deve ser tratado como o futuro obrigatório de todos os filmes dos X-Men.', { k: 'map', stage: 'logan' });
P('Sua posição exata na cronologia é ambígua, e a própria produção foi concebida com certa independência em relação às outras histórias.');

// 11. DEADPOOL 2
P('Filme onze. Deadpool 2, de 2018.', { k: 'film', n: 11 }, F(11));
P('Na sequência de sua primeira aventura, Wade Wilson tenta construir uma vida com Vanessa.', { k: 'words', lines: ['WADE', '♥', 'VANESSA'], stagger: 1 });
P('Mas sua felicidade é destruída quando ela é assassinada.', { k: 'status', title: 'UMA PERDA', items: [['Vanessa', 'MORTA']] });
P('Wade passa a enfrentar uma crise emocional e acaba envolvido em uma nova missão.', { k: 'fx', fx: 'fourth', lines: ['NOVA MISSÃO'] });
P('Ele conhece Russell Collins, um jovem mutante conhecido como Firefist.', { k: 'cards', items: [{ name: 'RUSSELL COLLINS', alias: 'FIREFIST', actor: 'Julian Dennison', power: 'Poderes de fogo' }] });
P('Russell possui poderes relacionados ao fogo e está preso em uma instituição que tenta controlar jovens mutantes.', { k: 'fx', fx: 'fire', lines: ['FIREFIST'] });
P('Nesse contexto, aparece Cable, um viajante do futuro que chega ao passado com a intenção de matar Russell.', { k: 'cards', items: [{ name: 'NATHAN SUMMERS', alias: 'CABLE', actor: 'Josh Brolin', power: 'Viajante do futuro' }, { name: 'RUSSELL', alias: 'O ALVO', actor: 'Julian Dennison', power: 'Firefist' }] });
P('Cable acredita que o menino se tornará responsável por uma tragédia em sua realidade.', { k: 'fx', fx: 'timetravel', lines: ['DO FUTURO'] });
P('Deadpool decide protegê-lo e acaba formando uma equipe chamada X-Force.', { k: 'words', lines: ['X-FORCE'], big: 1, metal: 1 });
P('Entre os integrantes está Dominó, uma mutante cuja habilidade está relacionada à sorte.', { k: 'cards', items: [{ name: 'DOMINÓ', alias: 'X-FORCE', actor: 'Zazie Beetz', power: 'Sorte' }] });
P('Depois de vários conflitos, Wade consegue impedir que Russell siga um caminho de violência.');
P('Cable também muda suas prioridades e decide ajudar o grupo.');
P('No final, seu dispositivo de viagem temporal permite que Wade altere acontecimentos do passado.', { k: 'fx', fx: 'timetravel', lines: ['VIAGEM NO TEMPO'] });
P('E aqui temos uma particularidade importante: as cenas após os créditos brincam com acontecimentos de outros filmes, inclusive com a versão de Deadpool apresentada em X-Men Origens: Wolverine.', { k: 'fx', fx: 'fourth', lines: ['PIADA', 'METALINGUÍSTICA'] });
P('São piadas metalinguísticas, e não devemos interpretar cada uma delas como uma nova regra definitiva do multiverso.',
  { k: 'status', title: 'FIM DE DEADPOOL 2', items: [['Vanessa', 'SALVA*'], ['Russell', 'SALVO'], ['Cable', 'FICA'], ['Arma XI', 'APAGADO*']], note: '* pelas cenas pós-créditos, em tom de piada' });

// 12. FÊNIX NEGRA
P('Filme doze. X-Men: Fênix Negra, de 2019.', { k: 'film', n: 12 }, F(12));
P('Agora voltamos para a equipe jovem apresentada em Primeira Classe.', { k: 'clock', from: 1983, to: 1992, label: 'LINHA ALTERADA', gold: 1 });
P('Em 1992, os X-Men já são conhecidos pela população e atuam em missões de resgate.', { k: 'words', lines: ['X-MEN:', 'HERÓIS PÚBLICOS'], stagger: 1 });
P('Durante uma missão no espaço, Jean Grey acaba absorvendo uma energia cósmica extremamente poderosa.', { k: 'fx', fx: 'space' });
P('Essa energia amplifica suas habilidades telepáticas e telecinéticas de maneira assustadora.', { k: 'fx', fx: 'phoenix', lines: ['FÊNIX', 'NEGRA'] });
P('A partir daí, Jean perde o controle progressivamente.');
P('Sua relação com Charles Xavier fica abalada porque ela descobre que ele havia bloqueado algumas de suas memórias para tentar protegê-la.', { k: 'fx', fx: 'glitch', lines: ['MEMÓRIAS', 'BLOQUEADAS'] });
P('Enquanto isso, uma raça alienígena liderada por Vuk tenta utilizar o poder da Fênix para seus próprios objetivos.', { k: 'cards', items: [{ name: 'VUK', alias: "LÍDER D'BARI", actor: 'Jessica Chastain', power: 'Alienígena metamorfa', villain: 1 }] });
P('O conflito coloca os X-Men contra uma de suas próprias integrantes.', { k: 'split', left: ['X-MEN', 'A equipe'], right: ['JEAN GREY', 'A Fênix'], vs: 1 });
P('Mística morre durante os acontecimentos, o que aprofunda ainda mais a crise da equipe.', { k: 'status', title: 'UMA PERDA', items: [['Mística (Raven)', 'MORTA']] });
P('Magneto também acaba envolvido na história, mas a situação foge do controle.');
P('No confronto final, Jean consegue aceitar e assumir o próprio poder.', { k: 'fx', fx: 'phoenix', lines: ['JEAN ACEITA', 'A FÊNIX'] });
P('Ela desaparece em uma manifestação extraordinária de energia.');
P('Charles decide deixar a liderança da escola, que passa a receber o nome de Escola Jean Grey para Jovens Superdotados.', { k: 'words', lines: ['ESCOLA JEAN GREY'], sub: 'para Jovens Superdotados', gold: 1 });
P('E é assim que termina essa fase da franquia jovem.', { k: 'status', title: 'FIM DE FÊNIX NEGRA', items: [['Mística', 'MORTA'], ['Jean Grey', 'TRANSCENDE'], ['Vuk', 'DESTRUÍDA'], ['Charles Xavier', 'SE AFASTA']] });

// 13. OS NOVOS MUTANTES
P('Filme treze. Os Novos Mutantes, de 2020.', { k: 'film', n: 13 }, F(13));
P('O universo dos mutantes também ganhou uma história de terror e suspense.', { k: 'fx', fx: 'horror', lines: ['TERROR'] });
P('Os Novos Mutantes acompanha cinco jovens que são mantidos em uma instituição secreta.', { k: 'img', src: 'novos', f: [[.5, .55], [.5, .25]], z: [1, 1.1] });
P('O local é administrado pela doutora Cecilia Reyes, que afirma estar ajudando os adolescentes a controlar seus poderes.', { k: 'cards', items: [{ name: 'CECILIA REYES', alias: 'A DOUTORA', actor: 'Alice Braga', power: 'Campo de força', villain: 1 }] });
P('Entre eles estão Dani Moonstar, Rahne Sinclair, Sam Guthrie, Roberto da Costa e Illyana Rasputin.', { k: 'list', title: 'OS CINCO JOVENS', items: ['Dani Moonstar · Blu Hunt', 'Rahne Sinclair · Maisie Williams', 'Sam Guthrie · Charlie Heaton', 'Roberto da Costa · Henry Zaga', 'Illyana Rasputin · Anya Taylor-Joy'], auto: 1 });
P('Cada um possui habilidades extraordinárias e traumas relacionados ao próprio passado.', { k: 'img', src: 'novos', f: [[.3, .35], [.5, .2]], z: [1.6, 1.8] });
P('Dani começa a manifestar poderes capazes de transformar os medos das pessoas em experiências aparentemente reais.', { k: 'fx', fx: 'horror', lines: ['MEDOS', 'QUE GANHAM FORMA'] });
P('A situação se torna cada vez mais perigosa quando uma entidade sobrenatural, conhecida como Urso Demoníaco, começa a aparecer.', { k: 'words', lines: ['URSO DEMONÍACO'], warn: 1, big: 1 });
P('Os jovens descobrem que não estão ali simplesmente para receber tratamento.', { k: 'fx', fx: 'lab', lines: ['NÃO É', 'TRATAMENTO'] });
P('Eles estão sendo mantidos em uma espécie de experimento.');
P('No fim, unem seus poderes para enfrentar a ameaça e conseguem escapar.', { k: 'status', title: 'FIM DE OS NOVOS MUTANTES', items: [['Os cinco jovens', 'ESCAPAM'], ['Dra. Cecilia Reyes', 'MORTA']] });
P('É uma produção com uma abordagem diferente da franquia tradicional.', { k: 'list', title: 'PRECISA VER?', items: ['Sem a equipe clássica', 'Conexão limitada', 'Não é essencial para Doutor Destino'], auto: 1 });
P('Não apresenta os X-Men clássicos como equipe e possui uma conexão bastante limitada com a história principal.');
P('Por isso, é interessante conhecer o filme, mas não é essencial para entender o retorno de Professor X, Magneto e Ciclope em Doutor Destino.');

// ───────────────────────── PARTE 4
P('Parte quatro. Os mutantes encontram o multiverso.', { k: 'part', n: 4, title: 'OS MUTANTES ENCONTRAM O MULTIVERSO' }, F(0));
P('Filme catorze. Deadpool & Wolverine, de 2024.', { k: 'film', n: 14 }, F(14));
P('Finalmente chegamos ao filme que conecta diretamente a antiga franquia dos X-Men com a estrutura do multiverso do MCU.', { k: 'fx', fx: 'tunnel' });
P('Deadpool & Wolverine.', { k: 'words', lines: ['DEADPOOL', '&', 'WOLVERINE'], stagger: 1, big: 1 });
P('Wade Wilson está vivendo uma vida relativamente normal e já não utiliza o uniforme de Deadpool.');
P('Entretanto, em uma tentativa de mudar seu destino, ele acaba entrando em contato com a Autoridade de Variância Temporal, a TVA.', { k: 'img', src: 'dw', f: [[.5, .5], [.5, .45]], z: [1, 1.2], tags: [['TVA', .82, .2]] });
P('Essa organização já havia sido apresentada na série Loki.');
P('Ela existe fora do tempo convencional e possui a capacidade de monitorar e intervir em diferentes linhas temporais.', { k: 'fx', fx: 'tunnel', lines: ['TVA'], sub: 'Autoridade de Variância Temporal' });
P('Wade conhece o agente chamado Senhor Paradoxo.', { k: 'cards', items: [{ name: 'SR. PARADOXO', alias: 'AGENTE DA TVA', actor: 'Matthew Macfadyen', power: 'Burocrata do tempo', villain: 1, human: 1 }] });
P('Paradoxo explica que a realidade de Deadpool está ameaçada por causa da morte de Wolverine.');
P('Segundo ele, Logan funcionava como um elemento fundamental para a estabilidade daquele universo, chamado de ser-âncora.', { k: 'words', lines: ['SER-ÂNCORA'], sub: 'Sem ele, a realidade se desfaz', gold: 1 });
P('Sem Wolverine, aquela realidade começaria a se deteriorar.', { k: 'fx', fx: 'glitch', lines: ['REALIDADE', 'EM COLAPSO'] });
P('Wade então decide procurar outro Logan.', { k: 'fx', fx: 'variants' });
P('Durante sua busca, encontra diversas variantes de Wolverine, até escolher uma versão extremamente problemática.');
P('Os dois acabam sendo enviados ao Vazio, um lugar para onde a TVA envia realidades e pessoas removidas de suas linhas temporais.', { k: 'fx', fx: 'void', lines: ['O VAZIO'] });
P('Lá, conhecem Cassandra Nova, irmã gêmea de Charles Xavier.', { k: 'cards', items: [{ name: 'CASSANDRA NOVA', alias: 'GÊMEA DE XAVIER', actor: 'Emma Corrin', power: 'Telepatia · manipula cérebros', villain: 1 }] });
P('Ela possui habilidades telepáticas e poderes capazes de manipular o cérebro de outras pessoas.');
P('Cassandra governa uma região do Vazio e pretende destruir outras realidades.', { k: 'fx', fx: 'void', red: 1 });
P('Wade e Logan descobrem que precisam enfrentar Paradoxo e impedir a utilização de uma máquina conhecida como Destroçador Temporal.', { k: 'words', lines: ['DESTROÇADOR', 'TEMPORAL'], warn: 1 });
P('Durante a aventura, encontramos personagens de diferentes franquias antigas da Marvel.', { k: 'list', title: 'OS ESQUECIDOS', items: ['Blade', 'Elektra', 'Laura', 'Gambit', 'Johnny Storm'] });
P('Entre eles estão Blade, Elektra, Laura, Gambit e Johnny Storm.', { add: true, all: true });
P('E essa é uma das cenas mais importantes para os fãs dos X-Men: Gambit finalmente ganha uma participação de destaque, interpretado por Channing Tatum.', { k: 'cards', items: [{ name: 'REMY LEBEAU', alias: 'GAMBIT', actor: 'Channing Tatum', power: 'Carrega objetos com energia cinética' }] });
P('No confronto final, Deadpool e Wolverine trabalham juntos para destruir a máquina e impedir a destruição de sua realidade.', { k: 'img', src: 'dw', f: [[.5, .5], [.5, .4]], z: [1.2, 1.5] });
P('Os dois conseguem sobreviver.');
P('A TVA intervém e a realidade de Wade é salva.');
P('E Wolverine acaba permanecendo ao lado de Deadpool.', { k: 'status', title: 'FIM DE DEADPOOL & WOLVERINE', items: [['Deadpool', 'VIVO'], ['Wolverine (variante)', 'VIVO'], ['Realidade de Wade', 'SALVA'], ['Sr. Paradoxo', 'DERROTADO']] });
P('Mas existe algo muito mais importante para o futuro da Marvel.', { k: 'map', stage: 'multi' });
P('A antiga franquia dos X-Men agora está diretamente conectada à narrativa multiversal do MCU.');
P('Isso não significa que todos os personagens foram transportados para a Terra-616.');
P('Significa que essas diferentes realidades podem se encontrar.');
P('E é exatamente esse conceito que abre caminho para o próximo grande evento.');

// ───────────────────────── PARTE 5
P('Parte cinco. Então, onde estamos agora?', { k: 'part', n: 5, title: 'ENTÃO, ONDE ESTAMOS AGORA?' }, F(0));
P('Agora precisamos organizar tudo o que acabamos de assistir.', { k: 'map', stage: 'orig' });
P('Primeiro, os X-Men da antiga Fox possuem uma continuidade própria.');
P('Nela, acompanhamos Charles Xavier, Magneto, Wolverine e diferentes gerações de mutantes.');
P('Mas Dias de um Futuro Esquecido modificou a história, criando uma nova realidade a partir dos acontecimentos de 1973.', { k: 'map', stage: 'split' });
P('É por isso que a franquia possui diferentes versões de personagens e acontecimentos que nem sempre se encaixam perfeitamente.', { k: 'map', stage: 'full' });
P('Enquanto isso, o MCU construiu sua própria continuidade.', { k: 'map', stage: 'multi' });
P('Nela, personagens como Namor já foram apresentados como mutantes, e outras produções trouxeram referências e variantes dos X-Men.', { k: 'list', title: 'MUTANTES NO MCU', items: ['Namor — apresentado como mutante', 'Professor X — Terra-838', 'Fera — outra realidade', 'Deadpool & Wolverine — a ponte'] });
P('Professor X apareceu na Terra-838, em Doutor Estranho no Multiverso da Loucura.', { add: true });
P('Fera apareceu em outra realidade em The Marvels.', { add: true });
P('E Deadpool & Wolverine estabeleceu uma ponte direta entre o universo cinematográfico da antiga Fox e a história do multiverso.', { add: true });
P('Portanto, existem três conceitos que precisamos guardar:', { k: 'list', title: 'GUARDE ISSO', items: ['1 · Os mutantes não começaram a existir agora', '2 · Os X-Men clássicos não são, automaticamente, da Terra-616', '3 · O multiverso permite que realidades se encontrem'], big: 1 });
P('Primeiro: os mutantes não começaram a existir apenas agora.', { add: true });
P('Segundo: os X-Men clássicos não são automaticamente os habitantes da Terra-616.', { add: true });
P('Terceiro: o multiverso permite que versões de diferentes realidades se encontrem.', { add: true });
P('E agora chegamos a Vingadores: Doutor Destino.');

// ───────────────────────── PARTE 6
P('Parte seis. Os X-Men em Vingadores: Doutor Destino.', { k: 'part', n: 6, title: 'OS X-MEN EM VINGADORES: DOUTOR DESTINO' }, F(0));
HOLD(3.0, { k: 'fx', fx: 'doom', lines: ['AVENGERS:', 'DOOMSDAY'], sub: 'Vingadores: Doutor Destino', reveal: 1 });
P('A Marvel confirmou o retorno de grandes nomes da antiga franquia.', { k: 'roster', items: [['PATRICK STEWART', 'Professor X'], ['IAN McKELLEN', 'Magneto'], ['JAMES MARSDEN', 'Ciclope'], ['KELSEY GRAMMER', 'Fera'], ['ALAN CUMMING', 'Noturno'], ['REBECCA ROMIJN', 'Mística'], ['CHANNING TATUM', 'Gambit']] });
P('Patrick Stewart está de volta como Professor X.', { add: true });
P('Ian McKellen retorna como Magneto.', { add: true });
P('James Marsden retorna como Ciclope.', { add: true });
P('Kelsey Grammer retorna como Fera.', { add: true });
P('Alan Cumming retorna como Noturno.', { add: true });
P('Rebecca Romijn retorna como Mística.', { add: true });
P('E Channing Tatum retorna como Gambit.', { add: true });
P('E isso já representa um acontecimento histórico para quem acompanha os X-Men há tantos anos.');
P('Mas existe outro detalhe fundamental.', { k: 'words', lines: ['MAS…'], big: 1 });
P('Os materiais oficiais mostram os X-Men envolvidos em um conflito contra Sentinelas, as máquinas que, historicamente, representam uma das maiores ameaças à população mutante.', { k: 'fx', fx: 'sentinel', lines: ['SENTINELAS', 'DE VOLTA'] });
P('No trailer final, Ciclope reúne sua equipe antes do confronto.', { k: 'img', src: 'xmen2000', f: [[.75, .4], [.76, .3]], z: [1.6, 2.0], tags: [['CICLOPE', .76, .85]] });
P('A frase é uma referência direta à tradição dos quadrinhos: “A mim, meus X-Men!”', { k: 'words', lines: ['“A MIM,', 'MEUS X-MEN!”'], comic: 1, big: 1 });
P('O filme também reúne personagens dos Vingadores, do Quarteto Fantástico e de outras realidades.', { k: 'list', title: 'O ENCONTRO', items: ['Vingadores', 'Quarteto Fantástico', 'X-Men', 'Outras realidades'], auto: 1 });
P('E o grande antagonista é Victor von Doom, interpretado por Robert Downey Jr.', { k: 'cards', items: [{ name: 'VICTOR VON DOOM', alias: 'DOUTOR DESTINO', actor: 'Robert Downey Jr.', power: 'O grande antagonista', villain: 1 }] });
P('A Disney descreve a história como uma colisão entre heróis de três universos distintos.', { k: 'fx', fx: 'collide', lines: ['3 UNIVERSOS'] });
P('Mas ainda precisamos descobrir exatamente de onde vem cada equipe, como esses encontros acontecerão e qual será a relação entre as diferentes linhas temporais.', { k: 'list', title: 'PERGUNTAS EM ABERTO', items: ['De onde vem cada equipe?', 'Como os encontros acontecem?', 'Como as linhas temporais se ligam?'], auto: 1, q: 1 });
P('Não podemos afirmar que os mutantes estão definitivamente se mudando para a Terra-616.', { k: 'words', lines: ['TERRA-616?'], sub: 'Ainda não confirmado', warn: 1 });
P('O que podemos afirmar é que eles estão participando de um grande evento multiversal.', { k: 'map', stage: 'doom' });
P('E isso muda completamente o lugar dos X-Men dentro do cinema da Marvel.');

// ───────────────────────── ENCERRAMENTO
P('O legado dos mutantes.', { k: 'part', n: 7, title: 'O LEGADO DOS MUTANTES', label: 'ENCERRAMENTO' }, F(0));
P('De 2000 até hoje, os X-Men construíram uma das histórias mais marcantes do cinema de super-heróis.', { k: 'montage', imgs: ['xmen2000', 'x2', 'confronto', 'origens', 'primeira', 'imortal', 'dofp', 'deadpool', 'apocalipse', 'logan', 'novos', 'dw'], fast: 1 });
P('Acompanhamos a amizade e a rivalidade entre Professor X e Magneto.', { k: 'split', left: ['PROFESSOR X', 'Amizade'], right: ['MAGNETO', 'Rivalidade'], vs: 1 });
P('Conhecemos a trajetória de Wolverine, desde sua infância até sua despedida.', { k: 'img', src: 'origens', f: [[.5, .5], [.5, .4]], z: [1, 1.2] });
P('Vimos Jean Grey descobrir um poder capaz de ameaçar o próprio planeta.', { k: 'img', src: 'confronto', f: [[.5, .5], [.47, .4]], z: [1, 1.4] });
P('Acompanhamos diferentes gerações de mutantes tentando encontrar seu lugar no mundo.', { k: 'img', src: 'xmen2000', f: [[.5, .5], [.5, .4]], z: [1, 1.15] });
P('E agora estamos diante da possibilidade de ver esses personagens dividindo a tela com os Vingadores e o Quarteto Fantástico.', { k: 'fx', fx: 'collide' });
P('Para quem cresceu assistindo aos filmes da antiga Fox, esse reencontro tem um significado especial.');
P('Porque os X-Men nunca foram apenas uma equipe de super-heróis.', { k: 'words', lines: ['IDENTIDADE', 'PRECONCEITO', 'AMIZADE', 'ACEITAÇÃO', 'SOBREVIVÊNCIA'], stagger: 1, from: 1 });
P('Eles são uma história sobre identidade, preconceito, amizade, aceitação e sobrevivência.', { add: true, all: true });
P('E talvez seja justamente por isso que continuam tão importantes.');
P('Agora quero saber de você:', { k: 'ask', items: ['Qual é o seu X-Men favorito?', 'Geração clássica ou geração jovem?', 'Quem você quer ver em Doutor Destino?'] });
P('Qual é o seu X-Men favorito?', { add: true });
P('Você prefere a geração clássica de Patrick Stewart e Ian McKellen ou a geração jovem de James McAvoy e Michael Fassbender?', { add: true });
P('E qual personagem você está mais ansioso para ver em Vingadores: Doutor Destino?', { add: true });
P('Comenta, deixa o like e se inscreve no canal.', { k: 'outro' });
P('Porque os mutantes estão de volta.');
HOLD(9, null);

export const SEGMENTS = S;
