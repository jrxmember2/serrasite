import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import Icon from '../components/Icon';
import InfrastructureSection from '../components/InfrastructureSection';
import ExpertiseSection from '../components/ExpertiseSection';
import ProjectCTA from '../components/ProjectCTA';
import ProductShowcase from '../components/ProductShowcase';
import { sindancoraMaintenance } from '../data/products';
import { withGsap } from '../lib/motion';

const services = [
  {
    icon: 'app',
    title: 'Software sob medida',
    text: 'Sistemas, aplicativos e portais desenhados para os fluxos que a sua equipe usa todos os dias.',
    to: '/fabrica-de-software',
    label: 'Conhecer a fábrica',
  },
  {
    icon: 'workflow',
    title: 'Integração e automação',
    text: 'Conectamos ferramentas e automatizamos tarefas repetitivas para que os dados circulem entre as equipes.',
    to: '/solucoes#automacoes',
    label: 'Ver soluções',
  },
  {
    icon: 'server',
    title: 'Infraestrutura e segurança',
    text: 'Redundância entre regiões, backups e validação externa de cibersegurança para sustentar serviços em operação.',
    to: '/#infraestrutura',
    label: 'Explorar a infraestrutura',
  },
];

export default function HomePage() {
  const hero = useRef(null);

  useEffect(
    () =>
      withGsap(({ gsap }) => {
        const media = gsap.matchMedia();
        media.add('(prefers-reduced-motion: no-preference)', () => {
          gsap.from('[data-hero-enter]', {
            opacity: 0,
            y: 20,
            duration: 0.68,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'opacity,transform',
          });
        });
        media.add(
          '(min-width: 960px) and (prefers-reduced-motion: no-preference)',
          () => {
            gsap.to('.relief-art picture img', {
              yPercent: 7,
              ease: 'none',
              scrollTrigger: {
                trigger: hero.current,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            });
          },
        );
        return () => media.revert();
      }, hero),
    [],
  );

  return (
    <>
      <Seo path="/" />
      <section className="relief-hero" ref={hero}>
        <div className="container">
          <div className="relief-hero-grid">
            <div className="relief-copy">
              <h1 data-hero-enter>
                Software que
                <br className="hero-desktop-break" /> devolve <em>tempo.</em>
              </h1>
              <p className="lead" data-hero-enter>
                Criamos sistemas sob medida e produtos próprios para simplificar
                rotinas e proteger informações.
              </p>
              <div className="button-row" data-hero-enter>
                <Link className="btn" to="/contato#diagnostico">
                  Conte seu projeto <Icon name="arrow" />
                </Link>
                <Link className="btn btn-secondary" to="/#produtos">
                  Ver os sistemas <Icon name="arrow" />
                </Link>
              </div>
            </div>
            <div className="relief-art">
              <picture>
                <source
                  media="(max-width: 650px)"
                  srcSet="/media/serratech-relevo-mobile.webp"
                />
                <img
                  src="/media/serratech-relevo.webp"
                  width="1220"
                  height="915"
                  alt=""
                  fetchpriority="high"
                />
              </picture>
              <Link
                className="relief-example"
                to={`/app-sindico?tela=${sindancoraMaintenance.id}#telas`}
                id="ver-rotina-sindancora"
                data-return-focus
              >
                <span className="relief-example-label">
                  <span>
                    <strong>Manutenção de condomínios</strong>
                    <small>Planos e prazos no SindÂncora</small>
                  </span>
                  <Icon name="arrow" />
                </span>
                <img
                  className="relief-example-image"
                  src={sindancoraMaintenance.image}
                  alt={sindancoraMaintenance.alt}
                  width="1440"
                  height="1121"
                />
              </Link>
            </div>
          </div>
          <div className="relief-footer">
            <Link to="/ancora" className="text-link">
              Serratech, criadora do ÂncoraHUB <Icon name="arrow" />
            </Link>
            <Link to="/#o-que-fazemos" className="scroll-cue">
              <span aria-hidden="true">↓</span> Como trabalhamos
            </Link>
          </div>
        </div>
      </section>
      <ProductShowcase />
      <section className="section ancora-line-feature" aria-labelledby="ancora-line-title">
        <div className="container">
          <div className="ancora-line-panel">
            <div>
              <span className="eyebrow" data-anim="rise">Produto Serratech</span>
              <h2 id="ancora-line-title" data-anim="lines">Âncora Line</h2>
            </div>
            <div className="ancora-line-summary" data-anim="rise">
              <p className="lead">
                Posicionamento, identidade visual, canais e estrutura web no mesmo
                lugar para empresas que já entregam em alto nível e precisam se
                apresentar à altura no digital.
              </p>
              <ul aria-label="Pilares do Âncora Line">
                <li>Posicionamento &amp; Marca</li>
                <li>Site &amp; Landing Pages</li>
                <li>Canais &amp; Pré-atendimento</li>
                <li>Continuidade Opcional</li>
              </ul>
              <a className="btn" href="https://ancoraline.ancorahub.com.br">
                Saiba mais <Icon name="arrow" />
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="section services-section" id="o-que-fazemos">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow" data-anim="rise">
                O que fazemos
              </span>
              <h2 data-anim="lines">Software para o seu jeito de trabalhar.</h2>
            </div>
            <p className="lead" data-anim="rise">
              Entendemos como sua equipe trabalha e acompanhamos o projeto do
              primeiro desenho à operação.
            </p>
          </div>
          <div className="service-grid" data-stagger>
            {services.map((service) => (
              <Link
                className="service-card"
                to={service.to}
                key={service.title}
                data-stagger-item
              >
                <Icon name={service.icon} className="service-icon" />
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <span className="service-link">
                  {service.label} <Icon name="arrow" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <InfrastructureSection />
      <ExpertiseSection />
      <ProjectCTA title={'Vamos construir\no seu próximo sistema?'} />
    </>
  );
}
