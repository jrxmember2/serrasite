---
name: Serratech, site institucional
description: Uma sala de data center em três estados. Marinha, branco e aço claro, com teal só como sinal.
colors:
  white: "#ffffff"
  ice: "#f3f6f8"
  steel: "#dfe7ee"
  line: "#cfd9e4"
  ink: "#0e2a57"
  slate: "#465878"
  navy: "#0b2146"
  night: "#061329"
  mist: "#b9c8de"
  wire: "#28426d"
  teal: "#00b8ac"
  teal-deep: "#00736c"
  terra: "#793a35"
  panel-line: "#62749a"
  panel-focus: "#10305f"
  panel-error: "#f6b3a4"
typography:
  display:
    fontFamily: "Libre Franklin, Franklin Gothic Medium, Arial Narrow, sans-serif"
    fontSize: "clamp(2.875rem, 0.9rem + 7.5vw, 8rem)"
    fontWeight: 600
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  page:
    fontFamily: "Libre Franklin, Franklin Gothic Medium, Arial Narrow, sans-serif"
    fontSize: "clamp(2.5rem, 1.25rem + 5vw, 5.25rem)"
    fontWeight: 600
    lineHeight: 0.96
    letterSpacing: "-0.033em"
  title:
    fontFamily: "Libre Franklin, Franklin Gothic Medium, Arial Narrow, sans-serif"
    fontSize: "clamp(2.125rem, 1.4rem + 2.9vw, 3.75rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.03em"
  heading:
    fontFamily: "Libre Franklin, Franklin Gothic Medium, Arial Narrow, sans-serif"
    fontSize: "clamp(1.5rem, 1.25rem + 1vw, 2rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  sub:
    fontFamily: "Libre Franklin, Franklin Gothic Medium, Arial Narrow, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.012em"
  lead:
    fontFamily: "B612, Segoe UI, Tahoma, sans-serif"
    fontSize: "clamp(1.0625rem, 0.98rem + 0.32vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "B612, Segoe UI, Tahoma, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.62
  note:
    fontFamily: "B612, Segoe UI, Tahoma, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  control: "0.5rem"
  screen: "0.75rem"
spacing:
  column-gap: "2rem"
  gutter: "clamp(1.25rem, 4.2vw, 4rem)"
  section: "clamp(4.5rem, 3rem + 6vw, 8.5rem)"
  header: "4.5rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.control}"
    padding: "0.625rem 1.25rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.night}"
  button-secondary:
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.625rem 1.25rem"
    height: "3rem"
  button-on-dark:
    backgroundColor: "{colors.white}"
    textColor: "{colors.night}"
    rounded: "{rounded.control}"
    padding: "0.625rem 1.25rem"
    height: "3rem"
  menu-card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.screen}"
    padding: "0.875rem 1rem"
  menu-card-hover:
    backgroundColor: "{colors.ice}"
  product-screen:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.screen}"
  field:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.white}"
    typography: "{typography.lead}"
    padding: "0.875rem 1.25rem 0.5rem"
    height: "2.75rem"
  field-focus:
    backgroundColor: "{colors.panel-focus}"
  topic-list:
    backgroundColor: "{colors.night}"
    textColor: "{colors.white}"
    padding: "0.75rem"
  topic-option-hover:
    backgroundColor: "{colors.panel-focus}"
    rounded: "{rounded.control}"
    height: "2.25rem"
  consent-bar:
    backgroundColor: "{colors.night}"
    textColor: "{colors.mist}"
    typography: "{typography.note}"
    padding: "1rem 0"
  consent-switch:
    backgroundColor: "{colors.night}"
    rounded: "{rounded.control}"
    width: "3rem"
    height: "1.75rem"
  consent-switch-on:
    backgroundColor: "{colors.teal}"
---

# Design System: Serratech, site institucional

## Overview

**Creative North Star: "A sala e o projeto dela"**

O site é uma sala de data center vista em três estados: acesa, em desenho técnico e em uso. A mesma câmera serve ao render, ao desenho e à cena ao vivo, então uma imagem vira a outra no lugar. É uma empresa de engenharia mostrando onde trabalha e como projeta, antes de mostrar o que vende.

A página fala baixo e escreve grande. Títulos grandes e curtos, em seminegrito, texto de painel técnico, fios finos no lugar de cartões e muito ar entre um assunto e outro. O tom é de quem opera sistema crítico: direto, específico, com humor quando algo dá errado, como na 404.

**Key Characteristics:**
- Uma cena em tela cheia por capítulo, com o texto por cima dela e a rolagem sempre livre.
- Marinha profunda e branco. O teal aparece em pontos, traços e estados.
- Título grande em seminegrito contra corpo de painel de aeronave.
- Listas em linhas, como ficha técnica, em vez de mosaico de cartões.
- Telas reais de produto em tamanho legível.

