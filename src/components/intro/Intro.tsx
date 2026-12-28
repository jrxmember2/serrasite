'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { Logo } from '../Logo';

const TICKS = 60;
const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
/** Voltas completas de cada casa (dezena e unidade da hora, dezena e unidade do minuto). */
const TURNS = [0, 1, 2, 4];
const HURRY = 1.7;
const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/* A página chegando enquanto a folha recolhe: a sala se aproxima, o título sobe e o menu surge.
   Fica fora do contexto da abertura. Lá dentro o GSAP só procura alvos nela mesma, e o fim dela, que desfaz
   tudo, cortaria estes movimentos no meio. */
function arrive() {
  const all = (name: string) => document.querySelectorAll(`[data-${name}]`);
  return gsap
    .timeline()
    .fromTo(all('room-zoom'), { scale: 1.18 }, { scale: 1, duration: 1.7, ease: 'expo.out', clearProps: 'transform' }, 0.34)
    .fromTo(all('rise'), { y: 72, opacity: 0 }, { y: 0, opacity: 1, duration: 0.95, stagger: 0.09, ease: 'expo.out', clearProps: 'transform,opacity' }, 0.52)
    .to(all('header-item'), { opacity: 1, duration: 0.4, clearProps: 'opacity' }, 0.72);
}

