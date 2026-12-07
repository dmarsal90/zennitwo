import { z } from 'zod';

// Issue messages are error codes; the form translates them from the dictionary.
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max, 'too_long')
    .default('')
    .transform((value) => value || undefined);

export const reviewFormSchema = z.object({
  slug: z.string().min(1).max(255),
  rating: z
    .string('rating')
    .regex(/^[1-5]$/, 'rating')
    .transform(Number),
  title: optionalText(255),
  comment: optionalText(2000),
});

export type ReviewInput = { rating: number; title?: string; comment?: string };