## Colors

Uma família de azuis frios tirada do logotipo da Serratech, com dois sinais: o teal dela e o marrom da ÂncoraHUB.

### Primary
- **Marinha do logotipo** (`ink`): texto, botão principal e anel de foco em fundo claro. 14:1 sobre branco.
- **Marinha de superfície** (`navy`): blocos escuros de conteúdo e fechamentos de página.
- **Noite** (`night`): abertura, rodapé, 404 e o fundo do documento.

### Secondary
- **Teal de sinal** (`teal`): estado ativo, progresso, sublinhado de link, anel de foco em fundo escuro e o botão sob o ponteiro. Nunca é texto em fundo claro.
- **Teal de leitura** (`teal-deep`): o teal quando precisa ser lido em fundo claro, a 5,3:1.

### Tertiary
- **Terra da ÂncoraHUB** (`terra`): o nó e a etiqueta do produto que ainda não foi lançado.

### Neutral
- **Gelo** (`ice`): seções claras alternadas e fundo do desenho técnico.
- **Aço claro** (`steel`): base do céu da ÂncoraHUB e apoio de miniaturas.
- **Fio claro** (`line`) e **fio escuro** (`wire`): divisórias em cada superfície.
- **Ardósia** (`slate`): texto secundário em fundo claro. 6,6:1 sobre `ice`.
- **Névoa** (`mist`): texto secundário em fundo escuro. 9,4:1 sobre `navy` e 10,9:1 sobre `night`.
- **Fio de painel** (`panel-line`): divisórias e contornos do painel de contato e do aviso de cookies, com 3:1 sobre marinha.
- **Erro de painel** (`panel-error`): LED e mensagem de campo com problema em fundo escuro.

### Named Rules
**The Signal Rule.** Teal só marca estado ou ação. Se ele não responde a "o que está ativo aqui?", sai.

**The Unreleased Node Rule.** Terra na interface quer dizer uma coisa: este produto ainda não está disponível.

**The Sky Rule.** O nome gigante em branco só fica sobre o degradê de céu (`--sky`), que garante 3:1 no terço de cima. Abaixo da metade dele o texto é marinho.

## Typography

**Display Font:** Libre Franklin (com Franklin Gothic Medium e Arial Narrow)
**Body Font:** B612 (com Segoe UI e Tahoma)

**Character:** Libre Franklin é da mesma família do logotipo e entra em seminegrito, apertada. B612 foi desenhada para painéis de aeronave e segura o texto técnico pequeno, com algarismos tabulares em todo o site.

### Hierarchy
- **Display** (600, `clamp(2.875rem, 0.9rem + 7.5vw, 8rem)`, 0.9): só a abertura da home.
- **Page** (600, `clamp(2.5rem, 1.25rem + 5vw, 5.25rem)`, 0.96): título das páginas internas.
- **Title** (600, `clamp(2.125rem, 1.4rem + 2.9vw, 3.75rem)`, 1): título de seção.
- **Heading** (600, `clamp(1.5rem, 1.25rem + 1vw, 2rem)`, 1.1): produto, painel e bloco dentro da seção.
- **Sub** (600, 1.25rem, 1.25): nome de cada linha das listas.
- **Lead** (400, até 1.25rem, 1.55): parágrafo que acompanha o título, com 26 a 40rem de largura.
- **Body** (400, 1rem, 1.62): texto corrido, com no máximo 37rem nas políticas.
- **Note** (400, 0.875rem, 1.5): apoio, estado e rodapé.

### Named Rules
**The Two Weights Rule.** Só existem dois pesos de destaque: `--weight-title` (600) para títulos e nomes, `--weight-label` (560) para botões, abas e rótulos. O texto corrido fica em 400. O destaque vem do tamanho, não de mais negrito.

**The Name-as-Billboard Rule.** Nas páginas de produto e na da ÂncoraHUB o nome ocupa a largura inteira do conteúdo, e a tela real ou a âncora passa por cima dele. O título da página vem logo abaixo, em `heading`, e diz o que o produto é com as palavras de quem procura. O nome gigante é cartaz; quem conta para o leitor de tela e para o buscador é o título.

**The Sentence Case Rule.** Títulos em frase comum, com ponto final quando são frase. Não há linha de apoio em maiúsculas acima do título.

## Layout

