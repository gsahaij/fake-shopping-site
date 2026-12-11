// Checks that index.html and src/app.js agree, without needing a browser.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const html = read("index.html");
const app = read("src/app.js");

const htmlIds = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);

test("ids in index.html are unique", () => {
  const repeated = htmlIds.filter((id, i) => htmlIds.indexOf(id) !== i);
  assert.deepEqual(repeated, []);
});

test("every element app.js looks up exists in index.html", () => {
  const used = [...app.matchAll(/\$\("([^"]+)"\)/g)].map((m) => m[1]);
  assert.ok(used.length > 0, "found no $(\"id\") lookups in app.js");
  assert.deepEqual([...new Set(used)].filter((id) => !htmlIds.includes(id)), []);
});

test("local files referenced by index.html exist", () => {
  const refs = [...html.matchAll(/\s(?:src|href)="([^"#]+)"/g)]
    .map((m) => m[1])
    .filter((ref) => !/^[a-z]+:|^\/\//i.test(ref));
  assert.ok(refs.length > 0, "found no local src/href references");
  assert.deepEqual(refs.filter((ref) => !existsSync(new URL(ref, root))), []);
});

test("relative imports under src/ point at real files", () => {
  const seen = new Set();
  const visit = (url) => {
    if (seen.has(url.href)) return;
    seen.add(url.href);
    assert.ok(existsSync(url), `missing module: ${url.pathname}`);
    for (const m of readFileSync(url, "utf8").matchAll(/from\s+"(\.[^"]+)"/g)) visit(new URL(m[1], url));
  };
  visit(new URL("src/app.js", root));
});
