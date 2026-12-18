import type { Metadata } from "next";
import Link from "next/link";
import { Packet, PacketPage } from "@/components/Packets";
import { free } from "@/content/free";
import { lessonWords } from "@/content/lessons";
import { allLessons } from "@/lib/lessons";

export const metadata: Metadata = { title: "Free activities", description: free.description };

export default async function Free() {
  const lessons = await allLessons();
  const lessonFor = (activity: string) => lessons.find((l) => l.activity === activity); // newest first, so the newest week wins
  const n = free.activities.length;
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
      {lessons.length > 0 && (
        <Packet i={n} title={lessonWords.onFree.name} art={lessonWords.onFree.art}>
          <p>{lessonWords.onFree.text}</p>
          <Link className="link" href="/free/lessons">{lessonWords.onFree.link}</Link>
        </Packet>
      )}
      <Packet i={n + 1} title={free.printables.name} art="butterfly" pencil tag={free.printables.soon}>
        <p>{free.printables.text}</p>
      </Packet>
    </PacketPage>
  );
}
