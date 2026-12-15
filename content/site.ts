// ─────────────────────────────────────────────────────────────
//  YOUR SITE'S BASIC WORDS
//  Change anything between the quote marks, then save.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Wildflower & Wonder",
  slogan: "Growing curious minds, one adventure at a time!",
  feeling: "Little hands, big discoveries, and a whole world of wonder.",
  place: "Boise, Idaho",

  // Shown in Google results and when someone shares your link.
  description:
    "Nature-inspired activities for preschoolers ages 3–6. Printable scavenger hunts, coloring pages and outdoor learning from Wildflower & Wonder in Boise, Idaho.",

  // Your web address, once you have one. Example: "https://www.example.com"
  url: "http://localhost:3000",

  // The links in the top menu and footer. Only list pages that exist.
  menu: [
    { label: "The first pack", href: "/shop/my-little-nature-explorer-pack" },
    { label: "Shop", href: "/shop" },
    { label: "Why families", href: "/#why" },
    { label: "Free activities", href: "/free" },
    { label: "About", href: "/about" },
  ],

  // Extra links shown only in the footer, after the menu above.
  footerOnly: [
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ],
};
