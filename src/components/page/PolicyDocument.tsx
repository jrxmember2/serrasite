import { Button, TextLink } from '@/components/Button';
import { ConsentButton } from '@/components/Consent';
import type { Policy, PolicyBlock } from '@/content/policy';
import { siteConfig } from '@/content/site';

/* Documento jurídico: sem imagem, sem movimento e sem chamada de venda. Quem chega aqui veio ler,
   quase sempre de fora do site (da ficha de um app na Google Play ou de um contrato). */

function Block({ block }: { block: PolicyBlock }) {
  if (block.type === 'p') return <p>{block.text}</p>;
  if (block.type === 'link') return <TextLink href={block.href}>{block.label}</TextLink>;
  if (block.type === 'consent') {
    return (
      <ConsentButton className="btn" data-kind="secondary">
        {block.label}
      </ConsentButton>
    );
  }

  // A Google Play pede que a página de exclusão de dados destaque as etapas: por isso a lista numerada.
  if (block.type === 'list' || block.type === 'steps') {
    const List = block.type === 'steps' ? 'ol' : 'ul';
    return (
      <List>
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </List>
    );
  }

  // Cada política tem os seus interlocutores. Sem itens, vale o contato da Serratech.
  const items =
    block.type === 'defs'
      ? block.items.map((item) => ({ ...item, email: undefined }))
      : (block.items ?? [
          { term: 'E-mail', email: siteConfig.contactEmail },
          { term: 'Atendimento', detail: siteConfig.serviceHours },
          { term: 'Prazo de resposta', detail: 'Até 15 dias, contados do recebimento do pedido' },
        ]);
  return (
    <dl>
      {items.map((item) => (
        <div key={item.term}>
          <dt>{item.term}</dt>
          <dd>{item.email ? <a href={`mailto:${item.email}`}>{item.email}</a> : item.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

/** `related` é a outra política da mesma empresa, quando existe. */
export function PolicyDocument({ policy, related }: { policy: Policy; related?: { label: string; href: string } }) {
  const {
    eyebrow = 'Documento legal',
    title = 'Política de Privacidade',
    controllerLabel = siteConfig.fullName,
    controllerRole = 'Controladora',
    footContactEmail = siteConfig.contactEmail,
  } = policy;

  return (
    <main id="conteudo" className="page policy" tabIndex={-1}>
      <article className="wrap">
        <header className="policy-head">
          <h1>{title}</h1>
          <p className="policy-summary">{policy.summary}</p>
          {/* O escopo vem antes de tudo: quem chega pela loja precisa saber se caiu no documento certo. */}
          {policy.scopeNote && <p className="policy-scope">{policy.scopeNote}</p>}
          <dl className="policy-meta">
            <div>
              <dt>Documento</dt>
              <dd>{eyebrow}</dd>
            </div>
            <div>
              <dt>Última atualização</dt>
              <dd>{policy.updatedAt}</dd>
            </div>
            <div>
              <dt>Versão</dt>
              <dd>{policy.version}</dd>
            </div>
            <div>
              <dt>{controllerRole}</dt>
              <dd>{controllerLabel}</dd>
            </div>
          </dl>
        </header>

        <div className="policy-highlights">
          {policy.highlights.map((item) => (
            <div key={item.term}>
              <h2>{item.term}</h2>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="cols policy-body">
          <nav className="policy-index" aria-label="Índice da política">
            <p>Índice</p>
            <ol>
              {policy.sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`}>{section.title}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="policy-text">
            {policy.sections.map((section) => (
              <section id={section.id} key={section.id} aria-labelledby={`${section.id}-titulo`}>
                <h2 id={`${section.id}-titulo`}>{section.title}</h2>
                {section.blocks.map((block, index) => (
                  <Block block={block} key={index} />
                ))}
              </section>
            ))}
            <div className="policy-foot">
              <p>
                Dúvidas sobre esta política ou sobre um pedido já enviado? <a href={`mailto:${footContactEmail}`}>{footContactEmail}</a>.
              </p>
              {related && <TextLink href={related.href}>{related.label}</TextLink>}
              <Button href="/" kind="secondary">
                Voltar para o início
              </Button>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
