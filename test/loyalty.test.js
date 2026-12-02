import test from "node:test";
import assert from "node:assert/strict";
import { tierFor, pointsEarned, redeemCents, nextTier } from "../src/loyalty.js";

test("tier boundaries", () => {
  assert.equal(tierFor(0).name, "Bronze");
  assert.equal(tierFor(499).name, "Bronze");
  assert.equal(tierFor(500).name, "Silver");
  assert.equal(tierFor(2000).name, "Gold");
  assert.equal(tierFor(-5).name, "Bronze");
});
test("points earned use whole dollars and tier multiplier", () => {
  assert.equal(pointsEarned(1999), 19);
  assert.equal(pointsEarned(1000, 500), 12);
  assert.equal(pointsEarned(1000, 2000), 15);
  assert.equal(pointsEarned(0), 0);
  assert.equal(pointsEarned(-100), 0);
});
test("redeem is capped by balance and total", () => {
  assert.equal(redeemCents(300, 1000, 5000), 300);
  assert.equal(redeemCents(300, 100, 5000), 100);
  assert.equal(redeemCents(900, 1000, 400), 400);
  assert.equal(redeemCents(-5, 100, 400), 0);
});
test("next tier progress", () => {
  assert.deepEqual(nextTier(100), { next: "Silver", remaining: 400 });
  assert.deepEqual(nextTier(600), { next: "Gold", remaining: 1400 });
  assert.deepEqual(nextTier(5000), { next: null, remaining: 0 });
});
