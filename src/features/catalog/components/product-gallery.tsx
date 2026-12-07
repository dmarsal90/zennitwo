import Image from 'next/image';
import type { Dictionary } from '@/i18n/get-dictionary';
import type { Product } from '../domain/schemas';

/** Images stack and scroll natively (snap on small screens); no JavaScript needed. */
export function ProductGallery({ product, dict }: { product: Product; dict: Dictionary }) {
  const images = [...product.images].sort((a, b) => (a.position ?? 0) - (b.position ?? 0));

  if (images.length === 0) {
    return (
      <div className="bg-surface text-muted flex aspect-square items-center justify-center text-sm">
        {dict.shop.no_image}
      </div>
    );
  }

  return (
    <ul className="flex snap-x snap-mandatory gap-3 overflow-x-auto lg:grid lg:grid-cols-2 lg:overflow-visible">
      {images.map((image, index) => (
        <li
          key={image.id}
          className="bg-surface shadow-product relative aspect-square w-[85%] shrink-0 snap-center p-[clamp(10px,2vw,20px)] lg:w-auto first:lg:col-span-2"
        >
          {/* shortcut: unoptimized until the image host is known, then add remotePatterns and drop this. */}
          <div className="relative size-full">
            <Image
              src={image.url}
              alt={image.alt ?? product.name}
              fill
              unoptimized
              priority={index === 0}
              sizes="(min-width: 1024px) 50vw, 85vw"
              className="object-contain"
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
