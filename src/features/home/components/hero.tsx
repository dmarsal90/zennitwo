import Image from 'next/image';
import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { HeroReveal } from './hero-reveal';
import { HeroVideo } from './hero-video';

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    // As wide as the page but never taller than the screen, in the footage's own 16:9, so nothing is cropped.
    <section className="relative mx-auto w-full max-w-[calc((100svh-8rem)*16/9)]">
      <div className="relative isolate aspect-video overflow-hidden rounded-[0.875rem] bg-black md:rounded-[1.25rem]">
        {/* Decorative: the headline says what the section is about. Always painted, the video fades in over it. */}
        <Image src="/hero/poster.webp" alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
        <HeroVideo />
      </div>
      {/* Phones have no room to print over the picture without covering the people, so it goes underneath. */}
      <HeroReveal className="flex flex-col items-start pt-5 sm:absolute sm:inset-0 sm:max-w-2xl sm:justify-center sm:px-6 sm:pt-0 sm:text-white md:px-12">
        <h1
          data-reveal
          className="font-display tracking-display text-4xl leading-[1.1] font-extrabold sm:text-5xl lg:text-7xl"
        >
          {dict.hero.title}
        </h1>
        <Link
          href={`/${locale}/shop`}
          data-reveal
          className="bg-accent text-accent-foreground border-foreground hover:bg-deep mt-6 inline-flex min-h-12 items-center rounded-full border-2 px-6 text-lg font-bold"
        >
          {dict.hero.cta}
        </Link>
      </HeroReveal>
    </section>
  );
}
