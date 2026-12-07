import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Inter, Inter_Tight } from 'next/font/google';
import { lang } from 'next/root-params';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { hasLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { env } from '@/lib/env';
import '../globals.css';

const heading = Inter_Tight({ subsets: ['latin'], variable: '--font-heading', display: 'swap' });
const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' });

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export async function generateMetadata(): Promise<Metadata> {
  const locale = await lang();
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  return {
    metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
    title: { default: dict.meta.title, template: `%s | ${dict.meta.title}` },
    description: dict.meta.description,
  };
}

export default async function RootLayout({ children }: LayoutProps<'/[lang]'>) {
  const locale = await lang();
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return (
    <html lang={locale} className={`${heading.variable} ${body.variable}`}>
      {/* Extensions (password managers and the like) add attributes to <body> before React hydrates. */}
      <body className="flex min-h-dvh flex-col" suppressHydrationWarning>
        <a
          href="#main"
          className="bg-accent text-accent-foreground rounded-control sr-only z-50 font-semibold focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:px-4 focus:py-3"
        >
          {dict.nav.skip}
        </a>
        <SiteHeader locale={locale} dict={dict} />
        <main
          id="main"
          tabIndex={-1}
          className="mx-auto w-full max-w-[100rem] flex-1 px-4 py-6 focus:outline-none sm:px-6 md:py-10 lg:px-8"
        >
          {children}
        </main>
        <SiteFooter dict={dict} />
      </body>
    </html>
  );
}
