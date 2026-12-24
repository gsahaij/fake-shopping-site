// "Buy N, get M free" deals. Pure functions; all money in integer cents.

/**
 * Number of free units earned for a quantity under a buyN-getM deal.
 * Each full group of (buy + free) units has `free` of them free.
 * e.g. buy 2 get 1 free: qty 3 -> 1, qty 5 -> 1, qty 6 -> 2.
 */
export function freeUnits(qty, buy = 2, free = 1) {
  if (!Number.isInteger(qty) || qty <= 0) return 0;
  if (!Number.isInteger(buy) || !Number.isInteger(free) || buy < 1 || free < 1) return 0;
  return Math.floor(qty / (buy + free)) * free;
}

/** Discount in cents for a line with the given unit price (cents). */
export function bogoDiscountCents(unitCents, qty, buy = 2, free = 1) {
  return freeUnits(qty, buy, free) * Math.max(0, unitCents);
}

/** Line total in cents after applying the deal. */
export function lineTotalAfterBogo(unitCents, qty, buy = 2, free = 1) {
  if (!Number.isInteger(qty) || qty <= 0) return 0;
  return unitCents * qty - bogoDiscountCents(unitCents, qty, buy, free);
}

/** How many more units to add to earn the next free unit (0 if already at a free boundary). */
export function unitsToNextFree(qty, buy = 2, free = 1) {
  const q = Number.isInteger(qty) && qty > 0 ? qty : 0;
  const group = buy + free;
  const inGroup = q % group;
  return inGroup >= buy ? 0 : buy - inGroup;
}
