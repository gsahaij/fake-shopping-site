// Pure wishlist helpers: a wishlist is an array of unique product ids.
export function toggleWish(list, id) {
  return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
}

export function isWished(list, id) {
  return list.includes(id);
}

export function wishedProducts(list, products) {
  return list.map((id) => products.find((p) => p.id === id)).filter(Boolean);
}

// Move a wished item into the cart and drop it from the wishlist.
export function moveToCart(list, cart, id) {
  if (!list.includes(id)) return { list, cart };
  return {
    list: list.filter((x) => x !== id),
    cart: { ...cart, [id]: (cart[id] || 0) + 1 },
  };
}
