import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

// app.js matches clicks on the target element's id, so a <span> inside a
// button must not become the click target.
test("spans inside buttons pass clicks through to the button", () => {
  const css = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");
  assert.match(css, /button span\s*\{[^}]*pointer-events:\s*none/);
});
