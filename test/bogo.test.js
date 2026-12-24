import test from "node:test";
import assert from "node:assert/strict";
import { freeUnits, bogoDiscountCents, lineTotalAfterBogo, unitsToNextFree } from "../src/bogo.js";

test("freeUnits for buy 2 get 1", () => {
  assert.equal(freeUnits(0), 0);
  assert.equal(freeUnits(2), 0);
  assert.equal(freeUnits(3), 1);
  assert.equal(freeUnits(5), 1);
  assert.equal(freeUnits(6), 2);
});

test("freeUnits handles custom deals and bad input", () => {
  assert.equal(freeUnits(10, 4, 1), 2);
  assert.equal(freeUnits(4, 1, 1), 2);
  assert.equal(freeUnits(-3), 0);
  assert.equal(freeUnits(1.5), 0);
  assert.equal(freeUnits(5, 0, 1), 0);
});

test("discount and line total", () => {
  assert.equal(bogoDiscountCents(499, 3), 499);
  assert.equal(lineTotalAfterBogo(499, 3), 998);
  assert.equal(lineTotalAfterBogo(499, 2), 998);
  assert.equal(lineTotalAfterBogo(499, 0), 0);
  assert.equal(bogoDiscountCents(-5, 3), 0);
});

test("unitsToNextFree", () => {
  assert.equal(unitsToNextFree(0), 2);
  assert.equal(unitsToNextFree(1), 1);
  assert.equal(unitsToNextFree(2), 0);
  assert.equal(unitsToNextFree(3), 2);
  assert.equal(unitsToNextFree(4), 1);
});
