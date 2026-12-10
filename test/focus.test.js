import { test } from "node:test";
import assert from "node:assert/strict";
import { captureCartFocus, restoreCartFocus } from "../src/focus.js";

// Minimal stand-in for the cart <ul>: one <li> per id, three buttons each.
function fakeCart(ids) {
  const focused = [];
  const rows = ids.map((id) => {
    const buttons = ["remove", "add", "clear"].map((action) => ({
      dataset: { [action]: String(id) },
      focus() { focused.push(`${action}:${id}`); },
    }));
    return {
      buttons,
      contains: (el) => buttons.includes(el),
      querySelector: (sel) => buttons.find((b) => b.dataset[sel.match(/data-(\w+)/)[1]]),
    };
  });
  const all = rows.flatMap((r) => r.buttons);
  return {
    focused,
    children: rows,
    contains: (el) => all.includes(el),
    querySelector(sel) {
      const [, action, id] = sel.match(/data-(\w+)="(\d+)"/);
      return all.find((b) => b.dataset[action] === id) || null;
    },
    button: (action, id) => all.find((b) => b.dataset[action] === String(id)),
  };
}

const fallbackFor = (log) => ({ focus: () => log.push("fallback") });

test("restores the same button after a re-render", () => {
  const before = fakeCart([1, 2]);
  const saved = captureCartFocus(before, before.button("add", 2));
  const after = fakeCart([1, 2]);
  restoreCartFocus(after, saved, fallbackFor(after.focused));
  assert.deepEqual(after.focused, ["add:2"]);
});

test("moves to the row that replaced a removed one", () => {
  const before = fakeCart([1, 2, 3]);
  const saved = captureCartFocus(before, before.button("clear", 2));
  const after = fakeCart([1, 3]);
  restoreCartFocus(after, saved, fallbackFor(after.focused));
  assert.deepEqual(after.focused, ["clear:3"]);
});

test("moves up when the last row is removed", () => {
  const before = fakeCart([1, 2]);
  const saved = captureCartFocus(before, before.button("remove", 2));
  const after = fakeCart([1]);
  restoreCartFocus(after, saved, fallbackFor(after.focused));
  assert.deepEqual(after.focused, ["remove:1"]);
});

test("uses the fallback when the cart empties", () => {
  const before = fakeCart([1]);
  const saved = captureCartFocus(before, before.button("clear", 1));
  const after = fakeCart([]);
  restoreCartFocus(after, saved, fallbackFor(after.focused));
  assert.deepEqual(after.focused, ["fallback"]);
});

test("leaves focus alone when it was outside the cart", () => {
  const list = fakeCart([1]);
  assert.equal(captureCartFocus(list, { dataset: { add: "1" } }), null);
  restoreCartFocus(list, null, fallbackFor(list.focused));
  assert.deepEqual(list.focused, []);
});
