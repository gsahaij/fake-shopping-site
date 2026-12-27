// Suggest products that would push a cart over the free-shipping threshold.
// All money values are in cents.
import { FREE_SHIPPING_THRESHOLD } from "./shipping.js";

// Products (not already at the cart) cheap enough to be "just a little extra",
// sorted so the best fit comes first: the cheapest product that reaches free
// shipping on its own, then those that fall short by the least.
export function freeShippingSuggestions(subtotalCents, products, { limit = 3 } = {}) {
  const gap = FREE_SHIPPING_THRESHOLD - subtotalCents;
  if (subtotalCents <= 0 || gap <= 0) return [];
  const priced = products.map((p) => ({ product: p, cents: Math.round(p.price * 100) }));
  const reaching = priced.filter((x) => x.cents >= gap).sort((a, b) => a.cents - b.cents);
  const short = priced.filter((x) => x.cents < gap).sort((a, b) => b.cents - a.cents);
  return [...reaching, ...short].slice(0, Math.max(0, limit)).map((x) => ({
    product: x.product,
    reachesFreeShipping: x.cents >= gap,
    shortByCents: Math.max(0, gap - x.cents),
  }));
}
