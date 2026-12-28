import { JsonLd } from '@/components/JsonLd';
import { ContactForm } from '@/components/page/ContactForm';
import { pageSchema } from '@/content/schema';
import { pageMetadata } from '@/content/seo';
import { siteConfig } from '@/content/site';

export const metadata = pageMetadata('/contato');

const social = [
  { label: 'Instagram', href: siteConfig.instagramUrl },
  { label: 'LinkedIn', href: siteConfig.linkedinUrl },
].filter((item) => item.href);

export default function ContactPage() {
  return (
    <main id="conteudo" className="page contact on-dark" tabIndex={-1}>
      <JsonLd data={pageSchema('/contato', { type: 'ContactPage' })} />
      <div className="wrap">
        <div className="cols contact-head">
          <h1>Fale com a Serratech.</h1>
          <p>Converse com a nossa equipe sobre um projeto, um produto ou suporte. Atendemos a distância e também presencialmente, com hora marcada.</p>
        </div>
        <div className="console">
          <dl className="channels">
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
              </dd>
            </div>
            {siteConfig.whatsappUrl && (
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  <a href={siteConfig.whatsappUrl}>Abrir conversa</a>
                </dd>
              </div>
            )}
            {social.length > 0 && (
              <div>
                <dt>Redes</dt>
                <dd>
                  {social.map((item) => (
                    <a key={item.label} href={item.href}>
                      {item.label}
                    </a>
                  ))}
                </dd>
              </div>
            )}
            <div>
              <dt>Horário</dt>
              <dd>{siteConfig.serviceHours}</dd>
            </div>
          </dl>
          <ContactForm />
        </div>
      </div>
    </main>
  );
}
