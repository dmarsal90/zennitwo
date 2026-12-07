'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Dictionary } from '@/i18n/get-dictionary';
import type { Product } from '../domain/schemas';
import { imagesForColor } from '../domain/variants';
import { useSelectedColor } from './product-selection';

/** The photo sits on a neutral tile; with several photos, thumbnails below pick the one shown. */
export function ProductGallery({ product, dict }: { product: Product; dict: Dictionary }) {
  const { color } = useSelectedColor();
  const images = imagesForColor(
    [...product.images].sort((a, b) => (a.position ?? 0) - (b.position ?? 0)),
    color,
  );
  // A new colour starts on its first photo, also when coming back to a colour left on another thumbnail.
  const [pick, setPick] = useState({ color, index: 0 });
  if (pick.color !== color) setPick({ color, index: 0 });
  const index = pick.color === color ? pick.index : 0;
  const current = images[index];

  if (!current) {
    return (
      <div className="bg-photo text-deep rounded-panel flex aspect-square items-center justify-center text-sm">
        {dict.shop.no_image}
      </div>
    );
  }

  return (
    <div>
      <div className="bg-photo shadow-product relative aspect-square overflow-hidden rounded-[1.25rem] p-[clamp(12px,2vw,24px)]">
        {/* shortcut: unoptimized until the image host is known, then add remotePatterns and drop this. */}
        <div className="relative size-full">
          <Image
            src={current.url}
            alt={current.alt ?? product.name}
            fill
            unoptimized
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-contain"
          />
        </div>
      </div>
      {images.length > 1 && (
        <ul className="mt-4 grid grid-cols-4 gap-3 px-1.5 sm:grid-cols-5">
          {images.map((image, i) => (
            <li key={image.id}>
              <button
                type="button"
                onClick={() => setPick({ color, index: i })}
                aria-current={i === index}
                aria-label={dict.product.show_photo
                  .replace('{n}', String(i + 1))
                  .replace('{total}', String(images.length))}
                className="bg-photo rounded-card relative block aspect-square w-full overflow-hidden p-1.5 aria-[current=true]:shadow-[0_0_0_3px_var(--deep),0_0_0_6px_#fff]"
              >
                <span className="relative block size-full">
                  <Image src={image.url} alt="" fill unoptimized sizes="120px" className="object-contain" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
