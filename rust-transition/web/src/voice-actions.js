// Adapt voice arguments to existing Office controls. Only speak verified receipts.
const ok = spoken => ({ ok: true, spoken });
const text = value => typeof value === "string" ? value.trim() : "";
const key = value => text(value).toLowerCase();
function requireValue(condition, reason) {
  if (!condition) throw new Error(reason);
}

export async function voiceAction(p, { api, resolveAgent, check, queueConfirm, waitFor }) {
  const { verb } = p;
  if (verb === "wait_for") {
    requireValue(waitFor, "Start a voice call to watch a task.");
    return ok(await waitFor(text(p.taskId), p.timeoutSeconds));
  }
  if (verb === "spawn") {
    const role = text(p.role);
    const name = text(p.name) || role;
    const provider = key(p.provider ?? "opencode");
    const cwd = text(p.cwd);
    requireValue(name && ["opencode", "antigravity"].includes(provider), "Specify a name or role and a supported engine.");
    const addition = await api.checkResidentAddition({ name });
    check(addition);
    requireValue(addition.ok && addition.matches?.length === 0, "Check existing residents before adding another.");
    return queueConfirm(`Hire ${name}${role && role !== name ? " as " + role : ""} on ${provider}${cwd ? " in " + cwd : ""}? This can start a paid session.`, async () => {
      const result = await api.voiceResident({ action: "spawn", name, provider, role: role || undefined, cwd: cwd || undefined });
      check(result);
      requireValue(result.requestId, "No hire receipt received.");
      return ok(`Hire request queued for ${name}. Startup is pending.`);
    });
  }
  const archive = verb === "archive" || verb === "archive_agent";
  if (verb === "kill" || verb === "clear_context" || archive) {
    const agent = await resolveAgent(p.agentId);
    requireValue(!agent.id.startsWith("worker-"), "Choose a permanent resident.");
    const readTerminal = async () => {
      const rows = await api.voiceTerminals();
      requireValue(Array.isArray(rows), "Could not check the active terminals.");
      return rows.find(row => row.id === "pty-" + agent.id);
    };
    const terminal = await readTerminal();
    if (archive && !terminal) {
      return queueConfirm(`Archive ${agent.name}?`, async () => {
        const current = await resolveAgent(agent.id);
        requireValue(current.id === agent.id && current.name === agent.name && !(await readTerminal()),
          "The resident or terminal changed. Make a new archive request.");
        check(await api.hiveSetArchived(agent.id, true));
        return ok(`Archived ${agent.name}.`);
      });
    }
    // Archiving a running resident also terminates its PTY. Both tools must
    // bind confirmation to the same immutable terminal identity.
    requireValue(terminal?.streamId && Number.isInteger(terminal.pid), "Choose a resident with a running terminal.");
    const clear = verb === "clear_context";
    const summary = clear ? `Should I queue a conversation reset for ${agent.name} when idle? Saved memory stays intact.`
      : `Terminate ${agent.name}'s terminal and archive the resident?`;
    return queueConfirm(summary, async () => {
      const result = await api.voiceResident({ action: clear ? "clear" : "kill",
        agentId: agent.id, provider: agent.provider, name: agent.name, pid: terminal.pid, streamId: terminal.streamId });
      check(result);
      requireValue(clear ? result.receipt : result.archived === agent.id, "Office could not verify the action.");
      return ok(clear ? `Context clear queued for ${agent.name}.` : `Terminated and archived ${agent.name}.`);
    });
  }
  if (verb === "auto_delivery") {
    requireValue(["pause", "resume"].includes(p.state), "Choose pause or resume.");
    const agent = await resolveAgent(p.agentId);
    const paused = p.state === "pause";
    const result = await api.controlAutoDelivery(agent.id, paused);
    requireValue(result?.autoDeliveryPaused === paused, "Could not verify automatic delivery.");
    return ok(`Automatic delivery ${paused ? "paused" : "resumed"} for ${agent.name}.`);
  }
  if (verb === "gate_tool") {
    const tool = key(p.tool);
    requireValue(/^[a-z0-9._:-]+$/.test(tool) && ["gate", "allow"].includes(p.state), "Name one tool to gate or allow.");
    const agent = await resolveAgent(p.agentId);
    const on = p.state === "gate";
    const result = await api.controlGateTool(agent.id, tool, on);
    check(result);
    const snapshot = result.snapshot;
    requireValue(snapshot?.gatedTools?.includes(tool) === on, "Could not verify the tool gate.");
    if (snapshot.toolControlsReady === false) {
      return ok(`Cannot enforce tool access for ${agent.name}. The tool hook is inactive. Only the ${tool} gate setting changed.`);
    }
    return ok(`${tool} gate ${on ? "set" : "removed"} for ${agent.name}.`);
  }

  async function schedules() {
    const rows = await api.listMissions();
    requireValue(Array.isArray(rows), "Schedules unavailable.");
    return rows;
  }
  async function save(id, row) {
    const result = await api.editMissions({ [id]: row });
    check(result);
    const saved = result.missions?.find(m => m.id === id);
    requireValue(result.ok && Array.isArray(result.missions) && (row ? saved?.enabled === row.enabled : !saved),
      "Could not verify the schedule change.");
  }
  if (verb === "create_schedule") {
    const label = text(p.label);
    const body = text(p.prompt);
    const minutes = p.intervalMinutes ?? 60;
    const intervalMs = minutes * 60000;
    requireValue(label && body && Number.isSafeInteger(minutes) && minutes >= 5 && Number.isSafeInteger(intervalMs),
      "Give a label, a message and a whole number of minutes, at least five.");
    const agent = await resolveAgent(p.to || "god");
    requireValue(!/^(temp$|temp:|worker-)/.test(agent.id), "Choose a resident for recurring messages.");
    async function checkLabel() {
      requireValue(!(await schedules()).some(m => key(m.label) === key(label)), "That schedule already exists.");
    }
    await checkLabel();
    return queueConfirm(`Create ${label}? Send “${body}” to ${agent.name} starting now and every ${minutes} minutes.`, async () => {
      await checkLabel();
      const current = await resolveAgent(agent.id);
      requireValue(current.id === agent.id && current.name === agent.name, "Schedule recipient changed.");
      const id = crypto.randomUUID();
      await save(id, { id, label, body, intervalMs, kind: "message", to: agent.id, enabled: true });
      return ok(`Scheduled ${label} for ${agent.name} every ${minutes} minutes.`);
    });
  }
  if (verb === "edit_schedule") {
    const q = key(p.missionId);
    requireValue(q && ["enable", "disable", "delete"].includes(p.action), "Specify a schedule and action.");
    const rows = await schedules();
    const exact = rows.filter(m => key(m.id) === q);
    const matches = exact.length ? exact : rows.filter(m => key(m.label) === q);
    requireValue(matches.length === 1 && matches[0].id, "Specify one matching schedule ID.");
    const [row] = matches;
    const name = row.label || row.id;
    if (p.action === "delete") {
      return queueConfirm(`Delete the schedule ${name}?`, async () => {
        const current = (await schedules()).find(m => m.id === row.id);
        requireValue(JSON.stringify(row) === JSON.stringify(current), "Schedule changed. Please check it again.");
        await save(row.id, null);
        return ok(`Deleted ${name}.`);
      }, "delete");
    }
    const enabled = p.action === "enable";
    await save(row.id, { ...row, enabled });
    return ok(`${enabled ? "Enabled" : "Disabled"} ${name}.`);
  }
}
