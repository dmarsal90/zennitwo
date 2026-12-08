import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { lang } from 'next/root-params';
import { Suspense } from 'react';
import { JsonLd } from '@/components/json-ld';
import { AddToCartForm, getShopConfig } from '@/features/cart';
import {
  ProductGallery,
  ProductGrid,
  ProductSection,
  ProductSelection,
  ReviewFormSection,
  ReviewsList,
  VariantPicker,
  breadcrumbJsonLd,
  getProduct,
  getRelatedProducts,
  leadPhotoColor,
  productJsonLd,
} from '@/features/catalog';
import { defaultLocale, hasLocale, locales, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { env } from '@/lib/env';
import { formatMoney } from '@/lib/money';

type Props = PageProps<'/[lang]/shop/[slug]'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [locale, { slug }] = await Promise.all([lang(), params]);
  if (!hasLocale(locale)) notFound();
  const product = await getProduct(slug);
  if (!product) notFound();
  const description = product.short_description ?? product.description ?? undefined;
  return {
    title: product.name,
    description,
    alternates: {
      canonical: `/${locale}/shop/${slug}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}/shop/${slug}`])),
        'x-default': `/${defaultLocale}/shop/${slug}`,
      },
    },
    openGraph: {
      type: 'website',
      title: product.name,
      description,
      url: `/${locale}/shop/${slug}`,
      ...(product.images[0] && {
        images: new URL(product.images[0].url, env.NEXT_PUBLIC_API_URL).href,
      }),
    },
  };
}

async function ProductDetail({ locale, params }: { locale: Locale; params: Props['params'] }) {
  const { slug } = await params;
  const [dict, product, related, shop] = await Promise.all([
    getDictionary(locale),
    getProduct(slug),
    getRelatedProducts(slug),
    getShopConfig(),
  ]);
  if (!product) notFound();

  const site = new URL(env.NEXT_PUBLIC_SITE_URL).origin;
  const crumbs = [
    { name: dict.shop.title, url: `${site}/${locale}/shop` },
    ...(product.category
      ? [{ name: product.category.name, url: `${site}/${locale}/shop?category=${product.category.slug}` }]
      : []),
    { name: product.name, url: `${site}/${locale}/shop/${product.slug}` },
  ];

  return (
    <div className="mx-auto max-w-[90rem]">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            productJsonLd(product, {
              site,
              locale,
              currency: env.NEXT_PUBLIC_CURRENCY,
              assetBase: env.NEXT_PUBLIC_API_URL,
            }),
            breadcrumbJsonLd(crumbs),
          ],
        }}
      />
      <nav aria-label={dict.product.breadcrumb} className="mb-6 text-sm">
        <ol className="flex flex-wrap gap-2">
          <li>
            <Link href={`/${locale}/shop`} className="underline underline-offset-4 hover:no-underline">
              {dict.shop.title}
            </Link>
          </li>
          {product.category && (
            <li>
              <span aria-hidden>/ </span>
              <Link
                href={`/${locale}/shop?category=${product.category.slug}`}
                className="underline underline-offset-4 hover:no-underline"
              >
                {product.category.name}
              </Link>
            </li>
          )}
          <li aria-current="page">
            <span aria-hidden>/ </span>
            {product.name}
          </li>
        </ol>
      </nav>

      <ProductSelection variants={product.variants} leadColor={leadPhotoColor(product.images)}>
        <div className="grid gap-[clamp(1.5rem,3vw,2.5rem)] lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <ProductGallery product={product} dict={dict} />
          <div className="bg-surface rounded-panel space-y-6 p-[clamp(1rem,2.5vw,2rem)] lg:sticky lg:top-24 lg:self-start">
            <header className="space-y-2">
              {product.brand && (
                <Link
                  href={`/${locale}/shop?brand=${product.brand.slug}`}
                  className="text-sm tracking-wide uppercase hover:underline"
                >
                  {product.brand.name}
                </Link>
              )}
              <h1 className="font-display tracking-display text-2xl leading-[1.1] font-extrabold uppercase md:text-4xl">
                {product.name}
              </h1>
              {product.short_description && <p>{product.short_description}</p>}
            </header>

            <VariantPicker
              productId={product.id}
              productInStock={!product.track_quantity || product.quantity > 0}
              AddToCart={AddToCartForm}
              variants={product.variants}
              price={product.price}
              compareAt={product.compare_at_price}
              locale={locale}
              dict={dict}
            />

            {product.description && (
              <ProductSection title={dict.product.details}>
                <p className="whitespace-pre-line">{product.description}</p>
              </ProductSection>
            )}
            {product.material && (
              <ProductSection title={dict.product.materials}>
                <p>{product.material}</p>
              </ProductSection>
            )}
            {shop && shop.free_shipping_threshold > 0 && shop.shipping_cost > 0 && (
              <ProductSection title={dict.product.shipping}>
                <p>
                  {dict.product.shipping_free_over.replace(
                    '{amount}',
                    formatMoney(shop.free_shipping_threshold, locale, shop.currency),
                  )}
                </p>
                <p>
                  {dict.product.shipping_cost.replace(
                    '{amount}',
                    formatMoney(shop.shipping_cost, locale, shop.currency),
                  )}
                </p>
              </ProductSection>
            )}
          </div>
        </div>
      </ProductSelection>

      <ReviewsList reviews={product.reviews} locale={locale} dict={dict} />
      <div className="mt-8">
        <Suspense fallback={null}>
          <ReviewFormSection slug={product.slug} locale={locale} dict={dict} />
        </Suspense>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="mt-16">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 id="related-title" className="font-display tracking-display text-3xl font-extrabold">
              {dict.product.related}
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
          <ProductGrid products={related} locale={locale} dict={dict} />
        </section>
      )}
    </div>
  );
}

export default async function ProductPage({ params }: Props) {
  const locale = await lang();
  if (!hasLocale(locale)) notFound();

  // min-h-dvh keeps the footer below the fold while the product streams in, so it does not jump.
  return (
    <Suspense fallback={<p className="text-muted min-h-dvh">…</p>}>
      <ProductDetail locale={locale} params={params} />
    </Suspense>
  );
}
