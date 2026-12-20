import test from "node:test";
import assert from "node:assert/strict";
import { daysLeftToReturn, returnEligibility, refundCents } from "../src/returns.js";

const now = new Date("2026-12-20T12:00:00Z");

test("daysLeftToReturn counts down from 30", () => {
  assert.equal(daysLeftToReturn("2026-12-10T12:00:00Z", now), 20);
  assert.equal(daysLeftToReturn("2026-12-20T12:00:00Z", now), 30);
  assert.equal(daysLeftToReturn("2026-01-01T00:00:00Z", now), 0);
});

test("recent orders are eligible", () => {
  assert.deepEqual(returnEligibility({}, "2026-12-01T12:00:00Z", now), { ok: true, reason: "" });
});

test("final sale and expired windows are rejected", () => {
  assert.equal(returnEligibility({ finalSale: true }, "2026-12-19T12:00:00Z", now).ok, false);
  const old = returnEligibility({}, "2026-10-01T12:00:00Z", now);
  assert.equal(old.ok, false);
  assert.match(old.reason, /30 days/);
});

test("future order dates are rejected", () => {
  assert.equal(returnEligibility({}, "2027-01-01T00:00:00Z", now).ok, false);
});

test("refundCents clamps quantity to the purchased amount", () => {
  const line = { qty: 3, unitCents: 499 };
  assert.equal(refundCents(line, 2), 998);
  assert.equal(refundCents(line, 10), 1497);
  assert.equal(refundCents(line, -1), 0);
});
