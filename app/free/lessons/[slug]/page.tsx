import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Packet, PacketPage } from "@/components/Packets";
import { lessons, lessonWords as w } from "@/content/lessons";

// One page per lesson plan in content/lessons.ts, made when the site is built; any other address is a 404.
export const dynamicParams = false;
export const generateStaticParams = () => lessons.map((l) => ({ slug: l.slug }));

async function find(params: PageProps<"/free/lessons/[slug]">["params"]) {
  const { slug } = await params;
  return lessons.find((l) => l.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/free/lessons/[slug]">): Promise<Metadata> {
  const l = await find(params);
  return { title: l.title, description: l.description };
}

export default async function LessonPlan({ params }: PageProps<"/free/lessons/[slug]">) {
  const l = await find(params);
  const after = (
    <>
      <p><b>{l.practice.title}:</b> {l.practice.text}</p>
      <p>{l.care}</p>
      <p><Link href="/free">{w.backToFree}</Link></p>
    </>
  );
  return (
    <PacketPage title={l.title} intro={l.intro} after={after}>
      {l.days.map((d, i) => (
        <Packet key={d.day} i={i} title={`${d.day}: ${d.name}`} art={d.art} turn={w.turn} open={i === 0}>
          <p className="meta"><b>{d.time}</b> · {w.needLabel}: {d.need}</p>
          <ol aria-label={w.stepsLabel}>{d.steps.map((step) => <li key={step}>{step}</li>)}</ol>
          <p className="meta"><b>{w.groupLabel}:</b> {d.group}</p>
        </Packet>
      ))}
    </PacketPage>
  );
}
