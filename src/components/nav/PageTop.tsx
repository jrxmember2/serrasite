'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

const toTop = () => scrollTo({ top: 0, behavior: 'instant' });

/* Todo link do site leva ao começo da página, ou à âncora dele, mesmo quando a pessoa já está lá: nesse
   caso o Next não troca de rota e deixaria a rolagem onde estava, como se o clique não tivesse valido.
   Abas novas continuam por conta do navegador, e os botões voltar e avançar também, só que sem deslizar. */
export function PageTop() {
  const pathname = usePathname();
  const byLink = useRef(false);

  useEffect(() => {
    // Na captura, antes de o Next tratar o clique e trocar o endereço.
    const onClick = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      if (!link || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (link.origin !== location.origin || link.target) return;
      const here = link.pathname === location.pathname;
      if (link.hash) {
        // O Next só rola até a âncora quando ela muda: não com a mesma de novo, nem se mudou só a query.
        const missed = here && (link.hash === location.hash || link.search !== location.search);
        if (missed) requestAnimationFrame(() => document.getElementById(link.hash.slice(1))?.scrollIntoView());
        return;
      }
      if (here) toTop();
      else byLink.current = true;
    };
    // Ao voltar, o navegador devolve a rolagem de antes. Com a rolagem suave do CSS, ele abriria a página no topo
    // e correria até lá à vista de todos.
    const onPopState = () => {
      const root = document.documentElement;
      root.style.scrollBehavior = 'auto';
      setTimeout(() => (root.style.scrollBehavior = ''), 200);
    };
    // A âncora comum cria no histórico uma entrada que o Next não conhece: quem saísse dali para outra página e voltasse
    // veria o endereço mudar e a página não. Regravar o mesmo endereço faz o Next assumir a entrada.
    const onHashChange = () => {
      if (!history.state) history.replaceState(null, '', location.href);
    };
    document.addEventListener('click', onClick, true);
    addEventListener('popstate', onPopState);
    addEventListener('hashchange', onHashChange);
    return () => {
      document.removeEventListener('click', onClick, true);
      removeEventListener('popstate', onPopState);
      removeEventListener('hashchange', onHashChange);
    };
  }, []);

  useEffect(() => {
    if (!byLink.current) return;
    byLink.current = false;
    toTop();
    // De novo no quadro seguinte: uma rolagem suave que ainda estava em curso termina de ser cancelada aqui.
    const frame = requestAnimationFrame(toTop);
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
