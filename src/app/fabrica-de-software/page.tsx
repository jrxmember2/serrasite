import { Button, TextLink } from '@/components/Button';
import { JsonLd } from '@/components/JsonLd';
import { Closing, Rows, SceneHero } from '@/components/page/Blocks';
import { factoryCapabilities, factoryModels, factoryPitch, factoryProcess } from '@/content/factory';
import { factoryFaq } from '@/content/faq';
import { factorySchema, pageSchema } from '@/content/schema';
import { pageMetadata } from '@/content/seo';
import { contactHref } from '@/content/site';

export const metadata = pageMetadata('/fabrica-de-software');

export default function SoftwareFactoryPage() {
  return (
    <main id="conteudo" className="page" tabIndex={-1}>
      <JsonLd data={pageSchema('/fabrica-de-software', { main: factorySchema, faq: factoryFaq })} />
      <SceneHero view="projeto" title="Fábrica de software, da ideia à operação." lead={factoryPitch}>
        <Button href={contactHref('Fábrica de software')}>Solicitar orçamento</Button>
        <Button href="#etapas" kind="secondary" icon="down">
          Ver as etapas
        </Button>
      </SceneHero>
      <Rows
        title="Sete tipos de projeto que entregamos."
        lead="Se a sua operação depende de planilha compartilhada, retrabalho manual ou de um sistema que ninguém mais mantém, algum destes resolve."
        items={factoryCapabilities}
      />
      <Rows
        id="etapas"
        tone="navy"
        ordered
        title="Do problema ao sistema no ar."
        lead="Sete etapas na ordem em que acontecem. Você sabe onde o projeto está e o que vem a seguir."
        items={factoryProcess}
      />
      <Rows
        title="Duas formas de contratar."
        lead="O diagnóstico define o formato: um projeto com objetivo claro ou cuidado contínuo com o sistema que você já usa."
        items={factoryModels}
      />
      <Rows tone="ice" title="Perguntas antes de começar um projeto." items={factoryFaq}>
        <TextLink href="/ancora">Ver os produtos prontos</TextLink>
      </Rows>
      <Closing
        title="Traga o desafio. Vamos construir."
        text="Começamos pela sua operação. Depois, desenhamos o escopo, as prioridades e o caminho até a entrega."
      >
        <Button href={contactHref('Fábrica de software')}>Falar sobre o projeto</Button>
      </Closing>
    </main>
  );
}
