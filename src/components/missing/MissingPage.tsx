'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { missing } from '@/content/missing';
import { Button, TextLink } from '../Button';
import { Robot, type RobotHandle } from './Robot';
import type { Mood } from './RobotFace';

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 404. O robô entrou no data center para procurar a página e perdeu a cabeça. A cada busca
   ele traz uma página que existe, então a piada também é o caminho de volta. */
export function MissingPage() {
  const robot = useRef<RobotHandle>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [turn, setTurn] = useState(-1);
  const [mood, setMood] = useState<Mood>('code');
  const searching = mood === 'search';
  const find = turn < 0 ? null : missing.finds[turn];

  const later = useCallback((run: () => void, wait: number) => {
    timers.current.push(setTimeout(run, wait));
  }, []);

  useEffect(() => {
    const quiet = calm();
    later(() => {
      if (!quiet) robot.current?.zap();
      setMood((now) => (now === 'code' ? 'idle' : now));
    }, quiet ? 0 : 1500);
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, [later]);

  const search = () => {
    if (searching) return;
    timers.current.forEach(clearTimeout);
    timers.current.length = 0;
    const next = (turn + 1) % missing.finds.length;
    const last = next === missing.finds.length - 1;
    const show = () => {
      setTurn(next);
      setMood(last ? 'quit' : 'found');
      if (!last) later(() => setMood('idle'), 2600);
    };
    if (calm()) return show();
    setMood('search');
    robot.current?.zap();
    later(show, 1100);
  };

  return (
    <main id="conteudo" className="page" tabIndex={-1}>
      <section className="missing on-dark" aria-labelledby="titulo">
        <div className="wrap missing-wrap">
          <div className="missing-copy">
            <h1 id="titulo">
              {missing.title.map((line) => (
                <span key={line}>{line} </span>
              ))}
            </h1>
            <p>
              {missing.text.map((sentence) => (
                <span key={sentence}>{sentence} </span>
              ))}
            </p>
            <div className="actions">
              <Button href="/">{missing.home}</Button>
              <button type="button" className="btn" data-kind="secondary" onClick={search} aria-disabled={searching}>
                {missing.search}
              </button>
            </div>
          </div>
        </div>
        <Robot ref={robot} mood={mood} onPoke={search}>
          <div key={searching ? 'busca' : turn} className="robot-says">
            <p>{searching ? missing.searching : (find?.says ?? missing.first)}</p>
            {find && !searching && <TextLink href={find.href}>{find.name}</TextLink>}
          </div>
        </Robot>
      </section>
    </main>
  );
}
