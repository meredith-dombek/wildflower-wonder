# Session handoff

**Updated:** 2026-12-15 · **Branch:** main; nothing committed since ce295b1 (Stripe, admin, lesson plans and this plan all uncommitted)

## Just done
- Planning only, no code. The owner wants Brightwheel-style lesson building: a signed-in admin, a monthly
  membership with a growing library of lesson plans, and some plans free as samples.
- Wrote it up as `PLAN.md` Step 8 (8 items, in build order), a decision in `docs/decisions.md`
  ("monthly membership with free samples") and a "Planned" line in `PRODUCT.md`.
- Then added to Step 8: Draft / Free / Members-only status with a Preview button, and lesson labels with visitor
  filters (decision "Lesson plan status, preview and labels"). No gender label (reason in decisions).
- Split Step 8's member items into three: sign-in + "My membership" profile, Stripe subscriptions (webhook),
  and the members-only lock with tests. Sign-in: leaning Clerk free plan, Better Auth fallback; confirm price and terms in that session.
- Checked Keystatic 0.6.10: it has `previewUrl`, "Duplicate entry" and keeps unsaved work in the browser.

## Current state
- Admin form exists at /keystatic (dev only, no login). Stripe checkout still paused `[~]` (needs the owner's test key).
- Membership is a plan, not built. Nothing on the site mentions it yet.

## Next step
- Owner says "save it" to commit the earlier work and this plan.
- Then the owner picks the next item. Buildable now: Step 8 "Richer lesson form" (free writing box, photo
  uploads, add-your-own blocks; the four existing plans must still look the same), then Status/Preview, then
  labels. One item per session. Load Impeccable first.

## Watch out for
- Members-only plans must never sit in a public repo or `public/`; the repo is public today.
- No membership price, policy or "join" button until the owner decides them and Stripe subscriptions really work.
- Member accounts are grown-ups only; collect no child data. Members sign in by Google or emailed code, no passwords.
- Never Read/Edit `.env*`. `npm install` prunes puppeteer-core: reinstall with `npm install --no-save puppeteer-core`.
- Netlify Free: each publish costs ~15 of 300 monthly credits; plan admin saves (Keystatic GitHub mode) so drafts do not each trigger a publish.
- Owner's pronouns aren't stated: write "the owner".
