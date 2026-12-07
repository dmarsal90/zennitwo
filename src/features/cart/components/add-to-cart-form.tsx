'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { addToCart, type CartState } from '../actions';

export interface AddToCartProps {
  productId: number;
  variantId?: number;
  canAdd: boolean;
  locale: Locale;
  copy: Dictionary['cart'];
}

export function AddToCartForm({ productId, variantId, canAdd, locale, copy }: AddToCartProps) {
  const [state, action, pending] = useActionState<CartState, FormData>(addToCart, {});
  const error = state.error ? copy[`err_${state.error}`] : null;

  return (
    <form action={action} aria-busy={pending} className="space-y-3">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="product_id" value={productId} />
      {variantId !== undefined && <input type="hidden" name="variant_id" value={variantId} />}
      <button
        type="submit"
        disabled={!canAdd || pending}
        className="bg-accent text-accent-foreground border-foreground rounded-control min-h-[3.25rem] w-full border-2 px-6 font-bold tracking-wide uppercase disabled:cursor-not-allowed disabled:opacity-60"
      >
        {canAdd ? copy.add : copy.pick}
      </button>
      <div aria-live="polite" className="min-h-5 text-sm">
        {error && (
          <p className="flex items-start gap-2 font-semibold">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden
              className="mt-0.5 size-4 shrink-0"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v6M12 16.5v.01" />
            </svg>
            {error}
          </p>
        )}
        {state.ok && !error && (
          <p>
            {copy.added}{' '}
            <Link href={`/${locale}/cart`} className="text-accent-ink underline">
              {copy.view}
            </Link>
          </p>
        )}
      </div>
    </form>
  );
}
