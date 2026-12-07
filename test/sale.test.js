import test from "node:test";
import assert from "node:assert/strict";
import { isOnSale, effectivePrice, percentOff, saleBadge, savingsCents, totalSavingsCents } from "../src/sale.js";

const duck = { id: 1, name: "Rubber Duck", price: 10, salePrice: 7.5 };
const mug = { id: 2, name: "Mystery Mug", price: 12.5 };

test("isOnSale requires a salePrice below the regular price", () => {
  assert.equal(isOnSale(duck), true);
  assert.equal(isOnSale(mug), false);
  assert.equal(isOnSale({ price: 5, salePrice: 5 }), false);
  assert.equal(isOnSale({ price: 5, salePrice: 9 }), false);
  assert.equal(isOnSale({ price: 5, salePrice: -1 }), false);
});

test("effectivePrice picks sale price when on sale", () => {
  assert.equal(effectivePrice(duck), 7.5);
  assert.equal(effectivePrice(mug), 12.5);
});

test("percentOff rounds to whole percent and is 0 off-sale", () => {
  assert.equal(percentOff(duck), 25);
  assert.equal(percentOff({ price: 3, salePrice: 2 }), 33);
  assert.equal(percentOff(mug), 0);
});

test("saleBadge renders label or empty string", () => {
  assert.equal(saleBadge(duck), "25% OFF");
  assert.equal(saleBadge(mug), "");
});

test("savingsCents scales with quantity", () => {
  assert.equal(savingsCents(duck, 3), 750);
  assert.equal(savingsCents(duck, 0), 0);
  assert.equal(savingsCents(mug, 5), 0);
});

test("totalSavingsCents sums across the cart and ignores unknown ids", () => {
  assert.equal(totalSavingsCents({ 1: 2, 2: 4, 99: 1 }, [duck, mug]), 500);
});
