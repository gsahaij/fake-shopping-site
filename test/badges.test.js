import test from "node:test";
import assert from "node:assert/strict";
import { badgesFor, extremeIds, badgeMap, BUDGET_MAX, PREMIUM_MIN } from "../src/badges.js";
import { products } from "../src/products.js";

test("budget and premium thresholds are exclusive/inclusive as documented", () => {
  assert.deepEqual(badgesFor({ id: 1, price: BUDGET_MAX - 0.01 }), ["Budget pick"]);
  assert.deepEqual(badgesFor({ id: 1, price: BUDGET_MAX }), []);
  assert.deepEqual(badgesFor({ id: 1, price: PREMIUM_MIN }), ["Splurge"]);
});

test("invalid products get no badges", () => {
  assert.deepEqual(badgesFor(null), []);
  assert.deepEqual(badgesFor({ id: 1, price: "3" }), []);
});

test("extremeIds finds cheapest and priciest, ignoring single or all-equal lists", () => {
  assert.deepEqual(extremeIds(products), { cheapestId: 3, priciestId: 4 });
  assert.deepEqual(extremeIds([products[0]]), {});
  assert.deepEqual(extremeIds([{ id: 1, price: 2 }, { id: 2, price: 2 }]), {});
  assert.deepEqual(extremeIds([]), {});
});

test("badgeMap labels the real catalog", () => {
  const m = badgeMap(products);
  assert.deepEqual(m[1], ["Budget pick"]);
  assert.deepEqual(m[2], []);
  assert.deepEqual(m[3], ["Budget pick", "Lowest price"]);
  assert.deepEqual(m[4], ["Splurge", "Top shelf"]);
});
