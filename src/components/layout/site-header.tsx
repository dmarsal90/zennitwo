import Link from 'next/link';
import { Suspense } from 'react';
import { AccountMenu } from '@/features/auth';
import { CartButton } from '@/features/cart';
import { LanguageSwitcher } from '@/components/language-switcher';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';

const navLink =
  'font-display inline-flex min-h-11 items-center text-base font-bold hover:underline underline-offset-4';

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <header className="border-border bg-background z-40 border-b sm:sticky sm:top-0">
      <div className="mx-auto flex max-w-[100rem] flex-wrap items-center justify-between gap-x-4 px-4 sm:grid sm:min-h-20 sm:grid-cols-[1fr_auto_1fr] sm:px-6 lg:px-8">
        <Link
          href={`/${locale}`}
          className="font-display order-1 inline-flex min-h-14 items-center text-xl font-extrabold uppercase sm:order-2 sm:text-3xl"
        >
          {dict.meta.title}
        </Link>
        <div className="order-2 flex items-center gap-1.5 sm:order-3 sm:gap-2 sm:justify-self-end">
          <LanguageSwitcher current={locale} label={dict.language.label} />
          <Suspense>
            <CartButton locale={locale} dict={dict} />
          </Suspense>
          <Suspense>
            <AccountMenu locale={locale} dict={dict} />
          </Suspense>
        </div>
        <nav className="order-3 flex w-full gap-6 sm:order-1 sm:w-auto">
          <Link href={`/${locale}/shop`} className={navLink}>
            {dict.nav.shop}
          </Link>
          <Link href={`/${locale}#collections`} className={navLink}>
            {dict.collections.title}
          </Link>
        </nav>
      </div>
    </header>
  );
}
