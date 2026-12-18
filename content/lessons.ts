// ─────────────────────────────────────────────────────────────
//  WORDS SHARED BY YOUR FREE LESSON PLAN PAGES
//  The lesson plans themselves are written in the admin page:
//  run `npm run dev`, open http://localhost:3000/keystatic, and
//  choose "Lesson plans". They are saved in content/lesson-plans/.
// ─────────────────────────────────────────────────────────────

export const lessonWords = {
  stepsLabel: "What to do",
  needLabel: "You need",
  groupLabel: "With a group",
  areasLabel: "Learning areas",
  goalLabel: "Children will", // followed by the day's goal, like “count things of one color”
  practiceTitle: "What children practice this week",

  // The whole week on one sheet, under the packets, with a button to print it.
  week: {
    title: "The week on one page",
    text: "Print it for the classroom wall or the fridge, or to send home to families.",
    print: "Print the week",
    day: "Day",
    lesson: "Lesson",
    safety: "Safety",
  },
  turn: { over: "Turn it over", back: "Turn it back" },
  fromActivity: "Make it a week: see the lesson plan", // the link on a free activity’s packet
  backToFree: "More free activities",

  // The page that lists every lesson plan (/free/lessons), newest first.
  index: {
    title: "Free lesson plans",
    intro: "Each plan is a week of short outdoor lessons for ages 3–6, one a day, for a parent at home or a teacher with a group.",
    description: "Free week-long nature lesson plans for preschoolers ages 3–6: short outdoor lessons for parents and teachers.",
    open: "See the week", // the link on each lesson plan's packet
  },

  // The packet on the Free activities page that leads to all the lesson plans.
  onFree: {
    name: "Free lesson plans",
    text: "Weeks of short outdoor lessons, one a day, for parents and teachers.",
    link: "See the lesson plans",
    art: "fox",
  },
};
