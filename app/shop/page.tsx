import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Form from "next/form";
import Image from "next/image";
import Link from "next/link";
import { categories, products } from "@/content/products";
import { shop } from "@/content/shop";
import { searchShop } from "@/lib/shop";
import { canBuy } from "@/lib/cart";
import s from "./shop.module.css";

export const metadata: Metadata = { title: shop.title, description: shop.description };

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default async function Shop({ searchParams }: PageProps<"/shop">) {
  const { q } = await searchParams;
  // The address bar can hold anything: take one short piece of text or nothing.
  const query = (typeof q === "string" ? q : "").trim().slice(0, 80);
  const rows = searchShop(query, categories, products);
  const shown = rows.filter((r) => r.shown);
  const filled = rows.filter((r) => !r.empty);
  // A tray with something in it is twice as wide. Counted before the search so the table keeps its size.
  const units = rows.reduce((n, r) => n + (r.empty ? 1 : 2), 0);

  return (
    <>
      <section className={`wrap ${s.head}`}>
        <div className={s.words}>
          <h1>{shop.title}</h1>
          <p>{shop.intro}</p>
        </div>
        <Form action="/shop" role="search" className={s.glass}>
          <div className={s.lens}>
            <label htmlFor="q">{shop.search.label}</label>
            <div className={s.line}>
              <input key={query} id="q" name="q" type="search" defaultValue={query} placeholder={shop.search.placeholder} maxLength={80} enterKeyHint="search" autoComplete="off" />
              <button type="submit" className="tab">{shop.search.button}</button>
            </div>
          </div>
        </Form>
      </section>

      <section className={`band edge-a ${s.room}`}>
        <p role="status" className={s.status}>
          {query && (shown.length ? `${shop.search.found} “${query}”. ` : `${shop.search.nothing} “${query}”. ${shop.search.tryAgain} `)}
          {query && <Link href="/shop">{shop.search.showAll}</Link>}
        </p>
        <ul key={query} className={s.table} data-search={query ? "" : undefined} style={{ "--units": units } as CSSProperties}>
          <li aria-hidden="true" className={s.top} />
          {shown.map(({ shelf, items, empty }, i) => (
            <li key={shelf.id} id={shelf.id} className={s.tray} data-empty={empty} style={{ "--i": i } as CSSProperties}>
              {/* The name card comes first so the shelf is read before what's on it; CSS stands it in front of the tray. */}
              <div className={s.card}>
                <h2>{shelf.name}</h2>
                <p>{shelf.plan}</p>
                {empty && <span className={s.empty}>{shop.empty}</span>}
              </div>
              <div className={s.box}>
                <Image src={`/art/${empty ? "pencil-" : ""}${shelf.plant}.webp`} alt="" width={250} height={340} className={empty ? s.pencil : s.plant} />
                {items.map((p) => (
                  <article key={p.slug} className={s.product}>
                    <Image src={p.cover} alt={p.coverAlt} width={900} height={1160} sizes="10rem" className={s.cover} />
                    <div className={s.facts}>
                      <h3><Link href={`/shop/${p.slug}`}>{p.name}</Link></h3>
                      <p className={s.price}>{money.format(p.price)}</p>
                      <p>Ages {p.ages}</p>
                      {!canBuy(p) && <span className="tab-pencil">{shop.soon}</span>}
                      {p.status === "coming-soon" && <p className={s.note}>{shop.mockup}</p>}
                    </div>
                  </article>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className={`band edge-b ${s.ground}`}>
        <div aria-hidden="true" className={s.feet} />
        {filled.length > 0 && filled.length < rows.length && (
          <div className="wrap">
            <p>
              {shop.pointer}{" "}
              {filled.map((r, i) => (
                <span key={r.shelf.id}>{i > 0 && " and "}<Link href={`/shop#${r.shelf.id}`}>{r.shelf.name}</Link></span>
              ))}.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
