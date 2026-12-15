import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/content/products";
import { shop } from "@/content/shop";
import { canBuy } from "@/lib/cart";
import { AddToCart } from "@/components/AddToCart";
import { Pages } from "./Pages";
import s from "./product.module.css";

// One page per product in content/products.ts, made when the site is built; any other address is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

async function find(params: PageProps<"/shop/[slug]">["params"]) {
  const { slug } = await params;
  return products.find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const p = await find(params);
  return { title: p.name, description: p.summary };
}

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default async function Product({ params }: PageProps<"/shop/[slug]">) {
  const p = await find(params);
  const words = shop.product;
  const kind = words[p.kind];
  // Not for sale (still being made, or checkout not connected yet): say so, never show a buy button.
  const state = canBuy(p) ? <AddToCart slug={p.slug} digital={p.kind === "digital"} /> : (
    <div className={s.state}><span className="tab-pencil">{shop.soon}</span><p>{kind.soonNote}</p></div>
  );
  return (
    // Each entry names a scroll timeline; the section lets the page list beside the journal follow them.
    <section className={`band edge-a ${s.field}`} style={{ "--scope": ["--inside", ...p.inside.map((_, i) => `--page-${i + 1}`)].join(", ") } as CSSProperties}>
      <article className={s.journal}>
        <Link className={s.back} href={`/shop#${p.category}`}>{words.back}</Link>
        <header className={s.top}>
          <div className={s.words}>
            <h1>{p.name}</h1>
            <p className={s.facts}><span className={s.price}>{money.format(p.price)}</span> <span>Ages {p.ages}</span> <span>{p.format}</span></p>
            <p>{p.summary}</p>
            <p className={s.getIt}>{kind.getIt}</p>
            {"shipping" in kind && <p className={s.unknown}>{kind.shipping}</p>}
            {state}
            {p.inside.length > 0 && <a className={s.look} href="#page-1">{words.lookInside}</a>}
          </div>
          <figure className={s.cover}>
            <Image src={p.cover} alt={p.coverAlt} width={1080} height={1392} sizes="(min-width: 900px) 16rem, 62vw" loading="eager" />
            {p.status === "coming-soon" && <figcaption>{shop.mockup}</figcaption>}
          </figure>
        </header>

        <div className={s.insideHead}>
          <h2>{words.insideTitle}</h2>
          {p.inside.some((i) => i.preview) && <p>{words.pagesNote}</p>}
        </div>
        <Pages items={p.inside} words={words.viewer} />

        <footer className={s.end}>
          {state}
          <Link className={s.back} href={`/shop#${p.category}`}>{words.back}</Link>
        </footer>
      </article>

      <nav className={s.list} aria-label={words.insideTitle}>
        <ol>
          {p.inside.map((item, i) => (
            <li key={item.name}>
              <a href={`#page-${i + 1}`} style={{ "--t": `--page-${i + 1}` } as CSSProperties}>
                {i + 1}<span className="sr-only">. {item.name}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className={s.dots} aria-hidden="true">
        {p.inside.map((item, i) => <span key={item.name} style={{ "--t": `--page-${i + 1}` } as CSSProperties} />)}
      </div>
    </section>
  );
}
