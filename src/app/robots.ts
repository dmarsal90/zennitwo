import type { MetadataRoute } from 'next';
import { env } from '@/lib/env';

// Private pages stay crawlable on purpose: a blocked crawler never reads their noindex.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', env.NEXT_PUBLIC_SITE_URL).href,
  };
}
