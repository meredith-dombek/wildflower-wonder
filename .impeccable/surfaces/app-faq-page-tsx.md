---
version: 1
slug: "app-faq-page-tsx"
primary_target: "app/faq/page.tsx"
related_targets: ["app/about/page.tsx","app/free/page.tsx","app/contact/page.tsx","components/Packets.tsx"]
---

# The packet pages: About, FAQ, Free activities, Contact

Scope: `/about`, `/faq`, `/free`, `/contact`, one family sharing `components/Packets.tsx`. Visitor mode: Read.
Audience and job: a grown-up, mostly on a phone, wanting a quick true answer: who is behind this, can I buy yet,
what ages, is there something free to do today, how do I reach you. Action: read an answer; on Free, take an
activity outside now; links onward to the pack, the shop, FAQ and Free.
Owner answers (2026-12-09): About = the business from the brief plus a marked spot for the owner's story; Contact =
honest "coming soon", no form, a marked spot for a future email; Free = short outdoor activities written on the page,
printable freebies pencil "coming soon"; menu = all four in the footer, "Free activities" and "About" also in the top menu.
Policies (refunds, shipping, classroom use) are not decided and say so. Content lives in `content/about.ts`,
`content/faq.ts`, `content/free.ts`, `content/contact.ts`. Chosen from three dealt layouts on 2026-12-09.

## Direction contract

THESIS: Every answer is a paper seed packet planted in the meadow: a painted subject and a plain title on the front,
the how-to on the back. Refuses the help-centre template of a grey accordion list and the about-page hero photo.

OWN-WORLD: Cream sky band with the page title in moss Caprasimo; below, the sage band's scissor edge with packets
standing in its grass. A packet is paper, tan-pale or rose-pale stock with a darker folded flap on top, uneven cut
corners, a soft brown contact shadow, a small tilt that alternates, one existing painted piece from `public/art`.
Packets differ in width, height, stock and art, never a grid of twins. Not-decided answers and unreleased things are
pencil packets: dashed brown outline on paper, pencil art, a pencil tab.

STORY: I find my question on a packet front, turn it over and read a short true answer; I learn the pack can't be bought
yet and which policies aren't decided; on Free I pick an activity and go outside with my child; on Contact I learn
there's no way to reach the owner through the site yet and where answers are instead.

FIRST VIEWPORT: Header, then the title (left, ~4rem) and a two-line intro beside it on cream. The sage band begins
at about 45% of the viewport; the first row of packets straddles its edge, bottoms in the grass. On FAQ and Free the
first packet stands open, wider, showing its back. On phones: title, intro, then packets in one column.
Signature interaction: tapping a packet front turns it over (native details/summary): it widens, lifts and settles,
and the back's words slide up into place. Motion grammar: lift, small turn, settle, cubic-bezier(.16, 1, .3, 1).

FORM: Seed packets, position 5 of 7. seed:650b27be96063fdd

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
