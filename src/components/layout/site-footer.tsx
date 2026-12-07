import Image from 'next/image';
import type { Dictionary } from '@/i18n/get-dictionary';

export function SiteFooter({ dict }: { dict: Dictionary }) {
  return (
    <footer className="border-border text-muted border-t">
      <div className="mx-auto max-w-[100rem] px-4 py-8 text-sm sm:px-6 lg:px-8">
        <Image
          src="/brand/sennitwo-wordmark.svg"
          alt={dict.meta.title}
          width={980}
          height={574}
          className="mb-3 h-10 w-auto"
        />
        <p>{dict.meta.description}</p>
        <p className="mt-4">
          © {dict.meta.title}. {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
