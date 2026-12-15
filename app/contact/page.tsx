import type { Metadata } from "next";
import Link from "next/link";
import { Packet, PacketPage } from "@/components/Packets";
import { contact } from "@/content/contact";

export const metadata: Metadata = { title: "Contact", description: contact.description };

export default function Contact() {
  const { email, reach } = contact;
  return (
    <PacketPage title={contact.title} intro={email ? contact.introWithEmail : contact.intro}>
      {/* No email yet means no way to write: a pencil packet, never a form that goes nowhere. */}
      <Packet i={0} title={reach.title} art={reach.art} pencil={!email} tag={email ? undefined : reach.soon}>
        <p>{email ? reach.withEmail : reach.notYet}</p>
        {email && <a className="link" href={`mailto:${email}`}>{email}</a>}
      </Packet>
      {contact.elsewhere.map((e, i) => (
        <Packet key={e.href} i={i + 1} title={e.title} art={e.art}>
          <p>{e.text}</p>
          <Link className="link" href={e.href}>{e.link}</Link>
        </Packet>
      ))}
    </PacketPage>
  );
}
