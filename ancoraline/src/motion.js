import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createLandingMotion() {
  let responsive;
  let introPlayed = false;

  return (enabled) => {
    if (!enabled) {
      responsive?.revert();
      responsive = undefined;
      return;
    }
    if (responsive) return;

    responsive = gsap.matchMedia();
    responsive.add(
      {
        wide: '(min-width: 760px)',
        compact: '(max-width: 759.98px)',
      },
      ({ conditions: { wide } }) => {
        if (!introPlayed && window.scrollY < 80) {
          gsap
            .timeline({ defaults: { ease: 'power3.out' } })
            .from('.hero-cover img', { scale: 1.065, duration: 1.05 }, 0)
            .from(
              '.hero-copy h1, .hero-bottom',
              {
                y: 16,
                duration: 0.7,
                stagger: 0.1,
              },
              0,
            );
        }
        introPlayed = true;

        for (const [index, frame] of gsap.utils
          .toArray('.media-frame')
          .entries()) {
          const shutters = frame.querySelectorAll(
            wide ? '.media-shutters span' : '.media-shutters span:first-child',
          );
          const picture = frame.querySelector('.media-picture');
          const timeline = gsap.timeline({
            defaults: { ease: 'power1.inOut' },
            scrollTrigger: {
              trigger: frame,
              start: 'top 95%',
              end: wide ? 'top 44%' : 'top 57%',
              scrub: wide ? 0.55 : 0.28,
            },
          });

          timeline
            .fromTo(
              shutters,
              { scaleY: wide ? 0.77 : 0.55 },
              {
                scaleY: 0,
                duration: 1,
                stagger: { each: 0.12, from: index % 2 ? 'end' : 'start' },
              },
              0,
            )
            .fromTo(
              picture,
              { scale: wide ? 1.085 : 1.045 },
              { scale: 1, duration: 1.24, ease: 'power2.out' },
              0,
            );

          const caption = frame
            .closest('.showcase-chapter')
            ?.querySelector('.chapter-caption');
          if (caption && wide) {
            gsap.from(caption, {
              y: 18,
              duration: 0.65,
              ease: 'power3.out',
              scrollTrigger: { trigger: caption, start: 'top 92%', once: true },
            });
          }
        }

        document.fonts.ready.then(() => ScrollTrigger.refresh());
      },
    );
  };
}
