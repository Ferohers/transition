/**
 * Hive queue delivery, compaction policy, human-question gating,
 * tool-station mapping, and orchestrator boot prompts.
 *
 * Extracted from the legacy bundle and wired to backend-driven
 * `./provider-capabilities.js`.
 */

import { getProviderCapabilities, supportsForceCompact, supportsMidTurnInput } from './provider-capabilities.js';

export const STUCK_MAX_AUTO_PRESSES = 3;
export const FORCE_COMPACT_AFTER_MS = 60_000;
export const FORCE_COMPACT_CARRY_ON =
  'The app stopped your last turn to compact your context (Force compact is on). Carry on with the work you were doing.';
export const HUMAN_QUESTION_TOOLS = ['AskUserQuestion', 'ExitPlanMode'];

export const GOD_ID = 'god';
export const SPAWN_ACCENTS = ['coral', 'mint', 'sky', 'lemon', 'lilac', 'peach'];
export const GOD_PTY = `pty-${GOD_ID}`;
export const REMOTE_CONTROL_SETTLE_MS = 1500;
export const QUIESCE_IDLE_MS = 12_000;
export const QUIESCE_POLL_MS = 4000;
export const BOOT_GRACE_MS = 35_000;
export const SEED_BOOT_MS = 12_000;

export function officeWakeFor(person, machine) {
  return Boolean(person) && machine === 'asleep';
}

export function officeOfTerminal(ptyId) {
  return /^cloud:([^/]+)\/./.exec(String(ptyId ?? ''))?.[1] ?? null;
}

export function provedByAgent(result) {
  const proof = result?.proof;
  return proof === 'hook' || proof === 'activity';
}

export function sentBeforeFailing(err) {
  return typeof err === 'object' && err !== null && err.sent === true;
}

export async function deliverWithAcknowledgement(send, acknowledge) {
  try {
    const result = await send();
    const outcome = result?.outcome;
    if (outcome === 'held' && result.behind === true) return 'behind';
    if (outcome === 'unconfirmed' && result.moved === true) return 'moved';
    if (outcome === 'held' || outcome === 'stuck' || outcome === 'gone') return outcome;
    acknowledge(provedByAgent(result));
    return true;
  } catch (err) {
    return sentBeforeFailing(err) ? 'stuck' : false;
  }
}

export function stuckHeadAction(stuck, sinceLastTryMs, cooldownMs) {
  if (stuck.pressNow) return 'press';
  if (stuck.presses >= STUCK_MAX_AUTO_PRESSES) return 'wait';
  return sinceLastTryMs >= cooldownMs ? 'press' : 'wait';
}

export function statusAfterDelivery(text, breakerArmed, exited = false) {
  const typed = String(text ?? '').trim();
  if (!typed || typed.startsWith('/') || breakerArmed || exited) return null;
  return { status: 'working', action: 'reading a new message' };
}

export function statusWhenBreakerClears(status, exited = false) {
  return status === 'looping' && !exited
    ? { status: 'working', action: 'breaker cleared' }
    : null;
}

export async function checkPrecondition(message, readInbox) {
  if (message?.precondition !== 'inbox-nonempty') return 'send';
  try {
    return (await readInbox()).length > 0 ? 'send' : 'drop';
  } catch {
    return 'send';
  }
}

export function takesInputMidTurn(provider) {
  return supportsMidTurnInput(provider);
}

export function canSendNowMidTurn(status, provider, questionOpen = false) {
  if (questionOpen || !takesInputMidTurn(provider)) return false;
  return status === 'idle' || status === 'working' || status === 'thinking' || status === 'looping';
}

/**
 * Providers that stream structured JSON or hold long tool turns need a longer
 * quiesce timeout before fallback idle sweeps declare them idle.
 */
export function quiesceIdleLimitMs(provider, defaultQuiesceMs = QUIESCE_IDLE_MS) {
  const caps = getProviderCapabilities(provider);
  if (caps?.supportsStructuredRun === true && provider === 'opencode') return 60_000;
  if (provider === 'opencode' || provider === 'claude') return 60_000;
  return defaultQuiesceMs;
}

export function forceCompactDue(o) {
  const head = o.head;
  if (!o.force || !head || o.pressed || !o.isCompact || head.compactUsed === undefined) {
    return false;
  }
  if (head.editing || head.stuck || o.questionOpen || !supportsForceCompact(o.provider)) {
    return false;
  }
  if (o.status !== 'working' && o.status !== 'thinking') return false;
  return o.now - head.ts >= FORCE_COMPACT_AFTER_MS;
}

export function promptSeenSince(seen, ourTail, since, matches) {
  return seen.findIndex((p) => p.at >= since && matches(p.tail, ourTail));
}

export function stuckHeadsReleasedBy(queues, fromAgent, tail, now, matches) {
  if (!fromAgent) return [];
  const out = [];
  for (const [queueId, q] of Object.entries(queues)) {
    const stuck = q[0]?.stuck;
    if (!stuck || stuck.agentId !== fromAgent || now < stuck.typedAt) continue;
    if (matches(tail, stuck.tail)) out.push({ queueId, messageId: q[0].id });
  }
  return out;
}

export function isHumanQuestionTool(tool) {
  return Boolean(tool) && HUMAN_QUESTION_TOOLS.includes(tool);
}

export function questionEffect(event, tool) {
  if (event === 'PreToolUse') return isHumanQuestionTool(tool) ? 'open' : null;
  if (event === 'PostToolUse') return isHumanQuestionTool(tool) ? 'close' : null;
  if (event === 'Stop' || event === 'UserPromptSubmit' || event === 'SessionStart') {
    return 'close';
  }
  return null;
}

