// Cart panel open/close state helpers (pure, so they're easy to test).
export function nextPanelState(open, action) {
  switch (action) {
    case "toggle": return !open;
    case "open": return true;
    case "close": return false;
    default: return open;
  }
}

// Map a keyboard event key to a panel action ("Escape" closes an open panel).
export function actionForKey(key, open) {
  return key === "Escape" && open ? "close" : null;
}
