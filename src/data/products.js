import { siteConfig } from './siteContent';

function plansAction(productName, href) {
  return {
    label: 'Ver planos',
    ariaLabel: `Ver planos do ${productName}`,
    href,
  };
}

export const products = {
  sindancora: {
    id: 'sindancora',
    name: 'SindÂncora',
    area: 'Gestão condominial',
    status: 'Disponível',
    description:
      'Atendimento, manutenção e comunicação em um só lugar. Para síndicos, moradores e administradoras parceiras.',
    to: '/app-sindico',
    plans: plansAction(
      'SindÂncora',
      'https://sindancora.ancorahub.com.br/planos',
    ),
    image: '/media/products/showcase-sindancora.webp',
    alt: 'Painel do SindÂncora com indicadores, ações rápidas e navegação da gestão condominial',
    screen: 'Painel de gestão',
    source: 'Tela do sistema',
  },
  ancorasign: {
    id: 'ancorasign',
    name: 'ÂncoraSign',
    area: 'Assinatura eletrônica',
    status: 'Disponível',
    description:
      'Envie documentos para assinatura, acompanhe o andamento e consulte as evidências de cada etapa.',
    to: '/ancorasign',
    plans: plansAction('ÂncoraSign', `${siteConfig.ancoraSignUrl}/planos`),
    image: '/media/products/showcase-ancorasign.webp',
    alt: 'Editor de documentos com a área de prévia e o posicionamento de campos de assinatura',
    screen: 'Editor de assinaturas',
    source: 'Tela demonstrativa',
  },
  ancoradv: {
    id: 'ancoradv',
    name: 'ÂncorADV',
    area: 'Gestão de escritórios',
    status: 'Em breve',
    description:
      'Em desenvolvimento para organizar a rotina de escritórios de advocacia e reunir informações de trabalho em um só ambiente.',
    to: '/ancoradv',
    image: '/media/products/showcase-ancoradv.webp',
    alt: 'Prévia do painel jurídico com indicadores, agenda e processos de exemplo',
    screen: 'Painel operacional',
    source: 'Prévia com dados fictícios',
  },
  myprocess: {
    id: 'myprocess',
    name: 'MyProcess',
    area: 'Integração jurídica',
    description:
      'Uma API para integrar consultas processuais e publicações judiciais ao seu software, com controle de acesso e acompanhamento de uso.',
    to: '/myprocess',
    plans: plansAction('MyProcess', 'https://api.serratech.tec.br/planos'),
    image: '/media/products/showcase-myprocess.webp',
    alt: 'Portal MyProcess com volume de consultas, cota disponível e gráfico de uso da API em uma conta de exemplo',
    screen: 'Portal da API',
    source: 'Tela com dados fictícios',
  },
};

export const hubProducts = [
  products.sindancora,
  products.ancorasign,
  products.ancoradv,
];
export const portfolioProducts = [...hubProducts, products.myprocess];

export const sindancoraMaintenance = {
  id: 'manutencoes',
  image: '/media/products/panel-maintenance-index.webp',
  alt: 'Tela do SindÂncora com filtros e lista de manutenções do condomínio',
};
