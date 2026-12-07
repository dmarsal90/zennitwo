import Image from 'next/image';
import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { HeroReveal } from './hero-reveal';
import { HeroVideo } from './hero-video';

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section className="relative isolate h-[22.5rem] overflow-hidden bg-black text-white sm:h-[30rem] lg:h-[35rem]">
      {/* Decorative: the headline says what the section is about. Always painted, the video fades in over it. */}
      <Image
        src="/hero/poster.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-[62%_center] sm:object-center"
      />
      <HeroVideo playLabel={dict.hero.play} pauseLabel={dict.hero.pause} />
      <HeroReveal className="relative flex h-full max-w-2xl flex-col items-start justify-center px-6 md:px-12">
        <h1
          data-reveal
          className="font-display tracking-display text-4xl leading-[1.1] font-extrabold sm:text-5xl lg:text-6xl"
        >
          {dict.hero.title}
        </h1>
        <Link
          href={`/${locale}/shop`}
          data-reveal
          className="mt-4 inline-flex min-h-11 items-center text-lg font-medium underline underline-offset-8 hover:no-underline"
        >
          {dict.hero.cta}
        </Link>
      </HeroReveal>
    </section>
  );
}
