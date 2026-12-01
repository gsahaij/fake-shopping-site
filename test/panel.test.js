import test from "node:test";
import assert from "node:assert/strict";
import { nextPanelState, actionForKey } from "../src/panel.js";

test("toggle flips state; open/close are idempotent", () => {
  assert.equal(nextPanelState(false, "toggle"), true);
  assert.equal(nextPanelState(true, "toggle"), false);
  assert.equal(nextPanelState(true, "open"), true);
  assert.equal(nextPanelState(false, "close"), false);
});

test("unknown actions leave state unchanged", () => {
  assert.equal(nextPanelState(true, "bogus"), true);
});

test("Escape closes only an open panel", () => {
  assert.equal(actionForKey("Escape", true), "close");
  assert.equal(actionForKey("Escape", false), null);
  assert.equal(actionForKey("a", true), null);
});
