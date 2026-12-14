// Promo codes: pure helpers returning discounts in integer cents.
import { formatCents } from "./cart.js";

export const promoCodes = {
  DUCK10: { type: "percent", value: 10 },
  FIVEOFF: { type: "fixed", value: 500 },
};

export function discountCents(code, subtotal, codes = promoCodes) {
  const promo = codes[String(code || "").trim().toUpperCase()];
  if (!promo || subtotal <= 0) return 0;
  const raw = promo.type === "percent" ? Math.round((subtotal * promo.value) / 100) : promo.value;
  return Math.min(raw, subtotal);
}

// Feedback for the promo form: confirms what a valid code does.
export function promoMessage(code, codes = promoCodes) {
  const key = String(code || "").trim().toUpperCase();
  if (!key) return "";
  const promo = codes[key];
  if (!promo) return "Code not recognised";
  const off = promo.type === "percent" ? `${promo.value}%` : formatCents(promo.value);
  return `${key} applied: ${off} off`;
}
