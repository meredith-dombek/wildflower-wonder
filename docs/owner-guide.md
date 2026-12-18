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
| Free lesson plans: write them in the form (see "Write a new lesson plan" below). Only the words around them ("See the week", "Things you need") are here | `content/lessons.ts` |
| Contact page | `content/contact.ts` |
| Checkout and thank-you page words ("Check out", "Thank you!", the download note) | `content/checkout.ts` |
| Cart words ("Add to cart", "Your cart", the empty-cart note). The cart only appears once something can really be bought | `content/cart.ts` |
| "Page not found" page (shown for a wrong or mistyped address) | `content/notfound.ts` |

Change only what is between the quote marks, then save. Keep the quote marks and the comma at the end of the line.
If the page shows an error, press **Command + Z** until it goes away.

The large "Wildflower & Wonder" lettering at the top of Home is a picture, so it doesn't change with the words.

## Write a new lesson plan

You write lesson plans in a form, with no code.

1. Start the preview (see "See the site on your computer").
2. In your browser, go to `http://localhost:3000/keystatic`.
3. Click **Lesson plans**, then **Add**.
4. Fill in the form. Each box says what it is for. Under **Days**, click **Add** once for each day, then fill in
   that day's name, its learning areas (tick one or more), what children will do ("Children will…"), the steps and
   the note for a group. Click **Done** to close the day.
5. Click **Create** (or **Save** when you change one you already made).
6. Open `http://localhost:3000/free/lessons` to see it. The newest date shows first.
7. Tell Claude "save it" so the new lesson plan is kept and goes online with the next update.

Each lesson plan's page ends with "The week on one page": the whole week in a table, with a **Print the week**
button. Only that table prints, on one sheet, for a classroom wall or to send home to families.

To fix a lesson plan, open it from the same list and change it. To remove one, open it and click the trash can.

The form works only on your own computer for now. Once the site is published (Step 7), we can make it work online too.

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

Anyone can download anything in that folder. Paid PDFs go in `private/downloads` instead (see the next chapter).

## Payments: set up Stripe (test mode first)

Stripe takes the card payment on its own secure page. Test mode uses pretend money and fake card numbers, so you
can try a whole purchase before anything is real.

1. Go to **stripe.com** and sign up with your business email. Confirm the email Stripe sends you.
2. In the Stripe Dashboard, make sure **test mode** is on (Stripe may call it a **sandbox**). You don't need to give
   business or bank details for test mode.
3. Open **Developers → API keys**. Next to **Secret key** (it starts with `sk_test_`), click **Reveal** and copy it.
4. In VS Code, in the `wildflower-wonder` folder, make a new file named exactly `.env.local`. Put this one line in it,
   with your key after the `=` and no spaces, then save:

   ```
   STRIPE_SECRET_KEY=sk_test_paste-your-key-here
   ```

   This file is private: git never saves it, and it never goes to GitHub. **Never paste the key in a chat, an email or
   anywhere else**, not even to Claude. If it ever leaks, roll it (make a new one) under Developers → API keys.
5. Restart your preview: click in the terminal where it runs, press **Ctrl+C**, then run `npm run dev` again.
6. Tell Claude "the Stripe key is in". Claude then tries a whole test purchase with a dummy PDF and Stripe's test card.

**When is a pack really for sale?** Only when all three are true: its `status` is `"available"` in
`content/products.ts`, Stripe is connected, and its finished PDF is saved as `private/downloads/<its slug>.pdf`
(for the first pack: `private/downloads/my-little-nature-explorer-pack.pdf`). Until then the shop keeps saying
"Coming soon". Buyers download from the thank-you page for 30 days.

**Before the first real sale:** make the GitHub repository private (the PDF can't be saved to git before that), switch
to Stripe's live keys, and publish the site (Step 7). Claude will walk you through each.
