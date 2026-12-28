---
version: 1
slug: "src-app-contato-page-tsx"
primary_target: "src/app/contato/page.tsx"
related_targets: ["src/components/page/ContactForm.tsx","src/components/page/useTurnstile.ts","server/contato.mjs","src/content/site.ts","src/styles/pages.css"]
---

# Contato do site 2027

- Modo: Operate. Público: quem decidiu falar com a Serratech, muitas vezes vindo de um produto com o assunto já escolhido.
- Pedido do Junior, 28/12/2026: "o form de contato também deixe mais bonito, com cara de coisa tecnlogica e menos \"IA\"."
- Pedidos seguintes, no mesmo dia: assunto em lista suspensa ("aquele monte de botão" ficou esquisito) e envio por SMTP, sem abrir o e-mail da pessoa.
- Ação principal: "Enviar mensagem". Secundária: "Prefiro falar pelo WhatsApp", com o texto pronto.
- Um painel de instrumentos em marinha, não um cartão branco com caixas: células coladas, LED por campo, mira que aponta o próximo campo e a mensagem montada à vista.
- O visor vira recibo: "Mensagem enviada", a hora e para onde vai a resposta. Só aparece quando o servidor de e-mail aceita.
- Falhou? O texto fica, o motivo aparece junto do botão e o WhatsApp continua à mão.
- A verificação contra robôs só carrega quando a pessoa toca no primeiro campo e só aparece se a Cloudflare pedir um clique.
- Estados conferidos: vazio, com assunto vindo do link, erro, preenchido, enviando, verificação pedindo clique, verificação recusada, e-mail fora do ar, serviço fora do ar, enviado, segunda mensagem, movimento reduzido e sem JavaScript.
