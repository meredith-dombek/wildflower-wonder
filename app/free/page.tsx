import type { Metadata } from "next";
import { Packet, PacketPage } from "@/components/Packets";
import { free } from "@/content/free";

export const metadata: Metadata = { title: "Free activities", description: free.description };

export default function Free() {
  return (
    <PacketPage title={free.title} intro={free.intro} after={<p>{free.care}</p>}>
      {free.activities.map((a, i) => (
        <Packet key={a.name} i={i} title={a.name} art={a.art} turn={free.turn} open={i === 0}>
          <p className="meta"><b>{a.time}</b> · {free.needLabel}: {a.need}</p>
          <ol aria-label={free.stepsLabel}>{a.steps.map((step) => <li key={step}>{step}</li>)}</ol>
        </Packet>
      ))}
      <Packet i={free.activities.length} title={free.printables.name} art="butterfly" pencil tag={free.printables.soon}>
        <p>{free.printables.text}</p>
      </Packet>
    </PacketPage>
  );
}
