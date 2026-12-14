import assert from "node:assert/strict";
import test from "node:test";
import { deliveryReceiptState, receiptDismissDelay } from "../src/receipt-policy.js";

test("only confirmed delivery starts the local dismissal timer", () => {
  assert.equal(deliveryReceiptState("queued", "admitted", false), "admitted");
  assert.equal(receiptDismissDelay("admitted"), null);
  assert.equal(receiptDismissDelay("sent"), null);
  assert.equal(deliveryReceiptState("queued", "delivered", false), "has");
  assert.equal(receiptDismissDelay("has"), 5000);
  assert.equal(receiptDismissDelay("queued"), null);
});

test("delivery issues remain visible", () => {
  assert.equal(deliveryReceiptState("queued", "queued", true), "failed");
  assert.equal(deliveryReceiptState("queued", "failed", false), "failed");
  assert.equal(receiptDismissDelay("failed"), null);
});
