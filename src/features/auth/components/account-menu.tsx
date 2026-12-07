import Link from 'next/link';
import { unstable_rethrow } from 'next/navigation';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import type { User } from '../domain/schemas';
import { getCurrentUser } from '../api/current-user';
import { gravatarUrl } from '../api/gravatar';
import { UserMenu } from './user-menu';

/** Reads the session cookie, so render it inside <Suspense>. */
export async function AccountMenu({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  // The header must never take the page down: if the API is slow, rate limiting or down, fall back to the sign-in link.
  let user: User | null = null;
  try {
    user = await getCurrentUser();
  } catch (error) {
    // Next signals "this needs the request" by throwing; swallowing that would break prerendering.
    unstable_rethrow(error);
    console.warn('Could not load the current user for the header:', error);
  }
  if (!user) {
    return (
      <Link
        href={`/${locale}/login`}
        className="font-display rounded-control inline-flex min-h-11 min-w-11 items-center justify-center gap-2 text-base font-bold underline-offset-4 hover:underline sm:px-2"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          className="size-6"
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21a8 8 0 0 1 16 0" />
        </svg>
        <span className="sr-only sm:not-sr-only">{dict.auth.menu.login}</span>
      </Link>
    );
  }
  return <UserMenu user={user} gravatar={gravatarUrl(user.email, 36)} locale={locale} copy={dict.auth} />;
}
