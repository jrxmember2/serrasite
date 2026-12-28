import { Button, TextLink } from '@/components/Button';
import { JsonLd } from '@/components/JsonLd';
import { Closing } from '@/components/page/Blocks';
import { hubMark, products } from '@/content/products';
import { pageSchema } from '@/content/schema';
import { pageMetadata } from '@/content/seo';
import { contactHref } from '@/content/site';

export const metadata = pageMetadata('/solucoes');

// Os ids são âncoras públicas (/solucoes#automacoes está em links já compartilhados).
const solutions = [
  {
    id: 'software',
    title: 'Fábrica de software',
    text: 'Sistemas web, aplicativos e portais construídos em torno do seu fluxo de trabalho, do diagnóstico à evolução.',
    items: ['Software sob medida', 'Aplicativos', 'Portais', 'Modernização de sistemas'],
    href: '/fabrica-de-software',
    label: 'Conhecer a fábrica',
    image: '/media/sala/recorte-racks.webp',
    alt: 'Desenho técnico de gavetas de servidor em um rack',
    fit: 'cover',
  },
  {
    id: 'automacoes',
    title: 'Integração e automação',
    text: 'Conecte informações entre sistemas e reduza tarefas repetitivas. Sobra tempo para a equipe e fica mais fácil decidir.',
    items: ['Integração de sistemas', 'Fluxos automatizados', 'Informações centralizadas'],
    href: contactHref('Integração e automação'),
    label: 'Falar sobre a sua rotina',
    image: '/media/sala/recorte-cabos.webp',
    alt: 'Desenho técnico do leito de cabos que liga os racks de um corredor',
    fit: 'cover',
  },
  {
    id: 'ancorahub',
    title: 'ÂncoraHUB',
    text: 'Software próprio para gestão condominial, assinatura de documentos, dados jurídicos e presença digital. O sistema para escritórios de advocacia está em desenvolvimento.',
    items: ['SindÂncora', 'ÂncoraSign', 'MyProcess', 'Âncora Line', 'ÂncorADV em breve'],
    href: '/ancora',
    label: 'Explorar o ÂncoraHUB',
    image: hubMark.src,
    alt: 'Símbolo da ÂncoraHUB: uma âncora formada por nós conectados',
    fit: 'contain',
  },
  {
    id: 'api-juridica',
    title: 'API de informação processual',
    text: 'O MyProcess integra consultas processuais e publicações judiciais ao fluxo do seu software.',
    items: ['Consultas por número CNJ', 'Publicações por OAB', 'Histórico de uso'],
    href: '/myprocess',
    label: 'Conhecer o MyProcess',
    image: products.myprocess.image,
    alt: products.myprocess.alt,
    fit: 'cover',
  },
];

export default function SolutionsPage() {
  return (
    <main id="conteudo" className="page" tabIndex={-1}>
      <JsonLd data={pageSchema('/solucoes', { type: 'CollectionPage' })} />
      <section className="plain-hero" aria-labelledby="titulo">
        <div className="wrap cols plain-hero-grid">
          <h1 id="titulo">Soluções em software e automação.</h1>
          <div>
            <p>Desenvolvimento sob medida, integração de processos e sistemas próprios, para devolver tempo a quem cuida do negócio.</p>
            <div className="actions">
              <Button href={contactHref()}>Conte seu projeto</Button>
            </div>
          </div>
        </div>
      </section>
      <div className="wrap catalog">
        {solutions.map((item) => (
          <section className="cols catalog-row" id={item.id} key={item.id} aria-labelledby={`${item.id}-titulo`}>
            <div className="catalog-image" data-fit={item.fit}>
              <img src={item.image} alt={item.alt} width={960} height={640} loading="lazy" />
            </div>
            <div className="catalog-copy">
              <h2 id={`${item.id}-titulo`}>{item.title}</h2>
              <p>{item.text}</p>
              <ul>
                {item.items.map((label) => (
                  <li key={label}>{label}</li>
                ))}
              </ul>
              <TextLink href={item.href}>{item.label}</TextLink>
            </div>
          </section>
        ))}
      </div>
      <Closing title="Conte o que está tomando o tempo da sua equipe." text="A primeira conversa é para entender a sua rotina e indicar o caminho: um produto pronto, uma integração ou um sistema novo.">
        <Button href={contactHref()}>Conversar com a Serratech</Button>
      </Closing>
    </main>
  );
}
