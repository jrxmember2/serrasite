import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ancoraLineConfig as copy } from './data/ancoraLineConfig.js';
import { ancoraLineMedia as media } from './data/ancoraLineMedia.js';

const {
  ui,
  hero,
  concept,
  showcase,
  implementation,
  comparison,
  continuity,
  process,
  faq,
  contact,
} = copy;
const currency = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});
const money = (amount, fraction = 0) =>
  currency.format(amount).replace(/,00$/, fraction ? ',00' : '');
const whatsapp = (message) =>
  `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(message)}`;

function Arrow({ direction = 'diagonal' }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="16"
      height="16"
      viewBox="0 0 16 16"
    >
      <path
        d={
          direction === 'down'
            ? 'M8 2.5v10.8m-4.4-4.4L8 13.3l4.4-4.4'
            : 'M3.3 12.7l9.4-9.4m-7.1 0h7.1v7.1'
        }
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ContactLink({
  className = 'button button-accent',
  message = contact.diagnosis,
  label = ui.diagnosis,
  context,
}) {
  return (
    <a
      className={className}
      href={whatsapp(message)}
      aria-label={[label, contact.channel, context].filter(Boolean).join(', ')}
    >
      <span className="contact-label">
        {label}
        <small>{contact.channel}</small>
      </span>
      <Arrow />
    </a>
  );
}

function Signature() {
  return (
    <span className="signature">
      <span className="signature-icon" aria-hidden="true" />
      <span className="signature-copy">
        <b>{copy.brand}</b>
        <small>{copy.endorsement}</small>
      </span>
    </span>
  );
}

function NavLinks({ className }) {
  return (
    <nav className={className} aria-label={ui.navigation}>
      {copy.nav.map(([id, label]) => (
        <a href={`#${id}`} key={id}>
          {label}
        </a>
      ))}
      {className === 'mobile-nav' && (
        <ContactLink className="button button-dark" />
      )}
    </nav>
  );
}

function Header() {
  return (
    <header className="header">
      <a className="skip-link" href="#conteudo">
        {ui.skip}
      </a>
      <div className="shell header-inner">
        <a className="brand-link" href="#inicio">
          <Signature />
        </a>
        <ContactLink className="button button-plain header-cta" />
      </div>
      <div className="chapter-dock">
        <NavLinks className="desktop-nav" />
        <details className="navigation">
          <summary>
            {ui.menu}
            <span aria-hidden="true">+</span>
          </summary>
          <NavLinks className="mobile-nav" />
        </details>
      </div>
    </header>
  );
}

function Visual({ slot, priority = false }) {
  return (
    <>
      <img
        src={slot.image}
        alt={slot.alt}
        width={slot.width}
        height={slot.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
      {slot.video && (
        <video
          data-motion-video={slot.video}
          poster={slot.image}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex="-1"
        />
      )}
    </>
  );
}

function MotionControl() {
  return (
    <button
      className="motion-control"
      type="button"
      aria-label={ui.pause}
      title={ui.pause}
      data-motion-control
      data-pause-label={ui.pause}
      data-play-label={ui.play}
      hidden
    >
      <span className="motion-mark" aria-hidden="true" />
    </button>
  );
}

function MediaFrame({ slot, className = '', priority = false, children }) {
  return (
    <div className={`media-frame ${className}`} data-scroll-frame>
      <div className="media-surface">
        <Visual slot={slot} priority={priority} />
        {children}
      </div>
      {slot.video && <MotionControl />}
    </div>
  );
}

function Hero() {
  return (
    <>
      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="shell hero-inner">
          <div className="hero-copy">
            <h1 id="hero-title">
              {hero.headline[0]} <em>{hero.headline[1]}</em>
            </h1>
            <div className="hero-bottom">
              <p>{hero.description}</p>
              <div className="hero-actions">
                <a className="button button-dark" href="#pacotes">
                  {ui.packages} <Arrow direction="down" />
                </a>
                <ContactLink
                  className="button button-plain"
                  message={contact.specialist}
                  label={ui.specialist}
                />
              </div>
              <p className="contact-note">{contact.firstStep}</p>
            </div>
          </div>
          <figure className="hero-cover">
            <Visual slot={media.cover} priority />
            <a className="film-link" href="#filme">
              {ui.viewFilm} <Arrow direction="down" />
            </a>
          </figure>
          <ul className="disciplines" aria-label={hero.disciplinesLabel}>
            {hero.disciplines.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
      <div className="shell film-reel" id="filme">
        <MediaFrame slot={media.hero} className="opening-film">
          <span className="film-signature" aria-hidden="true">
            {copy.brand}
          </span>
        </MediaFrame>
      </div>
    </>
  );
}

function Concept() {
  return (
    <section
      id="conceito"
      className="shell section concept"
      aria-labelledby="concept-title"
    >
      <div className="concept-copy" data-reveal>
        <h2 id="concept-title">{concept.title}</h2>
      </div>
      <div className="concept-description" data-reveal>
        <p className="body-large">{concept.description}</p>
        <p>{concept.resolution}</p>
      </div>
      <ol className="concept-flow" data-reveal>
        {concept.flow.map((item, i) => (
          <li key={item}>
            <small>{String(i + 1).padStart(2, '0')}</small>
            {item}
          </li>
        ))}
      </ol>
    </section>
  );
}

function Showcase() {
  return (
    <section
      className="section showcase"
      id="showcase"
      aria-labelledby="showcase-title"
    >
      <div className="shell">
        <div className="section-intro showcase-intro" data-reveal>
          <div>
            <h2 id="showcase-title">
              {showcase.title[0]} <em>{showcase.title[1]}</em>
            </h2>
          </div>
          <p>{showcase.description}</p>
        </div>
        {showcase.items.map(({ id, title, description }, index) => (
          <figure className="showcase-chapter" key={id}>
            <MediaFrame slot={media[id]} className={`chapter-${id}`} />
            <figcaption className="chapter-caption">
              <div>
                <span className="chapter-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')} /{' '}
                  {String(showcase.items.length).padStart(2, '0')}
                </span>
                <h3>{title}</h3>
              </div>
              <p>{description}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Price({ plan, monthly = false }) {
  return (
    <div className="price">
      {plan.startingAt && <span className="price-detail">{ui.from}</span>}
      <p>
        <strong>{money(plan.price)}</strong>
        {monthly && <span>{ui.month}</span>}
      </p>
      {plan.installment && (
        <span className="price-detail">
          {ui.payment} {money(plan.installment, 2)}
        </span>
      )}
    </div>
  );
}

function PackageCard({ plan }) {
  const name = `${copy.brand} ${plan.name}`;
  return (
    <article className={`plan${plan.recommended ? ' plan-recommended' : ''}`}>
      <div className="plan-heading">
        <h3>{plan.name}</h3>
        {plan.recommended && <span className="badge">{ui.recommended}</span>}
      </div>
      <div className="plan-fit">
        <p className="plan-tagline">{plan.tagline}</p>
        <p className="plan-audience">{plan.audience}</p>
      </div>
      <Price plan={plan} />
      <ContactLink
        className={`button ${plan.recommended ? 'button-accent' : 'button-plain'}`}
        message={contact.packageMessage(name)}
        label={ui.packageContact}
        context={name}
      />
      <details className="plan-details" open={plan.recommended}>
        <summary>
          {ui.planContents}
          <span className="expand-icon" aria-hidden="true" />
        </summary>
        <ul className="plan-features">
          {plan.features.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {plan.note && <p className="plan-note">{plan.note}</p>}
        {plan.steps && <p className="plan-note">{plan.steps.join(' → ')}</p>}
      </details>
    </article>
  );
}

function Comparison() {
  const [entry, standard] = implementation.packages;
  return (
    <details className="comparison" id={comparison.id}>
      <summary>
        <h3>{comparison.title}</h3>
        <span className="expand-icon" aria-hidden="true" />
      </summary>
      <p>{comparison.summary(money(standard.price - entry.price))}</p>
      <p className="comparison-hint">{ui.compareSwipe}</p>
      <div
        className="table-scroll"
        role="region"
        aria-label={comparison.title}
        tabIndex="0"
      >
        <table aria-label={comparison.title}>
          <thead>
            <tr>
              <th scope="col">{ui.compareFeature}</th>
              {implementation.packages.map((plan) => (
                <th scope="col" key={plan.id}>
                  {plan.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map(([label, ...values]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {[...values, comparison.custom].map((value, i) => (
                  <td key={implementation.packages[i].id}>{value}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

function Packages() {
  return (
    <section className="section" id="pacotes" aria-labelledby="packages-title">
      <div className="shell">
        <div className="section-intro" data-reveal>
          <div>
            <h2 id="packages-title">{implementation.title}</h2>
          </div>
          <div>
            <p>{implementation.description}</p>
            <a className="text-link" href={`#${comparison.id}`}>
              {ui.compare} <Arrow direction="down" />
            </a>
          </div>
        </div>
        <div className="plans" data-reveal>
          {implementation.packages.map((plan) => (
            <PackageCard key={plan.id} plan={plan} />
          ))}
        </div>
        <a className="text-link package-email" href={`mailto:${contact.email}`}>
          {contact.emailLabel}
        </a>
        <Comparison />
      </div>
    </section>
  );
}

function Continuity() {
  return (
    <section
      className="section continuity"
      id="continuidade"
      aria-labelledby="continuity-title"
    >
      <div className="shell">
        <div className="section-intro" data-reveal>
          <div>
            <p className="kicker">{continuity.label}</p>
            <h2 id="continuity-title">{continuity.title}</h2>
          </div>
          <p>{continuity.description}</p>
        </div>
        <ul className="formats" data-reveal>
          {continuity.formats.map((format) => (
            <li key={format}>{format}</li>
          ))}
        </ul>
        <div className="continuity-plans" data-reveal>
          {continuity.plans.map((plan) => (
            <article
              className={`continuity-plan${plan.recommended ? ' continuity-recommended' : ''}`}
              key={plan.name}
            >
              <div className="plan-heading">
                <h3>{plan.name}</h3>
                {plan.recommended && (
                  <span className="badge">{ui.recommended}</span>
                )}
              </div>
              <div className="continuity-volume">
                <strong>{plan.volume}</strong>
                <span>{plan.frequency}</span>
              </div>
              <Price plan={plan} monthly />
              <ContactLink
                className="text-link"
                label={ui.continuityContact}
                context={plan.name}
                message={contact.packageMessage(plan.name)}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="shell section process" aria-labelledby="process-title">
      <div data-reveal>
        <h2 id="process-title">{process.title}</h2>
      </div>
      <ol className="timeline" data-reveal>
        {process.steps.map(([title, description], i) => (
          <li key={title}>
            <small>{String(i + 1).padStart(2, '0')}</small>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
      <aside className="scope">
        <h3>{process.scopeTitle}</h3>
        <p>{process.scope}</p>
      </aside>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="section faq" aria-labelledby="faq-title">
      <div className="shell faq-inner">
        <h2 id="faq-title" data-reveal>
          {faq.title}
        </h2>
        <div className="faq-list">
          {faq.items.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <span className="expand-icon" aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="dark footer">
      <div className="shell footer-inner">
        <div>
          <Signature />
          <p>{ui.footer}</p>
        </div>
        <a className="text-link" href={copy.company.url}>
          {ui.back}
          <Arrow />
        </a>
      </div>
    </footer>
  );
}

function Landing() {
  return (
    <>
      <Header />
      <main id="conteudo" tabIndex="-1">
        <Hero />
        <Concept />
        <Showcase />
        <Packages />
        <Continuity />
        <Process />
        <FAQ />
        <section
          className="dark section closing"
          aria-labelledby="closing-title"
        >
          <div className="closing-media">
            <Visual slot={media.final} />
          </div>
          <div className="shell closing-inner" data-reveal>
            <h2 id="closing-title">{copy.final.title}</h2>
            <p>{copy.final.description}</p>
            <div className="closing-actions">
              <ContactLink />
              <a className="text-link" href={`mailto:${contact.email}`}>
                {contact.emailLabel}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export function renderLanding() {
  return renderToStaticMarkup(<Landing />);
}

export function renderHead() {
  const socialImage = new URL(media.social.image, copy.url).href;
  return renderToStaticMarkup(
    <>
      <title>{copy.seo.title}</title>
      <meta name="description" content={copy.seo.description} />
      <meta name="theme-color" content="#f4f5f8" />
      <link rel="icon" type="image/png" href={media.icon} />
      <link rel="canonical" href={`${copy.url}/`} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:site_name" content={copy.brand} />
      <meta property="og:title" content={copy.seo.title} />
      <meta property="og:description" content={copy.seo.description} />
      <meta property="og:url" content={`${copy.url}/`} />
      <meta property="og:image" content={socialImage} />
      <meta property="og:image:alt" content={media.social.alt} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={copy.seo.title} />
      <meta name="twitter:description" content={copy.seo.description} />
      <meta name="twitter:image" content={socialImage} />
      <meta name="twitter:image:alt" content={media.social.alt} />
    </>,
  );
}
