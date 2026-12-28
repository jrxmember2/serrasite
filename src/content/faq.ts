import type { Row } from '@/components/page/Blocks';

/* Perguntas que chegam antes da contratação. Viram uma seção da página e os dados estruturados dela.
   Só entra resposta que o produto já cumpre: as de ÂncoraSign, SindÂncora e MyProcess seguem o que os sites
   dos produtos e a documentação pública da API declaram. */

export const factoryFaq: Row[] = [
  { title: 'O que é uma fábrica de software?', text: 'É uma empresa que projeta, constrói e mantém sistemas para outras empresas. A Serratech cuida do projeto do primeiro diagnóstico à evolução do sistema.' },
  { title: 'Quanto custa um software sob medida?', text: 'Depende do que o sistema precisa fazer. O diagnóstico define escopo, prioridades, prazo e investimento, e você decide antes de a construção começar.' },
  { title: 'Quanto tempo leva?', text: 'O prazo é definido junto com o escopo. As entregas são feitas por etapas, para a sua equipe usar, validar e corrigir a rota.' },
  { title: 'Vocês assumem um sistema que já existe?', text: 'Sim. Fazemos correções, melhorias e modernização planejada em sistemas que já fazem parte do negócio.' },
  { title: 'Sistema sob medida ou produto pronto?', text: 'Se um produto do ÂncoraHUB já resolve a sua rotina, comece por ele. Quando a operação é muito própria, o caminho é uma integração ou um sistema sob medida.' },
  { title: 'Onde a Serratech atende?', text: 'Estamos em Vitória, no Espírito Santo. Atendemos a distância e, com hora marcada, também presencialmente.' },
];

export const hubFaq: Row[] = [
  { title: 'O que é o ÂncoraHUB?', text: 'É o conjunto de produtos próprios da Serratech. Hoje reúne SindÂncora, ÂncoraSign, MyProcess e Âncora Line. O ÂncorADV está em desenvolvimento.' },
  { title: 'Preciso contratar todos os produtos?', text: 'Não. Cada um funciona sozinho. Você escolhe o que resolve a sua rotina, e a proposta sai dessa conversa.' },
  { title: 'Qual produto serve para condomínios?', text: 'O SindÂncora, com reservas, encomendas, documentos, avisos e manutenção. Para assinar atas e contratos com fornecedores, o ÂncoraSign.' },
  { title: 'E para escritórios de advocacia?', text: 'O ÂncoraSign, para honorários e procurações, e o MyProcess, que leva processos e publicações judiciais para o sistema do escritório.' },
];

export const sindancoraFaq: Row[] = [
  { title: 'Funciona no computador e no celular?', text: 'Sim. O sistema abre no navegador do computador e do celular. Para Android, há um aplicativo na Google Play.' },
  { title: 'O morador também usa?', text: 'Sim. No portal, ele reserva áreas comuns, lê comunicados, consulta documentos, abre ocorrências e acompanha as encomendas.' },
  { title: 'Uma administradora cuida de vários condomínios na mesma conta?', text: 'Sim. A carteira inteira fica em uma conta, e cada pessoa da equipe vê o que o perfil dela permite.' },
  { title: 'O que a LemeIA faz?', text: 'É a assistente do SindÂncora. Ela consulta os documentos do condomínio, responde com a fonte e ajuda a preparar comunicados. A decisão continua com quem faz a gestão.' },
  { title: 'Quanto custa o SindÂncora?', text: 'O valor considera o tamanho da carteira e o que a gestão vai usar. Conte o seu cenário e receba uma proposta.' },
];

export const signFaq: Row[] = [
  { title: 'A assinatura eletrônica tem validade jurídica?', text: 'A MP 2.200-2/2001 e a Lei 14.063/2020 reconhecem a assinatura eletrônica. Para contratos que a lei exige em forma especial, confirme com o seu advogado.' },
  { title: 'O que é o selo ICP-Brasil?', text: 'É uma assinatura digital feita com certificado da Infraestrutura de Chaves Públicas Brasileira, aplicada ao documento concluído. Qualquer pessoa pode enviar o PDF ao verificador do ITI e conferir que o arquivo não foi alterado.' },
  { title: 'Quem assina precisa criar conta ou instalar algo?', text: 'Não. A pessoa recebe o link, abre no navegador do celular, confirma o código e assina.' },
  { title: 'Que documentos posso enviar?', text: 'Contratos, propostas, procurações, atas de assembleia, termos de adesão, distratos e autorizações, por exemplo.' },
  { title: 'Dá para integrar com o meu sistema?', text: 'Sim. Há API, webhooks e documentação OpenAPI, conforme a contratação.' },
];

export const processFaq: Row[] = [
  { title: 'De onde vêm os dados?', text: 'Das fontes públicas do CNJ: o DataJud, com a capa e as movimentações do processo, e o Diário de Justiça Eletrônico Nacional (DJEN), com as publicações. A pesquisa de acórdãos usa o acervo aberto do STJ.' },
  { title: 'Preciso ficar consultando o mesmo processo?', text: 'Não. Cadastre o processo ou a OAB no monitoramento, e a API avisa o seu sistema por webhook.' },
  { title: 'Como funciona a autenticação?', text: 'Por chave, no cabeçalho X-API-Key. Você cria e revoga as chaves no portal, uma para cada integração.' },
  { title: 'E se o meu escritório não tem equipe técnica?', text: 'A Serratech também faz integração de sistemas. Conte qual sistema o escritório usa e avaliamos o caminho.' },
  { title: 'Quanto custa o MyProcess?', text: 'A proposta considera o volume de consultas da sua aplicação.' },
];
