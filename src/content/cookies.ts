import type { Policy } from './policy';
import { siteConfig } from './site';

/* Política de Cookies do site institucional. Escrita a partir do que o navegador guarda de fato. O que depende de
   autorização está em src/lib/tracking.ts: serviço novo lá pede texto novo aqui e no aviso (consent.ts). */
const ads = Boolean(siteConfig.pixelId);

export const cookiePolicy: Policy = {
  title: 'Política de Cookies',
  updatedAt: '28 de dezembro de 2026',
  version: '1.1',
  summary: `O que este site guarda no seu navegador, para que serve, por quanto tempo fica e como você muda de ideia. Cookies de estatística ${ads ? 'e de publicidade ' : ''}só entram com a sua autorização.`,
  scopeNote:
    'Vale para o site serratech.tec.br. SindÂncora, ÂncoraSign, MyProcess e Âncora Line têm endereço próprio e usam cookies conforme as regras de cada um.',
  highlights: [
    {
      term: 'Nada antes do seu sim',
      detail: `O Google Analytics ${ads ? 'e o Pixel da Meta só são carregados' : 'só é carregado'} depois que você aceita. Recusar não tira nada do site.`,
    },
    {
      term: 'Só o necessário fica sempre',
      detail: 'O que funciona sem autorização protege o site contra robôs e lembra as suas escolhas.',
    },
    {
      term: 'Você muda quando quiser',
      detail: 'O link "Preferências de cookies", no rodapé de qualquer página, reabre a pergunta.',
    },
  ],
  sections: [
    {
      id: 'o-que-sao',
      title: 'O que são cookies',
      blocks: [
        {
          type: 'p',
          text: 'Cookies são pequenos arquivos que um site grava no navegador para lembrar uma informação. O armazenamento local faz algo parecido, sem enviar o dado de volta a cada página. Esta política cobre os dois.',
        },
      ],
    },
    {
      id: 'necessarios',
      title: 'Necessários, sempre ligados',
      blocks: [
        { type: 'p', text: 'Fazem o site funcionar. Nenhum deles guarda o seu nome, e-mail ou mensagem.' },
        {
          type: 'defs',
          items: [
            {
              term: 'serratech-cookies',
              detail: 'Armazenamento local, gravado por este site. Guarda a sua resposta ao aviso de cookies e vale por 12 meses.',
            },
            {
              term: 'serratech-intro',
              detail:
                'Armazenamento da sessão, gravado por este site. Lembra que a animação de abertura já tocou, para não repetir. É apagado quando você fecha a aba.',
            },
            {
              term: 'cf.turnstile.u',
              detail:
                'Armazenamento local da Cloudflare, no endereço challenges.cloudflare.com. Só aparece se você começar a preencher o formulário de contato e faz parte da verificação contra robôs. Fica até você limpar os dados do navegador.',
            },
            {
              term: '__cf_bm',
              detail:
                'Cookie da Cloudflare, gravado apenas quando a proteção contra robôs entra em ação. Ajuda a separar pessoas de acessos automatizados. Expira após 30 minutos sem uso.',
            },
            {
              term: 'cf_clearance',
              detail:
                'Cookie da Cloudflare, gravado apenas se ela pedir uma verificação antes de abrir a página. Registra que você já passou por ela. Dura 30 minutos no ajuste padrão.',
            },
          ],
        },
      ],
    },
    {
      id: 'estatisticas',
      title: 'Estatísticas, com a sua autorização',
      blocks: [
        {
          type: 'p',
          text: 'Usamos o Google Analytics para saber quantas pessoas visitam o site, de onde elas vêm, quais páginas abrem e se entram em contato. Também chegam ao Google dados técnicos, como o tipo de aparelho e a região aproximada. Segundo o Google, o endereço IP não é guardado.',
        },
        {
          type: 'defs',
          items: [
            {
              term: '_ga',
              detail: 'Cookie gravado neste site pelo Google Analytics. Distingue um navegador de outro por um número sorteado. Dura até 2 anos.',
            },
            {
              term: `_ga_${siteConfig.measurementId.slice(2)}`,
              detail: 'Cookie gravado neste site pelo Google Analytics. Lembra que as páginas abertas fazem parte da mesma visita. Dura até 2 anos.',
            },
          ],
        },
        {
          type: 'p',
          text: 'O que você escreve no formulário não vai para o Google. Quando uma mensagem é enviada, ele recebe só o aviso de que houve um contato e o assunto escolhido. O registro de cada visita fica no Google Analytics por até 14 meses.',
        },
      ],
    },
    ...(ads
      ? [
          {
            id: 'publicidade',
            title: 'Publicidade, com a sua autorização',
            blocks: [
              {
                type: 'p' as const,
                text: 'Usamos o Pixel da Meta para saber se um anúncio no Instagram ou no Facebook trouxe você até aqui e se a visita virou contato. A Meta também pode juntar essa informação com a que recebe de outros sites e aplicativos para medir e escolher os anúncios que mostra, inclusive os da Serratech para quem já esteve aqui.',
              },
              {
                type: 'defs' as const,
                items: [
                  { term: '_fbp', detail: 'Cookie gravado neste site pelo Pixel da Meta. Distingue um navegador de outro. Dura 90 dias.' },
                  {
                    term: '_fbc',
                    detail: 'Cookie gravado neste site pelo Pixel da Meta, só quando você chega por um link do Facebook ou do Instagram. Guarda qual foi o clique. Dura 90 dias.',
                  },
                  {
                    term: 'multiFbc',
                    detail: 'Armazenamento local, gravado neste site pelo Pixel da Meta. É uma cópia de _fbc e fica até você retirar a autorização ou limpar os dados do navegador.',
                  },
                  {
                    term: 'lastExternalReferrer e lastExternalReferrerTime',
                    detail: 'Armazenamento local, gravado neste site pelo Pixel da Meta. Guardam se você veio do Facebook, do Instagram ou de outro lugar, e quando. Ficam até você retirar a autorização ou limpar os dados do navegador.',
                  },
                ],
              },
              {
                type: 'p' as const,
                text: 'A Meta recebe a página visitada, de onde veio a visita, dados técnicos do navegador e o aviso de que houve um contato, com o assunto ou o canal escolhido. Desligamos a coleta automática de cliques e de campos: nome, e-mail, telefone e mensagem não são enviados. Se você usa o Facebook ou o Instagram no mesmo navegador, a Meta pode ligar a visita à sua conta. Pelos termos dela, esses registros ficam guardados por até dois anos.',
              },
            ],
          },
        ]
      : []),
    {
      id: 'escolha',
      title: 'Como mudar a sua escolha',
      blocks: [
        {
          type: 'p',
          text: `O aviso aparece na primeira visita e a sua resposta vale por 12 meses. Para mudar antes disso, use o botão abaixo ou o link "Preferências de cookies", no rodapé. Quando você retira a autorização, a coleta para na hora, e o que o Google ${ads ? 'e a Meta guardaram' : 'guardou'} neste navegador é apagado. O que já foi registrado fica guardado pelo prazo informado acima.`,
        },
        { type: 'consent', label: 'Abrir as preferências' },
        ...(ads
          ? [
              {
                type: 'p' as const,
                text: 'A Meta tem ainda um controle próprio. Ele fica na sua conta e vale também para os anúncios baseados no que você faz em outros sites e aplicativos.',
              },
              { type: 'link' as const, label: 'Preferências de anúncios da Meta', href: 'https://www.facebook.com/adpreferences' },
            ]
          : []),
      ],
    },
    {
      id: 'formulario',
      title: 'Verificação contra robôs no formulário',
      blocks: [
        {
          type: 'p',
          text: 'Para receber mensagens de pessoas, e não de robôs, a página de contato usa o Turnstile, da Cloudflare. Ele é carregado quando você toca no primeiro campo, nunca antes.',
        },
        {
          type: 'p',
          text: 'O Turnstile analisa sinais técnicos do acesso, como endereço IP e tipo de navegador, e devolve um código que vale para um único envio. Segundo a Cloudflare, esses sinais servem só para detectar robôs e melhorar essa detecção, e não para identificar ou traçar o perfil de pessoas.',
        },
      ],
    },
    {
      id: 'como-bloquear',
      title: 'Como bloquear pelo navegador',
      blocks: [
        {
          type: 'p',
          text: 'Todo navegador permite apagar e bloquear cookies e dados de sites, em geral na área de privacidade das configurações. O efeito aqui é pequeno:',
        },
        {
          type: 'list',
          items: [
            'O aviso de cookies pode voltar a aparecer.',
            'A animação de abertura pode tocar de novo na próxima visita.',
            'A verificação da Cloudflare pode aparecer mais vezes ou impedir o envio do formulário.',
            'As páginas, os textos e os links continuam funcionando.',
          ],
        },
        { type: 'p', text: 'Se o formulário não funcionar no seu navegador, escreva para o nosso e-mail ou chame no WhatsApp.' },
      ],
    },
    {
      id: 'outros-sites',
      title: 'Links para outros sites',
      blocks: [
        {
          type: 'p',
          text: 'Ao sair daqui para um dos nossos produtos, para o WhatsApp, o Instagram, o LinkedIn ou a Google Play, valem as regras do endereço que você abriu.',
        },
      ],
    },
    {
      id: 'contato',
      title: 'Dúvidas e pedidos',
      blocks: [
        {
          type: 'p',
          text: `Esta política segue a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018). A base legal dos cookies de estatística ${ads ? 'e de publicidade ' : ''}é o seu consentimento (art. 7º, I). Para saber mais ou exercer os seus direitos, fale com o nosso encarregado pelo tratamento de dados pessoais:`,
        },
        { type: 'contact' },
      ],
    },
  ],
};
