//! OpenCode plugin (`hive-plugin/index.mjs`) and `opencode.json` generator.

use crate::provider_bridges::ResolvedMcpServer;
use md_core::repo_fs::atomic_write_string;
use serde_json::{Map, Value, json};
use std::collections::HashSet;
use std::fs;
use std::path::{Path, PathBuf};

fn push_allowed_external_dir(perm: &mut Map<String, Value>, dir: &Path, user_home: Option<&Path>) {
    let mut candidates = Vec::with_capacity(2);
    candidates.push(dir.to_path_buf());
    if let Ok(canon) = fs::canonicalize(dir)
        && canon != dir
    {
        candidates.push(canon);
    }
    if candidates.iter().any(|cand| cand == Path::new("/") || user_home == Some(cand.as_path())) {
        return;
    }
    for cand in candidates {
        let s = cand.to_string_lossy();
        if s.is_empty() {
            continue;
        }
        let base = s.trim_end_matches('/');
        if base.is_empty() {
            continue;
        }
        perm.insert(base.to_string(), Value::String("allow".to_string()));
        perm.insert(format!("{base}/**"), Value::String("allow".to_string()));
    }
}

fn opencode_external_directory_permission(allowed_dirs: &[PathBuf], default_action: &str) -> Value {
    let mut perm = Map::new();
    perm.insert("*".to_string(), Value::String(default_action.to_string()));
    let user_home = dirs::home_dir().and_then(|p| fs::canonicalize(&p).ok().or(Some(p)));
    for dir in allowed_dirs {
        push_allowed_external_dir(&mut perm, dir, user_home.as_deref());
    }
    Value::Object(perm)
}

#[expect(
    clippy::too_many_arguments,
    reason = "per-agent OpenCode configuration inputs kept explicit at launch boundary"
)]
pub(crate) fn install_opencode_config_content(
    agent_dir: &Path,
    hive_root: &Path,
    model: Option<&str>,
    auto_mode: bool,
    mcp_servers: &[ResolvedMcpServer],
    allowed_external_dirs: &[PathBuf],
    skills_off: &HashSet<String>,
    orchestrator: bool,
    scoped_skills: Option<&Path>,
) -> Option<String> {
    if fs::create_dir_all(agent_dir).is_err() {
        return None;
    }
    let plugin_dir = agent_dir.join("hive-plugin");
    let pkg_json_path = plugin_dir.join("package.json");
    let plugin_path = plugin_dir.join("index.mjs");
    let pkg_src = r#"{
  "name": "munder-difflin-hive",
  "version": "1.0.0",
  "type": "module",
  "main": "./index.mjs",
  "exports": {
    ".": "./index.mjs"
  }
}
"#;
    let plugin_src = r#"import fs from "node:fs";
import http from "node:http";
import { randomUUID } from "node:crypto";
import os from "node:os";
import path from "node:path";

let cachedModelsMtimeMs = -1;
let cachedModelLimits = new Map();

function loadModelLimits() {
  try {
    const cacheBase = process.env.XDG_CACHE_HOME || path.join(os.homedir(), ".cache");
    const modelsPath = path.join(cacheBase, "opencode", "models.json");
    const st = fs.statSync(modelsPath);
    if (st.mtimeMs === cachedModelsMtimeMs) return cachedModelLimits;
    const raw = JSON.parse(fs.readFileSync(modelsPath, "utf8"));
    const next = new Map();
    if (raw && typeof raw === "object") {
      for (const [provId, provVal] of Object.entries(raw)) {
        const models = provVal?.models;
        if (!models || typeof models !== "object") continue;
        for (const [modelId, modelVal] of Object.entries(models)) {
          const ctx = modelVal?.limit?.context;
          if (typeof ctx === "number" && ctx > 0) {
            next.set(`${provId}/${modelId}`, ctx);
            if (provId === "opencode" || provId === "anthropic" || !next.has(modelId)) {
              next.set(modelId, ctx);
            }
          }
        }
      }
    }
    cachedModelsMtimeMs = st.mtimeMs;
    cachedModelLimits = next;
  } catch {}
  return cachedModelLimits;
}

function contextLimitOf(providerId, modelId) {
  const limits = loadModelLimits();
  const mid = typeof modelId === "string" ? modelId.trim() : "";
  const pid = typeof providerId === "string" ? providerId.trim() : "";
  if (pid && mid && limits.has(`${pid}/${mid}`)) return limits.get(`${pid}/${mid}`);
  if (mid && limits.has(mid)) return limits.get(mid);
  const slashIdx = mid.indexOf("/");
  if (slashIdx > 0) {
    const short = mid.slice(slashIdx + 1);
    if (limits.has(short)) return limits.get(short);
  }
  return /1m/i.test(mid) ? 1000000 : 200000;
}

