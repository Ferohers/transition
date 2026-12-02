const AUTO_DISMISS_STATES = new Set(["working", "done", "replied", "cloud"]);

export function receiptDismissDelay(state) {
  return AUTO_DISMISS_STATES.has(state) ? 7000 : null;
}
