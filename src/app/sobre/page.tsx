import { Button } from '@/components/Button';
import { JsonLd } from '@/components/JsonLd';
import { Closing, Rows, SceneHero } from '@/components/page/Blocks';
import { expertise } from '@/content/factory';
import { pageSchema } from '@/content/schema';
import { pageMetadata } from '@/content/seo';
import { contactHref } from '@/content/site';

export const metadata = pageMetadata('/sobre');

export default function AboutPage() {
  return (
    <main id="conteudo" className="page" tabIndex={-1}>
      <JsonLd data={pageSchema('/sobre', { type: 'AboutPage' })} />
      <SceneHero
        view="corredor"
        title="Experiência em operações que exigem mais."
        lead="Somos uma fábrica de software de Vitória, no Espírito Santo, e a criadora do ÂncoraHUB. Reunimos experiência em data centers, operações críticas e desenvolvimento em multinacionais."
      >
        <Button href={contactHref()}>Conte seu projeto</Button>
        <Button href="/ancora" kind="secondary">
          Ver os produtos
        </Button>
      </SceneHero>

      <section className="block" data-tone="white" aria-labelledby="tempo-titulo">
        <div className="wrap cols story">
          <div className="story-copy">
            <h2 id="tempo-titulo">Tempo é espaço para crescer.</h2>
            <p>
              Quando o fluxo de trabalho melhora, a equipe pode fazer mais do que responder às demandas do dia. Pode cuidar
              dos clientes, encontrar oportunidades e construir o próximo passo do negócio.
            </p>
            <p>
              É para isso que desenvolvemos. Transformamos a experiência de quem já operou em ambientes exigentes em
              software, automação e infraestrutura.
            </p>
          </div>
          {/* TODO: asset real da equipe
              Slot da foto da equipe da Serratech (4:5, 1200 x 1500 px). Troque o src e o alt.
              Enquanto ela não chega, entra um detalhe da ilustração 3D da sala, identificado no alt. */}
          <div className="story-image">
            <img src="/media/sala/recorte-rack-aceso.webp" alt="Ilustração 3D: detalhe de um rack com luzes de estado acesas" width={960} height={1200} loading="lazy" />
          </div>
        </div>
      </section>

      <Rows
        tone="ice"
        title="Quem já viveu o desafio constrói diferente."
        lead="As nossas escolhas técnicas vêm de uma carreira em tecnologia e de experiência em ambientes críticos."
        items={expertise}
      />

      <Closing
        title="Atendemos empresas de qualquer área."
        text="Se o trabalho da sua equipe depende de informação, dá para melhorar com um sistema sob medida, uma integração ou um dos nossos produtos. A gestão de condomínios é uma das áreas em que já atuamos, com o SindÂncora."
      >
        <Button href={contactHref()}>Conte seu projeto</Button>
      </Closing>
    </main>
  );
}
