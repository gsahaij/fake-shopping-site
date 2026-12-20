// Return policy helpers: 30-day window, sale items final, refund calculation.
// Money values are in cents; dates are Date objects or ISO strings.
export const RETURN_WINDOW_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;

export function daysSince(orderDate, now = new Date()) {
  return Math.floor((new Date(now) - new Date(orderDate)) / DAY_MS);
}

export function daysLeftToReturn(orderDate, now = new Date()) {
  return Math.max(0, RETURN_WINDOW_DAYS - daysSince(orderDate, now));
}

// Returns { ok, reason } for a line ({ finalSale?: boolean }) bought on orderDate.
export function returnEligibility(line, orderDate, now = new Date()) {
  if (line.finalSale) return { ok: false, reason: "Final sale items can't be returned" };
  if (daysSince(orderDate, now) < 0) return { ok: false, reason: "Order date is in the future" };
  if (daysLeftToReturn(orderDate, now) === 0) {
    return { ok: false, reason: `Return window of ${RETURN_WINDOW_DAYS} days has passed` };
  }
  return { ok: true, reason: "" };
}

// Refund for returning `qty` units of a line; shipping is never refunded.
export function refundCents(line, qty) {
  const n = Math.min(Math.max(0, Math.floor(qty)), line.qty);
  return line.unitCents * n;
}
