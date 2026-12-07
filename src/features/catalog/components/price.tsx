import { env } from '@/lib/env';
import type { Locale } from '@/i18n/config';

export function Price({
  amount,
  compareAt,
  locale,
  large,
}: {
  amount: number;
  compareAt: number | null;
  locale: Locale;
  /** 20px on the product page, 18px on cards. */
  large?: boolean;
}) {
  const format = (value: number) =>
    new Intl.NumberFormat(locale, { style: 'currency', currency: env.NEXT_PUBLIC_CURRENCY }).format(value);
  const onSale = compareAt !== null && compareAt > amount;

  return (
    <p className="flex items-baseline gap-2">
      <span className={`${large ? 'text-xl' : 'text-lg'} font-bold`}>{format(amount)}</span>
      {onSale && <s className="text-muted text-sm">{format(compareAt)}</s>}
    </p>
  );
}
