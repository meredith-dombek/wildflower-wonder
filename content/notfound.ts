// ─────────────────────────────────────────────────────────────
//  THE WORDS ON YOUR "PAGE NOT FOUND" PAGE
//  Shown when someone opens an address that isn't on your site,
//  for example a typo. Each path is one seed packet with a link.
//  href: only use addresses that exist (see menu in site.ts).
//  art: the painting on the front, a name from public/art (no ".webp").
// ─────────────────────────────────────────────────────────────

export const notFound = {
  title: "Oops! This trail ends here",
  intro: "The page you were looking for isn’t here. The address may have a typo, or the page may have moved.",

  paths: [
    { title: "Back to the start", text: "Begin again on the home page.", link: "Go home", href: "/", art: "daisy" },
    { title: "Looking for the pack?", text: "See what’s on the shelves.", link: "Visit the shop", href: "/shop", art: "acorn" },
    { title: "Something to do today?", text: "Outdoor activities you can do today, no printing needed.", link: "Free activities", href: "/free", art: "ladybug" },
  ],
};
