'use client';

import { useState, type ComponentType } from 'react';
import type { AddToCartProps } from '@/features/cart';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import type { Variant } from '../domain/schemas';
import {
  defaultSelection,
  findVariant,
  isInStock,
  isOptionAvailable,
  optionGroups,
} from '../domain/variants';
import { Price } from './price';
import { useSelectedColor } from './product-selection';

const LOW_STOCK = 5;

export function VariantPicker({
  productId,
  productInStock,
  AddToCart,
  variants,
  price,
  compareAt,
  locale,
  dict,
}: {
  productId: number;
  /** Stock of the product itself, used when it has no variants. */
  productInStock: boolean;
  /** The add-to-cart form, handed in by the page so this client component never imports the cart's server code. */
  AddToCart: ComponentType<AddToCartProps>;
  variants: Variant[];
  price: number;
  compareAt: number | null;
  locale: Locale;
  dict: Dictionary;
}) {
  const groups = optionGroups(variants);
  const { color, setColor } = useSelectedColor();
  const [selection, setSelection] = useState(() => defaultSelection(variants, color));
  const selected = findVariant(variants, selection, groups);

  let status = dict.product.select_options;
  if (selected) {
    status = !isInStock(selected)
      ? dict.product.out_of_stock
      : selected.track_quantity && selected.quantity <= LOW_STOCK
        ? dict.product.low_stock.replace('{count}', String(selected.quantity))
        : dict.product.in_stock;
  }

  return (
    <div className="space-y-6">
      <Price
        amount={selected?.price ?? price}
        compareAt={selected ? selected.compare_at_price : compareAt}
        locale={locale}
        large
      />

      {groups.map((group) => (
        <fieldset key={group.slug} className="space-y-2">
          <legend className="text-sm font-semibold">{group.name}</legend>
          <div className="flex flex-wrap gap-2">
            {group.values.map((value) => {
              const available = isOptionAvailable(variants, selection, group.slug, value.slug);
              return (
                <label key={value.slug} className="relative">
                  <input
                    type="radio"
                    name={group.slug}
                    value={value.slug}
                    checked={selection[group.slug] === value.slug}
                    disabled={!available}
                    onChange={() => {
                      setSelection({ ...selection, [group.slug]: value.slug });
                      if (group.slug === 'color') setColor(value.slug);
                    }}
                    className="peer sr-only"
                  />
                  <span className="border-foreground peer-checked:bg-accent peer-focus-visible:outline-foreground rounded-control flex min-h-11 min-w-14 cursor-pointer items-center justify-center gap-2 border-2 px-4 font-bold peer-checked:shadow-[0_0_0_3px_var(--surface),0_0_0_5px_#fff] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-disabled:cursor-not-allowed peer-disabled:line-through peer-disabled:opacity-80">
                    <svg
                      aria-hidden
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="hidden size-4 [.peer:checked+span_&]:block"
                    >
                      <path d="m5 12 5 5 9-10" />
                    </svg>
                    {value.swatch && (
                      <span
                        aria-hidden
                        className="border-border size-3 rounded-full border"
                        style={{ background: value.swatch }}
                      />
                    )}
                    {value.label}
                    {!available && <span className="sr-only">, {dict.product.out_of_stock}</span>}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ))}

      <p role="status" className="text-sm">
        {status}
      </p>

      <AddToCart
        productId={productId}
        variantId={selected?.id}
        canAdd={variants.length === 0 ? productInStock : Boolean(selected && isInStock(selected))}
        locale={locale}
        copy={dict.cart}
      />
    </div>
  );
}
