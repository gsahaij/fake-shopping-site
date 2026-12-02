// Loyalty points: pure helpers. Money is integer cents.
export const POINTS_PER_DOLLAR = 1;
export const POINT_VALUE_CENTS = 1; // 1 point redeems for 1 cent
export const TIERS = [
  { name: "Bronze", min: 0, multiplier: 1 },
  { name: "Silver", min: 500, multiplier: 1.25 },
  { name: "Gold", min: 2000, multiplier: 1.5 },
];

export function tierFor(lifetimePoints) {
  const pts = Math.max(0, Math.floor(Number(lifetimePoints) || 0));
  return [...TIERS].reverse().find((t) => pts >= t.min);
}

// Points earned for a purchase total (cents); whole dollars only, scaled by tier.
export function pointsEarned(totalCents, lifetimePoints = 0) {
  if (!(totalCents > 0)) return 0;
  const dollars = Math.floor(totalCents / 100);
  return Math.floor(dollars * POINTS_PER_DOLLAR * tierFor(lifetimePoints).multiplier);
}

// Cents discount from redeeming points, capped by balance and by the total.
export function redeemCents(points, balance, totalCents) {
  const usable = Math.min(Math.max(0, Math.floor(points) || 0), Math.max(0, Math.floor(balance) || 0));
  return Math.min(usable * POINT_VALUE_CENTS, Math.max(0, totalCents || 0));
}

// Progress toward the next tier: { next, remaining } (next is null at top tier).
export function nextTier(lifetimePoints) {
  const pts = Math.max(0, Math.floor(Number(lifetimePoints) || 0));
  const next = TIERS.find((t) => t.min > pts);
  return next ? { next: next.name, remaining: next.min - pts } : { next: null, remaining: 0 };
}
