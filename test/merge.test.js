import test from "node:test";
import assert from "node:assert/strict";
import { mergeCarts } from "../src/merge.js";

test("sums quantities for shared products and keeps the rest", () => {
  assert.deepEqual(mergeCarts({ 1: 2, 2: 1 }, { 1: 1, 3: 4 }), { 1: 3, 2: 1, 3: 4 });
});

test("does not mutate its inputs", () => {
  const a = { 1: 1 };
  const b = { 1: 1 };
  mergeCarts(a, b);
  assert.deepEqual(a, { 1: 1 });
  assert.deepEqual(b, { 1: 1 });
});

test("ignores invalid quantities and non-object carts", () => {
  assert.deepEqual(mergeCarts({ 1: 0, 2: -1, 3: 1.5, 4: "2", 5: 2 }, null), { 5: 2 });
  assert.deepEqual(mergeCarts([1, 2], undefined), {});
});

test("caps the merged quantity per item", () => {
  assert.deepEqual(mergeCarts({ 1: 8 }, { 1: 5, 2: 1 }, 10), { 1: 10, 2: 1 });
});
