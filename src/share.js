// Shareable cart links: encode a cart ({productId: qty}) as a compact string
// like "1x2,3x1" that can live in a URL hash, and decode it back safely.

export function encodeCart(cart) {
  return Object.entries(cart)
    .filter(([, qty]) => Number.isInteger(qty) && qty > 0)
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([id, qty]) => `${id}x${qty}`)
    .join(",");
}

// Unknown product ids and malformed entries are ignored; quantities are capped.
export function decodeCart(str, products, maxQty = 99) {
  const cart = {};
  if (typeof str !== "string") return cart;
  for (const part of str.replace(/^#/, "").split(",")) {
    const m = /^(\d+)x(\d+)$/.exec(part.trim());
    if (!m) continue;
    const id = Number(m[1]);
    const qty = Math.min(Number(m[2]), maxQty);
    if (qty > 0 && products.some((p) => p.id === id)) cart[id] = (cart[id] || 0) + qty;
  }
  for (const id of Object.keys(cart)) cart[id] = Math.min(cart[id], maxQty);
  return cart;
}

export function cartShareUrl(base, cart) {
  const code = encodeCart(cart);
  return code ? `${base.split("#")[0]}#cart=${code}` : base.split("#")[0];
}

export function cartFromUrl(url, products) {
  const m = /#cart=([^&]*)/.exec(url);
  return m ? decodeCart(m[1], products) : {};
}
