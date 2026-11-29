import ActionButton from './ActionButton';
import HubGlyph from './HubGlyph';

export default function ProjectCTA({
  title = 'Seu próximo salto\ncomeça aqui.',
  text = 'Conte o que está tomando o tempo da sua equipe. Vamos desenhar uma solução para o seu negócio ir além.',
  label = 'Converse com a Serratech',
  to = '/contato#diagnostico',
  action,
  eyebrow = 'Vamos construir juntos',
}) {
  return (
    <section className="project-cta">
      <div className="container">
        <div className="project-cta-top">
          {eyebrow && (
            <span className="eyebrow" data-anim="rise">
              {eyebrow}
            </span>
          )}
          <HubGlyph />
        </div>
        <div className="project-cta-body">
          <h2 data-anim="lines">
            {title.split('\n').map((line, index) => (
              <span key={index}>{line}</span>
            ))}
          </h2>
          <div data-anim="rise">
            <p>{text}</p>
            <ActionButton
              action={action ?? { label, to }}
              className="btn btn-dark"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
