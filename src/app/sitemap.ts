import type { MetadataRoute } from 'next';
import { getAllProducts, getCollections } from '@/features/catalog';
import { env } from '@/lib/env';
import { sitemapEntries } from '@/lib/seo';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, collections] = await Promise.all([getAllProducts(), getCollections()]);
  return sitemapEntries(new URL(env.NEXT_PUBLIC_SITE_URL).origin, [
    '',
    '/shop',
    ...products.map((product) => `/shop/${product.slug}`),
    ...collections.map((collection) => `/collections/${collection.slug}`),
  ]);
}
