'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { scene } from './scene';

const RoomLive = dynamic(() => import('./RoomLive'), { ssr: false });

type View = 'corredor' | 'projeto';
const base = '/media/sala';
const set = (name: string, widths: number[], ext: string) => widths.map((w) => `${base}/${name}-${w}.${ext} ${w}w`).join(', ');

// TODO: asset real de infra/datacenter
// Slot da foto real da sala. Troque os arquivos corredor-*.avif e corredor-*.webp em public/media/sala
// (16:9 em 1280, 1920 e 2560 px; vertical 9:16 em 720 e 1080 px) e atualize o texto alternativo.
// Até lá a cena é uma ilustração 3D feita para este site (scripts/cena), nunca apresentada como foto.
const alt: Record<View, string> = {
  corredor: 'Ilustração 3D de um corredor de data center, com racks dos dois lados e leito de cabos no teto',
  projeto: '',
};

/** Imagem da sala em tela cheia. O mesmo enquadramento serve ao render e ao desenho técnico. */
export function RoomPicture({ view, priority }: { view: View; priority?: boolean }) {
  const tall = `${view}-vertical`;
  return (
    <picture>
      {view === 'corredor' && <source media="(orientation: portrait)" type="image/avif" srcSet={set(tall, [720, 1080], 'avif')} sizes="100vw" />}
      <source media="(orientation: portrait)" type="image/webp" srcSet={set(tall, [720, 1080], 'webp')} sizes="100vw" />
      {view === 'corredor' && <source type="image/avif" srcSet={set(view, [1280, 1920, 2560], 'avif')} sizes="max(100vw, 164vh)" />}
      <img
        src={`${base}/${view}-1920.webp`}
        srcSet={set(view, [1280, 1920, 2560], 'webp')}
        sizes="max(100vw, 164vh)"
        alt={alt[view]}
        width={1920}
        height={1080}
        fetchPriority={priority ? 'high' : undefined}
        loading={priority ? undefined : 'lazy'}
        decoding="async"
      />
    </picture>
  );
}

/** A cena ao vivo só entra em computador com placa de vídeo, mouse e movimento liberado. */
function canGoLive() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return false;
  if (!matchMedia('(hover: hover) and (pointer: fine) and (width >= 64rem) and (orientation: landscape) and (prefers-reduced-motion: no-preference)').matches) return false;
  const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
  return Boolean(gl);
}

/* Fundo dos dois primeiros capítulos. Fica parado enquanto o texto passa por cima e a câmera
   avança um pouco pelo corredor; o capítulo seguinte revela o desenho técnico no mesmo lugar. */
export function Room() {
  const root = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);
  const onFail = useCallback(() => {
    setReady(false);
    setMounted(false);
  }, []);

  useEffect(() => {
    root.current?.closest('.home')?.toggleAttribute('data-live', ready);
  }, [ready]);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const layers = gsap.utils.toArray<HTMLElement>('[data-push]');
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: '.opening', start: 'top top', endTrigger: '.project', end: 'top 40%', scrub: 0.6 },
          onUpdate() {
            gsap.set(layers, { scale: 1 + scene.push * 0.12 });
            scene.redraw?.();
          },
        })
        .fromTo(scene, { push: 0 }, { push: 1, duration: 3 })
        // Um passo atrás antes do desenho: ele entra quase no enquadramento original, com as linhas nítidas.
        .to(scene, { push: 0.25, duration: 1.4 });
    });
    return () => {
      media.revert();
      scene.push = 0;
    };
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const start = () => {
      timer = setTimeout(() => canGoLive() && setMounted(true), 400);
    };
    if (document.documentElement.classList.contains('intro-on')) addEventListener('intro:end', start, { once: true });
    else if (document.readyState === 'complete') start();
    else addEventListener('load', start, { once: true });
    return () => {
      clearTimeout(timer);
      removeEventListener('intro:end', start);
      removeEventListener('load', start);
    };
  }, []);

  return (
    <div className="scene room" ref={root}>
      <div className="scene-fill" data-room-zoom>
        <div className="scene-fill" data-push data-room-poster>
          <RoomPicture view="corredor" priority />
        </div>
        {mounted && (
          <div className="scene-fill room-live" aria-hidden="true">
            <RoomLive onReady={onReady} onFail={onFail} />
          </div>
        )}
      </div>
    </div>
  );
}
