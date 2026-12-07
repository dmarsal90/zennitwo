'use server';

import { ApiError } from '@/lib/api/client';
import { getToken } from '@/lib/session';
import { echo, localeFrom, parseForm, type FormState } from '@/features/auth';
import { productsApi } from './api/server';
import { reviewFormSchema } from './domain/review-form';

const FIELDS = ['rating', 'title', 'comment'];

function failure(error: unknown, formData: FormData): FormState {
  const values = echo(formData);
  if (error instanceof ApiError) {
    if (error.status === 401) return { error: 'not_logged_in', values };
    if (error.status === 429) return { error: 'throttled', values };
    if (error.status === 422) {
      const field = FIELDS.find((name) => name in error.fields);
      // Without a field error the only 422 the API raises here is a second review of the same product.
      return field
        ? { fieldErrors: { [field]: field === 'rating' ? 'rating' : 'too_long' }, values }
        : { error: 'already_reviewed', values };
    }
  }
  console.error(error);
  return { error: 'generic', values };
}

export async function submitReview(_: FormState, formData: FormData): Promise<FormState> {
  const token = await getToken();
  if (!token) return { error: 'not_logged_in' };

  const parsed = parseForm(reviewFormSchema, formData);
  if (!parsed.data) return { fieldErrors: parsed.fieldErrors, values: echo(formData) };

  const { slug, ...review } = parsed.data;
  try {
    await productsApi.submitReview({ locale: localeFrom(formData), token }, slug, review);
  } catch (error) {
    return failure(error, formData);
  }
  return { ok: true };
}
