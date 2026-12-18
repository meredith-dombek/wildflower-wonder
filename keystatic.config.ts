import { collection, config, fields } from "@keystatic/core";

// The admin page (/keystatic) where the owner writes lesson plans in a form instead of editing code.
// It only runs on the owner's computer for now (`npm run dev`): on the published site it is switched off,
// until Step 7 sets up signing in with GitHub (Keystatic's "GitHub mode").
export const showAdminUI = process.env.NODE_ENV === "development";

// The cut-paper paintings in public/art a lesson can use. Add a name here after drawing a new one in art/.
export const PAINTINGS = [
  "acorn", "aspen", "balsam", "bee", "bird", "butterfly", "butterfly2", "coneflower", "daisy", "fern",
  "fox", "ladybug", "leaf", "mushroom", "mushroom2", "oak", "poppy", "rabbit", "snail", "squirrel",
];
// The free activities in content/free.ts a lesson plan can grow out of (their names must match exactly).
export const ACTIVITIES = ["The five-color walk", "Leaf rubbings", "One quiet minute"];
// What a day's lesson helps children learn, like the learning domains on a preschool lesson plan.
export const AREAS = ["Science & nature", "Math", "Language", "Art", "Movement", "Senses", "Feelings & friends"];
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const painting = (label: string, defaultValue: string) =>
  fields.select({ label, options: PAINTINGS.map((p) => ({ label: p, value: p })), defaultValue });
const required = (label: string, description?: string, multiline = false) =>
  fields.text({ label, description, multiline, validation: { length: { min: 1 } } });

export default config({
  storage: { kind: "local" },
  ui: { brand: { name: "Wildflower & Wonder" } },
  collections: {
    lessons: collection({
      label: "Lesson plans",
      slugField: "title",
      path: "content/lesson-plans/*",
      format: { data: "json" },
      entryLayout: "form",
      columns: ["title", "date"],
      schema: {
        title: fields.slug({
          name: { label: "Title", description: "Like “A week of colors”." },
          slug: { label: "Web address", description: "Made from the title. The page will be /free/lessons/<this>." },
        }),
        date: fields.date({ label: "Date", description: "Newest lesson plans show first.", defaultValue: { kind: "today" }, validation: { isRequired: true } }),
        intro: required("Introduction", "One or two sentences under the title: who it’s for and what the week is about.", true),
        art: painting("Painting on its packet", "fox"),
        activity: fields.select({
          label: "Grows out of a free activity",
          description: "If you pick one, that activity’s packet links to this lesson plan.",
          options: [{ label: "None", value: "" }, ...ACTIVITIES.map((a) => ({ label: a, value: a }))],
          defaultValue: "",
        }),
        days: fields.array(
          fields.object({
            day: fields.select({ label: "Day", options: DAYS.map((d) => ({ label: d, value: d })), defaultValue: "Monday" }),
            name: required("Lesson name", "Short, lowercase, like “sound hunt”."),
            time: required("How long", "Like “15 minutes”."),
            need: required("What you need", "Like “Paper and a crayon”."),
            art: painting("Painting", "leaf"),
            areas: fields.multiselect({
              label: "Learning areas",
              description: "What this lesson helps children learn. Pick one or more.",
              options: AREAS.map((a) => ({ label: a, value: a })),
            }),
            goal: required("Children will…", "Finish the sentence, like “count things of one color”."),
            steps: fields.array(required("Step", undefined, true), { label: "Steps", itemLabel: (p) => p.value || "New step" }),
            group: required("With a group", "A tip for doing it with a class or group.", true),
          }),
          { label: "Days", itemLabel: (p) => `${p.fields.day.value}: ${p.fields.name.value || "new lesson"}`, validation: { length: { min: 1 } } },
        ),
        practice: required("What children practice", "One sentence, shown under the week.", true),
        care: required("Safety note", undefined, true),
      },
    }),
  },
});
