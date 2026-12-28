// Recebe o formulário de contato e entrega a mensagem por SMTP. Roda no mesmo contêiner do site, atrás do nginx,
// e só escuta em 127.0.0.1. Nada é gravado: a mensagem vai para a caixa de entrada e o log não leva dado pessoal.
import { randomUUID } from 'node:crypto';
import { createServer } from 'node:http';
import nodemailer from 'nodemailer';

const { env } = process;

// O contêiner começa como root por causa do nginx. Este serviço não precisa disso.
if (process.getuid?.() === 0) {
  process.initgroups('nginx', 'nginx');
  process.setgid('nginx');
  process.setuid('nginx');
}

const smtpPort = Number(env.SMTP_PORT || 587);
// Sem criptografia, só na caixa de teste da prévia local. Se houver usuário e senha, nunca.
const plain = env.SMTP_SECURITY === 'none' && !env.SMTP_USER;
const to = env.CONTACT_TO || 'contato@serratech.tec.br';
const from = env.SMTP_FROM || env.SMTP_USER || to;
const mailer =
  env.SMTP_HOST &&
  nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: smtpPort,
    secure: smtpPort === 465,
    requireTLS: !plain,
    ignoreTLS: plain,
    auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });

// Só com as duas chaves: com uma só, ou não protegeria nada ou recusaria todo mundo.
const siteKey = env.TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET_KEY ? env.TURNSTILE_SITE_KEY : null;

const log = (text) => console.log(`contato: ${text}`);

const limits = { interest: 80, name: 100, email: 150, company: 150, phone: 30, message: 2000 };
const required = ['interest', 'name', 'email', 'message'];
const goals = { apresentacao: 'Pedido de apresentação', proposta: 'Pedido de proposta' };
const address = /^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z\d](?:[a-z\d-]*[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]*[a-z\d])?)+$/i;

/** Os campos limpos, ou null quando falta algo ou passa do limite. */
function read(input) {
  const data = { goal: Object.hasOwn(goals, input?.goal) ? input.goal : undefined };
  for (const [field, limit] of Object.entries(limits)) {
    const raw = typeof input?.[field] === 'string' ? input[field] : '';
    // Só a mensagem tem linhas. Nos outros campos, uma quebra viraria cabeçalho forjado no e-mail.
    const value = (field === 'message' ? raw.replace(/\r\n?/g, '\n').replace(/[^\P{Cc}\n\t]/gu, '') : raw.replace(/[\p{Cc}\s]+/gu, ' ')).trim();
    if (value.length > limit || (required.includes(field) && !value)) return null;
    data[field] = value;
  }
  return address.test(data.email) ? data : null;
}

/* Limites: 8 tentativas por pessoa a cada 10 minutos e 60 mensagens entregues por hora. O total só conta depois da
   verificação; antes dela, um robô esgotaria a cota e fecharia o formulário para todo mundo. */
const attempts = [];
const delivered = [];
const within = (list, span) => {
  while (list.length && Date.now() - list[0].at > span) list.shift();
  return list;
};
function insisting(ip) {
  attempts.push({ ip, at: Date.now() });
  return within(attempts, 600_000).filter((item) => item.ip === ip).length > 8;
}

/** 'ok', 'robo' ou 'fora do ar'. Falha da Cloudflare ou chave errada não pode custar um cliente: a mensagem segue, com aviso. */
async function verify(token, ip) {
  if (!siteKey) return 'ok';
  if (typeof token !== 'string' || !token || token.length > 2048) return 'robo';
  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: token, remoteip: ip, idempotency_key: randomUUID() }),
      signal: AbortSignal.timeout(8_000),
    });
    const result = await response.json();
    if (result.success) return 'ok';
    const codes = result['error-codes'] ?? [];
    if (!codes.some((code) => code.endsWith('input-secret') || code === 'internal-error')) return 'robo';
    log(`Turnstile sem efeito (${codes}). Confira TURNSTILE_SECRET_KEY.`);
  } catch (error) {
    log(`Turnstile sem resposta (${error.name}).`);
  }
  return 'fora do ar';
}