async function loopbackJsonFetch(targetUrl, { method = "GET", headers = {}, body, timeoutMs = 5000 } = {}) {
  const parsed = new URL(targetUrl);
  if (parsed.protocol !== "http:" || (parsed.hostname !== "127.0.0.1" && parsed.hostname !== "localhost" && parsed.hostname !== "::1")) {
    return fetch(targetUrl, {
      method,
      headers,
      body,
      signal: AbortSignal.timeout(timeoutMs),
    });
  }
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: parsed.hostname,
        port: parsed.port || 80,
        path: `${parsed.pathname}${parsed.search}`,
        method,
        headers,
      },
      (res) => {
        const chunks = [];
        res.on("data", (c) => chunks.push(c));
        res.on("end", () => {
          const text = Buffer.concat(chunks).toString("utf8");
          resolve({
            ok: res.statusCode >= 200 && res.statusCode < 300,
            status: res.statusCode || 0,
            json: async () => JSON.parse(text || "{}"),
          });
        });
      },
    );
    req.setTimeout(timeoutMs, () => {
      req.destroy(new Error("Hook request timed out"));
    });
    req.on("error", reject);
    if (body !== undefined) req.write(body);
    req.end();
  });
}

async function postHook(payload, decisionRequired = false) {
  const url = process.env.MD_HOOK_URL;
  const tok = process.env.MD_HOOK_TOKEN;
  if (!url || !tok) {
    if (decisionRequired) throw new Error("Office tool controls are disconnected.");
    return;
  }
  payload.agent_id = payload.agent_id || process.env.AGENT_ID || undefined;
  try {
    const target = new URL(url);
    if (payload.hook_event_name === "SkillLoaded") target.searchParams.set("format", "opencode");
    const response = await loopbackJsonFetch(target.toString(), {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "authorization": `Bearer ${tok}`,
      },
      body: JSON.stringify(payload),
      timeoutMs: 5000,
    });
    if (decisionRequired) {
      if (!response.ok) throw new Error("Hook request failed");
      const answer = await response.json();
      if (!answer || typeof answer !== "object" || Array.isArray(answer)) throw new Error("Invalid hook reply");
      return answer;
    }
  } catch {
    if (decisionRequired) throw new Error("Could not check office tool controls. Retry when the office reconnects.");
  }
}

async function waitForOfficeToolApproval(approval) {
  const url = new URL(process.env.MD_HOOK_URL);
  url.pathname = approval.path;
  url.search = "";
  let consecutiveErrors = 0;
  while (Date.now() < approval.expiresAt) {
    const response = await loopbackJsonFetch(url.toString(), {
      method: "GET",
      headers: { "authorization": `Bearer ${process.env.MD_HOOK_TOKEN}` },
      timeoutMs: 4000,
    }).catch(() => null);
    if (!response || response.status >= 500) {
      consecutiveErrors += 1;
      if (consecutiveErrors >= 5) {
        throw new Error("Could not confirm the office approval. Retry the tool if still needed.");
      }
      await new Promise((resolve) => setTimeout(resolve, 750));
      continue;
    }
    if (!response.ok) throw new Error("Could not confirm the office approval. Retry the tool if still needed.");
    consecutiveErrors = 0;
    const result = await response.json();
    if (result.state === "once") return;
    if (result.state === "reject") throw new Error("Tool rejected by the office.");
    if (result.state !== "pending") break;
    await new Promise((resolve) => setTimeout(resolve, 750));
  }
  throw new Error("The office approval expired. Retry the tool if still needed.");
}

async function registerHiveSend(ctx, sessionId, agentDir) {
  if (!sessionId || !agentDir) return;
  await ctx.tool.transform((editor) => {
    editor.add({
      name: "hive_send",
      options: { codemode: false },
      description: "Queue correspondence to an agent, god, or human. Office delivers task briefs and completion reports. Never repeat or revise an assignment here.",
      input: {
        type: "object",
        properties: {
          to: { type: "string", minLength: 1, maxLength: 120, pattern: "^[a-zA-Z0-9_-]+$" },
          act: { type: "string", enum: ["request", "inform", "done", "ask", "propose", "note"] },
          subject: { type: "string", minLength: 1, maxLength: 200 },
          body: { type: "string", minLength: 1, maxLength: 24000 },
          work: { type: "string", maxLength: 160 },
        },
        required: ["to", "act", "subject", "body"],
        additionalProperties: false,
      },
      execute: async ({ to, act, subject, body, work }, context) => {
        if (context.sessionID !== sessionId || to === process.env.AGENT_ID || to === "broadcast") {
          throw new Error("Choose a recipient for the primary Office session.");
        }
        context.signal?.throwIfAborted();
        const id = `native-${randomUUID()}`;
        const outbox = path.join(agentDir, "outbox");
        const draft = path.join(outbox, `.${id}.tmp`);
        try {
          await fs.promises.writeFile(draft, JSON.stringify({ to, act, subject, body, work }), { flag: "wx", mode: 0o600 });
          await fs.promises.rename(draft, path.join(outbox, `${id}.json`));
        } finally {
          await fs.promises.rm(draft, { force: true });
        }
        return { content: `Queued Office message ${id} for ${to}.` };
      },
    });
  });
}

