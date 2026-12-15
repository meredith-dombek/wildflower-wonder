import { test } from "node:test";
import assert from "node:assert/strict";
import { searchShop } from "./shop.ts";

const shelves = [
  { id: "digital-downloads", name: "Digital Downloads", plan: "Scavenger hunts to print." },
  { id: "seasonal-activities", name: "Seasonal Activities", plan: "Packs to match what’s happening outside." },
  { id: "craft-kits", name: "Physical Craft Kits", plan: "Kits that arrive by mail." },
];
const products = [
  { slug: "pack", name: "Explorer Pack", category: "digital-downloads", summary: "Hunt, match and count.", format: "PDF", inside: [{ name: "Flower coloring page" }] },
];

// [shelf, how many products it shows, is it empty] for each shelf the search shows
const shown = (q) => searchShop(q, shelves, products).filter((r) => r.shown).map((r) => [r.shelf.id, r.items.length, r.empty]);

test("no search shows every shelf, and the ones without products are empty", () => {
  assert.deepEqual(shown("  "), [["digital-downloads", 1, false], ["seasonal-activities", 0, true], ["craft-kits", 0, true]]);
});

test("a word inside a product finds that product on its shelf", () => {
  assert.deepEqual(shown("Coloring"), [["digital-downloads", 1, false]]);
});

test("a word in an empty shelf's plan finds the empty shelf", () => {
  assert.deepEqual(shown("kits"), [["craft-kits", 0, true]]);
});

test("words can come from the shelf and the product together", () => {
  assert.deepEqual(shown("digital flower"), [["digital-downloads", 1, false]]);
});

test("a straight apostrophe matches a curly one", () => {
  assert.deepEqual(shown("what's"), [["seasonal-activities", 0, true]]);
});

test("nothing matching shows no shelves", () => {
  assert.deepEqual(shown("dinosaur"), []);
});
