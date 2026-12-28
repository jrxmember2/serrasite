<!-- impeccable:product-schema 1 -->

# Serratech, site institucional

## Platform

web

## Stack

Next.js (App Router, export estático), React 19, TypeScript, Tailwind CSS v4 (CSS-first), GSAP, Motion e uma cena opcional em React Three Fiber. Definido pelo Junior no pedido do redesenho. O site sai como arquivos estáticos atrás do nginx, com um serviço pequeno em Node só para entregar o formulário por SMTP.

## Users

- Donos e gestores de empresas de qualquer setor que precisam de um sistema sob medida, uma integração ou a evolução de um sistema antigo. A gestão condominial é uma das áreas atendidas, não a única.
- Administradoras de condomínios e síndicos profissionais. Os dois são clientes. Não chamar administradora de parceira: soa como permuta.
- Escritórios de advocacia e equipes de software jurídico (API do MyProcess hoje, ÂncorADV quando for lançado).
- Clientes atuais que procuram a entrada do SindÂncora ou do ÂncoraSign.
- Quem chega pela Google Play para ler uma política de privacidade.

## Product Purpose

Apresentar a Serratech como fábrica de software e criadora do ÂncoraHUB, levar a pessoa ao produto certo e transformar interesse em conversa pelo painel de contato. Preço e condições são combinados nessa conversa.

## Positioning

"Software que devolve tempo." Experiência em data center, varejo de alta demanda e multinacionais aplicada a sistemas sob medida e a produtos próprios que já estão em uso.

## Operating Context

O painel de contato envia pelo próprio site, por SMTP, para a caixa da Serratech, com verificação contra robôs da Cloudflare. Ele nunca abre o programa de e-mail da pessoa e só diz que enviou depois que o servidor de e-mail aceita. O WhatsApp fica como segunda opção. As páginas de login ficam nos domínios de cada produto. Atendimento de segunda a sexta, das 9h às 18h.

## Capabilities and Constraints

- Produtos confirmados: SindÂncora, ÂncoraSign, MyProcess, Âncora Line e ÂncorADV (este em desenvolvimento, sempre com "em breve").
- Duas formas de contratar: projeto definido e evolução do que já existe. Não há oferta de time dedicado.
- O site não publica planos nem preços dos produtos e não aponta para páginas de planos. O caminho é "Pedir uma proposta".
- O SindÂncora é apresentado por reservas, encomendas e documentos. Atendimento pelo WhatsApp não entra na apresentação dele.
- URLs atuais são contrato público e não mudam, em especial `/legal/rebeca-medina-advocacia/politica-de-privacidade`, registrada na Google Play.
- A ambientação de data center é visual: o site não vende hospedagem, hardware nem espaço em data center.
- ÂncoraSign: assinatura eletrônica conforme a MP 2.200-2/2001 e a Lei 14.063/2020. "O PDF final recebe selo com certificado ICP-Brasil", como no site do produto. A assinatura de cada pessoa é eletrônica; o selo ICP-Brasil é do documento concluído.
- Medição e publicidade só carregam depois do sim no aviso de cookies. Aceitar e recusar têm o mesmo peso, e as políticas de privacidade e de cookies prometem isso.
- O site mostra o CNPJ e a cidade (Vitória, ES). Razão social e endereço completo não aparecem.

## Brand Commitments

- Logotipos entram como arquivo, sem redesenho: `public/brand/serratech.svg`, `public/brand/serratech-claro.svg` e `public/brand/ancorahub.png`.
- Marinha e teal vêm da Serratech; o marrom da ÂncoraHUB é acento pontual.
- Referências definidas pelo Junior: Heart Aerospace, Aave, BPCO e Sideways (abertura).
- Evitar: "revolucionário", "próxima geração", brilho roxo ou ciano, mosaico de cartões iguais, métricas e SLAs inventados.

## Evidence on Hand

- Números autorizados: +30 condomínios implantados e +5.000 unidades atendidas. Nenhum outro.
- Telas reais dos produtos em `public/media/products`. As de SindÂncora, ÂncorADV e MyProcess usam dados fictícios e dizem isso.
- Sem foto de data center e sem foto da equipe. A sala é uma ilustração 3D própria (`scripts/cena`), identificada como ilustração no texto alternativo.
- Sem depoimentos, laudos de segurança externos ou certificações para citar.

## Product Principles

1. Mostrar o produto real em tamanho legível antes de descrevê-lo.
2. Só afirmar o que pode ser verificado hoje.
3. Uma ideia por tela, com a rolagem sempre no controle da pessoa.
4. O mesmo caminho para todo público: entender, escolher o produto ou serviço, conversar.

## Accessibility & Inclusion

WCAG 2.2 AA: contraste mínimo de 4,5:1 em texto, navegação completa por teclado, alvos de toque de 44 px, movimento reduzido respeitado sem esconder conteúdo.
