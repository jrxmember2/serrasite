import { Button, TextLink } from '@/components/Button';
import { Hub } from '@/components/home/Hub';
import { JsonLd } from '@/components/JsonLd';
import { Closing, Rows } from '@/components/page/Blocks';
import { hubFaq } from '@/content/faq';
import { pageSchema } from '@/content/schema';
import { pageMetadata } from '@/content/seo';
import { contactHref, managerHref } from '@/content/site';

export const metadata = pageMetadata('/ancora');

export default function AncoraHubPage() {
  return (
    <main id="conteudo" className="page" tabIndex={-1}>
      <JsonLd data={pageSchema('/ancora', { type: 'CollectionPage', faq: hubFaq })} />
      <Hub title={false} />
      <Rows title="Um produto para cada rotina." lead="O que perguntam antes de escolher." items={hubFaq}>
        <TextLink href="/portal-cliente">Já sou cliente e quero entrar</TextLink>
      </Rows>
      <Closing title="Qual produto faz sentido para a sua operação?" text="Peça uma apresentação e veja os sistemas por dentro. Atendemos administradoras de condomínios, síndicos, empresas e escritórios.">
        <Button href={contactHref('ÂncoraHUB', 'apresentacao')}>Solicitar uma apresentação</Button>
        <Button href={managerHref} kind="secondary">
          Sou de uma administradora
        </Button>
      </Closing>
    </main>
  );
}
