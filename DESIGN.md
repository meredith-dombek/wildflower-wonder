---
name: Wildflower & Wonder
description: One painted cut-paper meadow, seen from a child's height
colors:
  cream: "#fbf3e2"
  paper: "#fffbf1"
  sage-pale: "#dbe4c9"
  sage: "#a2b38c"
  moss: "#3f573b"
  moss-deep: "#2f4530"
  rose-pale: "#f0d5cb"
  rose: "#c27e79"
  rose-deep: "#94504f"
  tan-pale: "#ecd9b6"
  tan: "#d5b585"
  brown: "#6b4b37"
  ink: "#3b2a1f"
  soil: "#3f2c21"
typography:
  display:
    fontFamily: "Caprasimo, Georgia, serif"
    fontSize: "clamp(2.1rem, 1.2rem + 3.9vw, 4.4rem)"
    fontWeight: 400
    lineHeight: 1.08
  headline:
    fontFamily: "Caprasimo, Georgia, serif"
    fontSize: "clamp(2rem, 1.35rem + 2.9vw, 3.6rem)"
    fontWeight: 400
    lineHeight: 1.08
  title:
    fontFamily: "Caprasimo, Georgia, serif"
    fontSize: "clamp(1.3rem, 1.15rem + .6vw, 1.6rem)"
    fontWeight: 400
    lineHeight: 1.15
  slogan:
    fontFamily: "Caprasimo, Georgia, serif"
    fontSize: "clamp(1.35rem, 1.1rem + 1vw, 1.9rem)"
    fontWeight: 400
    lineHeight: 1.2
  wordmark:
    fontFamily: "Caprasimo, Georgia, serif"
    fontSize: "1.9rem"
    fontWeight: 400
    lineHeight: 1.2
  caption:
    fontFamily: "Andika, Trebuchet MS, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Andika, Trebuchet MS, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  cut-7: "7px"
  cut-8: "8px"
  cut-11: "11px"
  cut-12: "12px"
  cut-13: "13px"
  cut-14: "14px"
  cut-15: "15px"
  cut-16: "16px"
  cut-17: "17px"
  cut-18: "18px"
  cut-20: "20px"
  cut-22: "22px"
  cut-24: "24px"
  cut-26: "26px"
  cut-28: "28px"
  tab: "17px 22px 15px 24px"
  tab-small: "13px 17px 12px 18px"
  scrap: "46% 54% 50% 50% / 52% 48% 54% 46%"
  table-top: "14px 18px 7px 8px"
  tray: "12px 16px 8px 11px"
  name-card: "7px 11px 8px 13px"
  lens: "50%"
spacing:
  gutter: "1.25rem"
  band: "clamp(3rem, 2rem + 4.5vw, 6rem)"
components:
  tab:
    backgroundColor: "{colors.rose-deep}"
    textColor: "{colors.paper}"
    rounded: "{rounded.tab}"
    padding: ".7rem 1.7rem .8rem"
  tab-pencil:
    textColor: "{colors.brown}"
    rounded: "{rounded.tab}"
    padding: ".6rem 1.5rem .7rem"
  table-top:
    backgroundColor: "{colors.tan}"
    rounded: "{rounded.table-top}"
  tray:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tray}"
    padding: "1rem 1rem 3rem"
  tray-pencil:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.tray}"
    padding: "1rem 1rem 3rem"
  name-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.name-card}"
    padding: ".9rem 1.1rem 1.05rem"
  search-lens:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.slogan}"
    rounded: "{rounded.lens}"
    padding: "2.3rem clamp(2.4rem, 1rem + 4vw, 4.4rem) 2.6rem"
---

# Design System: Wildflower & Wonder

## Overview

**Creative North Star: "The Cut-Paper Meadow"**

The site is one landscape made of hand-painted paper, cut with scissors and layered, seen from a child's height.
Scrolling goes down through it: cream morning sky, moss hill, pale sage, rose field, tan path, forest floor, soil.

**Key Characteristics:**
- Full-width sheets of color meet along scissor-cut edges.
- Flowers and animals are large, textured and few; text areas stay calm.
- What is real is painted. What isn't released is a pencil outline.
- Light comes from the upper left; everything grows up from the ground.

## Colors

Five brand families, pinned by the owner: sage, cream, dusty rose, earthy brown, natural tan. Ochre appears only
inside illustrations (bees, flower centers).

**The Whole Sheet Rule.** Color covers a whole band. Never scatter it as small accents on cream.

**The Reading Rule.** Text is ink, moss, brown or rose-deep on light sheets and cream on moss or soil. Sage, rose and tan are sheets, never text.
Sage is not light enough for brown or rose-deep: text on a sage piece is ink or moss-deep.

## Typography

Caprasimo is the picture-book lettering, for headings, prices and the slogan. Andika, drawn for early readers,
carries everything else: 18px for reading, never below 16px for captions and labels. The brand name at display size is the rendered lettering `public/art/title.webp`.

## Layout

A 74rem column inside full-width bands. Headings sit left, with offset or staggered content beside them. At 899px
bands become one column; at 959px the header becomes a menu; at 759px scenes swap to their tall drawings.
The Shop's nature table is wider, up to 82rem. Below 1200px it folds to two columns; at 480px it becomes one,
with each empty shelf as a single row.
A product's page is one journal column up to 62rem, its page list in the right margin. At 899px the list hides,
the column narrows to 42rem and every entry stacks, page above its words.

