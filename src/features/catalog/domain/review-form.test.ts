import { describe, expect, it } from 'vitest';
import { reviewFormSchema } from './review-form';

const parse = (fields: Record<string, string>) => reviewFormSchema.safeParse({ slug: 'tee', ...fields });
const issues = (fields: Record<string, string>) => {
  const result = parse(fields);
  return result.success ? [] : result.error.issues.map((i) => [i.path[0], i.message]);
};

describe('review form', () => {
  it('turns the rating into a number and drops blank optional text', () => {
    expect(parse({ rating: '4', title: '  ', comment: '  Fits well  ' }).data).toEqual({
      slug: 'tee',
      rating: 4,
      title: undefined,
      comment: 'Fits well',
    });
  });

  it('accepts a review with only a rating', () => {
    expect(parse({ rating: '5' }).data?.rating).toBe(5);
  });

  it.each([[''], ['0'], ['6'], ['3.5'], ['abc']])('rejects the rating %j', (rating) => {
    expect(issues({ rating })).toEqual([['rating', 'rating']]);
  });

  it('asks for a rating when none is chosen', () => {
    expect(issues({})).toEqual([['rating', 'rating']]);
  });

  it('flags text longer than the API accepts', () => {
    expect(issues({ rating: '3', title: 'x'.repeat(256), comment: 'y'.repeat(2001) })).toEqual([
      ['title', 'too_long'],
      ['comment', 'too_long'],
    ]);
  });
});
