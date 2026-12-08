import { describe, expect, it } from 'vitest';
import { llmsTxt, sitemapEntries } from './seo';

describe('sitemapEntries', () => {
  it('lists every locale of a path, each pointing to all the others', () => {
    const entries = sitemapEntries('https://shop.test', ['/shop']);
    expect(entries.map((e) => e.url)).toEqual(
      ['en', 'es', 'it', 'de', 'pt', 'fr'].map((l) => `https://shop.test/${l}/shop`),
    );
    expect(entries[3].alternates.languages).toMatchObject({
      es: 'https://shop.test/es/shop',
      'x-default': 'https://shop.test/en/shop',
    });
  });
});

describe('llmsTxt', () => {
  it('writes one line per link and leaves out empty sections', () => {
    const text = llmsTxt('https://shop.test', { name: 'Shop', description: 'Clothes' }, [
      { title: 'Products', entries: [{ name: 'Tee', path: '/shop/tee', summary: 'Soft\n\ncotton' }] },
      { title: 'Collections', entries: [] },
    ]);
    expect(text).toBe(
      '# Shop\n\n> Clothes\n\n## Products\n\n- [Tee](https://shop.test/en/shop/tee): Soft cotton\n',
    );
  });
});
