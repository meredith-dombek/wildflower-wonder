# Decisions

Settled choices and why. Check this before proposing an alternative. To change a
decision, add a new entry that supersedes the old one; don't edit history.

Format: `## YYYY-MM-DD — Title` · **Decision** · **Why** · (optional) **Supersedes**

---

## 2026-11-25 — React / Next.js web app
**Decision:** wildflower-wonder will be a React / Next.js web app.
**Why:** Derek's choice at repo setup; the reason wasn't given. Version, styling and hosting are open.

## 2026-11-25 — Agent tools come from plugins
**Decision:** agent-kit (`agent-kit@derekadombek`) and Impeccable (`impeccable@impeccable`) are
enabled in `.claude/settings.json`. No hook or skill copies in this repo.
**Why:** same as Derek's other repos: a plugin updates in one place, copies have to be updated per repo.

## 2026-11-25 — Impeccable on every UI change
**Decision:** edits to `UI_PATHS` in `.claude/agent-kit.conf` are blocked until the session has loaded
Impeccable. The globs are broad until the app is scaffolded; then narrow them to its real folders.
**Why:** a skill otherwise loads only when the agent thinks the task matches, so UI work can skip it.

## 2026-11-25 — Cut-paper meadow
**Decision:** one painted cut-paper world, sky to soil, for the whole site. `DESIGN.md` records it. Built
code-led, with art drawn in `art/` and rendered to images.
**Why:** chosen by the user from three looks. It carries the brief's colors and motifs, matches what preschoolers
make, and unreleased products can honestly show as pencil outlines. Original art needs no licences.

## 2026-11-25 — Plain CSS, few dependencies
**Decision:** Next.js 16.4, TypeScript, plain CSS (tokens in `app/theme.css`, CSS modules per component). No Tailwind,
no UI kit, no CMS.
**Why:** the owner is a beginner: one file of named colors and a few files of words are easier to edit than a framework.

## 2026-11-25 — Words and products live in content/
**Decision:** all copy, products, categories and menu links are in `content/*.ts`.
**Why:** adding a product must be copying one block, not a rebuild. TypeScript catches a missing field before publishing.

## 2026-11-25 — Build in steps
**Decision:** one reviewable step at a time, in `PLAN.md` order. Links appear only when their page exists.
**Why:** the user said it needn't be one shot.

## 2026-11-25 — UI gate narrowed
**Decision:** `UI_PATHS` is now `app/*.tsx`, `app/*.css`, `components/`, `art/`, `public/`, `DESIGN.md`. `content/` is not gated.
**Why:** the app is scaffolded; word and price changes don't need the design skill.
**Supersedes:** the broad globs in "Impeccable on every UI change"; the rule itself stands.

## 2026-12-06 — pstack and ponytail added
**Decision:** the project also uses `pstack@pstack-claude` (plans and runs each task) and `ponytail@ponytail` (keeps code simple), enabled in `.claude/settings.json` and listed in `PLUGINS`.
**Why:** agent-kit's standard set for every repo. Impeccable still wins on UI work; agent-kit's `PLAN.md` and handoff still carry work between sessions (rules in `CLAUDE.md`).

## 2026-12-07 — Page previews: line art with a little color, marked "Mockup" on the page
**Decision:** the nine Explorer Pack page previews are mostly pencil line art (for coloring, tracing and ticking off), painted
only where color helps a young child (hunt pictures, leaves, bugs, matching, certificate). Each image says "Mockup" in its
footer. They are drawn in `art/mockups.mjs` and saved as `public/products/my-little-nature-explorer-pack/page-N-<name>.webp`.
The product page shows them; Home doesn't.
**Why:** the owner picked the look and placement on 2026-12-07. Line art is cheap to print and matches "pencil = not finished".
The label is inside the image so a preview opened on its own still says it isn't the real page.

