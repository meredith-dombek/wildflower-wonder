// ─────────────────────────────────────────────────────────────
//  THE WORDS ON YOUR FREE ACTIVITIES PAGE (/free)
//  Each activity is one seed packet. Copy a { ... } block to add one.
//  art: the painting on the front, a name from public/art (no ".webp").
//  steps: one line per step, in order.
// ─────────────────────────────────────────────────────────────

export const free = {
  title: "Free activities to do today",
  intro: "No printing, no sign-up. Pick a packet, read the steps on its back, and head outside together.",
  description: "Free outdoor activities for children ages 3–6: a color walk, leaf rubbings and a listening game. No printing needed.",
  stepsLabel: "What to do",
  needLabel: "You need",
  turn: { over: "Turn it over", back: "Turn it back" }, // the words under each activity

  activities: [
    {
      name: "The five-color walk",
      time: "15 minutes",
      need: "Nothing but your eyes",
      art: "poppy",
      steps: [
        "Say five colors together: red, yellow, green, brown and white.",
        "Walk slowly and look for one thing of each color: a leaf, a petal, a stone, a bark patch.",
        "Point and say it out loud. Hold up a finger for each color you find.",
        "Found all five? Try again with a new color, like purple or orange.",
      ],
    },
    {
      name: "Leaf rubbings",
      time: "20 minutes",
      need: "Paper and a crayon with its wrapper peeled off",
      art: "leaf",
      steps: [
        "Collect three leaves that have fallen to the ground. Look for different shapes.",
        "Lay a leaf bumpy side up and put the paper on top.",
        "Rub the long side of the crayon over the paper until the leaf’s lines appear.",
        "Compare your rubbings. Which leaf has the most lines?",
      ],
    },
    {
      name: "One quiet minute",
      time: "5 minutes",
      need: "A spot to sit outside",
      art: "bird",
      steps: [
        "Sit down together and close your eyes, or look at the ground.",
        "Stay as still and quiet as you can for one minute.",
        "Each time you hear a sound, hold up a finger: a bird, the wind, a car, a dog.",
        "Open your eyes. Count your fingers and tell each other what you heard.",
      ],
    },
  ],

  // Shown as a pencil packet until there's a real free download to give.
  printables: {
    name: "Free printables",
    text: "Free pages to print at home are on the way. They’ll appear here once they’re finished.",
    soon: "Coming soon",
  },

  care: "Stay close by while your child explores. Look at plants, mushrooms and bugs, but don’t pick or eat them.",
};
