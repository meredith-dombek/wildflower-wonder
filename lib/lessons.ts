import { createReader } from "@keystatic/core/reader";
import config from "../keystatic.config";

// The lesson plans the owner writes in the admin page (/keystatic), saved as files in content/lesson-plans/.
const reader = createReader(process.cwd(), config);

// Every lesson plan, newest first.
export async function allLessons() {
  const all = await reader.collections.lessons.all();
  return all
    .map(({ slug, entry }) => ({ slug, ...entry }))
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? "") || a.title.localeCompare(b.title));
}
