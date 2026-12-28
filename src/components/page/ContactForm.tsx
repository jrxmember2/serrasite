'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type FocusEvent, type FormEvent, type MouseEvent, type ReactNode } from 'react';
import { contactTopics, managerTopic, siteConfig, type ContactGoal } from '@/content/site';
import { track } from '@/lib/tracking';
import { Icon } from '../Icon';
import { SearchSync } from './SearchSync';
import { useTurnstile } from './useTurnstile';

const endpoint = '/api/contato';
const allInterests = contactTopics.flatMap((group) => group.interests);
const hours = siteConfig.serviceHours.toLowerCase();

const goals: Record<ContactGoal, { title: string; subject: string; line: string; ask: string }> = {
  apresentacao: {
    title: 'Apresentação',
    subject: 'Pedido de apresentação',
    line: 'Gostaria de solicitar uma apresentação.',
    ask: 'O que você quer conhecer?',
  },
  proposta: {
    title: 'Proposta',
    subject: 'Pedido de proposta',
    line: 'Gostaria de receber uma proposta.',
    ask: 'O que a proposta precisa atender?',
  },
};

const blank = { interest: '', name: '', email: '', company: '', phone: '', message: '' };
type Field = keyof typeof blank;
const required = { interest: 'assunto', name: 'nome', email: 'e-mail', message: 'mensagem' };
type Required = keyof typeof required;

function problem(field: Required, value: string) {
  const text = value.trim();
  if (field === 'email' && text && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text)) return 'Confira o e-mail. Exemplo: nome@empresa.com.br';
  if (text) return '';
  return { interest: 'Escolha um assunto.', name: 'Escreva o seu nome.', email: 'Escreva o seu e-mail.', message: 'Escreva uma frase sobre o que você precisa.' }[field];
}

const list = (items: string[]) => new Intl.ListFormat('pt-BR').format(items);

const failures: Record<string, string> = {
  dados: 'Confira os campos: algum deles não foi aceito.',
  limite: 'Chegaram muitas mensagens em pouco tempo. Espere alguns minutos e tente de novo.',
  verificacao: 'A verificação de segurança não terminou. Tente de novo ou chame pelo WhatsApp.',
};
const failure = 'Não conseguimos enviar agora. O seu texto continua aqui: tente de novo ou chame pelo WhatsApp.';

/** Entrega ao serviço que roda ao lado do site. Devolve vazio só quando o servidor de e-mail aceitou a mensagem. */
async function deliver(data: object) {
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(45_000),
    });
    if (response.ok) return '';
    return ((await response.json()) as { error?: string }).error ?? 'envio';
  } catch {
    return 'envio';
  }
}

