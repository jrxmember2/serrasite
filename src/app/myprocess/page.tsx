import { Button, TextLink } from '@/components/Button';
import { JsonLd } from '@/components/JsonLd';
import { Closing, ProductHero, Rows } from '@/components/page/Blocks';
import { processFaq } from '@/content/faq';
import { products } from '@/content/products';
import { apiSchema, pageSchema } from '@/content/schema';
import { pageMetadata } from '@/content/seo';
import { contactHref } from '@/content/site';

export const metadata = pageMetadata('/myprocess');
const product = products.myprocess;
const documentation = 'https://api.serratech.tec.br/docs';

const capabilities = [
  { title: 'Consultas processuais', text: 'Consulte pelo número CNJ e receba os dados disponíveis do processo e as suas movimentações.' },
  { title: 'Publicações judiciais', text: 'Consulte publicações por OAB e período para incluir os diários judiciais no fluxo da sua equipe.' },
  { title: 'Monitoramento', text: 'Acompanhe um processo ou uma OAB. Novas publicações e movimentações chegam ao seu sistema por webhook, com assinatura para conferir a origem.' },
  { title: 'Acórdãos do STJ', text: 'Pesquise por termos ou pelo número e receba ementa, relator, órgão julgador e o link do arquivo de origem.' },
  { title: 'Acesso e consumo', text: 'Gerencie as chaves das suas integrações e acompanhe as cotas e o histórico de uso no portal.' },
];

// Exemplo público da documentação do produto, com número e tribunal ilustrativos.
const response = `{
  "numero": "número do processo",
  "tribunal": "TJMG",
  "movimentacoes": [{
    "data": "2026-11-12",
    "descricao": "Conclusos para decisão"
  }]
}`;

export default function MyProcessPage() {
  return (
    <main id="conteudo" className="page" tabIndex={-1}>
      <JsonLd data={pageSchema('/myprocess', { main: apiSchema(product, documentation), faq: processFaq })} />
      <ProductHero product={product} lead="Conectada aos tribunais do país. Leve processos, movimentações e publicações para dentro do seu software.">
        <Button href={contactHref(product.name, 'proposta')}>Pedir uma proposta</Button>
        <Button href={contactHref(product.name)} kind="secondary">
          Falar sobre a API
        </Button>
      </ProductHero>

      <section className="block on-dark" data-tone="navy" aria-labelledby="api-titulo">
        <div className="wrap cols api">
          <div className="split-head">
            <h2 id="api-titulo">Uma chamada, o andamento do processo.</h2>
            <p>A resposta chega em JSON, com o tribunal e as movimentações. A autenticação é feita por chave, no cabeçalho X-API-Key.</p>
            <TextLink href={documentation}>Ver a documentação da API</TextLink>
          </div>
          <div className="api-sheet" tabIndex={0} role="region" aria-label="Exemplo de requisição e resposta">
            <pre>
              <code>
                <b>GET</b> /v1/processos/{'{numero}'}
              </code>
            </pre>
            <pre>
              <code>{response}</code>
            </pre>
          </div>
        </div>
      </section>

      <Rows
        id="recursos"
        title="Informação processual na sua aplicação."
        lead="Para sistemas jurídicos, escritórios e equipes de desenvolvimento que precisam consultar e organizar dados processuais."
        items={capabilities}
      />
      <Rows tone="ice" title="Perguntas de quem vai integrar." items={processFaq}>
        <TextLink href="/solucoes#automacoes">Conhecer a integração de sistemas</TextLink>
      </Rows>
      <Closing title="Vamos falar da sua integração?" text="Conte quais informações a sua aplicação precisa consultar e como a sua equipe pretende usá-las.">
        <Button href={contactHref(product.name)}>Falar sobre o MyProcess</Button>
      </Closing>
    </main>
  );
}
