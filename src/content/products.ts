/** Centro e raio de cada nó, medidos em pixels no PNG original da ÂncoraHUB (1300 x 1300). */
export const hubMark = { src: '/brand/ancorahub.png', size: 1300 } as const;

export type ProductId = 'sindancora' | 'ancorasign' | 'myprocess' | 'ancoradv' | 'ancoraline';

export type Product = {
  id: ProductId;
  name: string;
  /** O que o produto é, nas palavras de quem procura. Título da página dele. */
  headline: string;
  context: string;
  /** Uma linha, para o menu. */
  short: string;
  description: string;
  available: boolean;
  /** O que a tela mostra, quando os dados são de exemplo. */
  screenNote?: string;
  href: string;
  external?: boolean;
  /** Endereço oficial de entrada, para /portal-cliente. */
  login?: string;
  image: string;
  alt: string;
  /** Lado da tela que fica no recorte do celular. Sem ele, o esquerdo. */
  crop?: 'right';
  node: { x: number; y: number; r: number; tone: 'navy' | 'teal' | 'terra' };
  /** Largura do nome em "em" na fonte do letreiro, para ele ocupar a página de ponta a ponta. */
  widthEm: number;
};

export const products: Record<ProductId, Product> = {
  sindancora: {
    id: 'sindancora',
    name: 'SindÂncora',
    headline: 'App e sistema para gestão de condomínios.',
    context: 'Gestão condominial',
    short: 'Reservas, encomendas, documentos e manutenção.',
    description:
      'Reservas, encomendas e documentos do condomínio em um só lugar, para administradoras, síndicos e moradores.',
    available: true,
    href: '/app-sindico',
    login: 'https://sindancora.ancorahub.com.br/login',
    screenNote: 'Tela com dados fictícios',
    image: '/media/products/sindancora-vitrine.webp',
    alt: 'Início do SindÂncora com reservas aguardando aprovação, documentos a vencer e indicadores do condomínio',
    node: { x: 980, y: 855, r: 55, tone: 'teal' },
    widthEm: 5.117,
  },
  ancorasign: {
    id: 'ancorasign',
    name: 'ÂncoraSign',
    headline: 'Assinatura eletrônica de documentos.',
    context: 'Assinatura digital',
    short: 'Envio, assinatura eletrônica e evidências do documento.',
    description:
      'Envie documentos para assinatura, acompanhe o andamento e consulte as evidências de cada etapa.',
    available: true,
    href: '/ancorasign',
    login: 'https://ancorasign.ancorahub.com.br',
    image: '/media/products/ancorasign-editor.webp',
    alt: 'Editor do ÂncoraSign com a prévia do documento e o posicionamento de campos de assinatura',
    crop: 'right',
    node: { x: 319, y: 855, r: 55, tone: 'navy' },
    widthEm: 5.133,
  },
  myprocess: {
    id: 'myprocess',
    name: 'MyProcess',
    headline: 'API de consulta processual e publicações judiciais.',
    context: 'API jurídica',
    short: 'Processos e publicações judiciais dentro do seu software.',
    description:
      'Uma API conectada aos tribunais do país para levar consultas processuais e publicações judiciais ao seu software.',
    available: true,
    screenNote: 'Tela com dados fictícios',
    href: '/myprocess',
    login: 'https://api.serratech.tec.br/conta',
    image: '/media/products/showcase-myprocess.webp',
    alt: 'Portal MyProcess com volume de consultas, cota disponível e gráfico de uso da API em uma conta de exemplo',
    node: { x: 451, y: 537, r: 36, tone: 'teal' },
    widthEm: 4.959,
  },
  ancoradv: {
    id: 'ancoradv',
    name: 'ÂncorADV',
    headline: 'Software jurídico para escritórios de advocacia, em breve.',
    context: 'Escritórios de advocacia',
    short: 'A rotina do escritório em um só ambiente.',
    description:
      'Sistema para escritórios de advocacia de vários segmentos. Está em desenvolvimento para organizar a rotina e reunir as informações de trabalho.',
    available: false,
    screenNote: 'Prévia com dados fictícios',
    href: '/ancoradv',
    image: '/media/products/showcase-ancoradv.webp',
    alt: 'Prévia do painel do ÂncorADV com indicadores, agenda e processos de exemplo',
    node: { x: 846, y: 537, r: 36, tone: 'terra' },
    widthEm: 4.717,
  },
  ancoraline: {
    id: 'ancoraline',
    name: 'Âncora Line',
    headline: 'Marca, site e e-mail para a sua empresa.',
    context: 'Presença e marca',
    short: 'Site, e-mail e imagem profissional para a sua empresa.',
    description:
      'Posicionamento, identidade visual, canais e estrutura web para empresas que já entregam bem e precisam se apresentar à altura.',
    available: true,
    href: 'https://ancoraline.ancorahub.com.br',
    external: true,
    image: '/media/products/showcase-ancoraline.webp',
    alt: 'Página inicial da Âncora Line, com o título “Sua empresa já é profissional. Sua presença digital também precisa ser.”',
    node: { x: 649, y: 1094, r: 55, tone: 'navy' },
    widthEm: 5.213,
  },
};