const escape = (text) => text.replace(/[&<>"]/g, (sign) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[sign]);

function compose(data, check) {
  const title = goals[data.goal] ?? 'Contato pelo site';
  const when = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Sao_Paulo' }).format(new Date());
  const rows = [
    ['Assunto', data.interest],
    ['Nome', data.name],
    ['Empresa', data.company],
    ['E-mail', data.email],
    ['Telefone', data.phone],
  ].filter(([, value]) => value);
  const foot = [
    `Para responder, use o botão Responder: a resposta vai para ${data.email}.`,
    `Recebido em ${when}, pelo formulário de serratech.tec.br.`,
    check !== 'ok' && 'A verificação contra robôs estava fora do ar neste envio.',
  ].filter(Boolean);
  const cell = 'padding:6px 0;font:400 15px/1.5 Arial,sans-serif;vertical-align:top';
  return {
    from: { name: 'Site da Serratech', address: from },
    to,
    replyTo: { name: data.name, address: data.email },
    subject: `${title}: ${data.interest} (${data.name})`,
    text: [title, rows.map(([label, value]) => `${label}: ${value}`).join('\n'), data.message, foot.join('\n')].join('\n\n'),
    html: `<!doctype html><html lang="pt-BR"><body style="margin:0;background:#f3f6f8">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #d5dde8">
<tr><td style="padding:22px 28px;background:#071428;color:#ffffff;font:700 20px/1.3 Arial,sans-serif">${escape(title)}</td></tr>
<tr><td style="padding:18px 28px 0"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows
      .map(([label, value]) => `<tr><td width="90" style="${cell};color:#5b6b86">${label}</td><td style="${cell};color:#0e2a57">${escape(value)}</td></tr>`)
      .join('')}</table></td></tr>
<tr><td style="padding:18px 28px 24px"><div style="padding-top:18px;border-top:1px solid #d5dde8;color:#0e2a57;font:400 16px/1.6 Arial,sans-serif;white-space:pre-wrap">${escape(data.message)}</div></td></tr>
<tr><td style="padding:14px 28px;background:#f3f6f8;color:#5b6b86;font:400 13px/1.6 Arial,sans-serif">${foot.map(escape).join('<br>')}</td></tr>
</table></td></tr></table></body></html>`,
  };
}

async function readJson(request) {
  let size = 0;
  const chunks = [];
  for await (const chunk of request) {
    size += chunk.length;
    if (size > 16_384) return null;
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return null;
  }
}

const server = createServer(async (request, response) => {
  const reply = (status, body) => {
    response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    response.end(JSON.stringify(body));
  };
  try {
    if (request.method === 'GET') return reply(200, { turnstile: siteKey });
    if (request.method !== 'POST') return reply(405, { error: 'metodo' });
    // JSON de outro site exigiria permissão de CORS, que não existe aqui: o navegador barra antes.
    // Já um envio sem JavaScript volta para a página, que explica como seguir.
    if (!request.headers['content-type']?.startsWith('application/json')) return response.writeHead(303, { Location: '/contato#diagnostico' }).end();
    if (!mailer) return reply(503, { error: 'indisponivel' });
    const input = await readJson(request);
    const data = read(input);
    if (!data) return reply(400, { error: 'dados' });
    const ip = request.headers['cf-connecting-ip'] || request.headers['x-real-ip'] || request.socket.remoteAddress;
    if (insisting(ip)) return reply(429, { error: 'limite' });
    const check = await verify(input.token, ip);
    if (check === 'robo') return reply(403, { error: 'verificacao' });
    if (within(delivered, 3_600_000).length >= 60) return reply(429, { error: 'limite' });
    await mailer.sendMail(compose(data, check));
    delivered.push({ at: Date.now() });
    log('mensagem entregue ao servidor de e-mail.');
    return reply(200, { ok: true });
  } catch (error) {
    log(`envio falhou (${[error.code, error.responseCode].filter(Boolean).join(' ') || error.name}).`);
    return reply(502, { error: 'envio' });
  }
});

server.listen(Number(env.CONTACT_PORT || 8787), '127.0.0.1');
if (Boolean(env.TURNSTILE_SITE_KEY) !== Boolean(env.TURNSTILE_SECRET_KEY)) log('Turnstile desligado: faltou uma das duas chaves.');
if (!mailer) log('sem SMTP_HOST: o formulário vai responder que está indisponível.');
else mailer.verify().then(() => log('servidor de e-mail pronto.'), (error) => log(`o servidor de e-mail recusou a conexão (${error.code ?? error.name}). Confira as variáveis SMTP_.`));