## Elevation & Depth

Paper lies on paper: soft, warm brown, downward contact shadows. Larger pieces cast longer ones.

## Shapes

Corners are uneven, as if cut by hand: each box mixes four of the `cut-*` steps, never one radius all round. Band edges come from `public/art/edge-a|b|c.svg`, the same lines the scenes plant their stems on.

## Components

- **Band** (`.band` + `.edge-a|b|c`): set `--band` to a sheet color. Grain sits under a 60% wash so text stays clear.
- **Tab** (`.tab`): the one primary action. Lifts 3px and turns -1.2 degrees on hover.
- **Pencil tab** (`.tab-pencil`): a status, not a button. Marks what can't be bought yet. On a sage piece it gets a paper fill.
- **Scrap**: an uneven cream round holding one piece.
- **The hunt** (`components/Meadow.tsx`): five hidden creatures fly to their outlines. Home only; once per site.
- **Shelf** (Home): a plant on a hill with its label on the hill. Pencil shelves paint themselves in on hover.
- **Nature table** (`app/shop/`): the Shop. A tan table top with a brown front edge stands on the rose-pale band, and
  its legs reach down into the grass of the sage band below. It holds one tray per shelf. A tray with something in it
  is painted sage and twice as wide, with the shelf's plant behind the cover. An empty shelf is a dashed pencil tray
  on paper with the pencil plant. The table keeps its size while a search hides trays.
- **Name card**: a folded paper card standing in front of each tray, its back flap showing just above, tilted a
  little and alternately. An empty shelf's card is dashed pencil with no shadow. The card comes before its tray in the
  page, so the shelf's name is read before what is on it.
- **Magnifier search**: a brown grain ring with a handle around a paper lens. The question is in the slogan lettering;
  the field is a pencil writing line. It searches through the page address (`?q=`), so it works without JavaScript.
- **Field journal** (`app/shop/[slug]/`): a product's page. Ruled paper with a rose margin line and brown spiral rings;
  every block is a whole number of 1.8rem rules tall, so writing sits on the lines. The cover and each page are held by
  tan washi tape at a small tilt, sides alternating. A fact the owner hasn't decided (kit shipping) is a dashed pencil note.
- **Page list**: a pencil circle per page beside the journal that colors in rose once the reader reaches that page.
  On a phone it becomes a small row of dots stuck to the bottom of the screen. Without scroll timelines the circles stay pencil.
- **Week sheet** (`app/free/lessons/[slug]/week.module.css`): under a lesson plan's packets, one paper sheet taped
  over the sage band's bottom edge (tan washi tape, a slight tilt): the week as a table, days in rose Caprasimo, dashed
  brown rules between days. On a phone each day stacks with its labels. In print only the sheet goes on paper, flat,
  with the lesson plan's name on top (`data-print`, globals.css).
- **Seed packet** (`components/Packets.tsx`): About, FAQ, Free activities, the lesson plans list and each lesson plan, Contact and the 404 page. The title sits on the cream sky;
  the packets stand in the sage band, the first row rising over its scissor edge. A packet is paper, tan-pale or
  rose-pale stock with a darker folded flap on top, a painted piece, a Caprasimo title and its words below a dashed rule.
  Widths, stocks and tilts vary; the first packet leads, wider. On FAQ and Free a packet turns over (`<details>`): it
  widens, the painting goes and the back's words slide up. Not real or not decided yet is a pencil packet: dashed brown
  outline, pencil art, a pencil tab. At 1099px the lead takes its own row and the rest stand three across; at 599px one column.
  A long read (`wide`, the owner's story on About) stands on its own row, 39rem wide, tilted half as much, its words in
  short paragraphs with an optional sign-off in rose-deep Caprasimo.
- **Cart** (`components/CartView.tsx`, `AddToCart.tsx`, `Cart.module.css`): the cart is one wide seed packet listing each
  item (name, amount for kits, price, Remove) above a Caprasimo total; empty is a pencil packet. "Add to cart" is a rose
  `.tab`. The header shows a tan "Cart" chip with a rose count only while the cart holds something; below 380px the
  daisy beside the name steps aside to make room.
- **Checkout and thank-you**: "Check out" is a rose `.tab` under the cart total with a brown status line below it
  (what happens next, or the failure). The thank-you page is a wide painted packet of rose download tabs; an order
  still processing or not found is a pencil packet with a tab ("Processing", "Not found") and the contact email.
- **Viewer**: a page lifted off the journal over the meadow dimmed to moss, with Previous, Next and Close; arrow keys
  step, Esc closes and returns to the last page viewed. Items without a picture are skipped.

Motion is lift, small turn, settle, with `cubic-bezier(.16, 1, .3, 1)`. Only the bee loops. After a search the matching
trays settle back onto the table one after another, 90ms apart. Reduced motion swaps states instantly.

## Do's and Don'ts

### Do:
- **Do** draw new art in `art/` with the same paper pieces and render it.
- **Do** give every page a band sequence that ends in the forest floor.
- **Do** keep touch targets at least 44px.

### Don't:
- **Don't** paint something that isn't real yet.
- **Don't** use stock photos, clip art, emoji or icon fonts beside the paper art.
- **Don't** build rows of identical rounded cards.
- **Don't** put full-strength grain or a busy scene behind text.
