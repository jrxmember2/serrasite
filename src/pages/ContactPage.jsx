import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Seo from '../components/Seo';
import Icon from '../components/Icon';
import { contactTopics, siteConfig } from '../data/siteContent';

const emailLink = 'mailto:' + siteConfig.contactEmail;
const hasWhatsApp =
  /^https:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//.test(
    siteConfig.whatsappUrl,
  );

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const requestedInterest = searchParams.get('interesse');
  const initialInterest =
    requestedInterest === 'parceria'
      ? 'Parceria com administradora'
      : requestedInterest;
  const wantsPresentation = searchParams.get('objetivo') === 'apresentacao';
  const [interest, setInterest] = useState('');
  const [prepared, setPrepared] = useState(null);
  const [edited, setEdited] = useState(false);
  const [copyResult, setCopyResult] = useState(null);
  const mailRef = useRef(null);
  const copyTextRef = useRef(null);
  const copyStatus = copyResult?.draft === prepared ? copyResult.status : '';
  const topic =
    wantsPresentation && interest
      ? `Apresentação · ${interest}`
      : 'Sua mensagem';

  useEffect(() => {
    const validInterest = contactTopics.some((group) =>
      group.interests.includes(initialInterest),
    );
    setInterest(validInterest ? initialInterest : '');
    setPrepared(null);
    setEdited(false);
    setCopyResult(null);
  }, [initialInterest, wantsPresentation]);

  useEffect(() => {
    if (copyStatus === 'manual') {
      copyTextRef.current?.focus();
      copyTextRef.current?.select();
    }
  }, [copyStatus]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const selectedInterest = data.get('interest');
    const subject = wantsPresentation
      ? 'Pedido de apresentação · ' + selectedInterest
      : 'Contato Serratech · ' + selectedInterest;
    const details = [
      wantsPresentation ? 'Gostaria de solicitar uma apresentação.' : '',
      'Nome: ' + data.get('name'),
      data.get('company')
        ? 'Empresa / escritório / condomínio: ' + data.get('company')
        : '',
      'E-mail: ' + data.get('email'),
      data.get('phone') ? 'Telefone: ' + data.get('phone') : '',
      'Interesse: ' + selectedInterest,
    ]
      .filter(Boolean)
      .join('\n');
    const body = ['Olá, equipe Serratech!', details, data.get('message')].join(
      '\n\n',
    );

    setPrepared({
      body,
      href:
        emailLink +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(body),
    });
    setEdited(false);
    setCopyResult(null);
    requestAnimationFrame(() => mailRef.current?.focus());
  };

  const handleEdit = () => {
    if (!prepared) return;
    setPrepared(null);
    setCopyResult(null);
    setEdited(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prepared.body);
      setCopyResult({ draft: prepared, status: 'copied' });
    } catch {
      setCopyResult({ draft: prepared, status: 'manual' });
    }
  };

  return (
    <>
      <Seo path="/contato" />
      <section className="section contact-section">
        <div className="container contact-layout">
          <div className="contact-intro">
            <h1>Fale com a Serratech.</h1>
            <p className="lead">
              Converse com nossa equipe sobre um projeto, um produto ou uma
              parceria.
            </p>
          </div>

          <form
            className="form-block"
            aria-labelledby="diagnostico"
            onSubmit={handleSubmit}
            onChange={handleEdit}
          >
            <div className="contact-form-intro">
              <h2 id="diagnostico" tabIndex={-1} data-fragment-focus>
                {topic}
              </h2>
              <p id="contact-send-instructions">
                Prepare um rascunho para abrir no seu aplicativo de e-mail ou
                copie o texto para outro canal.
              </p>
              <div className="contact-channels" id="canais">
                <a className="text-link" href={emailLink}>
                  <Icon name="mail" /> {siteConfig.contactEmail}
                </a>
                {hasWhatsApp && (
                  <a className="text-link" href={siteConfig.whatsappUrl}>
                    <Icon name="message" /> WhatsApp
                  </a>
                )}
              </div>
            </div>

            <div className="form-grid">
              <label>
                <span>Seu nome</span>
                <input
                  name="name"
                  autoComplete="name"
                  maxLength="100"
                  required
                />
              </label>
              <label>
                <span>E-mail</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength="150"
                  required
                />
              </label>
              <label className="full-width">
                <span>Assunto</span>
                <select
                  name="interest"
                  value={interest}
                  onChange={(event) => setInterest(event.target.value)}
                  required
                >
                  <option value="" disabled>
                    Selecione um assunto
                  </option>
                  {contactTopics.map((group) => (
                    <optgroup key={group.name} label={group.name}>
                      {group.interests.map((name) => (
                        <option key={name} value={name}>
                          {name}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>
              <label className="full-width">
                <span>
                  {wantsPresentation
                    ? 'O que você quer conhecer?'
                    : 'Como podemos ajudar?'}
                </span>
                <textarea name="message" rows="4" maxLength="1500" required />
              </label>
              <details className="contact-optional full-width">
                <summary>
                  Adicionar empresa ou telefone <Icon name="arrow" />
                </summary>
                <div className="form-grid">
                  <label>
                    <span>Empresa, escritório ou condomínio</span>
                    <input
                      name="company"
                      autoComplete="organization"
                      maxLength="150"
                    />
                  </label>
                  <label>
                    <span>Telefone ou WhatsApp</span>
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      maxLength="30"
                    />
                  </label>
                </div>
              </details>
            </div>

            <button
              className="btn"
              type="submit"
              aria-describedby="contact-send-instructions"
            >
              Preparar mensagem <Icon name="arrow" />
            </button>
            <p className="form-note">
              Usamos seus dados para responder ao contato. Consulte a nossa{' '}
              <Link to="/legal/politica-de-privacidade">
                política de privacidade
              </Link>
              .
            </p>
            <p className="message-update" role="status">
              {edited
                ? 'Mensagem editada. Prepare o rascunho novamente para atualizá-lo.'
                : ''}
            </p>

            {prepared && (
              <div
                className="message-ready"
                aria-labelledby="message-ready-title"
              >
                <h3 id="message-ready-title">Mensagem pronta</h3>
                <p>
                  Abra seu e-mail para revisar e enviar ou copie o rascunho.
                </p>
                <div className="button-row">
                  <a ref={mailRef} href={prepared.href} className="btn">
                    Abrir no meu e-mail <Icon name="mail" />
                  </a>
                  <button
                    className="btn btn-secondary"
                    type="button"
                    onClick={handleCopy}
                  >
                    Copiar mensagem
                  </button>
                  {hasWhatsApp && (
                    <a className="text-link" href={siteConfig.whatsappUrl}>
                      Abrir WhatsApp <Icon name="arrow" />
                    </a>
                  )}
                </div>
                <p className="message-update" role="status">
                  {copyStatus === 'copied' ? 'Mensagem copiada.' : ''}
                  {copyStatus === 'manual'
                    ? 'Copie o texto selecionado abaixo.'
                    : ''}
                </p>
                {copyStatus === 'manual' && (
                  <label className="message-copy">
                    <span>Texto da mensagem</span>
                    <textarea
                      ref={copyTextRef}
                      readOnly
                      rows="5"
                      value={prepared.body}
                    />
                  </label>
                )}
              </div>
            )}
          </form>
          <p className="contact-hours">
            {siteConfig.serviceHours}
            <br />
            {siteConfig.serviceRegion}
          </p>
        </div>
      </section>
    </>
  );
}
