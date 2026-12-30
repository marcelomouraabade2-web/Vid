// Configuração do site. Edite só este arquivo.
window.CONFIG = {
  // Nome e chamada que aparecem no topo
  siteName: 'Med por Gen Z',
  tagline: 'Medicina sem enrolação: resumos, videoaulas e macetes pra entender de verdade e mandar bem na prova.',

  // Supabase → Project Settings → API (a "anon public key" é pública por natureza; pode ficar aqui)
  supabaseUrl: 'https://rspqfxciesveirdfdfqn.supabase.co',
  supabaseAnonKey: 'sb_publishable_sBqcNEhVDdy02rliKQdW4A_ebzdpcTd',

  // ABAS do site: grande área → disciplinas. Edite à vontade (a ordem aqui é a ordem das abas).
  // Só aparecem no site as abas que já têm material. No painel, você também pode digitar uma aba nova.
  areas: {
    'Ciclo Básico': ['Anatomia', 'Fisiologia', 'Bioquímica', 'Histologia', 'Embriologia', 'Farmacologia', 'Patologia', 'Microbiologia', 'Parasitologia', 'Imunologia'],
    'Clínica Médica': ['Cardiologia', 'Pneumologia', 'Gastroenterologia', 'Nefrologia', 'Endocrinologia', 'Neurologia', 'Infectologia', 'Hematologia', 'Reumatologia', 'Semiologia'],
    'Pediatria': ['Neonatologia', 'Puericultura', 'Pneumopediatria', 'Infectopediatria'],
    'Cirurgia': ['Cirurgia Geral', 'Trauma', 'Urologia', 'Ortopedia'],
    'Ginecologia e Obstetrícia': ['Ginecologia', 'Obstetrícia'],
    'Medicina Preventiva': ['Epidemiologia', 'SUS', 'Bioestatística'],
    'Psiquiatria': []
  },

  // Acesso pago: link de pagamento (ex.: Mercado Pago) e WhatsApp para enviar o comprovante.
  // Deixe payLink vazio se ainda não for cobrar.
  price: '',        // ex.: 'R$ 29,90 por mês' (aparece no botão de acesso; vazio = não mostra)
  payLink: '',
  whatsapp: '5527995188912',
  whatsMsg: 'Olá! Quero acesso ao Med por Gen Z. Segue o comprovante.'
};
