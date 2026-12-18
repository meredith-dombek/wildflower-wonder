"use client";
import Link from "next/link";
import { useState } from "react";
import { cart } from "@/content/cart";
import { checkout } from "@/content/checkout";
import { products } from "@/content/products";
import { totalCents, type CartLine } from "@/lib/cart";
import { Packet, PacketPage } from "./Packets";
import { useCart } from "./useCart";
import s from "./Cart.module.css";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const KIT_CHOICES = Array.from({ length: 10 }, (_, i) => i + 1); // matches the cart's limit for a kit

// Sends the cart to the server, which opens Stripe's payment page; it says so plainly if that fails.
function CheckOut({ lines }: { lines: CartLine[] }) {
  const [state, setState] = useState<"idle" | "going" | "failed">("idle");
  async function go() {
    setState("going");
    const res = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lines }) }).catch(() => null);
    const url = res?.ok ? ((await res.json()) as { url?: string }).url : undefined;
    if (url) window.location.assign(url);
    else setState("failed");
  }
  return (
    <div className={s.pay}>
      <button type="button" className="tab" onClick={go} disabled={state === "going"}>{state === "going" ? checkout.going : checkout.button}</button>
      <p role="status">{state === "failed" ? checkout.failed : checkout.note}</p>
    </div>
  );
}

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
          <CheckOut lines={lines} />
        </Packet>
      )}
    </PacketPage>
  );
}
