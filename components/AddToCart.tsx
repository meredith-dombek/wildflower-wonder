"use client";
import Link from "next/link";
import { cart } from "@/content/cart";
import { useCart } from "./useCart";
import s from "./Cart.module.css";

// Only rendered for a product that is really for sale (canBuy). A download goes in once; a kit can go in again.
export function AddToCart({ slug, digital }: { slug: string; digital: boolean }) {
  const { lines, add } = useCart();
  const inCart = lines?.some((l) => l.slug === slug) ?? false;
  return (
    <div className={s.add}>
      {inCart && digital ? (
        <Link className="tab" href="/cart">{cart.see}</Link>
      ) : (
        <button type="button" className="tab" onClick={() => add(slug)} disabled={lines === null}>{cart.add}</button>
      )}
      <p role="status">{inCart && <>{cart.added}{!digital && <> · <Link href="/cart">{cart.see}</Link></>}</>}</p>
    </div>
  );
}
