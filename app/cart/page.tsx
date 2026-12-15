import type { Metadata } from "next";
import { CartView } from "@/components/CartView";
import { cart } from "@/content/cart";

export const metadata: Metadata = { title: cart.title, robots: { index: false } };

export default function Cart() {
  return <CartView />;
}
