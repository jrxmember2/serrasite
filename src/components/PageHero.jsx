import ActionButton from './ActionButton';
import { ProductPreview } from './ProductShowcase';

export default function PageHero({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  highlights = [],
  product,
  theme = 'paper',
  children,
}) {
  const hasVisual = product || children;
  return (
    <section
      className={`page-hero page-hero--${theme}${hasVisual ? ' page-hero--split' : ''}${product ? ' page-hero--product' : ''}`}
    >
      <div className="container page-hero-layout">
        <div className="page-hero-copy">
          <span className="eyebrow" data-anim="rise">
            {eyebrow}
          </span>
          <h1 data-anim="rise">{title}</h1>
          <p className="lead" data-anim="rise">
            {description}
          </p>
          {(primaryAction || secondaryAction) && (
            <div className="button-row" data-anim="rise">
              <ActionButton action={primaryAction} />
              <ActionButton
                action={secondaryAction}
                className="btn btn-secondary"
              />
            </div>
          )}
          {highlights.length > 0 && (
            <ul className="hero-tags" data-anim="rise">
              {highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          )}
        </div>
        {hasVisual && (
          <div className="page-hero-visual" data-anim="rise">
            {product ? <ProductPreview product={product} priority /> : children}
          </div>
        )}
      </div>
    </section>
  );
}
