"use client";
import { useSyncExternalStore } from "react";
import { products } from "@/content/products";
import { add, canBuy, normalize, remove, setQty, type CartLine } from "@/lib/cart";

// The cart lives in this browser's storage, so it survives a reload and shows in every tab.
const KEY = "wildflower-wonder-cart";
const forSale = products.filter(canBuy);
const listeners = new Set<() => void>();

let raw: string | null | undefined; // what storage held when `lines` was read
let lines: CartLine[] = [];
function read(): CartLine[] {
  let now: string | null = null;
  try { now = localStorage.getItem(KEY); } catch {} // storage can be blocked (private mode, settings): then the cart is empty
  if (now !== raw) {
    raw = now;
    try { lines = normalize(JSON.parse(now ?? "[]"), forSale); } catch { lines = []; }
  }
  return lines;
}
function write(next: CartLine[]) {
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  listeners.forEach((l) => l());
}
function subscribe(l: () => void) {
  listeners.add(l);
  window.addEventListener("storage", l); // another tab changed it
  return () => { listeners.delete(l); window.removeEventListener("storage", l); };
}

// null until the browser has read the cart, so the server's empty page never flashes "empty" over a full cart.
export function useCart() {
  const cart = useSyncExternalStore(subscribe, read, () => null);
  return {
    lines: cart,
    count: cart?.reduce((n, l) => n + l.qty, 0) ?? 0,
    forSale,
    add: (slug: string) => write(add(read(), slug, forSale)),
    setQty: (slug: string, qty: number) => write(setQty(read(), slug, qty, forSale)),
    remove: (slug: string) => write(remove(read(), slug)),
    clear: () => write([]),
  };
}
