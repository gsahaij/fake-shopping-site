import test from "node:test";
import assert from "node:assert/strict";
import { recordView, recentProducts, loadRecent, saveRecent } from "../src/recent.js";

const products = [{ id: 1, name: "Duck" }, { id: 2, name: "Mug" }, { id: 3, name: "Cactus" }];

test("recordView puts newest first and de-duplicates without mutating", () => {
  const r = [1, 2];
  assert.deepEqual(recordView(r, 2), [2, 1]);
  assert.deepEqual(recordView(r, 3), [3, 1, 2]);
  assert.deepEqual(r, [1, 2]);
});

test("recordView caps the list length", () => {
  assert.deepEqual(recordView([1, 2, 3], 4, 3), [4, 1, 2]);
});

test("recentProducts maps ids to products and drops unknown ids", () => {
  assert.deepEqual(recentProducts([3, 99, 1], products).map((p) => p.name), ["Cactus", "Duck"]);
});

test("loadRecent/saveRecent round-trip and tolerate bad data", () => {
  const store = new Map();
  const s = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
  assert.deepEqual(loadRecent(s), []);
  saveRecent(s, [2, 1]);
  assert.deepEqual(loadRecent(s), [2, 1]);
  store.set("recent", "{oops");
  assert.deepEqual(loadRecent(s), []);
  store.set("recent", '{"a":1}');
  assert.deepEqual(loadRecent(s), []);
});
