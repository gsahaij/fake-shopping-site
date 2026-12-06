// URL slug helpers for products (e.g. "Mystery Mug" -> "mystery-mug").
export function slugify(name) {
  return String(name || "")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Slug for each product; duplicates get -2, -3, ... so slugs stay unique.
export function productSlugs(list) {
  const seen = new Map();
  return list.map((p) => {
    const base = slugify(p.name) || `product-${p.id}`;
    const n = (seen.get(base) || 0) + 1;
    seen.set(base, n);
    return n === 1 ? base : `${base}-${n}`;
  });
}

export function findBySlug(slug, list) {
  const slugs = productSlugs(list);
  const i = slugs.indexOf(String(slug || "").toLowerCase());
  return i === -1 ? null : list[i];
}