/* Abertura da home.
   O mostrador é um relógio porque a Serratech "devolve tempo": as 60 marcas acendem no sentido
   anti-horário, o logotipo se preenche junto e os dígitos param na hora local de quem abriu o site.
   No fim a luz acende (folha branca), a folha recolhe até virar o cabeçalho e leva o logotipo com ela.

   Quem decide se ela toca é o script do <head> em layout.tsx (classe intro-on no <html>). */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const el = root.current;
    if (!el || !html.classList.contains('intro-on')) return;
    el.dataset.alive = '';

    let ready = false;
    let leaving = false;
    let skipped = false;
    let outro: gsap.core.Timeline | undefined;
    let arrival: gsap.core.Timeline | undefined;
    const poster = document.querySelector<HTMLImageElement>('[data-room-poster] img');
    const loaded = Promise.race([
      Promise.all([
        document.fonts.ready,
        poster?.decode().catch(() => undefined),
        ...[...el.querySelectorAll('img')].map((img) => img.decode().catch(() => undefined)),
      ]),
      wait(3500),
    ]);

    const finish = () => {
      html.classList.remove('intro-on', 'intro-clear');
      window.dispatchEvent(new Event('intro:end'));
    };

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el);
      const ticks = q('.intro-tick') as unknown as SVGLineElement[];
      const strips = q('.intro-strip') as HTMLElement[];
      const fill = q('.intro-fill')[0] as HTMLElement;
      const sheet = q('.intro-sheet')[0] as HTMLElement;
      const sheetLogo = q('.intro-sheet img')[0] as HTMLElement;

      const now = new Date();
      const [hour, minute] = [now.getHours(), now.getMinutes()];
      const target = `${String(hour).padStart(2, '0')}${String(minute).padStart(2, '0')}`.split('').map(Number);
      // Os ponteiros: a marca da hora e a do minuto ficam em teal.
      ticks[((hour % 12) * 5 + Math.floor(minute / 12)) % TICKS].dataset.hand = 'hour';
      ticks[minute].dataset.hand = 'minute';

      const state = { p: 0 };
      let lit = 0;
      const paint = () => {
        const count = Math.round(state.p * TICKS);
        for (; lit < count; lit += 1) ticks[(TICKS - lit) % TICKS].dataset.on = '';
        fill.style.setProperty('--p', String(state.p));
        strips.forEach((strip, i) => {
          strip.style.transform = `translateY(${-((state.p * (TURNS[i] * 10 + target[i])) % 10)}em)`;
        });
      };

      const leave = () => {
        if (leaving) return;
        leaving = true;
        sessionStorage.setItem('serratech-intro', '1');
        const bar = document.querySelector<HTMLElement>('.header')!;
        const slot = document.querySelector<HTMLElement>('[data-header-logo] img')!.getBoundingClientRect();
        const from = sheetLogo.getBoundingClientRect();
        const { innerWidth: w, innerHeight: h } = window;
        const flight = { duration: 1.05, ease: 'expo.inOut' };

        outro = gsap.timeline({ onComplete: finish });
        outro
          .fromTo(q('.intro-shine'), { '--s': '-30%' }, { '--s': '130%', duration: 0.62, ease: 'power1.inOut' }, 0.05)
          .to(q('.intro-clock'), { autoAlpha: 0, duration: 0.24, ease: 'power1.out' }, 0.46)
          .to(q('.intro-skip'), { autoAlpha: 0, duration: 0.2 }, 0.46)
          .to(q('.intro-dial'), { scale: 1.16, duration: 0.62, ease: 'power2.in' }, 0.5)
          .fromTo(
            sheet,
            { clipPath: 'circle(0px at 50% 50%)', visibility: 'visible' },
            { clipPath: `circle(${Math.ceil(Math.hypot(w, h) / 2) + 2}px at 50% 50%)`, duration: 0.66, ease: 'power3.inOut' },
            0.56,
          )
          .set(sheet, { clipPath: 'inset(0px 0px 0px 0px)' })
          .set(q('.intro-dark'), { autoAlpha: 0 })
          .addLabel('voo', '+=0.1')
          .call(() => ctx.ignore(() => (arrival = arrive().timeScale(outro!.timeScale()))), undefined, 'voo')
          .to(sheet, { clipPath: `inset(0px 0px ${h - bar.offsetHeight}px 0px)`, ...flight }, 'voo')
          .to(
            sheetLogo,
            { x: slot.left - from.left, y: slot.top - from.top, scale: slot.width / from.width, transformOrigin: '0 0', ...flight },
            'voo',
          )
          // O que já dá para ver já dá para clicar: o cabeçalho não espera o último quadro da abertura.
          .call(() => html.classList.add('intro-clear'), undefined, 'voo+=0.6')
          .call(finish, undefined, 'voo+=1.13');
        if (skipped) outro.timeScale(HURRY);
      };

      const dial = gsap.to(state, {
        p: 1,
        duration: 2.15,
        delay: 0.15,
        ease: 'power2.inOut',
        onUpdate() {
          paint();
          // A última parte só acende quando fontes, logotipo e imagem da sala terminaram de carregar.
          if (!ready && state.p > 0.86) dial.pause();
        },
        onComplete: leave,
      });
      loaded.then(() => {
        ready = true;
        if (!leaving) dial.play();
      });

      const skip = (event?: Event) => {
        if (event instanceof KeyboardEvent && (event.metaKey || event.ctrlKey || event.altKey)) return;
        if (event?.cancelable && event.type !== 'pointerdown') event.preventDefault();
        if (skipped) return;
        skipped = true;
        ready = true;
        dial.timeScale(5).play();
        outro?.timeScale(HURRY);
        arrival?.timeScale(HURRY);
      };
      const block: AddEventListenerOptions = { passive: false };
      addEventListener('wheel', skip, block);
      addEventListener('touchmove', skip, block);
      addEventListener('keydown', skip);
      addEventListener('pointerdown', skip);
      return () => {
        removeEventListener('wheel', skip, block);
        removeEventListener('touchmove', skip, block);
        removeEventListener('keydown', skip);
        removeEventListener('pointerdown', skip);
      };
    }, el);

    // Terminada a abertura, devolve a rolagem e o teclado ao navegador.
    const release = () => ctx.revert();
    window.addEventListener('intro:end', release, { once: true });
    return () => {
      window.removeEventListener('intro:end', release);
      ctx.revert();
      // Só libera a página se a abertura saiu mesmo da tela (o modo estrito do React remonta sem sair).
      setTimeout(() => !el.isConnected && html.classList.remove('intro-on', 'intro-clear'));
    };
  }, []);

  return (
    <div className="intro" ref={root}>
      <div className="intro-dark" aria-hidden="true">
        <svg className="intro-dial" viewBox="-300 -300 600 600">
          {Array.from({ length: TICKS }, (_, i) => (
            <line key={i} className="intro-tick" data-hour={i % 5 === 0 ? '' : undefined} x1="0" x2="0" y1="-296" y2={i % 5 === 0 ? -226 : -240} transform={`rotate(${i * 6})`} />
          ))}
        </svg>
        <div className="intro-logo">
          <Logo tone="light" alt="" className="intro-dim" />
          <div className="intro-fill">
            <Logo tone="light" alt="" />
            <Logo tone="light" alt="" className="intro-lift" />
          </div>
          <Logo tone="light" alt="" className="intro-shine" />
        </div>
        <div className="intro-clock">
          {TURNS.map((_, i) => (
            <span key={i} className="intro-digit" data-pair={i}>
              <span className="intro-strip">
                {DIGITS.map((digit, k) => (
                  <b key={k}>{digit}</b>
                ))}
              </span>
            </span>
          ))}
          <small>h</small>
        </div>
      </div>
      <div className="intro-sheet" aria-hidden="true">
        <Logo alt="" className="intro-logo" />
      </div>
      <button type="button" className="intro-skip">
        Pular abertura
      </button>
    </div>
  );
}