## 2026-12-07 — Shop: the nature table, searched from the address bar
**Decision:** `/shop` is a preschool nature table: one tray per shelf with a name card in front, a magnifying-glass search
(`app/shop/`, words in `content/shop.ts`, direction in `.impeccable/surfaces/app-shop-page-tsx.md`). Search is a plain GET
form (`next/form`, `?q=`) read on the server: every word typed must appear in a shelf's name or plan, or in a product's name,
description, format or contents (`lib/shop.ts`, tested by `npm test`). A word in an empty shelf shows that shelf, still empty.
The menu's "Shop" and both Home buttons go to `/shop`; Home's shelf row stays as a preview.
**Why:** the owner picked the layout from three on 2026-12-07 and chose products-and-shelves search and the links. A GET form
works without JavaScript, gives each search its own address, and keeps the Back button working; with a handful of products
a server-side filter needs no search service. The page renders per request because it reads the address bar.

## 2026-12-07 — A shelf is empty when no product is in it
**Decision:** the hand-set `open` flag on shelves is gone. Home and the Shop both ask `searchShop` with no words, and a shelf
is painted only when a product in `content/products.ts` has its category.
**Why:** one fact in one place. A flag could paint a shelf with nothing on it, which the brief forbids, and the owner would
have had to change two things to add a product to a new shelf.
**Supersedes:** the `open: true / false` instructions in the owner guide's "Color in a shop shelf".

