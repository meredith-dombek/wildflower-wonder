// ─────────────────────────────────────────────────────────────
//  THE WORDS ON YOUR SHOP PAGE
//  The shelves and the products on them are in content/products.ts.
// ─────────────────────────────────────────────────────────────

export const shop = {
  title: "The shop",
  intro:
    "One tray for each kind of thing the shop will sell. Painted trays have something in them; pencil trays are still empty.",

  // Shown in Google results and when someone shares the Shop link.
  description:
    "The Wildflower & Wonder shop for ages 3–6. The first printable pack is coming soon; the shelves for crafts, seasonal packs, bundles and kits are planned and empty for now.",

  search: {
    label: "What are you looking for?",
    placeholder: "hunt, coloring, kits…",
    button: "Look",
    found: "Trays that match", // followed by the words someone searched for
    nothing: "Nothing on the table matches", // followed by the words someone searched for
    tryAgain: "Try another word.",
    showAll: "Show every tray",
  },

  empty: "Nothing here yet",
  soon: "Coming soon",
  mockup: "Cover mockup. The finished pack may look a little different.",
  pointer: "The pencil trays are empty for now. Everything so far is in", // followed by the painted trays' names

  // The words on each product's own page. The product's name, price and pictures are in content/products.ts.
  product: {
    back: "Back to the shop",
    lookInside: "Look inside", // the button at the top that jumps down to the first page
    insideTitle: "What’s inside",
    pagesNote: "Page mockups. The finished pages may look a little different.",
    viewer: { open: "See it up close", close: "Close", next: "Next", previous: "Previous", of: "of" },
    // What changes between a printable pack and a kit in a box.
    digital: {
      getIt: "A PDF you download and print at home.",
      soonNote: "This pack is still being made. You’ll be able to buy and download it here once it’s finished.",
    },
    physical: {
      getIt: "A box that comes to you by mail.",
      soonNote: "This kit is still being made. You’ll be able to order it here once it’s ready.",
      shipping: "Where it ships, what it costs and how long it takes: not decided yet.",
    },
  },
};
