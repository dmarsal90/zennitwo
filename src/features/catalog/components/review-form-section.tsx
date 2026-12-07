import Link from 'next/link';
import { unstable_rethrow } from 'next/navigation';
import { getCurrentUser } from '@/features/auth';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { ReviewForm } from './review-form';

/** Reads the session cookie, so render it inside <Suspense>. Guests (and a failing API) get the sign-in prompt. */
export async function ReviewFormSection({
  slug,
  locale,
  dict,
}: {
  slug: string;
  locale: Locale;
  dict: Dictionary;
}) {
  const copy = dict.product.review_form;
  let signedIn = false;
  try {
    signedIn = (await getCurrentUser()) !== null;
  } catch (error) {
    unstable_rethrow(error);
    console.warn('Could not load the current user for the review form:', error);
  }

  if (signedIn) return <ReviewForm slug={slug} locale={locale} copy={copy} />;
  return (
    <section className="bg-surface rounded-panel flex flex-wrap items-center gap-x-6 gap-y-3 p-6 md:p-8">
      <p className="font-semibold">{copy.login}</p>
      <Link
        href={`/${locale}/login?next=/${locale}/shop/${encodeURIComponent(slug)}`}
        className="bg-accent text-accent-foreground border-foreground rounded-control inline-flex min-h-12 items-center border-2 px-8 font-bold"
      >
        {copy.login_cta}
      </Link>
    </section>
  );
}
