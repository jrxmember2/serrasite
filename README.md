# Serratech, site institucional

Site da Serratech, fábrica de software e criadora do ÂncoraHUB. As páginas saem como arquivos estáticos atrás de um nginx, e um serviço pequeno em Node, no mesmo contêiner, entrega o formulário de contato por e-mail.

O contexto do produto está em [PRODUCT.md](PRODUCT.md), o sistema visual em [DESIGN.md](DESIGN.md) e o andamento em [docs/CONTEXTO-ATUAL.md](docs/CONTEXTO-ATUAL.md).

## Tecnologias

- Next.js (App Router, `output: 'export'`), React 19 e TypeScript
- Tailwind CSS v4 com os tokens em `src/app/globals.css` (`@theme`)
- GSAP com ScrollTrigger para a abertura e os capítulos; Motion para o menu
- React Three Fiber só na sala ao vivo da home, com a imagem estática como alternativa
- Docker e nginx em produção, com Node e Nodemailer só para o envio do formulário

## Como rodar

```bash
npm install
npm run dev        # desenvolvimento, porta 3000
npm run typecheck  # tipos
npm run build      # gera out/ e confere se toda rota tem HTML
npm run preview    # imagem de produção no Docker, em http://localhost:8090
npm run cartoes    # refaz os cartões de compartilhamento e os ícones (precisa do Chrome)
```

A abertura animada toca uma vez por sessão. `/?intro` mostra de novo.

Na prévia, o formulário entrega em uma caixa de teste, em http://localhost:8025. Nenhum e-mail sai do computador. No `npm run dev` só existem as páginas: o envio precisa da prévia.

## Pastas

```text
src/
├─ app/                 rotas (uma pasta por URL), layout, sitemap, 404 e globals.css
├─ components/
│  ├─ intro/            abertura em relógio que entrega o logotipo ao cabeçalho
│  ├─ nav/              cabeçalho, painel do menu e menu do celular
│  ├─ home/             sala, capítulos, barra de estágios e seletor do ÂncoraHUB
│  └─ page/             blocos das páginas internas, formulário e políticas
├─ content/             textos, produtos, perguntas, menu, SEO, dados estruturados e documentos legais
├─ fonts/               Libre Franklin e B612 com as licenças OFL
├─ lib/                 registro único do GSAP e medição com consentimento
└─ styles/              estilos por área: cabeçalho, abertura, home, páginas e aviso de cookies
server/
├─ contato.mjs          recebe o formulário, confere e envia por SMTP
└─ 50-contato.sh        sobe o serviço junto com o nginx
public/
├─ brand/               logotipos originais, sem redesenho
└─ media/               telas dos produtos, imagens da sala e cartões de compartilhamento
scripts/
├─ postbuild.mjs        remove material local do pacote e valida rotas e cartões
├─ cartoes.mjs          gera os cartões de compartilhamento e os ícones
└─ cena/                origem da ilustração 3D da sala
ancoraline/             página da Âncora Line, com build próprio em Vite
```

## Onde trocar as mídias

| Slot | Arquivos | Marcado em |
| --- | --- | --- |
| Foto da sala de infraestrutura | `public/media/sala/corredor-*` | `src/components/home/Room.tsx` |
| Foto da equipe | `public/media/sala/recorte-rack-aceso.webp` | `src/app/sobre/page.tsx` |

Procure por `TODO: asset real` no código. Até lá, a sala é uma ilustração 3D própria, nunca apresentada como foto.

## Origem das imagens

- `public/brand`: logotipos entregues pela Serratech, sem redesenho: `serratech.svg`, a versão clara `serratech-claro.svg` e a âncora em PNG.
- `public/media/sala` e `public/media/robo`: ilustração 3D feita para este site. Receita completa em `scripts/cena/LEIA-ME.md`.
- `public/media/products`: telas reais dos produtos com dados fictícios. As `sindancora-*.webp` foram capturadas da interface original do SindÂncora com um condomínio inventado; na da LemeIA o botão "WhatsApp" foi ocultado. `showcase-ancoraline.webp` é a página publicada da Âncora Line. Em `ancorasign-editor.webp` o rodapé da captura foi completado com a própria tela, no lugar da borda da janela.
- `public/media/share`, `favicon.ico`, `apple-touch-icon.png` e `icon-*.png`: gerados por `npm run cartoes` com o logotipo, a sala e as telas acima. Rode de novo quando uma delas mudar.
- `public/og-cover.png`: a capa única de antes. Fica no mesmo endereço porque links já compartilhados apontam para ela.

## Variáveis de ambiente

Veja `.env.example`. As do site valem no momento do build e são opcionais:

