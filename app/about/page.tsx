import type { Metadata } from "next";
import Link from "next/link";
import { Packet, PacketPage } from "@/components/Packets";
import { about } from "@/content/about";

export const metadata: Metadata = { title: "About", description: about.description };

export default function About() {
  const { story } = about;
  const told = story.text.length > 0;
  return (
    <PacketPage title={about.title} intro={about.intro} after={<p>{about.next} <Link href="/free">{about.nextLink}</Link></p>}>
      {about.parts.map((p, i) => (
        <Packet key={p.title} i={i} title={p.title} art={p.art}><p>{p.text}</p></Packet>
      ))}
      {/* Until the owner writes their story, it stays a pencil packet: no invented biography. */}
      <Packet i={about.parts.length} title={story.title} art={story.art} pencil={!told} tag={told ? undefined : story.soon} wide={told}>
        {told ? (
          <>
            {story.text.map((p) => <p key={p}>{p}</p>)}
            {story.signoff && <p className="signoff">{story.signoff}</p>}
          </>
        ) : (
          <p>{story.placeholder}</p>
        )}
      </Packet>
    </PacketPage>
  );
}