## 2026-12-07 — Product page: a field journal, one page per product at /shop/<slug>
**Decision:** each product in `content/products.ts` gets a page at `/shop/<slug>` (`app/shop/[slug]/`), built when the
site is built; any other address is a 404. It is a spiral-bound nature journal: the product's details and cover at the top,
then each thing inside taped in with its number, name and what a child does with it (`inside: { name, about?, preview? }`).
A page with a preview opens large in a viewer (the browser's own `<dialog>`: Next, Previous, Close, arrow keys, Esc); without
JavaScript the link opens the picture. A list of pencil circles beside the journal colors itself in as the reader passes each
page (CSS scroll-driven animation; where a browser can't, the circles stay pencil). `kind` picks the "how you get it" words;
a kit also shows a pencil note that shipping isn't decided. The Shop's pack, Home's "See inside the pack" button and the
menu's "The first pack" all go there. Words are in `content/shop.ts` under `product`; direction in
`.impeccable/surfaces/app-shop-slug-page-tsx.md`.
**Why:** the owner chose the field journal from three dealt layouts and the viewer, kit and link answers on 2026-12-07.
One item holding its name, note and picture keeps a page's facts together when the real pages replace the mockups. The kit
side was checked with temporary test data, then removed, because no kit, price or shipping policy exists yet.

## 2026-12-09 — About, FAQ, Free activities, Contact: seed packets
**Decision:** `/about`, `/faq`, `/free` and `/contact` share one layout, seed packets planted in the sage band
(`components/Packets.tsx`; words in `content/about.ts`, `faq.ts`, `free.ts`, `contact.ts`; direction in
`.impeccable/surfaces/app-faq-page-tsx.md`). A packet has a painting and a title on the front; on FAQ and Free it turns over
(the browser's own `<details>`) to show the answer or the steps on its back. About's story, Contact's email and the undecided
policies (classroom use, refunds, kit shipping) are pencil packets until the owner fills them in; each changes by
editing one field (`story.text`, `email`, `decided`). Free activities are written on the page, no download; free printables
are a pencil "Coming soon" packet. The top menu adds "Free activities" and "About"; FAQ and Contact are footer-only
(`site.footerOnly`). The 404 page is a separate PLAN item.
**Why:** the owner chose the seed-packet layout from three dealt sketches and answered the about, contact, free and menu
questions on 2026-12-09. `<details>` turns a packet over without JavaScript and works with a keyboard. Each placeholder is
one field so the owner can make it real without touching a page.

## 2026-12-11 — About: the owner's story in paragraphs, on a wide packet
**Decision:** `story.text` in `content/about.ts` is a list of paragraphs plus a `signoff` line, not one string. The
story packet takes the `wide` option of `Packet`: its own row, 39rem wide, with the sign-off in rose-deep Caprasimo.
An empty list still shows the pencil packet. Supersedes the "one field `story.text`" detail of the 2026-12-09 entry.
**Why:** the owner disliked the story as one long paragraph; in a 17rem packet it also became a tall, narrow column.

## 2026-12-11 — 404 page: seed packets pointing back
**Decision:** `app/not-found.tsx` (words in `content/notfound.ts`) is a seed-packet page, "Oops! This trail ends here",
with three packets linking to Home, Shop and Free activities. The plain root `not-found.tsx`, not the experimental
`global-not-found`: the site has one root layout, so header, footer and fonts come for free. It also catches
`notFound()` from `/shop/[slug]`. Both return status 404; Next adds noindex.
**Why:** a lost visitor gets the same world as the rest of the site and three real ways back, with no new component.

## 2026-12-14 — Classroom use and refunds (owner's policies)
**Decision:** Classroom: one purchase covers the buyer's own family or own single class or group, unlimited prints;
no sharing with other teachers or families, posting online or reselling. Refunds: printables are final sale, but a file
that won't open, is damaged or is the wrong pack gets a working file or a refund. Kit shipping stays "not decided"
until kits exist. Business email: owner hasn't made one yet; Contact stays pencil.
**Why:** the owner chose these on 2026-12-14 from options the agent laid out (written in `content/faq.ts`).

## 2026-12-14 — Business email
**Decision:** Contact shows `wildflowerandwonder1@gmail.com` (owner's new business Gmail, written lowercase) as a
mailto link. Plan: switch to hello@<domain>, forwarded to it, when the domain is bought (Step 7).
**Why:** the owner created it on 2026-12-14; it supersedes "Business email: owner hasn't made one yet" above.

## 2026-12-14 — Cart: on the device, only things really for sale
**Decision:** The cart is kept in the browser's localStorage as `{ slug, qty }` only; names and prices always come from
`content/products.ts`. Every load and change goes through `normalize` (`lib/cart.ts`, tested): unknown or not-for-sale
products drop out, duplicates merge, a download is 1, a kit 1–10. "For sale" is `canBuy` = `status: "available"` AND
`checkoutConnected`, which is `false` until Step 5 connects payment and delivery. So today no "Add to cart" button or
header Cart link shows, and `/cart` (noindex) says nothing can be bought yet. No checkout button: that is Step 5.
**Why:** the brief's rule that nothing may look purchasable until file, payment and delivery work; a stored price or
product can't be trusted, so the device holds only what to look up.

## 2026-12-14 — Free lesson plan: a week of scavenger walks
**Decision:** `/free/lesson-plan` (words in `content/lesson.ts`) is a seed-packet page: five day packets (Monday to
Friday, 15–20 minutes each) that turn over to show time, materials, steps and a "With a group" tip; Monday starts open.
It ends with what children practice, a safety note and a link back. The Free activities page links to it with a painted
packet. Not in the top menu. Packet titles now use `text-wrap: balance`.
**Why:** the owner chose a free page, a nature scavenger walk theme, a week of short lessons, written for parents and
teachers both, on its own page linked from Free (2026-12-14). The lesson text is the agent's draft for the owner to review.

## 2026-12-14 — Lesson plans: one page per plan, linked from each free activity
**Decision:** Supersedes the address and file in the entry above. All lesson plans live in `content/lessons.ts` (a list)
and share one page, `/free/lessons/<slug>` (built per plan; unknown slugs 404). Four exist: scavenger-walks (own
packet on Free), colors, leaves, listening (each linked from its free activity's packet by `activity:` name). A
week each, same shape. `lib/lessons.test.mjs` checks unique slugs, that `activity` names a real free activity, that
every plan is reachable from Free, and that every painting exists. The nine pack-page plans wait for the pack.
**Why:** the owner asked for a lesson plan per activity, chose all of them and the week format (2026-12-14). Lesson
texts are the agent's drafts for the owner to review.
