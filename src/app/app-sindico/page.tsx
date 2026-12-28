import { Button, TextLink } from '@/components/Button';
import { JsonLd } from '@/components/JsonLd';
import { Closing, ProductHero, Rows } from '@/components/page/Blocks';
import { Screens } from '@/components/page/Screens';
import { sindancoraFaq } from '@/content/faq';
import { products } from '@/content/products';
import { pageSchema, serviceSchema } from '@/content/schema';
import { pageMetadata } from '@/content/seo';
import { contactHref, managerHref, playStoreUrl } from '@/content/site';

export const metadata = pageMetadata('/app-sindico');
const product = products.sindancora;
const proposal = contactHref(product.name, 'proposta');

const routines = [
  { title: 'Reservas', text: 'Salão, churrasqueira e quadra com regras, pedido do morador e aprovação da gestão.' },
  { title: 'Portaria e encomendas', text: 'O que chega ao condomínio fica registrado até a retirada, e o morador é avisado.' },
  { title: 'Documentos', text: 'Convenção, atas, contratos e laudos reunidos para consulta, com validade e controle de acesso.' },
  { title: 'Avisos', text: 'Comunicados publicados no portal e no aplicativo que o morador já consulta.' },
  { title: 'Manutenção', text: 'Rotinas do condomínio com prazo, responsável e registro, para planejar o próximo passo.' },
  { title: 'LemeIA', text: 'Uma assistente para consultas e comunicados, usando o contexto do condomínio.' },
  { title: 'Carteira de condomínios', text: 'A administradora acompanha vários condomínios na mesma conta, com acesso por perfil para a equipe.' },
];

export default function SindAncoraPage() {
  return (
    <main id="conteudo" className="page" tabIndex={-1}>
      <JsonLd data={pageSchema('/app-sindico', { main: serviceSchema(product, 'Administradoras de condomínios, síndicos e moradores', [product.login!, playStoreUrl]), faq: sindancoraFaq })} />
      <ProductHero product={product} lead="Reservas, encomendas, documentos e manutenção em um só lugar, para administradoras, síndicos profissionais e moradores.">
        <Button href={proposal}>Pedir uma proposta</Button>
        <Button href={contactHref(product.name, 'apresentacao')} kind="secondary">
          Solicitar uma apresentação
        </Button>
      </ProductHero>

      <section className="block" data-tone="white" id="telas" aria-labelledby="telas-titulo">
        <div className="wrap">
          <div className="cols screens-head">
            <h2 id="telas-titulo">Das reservas aos documentos do condomínio.</h2>
            <p>Telas do sistema com dados fictícios. Escolha uma área para ver como ela funciona.</p>
          </div>
          <Screens />
        </div>
      </section>

      <Rows tone="ice" title="As rotinas do condomínio, no mesmo sistema." items={routines}>
        <TextLink href={playStoreUrl}>Baixar o app para Android</TextLink>
      </Rows>

      <Rows title="Perguntas de síndicos e administradoras." items={sindancoraFaq}>
        <TextLink href="/ancorasign">Assinar atas e contratos com o ÂncoraSign</TextLink>
      </Rows>

      <Closing title="Quantos condomínios você cuida?" text="Conte o tamanho da sua gestão e o que mais toma o tempo da equipe. A proposta sai dessa conversa.">
        <Button href={proposal}>Pedir uma proposta</Button>
        <Button href={managerHref} kind="secondary">
          Sou de uma administradora
        </Button>
      </Closing>
    </main>
  );
}
