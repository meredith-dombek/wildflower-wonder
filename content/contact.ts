// ─────────────────────────────────────────────────────────────
//  THE WORDS ON YOUR CONTACT PAGE (/contact)
//
//  YOUR EMAIL: once you have a business email, put it between the quote
//  marks of email below, like "hello@example.com". While it is empty (""),
//  the page says ways to reach you are coming soon.
// ─────────────────────────────────────────────────────────────

export const contact = {
  title: "Get in touch",
  intro: "Ways to reach Wildflower & Wonder are still being set up.",
  introWithEmail: "Questions, ideas or a note about your little explorer: we’d love to hear from you.", // shown once email is filled in
  description: "How to reach Wildflower & Wonder, a small nature-activity business in Boise, Idaho.",

  email: "wildflowerandwonder1@gmail.com", // ← your business email

  reach: {
    title: "Write to us",
    soon: "Coming soon",
    notYet: "A contact form and an email address are being set up. Until they’re ready, there isn’t a way to send a message through this site.",
    withEmail: "Send an email and you’ll get a reply from the person who runs Wildflower & Wonder.",
    art: "bee",
  },

  // Packets that point to answers you can get today.
  elsewhere: [
    { title: "Have a question?", text: "Many answers are already written down.", link: "Read the FAQ", href: "/faq", art: "snail" },
    { title: "Something to do today?", text: "Outdoor activities you can do today, no printing needed.", link: "Free activities", href: "/free", art: "ladybug" },
  ],
};
