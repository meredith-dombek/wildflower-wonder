import type { Product } from "@/content/products";
import type { CartLine } from "./cart";

// How long a buyer's download links keep working after they pay.
export const DOWNLOAD_DAYS = 30;

// What Stripe is asked to charge: names and prices from content/products.ts, never from the visitor's device.
export const checkoutItems = (lines: CartLine[], forSale: Product[]) =>
  lines.map((l) => {
    const p = forSale.find((x) => x.slug === l.slug)!; // lines come from normalize, so every slug is for sale
    return { quantity: l.qty, price_data: { currency: "usd", unit_amount: Math.round(p.price * 100), product_data: { name: p.name } } };
  });

// The part of a Stripe Checkout Session that says what was bought and whether it's paid.
type Order = { payment_status: string; created: number; metadata: Record<string, string> | null };

// The products a finished order may download right now: paid, bought in this order, links not yet expired.
export function downloadable(order: Order, now = Date.now()): string[] {
  const ageDays = (now / 1000 - order.created) / 86400;
  if (order.payment_status !== "paid" || ageDays > DOWNLOAD_DAYS) return [];
  return (order.metadata?.slugs ?? "").split(",").filter(Boolean);
}
