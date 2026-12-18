import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Packet, PacketPage } from "@/components/Packets";
import { PrintButton } from "@/components/PrintButton";
import { lessonWords as w } from "@/content/lessons";
import { allLessons } from "@/lib/lessons";
import s from "./week.module.css";

// One page per lesson plan in content/lesson-plans/, made when the site is built; any other address is a 404.
export const dynamicParams = false;
export const generateStaticParams = async () => (await allLessons()).map((l) => ({ slug: l.slug }));

async function find(params: PageProps<"/free/lessons/[slug]">["params"]) {
  const { slug } = await params;
  return (await allLessons()).find((l) => l.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/free/lessons/[slug]">): Promise<Metadata> {
  const l = await find(params);
  return { title: l.title, description: l.intro };
}

export default async function LessonPlan({ params }: PageProps<"/free/lessons/[slug]">) {
  const l = await find(params);
  return (
    <>
      <PacketPage title={l.title} intro={l.intro}>
        {l.days.map((d, i) => (
          <Packet key={`${d.day}-${i}`} i={i} title={`${d.day}: ${d.name}`} art={d.art} turn={w.turn} open={i === 0}>
            <p className="meta"><b>{d.time}</b> · {w.needLabel}: {d.need}</p>
            <p className="meta"><b>{w.goalLabel}</b> {d.goal}.</p>
            <ol aria-label={w.stepsLabel}>{d.steps.map((step, j) => <li key={j}>{step}</li>)}</ol>
            <p className="meta"><b>{w.groupLabel}:</b> {d.group}</p>
            {d.areas.length > 0 && <p className="meta"><b>{w.areasLabel}:</b> {d.areas.join(" · ")}</p>}
          </Packet>
        ))}
      </PacketPage>
      {/* data-print: the only part of this page that goes on paper (see week.module.css) */}
      <section className={`wrap ${s.week}`} data-print aria-labelledby="week">
        <div className={s.sheet}>
          <p className={s.printTitle}>{l.title}</p>
          <h2 id="week">{w.week.title}</h2>
          <div className={s.screen}>
            <p>{w.week.text}</p>
            <PrintButton label={w.week.print} />
          </div>
          <table>
            <thead>
              <tr><th scope="col">{w.week.day}</th><th scope="col">{w.week.lesson}</th><th scope="col">{w.goalLabel}…</th><th scope="col">{w.areasLabel}</th></tr>
            </thead>
            <tbody>
              {l.days.map((d, i) => (
                <tr key={`${d.day}-${i}`}>
                  <th scope="row">{d.day}</th>
                  <td><b>{d.name}</b> <span>{d.time}</span></td>
                  <td data-label={w.goalLabel}>{d.goal}</td>
                  <td data-label={`${w.areasLabel}:`}>{d.areas.join(" · ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p><b>{w.practiceTitle}:</b> {l.practice}</p>
          <p><b>{w.week.safety}:</b> {l.care}</p>
        </div>
        <p className={s.more}><Link href="/free/lessons">{w.index.title}</Link> · <Link href="/free">{w.backToFree}</Link></p>
      </section>
    </>
  );
}
