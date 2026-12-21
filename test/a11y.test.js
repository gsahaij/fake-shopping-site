import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("skip link points at a focusable target", () => {
  const html = read("index.html");
  const [, target] = html.match(/class="skip-link" href="#([\w-]+)"/);
  assert.match(html, new RegExp(`id="${target}"[^>]*tabindex="-1"`));
});

test("styles define a visible focus ring", () => {
  assert.match(read("src/styles.css"), /:focus-visible\s*\{[^}]*outline:/);
});
