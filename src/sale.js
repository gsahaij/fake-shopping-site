// Sale pricing helpers: products may carry an optional `salePrice` below `price`.
// All money math is done in integer cents to avoid float drift.

const toCents = (n) => Math.round(n * 100);

export function isOnSale(product) {
  return (
    typeof product.salePrice === "number" &&
    product.salePrice >= 0 &&
    toCents(product.salePrice) < toCents(product.price)
  );
}

export function effectivePrice(product) {
  return isOnSale(product) ? product.salePrice : product.price;
}

export function percentOff(product) {
  if (!isOnSale(product)) return 0;
  const orig = toCents(product.price);
  return Math.round(((orig - toCents(product.salePrice)) / orig) * 100);
}

export function saleBadge(product) {
  const pct = percentOff(product);
  return pct > 0 ? `${pct}% OFF` : "";
}

export function savingsCents(product, qty = 1) {
  if (!isOnSale(product) || qty <= 0) return 0;
  return (toCents(product.price) - toCents(product.salePrice)) * qty;
}

export function totalSavingsCents(cart, products) {
  return Object.entries(cart).reduce((sum, [id, qty]) => {
    const p = products.find((x) => x.id === Number(id));
    return p ? sum + savingsCents(p, qty) : sum;
  }, 0);
}
