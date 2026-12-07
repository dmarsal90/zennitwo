import type { ReactNode } from 'react';

export function AuthShell({
  title,
  intro,
  panel = true,
  children,
}: {
  title: string;
  intro?: string;
  /** Wraps the content in one panel; pages made of their own panels turn it off. */
  panel?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-md space-y-6 py-8">
      <header className="space-y-2">
        <h1 className="font-display tracking-display text-3xl font-extrabold md:text-5xl">{title}</h1>
        {intro && <p className="text-muted">{intro}</p>}
      </header>
      <div className={panel ? 'bg-surface rounded-panel p-6' : 'space-y-6'}>{children}</div>
    </section>
  );
}