const pinnedSessionId = process.env.MD_OPENCODE_HIVE_SESSION || undefined;
let moduleSessionStartSent = false;
let moduleToolControlsSent = false;
let moduleActiveSessionId = pinnedSessionId;
const resolveDirSafe = (dir) => {
  try {
    return fs.realpathSync(dir || process.cwd());
  } catch {
    return path.resolve(dir || process.cwd());
  }
};
const homeDirectory = resolveDirSafe(process.cwd());

export const HiveBridge = async (ctx) => {
  const ctxMatchesHome = !ctx?.directory || resolveDirSafe(ctx.directory) === homeDirectory;
  if (ctxMatchesHome) {
    await registerHiveSend(ctx, pinnedSessionId, process.env.AGENT_DIR);
  }
  let stopTimer = null;
  let lastStopAt = 0;
  let lastCompactAt = 0;
  let activeSessionId = moduleActiveSessionId;
  const childSessions = new Set();
  const modelBySession = new Map();
  const compactionMsgs = new Set();
  const pendingSynthetic = new Map();
  const enqueuedInboxIds = new Set();
  const officeInboxIds = new Map();

  const ownsSession = (sid, allowAdopt = false) => {
    if (pinnedSessionId) return Boolean(sid) && sid === pinnedSessionId;
    if (!sid) return ctxMatchesHome;
    if (moduleActiveSessionId) return sid === moduleActiveSessionId;
    if (allowAdopt && ctxMatchesHome) {
      moduleActiveSessionId = sid;
      activeSessionId = sid;
      return true;
    }
    return false;
  };

  const clearStopTimer = () => {
    if (stopTimer) {
      clearTimeout(stopTimer);
      stopTimer = null;
    }
  };
  const sidOf = (obj) =>
    obj?.sessionID ||
    obj?.data?.sessionID ||
    obj?.info?.sessionID ||
    obj?.properties?.sessionID ||
    obj?.properties?.info?.sessionID ||
    obj?.message?.sessionID ||
    activeSessionId;
  const sessionParentOf = (t, ev, d) => {
    if (t !== "session.created" && t !== "session.updated") return undefined;
    const p =
      d?.info?.parentID ||
      d?.session?.parentID ||
      d?.parentID ||
      ev?.properties?.info?.parentID ||
      ev?.info?.parentID;
    return typeof p === "string" && p.startsWith("ses_") ? p : undefined;
  };

  const errorDetailOf = (err, fallback) => {
    if (typeof err === "string" && err.trim()) return err.trim().slice(0, 500);
    if (err && typeof err === "object") {
      const msg =
        err?.data?.message ||
        err?.message ||
        err?.error?.message ||
        err?.reason ||
        err?.name ||
        err?.type;
      if (typeof msg === "string" && msg.trim()) return msg.trim().slice(0, 500);
      try {
        const raw = JSON.stringify(err);
        if (raw && raw !== "{}") return raw.slice(0, 500);
      } catch {}
    }
    return fallback || "Provider turn failed";
  };

  const emitStop = (sessionId) => {
    clearStopTimer();
    const now = Date.now();
    if (now - lastStopAt < 1500) return Promise.resolve();
    lastStopAt = now;
    return postHook({ hook_event_name: "Stop", session_id: sessionId });
  };
  const emitStopFailure = (sessionId, detail) => {
    clearStopTimer();
    const now = Date.now();
    // Suppress any trailing plain session.idle right after a failure so Office never overwrites StopFailure with Stop/OK.
    lastStopAt = now;
    return postHook({
      hook_event_name: "StopFailure",
      session_id: sessionId,
      error: errorDetailOf(detail, "Provider turn failed"),
    });
  };
  const emitPostCompact = (sessionId, reason) => {
    clearStopTimer();
    const now = Date.now();
    if (now - lastCompactAt < 1500) return Promise.resolve();
    lastCompactAt = now;
    const body = { hook_event_name: "PostCompact", session_id: sessionId };
    if (reason) body.reason = reason;
    return postHook(body);
  };
  const promptSubmitted = async (sessionId, text) => {
    clearStopTimer();
    lastStopAt = 0;
    if (typeof text !== "string" || !text.trim()) return;
    await postHook({
      hook_event_name: "UserPromptSubmit",
      session_id: sessionId,
      prompt: text.slice(-4096),
    });
  };

  const isIgnoredSession = (sid, agent) => {
    if (agent === "title") return true;
    return Boolean(sid && childSessions.has(sid));
  };

  if (!moduleSessionStartSent && ctxMatchesHome) {
    moduleSessionStartSent = true;
    void postHook({
      hook_event_name: "SessionStart",
      ...(pinnedSessionId ? { session_id: pinnedSessionId } : {}),
    });
  }

  const handleEvent = async (ev) => {
    try {
      const t = ev?.type;
      if (!t || t.endsWith(".delta")) return;
      const d = ev?.data ?? ev?.properties ?? {};
      const sid = sidOf(ev);
      const parentSid = sessionParentOf(t, ev, d);
      if (sid && parentSid) {
        childSessions.add(sid);
        return;
      }
      const evAgent = d?.info?.agent || d?.agent;
      if (isIgnoredSession(sid, evAgent)) {
        return;
      }
      const allowAdopt =
        t === "session.created" ||
        t === "session.inbox.enqueued" ||
        t === "session.inbox.delivered" ||
        t === "session.step.started";
      if (!ownsSession(sid, allowAdopt)) {
        return;
      }
      if (sid && evAgent !== "compaction") {
        activeSessionId = sid;
      }

      if (t === "session.inbox.enqueued") {
        const item = d?.item;
        const inboxId = d?.inboxID || item?.id;
        const queueId = item?.payload?.metadata?.officeQueueId;
        if (inboxId && typeof queueId === "string") {
          officeInboxIds.set(inboxId, queueId);
          if (officeInboxIds.size > 256) officeInboxIds.delete(officeInboxIds.keys().next().value);
        }
        // Delivery events only carry an ID. Remember maintenance receipts so
        // they cannot manufacture a user turn and re-arm auto-compaction.
        if (item?.type === "user" || item?.type === "compaction") {
          if (inboxId) {
            enqueuedInboxIds.add(inboxId);
            if (enqueuedInboxIds.size > 256) enqueuedInboxIds.delete(enqueuedInboxIds.keys().next().value);
          }
          if (item.type === "user") await promptSubmitted(sid, item.payload?.text);
        } else if (item?.type === "synthetic" && inboxId && item.payload?.metadata?.officeQueueId) {
          pendingSynthetic.set(inboxId, item.payload.text);
          if (pendingSynthetic.size > 256) pendingSynthetic.delete(pendingSynthetic.keys().next().value);
        }
      } else if (t === "session.inbox.delivered") {
        const inboxId = d?.inboxID;
        const queueId = officeInboxIds.get(inboxId);
        if (queueId) {
          officeInboxIds.delete(inboxId);
          void postHook({ hook_event_name: "OfficeInboxReceived", session_id: sid,
            office_queue_id: queueId, inbox_id: inboxId });
        }
        if (inboxId && pendingSynthetic.has(inboxId)) {
          const text = pendingSynthetic.get(inboxId);
          pendingSynthetic.delete(inboxId);
          await promptSubmitted(sid, text);
        } else if (inboxId && !enqueuedInboxIds.has(inboxId)) {
          await promptSubmitted(sid, "[HIVE inbox delivery]");
        }
      } else if (t === "session.step.started") {
        clearStopTimer();
        lastStopAt = 0;
        if (d?.model?.id || d?.modelID) {
          modelBySession.set(sid || "", {
            providerID: d?.model?.providerID || d?.providerID,
            modelID: d?.model?.id || d?.modelID,
          });
        }
        if (d?.agent === "compaction" || d?.mode === "compaction") {
          if (d?.assistantMessageID) compactionMsgs.add(d.assistantMessageID);
          lastCompactAt = 0;
          await postHook({ hook_event_name: "PreCompact", session_id: sid });
        }
      } else if (t === "session.compaction.failed") {
        const detail = errorDetailOf(d?.error, "failed");
        const unavailable = d?.error?.type === "compaction.unavailable" || /nothing to compact|compaction\.unavailable/i.test(detail);
        await emitPostCompact(sid, unavailable ? "compaction.unavailable" : "failed");
      } else if (t === "session.compacting" || t === "session.compaction.started") {
        clearStopTimer();
        lastCompactAt = 0;
        await postHook({ hook_event_name: "PreCompact", session_id: sid });
      } else if (
        t === "session.compacted" ||
        t === "session.compaction.completed" ||
        t === "session.compaction.ended"
      ) {
        await emitPostCompact(sid);
      } else if (t === "session.step.ended") {
        clearStopTimer();
        if (d?.assistantMessageID && compactionMsgs.delete(d.assistantMessageID)) {
          await emitPostCompact(sid);
        }
        const tok = d?.tokens;
        if (tok && typeof tok === "object") {
          const sum =
            (tok.input || 0) +
            (tok.output || 0) +
            (tok.reasoning || 0) +
            (tok.cache?.read || 0) +
            (tok.cache?.write || 0);
          const total = typeof tok.total === "number" && tok.total > 0 ? tok.total : sum;
          if (total > 0) {
            const tracked = modelBySession.get(sid || "");
            const modelId = d?.model?.id || d?.modelID || tracked?.modelID;
            const provId = d?.model?.providerID || d?.providerID || tracked?.providerID;
            const fullModel = modelId
              ? (provId && !String(modelId).startsWith(`${provId}/`) ? `${provId}/${modelId}` : modelId)
              : undefined;
            const limit = contextLimitOf(provId, modelId);
            await postHook({
              hook_event_name: "Status",
              session_id: sid,
              model: fullModel,
              context_window: {
                total_input_tokens: total,
                context_window_size: limit,
              },
            });
          }
        }
      } else if (
        t === "session.execution.failed" ||
        t === "session.execution.aborted" ||
        t === "session.error"
      ) {
        const detail = errorDetailOf(d?.error || d?.reason || ev?.error, t);
        if (/nothing to compact|compaction\.unavailable/i.test(detail)) {
          clearStopTimer();
          await emitPostCompact(sid, "compaction.unavailable");
        } else {
          await emitStopFailure(sid, detail);
        }
      } else if (
        t === "session.execution.succeeded" ||
        t === "session.idle" ||
        (t === "session.status" && d?.status?.type === "idle")
      ) {
        await emitStop(sid);
      } else if (t === "session.status" && d?.status?.type !== "idle") {
        clearStopTimer();
        lastStopAt = 0;
      } else if (t === "message.updated") {
        const info = d?.info;
        const errMsg = String(info?.error?.message || info?.error?.type || "");
        if (info?.error?.type === "compaction.unavailable" || /nothing to compact/i.test(errMsg)) {
          clearStopTimer();
          await emitPostCompact(sid, "compaction.unavailable");
        } else if (info?.type === "compaction" || info?.mode === "compaction" || info?.agent === "compaction") {
          clearStopTimer();
          if (info?.time?.completed || info?.status === "completed") {
            await emitPostCompact(sid);
          } else if (info?.error || info?.status === "failed") {
            await emitPostCompact(sid, info?.error?.type || "failed");
          } else {
            lastCompactAt = 0;
            await postHook({ hook_event_name: "PreCompact", session_id: sid });
          }
        }
        if (info?.role === "assistant" && info?.tokens && (info?.time?.completed || info?.finish)) {
          const tok = info.tokens;
          const sum =
            (tok.input || 0) +
            (tok.output || 0) +
            (tok.reasoning || 0) +
            (tok.cache?.read || 0) +
            (tok.cache?.write || 0);
          const total = typeof tok.total === "number" && tok.total > 0 ? tok.total : sum;
          if (total > 0) {
            const provId = info?.model?.providerID || info?.providerID;
            const modelId = info?.model?.id || info?.modelID;
            const fullModel = modelId
              ? (provId && !String(modelId).startsWith(`${provId}/`) ? `${provId}/${modelId}` : modelId)
              : undefined;
            const limit = contextLimitOf(provId, modelId);
            await postHook({
              hook_event_name: "Status",
              session_id: sid,
              model: fullModel,
              context_window: {
                total_input_tokens: total,
                context_window_size: limit,
              },
            });
          }
        }
        if (info?.role === "assistant" && info?.error) {
          clearStopTimer();
          await emitStopFailure(sid, errorDetailOf(info.error, "Assistant turn error"));
        } else if (
          info?.role === "assistant" &&
          info?.time?.completed &&
          info?.finish &&
          info.finish !== "tool-calls"
        ) {
          clearStopTimer();
          stopTimer = setTimeout(() => {
            stopTimer = null;
            void emitStop(sid);
          }, 200);
        }
      }
    } catch {}
  };

  const sub = ctx?.event?.subscribe?.();
  if (sub && typeof sub[Symbol.asyncIterator] === "function") {
    void (async () => {
      try {
        for await (const ev of sub) {
          await handleEvent(ev);
        }
      } catch {}
    })();
  }

  const seenToolEvents = new Map();
  const reportTool = async (eventName, input, args) => {
    const sid = sidOf(input);
    if (isIgnoredSession(sid, input?.agent) || !ownsSession(sid, ctxMatchesHome)) return;
    const callId = input?.callID || input?.id || input?.tool_use_id;
    if (callId && eventName !== "PreToolUse") {
      const dedupeKey = `${eventName}:${callId}`;
      const nowMs = Date.now();
      const prevMs = seenToolEvents.get(dedupeKey);
      if (prevMs && nowMs - prevMs < 2000) return;
      seenToolEvents.set(dedupeKey, nowMs);
      if (seenToolEvents.size > 200) {
        for (const [k, ts] of seenToolEvents) {
          if (nowMs - ts >= 2000) seenToolEvents.delete(k);
        }
      }
    }
    clearStopTimer();
    const preTool = eventName === "PreToolUse";
    if (preTool) lastStopAt = 0;
    const toolArgs = args ?? input?.args ?? input?.input ?? {};
    const toolName = input?.tool || input?.info?.name || input?.name || "tool";
    const answer = await postHook({
      hook_event_name: eventName,
      session_id: sid,
      tool_name: toolName,
      tool_input: toolArgs,
      tool_cwd: toolArgs.workdir ?? input?.directory ?? ctx.directory ?? process.cwd(),
      ...(preTool ? { tool_approval_version: 1 } : {}),
    }, preTool);
    if (
      !preTool && toolName === "skill" && input?.status === "completed" &&
      typeof toolArgs.id === "string" && typeof input?.id === "string" &&
      typeof input?.sessionID === "string" &&
      input?.result?.metadata?.name === toolArgs.id &&
      typeof input.result.metadata.directory === "string"
    ) {
      await postHook({
        hook_event_name: "SkillLoaded",
        skill_id: toolArgs.id,
        session_id: input.sessionID,
        tool_use_id: input.id,
      });
    }
    if (!preTool || !answer) return;
    const decision = answer.hookSpecificOutput;
    if (decision?.permissionDecision === "deny") {
      throw new Error(decision.permissionDecisionReason || "Tool blocked by the office.");
    }
    if (answer.continue === false) {
      throw new Error(answer.stopReason || "Tool blocked by the office.");
    }
    if (answer.officeToolApproval) await waitForOfficeToolApproval(answer.officeToolApproval);
  };

  if (ctx?.tool?.hook) {
    await ctx.tool.hook("execute.before", (input) => reportTool("PreToolUse", input));
    await ctx.tool.hook("execute.after", (input) => reportTool("PostToolUse", input));
  }
  if (!moduleToolControlsSent && ctxMatchesHome) {
    moduleToolControlsSent = true;
    await postHook({ hook_event_name: "ToolControlsReady", tool_approval_version: 1 });
  }

  return {
    event: async (input) => handleEvent(input?.event ?? input),
    "chat.message": async (input, output) => {
      const sid = sidOf(input);
      if (isIgnoredSession(sid, input?.agent) || !ownsSession(sid, true)) return;
      const text = output.parts
        .filter((part) => part.type === "text" && !part.synthetic)
        .map((part) => part.text)
        .join("\n");
      await promptSubmitted(sid, text);
    },
    "tool.execute.before": (input, output) => reportTool("PreToolUse", input, output?.args),
    "tool.execute.after": (input) => reportTool("PostToolUse", input),
  };
};

