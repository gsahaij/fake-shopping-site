// Pure helpers that label products with short badges for the product grid.
export const BUDGET_MAX = 5; // dollars: strictly below this is a "Budget pick"
export const PREMIUM_MIN = 15; // dollars: at or above this is a "Splurge"

// Returns the badge labels for one product, in a stable order.
export function badgesFor(product, { cheapestId, priciestId } = {}) {
  const badges = [];
  if (!product || typeof product.price !== "number") return badges;
  if (product.price < BUDGET_MAX) badges.push("Budget pick");
  if (product.price >= PREMIUM_MIN) badges.push("Splurge");
  if (product.id === cheapestId) badges.push("Lowest price");
  if (product.id === priciestId) badges.push("Top shelf");
  return badges;
}

// Finds the cheapest and priciest product ids (ties go to the first listed).
export function extremeIds(products) {
  if (!products || products.length < 2) return {};
  let lo = products[0];
  let hi = products[0];
  for (const p of products) {
    if (p.price < lo.price) lo = p;
    if (p.price > hi.price) hi = p;
  }
  return lo.id === hi.id ? {} : { cheapestId: lo.id, priciestId: hi.id };
}

// Maps every product id to its badge list.
export function badgeMap(products) {
  const extremes = extremeIds(products);
  return Object.fromEntries(products.map((p) => [p.id, badgesFor(p, extremes)]));
}
