import type { Row } from '@/components/page/Blocks';
import { factoryCapabilities } from './factory';
import type { Product } from './products';
import { cardOf, seoByPath } from './seo';
import { siteConfig } from './site';

/* Dados estruturados (schema.org), para o Google entender quem é a empresa e o que é cada página.
   Só repetem o que está escrito no site: nada de nota, avaliação, prêmio ou preço que não exista. */

const absolute = (path: string) => new URL(path, siteConfig.siteUrl).toString();
const company = { '@id': absolute('/#empresa') };
const site = { '@id': absolute('/#site') };
const phone = siteConfig.whatsappUrl.replace(/\D/g, '');

/** A empresa e o site. Vai em todas as páginas. */
export const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      ...company,
      name: siteConfig.name,
      alternateName: siteConfig.fullName,
      url: absolute('/'),
      logo: { '@type': 'ImageObject', url: absolute('/icon-512.png'), width: 512, height: 512 },
      image: absolute(cardOf('/')),
      slogan: 'Software que devolve tempo.',
      description: seoByPath['/sobre'].description,
      taxID: siteConfig.cnpj,
      address: { '@type': 'PostalAddress', addressLocality: siteConfig.city, addressRegion: siteConfig.state, addressCountry: 'BR' },
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: siteConfig.contactEmail,
        telephone: phone ? `+${phone}` : undefined,
        url: absolute('/contato'),
        areaServed: 'BR',
        availableLanguage: 'pt-BR',
      },
      brand: { '@type': 'Brand', name: 'ÂncoraHUB', url: absolute('/ancora'), logo: absolute('/brand/ancorahub.png') },
      sameAs: [siteConfig.linkedinUrl, siteConfig.instagramUrl].filter(Boolean),
    },
    {
      '@type': 'WebSite',
      ...site,
      name: siteConfig.name,
      // Alternativas que o Google pode mostrar se houver outra empresa com o mesmo nome.
      alternateName: [siteConfig.fullName, new URL(siteConfig.siteUrl).host],
      url: absolute('/'),
      inLanguage: 'pt-BR',
      publisher: company,
    },
  ],
};

type Options = { type?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage'; main?: object; faq?: Row[] };

/** A página, a trilha até ela, o assunto principal e as perguntas que ela responde. */
export function pageSchema(path: string, { type = 'WebPage', main, faq }: Options = {}) {
  const { title, description, updated } = seoByPath[path];
  const url = absolute(path);
  const trail = [path];
  while (seoByPath[trail[0]].parent) trail.unshift(seoByPath[trail[0]].parent!);
  if (path !== '/') trail.unshift('/');

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': type,
        '@id': url,
        url,
        name: title,
        description,
        inLanguage: 'pt-BR',
        dateModified: updated,
        isPartOf: site,
        about: company,
        primaryImageOfPage: absolute(cardOf(path)),
        breadcrumb: trail.length > 1 ? { '@id': `${url}#trilha` } : undefined,
        mainEntity: main && { '@id': `${url}#assunto` },
      },
      trail.length > 1 && {
        '@type': 'BreadcrumbList',
        '@id': `${url}#trilha`,
        itemListElement: trail.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: seoByPath[item].label, item: absolute(item) })),
      },
      main && { '@id': `${url}#assunto`, url, ...main },
      faq && {
        '@type': 'FAQPage',
        '@id': `${url}#perguntas`,
        isPartOf: { '@id': url },
        mainEntity: faq.map((item) => ({ '@type': 'Question', name: item.title, acceptedAnswer: { '@type': 'Answer', text: item.text } })),
      },
    ].filter(Boolean),
  };
}

const category = (product: Product) => product.headline.replace(/\.$/, '');

/** Os produtos entram como serviço: o tipo de software do schema.org só vale no Google com preço e avaliação, que o site não publica. */
export function serviceSchema(product: Product, audience: string, channels: string[]) {
  return {
    '@type': 'Service',
    name: product.name,
    serviceType: category(product),
    description: product.description,
    image: absolute(product.image),
    areaServed: 'BR',
    audience: { '@type': 'Audience', audienceType: audience },
    availableChannel: channels.map((serviceUrl) => ({ '@type': 'ServiceChannel', serviceUrl })),
    provider: company,
  };
}

export function apiSchema(product: Product, documentation: string) {
  return { '@type': 'WebAPI', name: product.name, description: product.description, serviceType: category(product), documentation, areaServed: 'BR', provider: company };
}

export const factorySchema = {
  '@type': 'Service',
  name: 'Fábrica de software',
  serviceType: 'Desenvolvimento de software sob medida',
  description: seoByPath['/fabrica-de-software'].description,
  areaServed: 'BR',
  provider: company,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Tipos de projeto',
    itemListElement: factoryCapabilities.map((item) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: item.title, description: item.text } })),
  },
};
