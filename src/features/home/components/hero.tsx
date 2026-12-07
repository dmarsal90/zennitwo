import Image from 'next/image';
import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { HeroReveal } from './hero-reveal';
import { HeroVideo } from './hero-video';

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section className="relative isolate h-[22.5rem] overflow-hidden rounded-[0.875rem] bg-black text-white sm:h-[30rem] md:rounded-[1.25rem] lg:h-[35rem]">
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
