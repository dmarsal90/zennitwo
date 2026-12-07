'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { defaultSelection } from '../domain/variants';
import type { Variant } from '../domain/schemas';

const Context = createContext<{ color: string | undefined; setColor: (color: string) => void } | null>(null);

/** Shares the colour chosen in the variant picker with the gallery, which then shows that colour's photos. */
export function ProductSelection({
  variants,
  leadColor,
  children,
}: {
  variants: Variant[];
  /** Colour of the photo the product card shows; the page opens on it. */
  leadColor?: string;
  children: ReactNode;
}) {
  const [color, setColor] = useState(() => defaultSelection(variants, leadColor).color);
  return <Context value={{ color, setColor }}>{children}</Context>;
}

export function useSelectedColor() {
  const context = useContext(Context);
  if (!context) throw new Error('useSelectedColor must be used inside <ProductSelection>');
  return context;
}
