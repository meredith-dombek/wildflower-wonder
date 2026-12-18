import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { createReader } from "@keystatic/core/reader";
import config, { ACTIVITIES, PAINTINGS } from "../keystatic.config.ts";
import { free } from "../content/free.ts";

// The lesson plans as the site reads them: the files the admin page saves in content/lesson-plans/.
const lessons = await createReader(process.cwd(), config).collections.lessons.all();

test("the four first lesson plans are there", () => {
  for (const slug of ["scavenger-walks", "colors", "leaves", "listening"]) assert.ok(lessons.some((l) => l.slug === slug), slug);
});

test("every lesson plan has its own web address", () => {
  for (const { slug } of lessons) assert.match(slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, slug);
});

test("the admin page offers exactly the free activities that exist, so links always show", () => {
  assert.deepEqual([...ACTIVITIES].sort(), free.activities.map((a) => a.name).sort());
});

test("every painting the admin page offers exists in public/art", () => {
  for (const p of PAINTINGS) assert.ok(existsSync(new URL(`../public/art/${p}.webp`, import.meta.url)), `public/art/${p}.webp is missing`);
});

test("every lesson plan has days, and every day has steps", () => {
  for (const { slug, entry } of lessons) {
    assert.ok(entry.days.length > 0, `${slug} has no days`);
    for (const d of entry.days) assert.ok(d.steps.length > 0, `${slug} ${d.day} has no steps`);
  }
});
