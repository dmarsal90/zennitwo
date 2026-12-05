import Link from 'next/link';
import { Suspense } from 'react';
import { AccountMenu } from '@/features/auth';
import { CartButton } from '@/features/cart';
import { LanguageSwitcher } from '@/components/language-switcher';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <header className="border-border bg-panel sticky top-0 z-40 border-b">
      <div className="mx-2 flex max-w-7xl flex-wrap items-center justify-between gap-x-2 gap-y-1 px-4 py-2 sm:mx-4 sm:gap-x-4 sm:px-5 md:px-8 xl:mx-auto">
        <Link href={`/${locale}`} className="font-display text-lg font-bold sm:text-xl">
          {dict.meta.title}
        </Link>
        <div className="flex items-center gap-1.5 sm:gap-2">
          <LanguageSwitcher current={locale} label={dict.language.label} />
          <Suspense>
            <CartButton locale={locale} dict={dict} />
          </Suspense>
          <Suspense>
            <AccountMenu locale={locale} dict={dict} />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
