import { PolicyDocument } from '@/components/page/PolicyDocument';
import { rebecaAppPolicy } from '@/content/legalRebecaApp';
import { pageMetadata } from '@/content/seo';

// URL informada na ficha do app na Google Play: não renomear enquanto ele estiver publicado.
export const metadata = pageMetadata('/legal/rebeca-medina-advocacia/politica-de-privacidade');

export default function RebecaAppPrivacyPage() {
  return <PolicyDocument policy={rebecaAppPolicy} />;
}
