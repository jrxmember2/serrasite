import { Button, TextLink } from '@/components/Button';
import { JsonLd } from '@/components/JsonLd';
import { Closing, ProductHero, Rows } from '@/components/page/Blocks';
import { signFaq } from '@/content/faq';
import { products } from '@/content/products';
import { pageSchema, serviceSchema } from '@/content/schema';
import { pageMetadata } from '@/content/seo';
import { contactHref } from '@/content/site';

export const metadata = pageMetadata('/ancorasign');
const product = products.ancorasign;

const steps = [
  { title: 'Envie sem perder o fio', text: 'Crie documentos, convide signatários e acompanhe cada etapa em uma visão que mostra o próximo passo.' },
  { title: 'Evidência em cada página', text: 'Auditoria, certificado, hash SHA-256, QR Code e link público formam uma trilha que continua depois da assinatura.' },
  { title: 'A assinatura vai até a pessoa', text: 'Convites, códigos de confirmação e vias assinadas chegam pelo WhatsApp do ÂncoraHUB quando esse canal está habilitado.' },
  { title: 'Pronto para a operação', text: 'Modelos, equipes, permissões, API e integrações acompanham a forma como a sua empresa trabalha.' },
];

export default function AncoraSignPage() {
  return (
    <main id="conteudo" className="page" tabIndex={-1}>
      <JsonLd data={pageSchema('/ancorasign', { main: serviceSchema(product, 'Empresas, administradoras de condomínios e escritórios de advocacia', [product.login!]), faq: signFaq })} />
      <ProductHero product={product} lead="Prepare, envie e acompanhe cada documento até a última assinatura. O histórico e as evidências ficam no mesmo lugar, e o PDF final sai com selo ICP-Brasil.">
        <Button href={contactHref(product.name, 'proposta')}>Pedir uma proposta</Button>
        <Button href={contactHref(product.name, 'apresentacao')} kind="secondary">
          Solicitar uma apresentação
        </Button>
      </ProductHero>
      <Rows
        title="Acompanhe cada etapa do documento."
        lead="Organize quem precisa assinar, acompanhe o envio e reúna o registro de conclusão. O PDF final recebe selo com certificado ICP-Brasil, carimbo de tempo e a trilha de auditoria de cada signatário."
        items={steps}
      >
        <TextLink href="/ancora">Ver os outros produtos</TextLink>
      </Rows>
      <Rows tone="ice" title="Perguntas sobre assinatura eletrônica." items={signFaq}>
        <TextLink href="/app-sindico">Conhecer o sistema para condomínios</TextLink>
      </Rows>
      <Closing title="Quantos documentos a sua equipe assina por mês?" text="Conte o volume e como vocês trabalham hoje. A proposta sai dessa conversa, com o ÂncoraSign sozinho ou junto do SindÂncora.">
        <Button href={contactHref(product.name, 'proposta')}>Pedir uma proposta</Button>
      </Closing>
    </main>
  );
}
