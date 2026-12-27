import test from "node:test";
import assert from "node:assert/strict";
import { freeShippingSuggestions } from "../src/upsell.js";

const catalog = [
  { id: 1, name: "A", price: 4.99 },
  { id: 2, name: "B", price: 12.5 },
  { id: 3, name: "C", price: 3.25 },
  { id: 4, name: "D", price: 18 },
];

test("no suggestions for empty cart or when already free shipping", () => {
  assert.deepEqual(freeShippingSuggestions(0, catalog), []);
  assert.deepEqual(freeShippingSuggestions(3500, catalog), []);
  assert.deepEqual(freeShippingSuggestions(5000, catalog), []);
});

test("cheapest item that reaches the threshold comes first", () => {
  const s = freeShippingSuggestions(2000, catalog); // gap 1500
  assert.deepEqual(s.map((x) => x.product.id), [4, 2, 1]);
  assert.equal(s[0].reachesFreeShipping, true);
  assert.equal(s[0].shortByCents, 0);
  assert.equal(s[1].reachesFreeShipping, false);
  assert.equal(s[1].shortByCents, 250);
});

test("respects limit", () => {
  assert.equal(freeShippingSuggestions(2000, catalog, { limit: 1 }).length, 1);
  assert.equal(freeShippingSuggestions(2000, catalog, { limit: 0 }).length, 0);
});
