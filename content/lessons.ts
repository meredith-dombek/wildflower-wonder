// ─────────────────────────────────────────────────────────────
//  YOUR FREE LESSON PLANS (/free/lessons/<slug>)
//  Each lesson plan is a week of short outdoor lessons, one seed packet a day.
//  To add one: copy a whole { slug: ... } block, paste it after the last, and
//  give it a new slug (lowercase words with dashes: it becomes the address).
//  activity: the name of a free activity in free.ts; its packet links here.
//  linkFromFree: or a packet of its own on the Free activities page.
//  art: the painting on the front, a name from public/art (no ".webp").
// ─────────────────────────────────────────────────────────────

export type LessonPlan = {
  slug: string;
  activity?: string;
  linkFromFree?: { name: string; text: string; link: string; art: string };
  title: string;
  intro: string;
  description: string;
  days: { day: string; name: string; time: string; need: string; art: string; steps: string[]; group: string }[];
  practice: { title: string; text: string };
  care: string;
};

// Words every lesson plan page shares.
export const lessonWords = {
  stepsLabel: "What to do",
  needLabel: "You need",
  groupLabel: "With a group",
  turn: { over: "Turn it over", back: "Turn it back" },
  fromActivity: "Make it a week: see the lesson plan", // the link on a free activity’s packet
  backToFree: "More free activities",
};

