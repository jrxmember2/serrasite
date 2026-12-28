import { hubOrder, products, type ProductId } from './products';

export type MenuItem = {
  name: string;
  context?: string;
  text: string;
  href: string;
  external?: boolean;
  soon?: boolean;
  /** Recorte do desenho técnico que ilustra o item. */
  detail?: 'racks' | 'cabos' | 'corredor' | 'porta' | 'piso' | 'gavetas';
  product?: ProductId;
};
export type MenuGroup = { id: string; label: string; items: MenuItem[] };

export const menu: MenuGroup[] = [
  {
    id: 'sob-medida',
    label: 'Sob medida',
    items: [
      { name: 'Fábrica de software', text: 'Sistemas, portais e aplicativos feitos para a sua rotina.', href: '/fabrica-de-software', detail: 'racks' },
      { name: 'Integração e automação', text: 'Seus sistemas trocando dados sem cópia manual.', href: '/solucoes#automacoes', detail: 'cabos' },
      { name: 'Infraestrutura e segurança', text: 'A experiência de data center por trás dos sistemas.', href: '/#infraestrutura', detail: 'corredor' },
    ],
  },
  {
    id: 'ancorahub',
    label: 'ÂncoraHUB',
    items: [
      ...hubOrder.map((id): MenuItem => {
        const p = products[id];
        return { name: p.name, context: p.context, text: p.short, href: p.href, external: p.external, soon: !p.available, product: id };
      }),
      { name: 'Visão geral', context: 'Todos os produtos', text: 'Como os sistemas se conectam no ÂncoraHUB.', href: '/ancora', product: undefined },
    ],
  },
  {
    id: 'empresa',
    label: 'Empresa',
    items: [
      { name: 'Sobre a Serratech', text: 'De onde vem a nossa experiência e o que nos move.', href: '/sobre', detail: 'porta' },
      { name: 'Para administradoras', text: 'O SindÂncora para quem cuida de vários condomínios.', href: '/app-sindico', detail: 'piso' },
      { name: 'Acesse seu produto', text: 'Entrada para SindÂncora, ÂncoraSign e MyProcess.', href: '/portal-cliente', detail: 'gavetas' },
    ],
  },
];
