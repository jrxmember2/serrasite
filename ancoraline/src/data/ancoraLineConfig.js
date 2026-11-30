export const ancoraLineConfig = {
  brand: 'Âncora Line',
  endorsement: 'by Serratech',
  url: 'https://ancoraline.ancorahub.com.br',
  company: { url: 'https://serratech.tec.br/' },
  contact: {
    whatsappNumber: '5527997232877',
    channel: 'WhatsApp',
    email: 'contato@serratech.tec.br',
    emailLabel: 'Prefiro falar por e-mail',
    firstStep:
      'Conte o que sua empresa já tem e o que quer melhorar. A Serratech ajuda a identificar por onde começar.',
    diagnosis:
      'Olá! Tenho interesse no Âncora Line da Serratech e gostaria de solicitar um diagnóstico para minha presença digital.',
    specialist:
      'Olá! Gostaria de conversar com um especialista da Serratech sobre o Âncora Line.',
    packageMessage: (name) =>
      `Olá! Tenho interesse no ${name} da Serratech e gostaria de conversar sobre o escopo e o próximo passo.`,
  },
  seo: {
    title:
      'Âncora Line by Serratech | Presença digital à altura da sua empresa',
    description:
      'Posicionamento, identidade visual, sites e canais digitais em um projeto da Serratech. Compare os pacotes do Âncora Line e solicite um diagnóstico.',
  },
  nav: [
    ['conceito', 'O conceito'],
    ['showcase', 'Showcase'],
    ['pacotes', 'Pacotes'],
    ['continuidade', 'Continuidade'],
    ['faq', 'FAQ'],
  ],
  ui: {
    skip: 'Ir para o conteúdo',
    menu: 'Menu',
    navigation: 'Navegação principal',
    diagnosis: 'Solicitar diagnóstico',
    specialist: 'Falar com especialista',
    packages: 'Ver pacotes',
    compare: 'Comparar pacotes',
    packageContact: 'Conversar sobre o pacote',
    continuityContact: 'Consultar plano de conteúdo',
    payment: 'ou 6x de',
    from: 'A partir de',
    month: '/mês',
    recommended: 'Recomendado',
    compareFeature: 'Entrega',
    compareSwipe: 'Deslize a tabela para ver os quatro pacotes.',
    pause: 'Pausar movimento',
    play: 'Retomar movimento',
    footer: 'Uma solução da Serratech.',
    back: 'Voltar ao site da Serratech',
  },
  hero: {
    eyebrow: 'Estruturação de presença digital',
    headline: [
      'Sua empresa já é profissional.',
      'Sua presença digital também precisa ser.',
    ],
    description:
      'Posicionamento, identidade e estrutura digital no mesmo lugar — para marcas que querem ser percebidas no mesmo nível em que já entregam.',
    disciplinesLabel: 'Frentes do Âncora Line',
    disciplines: ['Identidade', 'Web', 'Canais', 'Automação', 'Conteúdo'],
  },
  concept: {
    label: 'O conceito',
    title: 'À altura do que você já entrega.',
    description:
      'Sua empresa ganhou experiência. Sua presença digital ficou espalhada entre uma marca feita às pressas, um Instagram sem direção, um WhatsApp que depende de improviso e um site que já não acompanha o negócio.',
    resolution:
      'O Âncora Line reúne posicionamento, identidade e estrutura digital para aproximar o que sua empresa é de como o mercado a percebe.',
    flow: [
      'O que sua empresa é',
      'Como ela se apresenta',
      'Como o mercado a percebe',
    ],
  },
  showcase: {
    label: 'Showcase',
    title: ['Não entregamos peças.', 'Construímos presença.'],
    description:
      'Três estudos ilustrativos do Estúdio Linha e uma tela do SindÂncora, produto da Serratech, mostram como marca, site, atendimento e dados se conectam.',
    items: [
      {
        id: 'identity',
        title: 'Identidade & posicionamento',
        description:
          'Para um estúdio de arquitetura ser reconhecível em materiais diferentes, o estudo combina uma tipografia marcante com uma paleta curta. A identidade aparece no guia visual, no cartão e nas aplicações.',
      },
      {
        id: 'web',
        title: 'Sites & landing pages',
        description:
          'Quem chega ao site precisa entender rapidamente o que o estúdio faz. A página abre com a proposta, dá espaço aos projetos e mantém o contato acessível no desktop e no celular.',
      },
      {
        id: 'channels',
        title: 'Canais & pré-atendimento',
        description:
          'Consultas chegam de canais diferentes. O perfil apresenta o trabalho do estúdio, e a conversa começa com opções para identificar o tipo de projeto antes do atendimento.',
      },
      {
        id: 'data',
        title: 'Dados, SEO local & continuidade',
        description:
          'Quando os indicadores se espalham, fica difícil acompanhar o que mudou. O painel do SindÂncora exemplifica como reunir informações em uma tela. Em um projeto Âncora Line, essa organização se aplica aos indicadores do site e dos canais.',
      },
    ],
  },
  implementation: {
    label: 'Implantação',
    title: 'Escolha o que sua empresa precisa estruturar.',
    description:
      'Um projeto com escopo, etapas e entrega definidos. Cada pacote amplia a estrutura que sua empresa pode colocar em operação.',
    packages: [
      {
        id: 'essencial',
        name: 'Essencial',
        tagline: 'Organize a casa.',
        audience:
          'Para quem precisa organizar os canais usando a marca que já tem.',
        price: 890,
        installment: 148.33,
        note: 'Criação de logomarca e site estão disponíveis a partir do Profissional.',
        features: [
          'Diagnóstico rápido',
          'Instagram organizado (bio, foto e estrutura)',
          'Perfil e capa no LinkedIn',
          'WhatsApp Business estruturado',
          'Google Perfil da Empresa',
          'E-mail profissional e assinatura',
          '3 templates básicos com a marca atual',
        ],
      },
      {
        id: 'profissional',
        name: 'Profissional',
        tagline: 'Profissionalize marca e site.',
        audience:
          'Para empresas que já atuam no mercado e precisam profissionalizar marca, canais e site.',
        price: 1490,
        installment: 248.33,
        recommended: true,
        features: [
          'Tudo do Essencial',
          'Criação ou redesign da identidade visual (logomarca, paleta, tipografia e aplicações)',
          'Site institucional one-page de até 5 seções com WhatsApp, formulário e SEO local básico',
          'Posicionamento e proposta de valor',
          'Destaques do Instagram com capas e cartão digital interativo',
          'Apresentação institucional curta',
          'Kit de 6 posts, 6 Stories e 6 capas de Reels',
        ],
      },
      {
        id: 'estrategico',
        name: 'Estratégico',
        tagline: 'Prepare captação e tecnologia.',
        audience:
          'Para negócios que querem transformar a presença digital em um ativo de captação e autoridade.',
        price: 2690,
        installment: 448.33,
        features: [
          'Tudo do Profissional',
          'Site multipáginas e 1 landing page de alta conversão',
          'Pré-atendimento no WhatsApp com triagem ou agendamento integrado',
          'GA4, Meta Pixel, Search Console e SEO local avançado',
          'Apresentação comercial em PDF interativo',
          'Manual simplificado de marca e narrativa comercial',
          'Calendário de 30 dias, templates para Instagram e LinkedIn e alinhamento dos perfis dos sócios',
        ],
      },
      {
        id: 'custom',
        name: 'Custom',
        tagline: 'Desenhe um projeto sob medida.',
        audience:
          'Para organizações com múltiplas marcas ou unidades e operações com requisitos próprios.',
        price: 3990,
        startingAt: true,
        features: [
          'Estrutura para múltiplas marcas e unidades',
          'Branding aprofundado e naming',
          'Portais complexos',
          'Automações avançadas com IA',
          'Integrações CRM e ERP',
          'Desenvolvimento sob medida',
        ],
        steps: [
          'Diagnóstico',
          'Escopo',
          'Cronograma',
          'Proposta personalizada',
        ],
      },
    ],
  },
  comparison: {
    id: 'comparativo',
    title: 'Compare as entregas',
    summary: (upgrade) =>
      `Por mais ${upgrade}, o Profissional acrescenta identidade visual e site institucional. O Estratégico amplia a estrutura com landing page, triagem e dados.`,
    custom: 'Sob escopo',
    rows: [
      ['Diagnóstico e canais', 'Incluídos', 'Incluídos', 'Incluídos'],
      [
        'Identidade visual',
        'Marca atual',
        'Criação ou redesign',
        'Identidade e manual',
      ],
      ['Site institucional', '—', 'One-page de até 5 seções', 'Multipáginas'],
      ['Landing page', '—', '—', '1 landing page'],
      [
        'Atendimento',
        'WhatsApp Business',
        'WhatsApp e formulário no site',
        'Triagem ou agendamento',
      ],
      [
        'Dados e SEO',
        'Google Perfil da Empresa',
        'SEO local básico',
        'GA4, Pixel, Search Console e SEO local avançado',
      ],
      [
        'Materiais e conteúdo',
        '3 templates',
        'Kit de 18 peças e apresentação institucional',
        'PDF interativo, templates e calendário de 30 dias',
      ],
    ],
  },
  continuity: {
    label: 'Continuidade opcional',
    title: 'Âncora Line Conteúdo',
    description:
      'A estrutura é sua. Você pode assumir a comunicação internamente ou contratar a Serratech para manter a marca ativa com conteúdo alinhado ao posicionamento. A recorrência é 100% opcional.',
    formats: [
      'Post estático',
      'Carrossel',
      'Story estruturado',
      'LinkedIn',
      'Capa ou apoio de Reel',
    ],
    plans: [
      {
        name: 'Line Presença',
        volume: 'Até 4 conteúdos/mês',
        frequency: '1 por semana',
        price: 490,
      },
      {
        name: 'Line Constância',
        volume: 'Até 8 conteúdos/mês',
        frequency: '2 por semana',
        price: 790,
        recommended: true,
      },
      {
        name: 'Line Ativo',
        volume: 'Até 12 conteúdos/mês',
        frequency: 'Até 3 por semana',
        price: 1090,
      },
    ],
  },
  process: {
    label: 'Como funciona',
    title: 'Do diagnóstico à ativação.',
    steps: [
      [
        'Diagnóstico',
        'Mapeamos o negócio, o público, a estrutura atual e as prioridades do projeto.',
      ],
      [
        'Estratégia & identidade',
        'Definimos posicionamento e direção visual conforme o escopo contratado.',
      ],
      [
        'Construção digital',
        'Organizamos canais e implantamos as páginas, fluxos e integrações previstos.',
      ],
      [
        'Entrega & ativação',
        'Validamos a estrutura e entregamos os acessos e orientações para operar.',
      ],
    ],
    scopeTitle: 'Serviços e custos à parte',
    scope:
      'Quando necessários, domínio, hospedagem, licenças de terceiros, tráfego pago e verba de mídia, fotografia ou captação presencial, impressão gráfica, registro de marca e integrações fora do escopo são contratados à parte.',
  },
  faq: {
    title: 'Perguntas frequentes',
    items: [
      [
        'Sou obrigado a pagar mensalidade?',
        'A implantação é um projeto com entrega definida. Você pode cuidar da comunicação internamente ou contratar o Âncora Line Conteúdo de forma opcional.',
      ],
      [
        'Já tenho logo. Qual pacote escolho?',
        'O Essencial organiza os canais com sua marca atual. Se também precisa de um site ou de uma atualização na identidade, considere o Profissional.',
      ],
      [
        'Em quanto tempo fica pronto?',
        'O cronograma é definido após o diagnóstico, de acordo com o escopo, a disponibilidade dos materiais e as etapas de aprovação.',
      ],
      [
        'Vocês cuidam de tráfego pago ou gravação?',
        'A base técnica de mensuração integra o Estratégico. Gestão de tráfego, verba de mídia e captação presencial são contratadas à parte quando necessárias.',
      ],
      [
        'Posso começar no Profissional e evoluir depois?',
        'Sim. A estrutura já implantada serve de base para incluir páginas, automações ou conteúdo em um novo escopo.',
      ],
      [
        'Como funciona o pagamento?',
        'Essencial, Profissional e Estratégico têm um valor de implantação e opção em 6 parcelas. No Custom, o investimento final é definido na proposta personalizada.',
      ],
      [
        'Com quem ficam o site e os acessos?',
        'Na entrega, você recebe os acessos e a orientação necessária para operar os canais e a estrutura implantada.',
      ],
    ],
  },
  final: {
    title: 'Sua presença digital pode acompanhar o nível do seu trabalho.',
    description:
      'Conte como sua empresa se apresenta hoje. Vamos identificar o que vale estruturar primeiro.',
  },
};
