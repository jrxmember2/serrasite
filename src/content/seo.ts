import type { Metadata } from 'next';
import { siteConfig } from './site';

type Entry = {
  /** Até 60 caracteres, com o termo que a pessoa busca no começo. É a linha azul do Google. */
  title: string;
  /** De 110 a 160 caracteres. Aparece no Google e na prévia do WhatsApp, do Facebook e do LinkedIn. */
  description: string;
  /** Nome curto na trilha do resultado de busca (Serratech > ÂncoraHUB > SindÂncora). */
  label: string;
  parent?: string;
  /** Dia da última mudança de conteúdo. Vai para o sitemap: mude aqui quando o texto da página mudar. */
  updated?: string;
  /** Cartão de compartilhamento em public/media/share, gerado por scripts/cartoes.mjs. */
  card?: string;
  noindex?: boolean;
};

const updated = '2026-12-28';

// Fonte única dos metadados por rota: páginas, sitemap, canonical, cartões e dados estruturados saem daqui.
export const seoByPath: Record<string, Entry> = {
  '/': {
    title: 'Serratech: software sob medida e sistemas para condomínios',
    description:
      'Fábrica de software em Vitória, ES. Sistemas sob medida, app para condomínios, assinatura eletrônica e API jurídica, para empresas de qualquer área.',
    label: 'Serratech',
    updated,
  },
  '/sobre': {
    title: 'Sobre a Serratech: fábrica de software em Vitória, ES',
    description:
      'Conheça a Serratech: experiência em data centers, operações de alta demanda e multinacionais, aplicada a software para empresas de qualquer área.',
    label: 'Sobre',
    updated,
  },
  '/solucoes': {
    title: 'Soluções em software, integração e automação | Serratech',
    description:
      'Software sob medida, integração de sistemas, automação de rotinas, API jurídica e os produtos do ÂncoraHUB. Veja o caminho certo para a sua operação.',
    label: 'Soluções',
    updated,
  },
  '/fabrica-de-software': {
    title: 'Fábrica de software sob medida para empresas | Serratech',
    description:
      'Desenvolvimento de software sob medida: sistemas web, portais, painéis, aplicativos e integrações, do diagnóstico à evolução. Solicite um orçamento.',
    label: 'Fábrica de software',
    parent: '/solucoes',
    card: 'fabrica-de-software',
    updated,
  },
  '/ancora': {
    title: 'ÂncoraHUB: sistemas para condomínios, assinatura e jurídico',
    description:
      'Conheça os produtos da Serratech: SindÂncora para condomínios, ÂncoraSign para assinatura eletrônica, MyProcess para dados judiciais e Âncora Line.',
    label: 'ÂncoraHUB',
    card: 'ancorahub',
    updated,
  },
  '/app-sindico': {
    title: 'SindÂncora: app e sistema para gestão de condomínios',
    description:
      'App para síndicos e administradoras: reservas, encomendas, documentos, avisos e manutenção do condomínio em um só lugar. Peça uma proposta.',
    label: 'SindÂncora',
    parent: '/ancora',
    card: 'sindancora',
    updated,
  },
  '/ancorasign': {
    title: 'ÂncoraSign: assinatura eletrônica de documentos | Serratech',
    description:
      'Envie contratos e outros documentos para assinatura eletrônica. PDF final com selo ICP-Brasil, carimbo de tempo e trilha de auditoria. Peça uma proposta.',
    label: 'ÂncoraSign',
    parent: '/ancora',
    card: 'ancorasign',
    updated,
  },
  '/ancoradv': {
    title: 'ÂncorADV: software jurídico para escritórios, em breve',
    description:
      'Software jurídico em desenvolvimento para escritórios de advocacia: processos, prazos, clientes, documentos e financeiro. Seja avisado no lançamento.',
    label: 'ÂncorADV',
    parent: '/ancora',
    card: 'ancoradv',
    updated,
  },
  '/myprocess': {
    title: 'MyProcess: API de consulta processual (DataJud e DJEN)',
    description:
      'API jurídica com consulta processual por número CNJ, publicações por OAB, monitoramento por webhook e acórdãos do STJ. Peça uma proposta.',
    label: 'MyProcess',
    parent: '/ancora',
    card: 'myprocess',
    updated,
  },
  '/contato': {
    title: 'Contato e orçamento de software | Serratech',
    description:
      'Fale com a Serratech sobre um projeto de software, uma apresentação do ÂncoraHUB ou suporte. Atendimento de segunda a sexta, das 9h às 18h.',
    label: 'Contato',
    updated,
  },
  '/portal-cliente': {
    title: 'Login do SindÂncora, ÂncoraSign e MyProcess | Serratech',
    description:
      'Entre no SindÂncora, no ÂncoraSign e no MyProcess pelos endereços oficiais. Se não conseguir acessar, fale com o suporte da Serratech.',
    label: 'Acesse seu produto',
    updated,
  },
  // Fora do menu, do sitemap e do índice de busca. As URLs precisam continuar estáveis e públicas.
  '/legal/politica-de-privacidade': {
    title: 'Política de Privacidade | Serratech',
    description:
      'Como a Serratech trata dados pessoais no site, no Portal do Cliente e no Âncora: dados coletados, finalidades, compartilhamento, retenção, direitos do titular e exclusão. O SindÂncora tem política própria.',
    label: 'Política de Privacidade',
    noindex: true,
  },
  '/legal/politica-de-cookies': {
    title: 'Política de Cookies | Serratech',
    description:
      'Quais cookies o site da Serratech usa, para que servem, por quanto tempo ficam e como mudar a sua escolha. Os de estatística só entram com a sua autorização.',
    label: 'Política de Cookies',
    noindex: true,
  },
  // URL informada na ficha do app na Google Play: não renomear enquanto o app estiver publicado.
  '/legal/rebeca-medina-advocacia/politica-de-privacidade': {
    title: 'Política de Privacidade do app Rebeca Medina Advocacia | Serratech',
    description:
      'Como o aplicativo Android do escritório Rebeca Medina Advocacia trata dados pessoais: dados, permissões, biometria no aparelho, o que ele não coleta, compartilhamento, retenção, direitos e exclusão.',
    label: 'Política de Privacidade do app Rebeca Medina Advocacia',
    noindex: true,
  },
};

export const indexablePaths = Object.keys(seoByPath).filter((path) => !seoByPath[path].noindex);

export const cardOf = (path: string) => `/media/share/${seoByPath[path].card ?? 'serratech'}.jpg`;

export function pageMetadata(path: string): Metadata {
  const { title, description, noindex } = seoByPath[path];
  const image = { url: cardOf(path), width: 1200, height: 630, type: 'image/jpeg', alt: title };
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    openGraph: { type: 'website', locale: 'pt_BR', siteName: siteConfig.name, title, description, url: path, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [{ url: image.url, alt: title }] },
  };
}
