'use client';

import { useCallback, useEffect, useRef, type RefObject } from 'react';

type Turnstile = {
  render: (box: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

function load() {
  return new Promise<Turnstile | undefined>((resolve) => {
    if (window.turnstile) return resolve(window.turnstile);
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.onload = () => resolve(window.turnstile);
    script.onerror = () => {
      script.remove();
      resolve(undefined);
    };
    document.head.append(script);
  });
}

/** Verificação contra robôs, da Cloudflare. O script só é baixado quando a pessoa começa a usar o formulário,
    e a caixa só aparece se a Cloudflare pedir um clique. A chave pública vem do servidor, junto da secreta. */
export function useTurnstile(endpoint: string, box: RefObject<HTMLDivElement | null>, onAsk: (asking: boolean) => void) {
  const token = useRef('');
  const waiting = useRef<((value: string) => void)[]>([]);
  const widget = useRef<string>(undefined);
  const started = useRef<Promise<boolean>>(undefined);

  /** Diz se há verificação neste site. Pode ser chamada quantas vezes for preciso. */
  const start = useCallback(() => {
    started.current ??= (async () => {
      const config = await fetch(endpoint)
        .then((response) => response.json() as Promise<{ turnstile: string | null }>)
        .catch(() => null);
      // Sem resposta do servidor, tenta de novo no próximo campo ou no envio.
      if (!config) started.current = undefined;
      if (!config?.turnstile) return false;
      const api = await load();
      if (!api || !box.current) {
        started.current = undefined;
        return true;
      }
      const settle = (value: string) => {
        token.current = value;
        waiting.current.splice(0).forEach((resolve) => resolve(value));
      };
      widget.current = api.render(box.current, {
        sitekey: config.turnstile,
        action: 'contato',
        appearance: 'interaction-only',
        language: 'pt-BR',
        theme: 'dark',
        // A caixa vazia não ocupa lugar; a largura disponível é a da coluna.
        size: box.current.parentElement!.offsetWidth < 300 ? 'compact' : 'flexible',
        callback: settle,
        'expired-callback': () => (token.current = ''),
        // Sem resposta, quem está enviando não fica preso: o servidor recusa e a tela explica.
        'error-callback': () => settle(''),
        'before-interactive-callback': () => onAsk(true),
        'after-interactive-callback': () => onAsk(false),
      });
      return true;
    })();
    return started.current;
  }, [endpoint, box, onAsk]);

  /** O comprovante do envio. Vazio quando não há verificação ou quando ela não termina. */
  const take = useCallback(async () => {
    if (!(await start()) || token.current) return token.current;
    return new Promise<string>((resolve) => {
      waiting.current.push(resolve);
      setTimeout(() => resolve(''), widget.current ? 60_000 : 0);
    });
  }, [start]);

  /** Cada comprovante vale para um envio só. */
  const renew = useCallback(() => {
    token.current = '';
    if (widget.current) window.turnstile?.reset(widget.current);
  }, []);

  useEffect(
    () => () => {
      if (widget.current) window.turnstile?.remove(widget.current);
    },
    [],
  );

  return { start, take, renew };
}
