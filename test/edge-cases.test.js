import test from "node:test";
import assert from "node:assert/strict";
import { addItem, removeItem, countItems, totalCents, formatCents } from "../src/cart.js";
import { discountCents, promoCodes } from "../src/promo.js";
import { shippingCents, remainingForFreeShipping, freeShippingProgress, FREE_SHIPPING_THRESHOLD, FLAT_RATE } from "../src/shipping.js";
import { products } from "../src/products.js";

test("cart helpers never mutate their input", () => {
  const cart = Object.freeze({ 1: 2 });
  assert.deepEqual(addItem(cart, 2), { 1: 2, 2: 1 });
  assert.deepEqual(removeItem(cart, 1), { 1: 1 });
  assert.deepEqual(cart, { 1: 2 });
});

test("removing an item that is not in the cart is a no-op", () => {
  assert.deepEqual(removeItem({ 1: 1 }, 99), { 1: 1 });
  assert.deepEqual(removeItem({}, 1), {});
});

test("empty cart counts and totals zero; unknown ids are ignored", () => {
  assert.equal(countItems({}), 0);
  assert.equal(totalCents({}, products), 0);
  assert.equal(totalCents({ 999: 5 }, products), 0);
});

test("formatCents handles zero and sub-dollar amounts", () => {
  assert.equal(formatCents(0), "$0.00");
  assert.equal(formatCents(5), "$0.05");
});

test("promo codes: whitespace, case, empty and unknown inputs", () => {
  assert.equal(discountCents("  duck10 ", 1000), 100);
  assert.equal(discountCents("", 1000), 0);
  assert.equal(discountCents(null, 1000), 0);
  assert.equal(discountCents("NOPE", 1000), 0);
  assert.equal(discountCents("DUCK10", 0), 0);
});

test("fixed promo never discounts more than the subtotal", () => {
  assert.equal(promoCodes.FIVEOFF.value, 500);
  assert.equal(discountCents("FIVEOFF", 300), 300);
  assert.equal(discountCents("FIVEOFF", 500), 500);
});

test("shipping boundary: free exactly at the threshold", () => {
  assert.equal(shippingCents(0), 0);
  assert.equal(shippingCents(FREE_SHIPPING_THRESHOLD - 1), FLAT_RATE);
  assert.equal(shippingCents(FREE_SHIPPING_THRESHOLD), 0);
  assert.equal(remainingForFreeShipping(FREE_SHIPPING_THRESHOLD + 100), 0);
  assert.equal(remainingForFreeShipping(1), FREE_SHIPPING_THRESHOLD - 1);
});

test("free-shipping progress is clamped to 0..100", () => {
  assert.equal(freeShippingProgress(-50), 0);
  assert.equal(freeShippingProgress(FREE_SHIPPING_THRESHOLD * 3), 100);
  assert.equal(freeShippingProgress(FREE_SHIPPING_THRESHOLD / 2), 50);
});