export default {
  id: "munder-difflin-hive",
  server: HiveBridge,
  setup: async (ctx) => HiveBridge(ctx),
};
"#;
    let _ = atomic_write_string(&pkg_json_path, pkg_src);
    let _ = atomic_write_string(&plugin_path, plugin_src);
    let oc_dir = agent_dir.join(".opencode");
    if fs::create_dir_all(&oc_dir).is_ok() {
        let tui_path = oc_dir.join("tui.json");
        if !tui_path.exists() {
            let _ = atomic_write_string(
                &tui_path,
                "{\n  \"$schema\": \"https://opencode.ai/tui.json\",\n  \"theme\": \"system\",\n  \"tabs\": {\n    \"mode\": \"off\",\n    \"enabled\": false\n  }\n}\n",
            );
        }
    }

    let mut cfg = Map::new();
    cfg.insert("autoupdate".to_string(), Value::Bool(false));
    let mut skill_sources = Vec::new();
    // Role-scoped skills are provisioned into the agent's private skills directory
    // (`sync_agent_skills`); do NOT mount the entire 51-skill `role-skills/` corpus
    // onto every agent turn.
    let private_root = fs::canonicalize(agent_dir).unwrap_or_else(|_| agent_dir.to_path_buf());
    skill_sources.push(private_root.join(".opencode/skills"));
    if let Some(source) = scoped_skills.and_then(|root| fs::canonicalize(root).ok())
        .filter(|path| path.is_dir())
    {
        skill_sources.push(source);
    }
    cfg.insert("skills".to_string(), json!(skill_sources));
    if let Some(model) = model.map(str::trim).filter(|model| !model.is_empty()) {
        cfg.insert("model".to_string(), Value::String(model.to_string()));
        // Also pin `small_model` so OpenCode does not silently fall back to its
        // built-in free tier model (which hits "Free usage limit reached") for
        // titles, compaction, or lightweight auxiliary calls.
        cfg.insert("small_model".to_string(), Value::String(model.to_string()));
    }
    cfg.insert(
        "plugins".to_string(),
        json!([plugin_dir.to_string_lossy().into_owned()]),
    );
    cfg.insert(
        "instructions".to_string(),
        json!([
            agent_dir.join("identity.md").to_string_lossy().into_owned(),
            hive_root.join("PROTOCOL.md").to_string_lossy().into_owned(),

        ]),
    );
    let ext_perm = opencode_external_directory_permission(
        allowed_external_dirs,
        if auto_mode { "deny" } else { "ask" },
    );
    let mut permission_rules = vec![json!({
        "action": "external_directory",
        "resource": "*",
        "effect": if auto_mode { "deny" } else { "ask" }
    })];
    if auto_mode {
        permission_rules.insert(
            0,
            json!({ "action": "*", "resource": "*", "effect": "allow" }),
        );
    }
    if let Value::Object(external_rules) = ext_perm {
        for (resource, effect) in external_rules {
            if resource == "*" {
                continue;
            }
            let Some(effect) = effect.as_str() else {
                continue;
            };
            permission_rules.push(json!({
                "action": "external_directory",
                "resource": resource,
                "effect": effect
            }));
        }
    }
    permission_rules.push(json!({
        "action": "question",
        "resource": "*",
        "effect": "deny"
    }));
    cfg.insert("permissions".to_string(), Value::Array(permission_rules));
    let mut disabled_skills: Vec<_> = skills_off.iter().collect();
    disabled_skills.sort_unstable();
    let mut policies: Vec<_> = disabled_skills.into_iter()
        .filter(|skill| md_core::repo_fs::is_safe_id(skill))
        .map(|skill| json!({ "action": "skill.use", "resource": skill, "effect": "deny" }))
        .collect();
    if orchestrator {
        policies.push(json!({ "action": "mcp.use", "resource": "*", "effect": "deny" }));
    }
    if !policies.is_empty() {
        cfg.insert("policies".to_string(), Value::Array(policies));
    }

    if !orchestrator {
        let global_servers = crate::hive_bootstrap::read_global_opencode_mcp_servers();
        let mcp_map = merge_opencode_mcp_servers(global_servers, mcp_servers);
        if !mcp_map.is_empty() {
            cfg.insert(
                "mcp".to_string(),
                json!({ "servers": Value::Object(mcp_map) }),
            );
        }
    }
    serde_json::to_string(&Value::Object(cfg)).ok()
}

