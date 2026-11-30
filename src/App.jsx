import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  useNavigationType,
} from 'react-router-dom';
import { useEffect, useRef } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import SolutionsPage from './pages/SolutionsPage';
import SoftwareFactoryPage from './pages/SoftwareFactoryPage';
import AncoraPage from './pages/AncoraPage';
import AncorAdvPage from './pages/AncorAdvPage';
import MyProcessPage from './pages/MyProcessPage';
import AncoraSignPage from './pages/AncoraSignPage';
import AppSindicoPage from './pages/AppSindicoPage';
import ContactPage from './pages/ContactPage';
import ClientPortalPage from './pages/ClientPortalPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import RebecaAppPrivacyPage from './pages/RebecaAppPrivacyPage';
import NotFoundPage from './pages/NotFoundPage';
import { countUp, prefersReducedMotion, withGsap } from './lib/motion';

export function Layout() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const mainRef = useRef(null);
  const previousPath = useRef(location.pathname);
  const scrollEntries = useRef(new Map());

  useEffect(
    () =>
      withGsap(({ gsap, ScrollTrigger, SplitText }) => {
        const media = gsap.matchMedia();
        media.add(
          '(prefers-reduced-motion: no-preference)',
          () => {
            const reveal = (targets, trigger, stagger = 0) => {
              gsap.from(targets, {
                opacity: 0,
                y: 22,
                duration: 0.65,
                ease: 'power3.out',
                stagger,
                scrollTrigger: { trigger, start: 'top 94%', once: true },
              });
            };

            gsap.utils
              .toArray('[data-anim="rise"]')
              .forEach((node) => reveal(node, node));
            gsap.utils.toArray('[data-stagger]').forEach((group) => {
              const items = group.querySelectorAll('[data-stagger-item]');
              if (items.length) reveal(items, group, 0.07);
            });

            const splits = gsap.utils.toArray('[data-anim="lines"]').map(
              (node) =>
                new SplitText(node, {
                  type: 'lines',
                  mask: 'lines',
                  autoSplit: true,
                  onSplit: (split) =>
                    gsap.from(split.lines, {
                      yPercent: 100,
                      duration: 0.75,
                      stagger: 0.08,
                      ease: 'power3.out',
                      scrollTrigger: {
                        trigger: node,
                        start: 'top 92%',
                        once: true,
                      },
                    }),
                }),
            );

            gsap.utils.toArray('[data-anim="line"]').forEach((node) => {
              gsap.from(node, {
                scaleX: 0,
                transformOrigin: 'left center',
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: { trigger: node, start: 'top 94%', once: true },
              });
            });
            gsap.utils.toArray('[data-parallax]').forEach((node) => {
              const depth = Number(node.dataset.parallax) || 6;
              gsap.fromTo(
                node,
                { yPercent: -depth },
                {
                  yPercent: depth,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: node,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                  },
                },
              );
            });
            gsap.utils
              .toArray('[data-counter]')
              .forEach((node) => countUp(gsap, node));
            ScrollTrigger.refresh();

            return () => splits.forEach((split) => split.revert());
          },
          mainRef,
        );
        return () => media.revert();
      }, mainRef),
    [location.pathname],
  );

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => {
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  useEffect(() => {
    const { key, pathname, hash } = location;
    const main = mainRef.current;
    const entries = scrollEntries.current;
    const saved = navigationType === 'POP' ? entries.get(key) : undefined;
    const changedPage = previousPath.current !== pathname;
    previousPath.current = pathname;
    const entry = saved ?? { y: 0 };

    const rememberScroll = () => {
      entry.y = window.scrollY;
    };
    const rememberLink = (event) => {
      const link = event.target.closest('[data-return-focus]');
      if (
        !link ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      entry.focusId = link.id;
      rememberScroll();
    };

    const frame = window.requestAnimationFrame(() => {
      if (saved) {
        const focusedLink =
          saved.focusId && document.getElementById(saved.focusId);
        if (focusedLink || changedPage) {
          (focusedLink || main)?.focus({ preventScroll: true });
        }
        window.scrollTo(0, saved.y);
      } else {
        const target = getFragmentTarget(hash);
        if (target?.hasAttribute('data-fragment-focus')) {
          target.focus({ preventScroll: true });
        } else if (changedPage) {
          main?.focus({ preventScroll: true });
        }

        if (target) {
          target.scrollIntoView({
            behavior:
              changedPage || navigationType === 'POP' || prefersReducedMotion()
                ? 'auto'
                : 'smooth',
            block: 'start',
          });
        } else {
          window.scrollTo(0, 0);
        }
      }

      rememberScroll();
      entries.set(key, entry);
      window.addEventListener('scroll', rememberScroll, { passive: true });
      main?.addEventListener('click', rememberLink, true);
    });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', rememberScroll);
      main?.removeEventListener('click', rememberLink, true);
    };
  }, [location, navigationType]);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex="-1" ref={mainRef}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/sobre" element={<AboutPage />} />
          <Route path="/solucoes" element={<SolutionsPage />} />
          <Route
            path="/fabrica-de-software"
            element={<SoftwareFactoryPage />}
          />
          <Route path="/ancora" element={<AncoraPage />} />
          <Route path="/ancoradv" element={<AncorAdvPage />} />
          <Route path="/myprocess" element={<MyProcessPage />} />
          <Route path="/ancorasign" element={<AncoraSignPage />} />
          <Route path="/app-sindico" element={<AppSindicoPage />} />
          <Route path="/contato" element={<ContactPage />} />
          <Route path="/portal-cliente" element={<ClientPortalPage />} />
          <Route
            path="/legal/politica-de-privacidade"
            element={<PrivacyPolicyPage />}
          />
          <Route
            path="/legal/rebeca-medina-advocacia/politica-de-privacidade"
            element={<RebecaAppPrivacyPage />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function getFragmentTarget(hash) {
  if (!hash) return null;
  const fragment = hash.slice(1);
  try {
    return document.getElementById(decodeURIComponent(fragment));
  } catch {
    return document.getElementById(fragment);
  }
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
