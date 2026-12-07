import type { ReactNode } from 'react';

/** A collapsible block on the product page: the title is the toggle, the children are the content. */
export function ProductSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group border-border border-y">
      <summary className="font-display flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">
        {title}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden
          className="size-5 shrink-0"
        >
          <path d="M5 12h14" />
          <path d="M12 5v14" className="group-open:hidden" />
        </svg>
      </summary>
      <div className="space-y-2 pt-1 pb-4">{children}</div>
    </details>
  );
}