/* O painel de contato: a mensagem aparece no visor enquanto é escrita, sai daqui mesmo e vira recibo. */
export function ContactForm() {
  const [values, setValues] = useState(blank);
  const [goal, setGoal] = useState<ContactGoal>();
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [active, setActive] = useState<Field>();
  const [status, setStatus] = useState<'editing' | 'sending' | 'sent'>('editing');
  const [notice, setNotice] = useState('');
  const [asking, setAsking] = useState(false);
  const [sentAt, setSentAt] = useState('');
  const form = useRef<HTMLFormElement>(null);
  const sight = useRef<HTMLDivElement>(null);
  const check = useRef<HTMLDivElement>(null);
  const receipt = useRef<HTMLHeadingElement>(null);
  const robots = useTurnstile(endpoint, check, setAsking);

  const onQuery = useCallback((params: URLSearchParams) => {
    const requested = params.get('interesse');
    // O site antigo usava ?interesse=parceria para administradoras.
    const name = requested === 'parceria' ? managerTopic : requested;
    const target = params.get('objetivo');
    setValues((now) => ({ ...now, interest: name && allInterests.includes(name) ? name : '' }));
    setGoal(target === 'apresentacao' || target === 'proposta' ? target : undefined);
    setErrors({});
    setNotice('');
    setStatus('editing');
  }, []);

  useEffect(() => {
    if (status === 'sent') receipt.current?.focus();
  }, [status]);

  const set = (field: Field, value: string) => {
    setValues((now) => ({ ...now, [field]: value }));
    setErrors((now) => ({ ...now, [field]: undefined }));
    setNotice('');
  };

  const { interest, name, email, company, phone, message } = values;
  const plan = goal && goals[goal];
  const subject = [plan?.subject ?? 'Contato pelo site', interest].filter(Boolean).join(': ');
  const chat = [
    `Olá, equipe Serratech. ${plan?.line ?? ''}`.trim(),
    [name.trim() && `Nome: ${name.trim()}`, company.trim() && `Empresa: ${company.trim()}`, interest && `Assunto: ${interest}`].filter(Boolean).join('\n'),
    message.trim(),
  ]
    .filter(Boolean)
    .join('\n\n');
  const missing = (Object.keys(required) as Required[]).filter((field) => problem(field, values[field]));

  const validate = () => {
    setErrors(Object.fromEntries(missing.map((field) => [field, problem(field, values[field])])));
    if (!missing.length) return true;
    setNotice(`Confira ${missing.length === 1 ? 'o campo marcado' : `os ${missing.length} campos marcados`} antes de enviar.`);
    form.current!.querySelector<HTMLElement>(`[name="${missing[0]}"]`)?.focus();
    return false;
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (status !== 'editing' || !validate()) return;
    setStatus('sending');
    setNotice('');
    const error = await deliver({ ...values, goal, token: await robots.take() });
    if (error) {
      robots.renew();
      setNotice(failures[error] ?? failure);
      setStatus('editing');
      return form.current?.querySelector<HTMLElement>('[type="submit"]')?.focus();
    }
    track('lead', interest);
    setSentAt(new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit' }).format(new Date()));
    setStatus('sent');
  };
  // O texto pronto entra só na hora do clique. No endereço do link, a medição de cliques levaria o nome e a mensagem.
  const openChat = (event: MouseEvent) => {
    event.preventDefault();
    window.open(`${siteConfig.whatsappUrl}?text=${encodeURIComponent(chat)}`, '_blank', 'noopener');
  };
  const onAgain = () => {
    robots.renew();
    setValues((now) => ({ ...now, interest: '', message: '' }));
    setGoal(undefined);
    setStatus('editing');
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>('[name="interest"]')?.focus());
  };

  /* A mira marca o campo em uso; sem nenhum em uso, o próximo que falta. Some quando está tudo pronto. */
  const target = status === 'editing' ? (active ?? missing[0]) : undefined;
  useEffect(() => {
    const mark = sight.current!;
    const aim = () => {
      const cell = form.current!.querySelector<HTMLElement>(`[data-cell='${target}']`);
      if (!cell) return void delete mark.dataset.on;
      for (const [key, size] of Object.entries({ x: cell.offsetLeft, y: cell.offsetTop, w: cell.offsetWidth, h: cell.offsetHeight })) mark.style.setProperty(`--${key}`, `${size}px`);
      // Ao aparecer, ela surge no lugar: o deslize só vale de um campo para outro.
      void mark.offsetWidth;
      mark.dataset.on = '';
    };
    const observer = new ResizeObserver(aim);
    observer.observe(form.current!);
    aim();
    return () => observer.disconnect();
  }, [target]);
  const onFocus = (event: FocusEvent<HTMLFormElement>) => {
    const field = event.target.getAttribute('name') as Field | null;
    if (field) robots.start();
    setActive(field ?? undefined);
  };
  const onBlur = (event: FocusEvent<HTMLFormElement>) => {
    if (event.target.name === 'email' && email.trim()) setErrors((now) => ({ ...now, email: problem('email', email) }));
    if (!event.currentTarget.contains(event.relatedTarget)) setActive(undefined);
  };

  const bind = (field: Field) => ({
    name: field,
    value: values[field],
    onChange: (event: { target: { value: string } }) => set(field, event.target.value),
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `erro-${field}` : undefined,
  });
  const state = (field: Field) => (errors[field] ? 'error' : values[field].trim() && (!(field in required) || !problem(field as Required, values[field])) ? 'on' : undefined);
  const cell = (field: Field, label: string, control: ReactNode, wide = false) => (
    <div className="cell" data-cell={field} data-state={state(field)} data-wide={wide ? '' : undefined}>
      <label>
        <span>{label}</span>
        {control}
      </label>
      {errors[field] && (
        <p className="cell-error" id={`erro-${field}`}>
          {errors[field]}
        </p>
      )}
    </div>
  );
  const line = (field: Field, label: string, hint: string) => (
    <p data-active={active === field ? '' : undefined} data-empty={values[field].trim() ? undefined : ''}>
      {label}
      <span>{values[field].trim() || hint}</span>
    </p>
  );
  const sent = status === 'sent';

  return (
    <form className="panel" ref={form} method="post" action={endpoint} noValidate aria-labelledby="diagnostico" aria-busy={status === 'sending'} data-status={status} onSubmit={onSubmit} onFocus={onFocus} onBlur={onBlur}>
      <SearchSync onChange={onQuery} />
      <div className="panel-bar">
        <h2 id="diagnostico">{plan && interest ? `${plan.title}: ${interest}` : 'Conte o que você precisa.'}</h2>
        <p className="panel-ready" data-state={missing.length && !sent ? undefined : 'on'}>
          {sent ? 'Mensagem enviada' : status === 'sending' ? 'Enviando' : missing.length ? `Falta: ${list(missing.map((field) => required[field]))}` : 'Tudo pronto para enviar'}
        </p>
      </div>

      <div className="cells" inert={status !== 'editing'}>
        {cell(
          'interest',
          'Assunto',
          <span className="cell-select">
            <select {...bind('interest')} required>
              <option value="" disabled hidden>
                Escolha um assunto
              </option>
              {contactTopics.map((group) => (
                <optgroup key={group.name} label={group.name}>
                  {group.interests.map((topic) => (
                    <option key={topic}>{topic}</option>
                  ))}
                </optgroup>
              ))}
            </select>
            <Icon name="chevron" />
          </span>,
          true,
        )}
        {cell('name', 'Seu nome', <input {...bind('name')} autoComplete="name" maxLength={100} required />)}
        {cell('email', 'Seu e-mail', <input {...bind('email')} type="email" autoComplete="email" maxLength={150} required />)}
        {cell('company', 'Empresa, escritório ou condomínio (opcional)', <input {...bind('company')} autoComplete="organization" maxLength={150} />)}
        {cell('phone', 'Telefone ou WhatsApp (opcional)', <input {...bind('phone')} type="tel" autoComplete="tel" maxLength={30} />)}
        {cell('message', plan?.ask ?? 'O que está tomando o tempo da sua equipe?', <textarea {...bind('message')} rows={6} maxLength={2000} required />, true)}
        <div className="sight" ref={sight} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>

      <section className="visor" aria-labelledby="visor-titulo">
        <h3 id="visor-titulo" ref={receipt} tabIndex={-1}>
          {sent ? 'Mensagem enviada' : 'Prévia da mensagem'}
        </h3>
        <div className="visor-text">
          <p>
            Para<span>{siteConfig.contactEmail}</span>
          </p>
          <p data-active={active === 'interest' ? '' : undefined} data-empty={interest ? undefined : ''}>
            Assunto<span>{subject}</span>
          </p>
          {line('name', 'Nome', 'seu nome')}
          {(company.trim() || active === 'company') && line('company', 'Empresa', 'opcional')}
          {line('email', 'E-mail', 'seu e-mail')}
          {(phone.trim() || active === 'phone') && line('phone', 'Telefone', 'opcional')}
          <p className="visor-message" data-active={active === 'message' ? '' : undefined} data-empty={message.trim() ? undefined : ''}>
            <span>{message.trim() || 'O texto que você escrever aparece aqui.'}</span>
          </p>
        </div>
        <div className="visor-actions">
          <div className="visor-check" ref={check} hidden={sent} />
          {sent ? (
            <>
              <p className="visor-sent">
                Recebemos às {sentAt}. A resposta vai para <strong>{email.trim()}</strong>, de {hours}.
              </p>
              <button className="btn" data-kind="secondary" type="button" onClick={onAgain}>
                <span>Escrever outra mensagem</span>
              </button>
            </>
          ) : (
            <>
              <button className="btn" type="submit" aria-disabled={status === 'sending'}>
                <span>{status === 'sending' ? 'Enviando' : 'Enviar mensagem'}</span>
                <Icon name="arrow" />
              </button>
              {siteConfig.whatsappUrl && (
                <a className="link" href={siteConfig.whatsappUrl} target="_blank" rel="noopener" onClick={openChat}>
                  Prefiro falar pelo WhatsApp
                </a>
              )}
            </>
          )}
        </div>
        <p className="visor-status" role="status" data-state={notice ? 'error' : undefined}>
          {notice || (asking && status === 'sending' ? 'Falta só confirmar a verificação de segurança, acima do botão.' : '')}
        </p>
        <noscript>
          <p className="visor-note">Para enviar por aqui, ative o JavaScript do navegador. Se preferir, escreva para <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.</p>
        </noscript>
        {!sent && (
          <p className="visor-note">
            Usamos seus dados para responder ao contato. Leia a <Link href="/legal/politica-de-privacidade">política de privacidade</Link>.
          </p>
        )}
      </section>
    </form>
  );
}
