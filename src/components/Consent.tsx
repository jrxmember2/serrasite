'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ComponentProps } from 'react';
import { consent } from '@/content/consent';
import { siteConfig } from '@/content/site';
import { apply, categories, savedChoice, saveChoice, track, trackPage, type Choice } from '@/lib/tracking';

const OPEN = 'cookies:open';
const all = (value: boolean): Choice => ({ analytics: value, ads: value });

/* O aviso de cookies. Fica no lugar da barra de estágios, na mesma chapa, alinhado ao cabeçalho: primeiro a pergunta,
   depois a navegação. Aceitar e recusar têm o mesmo peso. Quem decide se ele aparece é o script do <head> (classe ask). */
export function Consent() {
  const [ready, setReady] = useState(false);
  const [detail, setDetail] = useState(false);
  const [choice, setChoice] = useState(all(false));
  const pathname = usePathname();
  const bar = useRef<HTMLElement>(null);
  const opener = useRef<HTMLElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const saved = savedChoice();
    // Quem volta com a resposta dada vê a abertura inteira antes de o navegador baixar a medição.
    const begin = () => saved && apply(saved);
    if (html.classList.contains('intro-on')) addEventListener('intro:end', begin, { once: true });
    else begin();
    setReady(true);

    const onOpen = () => {
      opener.current = document.activeElement as HTMLElement;
      setChoice(savedChoice() ?? all(false));
      setDetail(true);
      html.classList.add('ask');
    };
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      if (link?.protocol === 'mailto:') track('contact', 'e-mail');
      else if (siteConfig.whatsappUrl && link?.href.startsWith(siteConfig.whatsappUrl)) track('contact', 'WhatsApp');
    };
    addEventListener(OPEN, onOpen);
    document.addEventListener('click', onClick);
    return () => {
      removeEventListener('intro:end', begin);
      removeEventListener(OPEN, onOpen);
      document.removeEventListener('click', onClick);
    };
  }, []);

  useEffect(trackPage, [pathname]);

  useEffect(() => {
    if (detail) bar.current?.querySelector('input')?.focus();
  }, [detail]);

  const close = () => {
    document.documentElement.classList.remove('ask');
    setDetail(false);
    opener.current?.focus();
    opener.current = null;
  };
  const answer = (next: Choice) => {
    saveChoice(next);
    apply(next);
    close();
  };

  return (
    <section
      className="consent on-dark"
      aria-label="Cookies"
      ref={bar}
      data-ready={ready ? '' : undefined}
      // Só sai sem responder quem veio mudar uma resposta que já existe.
      onKeyDown={(event) => event.key === 'Escape' && opener.current && savedChoice() && close()}
    >
      <div className="wrap consent-grid">
        <p className="consent-text">
          <strong>{consent.title}</strong> {consent.text} Saiba mais na <Link href="/legal/politica-de-cookies">Política de cookies</Link>.
        </p>
        {detail && (
          <ul className="consent-list">
            <li>
              <div>
                <b>{consent.required.name}</b>
                <span>{consent.required.text}</span>
              </div>
            </li>
            {categories.map((name) => (
              <li key={name}>
                <label>
                  <b>{consent[name].name}</b>
                  <span>{consent[name].text}</span>
                  <input type="checkbox" role="switch" checked={choice[name]} onChange={(event) => setChoice({ ...choice, [name]: event.target.checked })} />
                </label>
              </li>
            ))}
          </ul>
        )}
        <div className="consent-actions">
          {detail ? (
            <button className="btn" type="button" onClick={() => answer(choice)}>
              Salvar escolha
            </button>
          ) : (
            categories.length > 1 && (
              <button className="link" type="button" onClick={() => setDetail(true)}>
                Escolher
              </button>
            )
          )}
          <button className="btn" data-kind="secondary" type="button" onClick={() => answer(all(false))}>
            {detail ? 'Recusar tudo' : 'Recusar'}
          </button>
          <button className="btn" data-kind="secondary" type="button" onClick={() => answer(all(true))}>
            {detail ? 'Aceitar tudo' : 'Aceitar'}
          </button>
        </div>
      </div>
    </section>
  );
}

/** Reabre o aviso com a resposta atual. Usado no rodapé e na política de cookies. */
export function ConsentButton(props: ComponentProps<'button'>) {
  return <button type="button" {...props} onClick={() => dispatchEvent(new Event(OPEN))} />;
}
