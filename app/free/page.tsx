import type { Metadata } from "next";
import Link from "next/link";
import { Packet, PacketPage } from "@/components/Packets";
import { free } from "@/content/free";
import { lessons, lessonWords } from "@/content/lessons";

export const metadata: Metadata = { title: "Free activities", description: free.description };

const lessonFor = (activity: string) => lessons.find((l) => l.activity === activity);
const ownPackets = lessons.filter((l) => l.linkFromFree); // lesson plans with a packet of their own here

export default function Free() {
  return (
    <PacketPage title={free.title} intro={free.intro} after={<p>{free.care}</p>}>
      {free.activities.map((a, i) => {
        const lesson = lessonFor(a.name);
        return (
          <Packet key={a.name} i={i} title={a.name} art={a.art} turn={free.turn} open={i === 0}>
            <p className="meta"><b>{a.time}</b> · {free.needLabel}: {a.need}</p>
            <ol aria-label={free.stepsLabel}>{a.steps.map((step) => <li key={step}>{step}</li>)}</ol>
            {lesson && <Link className="link" href={`/free/lessons/${lesson.slug}`}>{lessonWords.fromActivity}</Link>}
          </Packet>
        );
      })}
      {ownPackets.map((l, i) => (
        <Packet key={l.slug} i={free.activities.length + i} title={l.linkFromFree!.name} art={l.linkFromFree!.art}>
          <p>{l.linkFromFree!.text}</p>
          <Link className="link" href={`/free/lessons/${l.slug}`}>{l.linkFromFree!.link}</Link>
        </Packet>
      ))}
      <Packet i={free.activities.length + ownPackets.length} title={free.printables.name} art="butterfly" pencil tag={free.printables.soon}>
        <p>{free.printables.text}</p>
      </Packet>
    </PacketPage>
  );
}
