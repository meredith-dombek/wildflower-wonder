import type { Metadata } from "next";
import Link from "next/link";
import { Packet, PacketPage } from "@/components/Packets";
import { lessonWords as w } from "@/content/lessons";
import { allLessons } from "@/lib/lessons";
import { AREAS } from "@/keystatic.config";

export const metadata: Metadata = { title: w.index.title, description: w.index.description };

// Every lesson plan the owner has written, newest first, one packet each.
export default async function Lessons() {
  const lessons = await allLessons();
  return (
    <PacketPage title={w.index.title} intro={w.index.intro} after={<p><Link href="/free">{w.backToFree}</Link></p>}>
      {lessons.map((l, i) => {
        const areas = AREAS.filter((a) => l.days.some((d) => d.areas.includes(a)));
        return (
          <Packet key={l.slug} i={i} title={l.title} art={l.art}>
            <p>{l.intro}</p>
            {areas.length > 0 && <p className="meta"><b>{w.areasLabel}:</b> {areas.join(" · ")}</p>}
            <Link className="link" href={`/free/lessons/${l.slug}`}>{w.index.open}</Link>
          </Packet>
          );
      })}
    </PacketPage>
  );
}
