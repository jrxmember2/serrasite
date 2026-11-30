import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import PageHero from '../components/PageHero';
import ProjectCTA from '../components/ProjectCTA';
import Icon from '../components/Icon';
import { products } from '../data/products';

const benefits = [
  {
    icon: 'document',
    title: 'Envie sem perder o fio',
    text: 'Crie documentos, convide signatários e acompanhe cada etapa em uma visão que deixa o próximo passo claro.',
  },
  {
    icon: 'shield',
    title: 'Evidência em cada página',
    text: 'Auditoria, certificado, hash SHA-256, QR Code e link público formam uma trilha que continua depois da assinatura.',
  },
  {
    icon: 'phone',
    title: 'A assinatura vai até a pessoa',
    text: 'Convites, códigos de confirmação e vias assinadas chegam pelo WhatsApp do ecossistema ÂncoraHUB quando esse canal está habilitado.',
  },
  {
    icon: 'layers',
    title: 'Pronto para a operação',
    text: 'Modelos, equipes, permissões, API e integrações crescem junto com a forma como sua empresa trabalha.',
  },
];

export default function AncoraSignPage() {
  return (
    <>
      <Seo path="/ancorasign" />
      <PageHero
        eyebrow="ÂncoraHUB · Assinatura eletrônica"
        title="ÂncoraSign"
        description="Prepare, envie e acompanhe documentos para assinatura eletrônica. Consulte o histórico e as evidências do processo no mesmo lugar."
        product={products.ancorasign}
        primaryAction={products.ancorasign.plans}
        secondaryAction={{
          label: 'Falar com a Serratech',
          to: '/contato?interesse=ÂncoraSign#diagnostico',
        }}
        highlights={[
          'Assinatura eletrônica',
          'Auditoria e certificado',
          'WhatsApp integrado',
          'Desenvolvido pela Serratech',
        ]}
      />
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow" data-anim="rise">Da preparação à validação</span>
              <h2 data-anim="lines">Acompanhe cada etapa do documento.</h2>
            </div>
            <p className="lead" data-anim="rise">
              Organize quem precisa assinar, acompanhe o envio e reúna o registro de conclusão para consultas futuras.
            </p>
          </div>
          <div className="ancorasign-benefit-grid" data-stagger>
            {benefits.map((item) => (
              <article key={item.title} data-stagger-item>
                <Icon name={item.icon} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <div className="ancorasign-note" data-anim="rise">
            <img src="/media/ancorasign-seal-authenticity.png" alt="" width="64" height="64" loading="lazy" />
            <p>
              <strong>Uma marca do ecossistema ÂncoraHUB.</strong> O ÂncoraSign
              pode operar sozinho, mas fica ainda mais forte quando conversa
              com o SindÂncora e com os fluxos que sua empresa já domina.
            </p>
            <Link className="text-link" to="/ancora">
              Ver o ecossistema <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>
      <ProjectCTA
        title="Escolha como começar com o ÂncoraSign."
        text="Conheça os planos e encontre uma opção para o volume de assinaturas da sua equipe."
        action={products.ancorasign.plans}
        eyebrow={null}
      />
    </>
  );
}
