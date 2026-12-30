import type { ImageKey } from '../data/imageManifest';

export interface CartItem {
  /** Identificador único: slug + variantes + observação. */
  id: string;
  slug: string;
  name: string;
  image: ImageKey;
  /** Preço unitário em reais. null = sob consulta. */
  unitPrice: number | null;
  quantity: number;
  variants: Record<string, string>;
  note: string;
}

export interface AddCartItemInput {
  productSlug: string;
  quantity?: number;
  variants?: Record<string, string>;
  note?: string;
}

export interface PersistedCart {
  version: 1;
  items: CartItem[];
  orderNote: string;
}
