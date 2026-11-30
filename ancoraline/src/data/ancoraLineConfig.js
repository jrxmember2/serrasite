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
      'Na primeira conversa, conta pra gente o que você já tem e o que precisa melhorar.',
    diagnosis:
      'Oi! Quero conversar sobre um diagnóstico do Âncora Line para minha empresa.',
    specialist:
      'Oi! Queria entender como o Âncora Line pode ajudar minha empresa.',
    packageMessage: (name) =>
      `Oi! Tenho interesse no ${name}. Podemos conversar sobre o que está incluído?`,
  },
  seo: {
    title: 'Âncora Line by Serratech | Marca, site e atendimento digital',
    description:
      'A Serratech cuida da identidade visual, do site e dos canais de atendimento da sua empresa. Veja o que cada pacote do Âncora Line inclui.',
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
    footer: 'Um produto da Serratech.',
    back: 'Voltar ao site da Serratech',
  },
  hero: {
    eyebrow: 'Marca e presença digital',
    headline: [
      'Sua empresa já é profissional.',
      'Sua presença digital também precisa ser.',
    ],
    description:
      'Ajudamos você a definir como apresentar seu negócio. No mesmo projeto, podemos cuidar da marca, do site e dos canais que você usa para atender.',
    disciplinesLabel: 'Frentes do Âncora Line',
    disciplines: ['Identidade', 'Web', 'Canais', 'Automação', 'Conteúdo'],
  },
  concept: {
    label: 'O conceito',
    title: 'Seu negócio cresceu. O site ficou para depois.',
    description:
      'Talvez a marca ainda seja a do começo, o Instagram tenha sido montado aos poucos e as mensagens do WhatsApp fiquem com quem estiver disponível para responder.',
    resolution:
      'Com o Âncora Line, a gente organiza o que o cliente encontra quando procura pela sua empresa. A marca, o site e o atendimento passam a refletir o negócio de hoje.',
    flow: [
      'O que sua empresa é',
      'Como ela se apresenta',
      'Como o mercado a percebe',
    ],
  },
  showcase: {
    label: 'Showcase',
    title: ['Veja o que entra', 'em um projeto.'],
    description:
      'Os três primeiros exemplos são do Estúdio Linha, um projeto fictício. O último mostra o painel do SindÂncora, sistema da Serratech.',
    items: [
      {
        id: 'identity',
        title: 'Identidade & posicionamento',
        description:
          'Com as mesmas fontes e cores no guia, no cartão e nas outras peças, a marca do Estúdio Linha fica fácil de reconhecer em materiais diferentes.',
      },
      {
        id: 'web',
        title: 'Sites & landing pages',
        description:
          'Na primeira tela, o visitante já entende o que o estúdio faz. Dá para conhecer os projetos e encontrar o contato tanto no computador quanto no celular.',
      },
      {
        id: 'channels',
        title: 'Canais & pré-atendimento',
        description:
          'O perfil mostra o trabalho do estúdio. No WhatsApp, a pessoa escolhe o tipo de projeto logo na primeira conversa, para a equipe já saber como atender.',
      },
      {
        id: 'data',
        title: 'Dados, SEO local & continuidade',
        description:
          'O painel do SindÂncora reúne informações que a equipe precisa acompanhar. Num projeto do Âncora Line, seguimos a mesma ideia com os dados do site e dos canais.',
      },
    ],
  },
  implementation: {
    label: 'Implantação',
    title: 'Qual pacote serve para a sua empresa?',
    description:
      'Veja o que muda de um pacote para outro. Antes de começar, combinamos o que entra no projeto, as etapas e o que você recebe na entrega.',
    packages: [
      {
        id: 'essencial',
        name: 'Essencial',
        tagline: 'Organize a casa.',
        audience:
          'Use a marca que você já tem para arrumar os canais da empresa.',
        price: 890,
        installment: 148.33,
        note: 'O Profissional é o primeiro pacote com criação de logo e site.',
        features: [
          'Diagnóstico rápido',
          'Organização do Instagram, com bio, foto e estrutura do perfil',
          'Perfil e capa no LinkedIn',
          'Configuração do WhatsApp Business',
          'Google Perfil da Empresa',
          'E-mail profissional e assinatura',
          '3 templates básicos com a marca atual',
        ],
      },
      {
        id: 'profissional',
        name: 'Profissional',
        tagline: 'Marca e site no mesmo pacote.',
        audience:
          'Para quem já atende clientes e quer atualizar a marca, organizar os canais e ter um site.',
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
        tagline: 'Mais páginas e opções de atendimento.',
        audience:
          'Para empresas que querem receber mais consultas pelo site e entender de onde vêm os contatos.',
        price: 2690,
        installment: 448.33,
        features: [
          'Tudo do Profissional',
          'Site com várias páginas e 1 landing page pensada para captar contatos',
          'Pré-atendimento no WhatsApp com triagem ou agendamento integrado',
          'GA4, Meta Pixel, Search Console e SEO local avançado',
          'Apresentação comercial em PDF interativo',
          'Manual simplificado de marca e narrativa comercial',
          'Calendário de 30 dias, templates para Instagram e LinkedIn e ajustes nos perfis dos sócios',
        ],
      },
      {
        id: 'custom',
        name: 'Custom',
        tagline: 'Projeto sob medida.',
        audience:
          'Para quem cuida de várias marcas ou unidades ou precisa de um portal ou integração sob medida.',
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
        steps: ['Diagnóstico', 'Escopo', 'Cronograma', 'Proposta sob medida'],
      },
    ],
  },
  comparison: {
    id: 'comparativo',
    title: 'Compare as entregas',
    summary: (upgrade) =>
      `O Profissional custa ${upgrade} a mais que o Essencial e inclui identidade visual e site institucional. O Estratégico inclui também uma landing page, triagem no WhatsApp e ferramentas para acompanhar os dados do site.`,
    custom: 'A definir na proposta',
    rows: [
      ['Diagnóstico e canais', 'Incluídos', 'Incluídos', 'Incluídos'],
      [
        'Identidade visual',
        'Marca atual',
        'Criação ou redesign',
        'Identidade e manual',
      ],
      [
        'Site institucional',
        'Fora do pacote',
        'One-page de até 5 seções',
        'Multipáginas',
      ],
      ['Landing page', 'Fora do pacote', 'Fora do pacote', '1 landing page'],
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
      'Depois da entrega, sua equipe pode cuidar do conteúdo. Se preferir, a Serratech pode produzir as publicações no estilo da sua marca, com um plano mensal opcional.',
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
    title: 'Quatro etapas até a entrega.',
    steps: [
      [
        'Diagnóstico',
        'Conversamos sobre o seu negócio, quem compra de você, o que já existe e o que precisa mudar primeiro.',
      ],
      [
        'Estratégia & identidade',
        'Definimos como apresentar seu negócio e como a marca vai aparecer, de acordo com o pacote.',
      ],
      [
        'Construção digital',
        'Organizamos os canais e colocamos no ar as páginas, os fluxos de atendimento e as integrações do projeto.',
      ],
      [
        'Entrega & ativação',
        'Conferimos o que foi feito e passamos os acessos e as instruções para sua equipe tocar o dia a dia.',
      ],
    ],
    scopeTitle: 'Serviços e custos à parte',
    scope:
      'Se o projeto precisar, você contrata à parte domínio, hospedagem, licenças de terceiros, gestão de tráfego pago, verba de mídia, fotografia ou captação presencial, impressão, registro de marca e integrações que não estiverem no pacote.',
  },
  faq: {
    title: 'Perguntas frequentes',
    items: [
      [
        'Sou obrigado a pagar mensalidade?',
        'A implantação tem preço de projeto. Depois da entrega, você pode cuidar do conteúdo com sua equipe. O Âncora Line Conteúdo é mensal e opcional.',
      ],
      [
        'Já tenho logo. Qual pacote escolho?',
        'Se a ideia é arrumar os canais e continuar com sua marca, o Essencial resolve. O Profissional inclui site e criação ou atualização da identidade visual.',
      ],
      [
        'Em quanto tempo fica pronto?',
        'Combinamos o prazo depois do diagnóstico. Ele depende do que entra no projeto, de quando recebemos os materiais e de como serão as aprovações.',
      ],
      [
        'Vocês cuidam de tráfego pago ou gravação?',
        'No Estratégico, configuramos as ferramentas para acompanhar os resultados. Se precisar de gestão de anúncios, verba para mídia ou captação presencial, você contrata esses itens à parte.',
      ],
      [
        'Posso começar no Profissional e evoluir depois?',
        'Sim. A gente aproveita o que já fez para incluir páginas, automações ou conteúdo em um novo projeto.',
      ],
      [
        'Como funciona o pagamento?',
        'Essencial, Profissional e Estratégico têm preço de projeto, com opção de pagamento em 6 parcelas. Para o Custom, o valor final vem na proposta sob medida.',
      ],
      [
        'Com quem ficam o site e os acessos?',
        'Os acessos ficam com você. Na entrega, mostramos como cuidar do site e dos canais incluídos no pacote.',
      ],
    ],
  },
  final: {
    title: 'O que vale arrumar primeiro?',
    description:
      'Mostre como sua empresa aparece hoje e conte onde estão as dificuldades. A gente começa por aí.',
  },
};
