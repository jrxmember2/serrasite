import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { Consent } from '@/components/Consent';
import { Footer } from '@/components/Footer';
import { JsonLd } from '@/components/JsonLd';
import { Header } from '@/components/nav/Header';
import { PageTop } from '@/components/nav/PageTop';
import { siteSchema } from '@/content/schema';
import { siteConfig } from '@/content/site';
import { askGate } from '@/lib/tracking';
import './globals.css';

// Libre Franklin é da mesma família do logotipo; B612 nasceu para painéis de aeronave.
const franklin = localFont({ src: '../fonts/libre-franklin.woff2', weight: '100 900', variable: '--font-franklin', display: 'swap' });
const b612 = localFont({ src: '../fonts/b612-400.woff2', weight: '400', variable: '--font-b612', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  applicationName: siteConfig.name,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = { themeColor: '#ffffff', width: 'device-width', initialScale: 1 };

// Decide antes da primeira pintura se a abertura toca: só na home, uma vez por sessão,
// nunca com movimento reduzido nem em link com âncora. /?intro força a exibição.
// Se o JavaScript principal não chegar em 6 s, a classe sai sozinha e o site aparece.
const introGate = `(function(){try{var d=document.documentElement,l=location,f=/[?&]intro\\b/.test(l.search);if(l.pathname!=='/'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;if(!f&&(l.hash||sessionStorage.getItem('serratech-intro')))return;d.classList.add('intro-on');setTimeout(function(){if(!document.querySelector('.intro[data-alive]'))d.classList.remove('intro-on')},6000)}catch(e){}})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={`${franklin.variable} ${b612.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `${introGate};${askGate}` }} />
      </head>
      <body>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <Consent />
        <PageTop />
        <Header />
        {children}
        <Footer />
        <JsonLd data={siteSchema} />
      </body>
    </html>
  );
}