export class OpenQuestionTracker {
  open = new Map();
  heard = new Set();

  subscribe(fn) {
    this.heard.add(fn);
    return () => {
      this.heard.delete(fn);
    };
  }

  told() {
    for (const fn of [...this.heard]) {
      try {
        fn();
      } catch {}
    }
  }

  note(agentId, event, tool) {
    if (!agentId) return null;
    const effect = questionEffect(event, tool);
    const was = this.open.has(agentId);
    if (effect === 'open') this.open.set(agentId, tool);
    else if (effect === 'close') this.open.delete(agentId);
    if (this.open.has(agentId) !== was) this.told();
    return effect;
  }

  isOpen(agentId) {
    return Boolean(agentId) && this.open.has(agentId);
  }

  forget(agentId) {
    if (this.open.delete(agentId)) this.told();
  }
}

export function forgetExitedTerminals(tracker, agents, listing) {
  if (!listing?.listed) return [];
  const forgotten = [];
  for (const a of agents) {
    if (a.ptyId && !listing.liveIds.has(a.ptyId) && tracker.isOpen(a.id)) {
      tracker.forget(a.id);
      forgotten.push(a.id);
    }
  }
  return forgotten;
}

export function terminalWorkOrderPrompt(msg) {
  return [
    'WORK ORDER FROM HIVE',
    `Message: ${msg.id}`,
    `From: ${msg.from}`,
    `Subject: ${msg.subject}`,
    `Act: ${msg.act}${msg.requiresReply ? ' (reply expected)' : ''}`,
    `Issued: ${msg.createdAt}`,
    '',
    msg.body,
    '',
    'Notes:',
    '- This arrived through your terminal because this provider does not support hive inbox.',
    '- Work in your current cwd.',
    '- When done, report changes, validation, blockers, and next step in this terminal.',
  ].join('\n');
}

export function initialGodPrompt(godName = 'Michael') {
  const who = String(godName || '').trim() || 'Michael';
  return [
    `You're online as ${who}, the orchestrator of the hive. Get oriented, then start running the floor:`,
    '1. Read your memory.md and drain every message in your inbox.',
    '2. Review board.md + tasks.json and the current roster of agents (active vs archived).',
    '3. Check fleet health: read fleet.json in the hive root for every agent\'s live tokens, cost, status, breaker level, and inbox backlog (provider subagent listings will NOT show your hive\'s agents). Flag anyone stalled, over-budget, or breaker-armed.',
    '4. Skim COMMANDS.md (hive root) for the hive commands you can use.',
    'Then begin orchestrating: triage requests, delegate work to the team, and keep everyone unblocked. You are fully autonomous — there is no approval queue, so handle tool-permission prompts in this session yourself (the human can approve them remotely from their phone).',
  ].join('\n');
}

/**
 * Deliver the orchestrator's boot seed prompt reliably, retrying transient
 * `held` / `stuck` / error outcomes instead of discarding `seedPrompt` for a
 * shorter fallback.
 */
export async function submitGodBootSeed({
  seedPrompt,
  fallbackPrompt,
  submit,
  delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  initialDelayMs = 2000,
  retryDelayMs = 3000,
  maxAttempts = 4,
}) {
  const prompt = String(seedPrompt ?? '').trim() || String(fallbackPrompt ?? '').trim();
  if (!prompt) return { outcome: 'skipped' };
  if (initialDelayMs > 0) await delay(initialDelayMs);
  let last = { outcome: 'failed' };
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    if (attempt > 0 && retryDelayMs > 0) await delay(retryDelayMs);
    try {
      const res = await submit(prompt);
      if (res && typeof res === 'object') last = res;
      if (res?.outcome === 'submitted' || res?.outcome === 'unconfirmed' || res?.outcome === 'gone') {
        return res;
      }
    } catch (err) {
      last = { outcome: 'error', error: err instanceof Error ? err.message : String(err) };
    }
  }
  return last;
}

export const TOOL_STATION = {
  Read: { station: 'shelf', carry: 'Read' },
  Edit: { station: 'desk', carry: 'Edit' },
  Write: { station: 'desk', carry: 'Write' },
  Bash: { station: 'terminal', carry: 'Bash' },
  Grep: { station: 'shelf', carry: 'Grep' },
  Glob: { station: 'shelf', carry: 'Glob' },
  WebFetch: { station: 'web', carry: 'WebFetch' },
  WebSearch: { station: 'web', carry: 'WebSearch' },
  TodoWrite: { station: 'board', carry: 'TodoWrite' },
  Task: { station: 'mailbox', carry: 'TodoWrite' },
};

export function stationForTool(tool) {
  if (TOOL_STATION[tool]) return TOOL_STATION[tool];
  if (String(tool ?? '').startsWith('mcp__')) return { station: 'mcp', carry: 'MCP' };
  const t = String(tool ?? '').toLowerCase();
  if (/command|bash|shell|exec|terminal|run_/.test(t)) return { station: 'terminal', carry: 'Bash' };
  if (/web|fetch|browser|http|url/.test(t)) return { station: 'web', carry: 'WebFetch' };
  if (/write|edit|create|patch|replace|apply/.test(t)) return { station: 'desk', carry: 'Write' };
  if (/read|list|view|dir|glob|grep|search|find|file|cat|\bls\b/.test(t)) {
    return { station: 'shelf', carry: 'Read' };
  }
  return { station: 'desk' };
}
