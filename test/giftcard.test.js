import test from "node:test";
import assert from "node:assert/strict";
import { findGiftCard, applyGiftCard, redeem, normalizeGiftCode } from "../src/giftcard.js";

test("lookup is case and whitespace insensitive", () => {
  assert.equal(normalizeGiftCode("  gift-x "), "GIFT-X");
  assert.equal(findGiftCard(" gift-small-0001 ").balance, 500);
  assert.equal(findGiftCard("nope"), null);
  assert.equal(findGiftCard(""), null);
});
test("card smaller than amount due is fully used", () => {
  assert.deepEqual(applyGiftCard({ code: "A", balance: 500 }, 1200), { applied: 500, remainingDue: 700, remainingBalance: 0 });
});
test("card larger than amount due keeps the rest", () => {
  assert.deepEqual(applyGiftCard({ code: "A", balance: 2500 }, 1200), { applied: 1200, remainingDue: 0, remainingBalance: 1300 });
});
test("missing card, empty card or nothing due applies nothing", () => {
  assert.equal(applyGiftCard(null, 1000).applied, 0);
  assert.equal(applyGiftCard(null, 1000).remainingDue, 1000);
  assert.equal(applyGiftCard({ code: "A", balance: 0 }, 1000).applied, 0);
  assert.equal(applyGiftCard({ code: "A", balance: 500 }, 0).applied, 0);
});
test("redeem returns a new card and never goes negative", () => {
  const card = { code: "A", balance: 500 };
  assert.equal(redeem(card, 200).balance, 300);
  assert.equal(card.balance, 500);
  assert.equal(redeem(card, 9999).balance, 0);
  assert.equal(redeem(null, 100), null);
});
