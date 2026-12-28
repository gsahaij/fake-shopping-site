// Related products: suggests items with the closest price to a given product.
// Pure functions, no DOM. Ties are broken by catalog order so results are stable.

export function relatedProducts(products, id, limit = 3) {
  const base = products.find((p) => p.id === id);
  if (!base || limit <= 0) return [];
  return products
    .map((p, index) => ({ p, index, gap: Math.abs(p.price - base.price) }))
    .filter(({ p }) => p.id !== id)
    .sort((a, b) => a.gap - b.gap || a.index - b.index)
    .slice(0, limit)
    .map(({ p }) => p);
}

// Related products that are not already in the cart (cart is an id -> qty map).
export function relatedNotInCart(products, id, cart, limit = 3) {
  const rest = relatedProducts(products, id, products.length).filter(
    (p) => !(cart[p.id] > 0)
  );
  return rest.slice(0, limit);
}
