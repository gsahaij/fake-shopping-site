import test from "node:test";
import assert from "node:assert/strict";
import { slugify, productSlugs, findBySlug } from "../src/slug.js";
import { products } from "../src/products.js";

test("slugify lowercases, strips accents and punctuation", () => {
  assert.equal(slugify("Mystery Mug"), "mystery-mug");
  assert.equal(slugify("  Café -- Crème!! "), "cafe-creme");
  assert.equal(slugify(null), "");
});
test("productSlugs are unique", () => {
  const list = [{ id: 1, name: "Mug" }, { id: 2, name: "mug" }, { id: 3, name: "!!!" }];
  assert.deepEqual(productSlugs(list), ["mug", "mug-2", "product-3"]);
});
test("findBySlug finds products case-insensitively", () => {
  assert.equal(findBySlug("Desk-Cactus", products).id, 4);
  assert.equal(findBySlug("nope", products), null);
  assert.equal(findBySlug("", products), null);
});
