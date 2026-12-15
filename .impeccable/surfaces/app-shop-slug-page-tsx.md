---
version: 1
slug: "app-shop-slug-page-tsx"
primary_target: "app/shop/[slug]/page.tsx"
related_targets: ["app/shop/[slug]/product.module.css","app/shop/[slug]/Pages.tsx","content/shop.ts"]
---

# Product page

Scope: `/shop/[slug]`, one page per product in `content/products.ts`. Visitor mode: Persuade.
Audience and job: a grown-up, often on a phone, deciding whether this pack is right for their 3–6 year old: what it is,
what it costs, the ages, what is on every page, and whether they can get it yet. Action: look at each page up close
(a viewer with next, previous and close, keyboard too); go back to the Shop. Nothing can be bought until checkout and
delivery work: the purchase state is an honest pencil "Coming soon" with no date and no sign-up.
Template serves digital packs and physical kits: `kind` picks "how you get it" and, for kits, a marked shipping
placeholder. No kit exists yet; the kit side is checked with test data only (owner, 2026-12-07).
Content: `content/products.ts` and `content/shop.ts` only. Previews are mockups and say so, on the page and in the image.
Chosen from three dealt layouts on 2026-12-07.

## Direction contract

THESIS: The pack's page is a child's nature journal: one ruled, spiral-bound paper column laid on the meadow, the pack's
details at the top and each of its pages taped in one after another, with what a child does on it written beside it.
Refuses the store template of a gallery on the left, a buy box on the right and tabs below.

OWN-WORLD: The cut-paper meadow on a sage-pale field. One paper journal sheet with faint sage rules, a rose margin line
and brown spiral rings down its left edge. Tan washi tape holds the cover and every page at a small tilt. Caprasimo for
the name and page names, rose-deep page numbers, Andika notes, the pencil "Coming soon" tag. Beside the journal, a page
list of pencil circles that color themselves in as the reader passes each page, like the scavenger hunt's own circles.

STORY: I learn what the pack is, $6.99, ages 3–6, a printable PDF, and that it is still being made; I read down all nine
pages, see what my child would do on each and open any page large enough to read; I know it cannot be bought yet.

FIRST VIEWPORT: Cream header band, then the sage-pale field. The journal column, about 1000px wide, rings at its left:
a "Back to the shop" link; the name large in moss-deep; $6.99 in ink Caprasimo, ages and format; the summary; the pencil
Coming soon tag and its note. At its right, the cover taped in, tilted 3°, with its mockup caption. Page 1 begins at the
fold, taped in, with its number, name and note. The page list stands to the right of the journal.
Signature interaction: tapping a page lifts it off the journal into a viewer (lift, turn, settle); the page list's
circles fill in rose as the reader scrolls past each page. Motion grammar: lift, turn, settle,
cubic-bezier(.16, 1, .3, 1); nothing loops.

FORM: Field journal, position 7 of 7. seed:40653b82e1a982be

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
