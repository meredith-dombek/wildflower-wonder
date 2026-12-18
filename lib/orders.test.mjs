import { test } from "node:test";
import assert from "node:assert/strict";
import { checkoutItems, downloadable, DOWNLOAD_DAYS } from "./orders.ts";

const now = Date.UTC(2026, 11, 15);
const secs = (ms) => Math.floor(ms / 1000);
const order = (o) => ({ payment_status: "paid", created: secs(now), metadata: { slugs: "pack,other" }, ...o });

test("Stripe is asked for the content's price, in cents, per line", () => {
  const forSale = [{ slug: "pack", name: "Explorer Pack", price: 6.99 }];
  assert.deepEqual(checkoutItems([{ slug: "pack", qty: 1 }], forSale), [
    { quantity: 1, price_data: { currency: "usd", unit_amount: 699, product_data: { name: "Explorer Pack" } } },
  ]);
});

test("a paid order can download what it bought", () => {
  assert.deepEqual(downloadable(order({}), now), ["pack", "other"]);
});

test("an unpaid order can download nothing", () => {
  assert.deepEqual(downloadable(order({ payment_status: "unpaid" }), now), []);
});

test("links stop working after the download window", () => {
  const day = 86400_000;
  assert.deepEqual(downloadable(order({ created: secs(now - (DOWNLOAD_DAYS - 1) * day) }), now), ["pack", "other"]);
  assert.deepEqual(downloadable(order({ created: secs(now - (DOWNLOAD_DAYS + 1) * day) }), now), []);
});

test("an order with no products listed can download nothing", () => {
  assert.deepEqual(downloadable(order({ metadata: null }), now), []);
  assert.deepEqual(downloadable(order({ metadata: {} }), now), []);
});
