import { siteConfig } from './site';

/* O aviso de cookies. Diz quem recebe os dados e o que acontece com cada resposta. A lista completa está em cookies.ts. */
export const consent = {
  title: 'Podemos medir a sua visita?',
  text: siteConfig.pixelId
    ? 'Com o seu sim, o Google Analytics conta as visitas e o Pixel da Meta mede os anúncios. Sem ele, nada disso é carregado.'
    : 'Com o seu sim, o Google Analytics conta as visitas e mostra o que funciona no site. Sem ele, nada é carregado.',
  required: { name: 'Necessários', text: 'Protegem o formulário e lembram as suas escolhas. Sempre ligados.' },
  analytics: { name: 'Medição', text: 'Google Analytics: visitas, de onde vieram e contatos enviados.' },
  ads: { name: 'Publicidade', text: 'Pixel da Meta: quais anúncios trazem visitas e contatos.' },
};
