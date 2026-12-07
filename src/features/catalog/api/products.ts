import { z } from 'zod';
import type { ApiClient } from '@/lib/api/client';
import type { Locale } from '@/i18n/config';
import { toSearchParams, type ProductFilters } from '../domain/filters';
import type { ReviewInput } from '../domain/review-form';
import {
  collectionPageSchema,
  filterOptionsSchema,
  productPageSchema,
  productSchema,
} from '../domain/schemas';

const one = z.object({ data: productSchema });
const many = z.object({ data: z.array(productSchema) });

export function createProductsApi(api: ApiClient) {
  return {
    list: (filters: ProductFilters, perPage = 12) =>
      api.get(`products?${toSearchParams(filters, perPage)}`, productPageSchema),
    get: async (slug: string) => (await api.get(`products/${encodeURIComponent(slug)}`, one)).data,
    related: async (slug: string) =>
      (await api.get(`products/${encodeURIComponent(slug)}/related`, many)).data,
    // shortcut: one request for up to 100 products (the API cap); add pagination if a collection outgrows it.
    collection: (slug: string) =>
      api.get(`collections/${encodeURIComponent(slug)}/products?per_page=100`, collectionPageSchema),
    filterOptions: () => api.get('products/filters', filterOptionsSchema),
    /** Creates a review that waits for moderation. The answer is not read: a saved review must never look failed. */
    submitReview: (ctx: { locale: Locale; token: string }, slug: string, review: ReviewInput) =>
      api.post(`products/${encodeURIComponent(slug)}/reviews`, z.unknown(), review, {
        headers: { 'Accept-Language': ctx.locale, Authorization: `Bearer ${ctx.token}` },
      }),
  };
}
