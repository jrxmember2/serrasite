# Andamento do projeto Serratech

Atualizado em 31/12/2026. Este documento registra o estado do projeto para a próxima retomada.

## Onde estamos

O site novo está no ar em `https://serratech.tec.br` desde 28/12/2026 (pull request 19). Foi refeito do zero na branch `redesign/site-2027` e substituiu a versão de outubro, com a aprovação do Junior.

Prévia local, com a mesma imagem de produção: `npm run preview` e abrir http://localhost:8090. `/?intro` repete a abertura e qualquer endereço que não existe mostra a 404.

## Fases

- [x] Base nova em Next.js com export estático, Docker e nginx
- [x] Identidade: Libre Franklin e B612, marinha e teal do logotipo em SVG
- [x] Abertura em relógio que entrega o logotipo ao cabeçalho
- [x] Menu com painel único, no computador e no celular
- [x] Home em capítulos: sala, desenho técnico e seletor do ÂncoraHUB
- [x] Páginas internas, contato, acesso aos produtos e documentos legais nas mesmas URLs
- [x] 404 com o robô
- [x] Revisão final de design, com o fechamento da home refeito
- [x] Ajustes da primeira olhada do Junior na prévia, em 28/12 (lista abaixo)
- [x] Formulário que envia pelo site, política de cookies e SEO, também em 28/12
- [x] Aprovação do Junior na prévia e nos textos novos
- [x] Envio do formulário, Turnstile e Google Analytics criados nos serviços
- [x] Aviso de cookies com medição só depois do sim
- [x] Commit, push e merge
- [x] Deploy no Coolify e conferência no domínio público
- [x] Pixel da Meta, com a categoria Publicidade no aviso e nas duas políticas (28/12/2026)
- [ ] Foto real da infraestrutura e da equipe

## Ajustes pedidos em 28/12/2026

1. Administradoras são clientes, não parceiras.
2. Negrito mais leve: só 600 (títulos) e 560 (botões e rótulos), nas variáveis `--weight-title` e `--weight-label`.
3. Atendimento das 9h às 18h.
4. Duas formas de contratar. "Time dedicado" saiu.
5. O menu abre e navega no primeiro clique.
6. Todo link abre a página pelo começo, ou na âncora dele, mesmo quando a pessoa já está lá (`src/components/nav/PageTop.tsx`). Link aberto direto com âncora e clique feito durante a carga também chegam ao ponto certo: o recálculo do ScrollTrigger espera a página parar (`src/lib/gsap.ts`). Voltar e avançar abrem direto na posição em que a pessoa estava, sem deslizar.
7. Sem planos dos produtos no site. O caminho é "Pedir uma proposta", que abre o contato com o assunto preenchido.
8. SindÂncora sem o atendimento pelo WhatsApp e com reservas, encomendas e documentos à frente, em telas novas com dados fictícios.
9. `/sobre` e a home dizem que a Serratech atende empresas de qualquer área.
10. "Acesse seu produto" redesenhada, e LinkedIn e Instagram novos.
11. Contato refeito como painel de instrumentos.

Segunda leva, no mesmo dia:

1. O assunto do contato é uma lista suspensa, não uma grade de botões.
2. O formulário envia por SMTP, pelo próprio site, com Turnstile. Nunca abre o Outlook ou o Gmail da pessoa.
3. Política de cookies em `/legal/politica-de-cookies` e SEO refeito: títulos, descrições, um cartão de compartilhamento por página, dados estruturados, perguntas e respostas e ícones.
4. O rodapé mostra só o CNPJ. A razão social saiu do site inteiro, inclusive dos dados estruturados.

Terceira leva, depois da aprovação:

1. Google Analytics e Pixel da Meta com aviso de cookies. As duas políticas foram reescritas na parte do site.
2. O botão Voltar do navegador ficava preso quando a pessoa clicava num estágio da home ou no índice de uma política e depois ia para outra página. Corrigido em `src/components/nav/PageTop.tsx`.

## Configuração da produção

1. **Formulário:** sai pela conta de e-mail do domínio, com uma senha de aplicativo só do site, e chega ao grupo `naoresponda@`, que entrega nas caixas da equipe. `SMTP_FROM` e `CONTACT_TO` são o grupo.
2. **Turnstile:** widget "Site serratech.tec.br - contato", modo Managed, só para `serratech.tec.br`. A caixa só aparece quando a Cloudflare desconfia; sem a verificação, o servidor recusa o envio. Confirmado com uma mensagem real em 31/12/2026. Sem as chaves o formulário funciona, só com os limites por endereço.
3. **Google Analytics:** propriedade "Site Serratech", fluxo `G-GFRYMZW2EX`. Retenção de 14 meses, `generate_lead` como evento principal, dimensão "Assunto do contato" e contagem por histórico de navegação desligada (o site conta as trocas de página).
4. **Pixel da Meta:** conjunto de dados "Site Serratech" (`1357260046530257`), no portfólio "Serratech Soluções Digitais". Criado em 28/12/2026, com os termos aceitos com autorização do Junior e sem a API de Conversões. O número está em `src/content/site.ts` (`pixelId`).
5. **Deploy:** é automático a cada push na `main` do GitHub (28/12/2026), com checagem de saúde antes de trocar a versão. Os detalhes estão em "Publicação", no README. A imagem anterior fica guardada para voltar atrás; as variáveis `VITE_*` são do site antigo e só servem a esse retorno.
6. **Endereços:** `www.serratech.tec.br` e `ancorahub.com.br` levam ao site com 301, por regras próprias no proxy do Coolify. A raiz do `ancorahub.com.br` cai em `/ancora`. Continuam no endereço antigo `/privacidade-app-sindancora` e `/exclusao-de-dados-app-sindancora`, porque a ficha do SindÂncora na Google Play aponta para elas, e a `/api`, por causa dos links de cancelamento de demonstração já enviados.
7. **Google e Meta:** sitemap lido pelo Search Console em 28/12/2026, indexação pedida para nove páginas, Search Console ligado ao Analytics e cartões das páginas lidos pelo depurador do Facebook.

