'use client';

import { useActionState } from 'react';
import type { FormState } from '@/features/auth';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/get-dictionary';
import { submitReview } from '../actions';

type Copy = Dictionary['product']['review_form'];

const control = 'border-border bg-deep rounded-control w-full border px-3 py-2';
const initial: FormState = {};

const message = (copy: Copy, code?: string) =>
  code ? (copy.errors[code as keyof Copy['errors']] ?? copy.errors.generic) : undefined;

function ErrorText({ id, role, children }: { id?: string; role?: 'alert'; children: React.ReactNode }) {
  return (
    <p id={id} role={role} className="flex items-start gap-2 text-sm font-semibold">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden
        className="mt-0.5 size-4 shrink-0"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v6M12 16.5v.01" />
      </svg>
      {children}
    </p>
  );
}

export function ReviewForm({ slug, locale, copy }: { slug: string; locale: Locale; copy: Copy }) {
  const [state, action, pending] = useActionState(submitReview, initial);
  const ratingError = message(copy, state.fieldErrors?.rating);
  const titleError = message(copy, state.fieldErrors?.title);
  const commentError = message(copy, state.fieldErrors?.comment);

  return (
    <section aria-labelledby="review-form-title" className="bg-surface rounded-panel p-6 md:p-8">
      <h2 id="review-form-title" className="font-display tracking-display text-2xl font-extrabold">
        {copy.title}
      </h2>
      {state.ok ? (
        <p role="status" className="mt-4">
          {copy.sent}
        </p>
      ) : (
        <form action={action} noValidate className="mt-6 max-w-2xl space-y-5">
          <input type="hidden" name="locale" value={locale} />
          <input type="hidden" name="slug" value={slug} />
          {state.error && <ErrorText role="alert">{message(copy, state.error)}</ErrorText>}

          <fieldset aria-describedby={ratingError ? 'rating-error' : undefined}>
            <legend className="text-sm font-semibold">{copy.rating}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <label key={n}>
                  <input
                    type="radio"
                    name="rating"
                    value={n}
                    defaultChecked={state.values?.rating === String(n)}
                    className="peer sr-only"
                  />
                  <span className="border-border peer-checked:bg-accent peer-checked:border-foreground peer-focus-visible:outline-foreground flex min-h-11 min-w-14 cursor-pointer items-center justify-center gap-1 rounded-full border px-4 font-bold peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">
                    <span aria-hidden>{n} ★</span>
                    <span className="sr-only">{copy.rating_option.replace('{n}', String(n))}</span>
                  </span>
                </label>
              ))}
            </div>
            {ratingError && <ErrorText id="rating-error">{ratingError}</ErrorText>}
          </fieldset>

          <div className="space-y-1">
            <label htmlFor="review-title" className="block text-sm font-semibold">
              {copy.title_label}
            </label>
            <input
              id="review-title"
              name="title"
              maxLength={255}
              defaultValue={state.values?.title}
              aria-invalid={titleError ? true : undefined}
              aria-describedby={titleError ? 'review-title-error' : undefined}
              className={control}
            />
            {titleError && <ErrorText id="review-title-error">{titleError}</ErrorText>}
          </div>

          <div className="space-y-1">
            <label htmlFor="review-comment" className="block text-sm font-semibold">
              {copy.comment_label}
            </label>
            <textarea
              id="review-comment"
              name="comment"
              rows={4}
              maxLength={2000}
              defaultValue={state.values?.comment}
              aria-invalid={commentError ? true : undefined}
              aria-describedby={commentError ? 'review-comment-error' : undefined}
              className={control}
            />
            {commentError && <ErrorText id="review-comment-error">{commentError}</ErrorText>}
          </div>

          <button
            type="submit"
            disabled={pending}
            className="bg-accent text-accent-foreground border-foreground rounded-control min-h-12 border-2 px-8 font-bold disabled:opacity-60"
          >
            {pending ? copy.sending : copy.submit}
          </button>
        </form>
      )}
    </section>
  );
}
