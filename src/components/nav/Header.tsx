'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import * as m from 'motion/react-m';
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { menu } from '@/content/menu';
import { contactHref } from '@/content/site';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { Logo } from '../Logo';
import { MenuCard } from './MenuCard';
import { MobileMenu } from './MobileMenu';

const ease = [0.16, 1, 0.3, 1] as const;
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/* Menu no padrão Aave: um painel só, preso ao cabeçalho. Trocar de grupo troca o conteúdo e
   ajusta a altura, sem fechar e reabrir. É um conjunto de botões que revelam listas de links. */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [shown, setShown] = useState(menu[0].id);
  const [heights, setHeights] = useState<Record<string, number>>({});
  const [pill, setPill] = useState({ x: 0, width: 0 });
  const root = useRef<HTMLElement>(null);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});
  const panels = useRef<Record<string, HTMLDivElement | null>>({});
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** Aberto por clique: só fecha com outro clique, Esc ou navegação. */
  const pinned = useRef(false);

  const show = useCallback((id: string) => {
    clearTimeout(timer.current);
    const button = triggers.current[id];
    if (button) setPill({ x: button.offsetLeft, width: button.offsetWidth });
    setShown(id);
    setOpen(id);
  }, []);
  const close = useCallback(() => {
    clearTimeout(timer.current);
    pinned.current = false;
    setOpen(null);
  }, []);

  useIsoLayoutEffect(() => {
    const measure = () => {
      const next: Record<string, number> = {};
      for (const group of menu) next[group.id] = panels.current[group.id]?.offsetHeight ?? 0;
      setHeights(next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    Object.values(panels.current).forEach((panel) => panel && observer.observe(panel));
    return () => observer.disconnect();
  }, []);

  useEffect(close, [pathname, close]);
  useEffect(() => {
    if (!open) return;
    const outside = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) close();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open, close]);

  /* O mouse abre o painel ao parar um instante sobre o botão; toque e teclado usam o clique.
     Com o painel aberto, a troca de grupo espera o mouse parar em outro botão: quem desce na diagonal
     até um item passa por cima dos vizinhos, e o painel não pode mudar no meio do caminho. */
  const later = (action: () => void, delay: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(action, delay);
  };
  const stay = () => clearTimeout(timer.current);
  const hover = (event: PointerEvent, id: string) => {
    if (event.pointerType !== 'mouse') return;
    if (open === id) stay();
    else later(() => show(id), open ? 130 : 70);
  };
  const leave = (event: PointerEvent) => {
    if (event.pointerType === 'mouse' && open && !pinned.current) later(close, 320);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && open) {
      triggers.current[open]?.focus();
      close();
      return;
    }
    // O painel vem depois do menu no HTML. Para quem usa Tab, ele se comporta como se viesse logo após o botão.
    if (event.key === 'Tab' && open) {
      const trigger = triggers.current[open];
      const links = [...(panels.current[open]?.querySelectorAll('a') ?? [])];
      if (event.target === trigger) {
        if (event.shiftKey) return close();
        event.preventDefault();
        links[0]?.focus();
      } else if (event.shiftKey && event.target === links[0]) {
        event.preventDefault();
        trigger?.focus();
      } else if (!event.shiftKey && event.target === links.at(-1)) {
        event.preventDefault();
        const following = menu[menu.findIndex((group) => group.id === open) + 1];
        close();
        (following ? triggers.current[following.id] : root.current?.querySelector<HTMLElement>('.header-cta'))?.focus();
      }
      return;
    }
    const index = menu.findIndex((group) => triggers.current[group.id] === event.target);
    if (index < 0) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const next = menu[(index + (event.key === 'ArrowRight' ? 1 : menu.length - 1)) % menu.length].id;
      triggers.current[next]?.focus();
      if (open) show(next);
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const { id } = menu[index];
      show(id);
      requestAnimationFrame(() => panels.current[id]?.querySelector('a')?.focus());
    }
  };

  const order = menu.findIndex((group) => group.id === shown);

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <header
          className="header"
          data-open={open ? '' : undefined}
          ref={root}
          onKeyDown={onKeyDown}
          onPointerLeave={leave}
          onClick={(event) => {
            // Vale também para o link da página em que a pessoa já está, que não muda o endereço.
            if ((event.target as Element).closest('a')) close();
          }}
        >
          <div className="wrap header-bar">
            <Link href="/" className="header-logo" aria-label="Serratech, página inicial" onPointerEnter={leave}>
              <span data-header-logo>
                <Logo alt="" />
              </span>
            </Link>

            <nav className="header-nav" aria-label="Principal" data-header-item>
              <m.span
                className="header-pill"
                aria-hidden="true"
                initial={false}
                animate={{ x: pill.x, width: pill.width, opacity: open ? 1 : 0 }}
                transition={{ duration: 0.34, ease, opacity: { duration: 0.16 } }}
              />
              {menu.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  className="header-trigger"
                  ref={(node) => {
                    triggers.current[group.id] = node;
                  }}
                  aria-expanded={open === group.id}
                  aria-controls={`painel-${group.id}`}
                  onPointerEnter={(event) => hover(event, group.id)}
                  onPointerMove={(event) => open && hover(event, group.id)}
                  onPointerLeave={stay}
                  onClick={() => {
                    // Se o painel abriu só ao passar o mouse, o clique o prende aberto em vez de fechá-lo.
                    if (open === group.id && pinned.current) return close();
                    pinned.current = true;
                    show(group.id);
                  }}
                >
                  {group.label}
                  <Icon name="chevron" />
                </button>
              ))}
            </nav>

            <div className="header-actions" data-header-item onPointerEnter={leave}>
              <Button href={contactHref()} icon={null} className="header-cta">
                Conte seu projeto
              </Button>
              <MobileMenu />
            </div>
          </div>

          <m.div
            className="header-panel"
            onPointerEnter={stay}
            initial={false}
            animate={{ height: open ? (heights[open] ?? 0) : 0 }}
            transition={{ duration: open ? 0.42 : 0.26, ease }}
          >
            {menu.map((group, index) => (
              <m.div
                key={group.id}
                id={`painel-${group.id}`}
                className="header-sheet"
                ref={(node) => {
                  panels.current[group.id] = node;
                }}
                inert={open !== group.id}
                initial={false}
                animate={
                  open === group.id
                    ? { opacity: 1, x: 0, visibility: 'visible' }
                    : { opacity: 0, x: index === order ? 0 : index < order ? -28 : 28, transitionEnd: { visibility: 'hidden' } }
                }
                transition={{ duration: open === group.id ? 0.36 : 0.16, ease }}
              >
                <ul className="wrap menu-grid">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <MenuCard item={item} />
                    </li>
                  ))}
                </ul>
              </m.div>
            ))}
          </m.div>
        </header>
      </MotionConfig>
    </LazyMotion>
  );
}
