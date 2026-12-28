'use client';

import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger, gsap, refreshWhenStill } from '@/lib/gsap';

const stages = [
  { id: 'infraestrutura', label: 'Infraestrutura' },
  { id: 'o-que-fazemos', label: 'Sob medida' },
  { id: 'produtos', label: 'ÂncoraHUB' },
];

/* Os três estágios da história, sempre à mão: dá para rolar ou pular direto para um deles.
   São links comuns para âncoras, então a rolagem continua sendo a do navegador. */
export function Stages() {
  const root = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState<string | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const header = () => document.querySelector<HTMLElement>('.header')?.offsetHeight ?? 0;
      stages.forEach(({ id }, index) => {
        const bar = root.current?.querySelectorAll<HTMLElement>('.stage')[index];
        ScrollTrigger.create({
          trigger: document.getElementById(id),
          start: () => `top ${header() + innerHeight * 0.35}px`,
          end: () => `bottom ${header() + innerHeight * 0.35}px`,
          onUpdate: (self) => bar?.style.setProperty('--p', self.progress.toFixed(3)),
          onToggle: (self) => {
            if (self.isActive) setCurrent(id);
            else setCurrent((value) => (value === id ? null : value));
          },
          onRefresh: (self) => bar?.style.setProperty('--p', self.progress.toFixed(3)),
        });
      });
      ScrollTrigger.create({
        trigger: document.getElementById('produtos'),
        start: 'bottom bottom',
        onEnter: () => setVisible(false),
        onLeaveBack: () => setVisible(true),
      });
    });
    // As alturas mudam quando as fontes carregam.
    let mounted = true;
    document.fonts.ready.then(() => mounted && refreshWhenStill());
    return () => {
      mounted = false;
      ctx.revert();
    };
  }, []);

  return (
    <nav className="stages" aria-label="Estágios desta página" ref={root} data-hidden={visible ? undefined : ''} inert={!visible}>
      <ol className="wrap">
        {stages.map(({ id, label }) => (
          <li key={id}>
            <a className="stage" href={`#${id}`} aria-current={current === id ? 'location' : undefined}>
              {label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
