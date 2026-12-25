// Pure CSV export helpers for the cart (no DOM, easy to test).
// Fields are quoted per RFC 4180, and values starting with = + - @ are
// prefixed with a quote so spreadsheets don't evaluate them as formulas.
import { formatCents } from "./cart.js";

export const CSV_HEADER = ["id", "name", "unit_price", "quantity", "line_total"];

export function csvField(value) {
  let s = String(value ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function csvRow(values) {
  return values.map(csvField).join(",");
}

// Returns CSV text with a header row, one row per cart line and a total row.
export function cartToCsv(cart, products) {
  const rows = [csvRow(CSV_HEADER)];
  let total = 0;
  for (const [id, qty] of Object.entries(cart)) {
    const p = products.find((x) => x.id === Number(id));
    if (!p || qty <= 0) continue;
    const unit = Math.round(p.price * 100);
    total += unit * qty;
    rows.push(csvRow([p.id, p.name, formatCents(unit), qty, formatCents(unit * qty)]));
  }
  rows.push(csvRow(["", "Total", "", "", formatCents(total)]));
  return rows.join("\r\n") + "\r\n";
}
