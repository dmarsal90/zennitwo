import Image from 'next/image';
import Link from 'next/link';
import type { Collection } from '@/features/catalog';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';

export function Collections({
  collections,
  locale,
  dict,
}: {
  collections: Collection[];
  locale: Locale;
  dict: Dictionary;
}) {
  if (collections.length === 0) return null;

  return (
    <section id="collections" className="scroll-mt-24">
      <h2 className="font-display tracking-display text-3xl font-extrabold md:text-5xl">
        {dict.collections.title}
      </h2>
      <ul className="mt-6 grid gap-x-3.5 gap-y-8 sm:grid-cols-2 sm:gap-x-5 lg:grid-cols-3 lg:gap-x-6">
        {collections.map((collection) => (
          <li key={collection.id}>
            <Link
              href={`/${locale}/collections/${collection.slug}`}
              className="group block transition-transform duration-200 hover:-translate-y-1 motion-reduce:hover:translate-y-0"
            >
              <div className="bg-surface shadow-product rounded-card relative aspect-[4/3] overflow-hidden p-[clamp(12px,2vw,20px)]">
                {collection.image && (
                  <div className="relative size-full">
                    {/* shortcut: unoptimized until the image host is known, then add remotePatterns and drop this. */}
                    <Image
                      src={collection.image}
                      alt=""
                      fill
                      unoptimized
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-contain transition-transform duration-200 group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                    />
                  </div>
                )}
              </div>
              <div className="mt-3 space-y-1 px-1">
                <h3 className="font-display text-xl font-bold underline-offset-4 group-hover:underline">
                  {collection.name}
                </h3>
                {collection.description && <p className="text-muted">{collection.description}</p>}
                {collection.products_count !== undefined && (
                  <p className="text-sm font-semibold">
                    {dict.collections[
                      `items_${new Intl.PluralRules(locale).select(collection.products_count) === 'one' ? 'one' : 'other'}`
                    ].replace('{count}', String(collection.products_count))}
                  </p>
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
