export function receiptDismissDelay(state) {
  return state === "has" || state === "cloud" ? 5000 : null;
}

export function deliveryReceiptState(initial, settled, stuck) {
  if (initial === "cloud") return initial;
  if (settled === "delivered") return "has";
  if (settled === "failed" || settled === "dropped" || stuck) return "failed";
  if (settled === "admitted") return "admitted";
  if (settled === "sent") return "sent";
  return initial;
}
