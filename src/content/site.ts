const clean = (value?: string) => (value && /^https?:\/\//.test(value) ? value : '');

export const siteConfig = {
  name: 'Serratech',
  fullName: 'Serratech Soluções Digitais Corporativas e Condominiais',
  cnpj: '69.917.517/0001-46',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://serratech.tec.br',
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contato@serratech.tec.br',
  // Sede, como está nos termos publicados do ÂncoraSign. No site vai só a cidade.
  city: 'Vitória',
  state: 'ES',
  serviceRegion: 'Atendimento remoto e presencial sob agendamento',
  serviceHours: 'Segunda a sexta, das 9h às 18h',
  // Os canais públicos da empresa. A variável troca o endereço; em branco, o canal some do site.
  whatsappUrl: clean(process.env.NEXT_PUBLIC_WHATSAPP_URL ?? 'https://wa.me/5527997232877'),
  linkedinUrl: clean(process.env.NEXT_PUBLIC_LINKEDIN_URL ?? 'https://www.linkedin.com/company/serratech-es'),
  instagramUrl: clean(process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? 'https://www.instagram.com/ancorahub.serratech/'),
  // Propriedade "Site Serratech" do Google Analytics. O código é público e só entra em uso depois do sim da pessoa.
  measurementId: 'G-GFRYMZW2EX',
  // Pixel da Meta, conjunto de dados "Site Serratech". A variável troca o número. Em branco, o Pixel some do site,
  // e o aviso e as políticas deixam de falar em publicidade.
  pixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? '1357260046530257',
};

export const playStoreUrl =
  'https://play.google.com/store/apps/details?id=br.com.sindancora.app&hl=pt_BR';

export const contactTopics = [
  {
    name: 'Projetos e serviços',
    interests: ['Fábrica de software', 'Integração e automação', 'Infraestrutura e segurança'],
  },
  {
    name: 'Produtos',
    interests: ['ÂncoraHUB', 'SindÂncora', 'SindÂncora para administradora', 'ÂncoraSign', 'ÂncorADV', 'MyProcess'],
  },
  {
    name: 'Suporte e outros',
    interests: ['Suporte', 'Outro'],
  },
];

/** O que a pessoa espera do contato. Vai na URL (?objetivo=) e no texto da mensagem. */
export type ContactGoal = 'apresentacao' | 'proposta';

/** Contato já com o assunto escolhido. Os produtos não têm preço no site: tudo começa por aqui. */
export function contactHref(interest?: string, goal?: ContactGoal) {
  if (!interest) return '/contato#diagnostico';
  const query = new URLSearchParams({ interesse: interest });
  if (goal) query.set('objetivo', goal);
  return `/contato?${query}#diagnostico`;
}

/** Administradora de condomínios é cliente: o contato já abre com o assunto dela. */
export const managerTopic = 'SindÂncora para administradora';
export const managerHref = contactHref(managerTopic, 'apresentacao');
