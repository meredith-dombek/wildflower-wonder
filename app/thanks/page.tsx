import type { Metadata } from "next";
import { ClearCart } from "@/components/ClearCart";
import { Packet, PacketPage } from "@/components/Packets";
import { checkout } from "@/content/checkout";
import { contact } from "@/content/contact";
import { products } from "@/content/products";
import { downloadable } from "@/lib/orders";
import { findOrder } from "@/lib/stripe";

export const metadata: Metadata = { title: checkout.pageTitle, robots: { index: false } };

// Where Stripe sends a buyer after paying. Whether it's paid comes from Stripe itself, never from the address.
export default async function Thanks({ searchParams }: PageProps<"/thanks">) {
  const raw = (await searchParams).session_id;
  const id = typeof raw === "string" ? raw : "";
  const order = await findOrder(id);
  const items = order ? downloadable(order).flatMap((slug) => products.filter((p) => p.slug === slug)) : [];

  if (order && items.length) {
    const t = checkout.thanks;
    return (
      <PacketPage title={t.title} intro={t.intro} after={<p>{t.keep}</p>}>
        <ClearCart />
        <Packet i={0} title={t.downloadsTitle} art={t.art} wide>
          {items.map((p) => (
            <a key={p.slug} className="tab" href={`/api/download/${p.slug}?session=${encodeURIComponent(id)}`} download>
              {t.download} {p.name}
            </a>
          ))}
        </Packet>
      </PacketPage>
    );
  }

  // Paid by a method that takes a moment (Stripe says "unpaid" until it clears), or no such order / expired.
  const w = order?.status === "complete" && order.payment_status === "unpaid" ? checkout.waiting : checkout.missing;
  return (
    <PacketPage title={w.title} intro={w.intro}>
      <Packet i={0} title={w.title} art={w.art} pencil tag={w.soon}>
        <p>{w.text}</p>
        {w === checkout.missing && contact.email && <a className="link" href={`mailto:${contact.email}`}>{contact.email}</a>}
      </Packet>
    </PacketPage>
  );
}
