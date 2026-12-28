import type { CSSProperties, ReactNode } from 'react';
import type { Product } from '@/content/products';
import { RoomPicture } from '../home/Room';

export type Row = { title: string; text: string; detail?: string };

/** Abertura das páginas de produto: o nome ocupa a largura, a tela real passa por cima dele e o título diz o que ele é. */
export function ProductHero({ product, lead, children }: { product: Product; lead: string; children: ReactNode }) {
  return (
    <section className="product-hero" aria-labelledby="titulo">
      <div className="wrap">
        <div className="letreiro" style={{ '--em': product.widthEm } as CSSProperties}>
          <p aria-hidden="true">{product.name}</p>
        </div>
        <div className="cols product-hero-grid">
          <div className="product-hero-copy">
            <h1 id="titulo">
              <span className="sr-only">{product.name}: </span>
              {product.headline}
            </h1>
            <p className="product-hero-lead">{lead}</p>
            <div className="actions">{children}</div>
            {product.screenNote && <p className="product-hero-note">{product.screenNote}.</p>}
          </div>
          <div className="screen" data-crop={product.crop}>
            {/* Dentro de <picture> para que o prefetch dos links não baixe a imagem antes da visita. */}
            <picture>
              <img src={product.image} alt={product.alt} width={1280} height={800} fetchPriority="high" />
            </picture>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Abertura das páginas da Serratech: o texto sobre a sala ou sobre o desenho técnico dela. */
export function SceneHero({ view, title, lead, children }: { view: 'corredor' | 'projeto'; title: ReactNode; lead: string; children?: ReactNode }) {
  return (
    <section className={`scene-hero ${view === 'corredor' ? 'on-dark' : ''}`} data-view={view} aria-labelledby="titulo">
      <div className="scene-hero-media">
        <RoomPicture view={view} priority />
      </div>
      <div className="wrap">
        <h1 id="titulo">{title}</h1>
        <p>{lead}</p>
        {children && <div className="actions">{children}</div>}
      </div>
    </section>
  );
}

/** Título à esquerda, linhas à direita. A mesma leitura de ficha técnica da home. */
export function Rows({ id, title, lead, items, ordered, tone = 'white', children }: { id?: string; title: string; lead?: ReactNode; items: Row[]; ordered?: boolean; tone?: 'white' | 'ice' | 'navy'; children?: ReactNode }) {
  const List = ordered ? 'ol' : 'ul';
  return (
    <section className={`block ${tone === 'navy' ? 'on-dark' : ''}`} data-tone={tone} id={id} aria-label={title}>
      <div className="wrap cols split">
        <div className="split-head">
          <h2>{title}</h2>
          {lead && <p>{lead}</p>}
          {children}
        </div>
        <List className="rows" data-ordered={ordered ? '' : undefined}>
          {items.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>
                {item.detail && <span>{item.detail}</span>}
                {item.text}
              </p>
            </li>
          ))}
        </List>
      </div>
    </section>
  );
}

/** Encerramento das páginas internas: uma frase e uma ação. */
export function Closing({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <section className="closing on-dark" aria-label={title}>
      <div className="wrap cols closing-grid">
        <h2>{title}</h2>
        <div>
          <p>{text}</p>
          <div className="actions">{children}</div>
        </div>
      </div>
    </section>
  );
}