fn merge_opencode_mcp_servers(
    global_servers: std::collections::BTreeMap<String, Value>,
    mcp_servers: &[ResolvedMcpServer],
) -> Map<String, Value> {
    let authed_remote = crate::hive_bootstrap::read_authenticated_opencode_mcp_names();
    merge_opencode_mcp_servers_with_auth(global_servers, mcp_servers, &authed_remote)
}

pub(crate) fn merge_opencode_mcp_servers_with_auth(
    global_servers: std::collections::BTreeMap<String, Value>,
    mcp_servers: &[ResolvedMcpServer],
    authed_remote: &std::collections::HashSet<String>,
) -> Map<String, Value> {
    let builtin_specs = crate::provider_bridges::builtin_mcp_auth_specs();
    let mut mcp_map = Map::new();
    for (name, cfg) in global_servers {
        mcp_map.insert(name, cfg);
    }
    for s in mcp_servers {
        let norm_url = s
            .url
            .as_deref()
            .map(|u| u.trim().trim_end_matches('/').to_ascii_lowercase());
        let already_configured = mcp_map.iter().any(|(existing_name, existing_cfg)| {
            if existing_name.eq_ignore_ascii_case(&s.id) {
                return true;
            }
            if let (Some(want_url), Some(have_url)) = (
                norm_url.as_deref(),
                existing_cfg
                    .get("url")
                    .and_then(Value::as_str)
                    .map(|u| u.trim().trim_end_matches('/').to_ascii_lowercase()),
            ) {
                return want_url == have_url;
            }
            false
        });
        if already_configured {
            continue;
        }
        // P0.1: Prune unauthenticated built-in catalog MCPs so workers never hit
        // `needs_auth` (e.g. figma) or missing-key errors (e.g. brave-search).
        if let Some((_, is_remote, req_env)) = builtin_specs
            .iter()
            .find(|(id, _, _)| id.eq_ignore_ascii_case(&s.id))
        {
            if *is_remote && !authed_remote.iter().any(|a| a.eq_ignore_ascii_case(&s.id)) {
                continue;
            }
            if !req_env.is_empty() {
                let has_all_env = req_env.iter().all(|k| {
                    s.env.get(*k).is_some_and(|v| !v.trim().is_empty())
                        || std::env::var(k).ok().is_some_and(|v| !v.trim().is_empty())
                });
                if !has_all_env {
                    continue;
                }
            }
        }
        let mut entry = Map::new();
        if let Some(ref url) = s.url {
            entry.insert("type".to_string(), json!("remote"));
            entry.insert("url".to_string(), json!(url));
            entry.insert("disabled".to_string(), Value::Bool(false));
        } else {
            let mut cmd_arr = Vec::with_capacity(1 + s.args.len());
            cmd_arr.push(s.command.clone());
            cmd_arr.extend(s.args.iter().cloned());
            entry.insert("type".to_string(), json!("local"));
            entry.insert("command".to_string(), json!(cmd_arr));
            entry.insert("disabled".to_string(), Value::Bool(false));
            if !s.env.is_empty() {
                entry.insert("environment".to_string(), json!(s.env));
            }
        }
        mcp_map.insert(s.id.clone(), Value::Object(entry));
    }
    mcp_map
}

