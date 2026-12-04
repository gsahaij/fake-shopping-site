// "Added to cart" confirmation. Timers are injectable so this can be tested.
export function addedMessage(cart, id, products) {
  const p = products.find((x) => x.id === Number(id));
  return p ? `Added ${p.name} to cart (quantity: ${cart[p.id] || 0})` : "";
}

// Shows a message in `el`, clearing it after `ms`. A new message restarts the clock.
export function createToast(el, { ms = 2500, set = setTimeout, clear = clearTimeout } = {}) {
  let timer;
  return (message) => {
    if (!message) return;
    clear(timer);
    el.textContent = message;
    timer = set(() => { el.textContent = ""; }, ms);
  };
}
