import test from "node:test";
import assert from "node:assert/strict";
import { relatedProducts, relatedNotInCart } from "../src/related.js";

const products = [
  { id: 1, name: "Rubber Duck", price: 4.99 },
  { id: 2, name: "Mystery Mug", price: 12.5 },
  { id: 3, name: "Sticker Pack", price: 3.25 },
  { id: 4, name: "Desk Cactus", price: 18 },
];

test("relatedProducts orders by closest price and excludes the product itself", () => {
  assert.deepEqual(relatedProducts(products, 1).map((p) => p.id), [3, 2, 4]);
});

test("relatedProducts respects the limit", () => {
  assert.deepEqual(relatedProducts(products, 2, 1).map((p) => p.id), [4]);
});

test("relatedProducts returns [] for unknown id or non-positive limit", () => {
  assert.deepEqual(relatedProducts(products, 99), []);
  assert.deepEqual(relatedProducts(products, 1, 0), []);
});

test("relatedProducts breaks price ties by catalog order", () => {
  const tied = [
    { id: 1, name: "A", price: 10 },
    { id: 2, name: "B", price: 8 },
    { id: 3, name: "C", price: 12 },
  ];
  assert.deepEqual(relatedProducts(tied, 1).map((p) => p.id), [2, 3]);
});

test("relatedNotInCart skips items already in the cart and still fills the limit", () => {
  assert.deepEqual(relatedNotInCart(products, 1, { 3: 2 }, 2).map((p) => p.id), [2, 4]);
  assert.deepEqual(relatedNotInCart(products, 1, { 3: 0 }, 1).map((p) => p.id), [3]);
});