Uma única grade de 12 colunas (`.cols`) a partir de 64rem, com 2rem entre colunas, dentro de `.wrap`: 100% menos duas margens (`gutter`), com teto de 86rem. Cada bloco de dois lados declara em `--a` quantas colunas o primeiro ocupa: 5 para título com lista, 7 para título com texto, 4 na abertura de produto, 3 no painel de telas. Listas herdam a grade por `subgrid`, com 3 colunas para o nome e o resto para o texto. Abaixo de 64rem tudo vira uma coluna.

O tamanho base do documento é `clamp(100%, 0.82rem + 0.2vw, 125%)`. No monitor ultralargo a página cresce inteira, sem esticar linha de texto. Os cortes são 40, 48, 64 e 80rem, e 22.5rem para telas de 320 px. Abaixo de 34rem de altura (celular deitado) o título das aberturas cai para 3rem e os botões cabem na primeira tela. A cena em tela cheia sempre cobre a janela descontado o cabeçalho.

O respiro vertical entre seções é `section`. Blocos relacionados ficam a 1 ou 1.5rem; a separação entre assuntos vem da troca de superfície (branco, gelo, marinha, noite), nunca de linha decorativa.

## Elevation & Depth

O sistema é plano. A profundidade vem da cena em perspectiva, da troca de superfície e do que passa por cima do quê: a tela real sobre o nome do produto, a âncora sobre a palavra gigante, o texto sobre a sala parada.

### Shadow Vocabulary
- **Painel do menu** (`box-shadow: 0 1px 0 var(--color-line), 0 28px 48px -28px rgb(6 19 41 / 0.32)`): cobre a página enquanto está aberto.
- **Lista de assuntos** (`box-shadow: 0 1.5rem 3rem rgb(2 8 20 / 0.55)`): cobre o painel de contato enquanto está aberta.

### Named Rules
**The Flat Sheet Rule.** Sombra é só do que abre por cima da página e some depois. Cartões, botões e telas não têm. Contorno de 1px ou troca de superfície fazem a separação.

## Shapes

Dois raios: 0.5rem para o que se aperta ou preenche, 0.75rem para telas, cartões do menu e painéis. A barra de etapas, o carimbo do desenho técnico e o painel de contato têm canto reto, como no objeto que imitam. O círculo é reservado aos nós da âncora, aos pontos de estado e ao mostrador da abertura.

Fios têm 1px. Traços de 2px são teal e indicam progresso ou seleção.

## Components

### Buttons
Firmes e curtos: um verbo e um objeto.
- **Shape:** canto de 0.5rem, altura mínima de 3rem, texto em Libre Franklin 560.
- **Primary:** marinha com texto branco; em fundo escuro inverte para branco com texto noite.
- **Hover / Focus:** o fundo vira teal com texto noite, e o ícone anda 3px na direção da ação. O clique reduz a 0.98. Foco com anel de 3px afastado 3px.
- **Secondary:** transparente com contorno. No máximo dois botões por abertura.

### Links
Sublinhado de 1px a 42% da cor do texto, que vira 2px em teal sob o ponteiro. Alvo de 44px. Seta para página interna, seta diagonal para endereço externo.

### Cards / Containers
- **Menu:** contorno de 1px, canto de 0.75rem, miniatura de 3.5rem com recorte do desenho técnico ou com o nó do produto. O ponteiro troca o fundo para gelo.
- **Tela de produto** (`.screen`): captura real, contorno de 1px a 16% de marinha. No celular entra ampliada pelo canto de cima, à esquerda ou, com `crop: 'right'`, à direita.
- **Linhas** (`.rows`): nome à esquerda, texto à direita, fio em cima e fio de fechamento. É o padrão para listar qualquer coisa.

### Painel de contato (assinatura)
O formulário é um painel de instrumentos em marinha: células coladas, divididas por fio, e a prévia da mensagem ao lado. Não há caixas brancas nem cartões.
- **Célula:** rótulo sempre visível em cima, campo sem contorno próprio, um LED no canto. Vazio, teal quando preenchido, coral quando tem problema.
- **Assunto:** lista suspensa em três grupos, em noite, presa à borda da célula e com um LED por opção. No celular e em navegador sem `appearance: base-select`, é a lista nativa. Nunca uma grade de botões.
- **Mira:** quatro cantos teal que apontam o próximo campo que falta. Com o foco no campo, os cantos fecham em moldura de 2px.
- **Visor:** mostra a mensagem enquanto é escrita. "Enviar mensagem" manda pelo próprio site, com uma linha teal correndo no topo, e o visor vira recibo: "Mensagem enviada", a hora e para onde vai a resposta. O WhatsApp é a segunda opção, em link.
- **Verificação:** a caixa da Cloudflare ocupa a largura da coluna, acima do botão, e só aparece quando ela pede um clique.
- **Erro:** diz o que falta junto ao campo e leva o foco ao primeiro. Se o envio falha, o texto fica, o motivo aparece junto do botão e o WhatsApp leva a mensagem pronta.

