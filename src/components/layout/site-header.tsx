import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import { AccountMenu } from '@/features/auth';
import { CartButton } from '@/features/cart';
import { LanguageSwitcher } from '@/components/language-switcher';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { MobileMenu } from './mobile-menu';

const navLink =
  'font-display rounded-control inline-flex min-h-11 items-center px-2 text-base font-bold underline-offset-4 hover:underline';

export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const language = <LanguageSwitcher current={locale} label={dict.language.label} />;
  return (
    <header className="bg-background relative z-40 sm:sticky sm:top-0">
      <div className="mx-auto grid h-16 max-w-[100rem] grid-cols-[1fr_auto_1fr] items-center gap-x-2 px-4 sm:h-[4.5rem] sm:px-6 lg:px-8">
        <Link
          href={`/${locale}`}
          className="rounded-control inline-flex min-h-11 items-center justify-self-start"
        >
          <Image
            src="/brand/sennitwo-wordmark.svg"
            alt={dict.meta.title}
            width={980}
            height={574}
            className="h-10 w-auto sm:h-12"
          />
        </Link>
        <MobileMenu label={dict.nav.menu}>
          <nav aria-label={dict.nav.menu} className="flex flex-col gap-1 sm:flex-row sm:gap-2">
            <Link href={`/${locale}/shop`} className={navLink}>
              {dict.nav.shop}
            </Link>
            <Link href={`/${locale}#collections`} className={navLink}>
              {dict.collections.title}
            </Link>
          </nav>
          <div className="border-border mt-1 border-t pt-1 sm:hidden">{language}</div>
        </MobileMenu>
        <div className="flex items-center justify-self-end sm:gap-2">
          <div className="hidden sm:block">{language}</div>
          <Suspense>
            <AccountMenu locale={locale} dict={dict} />
          </Suspense>
          <Suspense>
            <CartButton locale={locale} dict={dict} />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
