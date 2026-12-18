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

## 2026-12-15 — Checkout and downloads: Stripe Checkout, no database
**Decision:** Step 5's first item is split: payment + private downloads now; order email (Resend) waits for a domain,
since Resend only emails customers from a verified domain. Payment is Stripe Checkout (hosted page; only the secret key
`STRIPE_SECRET_KEY` in `.env.local` / the host). `POST /api/checkout` re-runs the cart's `normalize` and prices
from content, then creates a Checkout Session with the bought slugs in its metadata. The Stripe session is the order
record: `/thanks?session_id=` and `GET /api/download/<slug>?session=` both ask Stripe, and `downloadable`
(`lib/orders.ts`, tested) allows only paid orders, only the slugs bought, for 30 days. Files live in
`private/downloads/<slug>.pdf` (gitignored while the repo is public; bundled with the download route via
`outputFileTracingIncludes`). `canBuy` now = available AND Stripe key present at build AND the PDF exists; kits stay
unbuyable until shipping. No webhook yet (the email item adds one).
**Why:** smallest setup a beginner can run: one key, no database, nothing to keep in sync. Trade-off: a download link
works for anyone who has it, for 30 days; fine for a $6.99 printable. Supersedes the "checkoutConnected = false" detail
of the 2026-12-14 cart entry.

## 2026-12-15 — Lesson plans written in a form (Keystatic)
**Decision:** the owner writes lesson plans in Keystatic's form at `/keystatic`. Each lesson plan is one JSON file in
`content/lesson-plans/`, read with Keystatic's reader (`lib/lessons.ts`); `content/lessons.ts` keeps only the words
around them. Pages: `/free/lessons` (all lesson plans, newest date first) and `/free/lessons/<slug>`; the old single
`/free/lesson-plan` page is gone. The form runs only under `npm run dev` (local storage: it saves files on the owner's
computer); in the built site `/keystatic` and its API return 404. Paintings and the free-activity link are dropdowns,
so a typo can't break a page; `npm test` checks every file.
**Why:** a weekly writing habit needs a form, not code. Keystatic saves plain files in the repo: no database, no
account, nothing to host. Trade-off: the owner writes on their own computer and asks for a commit to publish. At
Step 7, Keystatic's GitHub mode can make the form work online. Supersedes the "lesson plans live in
`content/lessons.ts`" detail of the 2026-12-14 lesson plan entry.

## 2026-12-15 — Lesson plans borrow Brightwheel's planning ideas, not its accounts
**Decision:** each lesson day carries learning areas (a fixed list in `keystatic.config.ts` `AREAS`: Science & nature,
Math, Language, Art, Movement, Senses, Feelings & friends) and a "Children will…" goal. Each lesson plan page ends
with a printable "week on one page" table; the list page shows which areas each week covers. Brightwheel's family
sharing becomes printing (no accounts, no messages). No claim of matching any state's learning standards.
**Why:** those are the parts of Brightwheel's lesson planning that help a parent or teacher without logins or a
database. Areas are a dropdown-style list so tags stay consistent; a day with none simply hides the line.

## 2026-12-15: Lesson plans become a monthly membership with free samples
**Decision (owner):** a monthly membership opens a growing library of new lesson plans; some lesson plans stay free
for everyone as samples. The owner writes them in the admin form, which gets a free writing box, own
photo uploads and add-your-own blocks. Built in the order in `PLAN.md` Step 8: the richer form first (works now),
then the free or members-only switch, then online admin sign-in, member sign-in and Stripe subscriptions after
checkout and hosting exist. The sign-in service for members is chosen when that item starts.
**Why:** recurring income fits the $500–$1,000 a month goal better than one-off $7 downloads, and free samples show
families what they'd get. Members-only plans need a private repo and a server check, because anything in a public
repo or `public/` can be read by anyone. Until membership works, members-only plans show only as pencil-outline
previews (the site's "not yet available" language) with nothing to buy.

## 2026-12-15: Lesson plan status, preview and labels (planned)
**Decision:** each lesson plan gets one Status: Draft, Free or Members-only. Drafts never reach the site; the form's
Preview button (Keystatic `previewUrl`) shows the real page with a draft ribbon. Lesson plans also get labels for
activity type, theme, indoors/outdoors, season, ages, group size, prep time and mess level, plus a packet color
from the five brand colors; visitors filter by them. The option lists live in `content/lesson-labels.ts`, where
the owner edits. No gender label: nature activities are for every child, and labelling them by gender could make
families feel left out. Themes (bugs, birds, flowers…) let children's interests lead instead. Revisit only if the owner asks.
**Why:** one Status field covers draft, preview and publish-to-whom without a second system. Keystatic already
keeps unsaved work in the browser and can duplicate an entry, so those need only explaining. Labels in `content/`
keep the owner's rule that everything they edit lives there.

## 2026-12-15: Membership without a database of our own (planned)
**Decision:** lesson plans stay files in the repo (Keystatic); member accounts and profile details (name, parent /
teacher / homeschool) live in Clerk; payments and subscriptions live in Stripe. Stripe's webhook copies each
member's status onto their Clerk account, and the members-only lock reads it from there.
**Why:** each piece already keeps its own records safely, so there is nothing for the owner to back up or run.
**Revisit when:** members need to keep things on the site (saved favorites, progress, notes), the catalog grows
past what a quick build handles, or reporting needs more than the Clerk and Stripe dashboards. Then add a hosted
Postgres database, checking price and terms at the time. Leaning Neon's own free plan (checked 2026-12-15: about 1 GB a
project, sleeps when idle) rather than Netlify DB (also Neon, but it draws on the same credits as the site); either
way the data is outside the host, so changing hosts later leaves it in place.