| Variável | Uso |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | domínio usado em canonical, sitemap e imagem social |
| `NEXT_PUBLIC_CONTACT_EMAIL` | e-mail de contato |
| `NEXT_PUBLIC_WHATSAPP_URL`, `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_INSTAGRAM_URL` | trocam o canal; em branco, o canal some do site |
| `NEXT_PUBLIC_META_PIXEL_ID` | troca o número do Pixel da Meta; em branco, o Pixel some do site |

As do formulário são lidas com o contêiner no ar. Trocar uma pede só reiniciar, sem novo build:

| Variável | Uso |
| --- | --- |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | servidor de e-mail. A porta padrão é 587, com TLS obrigatório; 465 também serve |
| `SMTP_FROM` | remetente, quando for diferente de `SMTP_USER` |
| `CONTACT_TO` | caixa que recebe as mensagens. Padrão: `contato@serratech.tec.br` |
| `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | verificação contra robôs da Cloudflare. As duas ou nenhuma |

Sem `SMTP_HOST`, o formulário avisa que não conseguiu enviar e oferece o WhatsApp com a mensagem pronta. Senha e chave secreta ficam só no Coolify.

## Medição e publicidade

O Google Analytics (propriedade "Site Serratech", `G-GFRYMZW2EX`) e o Pixel da Meta só são baixados depois do sim no aviso de cookies. O código está em `src/lib/tracking.ts` e o aviso em `src/components/Consent.tsx`.

- O aviso é curto e comum e não cita Google nem Meta. Quem recebe os dados aparece na Política de Cookies.
- A resposta fica no navegador da pessoa por 12 meses. "Preferências de cookies", no rodapé, reabre a pergunta.
- Fora de `serratech.tec.br` o aviso funciona e nada é enviado: a prévia não conta visita.
- Eventos: visitas por página, `generate_lead` (mensagem enviada, com o assunto) e `contact` (clique no WhatsApp ou no e-mail). Nome, e-mail, telefone e mensagem nunca vão junto.
- O Pixel é o conjunto de dados "Site Serratech" (`1357260046530257`), no portfólio "Serratech Soluções Digitais" da Meta. Com a variável em branco, o aviso perde a categoria Publicidade e as políticas deixam de falar dela.
- No Gerenciador de Eventos ficam desligados a correspondência avançada automática, os eventos automáticos e a API de Conversões. As políticas prometem que a Meta não recebe o que a pessoa escreve: ligar um deles pede mudar o texto antes.
- A Meta descarta visita de navegador automatizado. Para ver os eventos saindo, teste num Chrome comum.
- Na propriedade do Google, "Alterações na página de acordo com os eventos do histórico de navegação" fica desligada. O site conta as trocas de página, e ligar de novo conta em dobro.

## Publicação

É automática: um push na `main` do GitHub avisa o Coolify, que gera a imagem e troca a versão no ar. A versão antiga só sai depois que a nova passa na checagem de saúde do `Dockerfile`. Se a imagem não montar ou a página inicial não responder, o site continua na versão anterior e a falha é avisada no Telegram. Se todos os commits do push tiverem `[skip cd]` na mensagem, nada é publicado. A Âncora Line usa este mesmo repositório, mas a publicação dela continua manual.

O Coolify gera a imagem a partir do `Dockerfile` da raiz. O contêiner escuta na porta 80 e o TLS termina no proxy. O `nginx.conf` cuida de `www` para o domínio raiz, barra final, 404 de verdade, cache e cabeçalhos de segurança, e leva `/api/contato` ao serviço do formulário.

As páginas saem com `no-transform` no `Cache-Control`. Sem isso, a proteção de e-mail da Cloudflare troca os endereços no HTML e o React acusa diferença. Como a Cloudflare também deixa de comprimir, o gzip é do nginx.

## Regras do conteúdo

- As URLs atuais são contrato público. `/legal/rebeca-medina-advocacia/politica-de-privacidade` está registrada na Google Play.
- Números autorizados: +30 condomínios implantados e +5.000 unidades atendidas. Não criar outros, nem SLA, certificação ou prazo de recuperação.
- ÂncorADV aparece sempre com "em breve" até o lançamento.
- Administradoras de condomínios são clientes. O texto não fala em parceria com elas, porque soa como permuta.
- O formulário envia pelo próprio site. A tela só diz "Mensagem enviada" depois que o servidor de e-mail aceita; se falhar, o texto continua lá.
- Medição e publicidade só com o sim da pessoa, e as duas políticas prometem isso. Serviço novo pede categoria no aviso, texto em `src/content/cookies.ts` e em `src/content/legal.ts`.
- Dados estruturados só repetem o que está na página. Sem nota, avaliação ou preço.
- Sem planos nem preços dos produtos: o caminho é "Pedir uma proposta". Duas formas de contratar, sem time dedicado.
- `public/imgs`, `.agents` e `output` são material local e não entram em commit nem na imagem publicada.
