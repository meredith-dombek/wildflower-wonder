import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import s from "./Packets.module.css";

// A page of seed packets: the title on the cream sky, the packets planted in the sage band below.
export function PacketPage({ title, intro, children, after }: { title: string; intro: string; children: ReactNode; after?: ReactNode }) {
  return (
    <>
      <section className={`wrap ${s.head}`}>
        <h1>{title}</h1>
        <p>{intro}</p>
      </section>
      <section className={`band edge-a ${s.bed}`}>
        <ul className={`wrap ${s.row}`}>{children}</ul>
        {after && <div className={`wrap ${s.after}`}>{after}</div>}
      </section>
    </>
  );
}

type PacketProps = {
  i: number; // its place in the row: picks the paper and the tilt
  title: string;
  art: string; // a painting in public/art
  pencil?: boolean; // not real or not decided yet: drawn in pencil
  tag?: string; // pencil tab on the front, e.g. "Not decided yet"
  turn?: { over: string; back: string }; // set to make the packet turn over to show its back
  open?: boolean; // a turning packet that starts turned over
  wide?: boolean; // a long read, e.g. the owner’s story: its own row, wide enough for paragraphs
  children: ReactNode; // the back of the packet
};

export function Packet({ i, title, art, pencil = false, tag, turn, open, wide, children }: PacketProps) {
  const front = (
    <>
      <Image src={`/art/${pencil ? "pencil-" : ""}${art}.webp`} alt="" width={400} height={400} sizes="12rem" className={s.art} />
      <h2>{title}</h2>
      {tag && <span className={`tab-pencil ${s.tag}`}>{tag}</span>}
    </>
  );
  return (
    <li className={s.packet} data-pencil={pencil} data-turn={turn ? "" : undefined} data-wide={wide ? "" : undefined} style={{ "--i": i } as CSSProperties}>
      {turn ? (
        <details open={open}>
          <summary className={s.front}>
            {front}
            <span className={s.hint} data-when="closed">{turn.over}</span>
            <span className={s.hint} data-when="open">{turn.back}</span>
          </summary>
          <div className={s.back}>{children}</div>
        </details>
      ) : (
        <>
          <div className={s.front}>{front}</div>
          <div className={s.back}>{children}</div>
        </>
      )}
    </li>
  );
}
