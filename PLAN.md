# Plan

Status: `[ ]` todo · `[~]` in progress · `[x]` done

Built one step at a time so each can be seen and approved. The whole brief is in `PRODUCT.md`.

## Status

### Repo setup
- [x] Git repo + agent-kit + Impeccable (2026-11-25)
- [x] What wildflower-wonder is and who it's for: `CLAUDE.md`, `PRODUCT.md` (2026-11-25)
- [x] Framework details and scaffold: Next.js 16.4, plain CSS (2026-11-25)
- [x] agent-kit and Impeccable set up for this brief (2026-11-25)
- [x] First commit, pushed to github.com/meredith-dombek/wildflower-wonder (2026-11-25)
- [ ] Meredith: make the repo private before any paid PDF is added (it is public now)

### Step 1: Look and Home
- [x] Cut-paper illustration kit, brand lettering, theme, header and footer (2026-11-25)
- [x] Home page with the find-all-five hunt; checked at phone, tablet and computer widths (2026-11-25)
- [ ] Owner: look at Home and say what to change

### Step 2: Shop and product page
- [x] Nine page-preview mockups for My Little Nature Explorer Pack (labelled as mockups) (2026-12-07)
- [x] Shop page: search, the five categories, honest empty shelves (2026-12-07)
- [x] Product detail page template (digital and physical) (2026-12-07)
- [X] Owner: look at the product page and say what to change

### Step 3: The other pages
- [x] About (no invented biography), FAQ (marked policy placeholders), Free activities, Contact: seed packets (2026-12-09)
- [x] Owner: look at About, FAQ, Free activities and Contact and say what to change: owner story on About (2026-12-11)
- [x] 404 page: seed packets back to Home, Shop and Free activities (2026-12-11)
- [x] Free lesson plan page: a week of nature scavenger walks, for parents and teachers, linked from Free activities (2026-12-14)
- [x] A week-long lesson plan for each free activity: colors, leaves, listening (2026-12-14)
- [ ] Lesson plans for the nine Explorer Pack pages, written alongside the finished pack
- [x] Lesson plan admin page (Keystatic): the owner writes a new lesson plan each week in a form, no code. Works on the owner's computer; online at Step 7 (2026-12-15)
- [x] Lesson plans like Brightwheel's: learning areas and a "Children will…" goal on each day, a printable week on one page, areas shown on the list (2026-12-15)
- [x] Owner: classroom use and refunds policies, business email on Contact; kit shipping stays undecided until kits exist (2026-12-14)

### Step 4: Cart
- [x] Cart saved on the visitor's device; can't hold anything that isn't for sale. Hidden until Step 5 connects checkout (2026-12-14)

### Step 5: Checkout and delivery (needs accounts)
- [~] Stripe Checkout for payment and private server-checked downloads, tested in Stripe test mode. Built and checked with a fake key; waiting on the owner's Stripe test key for a real test purchase (paused by the owner, 2026-12-15)
- [ ] Order email (Resend), once a domain exists to send from
- [ ] Physical orders: shipping address and rates
- [ ] A product is buyable only when its file, payment and delivery are all really connected

### Step 6: Email
- [ ] Contact form (Resend) and newsletter (Kit recommended; confirm its free plan allows API use)

### Step 7: Publish
- [ ] Hosting on Netlify (checked 2026-12-15, confirm on its own pricing page and terms first): Free plan, 300 credits a month; the site pauses if they run out, and each publish costs about 15 credits, so every admin Save that publishes counts. Move to Personal ($9 a month, 1,000 credits) once lessons go out weekly. Vercel needs Pro ($20 a month) for a business; Cloudflare is cheapest but harder to set up
- [ ] Domain, real `site.url`, search and share checks, accessibility and speed pass, launch checklist
- [ ] Owner-guide chapters for domain, payment, delivery and publishing, written as each is connected

### Step 8: Lesson-plan membership (owner's idea, 2026-12-15)
A monthly membership opens a growing library of new lesson plans; some lesson plans stay free as samples.
The owner writes every lesson plan in the admin. Order matters: the first item can be built now,
the rest wait for checkout (Step 5) and a live site (Step 7).
- [ ] Richer lesson form: a free writing box on each day, the owner's own photo uploads, and add-your-own blocks in any order (Song, Book to read, New words, Extension idea, Take-home note). The four existing lesson plans move over and still look the same, so the owner can make ones like them
- [ ] Draft, Free or Members-only: a Status choice on each lesson plan. Drafts never appear on the site; a Preview button in the form (Keystatic `previewUrl`) opens the real page with a "Draft: only you can see this" ribbon. The admin list shows each plan's status and date. Until membership really works, members-only plans show as pencil-outline previews (title and labels only), with nothing to buy. Already built into Keystatic, to switch on and explain in the owner guide: unsaved work kept in the browser, "Duplicate entry" to start a new plan from an old one
- [ ] Lesson labels and filters: on each plan, choose activity type (walk & hunt, craft, game, song & story, sensory play, sorting & counting), theme (bugs, birds, flowers, trees, weather, water, animals), indoors / outdoors / both, season, ages (3, 4, 5, 6), group size, prep time and mess level; subjects stay the learning areas already on each day. The option lists move to `content/lesson-labels.ts` so the owner can add one without help. Visitors filter the lesson list by them. Each plan also picks its packet color from the site's five colors
- [ ] Owner decides: monthly price, how many new lesson plans a month, the membership name, and the cancel and refund policy (written by the owner, not invented)
- [ ] Make the repo private (also listed in Repo setup): members-only lesson plans can't be kept in a public repo
- [ ] Owner: turn on 2-step sign-in (or a passkey) for the accounts that control the business: GitHub (it will be the admin login), Stripe, Clerk, the business email and the domain
- [ ] Admin sign-in online: the same form at /keystatic on the live site, signed in with GitHub (Keystatic GitHub mode). Work in progress saves to a Keystatic draft branch (no publish, no hosting credits); "publish" merges it, which is one site update. Needs Step 7 hosting
- [ ] Member sign-in and profile: a sign-in service (Stripe takes payments but doesn't sign people in), chosen in that session after checking prices and terms: leaning Clerk (free Hobby plan, about 50,000 users, Google sign-in and email codes, its own dashboard for seeing members, no database to run); fallback Better Auth (free library, but the site must then run its own user database). Not Auth.js (maintenance only since it joined Better Auth) or Supabase free (pauses after a quiet week). A "My membership" page: email, name, parent / teacher / homeschool, membership status, sign out, delete my account. Sign-in by Google or an emailed code only, no passwords (nothing to steal or reuse). Grown-ups only; no child data. Needs Step 7 and the owner's privacy policy
- [ ] Monthly payment with Stripe subscriptions: Join opens Stripe Checkout, the member's account is linked to their Stripe customer, Stripe tells the site when a membership starts, renews, fails or ends (a webhook), and the site writes the status onto the member's Clerk account, so the lock never waits on Stripe, and "Manage my membership" opens Stripe's own page to change card or cancel. Tested in Stripe test mode
- [ ] Members-only lock: a members-only plan, its photos and its printout are only sent from the server after it checks the visitor is signed in and their membership is active; everyone else gets the pencil-outline preview and a Join button. Kept out of search engines and out of `public/`. Tests prove a signed-out visitor, a free account and a cancelled member can't reach any of it, by page, photo or printout link
- [ ] Owner-guide chapter: writing members-only plans, seeing members, refunds
