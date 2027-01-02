import test from "node:test";
import assert from "node:assert/strict";
import { sanitizeCart, isCartClean, MAX_QTY_PER_LINE } from "../src/sanitize.js";
import { products } from "../src/products.js";

test("keeps valid lines", () => {
  assert.deepEqual(sanitizeCart({ 1: 2, 3: 1 }, products), { 1: 2, 3: 1 });
});

test("drops unknown products and bad quantities", () => {
  const dirty = { 1: 0, 2: -3, 3: "abc", 4: NaN, 99: 5, foo: 1 };
  assert.deepEqual(sanitizeCart(dirty, products), {});
});

test("floors fractions and caps quantity", () => {
  assert.deepEqual(sanitizeCart({ 1: 2.9, 2: 1000 }, products), { 1: 2, 2: MAX_QTY_PER_LINE });
  assert.deepEqual(sanitizeCart({ 1: 50 }, products, 10), { 1: 10 });
});

test("accepts numeric strings", () => {
  assert.deepEqual(sanitizeCart({ 1: "3" }, products), { 1: 3 });
});

test("non-object input yields an empty cart", () => {
  for (const bad of [null, undefined, 5, "x", []]) {
    assert.deepEqual(sanitizeCart(bad, products), {});
  }
});

test("does not mutate its input", () => {
  const input = { 1: 2.5, 99: 1 };
  sanitizeCart(input, products);
  assert.deepEqual(input, { 1: 2.5, 99: 1 });
});

test("isCartClean", () => {
  assert.equal(isCartClean({ 1: 2 }, products), true);
  assert.equal(isCartClean({}, products), true);
  assert.equal(isCartClean({ 1: 2, 99: 1 }, products), false);
  assert.equal(isCartClean({ 1: 1.5 }, products), false);
});
