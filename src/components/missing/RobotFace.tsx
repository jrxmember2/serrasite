import { useEffect, useRef, useState } from 'react';
import { code404, drawFace, led, type Face } from './face';

export type Mood = 'code' | 'idle' | 'search' | 'found' | 'quit';

const faces: Record<Exclude<Mood, 'code'>, Face> = {
  idle: { eye: 'open', mouth: 'zigzag' },
  search: { eye: 'open', mouth: 'flat' },
  found: { eye: 'glad', mouth: 'smile' },
  quit: { eye: 'shut', mouth: 'sad' },
};
const sweep = [-3, -3, 3, 3, -3, 3, 0, 0];
const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, Math.round(value)));

/** O visor. Em repouso, o olho que sobrou acompanha o ponteiro de LED em LED. */
export function RobotFace({ mood }: { mood: Mood }) {
  const root = useRef<SVGSVGElement>(null);
  const [gaze, setGaze] = useState({ dx: 0, dy: 0 });

  useEffect(() => {
    if (mood === 'search') {
      let step = 0;
      const timer = setInterval(() => setGaze({ dx: sweep[step++ % sweep.length], dy: 0 }), 130);
      return () => clearInterval(timer);
    }
    setGaze({ dx: 0, dy: 0 });
    if (mood !== 'idle' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const follow = (event: PointerEvent) => {
      const box = root.current?.getBoundingClientRect();
      if (!box) return;
      const dx = clamp((event.clientX - box.left - box.width / 2) / (innerWidth * 0.16), 2);
      const dy = clamp((event.clientY - box.top - box.height / 2) / (innerHeight * 0.26), 1);
      setGaze((now) => (now.dx === dx && now.dy === dy ? now : { dx, dy }));
    };
    addEventListener('pointermove', follow, { passive: true });
    return () => removeEventListener('pointermove', follow);
  }, [mood]);

  return (
    <svg className="robot-face" viewBox={`0 0 ${led.cols} ${led.rows}`} preserveAspectRatio="none" aria-hidden="true" ref={root}>
      <path d={mood === 'code' ? code404 : drawFace({ ...faces[mood], ...(mood === 'idle' || mood === 'search' ? gaze : {}) })} />
    </svg>
  );
}
