import Image from 'next/image';
import Link from 'next/link';
import { ViewTransition } from 'react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import type { Product } from '../domain/schemas';
import { Price } from './price';

type HeadingLevel = 'h2' | 'h3';

function ProductCard({
  product,
  locale,
  dict,
  Title,
}: {
  product: Product;
  locale: Locale;
  dict: Dictionary;
  Title: HeadingLevel;
}) {
  const image = product.images[0];
  const onSale = product.compare_at_price !== null && product.compare_at_price > product.price;

  return (
    <ViewTransition
      name={`product-${product.id}`}
      share="product-move"
      enter="vt-in"
      exit="vt-out"
      default="none"
    >
      <li>
        <Link
          href={`/${locale}/shop/${product.slug}`}
          className="group block transition-transform duration-200 hover:-translate-y-1 motion-reduce:hover:translate-y-0"
        >
          <div className="bg-surface shadow-product rounded-card relative aspect-square overflow-hidden p-[clamp(12px,2vw,20px)]">
            {image ? (
              // shortcut: unoptimized until the image host is known, then add remotePatterns and drop this.
              <div className="relative size-full">
                <Image
                  src={image.url}
                  alt={image.alt ?? product.name}
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="object-contain transition-transform duration-200 group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                />
              </div>
            ) : (
              <span className="text-muted flex h-full items-center justify-center text-sm">
                {dict.shop.no_image}
              </span>
            )}
            {onSale && (
              <span className="bg-foreground text-deep absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-bold">
                {dict.shop.sale}
              </span>
            )}
          </div>
          <div className="mt-3 space-y-1 px-1">
            {product.brand && <p className="text-sm tracking-wide uppercase">{product.brand.name}</p>}
            <Title className="font-display font-bold underline-offset-4 group-hover:underline">
              {product.name}
            </Title>
            <Price amount={product.price} compareAt={product.compare_at_price} locale={locale} />
          </div>
        </Link>
      </li>
    </ViewTransition>
  );
}

// Pass headingLevel="h2" when the grid sits directly under the page h1 (the shop listing).
export function ProductGrid({
  products,
  locale,
  dict,
  headingLevel = 'h3',
}: {
  products: Product[];
  locale: Locale;
  dict: Dictionary;
  headingLevel?: HeadingLevel;
}) {
  return (
    <ul className="grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} locale={locale} dict={dict} Title={headingLevel} />
      ))}
    </ul>
  );
}
