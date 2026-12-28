import { Button, TextLink } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { JsonLd } from '@/components/JsonLd';
import { hubOrder, products } from '@/content/products';
import { pageSchema } from '@/content/schema';
import { pageMetadata } from '@/content/seo';
import { contactHref, playStoreUrl } from '@/content/site';

export const metadata = pageMetadata('/portal-cliente');

const doors = hubOrder.map((id) => products[id]).filter((product) => product.login);

export default function ClientPortalPage() {
  return (
    <main id="conteudo" className="page access" tabIndex={-1}>
      <JsonLd data={pageSchema('/portal-cliente')} />
      <section className="access-doors on-dark" aria-labelledby="titulo">
        <div className="wrap cols access-head">
          <h1 id="titulo">Acesse seu produto.</h1>
          <p>Escolha o sistema e entre pelo endereço oficial.</p>
        </div>
        <ul>
          {doors.map((product) => (
            <li key={product.id}>
              <a className="door" href={product.login}>
                <span className="wrap door-grid">
                  <span className="door-copy">
                    <span className="door-name" role="heading" aria-level={2}>
                      {product.name}
                    </span>
                    <span className="door-line">
                      <span className="door-enter">
                        Entrar
                        <Icon name="out" />
                      </span>
                      <span>{new URL(product.login!).host}</span>
                    </span>
                  </span>
                  <span className="door-screen">
                    {/* Dentro de <picture> para que o prefetch do link do rodapé não baixe as telas em toda página. */}
                    <picture>
                      <img src={product.image} alt="" width={1280} height={800} decoding="async" />
                    </picture>
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="block" data-tone="ice" aria-labelledby="ajuda-titulo">
        <div className="wrap cols split">
          <div className="split-head">
            <h2 id="ajuda-titulo">Não conseguiu entrar?</h2>
            <p>A nossa equipe ajuda com acesso, usuários e configuração.</p>
            <div className="actions">
              <Button href={contactHref('Suporte')}>Falar com o suporte</Button>
            </div>
          </div>
          <ul className="rows">
            <li>
              <h3>No celular</h3>
              <div>
                <p>O SindÂncora tem aplicativo para síndicos e moradores.</p>
                <TextLink href={playStoreUrl}>Baixar o app para Android</TextLink>
              </div>
            </li>
            <li>
              <h3>ÂncorADV</h3>
              <div>
                <p>O sistema para escritórios de advocacia está em desenvolvimento e ainda não tem acesso.</p>
                <TextLink href={products.ancoradv.href}>Conhecer o ÂncorADV</TextLink>
              </div>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
