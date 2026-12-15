"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/content/site";
import { cart } from "@/content/cart";
import { useCart } from "./useCart";
import s from "./SiteHeader.module.css";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const { count } = useCart();
  return (
    <header className={s.header} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className={`wrap ${s.row}`}>
        <Link href="/" className={s.mark} onClick={() => setOpen(false)}>
          <Image src="/art/daisy.webp" alt="" width={44} height={44} />
          {site.name}
        </Link>
        {/* Shown only once something is in the cart, which needs something really for sale. */}
        {count > 0 && (
          <Link href="/cart" className={s.cart} aria-current={path === "/cart" ? "page" : undefined}>
            {cart.menu} <span>{count}</span>
          </Link>
        )}
        <button type="button" className={s.toggle} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-menu" aria-label="Main" className={s.nav} data-open={open}>
          <ul>
            {site.menu.map((m) => (
              <li key={m.href}><Link href={m.href} aria-current={m.href === path ? "page" : undefined} onClick={() => setOpen(false)}>{m.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
