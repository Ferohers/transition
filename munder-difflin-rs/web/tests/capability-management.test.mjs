import assert from "node:assert/strict";
import test from "node:test";
import {
  agentAssignments,
  editCapabilities,
  selectedCapabilities,
} from "../src/capability-management.js";

test("explicit agent choices survive a role update and remain independently removable", () => {
  const role = {
    skills: { catalog: ["image"] },
    roleDefaultsOff: { skills: ["md-audit"] },
  };
  const config = {
    agentSkills: { a: ["md-audit"] },
    agentCapabilityOverrides: { a: { skills: { "md-audit": true } } },
  };
  assert.deepEqual(
    [
      ...selectedCapabilities(role, agentAssignments(config, "a"), "skills"),
    ].sort(),
    ["image", "md-audit"],
  );
  assert.deepEqual(
    [...selectedCapabilities(role, agentAssignments(config, "b"), "skills")],
    ["image"],
  );
  const file = editCapabilities(role, [
    { section: "skills", dependency: "image", enabled: false },
    { section: "mcpServers", dependency: "context7", enabled: true },
  ]);
  assert.deepEqual(file.skills.catalog, []);
  assert.deepEqual(file.roleDefaultsOff.skills, ["md-audit", "image"]);
  assert.deepEqual(file.mcpServers.catalog, ["context7"]);
  assert.deepEqual(role.skills.catalog, ["image"]);
});
