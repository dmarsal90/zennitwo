import Image from 'next/image';
import type { ReactNode } from 'react';

export const statusAction = 'btn-secondary';
export const statusPrimaryAction = 'btn-primary';

/** Shared 403/404/500 view: the copy comes first in the DOM (and on mobile), the illustration (public/status/{code}.webp) after it. */
export function StatusPage({
  code,
  title,
  text,
  children,
}: {
  code: string;
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <section className="mx-auto grid min-h-[60dvh] max-w-6xl items-center gap-8 py-4 md:grid-cols-[55fr_45fr] md:gap-12 md:py-10">
      <div className="status-rise">
        <p aria-hidden className="font-display text-7xl leading-none font-bold md:text-9xl">
          {code}
        </p>
        <h1 className="font-display tracking-display mt-4 text-4xl leading-[1.1] font-extrabold md:text-6xl">
          <span className="sr-only">{code}: </span>
          {title}
        </h1>
        <p className="text-muted mt-4 max-w-md text-lg">{text}</p>
        <div className="mt-8 flex flex-wrap gap-3">{children}</div>
      </div>
      <Image
        src={`/status/${code}.webp`}
        alt=""
        width={960}
        height={960}
        priority
        sizes="(min-width: 768px) 40vw, 100vw"
        className="shadow-product aspect-square w-full max-w-md justify-self-center md:max-w-none md:justify-self-end"
      />
    </section>
  );
}
