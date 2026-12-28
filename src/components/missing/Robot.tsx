import { useEffect, useImperativeHandle, useRef, type ReactNode, type Ref } from 'react';
import { RobotFace, type Mood } from './RobotFace';
import { burst } from './sparks';

export type RobotHandle = { zap: () => void };

const base = '/media/robo';
const set = (ext: string) => [1800, 2700, 3600].map((w) => `${base}/robo-${w}.${ext} ${w}w`).join(', ');
const sizes = '(min-aspect-ratio: 4/3) and (width >= 40rem) calc(250vh - 11rem), 90vh';

/* O robô é uma ilustração 3D própria (scripts/cena/robo.py) entregue em camadas: a sala com ele,
   a mola do pescoço, que balança, e a luz da faísca, que clareia a sala. Visor e faíscas são ao vivo. */
export function Robot({ ref, mood, onPoke, children }: { ref: Ref<RobotHandle>; mood: Mood; onPoke: () => void; children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const spring = useRef<HTMLImageElement>(null);
  const glare = useRef<HTMLImageElement>(null);
  const stop = useRef<() => void>(undefined);

  useEffect(() => () => stop.current?.(), []);

  useImperativeHandle(ref, () => ({
    zap() {
      stop.current?.();
      if (canvas.current) stop.current = burst(canvas.current, { x: 0.5, y: 0.4 });
      // Dois clarões curtos por descarga, bem abaixo de três por segundo.
      glare.current?.animate({ opacity: [0, 1, 0.12, 0.7, 0], offset: [0, 0.08, 0.32, 0.42, 1] }, { duration: 460 });
      spring.current?.animate(
        { transform: [0, 11, -9, 7, -5, 3, -1.5, 0].map((deg) => `rotate(${deg}deg) skewX(${-deg * 0.6}deg)`) },
        { duration: 1150, easing: 'cubic-bezier(0.3, 0.6, 0.5, 1)' },
      );
    },
  }));

  return (
    <div className="robot-scene">
      <div className="robot-stage">
        <picture>
          <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
          <img
            src={`${base}/robo-2700.webp`}
            srcSet={set('webp')}
            sizes={sizes}
            alt="Ilustração 3D: um robô sentado no chão, entre racks de servidores, com uma mola saindo do pescoço. A cabeça dele, trincada, está no chão entre as pernas, segura pelas duas mãos, e há páginas espalhadas em volta."
            width={3600}
            height={1440}
            fetchPriority="high"
          />
        </picture>
        <img className="robot-spring" src={`${base}/mola.webp`} alt="" width={576} height={374} ref={spring} />
        <img className="robot-glare" src={`${base}/clarao.webp`} alt="" width={1350} height={540} fetchPriority="low" ref={glare} />
        <RobotFace mood={mood} />
        <canvas className="robot-sparks" aria-hidden="true" ref={canvas} />
        {/* Tocar no robô faz o mesmo que o botão, que é o caminho do teclado. */}
        <div className="robot-touch" aria-hidden="true" onClick={onPoke} />
        <div className="robot-talk" role="status">
          {children}
        </div>
      </div>
    </div>
  );
}
