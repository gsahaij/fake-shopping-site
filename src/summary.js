// Order summary: one place that combines subtotal, promo discount and shipping.
// All values are integer cents. Shipping is based on the post-discount subtotal.
import { totalCents } from "./cart.js";
import { discountCents } from "./promo.js";
import { shippingCents } from "./shipping.js";

export function orderSummary(cart, products, promoCode = "") {
  const subtotal = totalCents(cart, products);
  const discount = discountCents(promoCode, subtotal);
  const discounted = subtotal - discount;
  const shipping = shippingCents(discounted);
  return { subtotal, discount, shipping, total: discounted + shipping };
}
