import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Recalcula as posições só com a página parada, porque o recálculo interrompe qualquer rolagem em curso.
    O modo seguro do GSAP olha apenas o relógio: numa travada ele dá a rolagem por encerrada e a corta no meio.
    Aqui também contam os quadros, e o primeiro depois da travada já mostra que a página andou. */
export function refreshWhenStill() {
  let position = scrollY;
  let since: number | undefined;
  let frames = 0;
  const check = (now: number) => {
    if (since === undefined || scrollY !== position) {
      position = scrollY;
      since = now;
      frames = 0;
    } else frames += 1;
    if (frames > 5 && now - since > 250) ScrollTrigger.refresh();
    else requestAnimationFrame(check);
  };
  requestAnimationFrame(check);
}

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({
    // A barra de endereço do celular muda a altura da janela o tempo todo; não vale recalcular por isso.
    ignoreMobileResize: true,
    // Fora daqui, o fim da carga recalcularia na hora e cortaria a rolagem até a âncora de quem abriu o link
    // direto ou clicou cedo. Quem cuida dele é a linha seguinte.
    autoRefreshEvents: 'visibilitychange,resize',
  });
  addEventListener('load', refreshWhenStill, { once: true });
}

export { gsap, ScrollTrigger };
