import { test } from "node:test";
import assert from "node:assert/strict";
import { toggleWish, isWished, wishedProducts, moveToCart } from "../src/wishlist.js";
import { products } from "../src/products.js";

test("toggleWish adds then removes", () => {
  const a = toggleWish([], 2);
  assert.deepEqual(a, [2]);
  assert.deepEqual(toggleWish(a, 2), []);
});

test("toggleWish does not mutate input", () => {
  const l = [1];
  toggleWish(l, 3);
  assert.deepEqual(l, [1]);
});

test("isWished", () => {
  assert.equal(isWished([1, 2], 2), true);
  assert.equal(isWished([1, 2], 3), false);
});

test("wishedProducts skips unknown ids and keeps order", () => {
  assert.deepEqual(wishedProducts([4, 99, 1], products).map((p) => p.id), [4, 1]);
});

test("moveToCart moves item and increments quantity", () => {
  const r = moveToCart([1, 2], { 2: 1 }, 2);
  assert.deepEqual(r, { list: [1], cart: { 2: 2 } });
});

test("moveToCart ignores items not on the list", () => {
  const list = [1], cart = {};
  assert.deepEqual(moveToCart(list, cart, 5), { list, cart });
});
