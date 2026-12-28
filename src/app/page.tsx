import { Button, TextLink } from '@/components/Button';
import { Hub } from '@/components/home/Hub';
import { Room, RoomPicture } from '@/components/home/Room';
import { Stages } from '@/components/home/Stages';
import { Intro } from '@/components/intro/Intro';
import { JsonLd } from '@/components/JsonLd';
import { expertise, factoryModels, factoryProcess } from '@/content/factory';
import { sindancoraScreens } from '@/content/products';
import { pageSchema } from '@/content/schema';
import { pageMetadata } from '@/content/seo';
import { contactHref, managerHref, siteConfig } from '@/content/site';

export const metadata = pageMetadata('/');

const bookings = sindancoraScreens.find((screen) => screen.id === 'reservas')!;

export default function HomePage() {
  return (
    <>
      <JsonLd data={pageSchema('/')} />
      <Intro />
      <main id="conteudo" className="home" tabIndex={-1}>
        <Room />

        {/* 1. Abertura */}
        <section className="opening on-dark" aria-labelledby="abertura-titulo">
          <div className="wrap opening-grid">
            <div>
              <h1 id="abertura-titulo" data-rise>
                Software que <br />
                devolve tempo.
              </h1>
              <p className="opening-lead" data-rise>
                Criamos sistemas sob medida e produtos próprios para simplificar rotinas e proteger informações.
              </p>
              <div className="actions" data-rise>
                <Button href={contactHref()}>Conte seu projeto</Button>
                <Button href="/#produtos" kind="secondary" icon="down">
                  Ver os sistemas
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Infraestrutura e presença: a câmera avança pela mesma sala */}
        <section className="infra on-dark" id="infraestrutura" aria-labelledby="infra-titulo">
          <div className="wrap cols infra-grid">
            <div className="infra-head">
              <h2 id="infra-titulo">Quem já viveu o desafio constrói diferente.</h2>
              <p>
                As nossas escolhas técnicas vêm de uma carreira em tecnologia e de experiência em ambientes críticos. Cada
                projeto carrega esse repertório.
              </p>
              <TextLink href="/sobre">Conhecer a Serratech</TextLink>
            </div>
            <dl className="infra-list">
              {expertise.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 3. Sob medida: o desenho técnico da mesma sala, no mesmo enquadramento */}
        <section className="project" id="o-que-fazemos" aria-labelledby="projeto-titulo">
          <div className="scene project-drawing" aria-hidden="true">
            <div className="scene-fill" data-push>
              <RoomPicture view="projeto" />
            </div>
          </div>
          <div className="wrap project-grid">
            <div className="project-head">
              <h2 id="projeto-titulo">Antes do código, o projeto.</h2>
              <p>Entendemos como sua equipe trabalha e acompanhamos o projeto do primeiro desenho à operação.</p>
            </div>
            <ol className="title-block">
              {factoryProcess.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
              <li className="title-block-link">
                <TextLink href="/fabrica-de-software">Conhecer a fábrica de software</TextLink>
              </li>
            </ol>
          </div>
        </section>

        {/* 4. ÂncoraHUB */}
        <Hub title />

        {/* 5. Prova */}
        <section className="proof" aria-labelledby="prova-titulo">
          <div className="wrap">
            <div className="cols proof-head">
              <h2 id="prova-titulo">+30 condomínios implantados e +5.000 unidades atendidas.</h2>
              <div>
                <p>
                  Atendemos administradoras de condomínios e síndicos profissionais. Com o SindÂncora, a equipe cuida da
                  rotina e fala com os moradores no mesmo lugar.
                </p>
                <TextLink href={managerHref}>Quero usar na minha administradora</TextLink>
              </div>
            </div>
            <div className="screen proof-screen">
              <img src={bookings.src} alt={bookings.alt} width={bookings.width} height={bookings.height} loading="lazy" decoding="async" />
            </div>
          </div>
        </section>

        {/* 6. Contato */}
        <section className="engage on-dark" aria-labelledby="contato-titulo">
          <div className="wrap">
            <div className="engage-row engage-head">
              <h2 id="contato-titulo">Duas formas de trabalhar com a Serratech.</h2>
              <p>Atendemos empresas de qualquer área. Conte o que está tomando o tempo da sua equipe, e o diagnóstico define o formato.</p>
            </div>
            <dl>
              {factoryModels.map((model) => (
                <div className="engage-row" key={model.title}>
                  <dt>{model.title}</dt>
                  <dd>
                    <span>{model.detail}</span>
                    {model.text}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="engage-row engage-act">
              <Button href={contactHref()}>Conte seu projeto</Button>
              <p>
                <a className="link" href={`mailto:${siteConfig.contactEmail}`}>
                  {siteConfig.contactEmail}
                </a>
                <span>{siteConfig.serviceHours}</span>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Stages />
    </>
  );
}
