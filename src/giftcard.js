// Gift cards: pure helpers working in integer cents.
// A card is { code, balance }. Redeeming never mutates the card.
export const giftCards = {
  "GIFT-DUCK-2026": { code: "GIFT-DUCK-2026", balance: 2500 },
  "GIFT-SMALL-0001": { code: "GIFT-SMALL-0001", balance: 500 },
};

export function normalizeGiftCode(code) {
  return String(code || "").trim().toUpperCase();
}

export function findGiftCard(code, cards = giftCards) {
  return cards[normalizeGiftCode(code)] || null;
}

// Apply a card to an amount due. Returns what was applied and what remains.
export function applyGiftCard(card, amountDue) {
  if (!card || card.balance <= 0 || amountDue <= 0) {
    return { applied: 0, remainingDue: Math.max(0, amountDue || 0), remainingBalance: card ? card.balance : 0 };
  }
  const applied = Math.min(card.balance, amountDue);
  return { applied, remainingDue: amountDue - applied, remainingBalance: card.balance - applied };
}

// Return a new card with the redeemed amount deducted.
export function redeem(card, amount) {
  if (!card) return null;
  return { ...card, balance: Math.max(0, card.balance - Math.max(0, amount)) };
}
