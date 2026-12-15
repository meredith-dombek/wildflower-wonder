"use client";
import Link from "next/link";
import { cart } from "@/content/cart";
import { products } from "@/content/products";
import { totalCents } from "@/lib/cart";
import { Packet, PacketPage } from "./Packets";
import { useCart } from "./useCart";
import s from "./Cart.module.css";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const KIT_CHOICES = Array.from({ length: 10 }, (_, i) => i + 1); // matches the cart's limit for a kit

export function CartView() {
  const { lines, forSale, setQty, remove } = useCart();
  const shopLink = <Link className="link" href="/shop">{cart.shopLink}</Link>;
  return (
    <PacketPage title={cart.title} intro={cart.intro}>
      {lines === null ? null : lines.length === 0 ? (
        // An empty cart is drawn in pencil, like every other empty thing on the site.
        <Packet i={0} title={cart.empty.title} art={cart.empty.art} pencil tag={cart.empty.soon}>
          <p>{forSale.length ? cart.empty.text : cart.empty.nothingForSale}</p>
          {shopLink}
        </Packet>
      ) : (
        <Packet i={0} title={cart.listTitle} art={cart.listArt} wide>
          <ul className={s.lines}>
            {lines.map((l) => {
              const p = products.find((x) => x.slug === l.slug)!; // normalize keeps only known products
              return (
                <li key={l.slug} className={s.line}>
                  <Link href={`/shop/${p.slug}`} className={s.name}>{p.name}</Link>
                  {p.kind === "physical" && (
                    <label className={s.qty}>
                      {cart.qty}
                      <select value={l.qty} onChange={(e) => setQty(l.slug, Number(e.target.value))}>
                        {KIT_CHOICES.map((n) => <option key={n}>{n}</option>)}
                      </select>
                    </label>
                  )}
                  <span className={s.price}>{money.format((Math.round(p.price * 100) * l.qty) / 100)}</span>
                  <button type="button" className={s.remove} onClick={() => remove(l.slug)}>
                    {cart.remove}<span className="sr-only"> {p.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <p className={s.total}>{cart.total} <span>{money.format(totalCents(lines, forSale) / 100)}</span></p>
        </Packet>
      )}
    </PacketPage>
  );
}
