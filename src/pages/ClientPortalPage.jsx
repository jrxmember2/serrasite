import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import Icon from '../components/Icon';
import { siteConfig } from '../data/siteContent';

const platforms = [
  { name: 'SindÂncora', text: 'Acesse o ambiente de gestão condominial da sua operação.', href: 'https://sindancora.ancorahub.com.br/login' },
  { name: 'ÂncoraSign', text: 'Abra a plataforma para enviar, assinar e acompanhar documentos.', href: siteConfig.ancoraSignUrl },
];

export default function ClientPortalPage() {
  return (
    <>
      <Seo path="/portal-cliente" />
      <PageHero
        eyebrow="Serratech"
        title="Portal do cliente"
        description="Abra a plataforma que você usa no dia a dia ou fale com a equipe da Serratech sobre seu acesso."
        primaryAction={{
          label: 'Falar com o suporte',
          to: '/contato?interesse=Suporte#diagnostico',
        }}
      />
      <section className="section">
        <div className="container access-grid">
          {platforms.map((platform) => (
            <article className="access-card" key={platform.name} data-anim="rise">
              <h2>{platform.name}</h2>
              <p>{platform.text}</p>
              <a className="btn" href={platform.href}>
                <span>Acessar {platform.name}</span>
                <Icon name="arrow" />
              </a>
            </article>
          ))}
          <article className="access-card" data-anim="rise">
            <span className="status-tag upcoming">Em breve</span>
            <h2>ÂncorADV</h2>
            <p>
              A solução para advogados está em desenvolvimento. Acompanhe as
              novidades com a Serratech.
            </p>
            <Link className="text-link" to="/ancoradv">Conheça o ÂncorADV <Icon name="arrow" /></Link>
          </article>
        </div>
      </section>
    </>
  );
}