export const hubOrder: ProductId[] = ['sindancora', 'ancorasign', 'myprocess', 'ancoradv', 'ancoraline'];

/** Telas da página do SindÂncora. Os ids são o contrato de /app-sindico?tela=<id>. */
export const sindancoraScreens = [
  {
    id: 'reservas',
    label: 'Reservas',
    src: '/media/products/sindancora-reservas.webp',
    width: 1920,
    height: 1650,
    title: 'O mês das áreas comuns em um calendário.',
    text: 'O morador pede a data, a gestão aprova e todas as áreas aparecem juntas, por mês ou por semana.',
    alt: 'Calendário de reservas do SindÂncora com salão de festas, churrasqueira, quadra e espaço gourmet',
  },
  {
    id: 'encomendas',
    label: 'Encomendas',
    src: '/media/products/sindancora-encomendas.webp',
    width: 1920,
    height: 1650,
    title: 'Da chegada na portaria até a retirada.',
    text: 'A portaria registra o pacote, o morador é avisado e a baixa mostra quem retirou e quando.',
    alt: 'Lista de encomendas do SindÂncora com unidade, recebimento, situação e botão para dar baixa',
  },
  {
    id: 'documentos',
    label: 'Documentos',
    src: '/media/products/sindancora-documentos.webp',
    width: 1920,
    height: 1650,
    title: 'Atas, contratos e laudos no lugar certo.',
    text: 'Cada arquivo fica em uma pasta, com validade e com acesso para os moradores ou só para a gestão.',
    alt: 'Documentos do SindÂncora em pastas, com categoria, visibilidade e validade de cada arquivo',
  },
  {
    id: 'manutencoes',
    label: 'Manutenções',
    src: '/media/products/sindancora-manutencoes.webp',
    width: 1920,
    height: 1418,
    title: 'Antecipe o que precisa de cuidado.',
    text: 'Organize as manutenções do condomínio e acompanhe prazos, responsáveis e registros.',
    alt: 'Manutenções preventivas do SindÂncora com recorrência, próxima data e situação',
  },
  {
    id: 'morador',
    label: 'Portal do morador',
    src: '/media/products/sindancora-morador.webp',
    width: 1920,
    height: 1566,
    title: 'O morador também ganha tempo.',
    text: 'Ele reserva, lê os comunicados, consulta documentos e acompanha as encomendas pelo portal ou pelo aplicativo.',
    alt: 'Portal do morador no SindÂncora com comunicados recentes e próximas reservas',
  },
  {
    id: 'lemeia',
    label: 'LemeIA',
    src: '/media/products/sindancora-lemeia.webp',
    width: 1920,
    height: 1290,
    title: 'Informação à mão para decidir.',
    text: 'A assistente consulta os documentos do condomínio, responde com a fonte e prepara comunicados.',
    alt: 'Conversa com a LemeIA sobre o horário do salão de festas, com o regimento interno como fonte',
  },
  {
    id: 'painel',
    label: 'Visão geral',
    src: '/media/products/sindancora-inicio.webp',
    width: 1920,
    height: 1518,
    title: 'O que espera por você vem primeiro.',
    text: 'Reservas para aprovar, documentos a vencer e ocorrências abertas em uma visão só. Veja e siga para a ação.',
    alt: 'Início do SindÂncora com reservas aguardando aprovação, pendências e indicadores do condomínio',
  },
] as const;
