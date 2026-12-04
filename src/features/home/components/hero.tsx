import Image from 'next/image';
import Link from 'next/link';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { HeroReveal } from './hero-reveal';

export function Hero({ locale, dict, image }: { locale: Locale; dict: Dictionary; image: string | null }) {
  return (
    <section className="rounded-card grid overflow-hidden md:grid-cols-[55fr_45fr]">
      <HeroReveal className="bg-surface max-w-3xl px-6 py-16 md:px-12 md:py-24">
        <p
          data-reveal
          data-reveal-fade
          className="text-accent-ink text-sm font-semibold tracking-widest uppercase"
        >
          {dict.hero.eyebrow}
        </p>
        <h1
          data-reveal
          className="font-display mt-4 text-5xl leading-none font-extrabold tracking-tight md:text-7xl"
        >
          {dict.hero.title}
        </h1>
        <p data-reveal data-reveal-fade className="text-muted mt-6 max-w-xl text-lg">
          {dict.hero.subtitle}
        </p>
        <Link
          href={`/${locale}/shop`}
          data-reveal
          data-reveal-fade
          className="bg-accent text-accent-foreground rounded-control mt-8 inline-flex min-h-12 items-center px-8 font-semibold transition-transform active:scale-95"
        >
          {dict.hero.cta}
        </Link>
      </HeroReveal>
      <div className="bg-background relative min-h-80 md:min-h-[34rem]">
        {image && (
          <>
            {/* Decorative: the headline already says what the section is about.
              shortcut: unoptimized until the image host is known, then add remotePatterns and drop this. */}
            <Image
              src={image}
              alt=""
              fill
              priority
              unoptimized
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-contain object-bottom p-6 md:p-10"
            />
          </>
        )}
      </div>
    </section>
  );
}
