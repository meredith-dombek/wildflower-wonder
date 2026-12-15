import type { Product } from "@/content/products";

// What the visitor's device keeps: which product and how many. Names and prices always come from content/products.ts.
export type CartLine = { slug: string; qty: number };

// shortcut: nothing can be bought until Step 5 connects payment and delivery; that step replaces this with the real check.
export const checkoutConnected = false;

// For sale = marked available AND checkout really works. Anything else never reaches the cart.
export const canBuy = (p: Product) => p.status === "available" && checkoutConnected;

const MAX_KITS = 10; // a download is always 1; a kit in a box up to this many

// The one rule every load and change goes through: only products for sale, one line each, sensible amounts.
// `raw` can be anything (it comes from the device's storage), so nothing about it is trusted.
export function normalize(raw: unknown, forSale: Product[]): CartLine[] {
  const qty = new Map<string, number>();
  for (const line of Array.isArray(raw) ? raw : []) {
    const slug = line?.slug, n = Math.floor(Number(line?.qty));
    if (typeof slug !== "string" || !(n > 0)) continue;
    qty.set(slug, (qty.get(slug) ?? 0) + n);
  }
  return forSale.flatMap((p) => {
    const n = qty.get(p.slug);
    return n ? [{ slug: p.slug, qty: p.kind === "digital" ? 1 : Math.min(n, MAX_KITS) }] : [];
  });
}

export const add = (lines: CartLine[], slug: string, forSale: Product[]) => normalize([...lines, { slug, qty: 1 }], forSale);
export const setQty = (lines: CartLine[], slug: string, qty: number, forSale: Product[]) =>
  normalize(lines.map((l) => (l.slug === slug ? { slug, qty } : l)), forSale);
export const remove = (lines: CartLine[], slug: string) => lines.filter((l) => l.slug !== slug);

// In cents, so 3 × $6.99 is exactly $20.97.
export const totalCents = (lines: CartLine[], forSale: Product[]) =>
  lines.reduce((sum, l) => sum + Math.round((forSale.find((p) => p.slug === l.slug)?.price ?? 0) * 100) * l.qty, 0);
