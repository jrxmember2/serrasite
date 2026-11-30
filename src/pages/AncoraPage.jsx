import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import Icon from '../components/Icon';
import PageHero from '../components/PageHero';
import InfrastructureSection from '../components/InfrastructureSection';
import ProjectCTA from '../components/ProjectCTA';
import ProductShowcase from '../components/ProductShowcase';
import { hubProducts } from '../data/products';
import { presentationContact } from '../data/siteContent';

const presentationLink = presentationContact('ÂncoraHUB');

export default function AncoraPage() {
  return (
    <>
      <Seo path="/ancora" />
      <PageHero
        theme="plum"
        eyebrow="Produtos Serratech"
        title="ÂncoraHUB"
        description="Um ecossistema de software para organizar a gestão condominial, acompanhar a assinatura de documentos e simplificar a rotina jurídica."
        primaryAction={{ label: 'Ver os sistemas', to: '/ancora#produtos' }}
        secondaryAction={{
          label: 'Solicitar uma apresentação',
          to: presentationLink,
        }}
      />
      <ProductShowcase items={hubProducts} hub />
      <section className="section partner-section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow" data-anim="rise">
                Parcerias
              </span>
              <h2 data-anim="lines">
                Cada condomínio é um trabalho em equipe.
              </h2>
            </div>
            <div data-anim="rise">
              <p className="lead">
                Construímos o SindÂncora para facilitar a colaboração entre
                síndicos, moradores e administradoras parceiras.
              </p>
              <Link
                to="/contato?interesse=parceria#diagnostico"
                className="text-link"
              >
                Converse sobre uma parceria <Icon name="arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <InfrastructureSection />
      <ProjectCTA
        title="Qual produto faz sentido para sua operação?"
        label="Solicitar uma apresentação"
        to={presentationLink}
      />
    </>
  );
}
