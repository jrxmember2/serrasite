import type { MetadataRoute } from 'next';
import { indexablePaths, seoByPath } from '@/content/seo';
import { siteConfig } from '@/content/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePaths.map((path) => ({ url: new URL(path, siteConfig.siteUrl).toString(), lastModified: seoByPath[path].updated }));
}
