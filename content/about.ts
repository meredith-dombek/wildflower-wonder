// ─────────────────────────────────────────────────────────────
//  THE WORDS ON YOUR ABOUT PAGE (/about)
//  Each part is one seed packet.
//  art: the painting on the front, a name from public/art (no ".webp").
//
//  YOUR STORY: story.text below holds your paragraphs, each between
//  quote marks with a comma after it. To add a paragraph, add a line.
//  With no paragraphs (text: []), the page shows a pencil packet
//  saying your story is coming.
// ─────────────────────────────────────────────────────────────

export const about = {
  title: "About Wildflower & Wonder",
  intro: "A small business in Boise, Idaho, making nature activities for children ages 3 to 6.",
  description: "Wildflower & Wonder makes nature-inspired activities that get children out to create, learn, & explore the world around them. A small business in Boise, Idaho.",

  parts: [
    {
      title: "What we make",
      text: "Printable activities first: scavenger hunts, coloring pages, matching and counting games. Hands-on craft kits come later.",
      art: "daisy",
    },
    {
      title: "Why outside",
      text: "Learning should be fun, hands-on and connected to nature. The page is only the start; the leaf, the bug and the birdsong are out there.",
      art: "butterfly",
    },
    {
      title: "Who its for",
      text: "Parents, caregivers, preschool teachers and homeschool families with little ones between 3 and 6.",
      art: "fox",
    },
  ],

  story: {
    title: "The person behind it",
    // Your story, one paragraph per line: each in its own quote marks, with a comma after it.
    text: [
      "Hi, I’m Meredith! I’m a mom who believes that some of the best memories are made outside: getting messy, asking questions about the world around us and collecting treasures.",
      "I created Wildflower & Wonder out of a love for children, creativity, imagination and the magic of nature. My hope is to inspire parents, caregivers and teachers to slow down on screen time and explore the little things in life through hands-on experiences outdoors.",
      "Growing up should be filled with curiosity, creativity and wonder.",
    ],
    signoff: "Growing curious minds, one adventure at a time!", // the last line, in the brand lettering
    soon: "Story coming soon",
    placeholder: "The person who started Wildflower & Wonder will share their story here soon.",
    art: "rabbit",
  },

  next: "Want to try something today?", // followed by a link to the free activities
  nextLink: "Free activities",
};
