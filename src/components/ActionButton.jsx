import { Link } from 'react-router-dom';
import Icon from './Icon';

export default function ActionButton({ action, className = 'btn' }) {
  if (!action) return null;

  const { label, ariaLabel, href, to } = action;
  const content = (
    <>
      <span>{label}</span>
      <Icon name="arrow" className="btn-icon" />
    </>
  );

  return href ? (
    <a className={className} href={href} aria-label={ariaLabel}>
      {content}
    </a>
  ) : (
    <Link className={className} to={to} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}
