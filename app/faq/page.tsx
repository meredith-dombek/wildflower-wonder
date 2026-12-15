import type { Metadata } from "next";
import Link from "next/link";
import { Packet, PacketPage } from "@/components/Packets";
import { faq } from "@/content/faq";

export const metadata: Metadata = { title: "FAQ", description: faq.description };

export default function Faq() {
  return (
    <PacketPage title={faq.title} intro={faq.intro} after={<p>{faq.more} <Link href="/contact">{faq.moreLink}</Link></p>}>
      {faq.questions.map((q, i) => (
        <Packet key={q.question} i={i} title={q.question} art={q.art} pencil={!q.decided} tag={q.decided ? undefined : faq.notDecided} turn={faq.turn} open={i === 0}>
          <p>{q.answer}</p>
        </Packet>
      ))}
    </PacketPage>
  );
}
