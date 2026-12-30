// Configuração do site. Edite só este arquivo.
window.CONFIG = {
  // Nome e chamada que aparecem no topo
  siteName: 'Med por Gen Z',
  tagline: 'Medicina sem enrolação: resumos, videoaulas e macetes pra entender de verdade e mandar bem na prova.',

  // Supabase → Project Settings → API (a "anon public key" é pública por natureza; pode ficar aqui)
  supabaseUrl: 'https://rspqfxciesveirdfdfqn.supabase.co',
  supabaseAnonKey: 'sb_publishable_sBqcNEhVDdy02rliKQdW4A_ebzdpcTd',

  // ABAS do site: grande área → disciplinas (a ordem aqui é a ordem no site).
  // Edite à vontade. Só aparecem no site as abas/disciplinas que já têm material.
  // No painel você também pode digitar uma disciplina nova na hora de postar.
  areas: {
    'Ciclo Básico': {
      'Morfologia': ['Anatomia Humana', 'Neuroanatomia', 'Histologia', 'Embriologia'],
      'Funcional e molecular': ['Biologia Celular e Molecular', 'Bioquímica', 'Biofísica', 'Fisiologia', 'Genética'],
      'Agressão e defesa': ['Imunologia', 'Microbiologia', 'Parasitologia', 'Patologia Geral', 'Farmacologia'],
      'Saúde coletiva e pesquisa': ['Saúde Coletiva', 'Atenção Primária à Saúde', 'Epidemiologia', 'Bioestatística', 'Metodologia Científica'],
      'Humanidades e prática': ['Psicologia Médica', 'Antropologia e Sociologia em Saúde', 'Bioética e Ética Médica', 'Habilidades Médicas', 'Primeiros Socorros e Suporte Básico de Vida']
    },
    'Ciclo Clínico': {
      'Base clínica': ['Semiologia e Propedêutica', 'Patologia Especial', 'Farmacologia Clínica', 'Medicina Laboratorial', 'Diagnóstico por Imagem'],
      'Clínica Médica': ['Cardiologia', 'Pneumologia', 'Gastroenterologia', 'Hepatologia', 'Nefrologia', 'Endocrinologia e Metabologia', 'Hematologia', 'Oncologia', 'Reumatologia', 'Infectologia', 'Dermatologia', 'Neurologia', 'Psiquiatria', 'Geriatria', 'Alergia e Imunologia Clínica', 'Nutrologia', 'Cuidados Paliativos', 'Genética Médica'],
      'Saúde da Criança e da Mulher': ['Pediatria', 'Neonatologia', 'Ginecologia', 'Obstetrícia', 'Mastologia'],
      'Cirurgia': ['Técnica Cirúrgica', 'Anestesiologia', 'Cirurgia Geral', 'Cirurgia do Aparelho Digestivo', 'Coloproctologia', 'Cirurgia Vascular', 'Cirurgia Torácica', 'Cirurgia Cardiovascular', 'Cirurgia de Cabeça e Pescoço', 'Cirurgia Plástica e Queimados', 'Cirurgia Pediátrica', 'Neurocirurgia', 'Urologia', 'Ortopedia e Traumatologia', 'Otorrinolaringologia', 'Oftalmologia'],
      'Urgência, comunidade e medicina social': ['Urgência e Emergência', 'Medicina Intensiva', 'Medicina de Família e Comunidade', 'Medicina do Trabalho', 'Medicina Legal e Deontologia', 'Medicina Baseada em Evidências']
    },
    'Internato': {
      'Grandes áreas': ['Clínica Médica', 'Cirurgia Geral', 'Pediatria', 'Ginecologia e Obstetrícia', 'Medicina de Família e Comunidade', 'Saúde Coletiva', 'Saúde Mental'],
      'Plantão e cuidados críticos': ['Urgência e Emergência', 'Medicina Intensiva (UTI)', 'Ortopedia e Traumatologia', 'Prescrição e Condutas de Plantão'],
      'Carreira': ['Estágio Eletivo', 'Preparação para Residência']
    }
  },

  // IDENTIFICAÇÃO DO RESPONSÁVEL: aparece nos Termos de Uso, na Política de Privacidade e no rodapé.
  // Preencha antes de divulgar (exigido no comércio eletrônico: Decreto 7.962/2013, art. 2º).
  empresa: {
    nome: '',        // nome completo ou razão social
    documento: '',   // ex.: 'CNPJ 00.000.000/0001-00' ou 'CPF 000.000.000-00'
    endereco: '',    // endereço físico
    email: 'medporgenz@gmail.com'        // e-mail de contato e privacidade
  },
  termosVersao: '30/12/2026',

  // Acesso pago: link de pagamento (ex.: Mercado Pago) e WhatsApp para enviar o comprovante.
  // Deixe payLink vazio se ainda não for cobrar.
  price: '',        // ex.: 'R$ 29,90 por mês' (aparece no botão de acesso; vazio = não mostra)
  payLink: '',
  // PLANOS mostrados na página #planos. Preencha preço e link de pagamento de cada um.
  // Preço vazio = aparece "Consulte o valor" e o botão leva ao WhatsApp. Apague os planos que não for oferecer.
  planos: [
    { nome: 'Mensal', meses: 1, preco: '', detalhe: '', link: '' },
    { nome: 'Semestral', meses: 6, preco: '', detalhe: '', link: '', destaque: true },
    { nome: 'Anual', meses: 12, preco: '', detalhe: '', link: '' }
  ],
  liberacao: 'assim que o pagamento for confirmado', // prazo de liberação do acesso que aparece em "Como funciona"

  whatsapp: '5527998738400',
  email: 'medporgenz@gmail.com',
  whatsMsg: 'Olá! Quero acesso ao Med por Gen Z. Segue o comprovante.',

  // INDICAÇÃO: texto da recompensa mostrado ao aluno (você libera o bônus no painel → Números → Indicações).
  bonusIndicacao: 'dias extras de acesso',

  // QUEM FAZ: apresente-se. Use só informações reais e verificáveis (não invente títulos).
  sobre: {
    texto: 'O Med por Gen Z nasceu para deixar o estudo da medicina mais leve, organizado e direto ao ponto, sem enrolação.',
    equipe: [
      // { nome: 'Seu nome', papel: 'Criador(a) e autor(a) dos resumos', bio: 'Uma ou duas linhas sobre você.' }
    ],
    revisao: '' // ex.: 'Conteúdo revisado por ...' (somente se for verdade)
  },

  // DEPOIMENTOS da página de vendas: somente reais e com autorização por escrito de quem escreveu.
  depoimentos: [
    // { nome: 'Nome', info: '6º período', texto: 'O que a pessoa disse.' }
  ],

  // LITERATURA RECOMENDADA (página "Literatura"). Edite à vontade.
  literatura: [
    { area: 'Ciclo Básico', itens: [
      ['Anatomia orientada para a clínica', 'Keith L. Moore, Arthur F. Dalley, Anne M. R. Agur', 'Anatomia Humana'],
      ['Atlas de Anatomia Humana', 'Frank H. Netter', 'Anatomia Humana'],
      ['Sobotta: Atlas de Anatomia Humana', 'Friedrich Paulsen, Jens Waschke', 'Anatomia Humana'],
      ['Histologia Básica', 'L. C. Junqueira, José Carneiro', 'Histologia'],
      ['Embriologia Clínica', 'Keith L. Moore, T. V. N. Persaud', 'Embriologia'],
      ['Biologia Molecular da Célula', 'Bruce Alberts e colaboradores', 'Biologia Celular e Molecular'],
      ['Princípios de Bioquímica de Lehninger', 'David L. Nelson, Michael M. Cox', 'Bioquímica'],
      ['Tratado de Fisiologia Médica', 'Guyton & Hall (John E. Hall)', 'Fisiologia'],
      ['Imunologia Celular e Molecular', 'Abul K. Abbas, Andrew H. Lichtman, Shiv Pillai', 'Imunologia'],
      ['Microbiologia Médica', 'Patrick R. Murray e colaboradores', 'Microbiologia'],
      ['Parasitologia Humana', 'David Pereira Neves', 'Parasitologia'],
      ['Robbins & Cotran: Bases Patológicas das Doenças', 'Vinay Kumar, Abul K. Abbas, Jon C. Aster', 'Patologia'],
      ['Farmacologia Básica e Clínica', 'Bertram G. Katzung', 'Farmacologia'],
      ['As Bases Farmacológicas da Terapêutica', 'Goodman & Gilman', 'Farmacologia'],
      ['Epidemiologia Clínica: elementos essenciais', 'Robert H. Fletcher, Suzanne W. Fletcher', 'Epidemiologia']
    ]},
    { area: 'Ciclo Clínico', itens: [
      ['Semiologia Médica', 'Celmo Celeno Porto', 'Semiologia e Propedêutica'],
      ['Bates: Propedêutica Médica', 'Lynn S. Bickley', 'Semiologia e Propedêutica'],
      ['Medicina Interna de Harrison', 'Loscalzo, Fauci, Kasper e colaboradores', 'Clínica Médica'],
      ['Goldman-Cecil Medicina', 'Lee Goldman, Andrew I. Schafer', 'Clínica Médica'],
      ['Braunwald: Tratado de Doenças Cardiovasculares', 'Libby, Bonow e colaboradores', 'Cardiologia'],
      ['Nelson: Tratado de Pediatria', 'Robert M. Kliegman e colaboradores', 'Pediatria'],
      ['Obstetrícia de Williams', 'F. Gary Cunningham e colaboradores', 'Obstetrícia'],
      ['Rezende: Obstetrícia', 'Jorge de Rezende Filho', 'Obstetrícia'],
      ['Berek & Novak: Tratado de Ginecologia', 'Jonathan S. Berek', 'Ginecologia'],
      ['Sabiston: Tratado de Cirurgia', 'Courtney M. Townsend Jr. e colaboradores', 'Cirurgia Geral'],
      ['Compêndio de Psiquiatria', 'Kaplan & Sadock', 'Psiquiatria'],
      ['Tratado de Medicina de Família e Comunidade', 'Gustavo Gusso, José M. C. Lopes (org.)', 'Medicina de Família e Comunidade']
    ]},
    { area: 'Internato e plantão', itens: [
      ['Medicina Ambulatorial: condutas de atenção primária baseadas em evidências', 'Bruce B. Duncan e colaboradores', 'Atenção primária'],
      ['Protocolos e cadernos de atenção do Ministério da Saúde', 'Ministério da Saúde', 'gratuito, gov.br/saude'],
      ['Protocolos Clínicos e Diretrizes Terapêuticas (PCDT)', 'Ministério da Saúde / Conitec', 'gratuito, gov.br/conitec'],
      ['Diretrizes das sociedades de especialidade', 'SBC, SBP, FEBRASGO, SBPT, SBD, entre outras', 'quase sempre gratuitas nos sites oficiais']
    ]},
    { area: 'Para pesquisar artigos', itens: [
      ['PubMed', 'National Library of Medicine (EUA)', 'pubmed.ncbi.nlm.nih.gov'],
      ['SciELO', 'Biblioteca científica eletrônica', 'scielo.org'],
      ['Biblioteca Virtual em Saúde (BVS)', 'BIREME / OPAS', 'bvsalud.org'],
      ['Portal de Periódicos CAPES', 'acesso pela sua faculdade', 'periodicos.capes.gov.br']
    ]}
  ]
};
