import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("index.html links a favicon that exists", () => {
  const m = html.match(/<link rel="icon" href="([^"]+)"/);
  assert.ok(m, "missing icon link");
  assert.ok(existsSync(new URL(`../${m[1]}`, import.meta.url)), `${m[1]} not found`);
});

test("index.html has description and theme-color meta tags", () => {
  assert.match(html, /<meta name="description" content="[^"]+"/);
  assert.match(html, /<meta name="theme-color" content="#[0-9a-fA-F]{6}"/);
});
