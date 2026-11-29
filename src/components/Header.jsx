import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navigation, siteConfig } from '../data/siteContent';
import Icon from './Icon';
import { withGsap } from '../lib/motion';

function MenuLinks({ mobile = false }) {
  const { pathname, hash } = useLocation();
  const className = mobile ? 'mobile-link' : 'nav-link';

  return navigation.map(({ to, label }) => {
    const [targetPath, fragment] = to.split('#');
    if (fragment) {
      const isActive = pathname === targetPath && hash === `#${fragment}`;
      return (
        <Link
          key={to}
          to={to}
          className={`${className}${isActive ? ' is-active' : ''}`}
          aria-current={isActive ? 'location' : undefined}
        >
          {label}
        </Link>
      );
    }
    return (
      <NavLink
        key={to}
        to={to}
        end
        className={({ isActive }) =>
          `${className}${isActive ? ' is-active' : ''}`
        }
      >
        {label}
      </NavLink>
    );
  });
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const progressRef = useRef(null);
  const mobileRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(
    () =>
      withGsap(({ gsap }) => {
        const media = gsap.matchMedia();
        media.add('(prefers-reduced-motion: no-preference)', () => {
          gsap.to(progressRef.current, {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
          });
        });
        return () => media.revert();
      }),
    [],
  );

  useEffect(() => {
    setMobileOpen(false);
  }, [location.key]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    if (!mobileOpen) return undefined;
    document.body.style.overflow = 'hidden';
    const main = document.querySelector('main');
    const footer = document.querySelector('footer');
    if (main) main.inert = true;
    if (footer) footer.inert = true;
    const frame = requestAnimationFrame(() =>
      mobileRef.current?.querySelector('a')?.focus(),
    );
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;
      const links = Array.from(mobileRef.current.querySelectorAll('a[href]'));
      const first = toggleRef.current;
      const last = links[links.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      }
      if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 900) setMobileOpen(false);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      if (main) main.inert = false;
      if (footer) footer.inert = false;
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      toggleRef.current?.focus({ preventScroll: true });
    };
  }, [mobileOpen]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="Serratech, ir para a home">
          <img src="/favicon.svg" alt="" width="34" height="34" />
          <span className="brand-text">
            <span className="brand-name">Serratech</span>
            <span className="brand-tag">Fábrica de software</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Menu principal">
          <MenuLinks />
        </nav>

        <div className="header-actions">
          <Link className="btn header-cta" to="/portal-cliente">
            <span>Acesse seu produto</span>
            <Icon name="portal" className="btn-icon" />
          </Link>
          <button
            className={`menu-toggle ${mobileOpen ? 'is-open' : ''}`}
            type="button"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            aria-controls="menu-mobile"
            ref={toggleRef}
            onClick={() => setMobileOpen((current) => !current)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <span className="scroll-progress" ref={progressRef} aria-hidden="true" />

      <div
        id="menu-mobile"
        className={`mobile-nav ${mobileOpen ? 'is-open' : ''}`}
        ref={mobileRef}
        aria-hidden={!mobileOpen}
        inert={mobileOpen ? undefined : ''}
      >
        <nav className="mobile-nav-list" aria-label="Menu mobile">
          <MenuLinks mobile />
        </nav>

        <div className="mobile-foot">
          <Link className="mobile-portal" to="/portal-cliente">
            Acesse seu produto <Icon name="arrow" />
          </Link>
          <a href={`mailto:${siteConfig.contactEmail}`}>
            {siteConfig.contactEmail}
          </a>
          <span>{siteConfig.serviceHours}</span>
        </div>
      </div>
    </header>
  );
}
