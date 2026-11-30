import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Icon from '../components/Icon';
import ProjectCTA from '../components/ProjectCTA';
import { products } from '../data/products';

export default function AncorAdvPage() {
  return (
    <>
      <Seo path="/ancoradv" />
      <PageHero
        eyebrow="ÂncoraHUB · Em breve"
        title="ÂncorADV"
        description="A próxima solução do ecossistema ÂncoraHUB está em desenvolvimento. Criada pela Serratech para ajudar advogados a organizar o fluxo de trabalho, cuidar das informações e ganhar tempo para seus clientes e novos negócios."
        product={products.ancoradv}
        primaryAction={{
          label: 'Tenho interesse no lançamento',
          to: '/contato?interesse=%C3%82ncorADV#diagnostico',
        }}
        secondaryAction={{ label: 'Conhecer o ÂncoraHUB', to: '/ancora' }}
        highlights={[
          'Em desenvolvimento',
          'Para advogados',
          'Desenvolvido pela Serratech',
        ]}
      />
      <section className="section partner-section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow" data-anim="rise">
                Em desenvolvimento
              </span>
              <h2 data-anim="lines">
                Construído em torno da rotina do escritório.
              </h2>
            </div>
            <div data-anim="rise">
              <p className="lead">
                As funcionalidades e a data de disponibilidade serão
                apresentadas no lançamento. Conte o que mais consome o tempo do
                seu escritório para conversar com a Serratech sobre essa próxima
                etapa.
              </p>
              <Link
                className="text-link"
                to="/contato?interesse=%C3%82ncorADV#diagnostico"
              >
                Quero acompanhar <Icon name="arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <ProjectCTA
        title={'Vamos falar sobre\na sua rotina jurídica.'}
        label="Falar sobre o ÂncorADV"
        to="/contato?interesse=%C3%82ncorADV#diagnostico"
      />
    </>
  );
}
