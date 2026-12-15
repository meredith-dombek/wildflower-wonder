import type { Metadata } from "next";
import Link from "next/link";
import { Packet, PacketPage } from "@/components/Packets";
import { notFound } from "@/content/notfound";

export const metadata: Metadata = { title: "Page not found" };

// Any address that isn't on the site, and a shop product that doesn't exist, lands here.
export default function NotFound() {
  return (
    <PacketPage title={notFound.title} intro={notFound.intro}>
      {notFound.paths.map((p, i) => (
        <Packet key={p.href} i={i} title={p.title} art={p.art}>
          <p>{p.text}</p>
          <Link className="link" href={p.href}>{p.link}</Link>
        </Packet>
      ))}
    </PacketPage>
  );
}