export const lessons: LessonPlan[] = [
  {
    slug: "scavenger-walks",
    title: "A week of scavenger walks",
    intro: "A free lesson plan for ages 3–6: five short outdoor walks, one a day, each building on the last. For a parent at home or a teacher with a group.",
    description: "A free week-long lesson plan for preschoolers ages 3–6: five short nature scavenger walks for parents and teachers. No printing needed.",
    linkFromFree: {
      name: "A week of scavenger walks", // the packet on the Free activities page that links here
      text: "A free lesson plan: five short outdoor walks, one for each day of the week.",
      link: "See the lesson plan",
      art: "fox",
    },

    days: [
      {
        day: "Monday",
        name: "noticing walk",
        time: "15 minutes",
        need: "Nothing but your eyes",
        art: "snail",
        steps: [
          "Before you go, say the five things you’ll look for: something soft, something rough, something round, something tiny and something green.",
          "Walk slowly, like a snail. Stop whenever something catches your eye.",
          "When you find one of the five, point and describe it: “This bark is rough and bumpy.”",
          "Back inside, ask: which one was the hardest to find?",
        ],
        group: "Give each pair of children one of the five things to find, then share as a circle.",
      },
      {
        day: "Tuesday",
        name: "sound hunt",
        time: "15 minutes",
        need: "A spot to sit outside",
        art: "bird",
        steps: [
          "Walk to a spot and sit down together. Close your eyes for one quiet minute.",
          "Hold up a finger for every sound you hear: a bird, the wind, leaves, footsteps.",
          "Open your eyes and walk on. Can you find what made each sound?",
          "Back inside, take turns making the sounds you heard.",
        ],
        group: "Ask children to stay silent and show sounds with fingers, so everyone can hear.",
      },
      {
        day: "Wednesday",
        name: "shape hunt",
        time: "20 minutes",
        need: "Nothing extra; a stick for drawing in dirt is a bonus",
        art: "fern",
        steps: [
          "Before you go, draw a circle, a line and a triangle in the air together.",
          "Outside, look for each shape: a round stone, a straight stick, a pointy leaf.",
          "Trace each shape you find with a finger, or draw it in the dirt with a stick.",
          "Back inside, ask: which shape did nature have the most of?",
        ],
        group: "Split into three teams, one shape each, and count what each team finds.",
      },
      {
        day: "Thursday",
        name: "treasure bag",
        time: "20 minutes",
        need: "A small bag or egg carton for each child",
        art: "acorn",
        steps: [
          "Explain the rule: we only collect things that have already fallen to the ground.",
          "Outside, gather up to ten small treasures: acorns, pebbles, leaves, feathers, seeds.",
          "Back inside, spread them out and sort them: by color, by size, or rough and smooth.",
          "Count each pile together. Which pile is the biggest?",
        ],
        group: "Sort everyone’s treasures together on one big sheet of paper, then count as a class.",
      },
      {
        day: "Friday",
        name: "make your own hunt",
        time: "20 minutes",
        need: "Paper and a crayon",
        art: "fox",
        steps: [
          "Talk about the week: what did we look for, listen for and collect?",
          "Let your child choose five things for today’s hunt. Draw or write each one on the paper.",
          "Take the list outside and hunt for everything on it. Color in each one you find.",
          "Back inside, share a favorite find from the whole week.",
        ],
        group: "Each child adds one thing to a class list, then everyone hunts for the whole list together.",
      },
    ],

    practice: {
      title: "What children practice this week",
      text: "Noticing and describing, listening, recognizing shapes, sorting and counting, and making a plan of their own.",
    },
    care: "Stay close by while children explore. Look at plants, mushrooms and bugs, but don’t pick or eat them, and wash hands after collecting.",
  },
  {
    slug: "colors",
    activity: "The five-color walk", // the free activity whose packet links here (its name in free.ts)
    title: "A week of colors",
    intro: "A free lesson plan for ages 3–6 that grows out of the five-color walk: five short outdoor lessons about color, one a day. For a parent at home or a teacher with a group.",
    description: "A free week-long color lesson plan for preschoolers ages 3–6: five short outdoor lessons for parents and teachers. No printing needed.",
    days: [
      {
        day: "Monday",
        name: "one-color hunt",
        time: "15 minutes",
        need: "Nothing but your eyes",
        art: "poppy",
        steps: [
          "Let your child choose one color for today.",
          "Walk slowly and find as many things of that color as you can: petals, leaves, a door, a car.",
          "Count each one out loud as you find it.",
          "Back inside, ask: was your color easy or hard to find outside?",
        ],
        group: "Give each small group a different color, then compare whose color showed up most.",
      },
      {
        day: "Tuesday",
        name: "crayon match",
        time: "15 minutes",
        need: "Three or four crayons",
        art: "coneflower",
        steps: [
          "Pick three or four crayons and take them outside.",
          "Hold a crayon next to a flower, a leaf or a stone. Is it the same color?",
          "Keep looking until each crayon has a match from nature.",
          "Back inside, ask: which match was closest?",
        ],
        group: "Hand each child one crayon and let them hunt for its match, then show the class.",
      },
      {
        day: "Wednesday",
        name: "light and dark",
        time: "20 minutes",
        need: "Nothing extra",
        art: "fern",
        steps: [
          "Look closely at green things outside: grass, leaves, moss, a pine tree.",
          "Find one green that is light and one that is dark.",
          "Collect a few fallen leaves and line them up from lightest to darkest.",
          "Back inside, ask: how many different greens did you find?",
        ],
        group: "Lay everyone’s leaves in one long line from light to dark on the ground.",
      },
      {
        day: "Thursday",
        name: "rainbow line",
        time: "20 minutes",
        need: "A small bag for collecting",
        art: "butterfly2",
        steps: [
          "Remind everyone: we only collect things that have already fallen to the ground.",
          "Gather small fallen treasures in as many colors as you can find.",
          "Lay them on the ground in a line, like a rainbow: red, orange, yellow, green, blue, purple, brown.",
          "Which colors were easy to find? Which were missing?",
        ],
        group: "Build one big class rainbow, each child adding a treasure to the right color.",
      },
      {
        day: "Friday",
        name: "my color story",
        time: "20 minutes",
        need: "Paper and crayons",
        art: "ladybug",
        steps: [
          "Talk about the week: which colors did we find, and where?",
          "Take one more short walk and choose a favorite colorful thing.",
          "Back inside, draw it using the crayons that match its colors.",
          "Tell each other about your drawing and where you found it.",
        ],
        group: "Hang the drawings together as a class color wall.",
      },
    ],
    practice: {
      title: "What children practice this week",
      text: "Naming and matching colors, counting, comparing light and dark, putting things in order, and drawing what they saw.",
    },
    care: "Stay close by while children explore. Look at plants, mushrooms and bugs, but don’t pick or eat them, and wash hands after collecting.",
  },
  {
    slug: "leaves",
    activity: "Leaf rubbings",
    title: "A week of leaves",
    intro: "A free lesson plan for ages 3–6 that grows out of leaf rubbings: five short lessons about leaves, one a day. For a parent at home or a teacher with a group.",
    description: "A free week-long leaf lesson plan for preschoolers ages 3–6: five short outdoor lessons for parents and teachers.",
    days: [
      {
        day: "Monday",
        name: "leaf collecting",
        time: "15 minutes",
        need: "A small bag",
        art: "leaf",
        steps: [
          "Explain the rule: we only pick up leaves that have already fallen.",
          "Walk and collect five fallen leaves that look different from each other.",
          "Back inside, lay them out. How are they different: color, shape, size?",
          "Keep the leaves for the rest of the week.",
        ],
        group: "Ask each child to find one leaf no one else has, then look at them all together.",
      },
      {
        day: "Tuesday",
        name: "big and small",
        time: "15 minutes",
        need: "Your leaves from Monday",
        art: "aspen",
        steps: [
          "Line your leaves up from smallest to biggest.",
          "Measure each leaf with your hand. Is it bigger or smaller than your hand?",
          "Go outside and find a leaf even bigger than your biggest one.",
          "Then find one even smaller than your smallest one.",
        ],
        group: "Make one long class line of leaves from smallest to biggest.",
      },
      {
        day: "Wednesday",
        name: "edges and lines",
        time: "15 minutes",
        need: "Your leaves; a magnifying glass is a bonus",
        art: "oak",
        steps: [
          "Run a finger around the edge of each leaf. Is it smooth, bumpy or pointy?",
          "Turn a leaf over and find its lines. Trace them with your finger.",
          "Sort your leaves into two piles: smooth edges and bumpy or pointy edges.",
          "Ask: which pile has more?",
        ],
        group: "Pass leaves around a circle so each child can feel the different edges.",
      },
      {
        day: "Thursday",
        name: "rubbing gallery",
        time: "20 minutes",
        need: "Your leaves, paper and crayons with wrappers peeled off",
        art: "fern",
        steps: [
          "Lay a leaf bumpy side up and put the paper on top.",
          "Rub the long side of a crayon over it until the leaf’s lines appear.",
          "Make a rubbing of each leaf, in a different color each time.",
          "Mix up the leaves. Can you match each leaf to its rubbing?",
        ],
        group: "Hang everyone’s rubbings together and play the matching game as a class.",
      },
      {
        day: "Friday",
        name: "find the tree",
        time: "20 minutes",
        need: "Your favorite leaf from the week",
        art: "balsam",
        steps: [
          "Take your favorite leaf outside.",
          "Look up at the trees and bushes. Which one has leaves that look like yours?",
          "When you find it, hold your leaf up to its leaves to compare.",
          "Say thank you to the tree for its leaf.",
        ],
        group: "Walk as a group and stop at each tree a child thinks is a match.",
      },
    ],
    practice: {
      title: "What children practice this week",
      text: "Looking closely, comparing size and shape, sorting, counting, and matching a leaf to where it came from.",
    },
    care: "Stay close by while children explore. Only collect leaves that have fallen, don’t put plants in mouths, and wash hands afterward.",
  },
  {
    slug: "listening",
    activity: "One quiet minute",
    title: "A week of listening",
    intro: "A free lesson plan for ages 3–6 that grows out of one quiet minute: five short lessons about the sounds outside, one a day. For a parent at home or a teacher with a group.",
    description: "A free week-long listening lesson plan for preschoolers ages 3–6: five short outdoor lessons for parents and teachers. No printing needed.",
    days: [
      {
        day: "Monday",
        name: "one quiet minute",
        time: "10 minutes",
        need: "A spot to sit outside",
        art: "bird",
        steps: [
          "Sit down together and close your eyes, or look at the ground.",
          "Stay as still and quiet as you can for one minute.",
          "Hold up a finger for each sound you hear.",
          "Open your eyes. Count your fingers and tell each other what you heard.",
        ],
        group: "Have children keep their sounds a secret until the minute is over, then share.",
      },
      {
        day: "Tuesday",
        name: "near and far",
        time: "15 minutes",
        need: "A spot to sit outside",
        art: "squirrel",
        steps: [
          "Sit quietly for one minute and listen.",
          "When you hear a sound, point to where it’s coming from.",
          "Is it near or far away? Say “near” or “far” in a whisper.",
          "Ask: was the closest sound loud or quiet?",
        ],
        group: "Everyone points at the same time, then checks if they all pointed the same way.",
      },
      {
        day: "Wednesday",
        name: "loud and soft",
        time: "15 minutes",
        need: "Nothing extra",
        art: "bee",
        steps: [
          "Go outside and listen for the loudest sound you can hear.",
          "Then listen for the softest sound you can hear.",
          "Copy each sound with your voice: a loud one, then a soft one.",
          "Back inside, ask: which sound was your favorite to copy?",
        ],
        group: "Take turns copying a sound while the others guess what it was.",
      },
      {
        day: "Thursday",
        name: "sound map",
        time: "20 minutes",
        need: "Paper and a crayon",
        art: "rabbit",
        steps: [
          "Sit outside and draw a dot in the middle of your paper. That dot is you.",
          "When you hear a sound, draw a little mark on the paper where it came from.",
          "A bird above? Draw it at the top. A car behind you? Draw it at the bottom.",
          "Back inside, tell the story of your map.",
        ],
        group: "Compare maps: did everyone hear the same sounds in the same places?",
      },
      {
        day: "Friday",
        name: "a new spot",
        time: "15 minutes",
        need: "A new spot to sit outside",
        art: "snail",
        steps: [
          "Pick a new place to listen: under a tree, by a garden, near a fence.",
          "Sit for one quiet minute and count the sounds.",
          "Were they the same as Monday’s, or different?",
          "Ask: where would you like to listen next time?",
        ],
        group: "Vote together on the new listening spot before you go.",
      },
    ],
    practice: {
      title: "What children practice this week",
      text: "Sitting still, listening closely, telling near from far and loud from soft, and showing what they heard.",
    },
    care: "Stay close by while children explore, and choose listening spots away from traffic.",
  },
];
