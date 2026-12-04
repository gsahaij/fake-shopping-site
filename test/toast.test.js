import test from "node:test";
import assert from "node:assert/strict";
import { addedMessage, createToast } from "../src/toast.js";
import { products } from "../src/products.js";

function fakeTimers() {
  const pending = new Map();
  let next = 0;
  return {
    set: (fn) => { pending.set(++next, fn); return next; },
    clear: (id) => { pending.delete(id); },
    flush: () => { for (const fn of pending.values()) fn(); pending.clear(); },
    count: () => pending.size,
  };
}

test("message names the product and its quantity", () => {
  assert.equal(addedMessage({ 1: 2 }, "1", products), "Added Rubber Duck to cart (quantity: 2)");
});

test("unknown product yields no message", () => {
  assert.equal(addedMessage({}, 99, products), "");
});

test("toast shows a message and then clears it", () => {
  const el = { textContent: "" };
  const timers = fakeTimers();
  createToast(el, timers)("hello");
  assert.equal(el.textContent, "hello");
  timers.flush();
  assert.equal(el.textContent, "");
});

test("a new message replaces the pending timer", () => {
  const el = { textContent: "" };
  const timers = fakeTimers();
  const show = createToast(el, timers);
  show("first");
  show("second");
  assert.equal(timers.count(), 1);
  assert.equal(el.textContent, "second");
});

test("empty message is ignored", () => {
  const el = { textContent: "keep" };
  const timers = fakeTimers();
  createToast(el, timers)("");
  assert.equal(el.textContent, "keep");
  assert.equal(timers.count(), 0);
});
