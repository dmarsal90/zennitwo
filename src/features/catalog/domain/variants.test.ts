import { describe, expect, it } from 'vitest';
import type { Variant } from './schemas';
import {
  defaultSelection,
  findVariant,
  imagesForColor,
  isOptionAvailable,
  leadPhotoColor,
  optionGroups,
} from './variants';

const av = (attribute: string, slug: string, sort_order = 0) => ({
  value: slug.toUpperCase(),
  slug,
  color_code: null,
  sort_order,
  attribute: { slug: attribute, name: attribute },
});
const variant = (id: number, color: string, size: string, quantity: number, is_active = true): Variant => ({
  id,
  sku: `S${id}`,
  price: 10,
  compare_at_price: null,
  quantity,
  track_quantity: true,
  is_active,
  attribute_values: [av('color', color), av('size', size)],
});

const variants = [
  variant(1, 'black', 'l', 0),
  variant(2, 'black', 'm', 5),
  variant(3, 'red', 'l', 2),
  variant(4, 'red', 'xl', 9, false),
];

describe('option order', () => {
  it('lists sizes by the shop order, not by the order the variants were created', () => {
    const sized = (id: number, size: string, order: number): Variant => ({
      ...variant(id, 'black', size, 5),
      attribute_values: [av('size', size, order)],
    });
    const groups = optionGroups([sized(1, 'xl', 5), sized(2, 's', 2), sized(3, 'm', 3), sized(4, 'l', 4)]);
    expect(groups[0].values.map((v) => v.slug)).toEqual(['s', 'm', 'l', 'xl']);
  });
});

describe('variants', () => {
  it('groups options from active variants only', () => {
    const groups = optionGroups(variants);
    expect(groups.map((g) => g.slug)).toEqual(['color', 'size']);
    expect(groups[1].values.map((v) => v.slug)).toEqual(['l', 'm']);
  });

  it('starts on the first purchasable variant', () => {
    expect(defaultSelection(variants)).toEqual({ color: 'black', size: 'm' });
  });

  it('marks options with no stock for the current selection as unavailable', () => {
    expect(isOptionAvailable(variants, { color: 'black' }, 'size', 'l')).toBe(false);
    expect(isOptionAvailable(variants, { color: 'red' }, 'size', 'l')).toBe(true);
  });

  it('finds a variant only for a complete selection', () => {
    const groups = optionGroups(variants);
    expect(findVariant(variants, { color: 'red' }, groups)).toBeUndefined();
    expect(findVariant(variants, { color: 'red', size: 'l' }, groups)?.id).toBe(3);
  });
});

describe('imagesForColor', () => {
  const photo = (id: number, color: string | null) => ({ id, color });

  it('keeps the photos of the colour and the ones for every colour, in order', () => {
    const images = [photo(1, 'blue'), photo(2, null), photo(3, 'black')];
    expect(imagesForColor(images, 'black').map((i) => i.id)).toEqual([2, 3]);
  });

  it('falls back to every photo when none apply, so the gallery is not empty', () => {
    const images = [photo(1, 'blue'), photo(2, 'black')];
    expect(imagesForColor(images, 'red')).toEqual(images);
    expect(imagesForColor(images, undefined)).toEqual(images);
  });
});

describe('opening on the colour of the card photo', () => {
  it('prefers the colour of the lead photo when one of its variants can be bought', () => {
    expect(defaultSelection(variants, 'red')).toEqual({ color: 'red', size: 'l' });
  });

  it('falls back to the first buyable variant when that colour is sold out or unknown', () => {
    expect(defaultSelection(variants, 'blue')).toEqual(defaultSelection(variants));
    expect(defaultSelection([variant(9, 'red', 'l', 0)], 'red')).toEqual({ color: 'red', size: 'l' });
  });

  it('reads the colour from the first photo by position', () => {
    expect(
      leadPhotoColor([
        { color: 'black', position: 2 },
        { color: 'blue', position: 1 },
      ]),
    ).toBe('blue');
    expect(leadPhotoColor([{ color: null, position: 1 }])).toBeUndefined();
    expect(leadPhotoColor([])).toBeUndefined();
  });
});
