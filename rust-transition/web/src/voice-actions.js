// Adapt voice arguments to existing Office controls. Only speak verified receipts.
const ok = spoken => ({ ok: true, spoken });
const text = value => typeof value === "string" ? value.trim() : "";
const key = value => text(value).toLowerCase();
function requireValue(condition, reason) {
  if (!condition) throw new Error(reason);
}

export async function voiceAction(p, { api, resolveAgent, check, queueConfirm, waitFor }) {
  const { verb } = p;
  if (verb === "remember") {
    const scope = p.scope ?? "office";
    const note = text(p.text).replace(/\s+/g, " ");
    const category = p.category ?? "fact";
    const topic = text(p.topic);
    const target = text(p.target);
    requireValue(note && note.length <= 1200 && topic.length <= 80, "Specify one short note.");
    // Refuse before composing a spoken read-back. Office validates writes separately.
    const credential = /\b(?:password|api[\s_-]?key|access[\s_-]?token|client[\s_-]?secret)(?:\s*[:=]\s*|\s+is\s+)\S/i;
    requireValue(![note, topic, target].some(value => credential.test(value)), "Remove credentials before saving a memory.");
    requireValue(["office", "project", "agent"].includes(scope) &&
      (scope === "office" ? !target : !!target), "Specify exactly who this memory is for.");
    const recipient = scope === "agent" ? await resolveAgent(target) : null;
    const audience = recipient ? recipient.name : scope === "project" ? `project ${target}` : "the whole office";
    const save = async () => {
      if (recipient) {
        const current = await resolveAgent(recipient.id);
        requireValue(current.id === recipient.id && current.name === recipient.name, "The agent changed. Please ask again.");
      }
      const result = await api.saveVoiceNote({ text: note, category, topic, scope, target: recipient?.id || target || undefined });
      check(result);
      requireValue(result?.ok && result.note?.id && result.note.scope === scope &&
        result.note.text?.toLowerCase() === note.toLowerCase(), "Office could not verify the saved note.");
      return ok(result.duplicate ? `Already remembered for ${audience}.` : `Saved to Memory for ${audience}.`);
    };
    return p.review || scope !== "office" ? queueConfirm(`Remember “${note}” for ${audience}?`, save, "confirm") : save();
  }
  const command = verb.replace(/_agent$/, "");
  if (["pause", "resume", "halt", "steer", "ping", "dispatch"].includes(command)) {
    const { id, name, provider } = await resolveAgent(p.agentId);
    if (command === "pause") {
      const state = await api.controlPause(id, true);
      requireValue(state?.paused === true, "Office could not verify the pause.");
      return ok(`Paused delivery to ${name}.`);
    }
    if (command === "resume") {
      const state = await api.controlResume(id);
      requireValue(state?.paused === false && state.halted === false, "Office could not verify the resume.");
      return ok(`Cleared pause and halt for ${name}.`);
    }
    const propose = (summary, run) => queueConfirm(summary, async () => {
      const current = await resolveAgent(id);
      requireValue(current.id === id && current.name === name && current.provider === provider,
        "The recipient changed. Please make a new request.");
      return run();
    });
    if (command === "halt") {
      return propose(`Halt delivery and supported tool calls for ${name}? Running processes may continue.`, async () => {
        const state = await api.controlHalt(id);
        requireValue(state?.halted === true, "Office could not verify the halt.");
        return ok(`Halt enabled for ${name}.`);
      });
    }
    if (command === "steer") {
      const guidance = text(p.text);
      requireValue(guidance, "Specify the steering guidance.");
      return propose(`Queue guidance for ${name}: "${guidance}".`, async () => {
        const state = await api.controlSteer(id, guidance);
        requireValue(state?.pendingSteers > 0, "Office could not verify queued guidance.");
        return ok(`Queued guidance for ${name}.`);
      });
    }
    if (command === "ping") {
      const body = text(p.message);
      requireValue(body, "Specify a message.");
      return propose(`Send to ${name}: "${body}".`, async () => {
        const result = await api.hiveSend({ to: id, act: "request", subject: "Voice message", body }, "human");
        check(result);
        requireValue(result.message?.id && result.message.to === id, "Office could not verify the message.");
        return ok(`Sent to ${name}'s inbox.`);
      });
    }
    const title = text(p.objective);
    requireValue(title, "Specify an objective.");
    const body = [`Objective: ${title}`, text(p.context) && `Context: ${text(p.context)}`,
      text(p.constraints) && `Constraints: ${text(p.constraints)}`,
      text(p.doneWhen) && `Done when: ${text(p.doneWhen)}`].filter(Boolean).join("\n");
    return propose(`Dispatch to ${name}? ${body}`, async () => {
      const taskId = "card-" + crypto.randomUUID();
      const result = await api.hiveDirectDispatch({ taskId, title, to: id, body });
      check(result);
      requireValue(result.ok && result.taskId === taskId, "Office could not verify the work order.");
      return ok(`Created a work order for ${name}.${result.deferred ? " Delivery is deferred." : ""}`);
    });
  }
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
  if (verb === "unarchive" || verb === "unarchive_agent") {
    const { id, name, provider } = await resolveAgent(p.agentId);
    const result = await api.voiceResident({ action: "restore", agentId: id, name, provider });
    check(result);
    requireValue(result.restored === id, "Office could not verify the restore.");
    return ok(`Restored ${name} to the roster asleep.`);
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
        const result = await api.voiceResident({ action: "archive", agentId: agent.id,
          name: agent.name, provider: agent.provider });
        check(result);
        requireValue(result.archived === agent.id, "Office could not verify the archive.");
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
