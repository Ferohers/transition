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

test("project history distinguishes approved matches from failures and waivers", async () => {
  const { outcomeLabel } = await import("../src/task-activity.js");
  const sample = { approvedMatches: 2, completed: 7, waived: 3, failed: 1, prefer: 1, avoid: 0, summary: "private" };
  assert.equal(outcomeLabel(sample, "en"), "7 completed · 2 matching approvals · 1 failed · 3 waived · 1 preferred");
  assert.match(outcomeLabel(sample, "tr-TR"), /2 benzer onay/);
  assert.equal(eventLabel({ changes: ["preference"] }, "en"), "Project preference updated");
});

test("staffing explains the original decision with only approved reason labels", async () => {
  const { staffingSummary } = await import("../src/task-activity.js");
  const event = { owner: "designer", staffing: { reason: "transfer", basis: "specialty",
    residents: { designer: "ready", writer: "capability", artist: "busy_or_held", invalid: "private message" } } };
  assert.deepEqual(staffingSummary(event, "en"), {
    title: "Resident transferred after idle check · Specialty",
    rows: ["writer · Missing capability", "artist · Busy or on hold"]
  });
  assert.match(staffingSummary(event, "tr").title, /Uzmanlık/);
  assert.equal(staffingSummary({}, "en"), null);
  assert.equal(staffingSummary({staffing:{reason:"private message"}}, "en"), null);
});
