import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { getDefaultVariantSelection, getProductBySlug } from '../data/products';
import { clampNumber } from '../lib/format';
import { buildCartWhatsAppUrl, buildCartWhatsAppMessage } from '../lib/whatsapp';
import type { AddCartItemInput, CartItem, PersistedCart } from '../types/cart';

const STORAGE_KEY = 'nfc-bussines-cart-v1';
const MAX_QUANTITY = 99;

interface CartContextValue {
  items: CartItem[];
  orderNote: string;
  totalItems: number;
  totalLines: number;
  subtotal: number;
  hasQuoteItems: boolean;
  quoteItemsCount: number;
  isOpen: boolean;
  checkoutUrl: string;
  checkoutMessage: string;
  addItem: (input: AddCartItemInput) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  updateItemNote: (id: string, note: string) => void;
  setOrderNote: (note: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function sanitizeVariants(value: unknown): Record<string, string> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return {};
  const result: Record<string, string> = {};
  for (const [key, raw] of Object.entries(value)) {
    if (typeof raw === 'string' && raw.trim()) {
      result[key] = raw.trim().slice(0, 80);
    }
  }
  return result;
}

function buildItemId(slug: string, variants: Record<string, string>, note: string): string {
  const variantSignature = Object.entries(variants)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join('&');
  return `${slug}::${variantSignature}::${note.trim().toLowerCase()}`;
}

/**
 * Reidrata a sacola com validação. Preços e nomes são recalculados a partir do
 * catálogo atual — o localStorage nunca é fonte de verdade para valores.
 */
function loadPersistedCart(): { items: CartItem[]; orderNote: string } {
  if (typeof window === 'undefined') return { items: [], orderNote: '' };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [], orderNote: '' };
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return { items: [], orderNote: '' };

    const candidate = parsed as Partial<PersistedCart>;
    const rawItems = Array.isArray(candidate.items) ? candidate.items : [];
    const items: CartItem[] = [];

    for (const rawItem of rawItems) {
      if (typeof rawItem !== 'object' || rawItem === null) continue;
      const entry = rawItem as Partial<CartItem>;
      if (typeof entry.slug !== 'string') continue;
      const product = getProductBySlug(entry.slug);
      if (!product) continue;

      const quantity = clampNumber(
        Math.round(typeof entry.quantity === 'number' ? entry.quantity : 1),
        1,
        MAX_QUANTITY,
      );
      const variants = sanitizeVariants(entry.variants);
      const note = typeof entry.note === 'string' ? entry.note.slice(0, 400) : '';
      items.push({
        id: buildItemId(product.slug, variants, note),
        slug: product.slug,
        name: product.name,
        image: product.image,
        unitPrice: product.price,
        quantity,
        variants,
        note,
      });
    }

    return {
      items,
      orderNote: typeof candidate.orderNote === 'string' ? candidate.orderNote.slice(0, 600) : '',
    };
  } catch {
    return { items: [], orderNote: '' };
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [initial] = useState(loadPersistedCart);
  const [items, setItems] = useState<CartItem[]>(initial.items);
  const [orderNote, setOrderNoteState] = useState(initial.orderNote);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const payload: PersistedCart = { version: 1, items, orderNote };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Armazenamento indisponível (modo privado/cota): a sacola segue em memória.
    }
  }, [items, orderNote]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((input: AddCartItemInput) => {
    const product = getProductBySlug(input.productSlug);
    if (!product) return;

    const defaults = getDefaultVariantSelection(product);
    const variants: Record<string, string> = { ...defaults };
    if (input.variants) {
      for (const option of product.variantOptions) {
        const chosen = input.variants[option.id];
        if (chosen && option.values.includes(chosen)) variants[option.id] = chosen;
      }
    }

    const note = (input.note ?? '').trim().slice(0, 400);
    const quantity = clampNumber(Math.round(input.quantity ?? 1), 1, MAX_QUANTITY);
    const id = buildItemId(product.slug, variants, note);

    setItems((current) => {
      const existing = current.find((item) => item.id === id);
      if (existing) {
        return current.map((item) =>
          item.id === id
            ? { ...item, quantity: clampNumber(item.quantity + quantity, 1, MAX_QUANTITY) }
            : item,
        );
      }
      const newItem: CartItem = {
        id,
        slug: product.slug,
        name: product.name,
        image: product.image,
        unitPrice: product.price,
        quantity,
        variants,
        note,
      };
      return [...current, newItem];
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
  }, []);

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setItems((current) =>
      current.map((item) =>
        item.id === id
          ? { ...item, quantity: clampNumber(Math.round(quantity), 1, MAX_QUANTITY) }
          : item,
      ),
    );
  }, []);

  const updateItemNote = useCallback((id: string, note: string) => {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, note: note.slice(0, 400) } : item)),
    );
  }, []);

  const setOrderNote = useCallback((note: string) => {
    setOrderNoteState(note.slice(0, 600));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setOrderNoteState('');
  }, []);

  const derived = useMemo(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalLines = items.length;
    const subtotal = items.reduce(
      (sum, item) => sum + (item.unitPrice ?? 0) * item.quantity,
      0,
    );
    const quoteItemsCount = items.filter((item) => item.unitPrice === null).length;
    const hasQuoteItems = quoteItemsCount > 0;
    const summary = { items, orderNote, subtotal, hasQuoteItems };
    return {
      totalItems,
      totalLines,
      subtotal,
      quoteItemsCount,
      hasQuoteItems,
      checkoutMessage: buildCartWhatsAppMessage(summary),
      checkoutUrl: buildCartWhatsAppUrl(summary),
    };
  }, [items, orderNote]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      orderNote,
      ...derived,
      isOpen,
      addItem,
      removeItem,
      updateQuantity,
      updateItemNote,
      setOrderNote,
      clearCart,
      openCart,
      closeCart,
    }),
    [
      items,
      orderNote,
      derived,
      isOpen,
      addItem,
      removeItem,
      updateQuantity,
      updateItemNote,
      setOrderNote,
      clearCart,
      openCart,
      closeCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart precisa ser usado dentro de <CartProvider>.');
  }
  return context;
}
