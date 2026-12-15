import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { lessons } from "../content/lessons.ts";
import { free } from "../content/free.ts";

test("every lesson plan has its own address", () => {
  const slugs = lessons.map((l) => l.slug);
  assert.deepEqual(slugs, [...new Set(slugs)]);
  for (const s of slugs) assert.match(s, /^[a-z0-9]+(-[a-z0-9]+)*$/, s);
});

test("a lesson plan tied to an activity names a real free activity, so its link shows", () => {
  const names = free.activities.map((a) => a.name);
  for (const l of lessons) if (l.activity) assert.ok(names.includes(l.activity), `${l.slug}: no free activity called "${l.activity}"`);
});

test("every lesson plan is linked from the Free activities page somehow", () => {
  for (const l of lessons) assert.ok(l.activity || l.linkFromFree, `${l.slug} has no way in`);
});

test("every painting a lesson plan names exists", () => {
  const arts = lessons.flatMap((l) => [...l.days.map((d) => d.art), ...(l.linkFromFree ? [l.linkFromFree.art] : [])]);
  for (const a of arts) assert.ok(existsSync(new URL(`../public/art/${a}.webp`, import.meta.url)), `public/art/${a}.webp is missing`);
});
