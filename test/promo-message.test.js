import test from "node:test";
import assert from "node:assert/strict";
import { promoMessage } from "../src/promo.js";

test("valid codes are confirmed, ignoring case and spaces", () => {
  assert.equal(promoMessage(" duck10 "), "DUCK10 applied: 10% off");
  assert.equal(promoMessage("FIVEOFF"), "FIVEOFF applied: $5.00 off");
});

test("unknown codes are rejected and empty input is silent", () => {
  assert.equal(promoMessage("NOPE"), "Code not recognised");
  assert.equal(promoMessage("   "), "");
  assert.equal(promoMessage(null), "");
});