### Portas de acesso (assinatura)
Cada produto com login é uma faixa da largura da tela: o nome em tamanho gigante, "Entrar", o endereço oficial e a tela de verdade. No computador só uma fica acesa por vez, a que está sob o ponteiro ou com o foco. No toque, todas ficam acesas.

### Navigation
Barra branca fixa com logotipo à esquerda e três grupos: Sob medida, ÂncoraHUB e Empresa. O painel é a continuação da barra: abre sob ela, muda de altura e troca o conteúdo no lugar quando o ponteiro ou o teclado vai para outro grupo. No celular, um diálogo em tela cheia com grupos que se abrem um de cada vez.

### Sala (assinatura)
Imagem 16:9 fixa atrás dos capítulos, com três versões da mesma câmera: `corredor` (render), `projeto` (desenho técnico) e a cena ao vivo em computador com mouse. Veja `src/components/home/Room.tsx` e `scripts/cena`.

### Seletor da ÂncoraHUB (assinatura)
O logotipo original em tamanho grande. Cada nó é uma aba, o anel de seleção corre de um nó a outro e o painel ao lado mostra a tela, o estado e as ações do produto.

### Barra de estágios
Três trechos fixos no rodapé da home, com traço de 2px que se preenche conforme a rolagem. Cada um salta para o capítulo e some depois da ÂncoraHUB.

### Aviso de cookies
Ocupa o lugar da barra de estágios até a pessoa responder: mesma chapa em noite, da largura da tela, com o conteúdo alinhado ao cabeçalho. O texto é curto e comum: diz que o site usa cookies e coleta alguns dados, sem citar fornecedor, que fica na política. São duas respostas do mesmo peso, "Recusar" e "Aceitar", as duas em botão secundário. As opções abrem na própria barra, em células de marinha com chave liga e desliga; a chave acende em teal. Não escurece a página, não prende o foco e entra só depois da abertura. Na home, o texto da abertura sobe para os botões continuarem à vista.

### Fechamento da home
A escala se inverte: o título da seção usa o tamanho de subtítulo e as duas formas de trabalho aparecem no tamanho de título, uma por linha, com fio entre elas. O botão vem no fim da leitura, alinhado à coluna dos nomes. É a única seção com essa composição.

### Perguntas e respostas
As mesmas linhas das outras listas, sempre abertas, antes do fechamento da página. Nada de acordeão: a resposta curta já está à vista. O link ao lado do título leva a uma página irmã.

### Abertura
O mostrador acende, o logotipo se preenche e a folha branca recolhe até virar o cabeçalho. Enquanto ela recolhe, a sala se aproxima, o título sobe e o menu surge. Esses três movimentos ficam fora do contexto do GSAP da abertura (`arrive` em `src/components/intro/Intro.tsx`).

### Cartão de compartilhamento
Faixa branca com o logotipo e, abaixo, a sala ou o nome gigante com a tela do produto. Um por página de produto, gerado por `npm run cartoes`.

### Robô da 404
Ilustração 3D própria em camadas, com visor de LEDs ao vivo, mola que balança e luz de faísca somada à cena. Só se move na chegada e quando a pessoa pede. A fala dele leva a uma página que existe.

## Do's and Don'ts

### Do:
- **Do** começar uma seção nova pela grade de 12 colunas e escolher `--a` entre os valores já usados.
- **Do** mostrar a tela real do produto antes de descrevê-lo.
- **Do** dizer no texto alternativo que a sala e o robô são ilustração 3D.
- **Do** deixar tudo visível e utilizável com movimento reduzido e sem JavaScript.
- **Do** manter 44px de alvo de toque e 4,5:1 de contraste em texto.
- **Do** tocar animação automática uma vez só, com botão para pular.
- **Do** abrir a página já no lugar certo ao voltar e avançar. Rolagem suave é só para link dentro da página.

### Don't:
- **Don't** redesenhar os logotipos. Em fundo escuro, use a placa branca ou o arquivo claro.
- **Don't** usar teal como texto em fundo claro nem como brilho decorativo.
- **Don't** usar negrito acima de 600.
- **Don't** montar mosaico de cartões iguais: use linhas.
- **Don't** pôr legenda embaixo de imagem nem linha de apoio em maiúsculas acima de título.
- **Don't** publicar número além de +30 condomínios implantados e +5.000 unidades atendidas, nem prazo, SLA ou certificação sem prova.
- **Don't** escrever "revolucionário", "próxima geração" ou frase parecida.
