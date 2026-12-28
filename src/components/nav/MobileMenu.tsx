'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { menu } from '@/content/menu';
import { contactHref, siteConfig } from '@/content/site';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { Logo } from '../Logo';
import { MenuCard } from './MenuCard';

/** No celular o menu é um <dialog> nativo: foco preso, Esc e botão de voltar já resolvidos pelo navegador. */
export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => dialog.current?.close();

  useEffect(() => dialog.current?.close(), [pathname]);
  useEffect(() => {
    const wide = matchMedia('(width >= 64rem)');
    const onChange = () => wide.matches && dialog.current?.close();
    wide.addEventListener('change', onChange);
    return () => wide.removeEventListener('change', onChange);
  }, []);

  return (
    <>
      <button
        type="button"
        className="header-burger"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
      >
        <Icon name="menu" />
        <span className="sr-only">Abrir menu</span>
      </button>
      <dialog className="mobile-menu" ref={dialog} aria-label="Menu" onClose={() => setOpen(false)}>
        <div className="wrap header-bar">
          <Logo className="mobile-logo" />
          <button type="button" className="header-burger" onClick={close}>
            <Icon name="close" />
            <span className="sr-only">Fechar menu</span>
          </button>
        </div>
        <nav
          className="wrap mobile-groups"
          aria-label="Principal, no celular"
          onClick={(event) => {
            if ((event.target as Element).closest('a')) close();
          }}
        >
          {menu.map((group, index) => (
            <details key={group.id} name="menu" open={index === 1}>
              <summary>
                {group.label}
                <Icon name="chevron" />
              </summary>
              <ul>
                {group.items.map((item) => (
                  <li key={item.name}>
                    <MenuCard item={item} />
                  </li>
                ))}
              </ul>
            </details>
          ))}
          <div className="mobile-foot">
            <Button href={contactHref()}>Conte seu projeto</Button>
            <a className="link" href={`mailto:${siteConfig.contactEmail}`}>
              {siteConfig.contactEmail}
            </a>
          </div>
        </nav>
      </dialog>
    </>
  );
}
