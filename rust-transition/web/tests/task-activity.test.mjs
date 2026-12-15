import test from "node:test";
import assert from "node:assert/strict";
import { eventLabel, deliveryEvidence } from "../src/task-activity.js";

test("history labels contain only known changes and the current owner", () => {
  const event = { changes: ["waived", "completed", "untrusted"], owner: "editor" };
  assert.equal(eventLabel(event, "en"), "Verification waived · Completed · editor");
  assert.equal(eventLabel(event, "tr-TR"), "Doğrulama atlandı · Tamamlandı · editor");
});

test("delivery evidence follows each receipt and separates the report to God", () => {
  const rows = { a: { ownership: "consumed" }, b: { state: "queued" } };
  const event = { receipt: "a", report: "b" };
  assert.equal(deliveryEvidence({ ...event, changes: ["inbox"] }, rows), "consumed");
  assert.equal(deliveryEvidence({ ...event, changes: ["reported"] }, rows), "queued");
  assert.equal(deliveryEvidence({ ...event, changes: ["assigned"] }, rows), "");
  assert.equal(deliveryEvidence({ ...event, changes: ["reported"] }, {}), "");
});
