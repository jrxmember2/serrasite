import type { Metadata } from 'next';
import { Missing } from '@/components/missing/Missing';

export const metadata: Metadata = {
  title: 'Página não encontrada | Serratech',
  description: 'O endereço que você acessou não existe no site da Serratech.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <Missing />;
}
