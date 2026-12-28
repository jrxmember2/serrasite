import Link from 'next/link';
import { hubOrder, products } from '@/content/products';
import { managerHref, siteConfig } from '@/content/site';
import { ConsentButton } from './Consent';
import { Logo } from './Logo';

const explore = [
  { label: 'Fábrica de software', href: '/fabrica-de-software' },
  { label: 'Todas as soluções', href: '/solucoes' },
  { label: 'ÂncoraHUB', href: '/ancora' },
  { label: 'Sobre a Serratech', href: '/sobre' },
  { label: 'Contato', href: '/contato' },
];

export function Footer() {
  const channels = [
    { label: 'WhatsApp', href: siteConfig.whatsappUrl },
    { label: 'LinkedIn', href: siteConfig.linkedinUrl },
    { label: 'Instagram', href: siteConfig.instagramUrl },
  ].filter((item) => item.href);

  return (
    <footer className="footer on-dark">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Link href="/" aria-label="Serratech, página inicial">
            <span className="footer-plate">
              <Logo alt="" />
            </span>
          </Link>
          <p>
            <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
            <br />
            {siteConfig.serviceHours}
            <br />
            {siteConfig.serviceRegion}
            <br />
            {siteConfig.city}, {siteConfig.state}
          </p>
        </div>
        <nav aria-labelledby="rodape-explore">
          <h2 id="rodape-explore">Serratech</h2>
          <ul>
            {explore.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="rodape-produtos">
          <h2 id="rodape-produtos">Produtos</h2>
          <ul>
            {hubOrder.map((id) => {
              const p = products[id];
              return (
                <li key={id}>
                  {p.external ? <a href={p.href}>{p.name}</a> : <Link href={p.href}>{p.name}</Link>}
                  {!p.available && <span className="footer-soon"> em breve</span>}
                </li>
              );
            })}
          </ul>
        </nav>
        <nav aria-labelledby="rodape-clientes">
          <h2 id="rodape-clientes">Atendimento</h2>
          <ul>
            <li>
              <Link href="/portal-cliente">Acesse seu produto</Link>
            </li>
            <li>
              <Link href={managerHref}>Sou de uma administradora</Link>
            </li>
            {channels.map((item) => (
              <li key={item.label}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap footer-legal">
        <p>
          © {new Date().getFullYear()} {siteConfig.fullName}
          <br />
          CNPJ {siteConfig.cnpj}
        </p>
        <ul>
          <li>
            <Link href="/legal/politica-de-privacidade">Política de privacidade</Link>
          </li>
          <li>
            <Link href="/legal/politica-de-cookies">Política de cookies</Link>
          </li>
          <li>
            <ConsentButton>Preferências de cookies</ConsentButton>
          </li>
        </ul>
      </div>
    </footer>
  );
}
