// Order number helpers: deterministic, human-friendly IDs like "DUCK-20261208-0042".
const PREFIX = 'DUCK';

function pad(n, width) {
  return String(n).padStart(width, '0');
}

export function formatDateStamp(date) {
  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1, 2)}${pad(date.getUTCDate(), 2)}`;
}

export function makeOrderNumber(date, sequence) {
  if (!Number.isInteger(sequence) || sequence < 0 || sequence > 9999) {
    throw new RangeError('sequence must be an integer between 0 and 9999');
  }
  return `${PREFIX}-${formatDateStamp(date)}-${pad(sequence, 4)}`;
}

export function parseOrderNumber(text) {
  const m = /^DUCK-(\d{4})(\d{2})(\d{2})-(\d{4})$/.exec(String(text).trim().toUpperCase());
  if (!m) return null;
  const [, y, mo, d, seq] = m.map(Number);
  const date = new Date(Date.UTC(y, mo - 1, d));
  if (date.getUTCMonth() !== mo - 1 || date.getUTCDate() !== d) return null;
  return { date, sequence: seq };
}
