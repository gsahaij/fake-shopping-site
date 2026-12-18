import test from "node:test";
import assert from "node:assert/strict";
import { products } from "../src/products.js";
import { totalCents, formatCents } from "../src/cart.js";

test("catalog is non-empty", () => {
  assert.ok(Array.isArray(products) && products.length > 0);
});

test("product ids are unique positive integers", () => {
  const ids = products.map((p) => p.id);
  assert.ok(ids.every((id) => Number.isInteger(id) && id > 0));
  assert.equal(new Set(ids).size, ids.length);
});

test("product names are non-empty and unique (case-insensitive)", () => {
  const names = products.map((p) => p.name.trim().toLowerCase());
  assert.ok(names.every((n) => n.length > 0));
  assert.equal(new Set(names).size, names.length);
});

test("prices are positive and representable in whole cents", () => {
  for (const p of products) {
    assert.ok(Number.isFinite(p.price) && p.price > 0, `${p.name} price`);
    const cents = p.price * 100;
    assert.ok(Math.abs(cents - Math.round(cents)) < 1e-6, `${p.name} has sub-cent precision`);
  }
});

test("one of each product totals to the sum of cent prices", () => {
  const cart = Object.fromEntries(products.map((p) => [p.id, 1]));
  const expected = products.reduce((s, p) => s + Math.round(p.price * 100), 0);
  assert.equal(totalCents(cart, products), expected);
  assert.match(formatCents(expected), /^\$\d+\.\d{2}$/);
});
