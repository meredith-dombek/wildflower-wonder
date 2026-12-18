"use client";
import { useEffect } from "react";
import { useCart } from "./useCart";

// On the thank-you page of a paid order: what was in the cart has been bought, so empty it.
export function ClearCart() {
  const { lines, clear } = useCart();
  useEffect(() => { if (lines?.length) clear(); }, [lines, clear]);
  return null;
}
