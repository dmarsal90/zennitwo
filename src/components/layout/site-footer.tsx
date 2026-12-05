import type { Dictionary } from '@/i18n/get-dictionary';

export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer className="bg-panel text-muted">
      <div className="mx-2 max-w-7xl px-4 py-8 text-sm sm:mx-4 sm:px-5 md:px-8 xl:mx-auto">
        <p className="text-foreground font-display font-bold">{dict.meta.title}</p>
        <p>{dict.meta.description}</p>
        <p className="mt-4">
          © {dict.meta.title}. {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
