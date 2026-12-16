// Recently viewed products: most-recent-first, de-duplicated, capped.
export const MAX_RECENT = 5;

export function recordView(recent, id, max = MAX_RECENT) {
  return [id, ...recent.filter((x) => x !== id)].slice(0, max);
}

export function recentProducts(recent, products) {
  const byId = new Map(products.map((p) => [p.id, p]));
  return recent.map((id) => byId.get(id)).filter(Boolean);
}

export function loadRecent(storage) {
  try {
    const v = JSON.parse(storage.getItem("recent") ?? "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

export function saveRecent(storage, recent) {
  storage.setItem("recent", JSON.stringify(recent));
}
