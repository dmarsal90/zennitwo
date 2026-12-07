import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { lang } from 'next/root-params';
import { Suspense } from 'react';
import { ProductGrid, getCollectionPage } from '@/features/catalog';
import { defaultLocale, hasLocale, locales, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';

type Props = PageProps<'/[lang]/collections/[slug]'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [locale, { slug }] = await Promise.all([lang(), params]);
  if (!hasLocale(locale)) notFound();
  const page = await getCollectionPage(slug);
  if (!page) notFound();
  const { name, description } = page.collection;
  return {
    title: name,
    description: description ?? undefined,
    alternates: {
      canonical: `/${locale}/collections/${slug}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}/collections/${slug}`])),
        'x-default': `/${defaultLocale}/collections/${slug}`,
      },
    },
    openGraph: {
      type: 'website',
      title: name,
      description: description ?? undefined,
      url: `/${locale}/collections/${slug}`,
    },
  };
}

async function CollectionDetail({ locale, params }: { locale: Locale; params: Props['params'] }) {
  const { slug } = await params;
  const [dict, page] = await Promise.all([getDictionary(locale), getCollectionPage(slug)]);
  if (!page) notFound();
  const { collection, data } = page;

  return (
    <>
      <h1 className="font-display tracking-display text-3xl font-extrabold md:text-5xl">{collection.name}</h1>
      {collection.description && <p className="mt-4 max-w-prose text-lg">{collection.description}</p>}
      <div className="mt-8">
        {data.length === 0 ? (
          <p>{dict.collections.empty}</p>
        ) : (
          <ProductGrid products={data} locale={locale} dict={dict} headingLevel="h2" />
        )}
      </div>
    </>
  );
}

export default async function CollectionPage({ params }: Props) {
  const locale = await lang();
  if (!hasLocale(locale)) notFound();

  // min-h-dvh keeps the footer below the fold while the collection streams in, so it does not jump.
  return (
    <Suspense fallback={<p className="text-muted min-h-dvh">…</p>}>
      <CollectionDetail locale={locale} params={params} />
    </Suspense>
  );
}
