import test from "node:test";
import assert from "node:assert/strict";
import { orderSummary } from "../src/summary.js";
import { products } from "../src/products.js";
import { FLAT_RATE } from "../src/shipping.js";

test("empty cart totals zero with no shipping", () => {
  assert.deepEqual(orderSummary({}, products), { subtotal: 0, discount: 0, shipping: 0, total: 0 });
});

test("small cart pays flat-rate shipping", () => {
  const s = orderSummary({ 1: 1 }, products); // $4.99
  assert.equal(s.subtotal, 499);
  assert.equal(s.shipping, FLAT_RATE);
  assert.equal(s.total, 499 + FLAT_RATE);
});

test("promo applies before the free-shipping check", () => {
  const cart = { 4: 2 }; // $36.00 -> free shipping without a promo
  assert.equal(orderSummary(cart, products).shipping, 0);
  const s = orderSummary(cart, products, "fiveoff"); // $31.00 after discount
  assert.equal(s.discount, 500);
  assert.equal(s.shipping, FLAT_RATE);
  assert.equal(s.total, 3100 + FLAT_RATE);
});

test("unknown promo code changes nothing", () => {
  assert.equal(orderSummary({ 4: 2 }, products, "NOPE").discount, 0);
});
