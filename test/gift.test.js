import { test } from "node:test";
import assert from "node:assert/strict";
import { GIFT_WRAP_CENTS, MAX_GIFT_MESSAGE, normalizeMessage, validateGiftMessage, charsLeft, giftWrapCents } from "../src/gift.js";

test("normalizeMessage collapses whitespace and handles null", () => {
  assert.equal(normalizeMessage("  hi \n  there  "), "hi there");
  assert.equal(normalizeMessage(null), "");
});

test("validateGiftMessage accepts short and empty messages", () => {
  assert.deepEqual(validateGiftMessage("Happy birthday!"), { ok: true, message: "Happy birthday!", error: "" });
  assert.equal(validateGiftMessage("").ok, true);
});

test("validateGiftMessage rejects and truncates long messages", () => {
  const r = validateGiftMessage("x".repeat(MAX_GIFT_MESSAGE + 5));
  assert.equal(r.ok, false);
  assert.equal(r.message.length, MAX_GIFT_MESSAGE);
  assert.match(r.error, /5 characters too long/);
  assert.equal(validateGiftMessage("x".repeat(MAX_GIFT_MESSAGE)).ok, true);
});

test("charsLeft counts down", () => {
  assert.equal(charsLeft(""), MAX_GIFT_MESSAGE);
  assert.equal(charsLeft("abc"), MAX_GIFT_MESSAGE - 3);
});

test("giftWrapCents only charges for wrapped, non-empty carts", () => {
  assert.equal(giftWrapCents(true, 2), GIFT_WRAP_CENTS);
  assert.equal(giftWrapCents(false, 2), 0);
  assert.equal(giftWrapCents(true, 0), 0);
});
