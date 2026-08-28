"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

/**
 * The basket.
 *
 * Entirely in the browser: there is no checkout, no order and no server to
 * send one to, and the products it holds are placeholders (see
 * products-demo.ts). It exists so the boutique pages behave like a shop
 * front — you can add something, see it counted, change your mind — not
 * because anything is for sale.
 *
 * Lines are keyed by product id, which already includes the shop slug, so the
 * same article at two shops stays two lines and adding a second of the same
 * thing increments rather than duplicates.
 */

export type CartLine = {
  /** Product id — `<store-slug>-<n>`, unique across the app. */
  id: string;
  name: string;
  variant: string;
  price: number;
  image?: string;
  storeSlug: string;
  storeName: string;
  qty: number;
};

type CartValue = {
  lines: CartLine[];
  /** Total number of articles, not number of lines. */
  count: number;
  /** Sum in whole dirhams. */
  total: number;
  add: (line: Omit<CartLine, "qty">) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  open: boolean;
  setOpen: (open: boolean) => void;
};

const CartContext = createContext<CartValue | null>(null);

const STORAGE_KEY = "mvrshop_cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);

  // Restored after mount, never during render: reading localStorage on the
  // server is impossible, and reading it while rendering on the client would
  // make the first paint disagree with the server's, which React reports as a
  // hydration error. An empty basket for one frame is the correct price.
  useEffect(() => {
    let stored: CartLine[] | null = null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : null;
      if (Array.isArray(parsed)) stored = parsed as CartLine[];
    } catch {
      // Private mode, blocked storage, or something else's data under our key.
      // A basket is not worth an error boundary.
    }

    // Through a frame rather than set here: a synchronous setState in an
    // effect body is the cascading-render pattern the hooks lint rejects.
    if (!stored) return;
    const raf = requestAnimationFrame(() => setLines(stored));
    return () => cancelAnimationFrame(raf);
  }, []);

  // Persist — but never on the mount pass. The restore above only *queues* its
  // update, so on the first run this effect still sees the empty array we
  // started with, and writing that would wipe a stored basket before it had
  // been read back. Skipping one pass means the first write is the restored
  // value, or the first real change if there was nothing stored.
  const settled = useRef(false);

  useEffect(() => {
    if (!settled.current) {
      settled.current = true;
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Same as above: storage can simply be unavailable.
    }
  }, [lines]);

  // Close on Escape whenever the drawer is showing.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const add = useCallback((line: Omit<CartLine, "qty">) => {
    setLines((prev) => {
      const at = prev.findIndex((l) => l.id === line.id);
      if (at === -1) return [...prev, { ...line, qty: 1 }];
      const next = [...prev];
      next[at] = { ...next[at], qty: next[at].qty + 1 };
      return next;
    });
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.id !== id)
        : prev.map((l) => (l.id === id ? { ...l, qty } : l)),
    );
  }, []);

  const remove = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<CartValue>(() => {
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.price, 0),
      add,
      setQty,
      remove,
      clear,
      open,
      setOpen,
    };
  }, [lines, add, setQty, remove, clear, open]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
