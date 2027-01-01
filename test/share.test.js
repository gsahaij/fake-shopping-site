import test from "node:test";
import assert from "node:assert/strict";
import { encodeCart, decodeCart, cartShareUrl, cartFromUrl } from "../src/share.js";

const products = [{ id: 1 }, { id: 2 }, { id: 3 }];

test("encodeCart is sorted and skips bad quantities", () => {
  assert.equal(encodeCart({ 3: 1, 1: 2, 2: 0 }), "1x2,3x1");
  assert.equal(encodeCart({}), "");
});

test("decodeCart round-trips", () => {
  const cart = { 1: 2, 3: 1 };
  assert.deepEqual(decodeCart(encodeCart(cart), products), cart);
});

test("decodeCart ignores junk, unknown ids and caps quantity", () => {
  assert.deepEqual(decodeCart("1x2,abc,9x1,2x500,3x0", products), { 1: 2, 2: 99 });
  assert.deepEqual(decodeCart(null, products), {});
});

test("decodeCart merges duplicates within the cap", () => {
  assert.deepEqual(decodeCart("1x60,1x60", products), { 1: 99 });
});

test("share url helpers", () => {
  assert.equal(cartShareUrl("http://x/#old", { 1: 2 }), "http://x/#cart=1x2");
  assert.equal(cartShareUrl("http://x/", {}), "http://x/");
  assert.deepEqual(cartFromUrl("http://x/#cart=1x2,2x1", products), { 1: 2, 2: 1 });
  assert.deepEqual(cartFromUrl("http://x/", products), {});
});
