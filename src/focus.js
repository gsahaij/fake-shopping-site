// Keeps keyboard focus in the cart when its rows are rebuilt with innerHTML.
const ACTIONS = ["add", "remove", "clear"];

// Describes the focused cart button, or null if focus is not on one.
export function captureCartFocus(list, active) {
  if (!active || !list.contains(active)) return null;
  const action = ACTIONS.find((a) => active.dataset[a]);
  if (!action) return null;
  const rows = [...list.children];
  return { action, id: active.dataset[action], index: rows.findIndex((row) => row.contains(active)) };
}

// Focuses the same button after a re-render. If its row is gone, uses the row
// that took its place (or the last one), and `fallback` when the cart is empty.
export function restoreCartFocus(list, saved, fallback) {
  if (!saved) return;
  const { action, id, index } = saved;
  const same = list.querySelector(`[data-${action}="${id}"]`);
  const row = list.children[Math.min(index, list.children.length - 1)];
  (same || row?.querySelector(`[data-${action}]`) || fallback).focus();
}
