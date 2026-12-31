import { shippingCents } from "./shipping.js";

// Delivery methods a shopper can pick at checkout. Prices are in cents.
// "standard" reuses the flat-rate/free-over-threshold rule from shipping.js.
export const DELIVERY_METHODS = [
  { id: "standard", label: "Standard (3-5 days)", extraCents: 0 },
  { id: "express", label: "Express (1-2 days)", extraCents: 799 },
  { id: "pickup", label: "Store pickup (free)", extraCents: 0, alwaysFree: true },
];

export function deliveryCents(methodId, subtotalCents) {
  const m = DELIVERY_METHODS.find((x) => x.id === methodId);
  if (!m) throw new Error(`Unknown delivery method: ${methodId}`);
  if (m.alwaysFree || subtotalCents <= 0) return 0;
  return shippingCents(subtotalCents) + m.extraCents;
}

export function deliveryOptions(subtotalCents) {
  return DELIVERY_METHODS.map((m) => ({
    id: m.id,
    label: m.label,
    cents: deliveryCents(m.id, subtotalCents),
  }));
}

export function cheapestDelivery(subtotalCents) {
  return deliveryOptions(subtotalCents).reduce((a, b) => (b.cents < a.cents ? b : a));
}
