import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

type Props = { href: string; children: ReactNode; kind?: 'primary' | 'secondary'; icon?: IconName | null; label?: string; className?: string };

const isInternal = (href: string) => href.startsWith('/') || href.startsWith('#');

export function Button({ href, children, kind = 'primary', icon, label, className = '' }: Props) {
  const internal = isInternal(href);
  const mark = icon === undefined ? (internal ? 'arrow' : 'out') : icon;
  const shared = { className: `btn ${className}`.trim(), 'data-kind': kind, 'aria-label': label };
  const content = (
    <>
      <span>{children}</span>
      {mark && <Icon name={mark} />}
    </>
  );
  return internal ? (
    <Link href={href} {...shared}>
      {content}
    </Link>
  ) : (
    <a href={href} {...shared}>
      {content}
    </a>
  );
}

export function TextLink({ href, children, icon, className = '' }: Omit<Props, 'kind' | 'label'>) {
  const internal = isInternal(href);
  const mark = icon === undefined ? (internal ? 'arrow' : 'out') : icon;
  const content = (
    <>
      <span>{children}</span>
      {mark && <Icon name={mark} />}
    </>
  );
  return internal ? (
    <Link href={href} className={`link ${className}`.trim()}>
      {content}
    </Link>
  ) : (
    <a href={href} className={`link ${className}`.trim()}>
      {content}
    </a>
  );
}
