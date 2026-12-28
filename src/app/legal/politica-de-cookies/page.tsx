import { PolicyDocument } from '@/components/page/PolicyDocument';
import { cookiePolicy } from '@/content/cookies';
import { pageMetadata } from '@/content/seo';

export const metadata = pageMetadata('/legal/politica-de-cookies');

export default function CookiePolicyPage() {
  return <PolicyDocument policy={cookiePolicy} related={{ label: 'Política de Privacidade', href: '/legal/politica-de-privacidade' }} />;
}