Senha e chave secreta ficam só no Coolify e no cofre do Junior, nunca no repositório, que é público.

## Decisões

- O sistema visual está em `DESIGN.md` e o contexto do produto em `PRODUCT.md`.
- As URLs não mudaram. A política do app Rebeca Medina Advocacia está registrada na Google Play.
- Administradoras são **clientes**, não parceiras (correção do Junior: "parceria" soa como permuta). ÂncorADV aparece sempre como **em breve**.
- Números autorizados: +30 condomínios implantados e +5.000 unidades atendidas. Não inventar SLA, prazo de recuperação, frequência de backup nem certificação.
- A infraestrutura descrita no site antigo (quatro regiões em Hetzner, AWS e Oracle) não corresponde mais à realidade e saiu do conteúdo.
- "Validação externa de cibersegurança" saiu por falta de documento que comprove.
- ÂncoraSign: "o PDF final recebe selo com certificado ICP-Brasil". O Junior confirmou o selo em 28/12/2026.
- Só a cidade (Vitória, ES) aparece no site. Não há escritório físico no momento.
- MyProcess: as capacidades listadas são as da documentação pública da API (`https://api.serratech.tec.br/docs`).
- A sala e o robô são ilustrações 3D feitas para o site (`scripts/cena`), identificadas assim no texto alternativo.
- O formulário é entregue por `server/contato.mjs`, um serviço em Node no mesmo contêiner do nginx, sem porta própria para fora. Limites: 8 tentativas por endereço em 10 minutos e 60 mensagens por hora no total. O registro não guarda dado pessoal.
- Se a Cloudflare estiver fora ou a chave secreta estiver errada, a mensagem é entregue mesmo assim, com um aviso no corpo do e-mail. Perder um contato é pior do que receber um spam.
- O Junior quer medir visitas e anunciar (28/12/2026). Google Analytics e Pixel só são baixados depois do sim no aviso, com recusar e aceitar do mesmo peso, e nada é enviado fora do domínio oficial. O aviso não cita fornecedor: o Junior achou invasivo o texto que falava em medir a visita e no Google Analytics. Os nomes ficam na política. O link do WhatsApp do formulário leva o texto só na hora do clique, porque a medição de cliques guarda o endereço dos links.
- As páginas saem com `no-transform`, porque a proteção de e-mail da Cloudflare reescrevia o HTML e o React acusava erro em todas elas.
- Os produtos entram nos dados estruturados como serviço. O tipo de software do Google exige preço e avaliação, e o site não publica nenhum dos dois.
- As telas do SindÂncora saíram da interface original com um condomínio inventado. Na da LemeIA, o botão "WhatsApp" foi ocultado só na imagem: ele continua no sistema.
- No fim da abertura, a sala se aproxima, o título sobe e o menu surge. Esses três movimentos ficam fora do `gsap.context` da abertura (`arrive`, em `src/components/intro/Intro.tsx`): dentro dele o GSAP não encontra os alvos e nada se move.
- O detector do Impeccable acusa pouco contraste no botão "Pular abertura". É leitura errada: ele compara com o fundo do documento, e o botão só aparece sobre a chapa escura (10,9:1 medidos na tela).
- Restam dois avisos no `npm audit` (vite e esbuild). Os dois só servem ao build da Âncora Line, não vão para o contêiner, e a correção troca o Vite por uma versão incompatível.
- A página da Âncora Line não fez parte do redesenho e mantém o build próprio em Vite.

## Pendências fora do código

1. Pedir a indexação de `/contato` e `/portal-cliente` no Search Console: a cota do dia acabou nas outras nove. As duas já estão no sitemap.
2. Na Meta, antes de anunciar: ligar o conjunto de dados "Site Serratech" à conta de anúncios, que já foi criada. O domínio `serratech.tec.br` foi verificado em 29/12/2026, por um registro TXT na Cloudflare que não deve ser apagado.
3. Revisão de Cloudflare e Traefik marcada para 20/12, sem registro de que foi feita.
4. Decidir o destino dos arquivos antigos de `public/` que o site novo não usa (fontes, fotos de banco de imagem e capturas antigas).
5. A Cloudflare acrescenta ao `robots.txt` bloqueios para robôs de IA, entre eles o da Meta AI. O Junior decidiu deixar assim. Google e prévias do Facebook, do WhatsApp e do LinkedIn não são afetados.
6. As páginas de planos continuam no ar nos domínios dos próprios produtos, e a Âncora Line mantém os pacotes dela. Este projeto só deixou de apontar para elas.

## Material local

`public/imgs/`, `.agents/`, `output/` e `skills-lock.json` são materiais do Junior, fora do Git. Não apagar nem incluir em commit.
