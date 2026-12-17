// Merge two carts (productId -> quantity), e.g. a guest cart into a saved one.
// Quantities for the same product are summed. Invalid entries are ignored.
// `maxPerItem` optionally caps the merged quantity of any single product.
export function mergeCarts(a, b, maxPerItem = Infinity) {
  const out = {};
  for (const cart of [a, b]) {
    if (!cart || typeof cart !== "object" || Array.isArray(cart)) continue;
    for (const [id, qty] of Object.entries(cart)) {
      if (!Number.isInteger(qty) || qty <= 0) continue;
      out[id] = Math.min((out[id] || 0) + qty, maxPerItem);
    }
  }
  return out;
}
