import Link from 'next/link';
import type { MenuItem } from '@/content/menu';
import { hubMark, products } from '@/content/products';
import { Icon } from '../Icon';

/** Figura do item: um recorte do desenho técnico ou a posição do produto na âncora. */
function Figure({ item }: { item: MenuItem }) {
  if (item.detail) {
    return <img className="menu-figure" src={`/media/sala/detalhe-${item.detail}.webp`} alt="" width={56} height={56} loading="lazy" />;
  }
  const node = item.product && products[item.product].node;
  return (
    <span className="menu-figure" data-hub={node ? 'node' : 'all'}>
      <img src="/brand/ancorahub-192.webp" alt="" width={56} height={56} loading="lazy" />
      {node && <i data-tone={node.tone} style={{ left: `${(node.x / hubMark.size) * 100}%`, top: `${(node.y / hubMark.size) * 100}%` }} />}
    </span>
  );
}

export function MenuCard({ item }: { item: MenuItem }) {
  const body = (
    <>
      <Figure item={item} />
      <span className="menu-copy">
        {item.context && <span className="menu-context">{item.context}</span>}
        <span className="menu-name">
          {item.name}
          {item.soon && <span className="menu-soon">Em breve</span>}
        </span>
        <span className="menu-text">{item.text}</span>
      </span>
      {item.external && <Icon name="out" className="menu-out" />}
    </>
  );
  return item.external ? (
    <a className="menu-card" href={item.href}>
      {body}
    </a>
  ) : (
    <Link className="menu-card" href={item.href}>
      {body}
    </Link>
  );
}
