import { Button, TextLink } from '@/components/Button';
import { JsonLd } from '@/components/JsonLd';
import { Closing, ProductHero, Rows } from '@/components/page/Blocks';
import { products } from '@/content/products';
import { pageSchema } from '@/content/schema';
import { pageMetadata } from '@/content/seo';
import { contactHref } from '@/content/site';

export const metadata = pageMetadata('/ancoradv');
const product = products.ancoradv;

const scope = [
  { title: 'Processos e prazos', text: 'O acompanhamento de cada processo reunido com a agenda do escritório.' },
  { title: 'Clientes e documentos', text: 'As informações de quem o escritório atende, organizadas e com acesso definido.' },
  { title: 'Financeiro', text: 'Contas a receber e a pagar acompanhadas no mesmo ambiente de trabalho.' },
];

/* O produto ainda não saiu, então a página não o declara como software disponível nos dados estruturados. */
const today = [
  { title: 'Honorários e procurações', text: 'O ÂncoraSign envia o documento por link, e o cliente assina pelo celular, sem ir ao escritório.' },
  { title: 'Processos e publicações', text: 'O MyProcess leva consultas por número CNJ e publicações por OAB para o sistema que o escritório já usa.' },
];

export default function AncorAdvPage() {
  return (
    <main id="conteudo" className="page" tabIndex={-1}>
      <JsonLd data={pageSchema('/ancoradv')} />
      <ProductHero product={product} lead="Em desenvolvimento para organizar o trabalho, cuidar das informações e devolver tempo para os clientes.">
        <Button href={contactHref(product.name)}>Avisar no lançamento</Button>
        <Button href="/ancora" kind="secondary">
          Ver o ÂncoraHUB
        </Button>
      </ProductHero>
      <Rows
        title="Construído em torno da rotina do escritório."
        lead="Estas são as frentes em desenvolvimento. As funcionalidades finais e a data de disponibilidade serão apresentadas no lançamento."
        items={scope}
      />
      <Rows tone="ice" title="O que o seu escritório já pode usar." lead="Dois produtos do ÂncoraHUB atendem a advocacia hoje." items={today}>
        <TextLink href="/ancorasign">Conhecer o ÂncoraSign</TextLink>
        <TextLink href="/myprocess">Conhecer o MyProcess</TextLink>
      </Rows>
      <Closing title="O que mais consome o tempo do seu escritório?" text="Conte para a Serratech agora, enquanto o ÂncorADV está sendo construído.">
        <Button href={contactHref(product.name)}>Falar sobre o ÂncorADV</Button>
      </Closing>
    </main>
  );
}
