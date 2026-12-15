// ─────────────────────────────────────────────────────────────
//  THE WORDS ON YOUR FAQ PAGE (/faq)
//  Each question is one seed packet. Copy a { ... } block to add one.
//  art: the painting on the front, a name from public/art (no ".webp").
//  decided: false shows the answer as a pencil "Not decided yet" packet.
//  When you decide a policy, write the real answer and set decided: true.
// ─────────────────────────────────────────────────────────────

export const faq = {
  title: "Questions grown-ups ask",
  intro: "Each packet has one answer on its back. Tap a packet to turn it over. Anything that isn’t decided yet says so on its packet.",
  description: "Answers about Wildflower & Wonder: when the first pack can be bought, the ages it’s for and what you need at home.",
  notDecided: "Not decided yet",
  turn: { over: "Turn it over", back: "Turn it back" }, // the words under each question

  questions: [
    {
      question: "Can I buy the Explorer Pack yet?",
      answer: "Not yet. It’s still being made. When the finished PDF is ready, you’ll be able to buy and download it on its page.",
      art: "poppy",
      decided: true,
    },
    {
      question: "What ages are the activities for?",
      answer: "Children ages 3 to 6, with a grown-up nearby. The youngest may need help with cutting and writing; older ones can lead the way.",
      art: "rabbit",
      decided: true,
    },
    {
      question: "What do I need at home?",
      answer: "For a printable pack: a printer, paper and crayons or pencils. Then somewhere outside: a backyard, a sidewalk or a park will do.",
      art: "acorn",
      decided: true,
    },
    {
      question: "Can I use it in my classroom?",
      answer: "Yes, with your own class. One purchase covers your own family, or your own single class or group, and you can print as many copies as they need. Please don’t share the file with other teachers or families, post it online or resell it. Each teacher needs their own copy.",
      art: "squirrel",
      decided: true,
    },
    {
      question: "What if something goes wrong with my order?",
      answer: "Because printables are downloads that can’t be returned, all sales are final. But if your file won’t open, is damaged or isn’t the pack you bought, get in touch and you’ll get a working file or your money back.",
      art: "bee",
      decided: true,
    },
    {
      question: "Do you ship craft kits?",
      answer: "Not yet. Craft kits come later, and where they ship, what it costs and how long it takes aren’t decided.",
      art: "mushroom",
      decided: false,
    },
  ],

  more: "Didn’t find your question?", // followed by a link to the Contact page
  moreLink: "See how to reach us",
};
