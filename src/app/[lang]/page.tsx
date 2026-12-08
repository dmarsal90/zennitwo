import type { Metadata } from 'next';
import Link from 'next/link';
import { lang } from 'next/root-params';
import { notFound } from 'next/navigation';
import { getCollections, getProductPage, ProductGrid } from '@/features/catalog';
import { Collections, Hero } from '@/features/home';
import { JsonLd } from '@/components/json-ld';
import { defaultLocale, hasLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { env } from '@/lib/env';

const openGraphLocale = {
  en: 'en_US',
  es: 'es_ES',
  it: 'it_IT',
  de: 'de_DE',
  pt: 'pt_PT',
  fr: 'fr_FR',
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await lang();
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  return {
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}`])),
        'x-default': `/${defaultLocale}`,
      },
    },
    openGraph: {
      type: 'website',
      siteName: dict.meta.title,
      title: dict.meta.title,
      description: dict.meta.description,
      url: `/${locale}`,
      locale: openGraphLocale[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => openGraphLocale[l]),
    },
    twitter: { card: 'summary_large_image', title: dict.meta.title, description: dict.meta.description },
  };
}

export default async function HomePage() {
  const locale = await lang();
  if (!hasLocale(locale)) notFound();
  const [dict, collections, latest] = await Promise.all([
    getDictionary(locale),
    getCollections(),
    getProductPage({ color: [], size: [], onSale: false, sort: 'newest', page: 1 }),
  ]);

  const site = new URL(env.NEXT_PUBLIC_SITE_URL).origin;
  const url = `${site}/${locale}`;

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              '@id': `${site}/#organization`,
              name: dict.meta.title,
              url: site,
              logo: `${site}/apple-icon.png`,
            },
            {
              '@type': 'WebSite',
              '@id': `${url}#website`,
              name: dict.meta.title,
              url,
              inLanguage: locale,
              publisher: { '@id': `${site}/#organization` },
            },
          ],
        }}
      />
      <div className="space-y-12 md:space-y-16">
        <Hero locale={locale} dict={dict} />
        {latest && latest.data.length > 0 && (
          <section aria-labelledby="latest-drop">
            <div className="mb-6 flex items-end justify-between gap-4 md:mb-8">
              <h2
                id="latest-drop"
                className="font-display tracking-display text-3xl font-extrabold md:text-5xl"
              >
                {dict.home.latest}
              </h2>
              <Link
                href={`/${locale}/shop`}
                className="font-display rounded-control inline-flex min-h-11 shrink-0 items-center gap-2 font-bold underline-offset-4 hover:underline"
              >
                {dict.home.view_all}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                  className="size-5"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
            </div>
            <ProductGrid products={latest.data.slice(0, 4)} locale={locale} dict={dict} />
          </section>
        )}
        <Collections collections={collections} locale={locale} dict={dict} />
      </div>
    </>
  );
}
