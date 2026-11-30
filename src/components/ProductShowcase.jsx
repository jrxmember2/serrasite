import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ActionButton from './ActionButton';
import Icon from './Icon';
import { portfolioProducts } from '../data/products';
import { withGsap } from '../lib/motion';

function ScreenImage({ product, decorative = false, priority = false }) {
  return (
    <img
      src={product.image}
      alt={decorative ? '' : product.alt}
      width="1280"
      height="800"
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}

export function ProductPreview({ product, priority }) {
  return (
    <figure className={`product-screen product-screen--${product.id}`}>
      <div className="product-screen-bar">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>{product.screen}</span>
      </div>
      <div className="product-screen-image">
        <ScreenImage product={product} priority={priority} />
      </div>
      <figcaption>{product.source}</figcaption>
    </figure>
  );
}

export default function ProductShowcase({
  items = portfolioProducts,
  hub = false,
}) {
  const root = useRef(null);
  const chapterList = useRef(null);
  const progressBar = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(
    () =>
      withGsap(({ gsap, ScrollTrigger }) => {
        const media = gsap.matchMedia();
        media.add(
          '(min-width: 960px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)',
          () => {
            const section = root.current;
            const list = chapterList.current;
            const chapters = Array.from(list.children);
            const anchor = chapters.find(
              (chapter) => `#${chapter.id}` === window.location.hash,
            );
            const anchorTop = anchor?.getBoundingClientRect().top;
            section.dataset.scrollShowcase = 'true';
            // Mantém a âncora no lugar se a vitrine fixa carregar depois da navegação.
            if (anchorTop >= 0 && anchorTop < window.innerHeight) {
              window.scrollBy(
                0,
                anchor.getBoundingClientRect().top - anchorTop,
              );
            }

            // A janela pode ser mais alta que um capítulo, inclusive ao abrir um atalho.
            const readingPoint = () => Math.min(window.innerHeight / 2, 420);
            const syncScreen = () => {
              const point = readingPoint();
              const next = chapters.findIndex(
                (chapter) => chapter.getBoundingClientRect().bottom > point,
              );
              setActive(next < 0 ? chapters.length - 1 : next);
            };

            ScrollTrigger.create({
              trigger: list,
              start: () => `top ${readingPoint()}px`,
              end: () => `bottom ${readingPoint()}px`,
              onUpdate: syncScreen,
              onRefresh: syncScreen,
              onToggle: syncScreen,
            });

            gsap.fromTo(
              progressBar.current,
              { scaleX: 0 },
              {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: list,
                  start: () => `top ${readingPoint()}px`,
                  end: () => `bottom ${readingPoint()}px`,
                  scrub: true,
                },
              },
            );

            let readyFrame;
            const frame = requestAnimationFrame(() => {
              readyFrame = requestAnimationFrame(() => {
                section.dataset.showcaseReady = 'true';
              });
            });
            return () => {
              cancelAnimationFrame(frame);
              cancelAnimationFrame(readyFrame);
              delete section.dataset.scrollShowcase;
              delete section.dataset.showcaseReady;
            };
          },
        );
        ScrollTrigger.refresh();
        return () => media.revert();
      }, root),
    [],
  );

  return (
    <section
      className="product-catalog"
      id="produtos"
      ref={root}
      aria-labelledby="catalog-title"
    >
      <div className="container" id={hub ? undefined : 'ancorahub'}>
        <header className="section-head catalog-intro">
          <div>
            <h2 id="catalog-title" data-anim="lines">
              Veja os sistemas
              <br />
              por dentro.
            </h2>
          </div>
          <div data-anim="rise">
            <p className="lead">
              {hub
                ? 'Conheça os produtos do ÂncoraHUB e veja como cada um se encaixa na sua rotina.'
                : 'Explore nossos produtos para gestão condominial, assinatura de documentos e trabalho jurídico.'}
            </p>
            {!hub && (
              <Link className="text-link" to="/ancora">
                Explorar o ÂncoraHUB <Icon name="arrow" />
              </Link>
            )}
          </div>
        </header>
        <nav className="catalog-index" aria-label="Atalhos da vitrine">
          <ul>
            {items.map((product) => (
              <li key={product.id}>
                <Link to={`#produto-${product.id}`}>
                  {product.name} <Icon name="arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="catalog-layout">
          <div
            className={`catalog-stage product-screen--${items[active].id}`}
            aria-hidden="true"
          >
            <div className="product-screen">
              <div className="product-screen-bar">
                <span className="window-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span>{items[active].screen}</span>
              </div>
              <div className="product-screen-image catalog-stage-images">
                {items.map((product, index) => (
                  <div
                    key={product.id}
                    className={index === active ? 'is-current' : ''}
                  >
                    <ScreenImage product={product} decorative />
                  </div>
                ))}
              </div>
            </div>
            <div className="catalog-progress">
              <span>{items[active].source}</span>
              <span className="catalog-progress-track">
                <i ref={progressBar} />
              </span>
              <span>
                {active + 1} / {items.length}
              </span>
            </div>
          </div>
          <div className="catalog-chapters" ref={chapterList}>
            {items.map((product) => (
              <article
                className="catalog-chapter"
                key={product.id}
                id={`produto-${product.id}`}
                aria-labelledby={`nome-${product.id}`}
                tabIndex={-1}
                data-fragment-focus
              >
                <div className="catalog-chapter-copy" data-anim="rise">
                  <div className="catalog-meta">
                    <span>{product.area}</span>
                    {product.status && (
                      <span className="catalog-status">{product.status}</span>
                    )}
                  </div>
                  <h3 id={`nome-${product.id}`}>{product.name}</h3>
                  <p>{product.description}</p>
                  <div className="catalog-actions">
                    <ActionButton
                      action={product.plans}
                      className="btn catalog-plans"
                    />
                    <Link
                      className="text-link"
                      to={product.to}
                      id={`conhecer-${product.id}`}
                      data-return-focus
                    >
                      Conhecer {product.name} <Icon name="arrow" />
                    </Link>
                  </div>
                </div>
                <div className="catalog-inline">
                  <ProductPreview product={product} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
