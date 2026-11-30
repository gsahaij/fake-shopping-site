// Gift options: optional gift wrap (flat fee) and a short gift message.
export const GIFT_WRAP_CENTS = 299;
export const MAX_GIFT_MESSAGE = 140;

export function normalizeMessage(text) {
  return String(text ?? "").replace(/\s+/g, " ").trim();
}

export function validateGiftMessage(text) {
  const msg = normalizeMessage(text);
  if (msg.length > MAX_GIFT_MESSAGE) {
    return { ok: false, message: msg.slice(0, MAX_GIFT_MESSAGE), error: `Message is ${msg.length - MAX_GIFT_MESSAGE} characters too long` };
  }
  return { ok: true, message: msg, error: "" };
}

export function charsLeft(text) {
  return MAX_GIFT_MESSAGE - normalizeMessage(text).length;
}

// Wrap fee applies once per order, and only when the cart has items.
export function giftWrapCents(wrapped, itemCount) {
  return wrapped && itemCount > 0 ? GIFT_WRAP_CENTS : 0;
}
