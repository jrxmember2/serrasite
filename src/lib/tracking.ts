import { siteConfig } from '@/content/site';

/* Medição (Google Analytics) e publicidade (Pixel da Meta). Nada é baixado antes do sim da pessoa, dado em
   src/components/Consent.tsx. Fora do domínio oficial o aviso funciona, mas nada é enviado: a prévia não conta visita. */

const { measurementId, pixelId } = siteConfig;

export type Category = 'analytics' | 'ads';
export type Choice = Record<Category, boolean>;
export const categories: Category[] = pixelId ? ['analytics', 'ads'] : ['analytics'];

type Pixel = {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[];
  push: Pixel;
  loaded: boolean;
  version: string;
};
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: Pixel;
    _fbq?: Pixel;
  }
}

/* A resposta fica só no navegador da pessoa e vale por um ano. */
const KEY = 'serratech-cookies';
const YEAR = 365 * 86_400_000;

/** Roda no <head>, antes da primeira pintura. Sem resposta válida, ou com uma categoria nova, a página já nasce com
    lugar para o aviso. Navegador que não guarda nada não é perguntado: sem resposta, também não há medição. */
export const askGate = `(function(){try{var c=JSON.parse(localStorage.getItem('${KEY}')||'{}');if(c.until>Date.now()${categories.map((name) => `&&'${name}' in c`).join('')})return;document.documentElement.classList.add('ask')}catch(e){}})()`;

export function savedChoice(): Choice | undefined {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    if (saved.until > Date.now()) return { analytics: Boolean(saved.analytics), ads: Boolean(saved.ads) };
  } catch {
    // Armazenamento bloqueado: vale como não.
  }
}

export function saveChoice(choice: Choice) {
  const answers = Object.fromEntries(categories.map((name) => [name, choice[name]]));
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...answers, until: Date.now() + YEAR }));
  } catch {
    // Sem onde guardar, a resposta vale até a página fechar.
  }
}

function load(src: string) {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.append(script);
}

/** Apaga o que ficou no navegador de quem mudou de ideia. O Pixel usa também o armazenamento local. */
function forget(names: RegExp) {
  for (const name of document.cookie.split('; ').map((item) => item.split('=')[0])) {
    if (names.test(name)) document.cookie = `${name}=; max-age=0; path=/; domain=${location.hostname}`;
  }
  try {
    for (const name of Object.keys(localStorage)) if (names.test(name)) localStorage.removeItem(name);
  } catch {
    // Armazenamento bloqueado: não há o que apagar.
  }
}

function google(analytics: boolean, ads: boolean) {
  const state = (on: boolean, adsOn: boolean) => {
    const word = (value: boolean) => (value ? 'granted' : 'denied');
    return { analytics_storage: word(on), ad_storage: word(adsOn), ad_user_data: word(adsOn), ad_personalization: word(adsOn) };
  };
  // A trava oficial do Google: sem ela, quem revoga ainda mandaria avisos sem cookie.
  Object.assign(window, { [`ga-disable-${measurementId}`]: !analytics });
  if (window.gtag) window.gtag('consent', 'update', state(analytics, ads));
  else if (analytics) {
    const layer = (window.dataLayer ??= []);
    // O Google só lê o objeto arguments: uma lista comum seria ignorada.
    window.gtag = function () {
      layer.push(arguments);
    };
    window.gtag('consent', 'default', state(false, false));
    window.gtag('consent', 'update', state(true, ads));
    window.gtag('js', new Date());
    window.gtag('config', measurementId);
    load(`https://www.googletagmanager.com/gtag/js?id=${measurementId}`);
  }
  if (!analytics) forget(/^_ga/);
}

function meta(ads: boolean) {
  if (window.fbq) window.fbq('consent', ads ? 'grant' : 'revoke');
  else if (ads) {
    const fbq = function () {
      if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments as unknown as unknown[]);
      else fbq.queue.push(arguments);
    } as Pixel;
    window.fbq = window._fbq = Object.assign(fbq, { push: fbq, loaded: true, version: '2.0', queue: [] });
    // Sem a coleta automática de cliques e de dados da página: só vão as visitas e os eventos de track().
    fbq('set', 'autoConfig', false, pixelId);
    fbq('init', pixelId);
    fbq('track', 'PageView');
    load('https://connect.facebook.net/en_US/fbevents.js');
  }
  if (!ads) forget(/^(_fb[pc]|multiFbc|lastExternalReferrer(Time)?)$/);
}

/** Liga o que foi aceito e desliga o que foi recusado. É chamada de novo quando a pessoa muda de ideia. */
export function apply(choice: Choice) {
  if (location.hostname !== new URL(siteConfig.siteUrl).hostname) return;
  const ads = choice.ads && categories.includes('ads');
  google(choice.analytics, ads);
  meta(ads);
}

let last: { path: string; url: string } | undefined;

/** Conta no Google a troca de página, que aqui não recarrega o site. A primeira é contada quando a medição liga.
    A contagem automática dele mandava o título da página anterior para quem usa o botão voltar: por isso ela está
    desligada na propriedade (Métrica otimizada, Visualizações de página). Ligada de novo, conta em dobro.
    O Pixel conta as trocas sozinho e ignora as que forem enviadas à mão. */
export function trackPage() {
  const from = last;
  last = { path: location.pathname, url: location.href };
  if (!from || from.path === last.path) return;
  // O título novo chega um instante depois do endereço. Quem só passou por aqui nesse meio tempo não conta.
  const timer = setTimeout(() => window.gtag?.('event', 'page_view', { page_referrer: from.url }), 500);
  return () => clearTimeout(timer);
}

/** Contato enviado (lead, com o assunto) ou canal aberto (contact, com o canal). Vai só para quem a pessoa aceitou.
    Nome, e-mail, telefone e mensagem nunca passam por aqui. */
export function track(event: 'lead' | 'contact', detail: string) {
  const lead = event === 'lead';
  window.gtag?.('event', lead ? 'generate_lead' : 'contact', { [lead ? 'assunto' : 'canal']: detail });
  window.fbq?.('track', lead ? 'Lead' : 'Contact', { content_name: detail });
}
