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
    email: ''        // e-mail de contato e privacidade
  },
  termosVersao: '30/12/2026',

  // Acesso pago: link de pagamento (ex.: Mercado Pago) e WhatsApp para enviar o comprovante.
  // Deixe payLink vazio se ainda não for cobrar.
  price: '',        // ex.: 'R$ 29,90 por mês' (aparece no botão de acesso; vazio = não mostra)
  payLink: '',
  whatsapp: '5527995188912',

  // CONSULTA À IA (tutor de estudos). Deixe ativa: false até concluir a configuração do LEIA-ME (seção IA).
  // limiteDia deve ser igual ao IA_LIMITE_DIA da função no Supabase (só serve para mostrar o aviso).
  ia: { ativa: false, funcao: 'consulta-ia', limiteDia: 20 },
  whatsMsg: 'Olá! Quero acesso ao Med por Gen Z. Segue o comprovante.'
};
