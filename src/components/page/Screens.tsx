'use client';

import { useCallback, useRef, useState, type KeyboardEvent } from 'react';
import { sindancoraScreens as screens } from '@/content/products';
import { Icon } from '../Icon';
import { SearchSync } from './SearchSync';

/** Telas reais do SindÂncora em abas, com ampliação. /app-sindico?tela=<id> abre direto em uma delas. */
export function Screens() {
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const screen = screens[selected];

  const onQuery = useCallback((params: URLSearchParams) => {
    const index = screens.findIndex((item) => item.id === params.get('tela'));
    if (index >= 0) setSelected(index);
  }, []);

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: screens.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const target = (next + screens.length) % screens.length;
    setSelected(target);
    tabs.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[target].focus();
  };

  return (
    <>
      <SearchSync onChange={onQuery} />
      <div className="screens-tabs" role="tablist" aria-label="Telas do SindÂncora" ref={tabs}>
        {screens.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`tab-${item.id}`}
            aria-controls="tela-ativa"
            aria-selected={selected === index}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="cols screens-panel" role="tabpanel" id="tela-ativa" aria-labelledby={`tab-${screen.id}`}>
        <div className="screens-copy">
          <h3>{screen.title}</h3>
          <p>{screen.text}</p>
          <button type="button" className="link" onClick={() => dialog.current?.showModal()}>
            <span>Ampliar a tela</span>
            <Icon name="expand" />
          </button>
        </div>
        <div className="screen screens-image" key={screen.id}>
          <img src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} loading="lazy" decoding="async" />
        </div>
      </div>
      <dialog
        className="zoom"
        ref={dialog}
        aria-labelledby="zoom-titulo"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="zoom-bar">
          <h3 id="zoom-titulo">SindÂncora, {screen.label}</h3>
          <button type="button" className="header-burger" onClick={() => dialog.current?.close()}>
            <Icon name="close" />
            <span className="sr-only">Fechar a tela ampliada</span>
          </button>
        </div>
        <div className="zoom-body" tabIndex={0} role="region" aria-label={`Tela ampliada: ${screen.label}`}>
          <img src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} loading="lazy" />
        </div>
      </dialog>
    </>
  );
}
