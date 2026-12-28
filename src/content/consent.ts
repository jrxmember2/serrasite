import { siteConfig } from './site';

/* O aviso de cookies: curto e comum, sem citar fornecedor. Quem recebe os dados, e por quanto tempo, está em cookies.ts. */
export const consent = {
  title: 'Este site usa cookies.',
  text: `Coletamos alguns dados de navegação para melhorar a sua experiência${siteConfig.pixelId ? ' e os nossos anúncios' : ''}.`,
  required: { name: 'Necessários', text: 'Protegem o formulário e lembram as suas escolhas. Sempre ligados.' },
  analytics: { name: 'Estatísticas', text: 'Ajudam a entender como o site é usado.' },
  ads: { name: 'Publicidade', text: 'Ajudam a mostrar os nossos anúncios e a saber quais funcionam.' },
};