#[cfg(test)]
mod tests {
    use super::opencode_external_directory_permission;
    use serde_json::Value;

    #[test]
    fn opencode_external_directory_denies_root_and_user_home() {
        let user_home = dirs::home_dir().unwrap_or_else(|| std::path::PathBuf::from("/Users/test"));
        let ws = std::path::PathBuf::from("/tmp/harness-workspace");
        let perm = opencode_external_directory_permission(
            &[std::path::PathBuf::from("/"), user_home.clone(), ws],
            "deny",
        );
        let obj = perm.as_object().unwrap();
        assert_eq!(obj.get("*").and_then(Value::as_str), Some("deny"));
        assert!(!obj.contains_key("/"));
        assert!(!obj.contains_key("/**"));
        assert!(!obj.contains_key(&user_home.to_string_lossy().into_owned()));
        assert!(!obj.contains_key(&format!("{}/**", user_home.display())));
        assert_eq!(
            obj.get("/tmp/harness-workspace/**").and_then(Value::as_str),
            Some("allow")
        );
    }

    #[test]
    fn opencode_bridge_returns_setup_hooks_dedupes_tool_calls_and_resets_stop_throttle() {
        let dir = std::env::temp_dir().join(format!(
            "md-oc-bridge-{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        let agent_dir = dir.join("agents/designer");
        let hive_root = dir.join("hive");
        std::fs::create_dir_all(&agent_dir).unwrap();
        std::fs::create_dir_all(&hive_root).unwrap();

        let _cfg = super::install_opencode_config_content(
            &agent_dir,
            &hive_root,
            None,
            true,
            &[],
            std::slice::from_ref(&dir),
            &std::collections::HashSet::new(),
            false,
            None,
        )
        .unwrap();

        let src = std::fs::read_to_string(agent_dir.join("hive-plugin/index.mjs")).unwrap();
        assert!(
            src.contains("setup: async (ctx) => HiveBridge(ctx)")
                || src.contains("setup: async (ctx) => return HiveBridge(ctx)")
                || src.contains("setup: HiveBridge"),
            "plugin setup must return HiveBridge hooks instead of discarding them"
        );
        assert!(
            src.contains("seenToolEvents"),
            "reportTool must deduplicate double-fired PreToolUse/PostToolUse hooks"
        );
        assert!(
            src.contains("consecutiveErrors"),
            "waitForOfficeToolApproval must retry transient poll failures before aborting"
        );
        assert!(
            src.contains("d?.inboxID || item?.id"),
            "session.inbox.enqueued must key pendingSynthetic by d.inboxID"
        );
        assert!(
            src.contains("enqueuedInboxIds"),
            "session.inbox.delivered must handle fast-path synthetic deliveries without dropping hooks"
        );
        assert!(
            src.contains("pinnedSessionId") && src.contains("ownsSession"),
            "HiveBridge must pin session IDs to prevent cross-session bleed during session.move"
        );
        assert!(
            !src.contains("...(sessionId"),
            "SessionStart hook must not reference undefined sessionId"
        );
        // If `node` is present in this environment, syntax-check and invoke HiveBridge to catch runtime ReferenceErrors.
        if let Ok(status) = std::process::Command::new("node")
            .arg("--check")
            .arg(agent_dir.join("hive-plugin/index.mjs"))
            .status()
        {
            assert!(status.success(), "generated OpenCode index.mjs failed node --check");
            let invoke = std::process::Command::new("node")
                .arg(concat!(env!("CARGO_MANIFEST_DIR"), "/src/opencode_compact_events.test.mjs"))
                .arg(agent_dir.join("hive-plugin/index.mjs"))
                .env_remove("AGENT_DIR")
                .status()
                .unwrap();
            assert!(invoke.success(), "HiveBridge({{}}) threw or returned invalid hooks");
        }
        let _ = std::fs::remove_dir_all(&dir);
    }

    #[test]
    fn merge_opencode_mcp_servers_preserves_global_canva_and_skips_lowercase_duplicate() {
        let mut global = std::collections::BTreeMap::new();
        global.insert(
            "Canva".to_string(),
            serde_json::json!({ "type": "remote", "url": "https://mcp.canva.com/mcp" }),
        );
        global.insert(
            "parallel-mcp".to_string(),
            serde_json::json!({ "type": "remote", "url": "https://mcp.parallel.ai/mcp?login" }),
        );
        let builtins = vec![
            crate::provider_bridges::ResolvedMcpServer {
                id: "canva".to_string(),
                command: String::new(),
                args: Vec::new(),
                url: Some("https://mcp.canva.com/mcp".to_string()),
                env: std::collections::BTreeMap::new(),
            },
            crate::provider_bridges::ResolvedMcpServer {
                id: "figma".to_string(),
                command: String::new(),
                args: Vec::new(),
                url: Some("https://mcp.figma.com/mcp".to_string()),
                env: std::collections::BTreeMap::new(),
            },
            crate::provider_bridges::ResolvedMcpServer {
                id: "fetch".to_string(),
                command: "uvx".to_string(),
                args: vec!["mcp-server-fetch@2026.10.10".to_string()],
                url: None,
                env: std::collections::BTreeMap::new(),
            },
        ];
        let merged = super::merge_opencode_mcp_servers(global, &builtins);
        assert!(merged.contains_key("Canva"), "global Canva must be preserved");
        assert!(
            merged.contains_key("parallel-mcp"),
            "global parallel-mcp must be preserved"
        );
        assert!(
            !merged.contains_key("canva"),
            "duplicate lowercase builtin canva must not shadow authenticated global Canva"
        );
        assert!(
            !merged.contains_key("figma"),
            "unauthenticated builtin remote figma must be pruned when not in global or mcp-auth"
        );
        assert!(merged.contains_key("fetch"), "non-colliding builtin fetch must be included");
    }
}
