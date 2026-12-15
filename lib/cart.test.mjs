import { test } from "node:test";
import assert from "node:assert/strict";
import { normalize, add, setQty, remove, totalCents, canBuy } from "./cart.ts";

const pack = { slug: "pack", kind: "digital", price: 6.99, status: "available" };
const kit = { slug: "kit", kind: "physical", price: 24.5, status: "available" };
const forSale = [pack, kit];

test("a saved cart keeps only products that are for sale, one line each", () => {
  const saved = [{ slug: "kit", qty: 2 }, { slug: "gone", qty: 1 }, { slug: "kit", qty: 1 }, { slug: "pack", qty: 1 }];
  assert.deepEqual(normalize(saved, forSale), [{ slug: "pack", qty: 1 }, { slug: "kit", qty: 3 }]);
});

test("a product taken off sale drops out of a saved cart", () => {
  assert.deepEqual(normalize([{ slug: "pack", qty: 1 }], [kit]), []);
});

test("garbage from the device's storage becomes an empty cart", () => {
  for (const raw of [null, "x", 42, {}, [null], [{ slug: 1, qty: 1 }], [{ slug: "pack", qty: "lots" }], [{ slug: "pack", qty: -2 }]]) {
    assert.deepEqual(normalize(raw, forSale), [], JSON.stringify(raw));
  }
});

test("a download is always one; a kit goes up to ten", () => {
  let cart = add(add([], "pack", forSale), "pack", forSale);
  assert.deepEqual(cart, [{ slug: "pack", qty: 1 }]);
  cart = setQty(add(cart, "kit", forSale), "kit", 99, forSale);
  assert.deepEqual(cart, [{ slug: "pack", qty: 1 }, { slug: "kit", qty: 10 }]);
  assert.deepEqual(setQty(cart, "kit", 0, forSale), [{ slug: "pack", qty: 1 }]);
  assert.deepEqual(remove(cart, "pack"), [{ slug: "kit", qty: 10 }]);
});

test("adding something not for sale changes nothing", () => {
  assert.deepEqual(add([], "coming-soon-thing", forSale), []);
});

test("the total is exact, in cents", () => {
  assert.equal(totalCents([{ slug: "pack", qty: 1 }, { slug: "kit", qty: 3 }], forSale), 699 + 7350);
});

test("nothing is for sale until checkout is connected", () => {
  assert.equal(canBuy(pack), false);
});
