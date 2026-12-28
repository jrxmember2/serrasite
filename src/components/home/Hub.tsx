'use client';

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { hubMark, hubOrder, products, type ProductId } from '@/content/products';
import { contactHref } from '@/content/site';
import { gsap } from '@/lib/gsap';
import { Button, TextLink } from '../Button';

const place = (id: ProductId) => {
  const { x, y, r } = products[id].node;
  return { '--x': x / hubMark.size, '--y': y / hubMark.size, '--r': r / hubMark.size } as CSSProperties;
};

/* ÂncoraHUB, na home (`title`) e na página própria, onde ganha o título. O nome ocupa a largura inteira, a âncora sobe por cima das letras e pousa como seletor:
   cada nó do logotipo é um produto. O PNG original nunca é redesenhado; só o anel de seleção é nosso. */
export function Hub({ title }: { title: boolean }) {
  const root = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<ProductId>(hubOrder[0]);
  const Product = title ? 'h3' : 'h2';

  useEffect(() => {
    const section = root.current;
    if (!section) return;
    const media = gsap.matchMedia();
    media.add('(width >= 64rem) and (prefers-reduced-motion: no-preference)', () => {
      const [mark, word, stage, figure] = ['.hub-mark', '.hub-word', '.hub-stage', '.hub-figure'].map((name) => section.querySelector<HTMLElement>(name)!);
      // Distâncias medidas no layout final; o deslocamento é desfeito conforme a página rola.
      const offset = () => {
        const box = figure.getBoundingClientRect();
        const name = word.getBoundingClientRect();
        return { x: innerWidth / 2 - (box.left + box.width / 2), y: name.top + name.height * 0.62 - (box.top + box.height / 2) };
      };
      gsap
        .timeline({
          scrollTrigger: { trigger: section, start: 'top bottom', endTrigger: stage, end: 'top 20%', scrub: 0.5, invalidateOnRefresh: true },
        })
        .fromTo(mark, { x: () => offset().x, y: () => offset().y + innerHeight * 0.72, scale: 1.3 }, { x: () => offset().x, y: () => offset().y, scale: 1.18, ease: 'none', duration: 1 })
        .to(mark, { x: 0, y: 0, scale: 1, ease: 'power1.inOut', duration: 1 })
        .fromTo(section.querySelectorAll('.hub-ring, .hub-tab'), { opacity: 0 }, { opacity: 1, ease: 'none', duration: 0.22 }, '-=0.2');
    });
    return () => media.revert();
  }, []);

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const last = hubOrder.length - 1;
    const next = { ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const id = hubOrder[(next + hubOrder.length) % hubOrder.length];
    setSelected(id);
    document.getElementById(`no-${id}`)?.focus({ preventScroll: true });
  };

  return (
    <section className="hub" id="produtos" aria-labelledby="hub-nome" ref={root}>
      <div className="wrap hub-head">
        {title ? (
          <h2 className="hub-word" id="hub-nome">
            ÂncoraHUB
          </h2>
        ) : (
          <>
            <p className="hub-word" aria-hidden="true">
              ÂncoraHUB
            </p>
            <h1 className="hub-headline" id="hub-nome">
              <span className="sr-only">ÂncoraHUB: </span>
              Sistemas próprios para condomínios, assinatura eletrônica e dados jurídicos.
            </h1>
          </>
        )}
      </div>
      <div className="wrap cols hub-stage">
        <div className="hub-map">
          <div className="hub-figure" aria-hidden="true">
            <img className="hub-mark" src={hubMark.src} alt="" width={hubMark.size} height={hubMark.size} />
            <span className="hub-ring" data-tone={products[selected].node.tone} style={place(selected)} />
            {hubOrder.map((id) => (
              <span key={id} className="hub-hit" style={place(id)} onClick={() => setSelected(id)} />
            ))}
          </div>
          <div className="hub-tabs" role="tablist" aria-label="Produtos do ÂncoraHUB">
            {hubOrder.map((id, index) => {
              const product = products[id];
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  id={`no-${id}`}
                  className="hub-tab"
                  data-node={id}
                  aria-controls={`produto-${id}`}
                  aria-selected={selected === id}
                  tabIndex={selected === id ? 0 : -1}
                  onClick={() => setSelected(id)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                >
                  <b>{product.name}</b>
                  <span>{product.context}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="hub-panels">
          {hubOrder.map((id) => {
            const product = products[id];
            const active = selected === id;
            return (
              <div key={id} role="tabpanel" id={`produto-${id}`} aria-labelledby={`no-${id}`} className="hub-panel" data-active={active ? '' : undefined}>
                <div className="screen" data-crop={product.crop}>
                  <img src={product.image} alt={product.alt} width={1280} height={800} loading="lazy" decoding="async" />
                </div>
                <div className="hub-copy">
                  <Product>{product.name}</Product>
                  <p className="state" data-soon={product.available ? undefined : ''}>
                    {product.available ? 'Disponível' : 'Em breve'}
                    {product.screenNote && `. ${product.screenNote}.`}
                  </p>
                  <p className="hub-text">{product.description}</p>
                  <div className="hub-actions">
                    <Button href={product.href}>{product.external ? `Abrir a ${product.name}` : `Conhecer o ${product.name}`}</Button>
                    {product.login && <TextLink href={contactHref(product.name, 'proposta')}>Pedir uma proposta</TextLink>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
