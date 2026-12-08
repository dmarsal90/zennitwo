import { getAllProducts, getCollections } from '@/features/catalog';
import { defaultLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { env } from '@/lib/env';
import { llmsTxt } from '@/lib/seo';

export async function GET() {
  const [dict, products, collections] = await Promise.all([
    getDictionary(defaultLocale),
    getAllProducts(),
    getCollections(),
  ]);
  const text = llmsTxt(
    new URL(env.NEXT_PUBLIC_SITE_URL).origin,
    { name: dict.meta.title, description: dict.meta.description },
    [
      {
        title: dict.shop.title,
        entries: products.map((p) => ({
          name: p.name,
          path: `/shop/${p.slug}`,
          summary: p.short_description ?? p.description,
        })),
      },
      {
        title: dict.collections.title,
        entries: collections.map((c) => ({
          name: c.name,
          path: `/collections/${c.slug}`,
          summary: c.description,
        })),
      },
    ],
  );
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
