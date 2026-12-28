import { PolicyDocument } from '@/components/page/PolicyDocument';
import { privacyPolicy } from '@/content/legal';
import { pageMetadata } from '@/content/seo';

export const metadata = pageMetadata('/legal/politica-de-privacidade');

export default function PrivacyPolicyPage() {
  return <PolicyDocument policy={privacyPolicy} related={{ label: 'Política de Cookies', href: '/legal/politica-de-cookies' }} />;
}
