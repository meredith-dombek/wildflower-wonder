# Your website guide

Simple steps for changing the site yourself. Chapters on your domain, payments, digital delivery and publishing
get added as we connect each one.

## See the site on your computer

1. Open the project folder in VS Code.
2. Open the menu **Terminal → New Terminal**.
3. The first time only, type `npm install` and press Enter.
4. Type `npm run dev` and press Enter.
5. In your web browser, go to `http://localhost:3000`.

Leave the terminal running while you work. Each time you save a file, the page updates. To stop, click the
terminal and press **Control + C**. Only you can see this preview.

## Change words

| To change | Open this file |
|---|---|
| Name, slogan, menu links, footer-only links (FAQ, Contact), the text Google shows | `content/site.ts` |
| Home page words | `content/home.ts` |
| Shop page words (title, search box, the "Nothing here yet" note) | `content/shop.ts` |
| Words on every product's own page ("Look inside", "Back to the shop", the viewer's buttons, "A PDF you download…") | `content/shop.ts`, under `product` |
| Products, prices, shop shelves | `content/products.ts` |
| About page | `content/about.ts` |
| FAQ questions and answers | `content/faq.ts` |
| Free activities | `content/free.ts` |
| Free lesson plans (scavenger walks, colors, leaves, listening): each is one `{ slug: ... }` block. Copy a block to add one; `activity:` must match a free activity's name exactly, or its link won't show (`npm test` warns you) | `content/lessons.ts` |
| Contact page | `content/contact.ts` |
| Cart words ("Add to cart", "Your cart", the empty-cart note). The cart only appears once something can really be bought | `content/cart.ts` |
| "Page not found" page (shown for a wrong or mistyped address) | `content/notfound.ts` |

Change only what is between the quote marks, then save. Keep the quote marks and the comma at the end of the line.
If the page shows an error, press **Command + Z** until it goes away.

The large "Wildflower & Wonder" lettering at the top of Home is a picture, so it doesn't change with the words.

## Your story, your email and your policies

Three spots on the site wait for facts only you can give. Until you fill them in, each shows as a pencil outline that
says it is coming, so nothing pretends.

- **Your story (About page):** open `content/about.ts` and find `text:` under `story`. Each paragraph is one
  line in its own quote marks, with a comma after it. To add a paragraph, copy a whole line and change the words.
  `signoff:` is the last line, shown in the brand lettering. Your story is already there. With no paragraphs
  (`text: []`), the page shows a pencil "Story coming soon" packet instead.

**Tip:** words go *inside* the quote marks. Anything after `//` is a private note the website ignores, so text
typed there won't show on the page. If your words contain a `"`, use curly quotes (“ ”) instead.
- **Your email (Contact page):** open `content/contact.ts` and put your business email between the quote marks after
  `email:`, like `"hello@example.com"`. Save. The page then shows your email as a link.
- **A policy (FAQ page):** open `content/faq.ts`, find the question (classroom use, refunds, shipping kits), write the
  real answer after `answer:`, and change `decided: false` to `decided: true`. Save.

Each question or activity is one `{ ... }` block. To add one, copy a whole block, paste it after the last one, and
change the words. `art:` is the painting on the packet, a name from the `public/art` folder without `.webp`
(like `"fox"` or `"daisy"`). A pencil packet uses the pencil version, so pick one that has a `pencil-` file there too.

## Change colors

Open `app/theme.css`. Each line is one color, like `--sage: #a2b38c;`. Replace the code after the `#` with another
color code and save. Keep dark text on light colors so it stays easy to read. The painted flowers and animals are
pictures and keep their own colors.

## Change a product picture

1. Put your picture in `public/products/`, in the folder named after the product.
2. In `content/products.ts`, change that product's `cover` line to match, for example
   `/products/my-little-nature-explorer-pack/my-photo.jpg`.
3. Update `coverAlt` with one sentence describing the picture, for people who can't see it.

Use a new file name each time, so you never see an old saved copy. Upright pictures about 900 pixels wide and 1160 tall fit best.

## Add a product

1. In `content/products.ts`, copy the whole product from `{` to `},` and paste it below.
2. Give it a new `slug` (lowercase words with dashes) and change the rest.
3. Leave `status: "coming-soon"`. Nothing can be bought yet, and changing this word alone won't connect a checkout.

The new product appears on the Shop page by itself, in the tray for its `category`, and gets its own page at
`/shop/` plus its `slug`. Home still shows only the first product in the list.

`kind` decides what the product page says about getting it: `"digital"` says it's a PDF to download and print,
`"physical"` says it comes by mail and shows a pencil note that shipping isn't decided yet.

## What's inside a product

Each line under `inside` is one page of a printable, or one thing in a kit's box. Only `name` is needed:

- `about` (optional): one sentence on what a child does with it. It's written beside the page.
- `preview` (optional): a picture of the page. `src` is where the picture is in the `public` folder, and `alt` describes
  it for people who can't see it. With a preview, the page can be opened large.

## Swap in the real pages

The nine Explorer Pack pages shown now are mockups, and each says "Mockup" in its corner.

1. Save a picture of each finished page in `public/products/my-little-nature-explorer-pack/`, with a new file name
   (for example `page-1-scavenger-hunt-final.webp`). Upright pictures about 1020 pixels wide and 1320 tall fit best.
2. In `content/products.ts`, change each page's `src` to the new name, and its `alt` so it describes the real page.
3. In `content/shop.ts`, change or empty `pagesNote` ("Page mockups…") once no mockups are left.

## Shop shelves color themselves in

There is nothing to switch on. A shelf is drawn in pencil and says "Nothing here yet" until a product in
`content/products.ts` has that shelf's `category`. Then it is painted, on Home and on the Shop. A shelf with nothing
in it can't be painted by mistake.

To change a shelf's name or its one-line plan, edit that shelf's line at the bottom of `content/products.ts`.

## Shop search

The search box on the Shop page looks through shelf names and plans, and through each product's name, description,
format and the names of what's inside. There's nothing to set up: new products and shelves are searched as soon as you save.

## Never put a paid PDF in the "public" folder

Anyone can download anything in that folder. Paid files get their own private place in the checkout step.
