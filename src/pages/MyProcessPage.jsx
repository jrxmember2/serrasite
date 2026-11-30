import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Icon from '../components/Icon';
import ProjectCTA from '../components/ProjectCTA';
import { products } from '../data/products';

const capabilities = [
  {
    icon: 'document',
    title: 'Consultas processuais',
    text: 'Consulte pelo número CNJ e receba os dados disponíveis do processo e suas movimentações.',
  },
  {
    icon: 'calendar',
    title: 'Publicações judiciais',
    text: 'Consulte publicações por OAB e período para incluir os diários judiciais no fluxo da sua equipe.',
  },
  {
    icon: 'chart',
    title: 'Acesso e consumo',
    text: 'Gerencie as chaves das suas integrações e acompanhe as cotas e o histórico de uso no portal.',
  },
];

export default function MyProcessPage() {
  return (
    <>
      <Seo path="/myprocess" />
      <PageHero
        eyebrow="Integração jurídica"
        title="MyProcess"
        description="Leve consultas processuais e publicações judiciais para o seu software com a API jurídica da Serratech."
        primaryAction={products.myprocess.plans}
        secondaryAction={{
          label: 'Falar sobre a API',
          to: '/contato?interesse=MyProcess#diagnostico',
        }}
        product={products.myprocess}
      />
      <section className="section services-section" id="recursos">
        <div className="container">
          <div className="section-head">
            <h2 data-anim="lines">Informação processual na sua aplicação.</h2>
            <p className="lead" data-anim="rise">
              Para sistemas jurídicos, escritórios e equipes de desenvolvimento
              que precisam consultar e organizar dados processuais.
            </p>
          </div>
          <div className="service-grid" data-stagger>
            {capabilities.map((item) => (
              <article
                className="service-card"
                key={item.title}
                data-stagger-item
              >
                <Icon name={item.icon} className="service-icon" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ProjectCTA
        title="Vamos conversar sobre sua integração?"
        label="Falar sobre o MyProcess"
        to="/contato?interesse=MyProcess#diagnostico"
        text="Conte quais informações sua aplicação precisa consultar e como sua equipe pretende usá-las."
      />
    </>
  );
}
