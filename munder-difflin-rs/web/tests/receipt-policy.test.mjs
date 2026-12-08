import assert from "node:assert/strict";
import test from "node:test";
import { receiptDismissDelay } from "../src/receipt-policy.js";

test("delivery receipts expire while errors and queued messages stay visible", () => {
  assert.equal(receiptDismissDelay("sent"), 7000);
  assert.equal(receiptDismissDelay("has"), 7000);
  assert.equal(receiptDismissDelay("working"), 7000);
  assert.equal(receiptDismissDelay("failed"), null);
  assert.equal(receiptDismissDelay("queued"), null);
});
