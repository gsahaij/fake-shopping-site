import test from "node:test";
import assert from "node:assert/strict";
import { escapeHtml } from "../src/escape.js";

test("escapes HTML special characters", () => {
  assert.equal(escapeHtml(`<b class="x">Tom & 'Jerry'</b>`), "&lt;b class=&quot;x&quot;&gt;Tom &amp; &#39;Jerry&#39;&lt;/b&gt;");
});

test("does not double-escape in a single pass and leaves plain text alone", () => {
  assert.equal(escapeHtml("Rubber Duck"), "Rubber Duck");
  assert.equal(escapeHtml("&amp;"), "&amp;amp;");
});

test("handles null, undefined and numbers", () => {
  assert.equal(escapeHtml(null), "");
  assert.equal(escapeHtml(undefined), "");
  assert.equal(escapeHtml(42), "42");
});
