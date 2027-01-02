// Defensive cleanup for carts that come from untrusted places
// (localStorage, URLs, other tabs). A cart is a map of productId -> quantity.

export const MAX_QTY_PER_LINE = 99;

// Returns a new cart containing only known products with whole quantities
// between 1 and `max`. Non-integer quantities are floored; anything that is
// not a finite number, or is below 1 after flooring, is dropped.
export function sanitizeCart(cart, products, max = MAX_QTY_PER_LINE) {
  const out = {};
  if (!cart || typeof cart !== "object" || Array.isArray(cart)) return out;
  const known = new Set(products.map((p) => p.id));
  for (const [key, raw] of Object.entries(cart)) {
    const id = Number(key);
    if (!Number.isInteger(id) || !known.has(id)) continue;
    const qty = Math.floor(Number(raw));
    if (!Number.isFinite(qty) || qty < 1) continue;
    out[id] = Math.min(qty, max);
  }
  return out;
}

// True when sanitizing would change nothing.
export function isCartClean(cart, products, max = MAX_QTY_PER_LINE) {
  const clean = sanitizeCart(cart, products, max);
  const a = Object.entries(cart || {});
  return a.length === Object.keys(clean).length && a.every(([k, v]) => clean[k] === v);
}
