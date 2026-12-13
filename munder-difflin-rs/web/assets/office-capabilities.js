import { agentFileForProvider } from "../src/agent-capabilities.js";
import {
  defaultProvider,
  resolveProvider
} from "../src/provider-capabilities.js";
import {
  t as useTranslation,
  n as reactExports,
  l as jsxRuntimeExports
} from "./index-ChdtDDPz.js";
import {
  ec as useTechnical,
  eb as useStore,
  d6 as proToast,
  e as Btn,
  aT as Sheet,
  o as Chip$2,
  aO as SearchBox,
  p as CloseX,
  s as ConfirmDialog,
  da as providerPreset,
  ap as OFFICE_WINDOW,
  aP as SectionH,
  ay as Portrait,
  bs as cloudPath,
  r as CodeBox,
  aA as ProIcon,
  a5 as Kv,
  aR as SelectBox,
  aZ as Switch,
  ak as OFFICE_CAST,
  a as Bar$1,
  b2 as Tabs,
  aW as SpritePortrait,
  aQ as Seg$1,
  O as FilterChip,
  n as Card$3,
  aS as SetupEmpty,
  dZ as useAgentById
} from "./ui-CyUfM8WT.js";
import {
  getSkillProposals,
  decideSkillProposal,
  checkSkillUpdates as checkOfficeSkillUpdates,
  applySkillUpstream,
  rollbackSkillUpstream,
  invalidateSkillInventory
} from "../src/api-client.js";
import {
  filterOfKind,
  templateMatches,
  CATALOG_FILTERS,
  agentInstallPrompt,
  stepLine as stepLine$1,
  agentUninstallPrompt
} from "../src/capability-catalog.js";
import {
  o as officeNameKey
} from "./global-DYy7uepk.js";
import {
  skillInventory,
  officeEngines
} from "../src/capability-management.js";
import {
  cleanCatalogEntry,
  providerOf,
  receiverAgents,
  restartAgentKeepingWork,
  AGENT_MOVING,
  AGENT_MOVING_LINE,
  mcpCatalogEntry,
  CATALOG_ENGINE_NAME,
  ENGINES$1,
  catalogEntryForSkill,
  usePlaceOffices,
  useCloudSections,
  runFinished,
  inImageOn,
  PlaceRow,
  NotYetPlace,
  canPressInstall,
  WherePart,
  runWithLine,
  useWindowOffice,
  stepsOn,
  mcpEnabledFor,
  installedSkillFor,
  localServerState,
  uninstallWayForEntry,
  ownRowsOn,
  worksWithEvery,
  dayOf$2,
  hasOwnMcpRow,
  uninstallWayForSkill,
  capabilityIntent,
  EMPTY_QUERY,
  CapabilityDiagnostics,
  sortedCatalog,
  purposeOptions,
  engineOptions,
  featuredIdsOf,
  catalogView,
  DEFAULT_COLUMNS,
  layoutRows,
  featuredSection,
  queryNarrows,
  Muted,
  LETTER_H,
  FEATURED_SECTION,
  CARD_H,
  CARD_GAP,
  visibleRows,
  FALLBACK_VIEW_H,
  columnsFor,
  BarBox,
  placeOf,
  PlaceChip,
  readPayload,
  templateFace,
  RoleEditor,
  ENGINE_NAME,
  picksOf$1,
  useCatalogById,
  resolvePicks,
  skillWord,
  formatWeekly,
  fmtInterval,
  openAgentSheet,
  openAgentFileUpdate,
  agentFileName,
  Muted$1,
  Problem,
  AGENT_FILE_ALL_PARTS,
  clearCapabilityIntent
} from "./index--nBMM_aP.js";

const SCOPES = ["user", "project", "local", "workspace", "agent"];
const CONTROL_RE = /[\u0000-\u001f\u007f-\u009f‎‏‪-‮⁦-⁩]/g;
function cleanText(v2, max) {
  if (typeof v2 !== "string") return void 0;
  const s = v2.replace(CONTROL_RE, " ").replace(/\s+/g, " ").trim();
  return s ? s.slice(0, max) : void 0;
}
const names = (v2, max = 500) => Array.isArray(v2) ? [...new Set(v2.map((n) => cleanText(n, 120)).filter((n) => !!n))].slice(0, max) : [];
const scopeOf = (v2) => SCOPES.includes(v2) ? v2 : "user";
const transportOf = (v2) => v2 === "stdio" || v2 === "http" ? v2 : null;
const opt = (k2, v2) => v2 ? { [k2]: v2 } : {};
function readInstalledPayload(raw2) {
  if (!raw2 || typeof raw2 !== "object" || Array.isArray(raw2)) return { plugins: [], servers: [], tools: [] };
  const o = raw2;
  const seen2 = /* @__PURE__ */ new Set();
  const fresh = (key) => !!key && !seen2.has(key) && !!seen2.add(key);
  const rows = (v2) => Array.isArray(v2) ? v2.filter((r6) => !!r6 && typeof r6 === "object" && !Array.isArray(r6)) : [];
  const plugins = [];
  for (const r6 of rows(o.plugins)) {
    const key = cleanText(r6.key, 400);
    const name2 = cleanText(r6.name, 120);
    const engine = cleanText(r6.engine, 20);
    if (!name2 || !engine || !fresh(key)) continue;
    plugins.push({
      key,
      name: name2,
      engine,
      scope: scopeOf(r6.scope),
      enabled: r6.enabled === true ? true : r6.enabled === false ? false : null,
      where: cleanText(r6.where, 1e3) ?? "",
      skills: names(r6.skills),
      servers: names(r6.servers),
      ...opt("id", cleanText(r6.id, 200)),
      ...opt("marketplace", cleanText(r6.marketplace, 120)),
      ...opt("source", typeof r6.source === "string" && /^https:\/\/[^\s?#@]+$/.test(r6.source) ? r6.source : void 0),
      ...opt("version", cleanText(r6.version, 60)),
      ...opt("installedAt", typeof r6.installedAt === "string" && /^\d{4}-\d{2}-\d{2}$/.test(r6.installedAt) ? r6.installedAt : void 0),
      ...opt("description", cleanText(r6.description, 600)),
      ...opt("project", cleanText(r6.project, 1e3))
    });
  }
  const servers = [];
  for (const r6 of rows(o.servers)) {
    const key = cleanText(r6.key, 400);
    const name2 = cleanText(r6.name, 120);
    const engine = cleanText(r6.engine, 20);
    if (!name2 || !engine || !fresh(key)) continue;
    servers.push({
      key,
      name: name2,
      engine,
      scope: scopeOf(r6.scope),
      transport: transportOf(r6.transport),
      where: cleanText(r6.where, 1e3) ?? "",
      ...opt("project", cleanText(r6.project, 1e3)),
      ...opt("appId", cleanText(r6.appId, 80)),
      ...opt("agentId", cleanText(r6.agentId, 80))
    });
  }
  const tools = [];
  for (const r6 of rows(o.tools)) {
    const key = cleanText(r6.key, 400);
    const entryId = cleanText(r6.entryId, 80);
    const name2 = cleanText(r6.name, 120);
    const command2 = cleanText(r6.command, 80);
    if (!entryId || !name2 || !command2 || !fresh(key)) continue;
    tools.push({ key, entryId, name: name2, command: command2, where: cleanText(r6.where, 1e3) ?? "" });
  }
  return { plugins, servers, tools };
}
const AGENT_BROWSER_VERSION = "0.45.0";
const BROWSER_NAME = "Munder Difflin Browser";
const BROWSER_ENTRY_ID = "agent-browser";
function browserOffList(off) {
  if (!Array.isArray(off)) return [];
  return [...new Set(off.filter((id) => typeof id === "string" && id.length > 0))];
}
function browserOnFor(off, agentId) {
  return !browserOffList(off).includes(agentId);
}
const APP_HOME = "https://munderdiffl.in/";
const OWN_ROWS = [
  {
    id: "simulation-builder",
    name: "Simulation builder",
    kind: "skill",
    purposes: ["design", "agents"],
    maker: "Munder Difflin",
    tier: "first-party",
    source: APP_HOME,
    what: 'Ask any agent for a simulation, such as "make me a pirate office simulation", and it builds it: it opens the workbench for you, or builds it in the background and hands it to the app, checked like a Save.',
    wave: 1,
    worksWith: ["any"],
    can: { reads: true, writes: true, sends: false, spends: false, deletes: false },
    canChecked: true,
    ships: "instructions",
    install: {
      door: "none",
      manual: [
        "It ships with the app and every agent has it, on this computer and in a Cloud Office. There is nothing to install.",
        'Ask any agent: "make me a pirate office simulation". It opens the workbench, or builds it and adds it to your simulations.',
        "Turn it off for one agent under that agent's skills, like any other skill."
      ]
    }
  },
  {
    // M30-352. The detail shows the browser's own panel (install, open, a switch per agent) in place of the
    // Built in note, which names a Cloud Office: the browser reaches one only in a later change.
    id: BROWSER_ENTRY_ID,
    name: BROWSER_NAME,
    kind: "tool",
    purposes: ["browsers", "testing"],
    maker: "Vercel Labs (agent-browser)",
    tier: "vendor",
    source: "https://github.com/vercel-labs/agent-browser",
    what: "Open a separate Firefox window or let agents read pages, click, fill forms, and take screenshots in project-scoped browser sessions.",
    wave: 2,
    worksWith: ["any"],
    licence: "Apache-2.0",
    signIn: { kind: "none", secretNames: [] },
    can: { reads: true, writes: true, sends: false, spends: false, deletes: false },
    canChecked: true,
    ships: "binary",
    pinned: `v${AGENT_BROWSER_VERSION}`,
    riskNote: "Managed sessions keep saved logins separate for each agent and project. Use the per-agent switch to control access to the managed browser.",
    install: {
      door: "none",
      manual: [
        "Install the verified native agent-browser CLI here. The Rust server launches Firefox 150 or newer.",
        "Turn it off for one agent with that agent's switch on this page."
      ]
    }
  }
];
const BUILT_IN_IDS = ["simulation-builder", BROWSER_ENTRY_ID];
const BUILT_IN_ENTRIES = OWN_ROWS.map((r6) => cleanCatalogEntry(r6)).filter((e) => e !== null);
const IDS = new Set(BUILT_IN_IDS);
const OWN = new Map(BUILT_IN_ENTRIES.map((e) => [e.id, e]));
const copy = (e) => ({ ...e, purposes: [...e.purposes], worksWith: [...e.worksWith], install: { ...e.install, manual: [...e.install.manual] } });
function isBuiltIn(id) {
  return IDS.has(id);
}
function withRow(ids, entries) {
  const inRow = new Set(ids);
  const byId = new Map(entries.map((e) => [e.id, e]));
  const top2 = ids.map((id) => {
    const own2 = OWN.get(id);
    return own2 ? copy(own2) : byId.get(id);
  }).filter((e) => e !== void 0);
  return [...top2, ...entries.filter((e) => !inRow.has(e.id))];
}
function withBuiltIn(entries) {
  return withRow(BUILT_IN_IDS, entries);
}
function builtInSection(entries) {
  const byId = new Map(entries.map((e) => [e.id, e]));
  return BUILT_IN_IDS.map((id) => byId.get(id)).filter((e) => e !== void 0);
}
const SKILLS_OFF_MAX_PER_AGENT = 200;
const SKILL_NAME_RE = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/;
const AGENT_KEY_RE = /^[A-Za-z0-9_-][A-Za-z0-9._-]{0,79}$/;
function isSkillName(v2) {
  return typeof v2 === "string" && SKILL_NAME_RE.test(v2) && !v2.includes("..");
}
function isAgentKey(v2) {
  return typeof v2 === "string" && AGENT_KEY_RE.test(v2) && v2 !== "__proto__";
}
function skillsOffSupported(provider) {
  return (provider ?? defaultProvider()) === "opencode";
}
function sanitizeAgentSkillsOff(raw2) {
  if (!raw2 || typeof raw2 !== "object" || Array.isArray(raw2)) return void 0;
  const out = {};
  for (const [agentId, names2] of Object.entries(raw2)) {
    if (!isAgentKey(agentId) || !Array.isArray(names2)) continue;
    const clean2 = [...new Set(names2.filter(isSkillName))].slice(0, SKILLS_OFF_MAX_PER_AGENT);
    if (clean2.length) out[agentId] = clean2;
  }
  return Object.keys(out).length ? out : void 0;
}
function skillsOffFor(map, agentId) {
  return sanitizeAgentSkillsOff(map)?.[agentId] ?? [];
}
function skillOffFor(map, agentId, skill) {
  return skillsOffFor(map, agentId).includes(skill);
}
function skillFolderOf(path) {
  return path.split(/[\\/]/).filter(Boolean).pop() ?? "";
}
function agentsForSkill(skill, agents, skillsOff) {
  const folder = skillFolderOf(skill.path);
  return agents.filter((a) => skill.provider === "shared" ? !a.archived && (!skill.sharedForWorkers || !a.isGod || skill.installed) : providerOf(a) === skill.provider).filter((a) => skill.scope !== "project" || skill.foundIn.includes(a.cwd)).filter((a) => !skillOffFor(skillsOff, a.id, folder)).map((a) => a.id);
}
function foldSkills(perCwd) {
  const byPath = /* @__PURE__ */ new Map();
  for (const { cwd, skills } of perCwd) {
    for (const s of skills) {
      const row2 = byPath.get(s.path);
      if (row2) {
        if (!row2.foundIn.includes(cwd)) row2.foundIn.push(cwd);
      } else byPath.set(s.path, { ...s, foundIn: [cwd] });
    }
  }
  return [...byPath.values()];
}
function matches(q, ...fields) {
  const needle = q.trim().toLowerCase();
  if (!needle) return true;
  return fields.some((f) => f?.toLowerCase().includes(needle));
}
const PROVIDER_LABEL$2 = { opencode: "OpenCode", antigravity: "Agy", shared: "Shared" };
function openSkillInIde(skillPath, onCloseSheet) {
  const dir = String(skillPath || "").replace(/\/+$/, "");
  if (!dir) return;
  useStore.setState((x) => ({
    ideOpen: true,
    ideAgentId: null,
    ideProjectRoot: dir,
    ideInitialFile: `${dir}/SKILL.md`,
    ideInitialLocation: { line: 1, column: 1 },
    ideOpenNonce: x.ideOpenNonce + 1
  }));
  if (typeof onCloseSheet === "function") onCloseSheet();
}
function SkillsSheet({ local, onClose, onChanged, onRefresh, checkOnOpen }) {
  const { t: t2 } = useTranslation();
  const technical = useTechnical();
  const [q, setQ] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(null);
  const [removeAsk, setRemoveAsk] = reactExports.useState(null);
  const [customSource, setCustomSource] = reactExports.useState("");
  const [customBusy, setCustomBusy] = reactExports.useState(false);
  const [customErr, setCustomErr] = reactExports.useState("");
  const [customChoices, setCustomChoices] = reactExports.useState(null);
  const [customDone, setCustomDone] = reactExports.useState(null);
  const [proposals,setProposals] = reactExports.useState([]);
  const [proposalDecision,setProposalDecision] = reactExports.useState(null);
  const agents = useStore(s => s.agents);
  const installCustom = async (sourceText, pickedSkill) => {
    const src = String(sourceText ?? customSource).trim();
    if (!src) return;
    setCustomBusy(true);
    setCustomErr("");
    setCustomDone(null);
    try {
      const res = await fetch("/api/v1/skills/custom-install", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ source: src, ...(pickedSkill ? { skill: pickedSkill } : {}) })
      });
      const d = await res.json();
      if (d?.chooseSkill && Array.isArray(d.skills)) {
        setCustomChoices({ repository: d.repository, skills: d.skills });
        setCustomErr("");
        return;
      }
      if (!d?.ok) {
        setCustomErr(d?.error || "Could not install custom skill.");
        return;
      }
      setCustomSource("");
      setCustomChoices(null);
      setCustomDone(d);
      proToast(d.alreadyInstalled ? `${d.name} is already installed at the latest revision.` : `Installed ${d.name}. Restart running agents to load it.`, { tone: "ok" });
      onChanged();
      if (typeof onRefresh === "function") onRefresh();
    } catch (e) {
      setCustomErr(e instanceof Error ? e.message : "Could not install custom skill.");
    } finally {
      setCustomBusy(false);
    }
  };
  reactExports.useEffect(() => {
    let active = true;
    getSkillProposals().then(items => { if (active && Array.isArray(items)) setProposals(items); }).catch(e => setError(e.message));
    return () => { active = false; };
  },[]);
  async function resolveProposal({proposal,decision,scope}) {
    setProposalDecision(null); setBusy(proposal.id);
    try {
      await decideSkillProposal(proposal.id,decision,proposal.pin?.commit,scope);
      setProposals(await getSkillProposals());
      onChanged();
    } catch(e) { setError(e.message); } finally { setBusy(null); }
  }
  const [checks, setChecks] = reactExports.useState(null);
  const [checking, setChecking] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const [pending,setPending] = reactExports.useState(null);
  async function check() {
    setChecking(true); setError("");
    try { setChecks(await checkOfficeSkillUpdates()); }
    catch(e) { setError(e.message); }
    finally { setChecking(false); }
  }
  reactExports.useEffect(() => { if (checkOnOpen) void check(); },[checkOnOpen]);
  async function update() {
    const {skill, action} = pending;
    setPending(null); setBusy(skill.path);
    try {
      const result = await action();
      if (!result.ok) throw Error(result.error || "Skill update failed.");
      onChanged(); setChecks(null);
      proToast("Skill saved. Restart agents to load this revision.",{tone:"ok"});
    } catch(e) { setError(e.message); } finally { setBusy(null); }
  }
  function updateActions(skill) {
    const result = checks?.skills.find(r => r.name === skill.name && r.installedVersion === (skill.installedVersion ?? null));
    const publisher = result?.status === "updateAvailable" && result.upstreamCommit && result.upstreamObject && !skill.source?.bundledVariant;
    const bundled = !skill.publisher && skill.installedVersion && skill.version && skill.installedVersion !== skill.version;
    const actions = [];
    const add = (label, action) => actions.push(jsxRuntimeExports.jsx(Btn,{size:"sm", disabled:Boolean(busy),onClick:() => setPending({skill,label,action}),children:label},label));
    if (publisher) {
      if (result.reviewUrl) actions.push(jsxRuntimeExports.jsx("a",{href:result.reviewUrl,target:"_blank",rel:"noreferrer",children:"Review changes"},"review"));
      add("Update",() => applySkillUpstream(skill.name,result.upstreamCommit,result.upstreamObject,skill.installedVersion));
    } else if (bundled || (!skill.installed && skill.url)) {
      add(bundled ? "Update" : "Install shared copy",() => window.cth.skillsInstall(skill.url,skill.name,skill.installedVersion));
    }
    if (skill.publisher?.previousVersion) add("Roll back",() => rollbackSkillUpstream(skill.name,skill.installedVersion));
    return actions;
  }
  const shownLocal = reactExports.useMemo(() => (local ?? []).filter((s) => matches(q, s.name, s.description)), [local, q]);
  const remove2 = async (s) => {
    setRemoveAsk(null);
    setBusy(s.path);
    try {
      const res = await window.cth.skillsUninstall(s.path);
      if (res.ok) {
        proToast(t2("pro.skills.removedToast", { name: s.name }));
        onChanged();
      } else proToast(res.error || t2("pro.skills.removeFailed"), { tone: "bad", ms: 7e3 });
    } catch (e) {
      proToast(e instanceof Error ? e.message : t2("pro.skills.removeFailed"), { tone: "bad" });
    } finally {
      setBusy(null);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Sheet, { onClose, width: 760, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap:"wrap", padding: "12px 14px 12px 18px", borderBottom: "1px solid var(--cth-ink-300)" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { style: { margin: 0, fontSize: 15, fontWeight: 600, color: "var(--cth-ink-900)", whiteSpace: "nowrap" }, children: t2("pro.market.manageSkills") }),
      jsxRuntimeExports.jsx(Btn,{size:"sm",disabled:checking || Boolean(busy),onClick:check,children:checking ? "Checking…" : "Check for updates"}),
      local && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "muted", children: local.length }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SearchBox, { value: q, onChange: setQ, placeholder: t2("pro.skills.search"), style: { flex: 1 } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: onRefresh, children: t2("pro.skills.refresh") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CloseX, { onClick: onClose, title: t2("common.close") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "12px 18px", borderBottom: "1px solid var(--cth-ink-300)", background: "var(--cth-cream-100)", display: "flex", flexDirection: "column", gap: 8 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, fontWeight: 600, color: "var(--cth-ink-900)" }, children: "Install from skills.sh or GitHub" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "https://skills.sh", target: "_blank", rel: "noreferrer", style: { fontSize: 11.5, color: "var(--cth-accent-text)", textDecoration: "underline" }, children: "Browse skills.sh ↗" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => { e.preventDefault(); void installCustom(); }, style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", name: "customSkillUrl", value: customSource, onChange: (e) => { setCustomSource(e.target.value); if (customErr) setCustomErr(""); }, placeholder: "https://skills.sh/owner/repo/skill  or  npx skills add owner/repo --skill name", style: { flex: "1 1 280px", minWidth: 0, height: 30, padding: "0 10px", borderRadius: 6, border: "1px solid var(--cth-ink-300)", background: "var(--cth-paper-100)", color: "var(--cth-ink-900)", fontFamily: "var(--cth-font-mono)", fontSize: 11.5 } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { type: "submit", size: "sm", kind: "primary", disabled: customBusy || !customSource.trim(), children: customBusy ? "Installing…" : "Install skill" })
      ] }),
      customErr && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "alert", style: { fontSize: 11.5, color: "var(--cth-status-blocked)" }, children: customErr }),
      customChoices && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6, padding: "8px 10px", borderRadius: 8, border: "1px solid var(--cth-ink-300)", background: "var(--cth-paper-100)" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 11.5, fontWeight: 600, color: "var(--cth-ink-900)" }, children: `Skills found in ${customChoices.repository} — click one to install:` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: customChoices.skills.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: customBusy, onClick: () => void installCustom(customChoices.repository, item.name), children: item.name }, item.path)) })
      ] }),
      customDone && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "status", style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap", padding: "6px 10px", borderRadius: 8, border: "1px solid var(--cth-ink-300)", background: "var(--cth-paper-100)", fontSize: 12 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--cth-ink-900)" }, children: `Installed ${customDone.name} from ${customDone.repository}.` }),
        customDone.path && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: () => openSkillInIde(customDone.path, onClose), children: "Open in IDE" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { overflow: "auto", padding: 18, display: "flex", flexDirection: "column", gap: 8, minHeight: 0 }, children: local === null ? /* @__PURE__ */ jsxRuntimeExports.jsx(Muted$2, { children: t2("pro.skills.scanning") }) : shownLocal.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Muted$2, { children: local.length === 0 ? t2("pro.skills.none") : t2("pro.skills.noMatch") }) : shownLocal.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      SkillRow,
      {
        name: s.name,
        desc: s.description,
        path: technical ? s.path : void 0,
        chips: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "muted", children: PROVIDER_LABEL$2[s.provider] ?? s.provider }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "outline", children: t2(`pro.caps.scope.${s.scope}`) })
        ] }),
        actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          ...updateActions(s),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "ghost", onClick: () => openSkillInIde(s.path, onClose), children: t2("pro.skills.openFolder") }),
          s.scope === "bundled" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Muted$2, { children: t2("pro.skills.shipsWithApp") }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "ghost", disabled: busy === s.path, onClick: () => setRemoveAsk(s), children: t2("pro.skills.remove") })
        ] })
      },
      s.path
    )) }),
        proposals.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { style:{maxHeight:"30vh",overflow:"auto"}, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { children: "Skill proposals ("+proposals.length+")" }),
          ...proposals.map((proposal) => {
            const proposer = agents.find((agent) => agent.id === proposal.worker)?.name || proposal.worker;
            const reviewUrl = proposal.pin?.reviewUrl;
            const ready = proposal.stage === "ready" && reviewUrl?.startsWith("https://github.com/");
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "8px 10px", borderRadius: 8, border: "1px solid var(--cth-ink-300)", background: "var(--cth-cream-100)", display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: "1 1 220px", minWidth: 0, overflowWrap: "anywhere", fontSize: 12 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: proposal.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { color: "var(--cth-ink-500)" }, children: `${proposer} · Task ${proposal.taskId} · ${proposal.repository}` }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: proposal.reason }),
                ready ? /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: reviewUrl, target: "_blank", rel: "noreferrer", style: { color: "var(--cth-accent-text)", textDecoration: "underline" }, children: `Review publisher revision ${proposal.pin.commit.slice(0, 12)}` })
                  : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { color: "var(--cth-ink-500)" }, children: proposal.stage === "installed" ? proposal.installScope === "agentProject" ? "Installed for the requesting agent and workspace" : "Installed for the Office" : "Awaiting God’s review" }),
                ready && proposal.pin.scripts?.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: `Bundled scripts: ${proposal.pin.scripts.slice(0, 5).join(", ")}${proposal.pin.scripts.length > 5 ? ` and ${proposal.pin.scripts.length - 5} more` : ""}` })
              ] }),
              proposal.stage !== "installed" && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: busy !== null, onClick: () => setProposalDecision({ proposal, decision: "dismiss" }), children: "Dismiss proposal" }),
              ready && proposal.workspace && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "primary", disabled: busy !== null, onClick: () => setProposalDecision({ proposal, decision: "approve", scope: "agentProject" }), children: "Approve for agent" }),
              ready && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: busy !== null, onClick: () => setProposalDecision({ proposal, decision: "approve", scope: "office" }), children: "Approve for Office" })
            ] }, proposal.id);
          })
        ] }),
        proposalDecision && /* @__PURE__ */ jsxRuntimeExports.jsx(ConfirmDialog, {
          title: proposalDecision.decision === "approve" ? `Install ${proposalDecision.proposal.name}?` : `Dismiss ${proposalDecision.proposal.name}?`,
          body: proposalDecision.decision === "approve"
            ? proposalDecision.scope === "office"
              ? `Add revision ${proposalDecision.proposal.pin.commit.slice(0, 12)} to the shared Office inventory. Agents can load it after restart.`
              : `Install revision ${proposalDecision.proposal.pin.commit.slice(0, 12)} for ${proposalDecision.proposal.worker} in ${proposalDecision.proposal.workspace}. The agent can load it after restart.`
            : `Close this skill proposal for task ${proposalDecision.proposal.taskId}.`,
          confirmLabel: proposalDecision.decision === "approve" ? "Install skill" : "Dismiss proposal",
          onClose: () => setProposalDecision(null),
          onConfirm: () => void resolveProposal(proposalDecision)
        }),
    error && jsxRuntimeExports.jsx("p",{role:"alert",children:error}),
    checks && jsxRuntimeExports.jsx("p",{role:"status",children:checks.skills.filter(s => s.status === "updateAvailable").length+" updates available · "+checks.skills.filter(s => s.status === "checkFailed" || s.status === "sourceMissing").length+" unchecked"}),
    pending && jsxRuntimeExports.jsx(ConfirmDialog,{title:pending.label+" · "+pending.skill.name,body:"Agents load the saved revision on their next start.",confirmLabel:pending.label,onConfirm:update,onClose:() => setPending(null)}),
    removeAsk && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ConfirmDialog,
      {
        danger: true,
        title: t2("pro.skills.removeTitle", { name: removeAsk.name }),
        body: t2("pro.skills.removeBody"),
        confirmLabel: t2("pro.skills.remove"),
        onConfirm: () => {
          void remove2(removeAsk);
        },
        onClose: () => setRemoveAsk(null)
      }
    )
  ] });
}
function SkillRow({ name: name2, desc: desc2, path, chips: chips2, actions }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "10px 12px", borderRadius: 10, border: "1px solid var(--cth-ink-300)", background: "var(--cth-cream-100)", display: "flex", flexDirection: "column", gap: 6, minWidth: 0 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { style: { fontWeight: 600, fontSize: 13, color: "var(--cth-ink-900)", flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: name2 }),
      chips2
    ] }),
    desc2 && /* @__PURE__ */ jsxRuntimeExports.jsx("small", { style: { fontSize: 12, color: "var(--cth-ink-700)", lineHeight: 1.45, overflowWrap: "anywhere" }, children: desc2.length > 260 ? `${desc2.slice(0, 260)}…` : desc2 }),
    path && /* @__PURE__ */ jsxRuntimeExports.jsx("code", { style: { fontFamily: "var(--cth-font-mono)", fontSize: 11, color: "var(--cth-ink-500)", overflowWrap: "anywhere" }, children: path }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }, children: actions })
  ] });
}
function Muted$2({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)", lineHeight: 1.45 }, children });
}
function skillAgentTargets(agents) {
  return [...agents.filter((a) => a.isGod === true && !a.archived), ...receiverAgents(agents)];
}
function engineName$1(agent) {
  return providerPreset(resolveProvider(agent?.provider, null, agent)).label.split(" · ")[0].replace(/\s*\(.*\)\s*$/, "");
}
function useConfigOf(given) {
  const own2 = given == null;
  const [read2, setRead] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!own2) return;
    let live2 = true;
    window.cth.getConfig().then((c) => {
      if (live2) setRead(c);
    }).catch(() => void 0);
    let off;
    try {
      off = window.cth.onConfigChanged((c) => {
        if (live2) setRead(c);
      });
    } catch {
      off = void 0;
    }
    return () => {
      live2 = false;
      if (typeof off === "function") off();
    };
  }, [own2]);
  return [own2 ? read2 : given, setRead];
}
function SkillAgentsPicker({ skill, agents, config: given }) {
  const { t: t2 } = useTranslation();
  const [config2, setOwnConfig] = useConfigOf(given);
  const folder = skillFolderOf(skill.path);
  const { scope, foundIn } = skill;
  const targets = reactExports.useMemo(() => {
    const everyone = skillAgentTargets(agents);
    return scope === "project" && foundIn ? everyone.filter((a) => foundIn.includes(a.cwd)) : everyone;
  }, [agents, scope, foundIn]);
  const [pending2, setPending] = reactExports.useState({});
  const [changed2, setChanged] = reactExports.useState([]);
  const [busy, setBusy] = reactExports.useState(null);
  const [failed2, setFailed] = reactExports.useState(null);
  const [atLaunch, setAtLaunch] = reactExports.useState(null);
  const [restarting, setRestarting] = reactExports.useState(null);
  const saved = config2?.agentSkillsOff;
  reactExports.useEffect(() => {
    setPending({});
  }, [saved]);
  const readLaunch = () => {
    const keep = (m) => setAtLaunch(m && typeof m === "object" && Object.values(m).every(Array.isArray) ? m : null);
    if (OFFICE_WINDOW.inOffice) return;
    try {
      window.cth.skillsOffAtLaunch().then(keep).catch(() => void 0);
    } catch {
    }
  };
  reactExports.useEffect(readLaunch, []);
  if (!["opencode", "shared", "antigravity"].includes(skill.provider ?? defaultProvider()) || !isSkillName(folder)) return null;
  const offFor = (id) => pending2[id] ?? skillOffFor(saved, id, folder);
  const set2 = async (agent, mayUse) => {
    setPending((p) => ({ ...p, [agent.id]: !mayUse }));
    setBusy(agent.id);
    setFailed(null);
    try {
      const next = await window.cth.setAgentSkillOff(agent.id, folder, !mayUse);
      if (next && typeof next === "object") setOwnConfig(next);
      setChanged((c) => c.includes(agent.id) ? c : [...c, agent.id]);
      readLaunch();
    } catch {
      setPending((p) => {
        const next = { ...p };
        delete next[agent.id];
        return next;
      });
      setFailed(agent.id);
    } finally {
      setBusy(null);
    }
  };
  const running = (a) => !!a.ptyId && !a.exit && !a.archived;
  const stale = (a) => running(a) && (atLaunch && a.id in atLaunch ? atLaunch[a.id].includes(folder) !== offFor(a.id) : changed2.includes(a.id));
  const restart = async (agent) => {
    setRestarting(agent.id);
    const res = await restartAgentKeepingWork(agent);
    setRestarting(null);
    if (!res.ok) {
      proToast(res.error === AGENT_MOVING ? t2(AGENT_MOVING_LINE, { name: agent.name }) : t2("pro.room.restartFailed"), { tone: "bad", wrap: true });
      return;
    }
    setChanged((c) => c.filter((id) => id !== agent.id));
    readLaunch();
    if (res.fresh) proToast(t2("pro.room.restartedFresh", { name: agent.name }), { tone: "bad" });
    else proToast(t2("pro.room.restartedToast", { name: agent.name }), { tone: "ok" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-skill-agents-picker": folder, style: { display: "flex", flexDirection: "column", gap: 8 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionH, { children: t2("pro.caps.skillAgents.heading") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0, fontSize: 12, color: "var(--cth-ink-500)", lineHeight: 1.45 }, children: t2("pro.caps.skillAgents.lead") }),
    targets.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0, fontSize: 12.5, color: "var(--cth-ink-700)" }, children: t2("pro.caps.skillAgents.noAgents") }),
    targets.map((a) => {
      const can2 = skillsOffSupported(a.provider);
      const off = offFor(a.id);
      const name2 = a.isGod ? `${a.name} · ${t2("pro.agents.orchestrator")}` : a.name;
      const waits = can2 && stale(a);
      const line2 = !can2 ? t2("pro.caps.skillAgents.otherEngine", { engine: engineName$1(a) }) : waits ? t2(off ? "pro.caps.skillAgents.offAfterRestart" : "pro.caps.skillAgents.onAfterRestart", { name: a.name }) : changed2.includes(a.id) ? t2("pro.caps.skillAgents.nextStart", { name: a.name }) : off ? t2("pro.caps.skillAgents.off") : t2("pro.caps.skillAgents.on");
      const body2 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Portrait, { agent: a, size: 26 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, fontWeight: 500, color: "var(--cth-ink-900)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: name2 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-skill-agent-line": a.id, style: { fontSize: 11.5, color: "var(--cth-ink-500)", lineHeight: 1.4 }, children: line2 }),
          failed2 === a.id && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { role: "alert", style: { fontSize: 11.5, color: "var(--cth-status-blocked)", lineHeight: 1.4 }, children: t2("pro.caps.skillAgents.saveFailed") })
        ] }),
        waits && // A button inside the label: clicking it never toggles the tick.
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-skill-agent-restart": a.id, onClick: (e) => e.preventDefault(), style: { flexShrink: 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: restarting !== null, onClick: () => {
          void restart(a);
        }, children: restarting === a.id ? t2("pro.caps.skillAgents.restarting") : t2("pro.caps.skillAgents.restartNow") }) })
      ] });
      const row2 = { display: "flex", alignItems: "center", gap: 10, minHeight: 34, padding: "4px 8px", borderRadius: 8, border: "1px solid var(--cth-ink-300)", background: "var(--cth-cream-100)" };
      if (!can2) return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-skill-agent": a.id, "data-skill-agent-engine": "other", style: row2, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, style: { width: 15, flexShrink: 0 } }),
        body2
      ] }, a.id);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { "data-skill-agent": a.id, style: { ...row2, cursor: busy === a.id ? "progress" : "pointer" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "checkbox",
            checked: !off,
            disabled: busy === a.id,
            onChange: (e) => {
              void set2(a, e.target.checked);
            },
            "aria-label": t2("pro.caps.skillAgents.tick", { name: a.name, skill: skill.name }),
            style: { width: 15, height: 15, margin: 0, flexShrink: 0, accentColor: "var(--cth-accent)", cursor: "inherit" }
          }
        ),
        body2
      ] }, a.id);
    })
  ] });
}
const EMPTY_INSTALLED_QUERY = { q: "", kind: "all", engine: "" };
function installedQueryNarrows(q) {
  return q.q.trim() !== "" || q.kind !== "all" || q.engine !== "";
}
function ranTools(runs2, entries) {
  const ok = new Set(Object.keys(runs2).filter((id) => runs2[id]?.status === "ok"));
  return ok.size === 0 ? [] : entries.filter((e) => ok.has(e.id) && (filterOfKind(e.kind) === "tool" || filterOfKind(e.kind) === "other"));
}
const byName = (a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }) || a.key.localeCompare(b.key);
function installedRows(skills, payload, ran = []) {
  const rows = [];
  for (const s of skills ?? []) {
    rows.push({
      key: `skill:${s.path}`,
      kind: "skill",
      name: s.name,
      engine: s.provider === "shared" ? "any" : s.provider,
      scope: s.scope,
      description: s.description,
      where: s.path,
      also: [],
      from: { type: "skill", skill: s }
    });
  }
  for (const p of payload?.plugins ?? []) {
    rows.push({
      key: p.key,
      kind: "plugin",
      name: p.name,
      engine: p.engine,
      scope: p.scope,
      description: p.description ?? "",
      where: p.where,
      also: [...p.id ? [p.id] : [], ...p.marketplace ? [p.marketplace] : [], ...p.skills, ...p.servers],
      from: { type: "plugin", plugin: p }
    });
  }
  for (const s of payload?.servers ?? []) {
    const own2 = s.appId ? mcpCatalogEntry(s.appId) : void 0;
    rows.push({
      key: s.key,
      kind: "mcp",
      name: s.name,
      engine: s.engine,
      scope: s.scope,
      description: own2?.description ?? "",
      where: s.where,
      also: [...s.appId ? [s.appId] : []],
      from: { type: "server", server: s }
    });
  }
  const tools = /* @__PURE__ */ new Set();
  for (const t2 of payload?.tools ?? []) {
    tools.add(t2.entryId);
    rows.push({ key: t2.key, kind: "tool", name: t2.name, engine: "any", scope: "user", description: "", where: t2.where, also: [t2.command, t2.entryId], from: { type: "tool", tool: t2 } });
  }
  for (const entry of BUILT_IN_ENTRIES.filter(entry => entry.kind === "tool" && !tools.has(entry.id))) {
    tools.add(entry.id);
    rows.push({key:"builtin:"+entry.id, kind:"tool", name:entry.name, engine:"any", scope:"bundled", description:entry.what,
      where:"", also:[entry.id,entry.maker], from:{type:"ran",entry}});
  }
  for (const e of ran) {
    if (tools.has(e.id)) continue;
    rows.push({ key: `ran:${e.id}`, kind: "tool", name: e.name, engine: "any", scope: "user", description: e.what, where: "", also: [e.id, e.maker], from: { type: "ran", entry: e } });
  }
  return rows.sort(byName);
}
function engineLabel(engine, anyWords) {
  return engine === "any" ? anyWords : CATALOG_ENGINE_NAME[engine] ?? engine;
}
function forEngine(row2, engine) {
  return !engine || row2.engine === engine || row2.engine === "any";
}
function installedView(rows, query, engineWords = (id) => CATALOG_ENGINE_NAME[id] ?? id) {
  const pool2 = rows.filter((r6) => forEngine(r6, query.engine) && matches(query.q, r6.name, r6.description, r6.where, engineWords(r6.engine), ...r6.also));
  const counts = { all: pool2.length, mcp: 0, skill: 0, plugin: 0, tool: 0, other: 0 };
  for (const r6 of pool2) counts[r6.kind] += 1;
  return { counts, rows: query.kind === "all" ? pool2 : pool2.filter((r6) => r6.kind === query.kind) };
}
function installedEngineOptions(rows, chosen = "") {
  return ENGINES$1.filter((id) => id !== "any").map((id) => ({ id, label: CATALOG_ENGINE_NAME[id] ?? id, count: rows.reduce((n, r6) => n + (forEngine(r6, id) ? 1 : 0), 0) })).filter((o) => o.count > 0 && rows.some((r6) => r6.engine === o.id) || o.id === chosen);
}
const INSTALLED_KINDS = ["skill", ...CATALOG_FILTERS.filter((f) => f !== "skill" && f !== "other")];
const lower = (s) => s.trim().toLowerCase();
function sameSource(s) {
  return lower(s).replace(/\.git$/, "").replace(/\/+$/, "");
}
function catalogIndex(entries) {
  const idx = { byId: /* @__PURE__ */ new Map(), byPluginId: /* @__PURE__ */ new Map(), byServerRef: /* @__PURE__ */ new Map(), bySource: /* @__PURE__ */ new Map(), byName: /* @__PURE__ */ new Map(), entries };
  const push = (m, k2, e) => {
    const l = m.get(k2);
    if (l) l.push(e);
    else m.set(k2, [e]);
  };
  for (const e of entries) {
    idx.byId.set(e.id, e);
    if (e.install.door === "mcp-local" && e.install.ref && !idx.byServerRef.has(e.install.ref)) idx.byServerRef.set(e.install.ref, e);
    push(idx.bySource, sameSource(e.source), e);
    push(idx.byName, lower(e.name), e);
  }
  return idx;
}
const only = (list2, kinds) => {
  const hits = (list2 ?? []).filter((e) => kinds.includes(filterOfKind(e.kind)));
  return hits.length === 1 ? hits[0] : void 0;
};
function catalogEntryForRow(row2, idx) {
  const f = row2.from;
  if (f.type === "skill") return ["opencode", "shared", "antigravity"].includes(f.skill.provider ?? "") ? catalogEntryForSkill(f.skill, idx.entries) : void 0;
  if (f.type === "tool") return idx.byId.get(f.tool.entryId);
  if (f.type === "ran") return idx.byId.get(f.entry.id);
  if (f.type === "plugin") {
    const p = f.plugin;
    const kinds = ["plugin", "skill"];
    if (p.id) {
      const hit = idx.byPluginId.get(lower(p.id));
      if (hit) return hit;
    }
    const byId2 = idx.byId.get(lower(p.name));
    if (byId2 && kinds.includes(filterOfKind(byId2.kind))) return byId2;
    return (p.source ? only(idx.bySource.get(sameSource(p.source)), kinds) : void 0) ?? only(idx.byName.get(lower(p.name)), kinds);
  }
  const s = f.server;
  if (s.appId) return idx.byServerRef.get(s.appId);
  if (s.agentId) return void 0;
  const notOurs = (e) => !!e && filterOfKind(e.kind) === "mcp" && e.install.door !== "mcp-local";
  const byId = idx.byId.get(lower(s.name));
  if (notOurs(byId)) return byId;
  return only(idx.byName.get(lower(s.name))?.filter(notOurs), ["mcp"]);
}
function useCapOffice() {
  const places = usePlaceOffices();
  const sections = useCloudSections();
  const officeId = places[0]?.officeId ?? null;
  if (!officeId) return null;
  return { officeId, awake: sections.find((s) => s.officeId === officeId)?.view.state === "awake" };
}
const officeRuns = /* @__PURE__ */ new Map();
const runSubs = /* @__PURE__ */ new Set();
let runVersion = 0;
function publishRuns(officeId, next) {
  officeRuns.set(officeId, next);
  runVersion += 1;
  runSubs.forEach((f) => f());
}
function subscribeRuns(cb) {
  runSubs.add(cb);
  return () => {
    runSubs.delete(cb);
  };
}
const EMPTY_RUNS = { running: null, runs: {} };
function useOfficeRuns(officeId) {
  reactExports.useSyncExternalStore(subscribeRuns, () => runVersion, () => runVersion);
  return officeId && officeRuns.get(officeId) || EMPTY_RUNS;
}
async function startOfficeInstall(officeId, entryId) {
  const was = officeRuns.get(officeId) ?? EMPTY_RUNS;
  if (was.running !== null) return null;
  publishRuns(officeId, { running: entryId, runs: { ...was.runs, [entryId]: { status: "running", lines: [] } } });
  let done;
  try {
    done = runFinished(void 0, await window.cth.capabilitiesInstall(entryId, officeId));
  } catch (e) {
    done = runFinished(void 0, null, e instanceof Error ? e.message : "");
  }
  const now2 = officeRuns.get(officeId) ?? EMPTY_RUNS;
  publishRuns(officeId, { running: null, runs: { ...now2.runs, [entryId]: done } });
  return done;
}
const keptPayload = /* @__PURE__ */ new Map();
const keptUnavailable = /* @__PURE__ */ new Map();
function useOfficeCaps(office2, entries) {
  const officeId = office2?.officeId ?? null;
  const awake = !!office2?.awake;
  const sections = useCloudSections();
  const rows = sections.find((s) => s.officeId === officeId)?.agents ?? [];
  const cwds = [...new Set(rows.map((r6) => r6.cwd).filter((c) => typeof c === "string" && c.length > 0))].sort();
  const ids = rows.filter((r6) => !r6.archived).map((r6) => r6.id).sort();
  const key = `${cwds.join("\n")}|${ids.join(",")}`;
  const [gen, setGen] = reactExports.useState(0);
  const [, bump2] = reactExports.useState(0);
  const runs2 = useOfficeRuns(officeId);
  reactExports.useEffect(() => {
    if (!officeId || !awake) return void 0;
    let alive = true;
    const named = cwds.flatMap((c) => {
      try {
        return [cloudPath(officeId, c)];
      } catch {
        return [];
      }
    });
    void Promise.resolve().then(() => window.cth.capabilitiesInstalled({ cwds: named, agentIds: ids }, officeId)).then((raw2) => {
      keptPayload.set(officeId, readInstalledPayload(raw2));
      if (alive) bump2((n) => n + 1);
    }, () => void 0);
    void Promise.resolve().then(() => window.cth.capabilitiesUnavailable(officeId)).then((list2) => {
      keptUnavailable.set(officeId, new Set(Array.isArray(list2) ? list2 : []));
      if (alive) bump2((n) => n + 1);
    }, () => void 0);
    return () => {
      alive = false;
    };
  }, [officeId, awake, key, gen]);
  const payload = officeId ? keptPayload.get(officeId) ?? null : null;
  const unavailable = officeId ? keptUnavailable.get(officeId) ?? null : null;
  const installed = reactExports.useMemo(() => {
    if (!payload || !entries) return null;
    const index2 = catalogIndex(entries);
    const out = /* @__PURE__ */ new Set();
    for (const row2 of installedRows([], payload, ranTools(runs2.runs, entries))) {
      const e = catalogEntryForRow(row2, index2);
      if (e) out.add(e.id);
    }
    for (const [id, run] of Object.entries(runs2.runs)) if (run.status === "ok") out.add(id);
    return out;
  }, [payload, entries, runs2]);
  const reload = reactExports.useCallback(() => setGen((n) => n + 1), []);
  if (!officeId) return null;
  return { officeId, installed, unavailable, unread: payload === null, reload };
}
function officeCapState(entry, caps, builtIn) {
  if (builtIn || inImageOn(entry.install)) return "builtIn";
  if (caps.installed?.has(entry.id)) return "installed";
  if (caps.unavailable?.has(entry.id)) return "unavailable";
  return caps.installed === null ? "unknown" : "notInstalled";
}
function CapabilityWhere({ entry, builtIn, hereInstalled, hereInstall, officeCaps }) {
  const { t: t2 } = useTranslation();
  const office2 = t2(officeNameKey("cloud") ?? "");
  const runs2 = useOfficeRuns(officeCaps.officeId);
  const run = runs2.runs[entry.id];
  const state2 = officeCapState(entry, officeCaps, builtIn);
  const running = run?.status === "running";
  const installInOffice = () => {
    void startOfficeInstall(officeCaps.officeId, entry.id).then((ended) => {
      if (!ended) return;
      if (ended.status === "ok") proToast(t2("pro.catalog.where.cloudDone", { name: entry.name, office: office2 }), { tone: "ok" });
      else proToast(t2("pro.catalog.where.cloudFailed", { office: office2 }), { tone: "bad" });
      officeCaps.reload();
    });
  };
  const here = builtIn ? /* @__PURE__ */ jsxRuntimeExports.jsx(PlaceRow, { place: "here", line: t2("pro.catalog.where.hereBuiltIn"), control: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "ok", children: t2("pro.catalog.builtIn.chip") }) }) : hereInstalled ? /* @__PURE__ */ jsxRuntimeExports.jsx(PlaceRow, { place: "here", line: t2("pro.catalog.where.hereInstalled"), control: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "ok", children: t2("pro.market.installed") }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
    PlaceRow,
    {
      place: "here",
      line: t2(hereInstall ? "pro.catalog.where.hereNot" : "pro.catalog.where.hereByHand"),
      control: hereInstall ? /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "primary", disabled: hereInstall.running || hereInstall.busy, onClick: hereInstall.press, dataAttrs: { "data-install": entry.id, "data-install-place": "here" }, children: hereInstall.running ? t2("pro.market.installing") : t2("pro.market.install") }) : void 0
    }
  );
  let cloud;
  if (state2 === "unavailable") {
    cloud = /* @__PURE__ */ jsxRuntimeExports.jsx(NotYetPlace, { place: "cloud", line: t2("pro.catalog.notInOffice", { office: office2 }) });
  } else if (state2 === "builtIn") {
    cloud = /* @__PURE__ */ jsxRuntimeExports.jsx(PlaceRow, { place: "cloud", line: t2("pro.catalog.inOfficeImage", { office: office2 }), control: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "ok", children: t2("pro.catalog.builtIn.chip") }) });
  } else if (state2 === "installed") {
    cloud = /* @__PURE__ */ jsxRuntimeExports.jsx(PlaceRow, { place: "cloud", line: t2("pro.catalog.where.cloudInstalled", { office: office2 }), control: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "ok", children: t2("pro.market.installed") }) });
  } else if (state2 === "unknown" && !running) {
    cloud = /* @__PURE__ */ jsxRuntimeExports.jsx(PlaceRow, { place: "cloud", dim: true, line: t2("pro.catalog.where.cloudUnread", { office: office2 }) });
  } else {
    const pressable = canPressInstall(entry);
    cloud = /* @__PURE__ */ jsxRuntimeExports.jsx(
      PlaceRow,
      {
        place: "cloud",
        line: t2(pressable ? "pro.catalog.where.cloudNot" : "pro.catalog.where.cloudByHand", { office: office2 }),
        control: pressable ? /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "primary", disabled: running || runs2.running !== null, onClick: installInOffice, dataAttrs: { "data-install": entry.id, "data-install-place": "cloud" }, children: running ? t2("pro.market.installing") : t2("pro.market.install") }) : void 0,
        children: run?.status === "failed" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-office-install-failed": entry.id, style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { role: "alert", style: { padding: "8px 10px", borderRadius: 8, border: "1px solid var(--cth-status-blocked)", background: "var(--cth-status-blocked-tint)", fontSize: 12, lineHeight: 1.45, color: "var(--cth-ink-900)", overflowWrap: "anywhere" }, children: run.error || t2("pro.catalog.where.cloudFailed", { office: office2 }) }),
          run.lines.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(CodeBox, { dataAttrs: { "data-office-install-output": entry.id }, style: { display: "flex", flexDirection: "column-reverse", maxHeight: 160 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: run.lines.join("\n") }) })
        ] })
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-capability-where": entry.id, "data-office-cap": state2, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(WherePart, { title: t2("pro.catalog.where.title"), children: [
    here,
    cloud
  ] }) });
}
const SHEET_WIDTH = 900;
const KIND_TONE$1 = { skill: "accent", mcp: "info", tool: "muted", plugin: "outline", other: "ok" };
const TIER_TONE = { "safe-readonly": "ok", write: "warn", secret: "bad" };
const ENGINE_NAME$1 = CATALOG_ENGINE_NAME;
const PROVIDER_LABEL$1 = { opencode: "OpenCode", antigravity: "Agy" };
function KindChip({ kind }) {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: KIND_TONE$1[filterOfKind(kind)], children: t2(`pro.catalog.kind.${kind}`) });
}
let installs = { running: null, runs: {} };
const subs$1 = /* @__PURE__ */ new Set();
function publish(next) {
  installs = next;
  subs$1.forEach((f) => f());
}
function subscribe$2(cb) {
  subs$1.add(cb);
  return () => {
    subs$1.delete(cb);
  };
}
const read = () => installs;
function useInstalls() {
  return reactExports.useSyncExternalStore(subscribe$2, read, read);
}
async function startInstall(entryId) {
  if (installs.running !== null) return null;
  publish({ running: entryId, runs: { ...installs.runs, [entryId]: { status: "running", lines: [] } } });
  let off;
  try {
    off = window.cth.onCapabilitiesInstallOutput((e) => {
      const run = installs.runs[entryId];
      if (!e || e.entryId !== entryId || !run || run.status !== "running") return;
      publish({ ...installs, runs: { ...installs.runs, [entryId]: runWithLine(run, e.line) } });
    });
  } catch {
  }
  let done;
  try {
    done = runFinished(installs.runs[entryId], await window.cth.capabilitiesInstall(entryId));
  } catch (e) {
    done = runFinished(installs.runs[entryId], null, e instanceof Error ? e.message : "");
  }
  if (typeof off === "function") off();
  publish({ running: null, runs: { ...installs.runs, [entryId]: done } });
  return done;
}
function forgetInstall(entryId) {
  if (!installs.runs[entryId] || installs.running === entryId) return;
  const runs2 = { ...installs.runs };
  delete runs2[entryId];
  publish({ ...installs, runs: runs2 });
}
function installTargets(agents) {
  return [...agents.filter((a) => a.isGod === true && !a.archived), ...receiverAgents(agents)];
}
let lastInstallTo = null;
function queueInstallPrompt(agentId, prompt2) {
  const waiting2 = () => (useStore.getState().messageQueues[agentId] ?? []).some((m) => m.text === prompt2.trim());
  try {
    if (waiting2()) return "already";
    useStore.getState().enqueueMessage(agentId, prompt2, { fromHuman: true });
    return waiting2() ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
async function copyPrompt(prompt2, t2) {
  try {
    const res = await window.cth.copyToClipboard(prompt2);
    if (res.ok) proToast(t2("pro.catalog.promptCopied"), { tone: "ok" });
    else proToast(res.error || t2("pro.catalog.copyFailed"), { tone: "bad" });
  } catch {
    proToast(t2("pro.catalog.copyFailed"), { tone: "bad" });
  }
}
let officeUnavailableAsk = null;
function useOfficeUnavailable() {
  const [ids, setIds] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!OFFICE_WINDOW.inOffice) return void 0;
    let alive = true;
    officeUnavailableAsk ??= Promise.resolve().then(() => window.cth.capabilitiesUnavailable()).then((list2) => new Set(list2), () => {
      officeUnavailableAsk = null;
      return null;
    });
    void officeUnavailableAsk.then((set2) => {
      if (alive) setIds(set2);
    });
    return () => {
      alive = false;
    };
  }, []);
  return ids;
}
function CapabilityDetail({ entry, purposes, config: config2, agents, skills, present, officeCaps, onClose, onInstalled, onUninstalled }) {
  const { t: t2 } = useTranslation();
  const technical = useTechnical();
  const state2 = useInstalls();
  const run = state2.runs[entry.id];
  const running = run?.status === "running";
  const waits = state2.running !== null && state2.running !== entry.id;
  const door2 = entry.install.door;
  const officeUnavailable = useOfficeUnavailable();
  const notInOffice2 = OFFICE_WINDOW.inOffice && !!officeUnavailable?.has(entry.id);
  const inImage = OFFICE_WINDOW.inOffice && inImageOn(entry.install);
  const builtIn = isBuiltIn(entry.id);
  const windowOffice = useWindowOffice();
  const officeName = windowOffice.name || t2(officeNameKey("cloud") ?? "");
  const steps = (OFFICE_WINDOW.inOffice ? stepsOn(entry.install) : entry.install.steps) ?? [];
  const local = door2 === "mcp-local" && entry.install.ref ? mcpCatalogEntry(entry.install.ref) : void 0;
  const localOn = !!local && !!config2 && mcpEnabledFor(local, config2.mcpDefaults, void 0, "");
  const here = installedSkillFor(entry, skills);
  const pressable = canPressInstall(entry) && !(door2 === "mcp-local" && !local) && !notInOffice2 && !inImage && !builtIn;
  const done = run?.status === "ok";
  const showButton = pressable && !here && !localOn && !done;
  const showPrompt = !pressable || run?.status === "failed";
  const offerInstall = showButton && !present;
  const offerPrompt = showPrompt && !present && !inImage && !builtIn;
  const prompt2 = agentInstallPrompt(entry);
  const serverOn = localServerState(entry, config2?.mcpDefaults, config2?.agentMcp, agents.map((a) => a.id)) === "on";
  const uninstallWay = uninstallWayForEntry(entry, here ? { scope: here.scope ?? "user" } : void 0, serverOn);
  const way = inImage || builtIn ? null : uninstallWay ?? (present ? "prompt" : null);
  const switchOff = async () => {
    if (!local || !config2) return "";
    await window.cth.updateConfig({ mcpDefaults: { ...config2.mcpDefaults ?? {}, [local.id]: { enabled: false } } });
    for (const agentId of ownRowsOn(config2.agentMcp, local.id)) await window.cth.setAgentMcp(agentId, local.id, null);
    return null;
  };
  const removeFolder = async () => {
    if (!here) return "";
    const res = await window.cth.skillsUninstall(here.path);
    return res?.ok ? null : res?.error ?? "";
  };
  const install = () => {
    void startInstall(entry.id).then((ended) => {
      if (!ended) return;
      if (ended.status === "ok") {
        proToast(t2("pro.market.installedToast", { name: entry.name }), { tone: "ok" });
        onInstalled();
      } else {
        proToast(t2("pro.market.installFailed", { name: entry.name }), { tone: "bad" });
      }
    });
  };
  const where = !!officeCaps && !OFFICE_WINDOW.inOffice;
  const purposeWords = entry.purposes.map((id) => purposes.find((p) => p.id === id)?.label ?? id);
  const engines = worksWithEvery(entry.worksWith) ? [t2("pro.catalog.engine.every")] : entry.worksWith.map((e) => e === "any" ? t2("pro.catalog.engine.any") : ENGINE_NAME$1[e] ?? e);
  const notChecked = t2("pro.catalog.notChecked");
  const release = [entry.health?.lastRelease, dayOf$2(entry.health?.lastReleaseAt)].filter(Boolean).join(", ");
  const pushed = dayOf$2(entry.health?.lastPushAt);
  const facts2 = [
    { k: t2("pro.catalog.detail.maker"), v: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6, flexWrap: "wrap" }, children: [
      entry.maker,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "muted", children: t2(`pro.catalog.tier.${entry.tier}`) })
    ] }) },
    { k: t2("pro.catalog.detail.kind"), v: t2(`pro.catalog.kind.${entry.kind}`) },
    ...purposeWords.length > 0 ? [{ k: t2("pro.catalog.detail.purposes"), v: purposeWords.join(", ") }] : [],
    ...engines.length > 0 ? [{ k: t2("pro.catalog.detail.worksWith"), v: engines.join(", ") }] : [],
    { k: t2("pro.catalog.detail.signIn"), v: entry.signIn ? t2(`pro.catalog.signIn.${entry.signIn.kind}`) : notChecked },
    ...entry.signIn && entry.signIn.secretNames.length > 0 ? [{ k: t2("pro.catalog.detail.secrets"), v: entry.signIn.secretNames.join(", "), mono: true }] : [],
    ...entry.ships ? [{ k: t2("pro.catalog.detail.ships"), v: t2(`pro.catalog.ships.${entry.ships}`) }] : [],
    { k: t2("pro.catalog.detail.licence"), v: entry.licence ?? notChecked },
    ...entry.health ? [
      ...entry.health.archived ? [{ k: t2("pro.catalog.detail.health"), v: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "warn", children: t2("pro.catalog.archived") }) }] : [],
      ...release ? [{ k: t2("pro.catalog.detail.lastRelease"), v: release }] : [],
      ...pushed ? [{ k: t2("pro.catalog.detail.lastPush"), v: pushed }] : [],
      ...!entry.health.archived && !release && !pushed ? [{ k: t2("pro.catalog.detail.health"), v: notChecked }] : []
    ] : [{ k: t2("pro.catalog.detail.health"), v: notChecked }],
    ...entry.pinned ? [{ k: t2("pro.catalog.detail.pinned"), v: entry.pinned, mono: true }] : [],
    { k: t2("pro.catalog.detail.checkedAt"), v: entry.checkedAt ?? notChecked },
    ...technical ? [{ k: t2("pro.catalog.detail.id"), v: entry.id, mono: true }] : []
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Sheet, { onClose, width: SHEET_WIDTH, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-capability-detail": entry.id, style: { display: "flex", alignItems: "center", gap: 10, padding: "14px 18px", borderBottom: "1px solid var(--cth-ink-300)" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { style: { margin: 0, fontSize: 15, fontWeight: 600, color: "var(--cth-ink-900)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: entry.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: entry.maker })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(KindChip, { kind: entry.kind }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CloseX, { onClick: onClose, title: t2("common.close") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minHeight: 0, overflowY: "auto", display: "grid", gridTemplateColumns: "minmax(0, 1fr) 260px", gap: 24, padding: 18, alignContent: "start" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { minWidth: 0, display: "flex", flexDirection: "column", gap: 10 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0, fontSize: 13, color: "var(--cth-ink-900)", lineHeight: 1.5, overflowWrap: "anywhere" }, children: entry.what }),
        entry.wave === 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "note", "data-not-reviewed": true, style: { padding: "10px 12px", borderRadius: 10, border: "1px solid var(--cth-ink-300)", background: "var(--cth-cream-200)", display: "flex", flexDirection: "column", gap: 3 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { style: { fontSize: 12.5, fontWeight: 600, color: "var(--cth-ink-900)" }, children: t2("pro.catalog.notReviewed") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-700)", lineHeight: 1.45 }, children: t2("pro.catalog.notReviewedLead") })
        ] }),
        where && officeCaps && entry.id !== BROWSER_ENTRY_ID && /* @__PURE__ */ jsxRuntimeExports.jsx(
          CapabilityWhere,
          {
            entry,
            builtIn,
            officeCaps,
            hereInstalled: !!here || localOn || done || !!present,
            hereInstall: offerInstall ? { press: install, running, busy: waits } : null
          }
        ),
        door2 === "mcp-local" && local && config2 && /* @__PURE__ */ jsxRuntimeExports.jsx(WhoGetsIt, { server: local, config: config2, agents }),
        door2 === "mcp-local" && !local && /* @__PURE__ */ jsxRuntimeExports.jsx(Problem$2, { children: t2("pro.catalog.localMissing") }),
        entry.id === BROWSER_ENTRY_ID && /* @__PURE__ */ jsxRuntimeExports.jsx(BrowserPanel, { config: config2, agents }),
        !inImage && !builtIn && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionH, { children: t2("pro.catalog.manualHeading") }),
          entry.install.manual.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Note$4, { children: t2("pro.catalog.manualNone") }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Steps, { dataName: "manual", items: entry.install.manual.map((line2) => ({ text: line2 })) })
        ] }),
        notInOffice2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-not-in-office": entry.id, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Note$4, { children: t2("pro.catalog.notInOffice", { office: officeName }) }),
          entry.install.linuxNone && /* @__PURE__ */ jsxRuntimeExports.jsx(Note$4, { children: entry.install.linuxNone })
        ] }),
        inImage && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-in-office-image": entry.id, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Note$4, { children: t2("pro.catalog.inOfficeImage", { office: officeName }) }) }),
        builtIn && entry.id !== BROWSER_ENTRY_ID && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-builtin-note": entry.id, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Note$4, { children: t2("pro.catalog.builtIn.note") }) }),
        pressable && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionH, { children: t2("pro.market.install") }),
          door2 === "command" && steps.length > 0 && !notInOffice2 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Note$4, { children: OFFICE_WINDOW.inOffice ? t2("pro.catalog.stepsLeadOffice", { office: officeName }) : t2("pro.catalog.stepsLead") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Steps, { dataName: "runs", items: steps.map((step2) => ({ text: step2.label, code: stepLine$1(step2) })) })
          ] }),
          door2 === "skill-folder" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Note$4, { children: t2("pro.catalog.folderLead") }),
            entry.install.url && /* @__PURE__ */ jsxRuntimeExports.jsx(Code, { children: entry.install.url })
          ] }),
          door2 === "mcp-local" && /* @__PURE__ */ jsxRuntimeExports.jsx(Note$4, { children: t2("pro.catalog.localLead") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: [
            offerInstall && !where && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "primary", disabled: running || waits, onClick: install, dataAttrs: { "data-install": entry.id }, children: running ? t2("pro.market.installing") : t2("pro.market.install") }),
            here && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { onClick: () => {
              openSkillInIde(here.path, onClose);
            }, children: t2("pro.market.openFolder") }),
            here && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "ok", children: t2("pro.market.installed") }),
            localOn && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "ok", children: t2("pro.market.on") }),
            (done || present) && !here && !localOn && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "ok", children: t2("pro.market.installed") }),
            offerInstall && !where && waits && /* @__PURE__ */ jsxRuntimeExports.jsx(Note$4, { children: t2("pro.catalog.busyElsewhere") })
          ] })
        ] }),
        run && run.lines.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionH, { children: t2("pro.catalog.outputHeading") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CodeBox, { dataAttrs: { "data-install-output": entry.id }, style: { display: "flex", flexDirection: "column-reverse", maxHeight: 200 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: run.lines.join("\n") }) })
        ] }),
        run?.status === "failed" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Problem$2, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t2("pro.catalog.failed") }),
          run.error && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: run.error })
        ] }),
        offerPrompt && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionH, { children: t2("pro.catalog.promptHeading") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Note$4, { children: pressable ? t2("pro.catalog.promptFailed") : t2("pro.catalog.promptNoDoor") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CodeBox, { dataAttrs: { "data-agent-prompt": entry.id }, style: { maxHeight: 260 }, children: prompt2 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(InstallInAgent, { entryId: entry.id, prompt: prompt2, agents, primary: !offerInstall, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Btn, { size: "sm", onClick: () => {
            void copyPrompt(prompt2, t2);
          }, dataAttrs: { "data-copy-prompt": entry.id }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "copy", size: 13 }),
            t2("pro.catalog.copyPrompt")
          ] }) })
        ] }),
        here && /* @__PURE__ */ jsxRuntimeExports.jsx(SkillAgentsPicker, { skill: here, agents, config: config2 }),
        present && !inImage && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-found-here": entry.id, style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionH, { children: t2("pro.catalog.installedTab.foundHere") }),
          present.details
        ] }),
        way && // Keyed by what would go, so a fresh copy after a reinstall starts
        // a fresh section and not the "uninstalled" line of the last one.
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          UninstallSection,
          {
            id: entry.id,
            way,
            name: entry.name,
            agents,
            folder: here?.path,
            prompt: agentUninstallPrompt({ ...entry, ...here ? { where: here.path } : {} }),
            run: uninstallWay === "skill" ? removeFolder : uninstallWay === "mcp-local" ? switchOff : void 0,
            lead: present ? t2("pro.catalog.installedTab.uninstallLead") : void 0,
            onDone: () => {
              forgetInstall(entry.id);
              onUninstalled?.();
            }
          },
          `${way}:${here?.path ?? ""}`
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { minWidth: 0, display: "flex", flexDirection: "column", gap: 10 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Kv, { rows: facts2 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionH, { children: t2("pro.catalog.detail.source") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("code", { style: { fontFamily: "var(--cth-font-mono)", fontSize: 11.5, color: "var(--cth-ink-500)", overflowWrap: "anywhere" }, children: entry.source }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Btn, { size: "sm", style: { alignSelf: "flex-start" }, onClick: () => {
          void window.cth.openExternal(entry.source);
        }, dataAttrs: { "data-open-source": entry.id }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "external", size: 13 }),
          t2("pro.catalog.openSource")
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { role: "note", "data-discretion": entry.kind, style: { margin: 0, flexShrink: 0, padding: "10px 18px", borderTop: "1px solid var(--cth-ink-300)", fontSize: 11.5, lineHeight: 1.45, color: "var(--cth-ink-500)", overflowWrap: "anywhere" }, children: t2("pro.catalog.discretion", { thing: t2(`pro.catalog.thing.${entry.kind}`) }) })
  ] });
}
function InstallInAgent({ entryId, prompt: prompt2, agents, primary, verb = "install", children }) {
  const { t: t2 } = useTranslation();
  const un2 = verb === "uninstall";
  const targets = reactExports.useMemo(() => installTargets(agents), [agents]);
  const [to, setTo] = reactExports.useState(lastInstallTo);
  const chosen = targets.find((a) => a.id === to) ?? targets[0] ?? null;
  const [said2, setSaid] = reactExports.useState(null);
  const pick2 = (id) => {
    setTo(id);
    lastInstallTo = id;
    setSaid(null);
  };
  const send = () => {
    if (!chosen) return;
    lastInstallTo = chosen.id;
    setSaid({ result: queueInstallPrompt(chosen.id, prompt2), name: chosen.name });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ...un2 ? { "data-uninstall-in-agent": entryId } : { "data-install-in-agent": entryId }, style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1 } }),
      chosen ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SelectBox,
          {
            ariaLabel: t2("pro.catalog.send.agent"),
            value: chosen.id,
            onChange: pick2,
            options: targets.map((a) => ({ value: a.id, label: a.isGod ? `${a.name} · ${t2("pro.agents.orchestrator")}` : a.name })),
            style: { width: "auto", maxWidth: 220, height: 26, fontSize: 12, padding: "0 8px" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Btn, { size: "sm", kind: primary ? "primary" : "default", onClick: send, dataAttrs: un2 ? { "data-send-uninstall": chosen.id } : { "data-send-install": chosen.id }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "send", size: 13 }),
          un2 ? t2("pro.catalog.uninstall.send") : t2("pro.catalog.send.button")
        ] })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Note$4, { children: t2("pro.catalog.send.noAgents") })
    ] }),
    said2 && said2.result !== "failed" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { role: "status", ...un2 ? { "data-uninstall-send-result": said2.result } : { "data-send-result": said2.result }, style: { margin: 0, fontSize: 12, lineHeight: 1.45, color: "var(--cth-ink-700)", overflowWrap: "anywhere" }, children: t2(said2.result === "sent" ? "pro.catalog.send.sent" : "pro.catalog.send.already", { name: said2.name }) }),
    said2?.result === "failed" && /* @__PURE__ */ jsxRuntimeExports.jsx(Problem$2, { dataAttrs: un2 ? { "data-uninstall-send-result": "failed" } : { "data-send-result": "failed" }, children: t2("pro.catalog.send.failed", { name: said2.name }) })
  ] });
}
const ARM_MS$1 = 6e3;
function UninstallSection({ id, way, name: name2, prompt: prompt2, agents, folder, run, onDone, lead }) {
  const { t: t2 } = useTranslation();
  const [armed, setArmed] = reactExports.useState(false);
  const [busy, setBusy] = reactExports.useState(false);
  const [done, setDone] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const [open2, setOpen] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!armed) return;
    const timer2 = window.setTimeout(() => setArmed(false), ARM_MS$1);
    return () => window.clearTimeout(timer2);
  }, [armed]);
  const button = (way === "skill" || way === "mcp-local") && !!run;
  const press2 = async () => {
    if (!run || busy || done) return;
    if (!armed) {
      setArmed(true);
      setError(null);
      return;
    }
    setArmed(false);
    setBusy(true);
    let why;
    try {
      why = await run();
    } catch (e) {
      why = e instanceof Error ? e.message : "";
    }
    setBusy(false);
    if (why === null) {
      setDone(true);
      proToast(t2("pro.catalog.uninstall.doneToast", { name: name2 }), { tone: "ok" });
      onDone?.();
    } else {
      setError(why);
    }
  };
  const showPrompt = way === "prompt" && open2 || way === "skill" && error !== null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-uninstall-section": id, "data-uninstall-way": way, style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionH, { children: t2("pro.catalog.uninstall.heading") }),
    way === "bundled" && /* @__PURE__ */ jsxRuntimeExports.jsx(Note$4, { children: t2("pro.catalog.uninstall.bundled") }),
    way === "skill" && /* @__PURE__ */ jsxRuntimeExports.jsx(Note$4, { children: t2("pro.catalog.uninstall.skillLead") }),
    way === "skill" && folder && /* @__PURE__ */ jsxRuntimeExports.jsx(Code, { children: folder }),
    way === "mcp-local" && /* @__PURE__ */ jsxRuntimeExports.jsx(Note$4, { children: t2("pro.catalog.uninstall.localLead") }),
    way === "prompt" && /* @__PURE__ */ jsxRuntimeExports.jsx(Note$4, { children: lead ?? t2("pro.catalog.uninstall.promptLead") }),
    button && !done && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Btn, { kind: armed ? "danger" : "default", disabled: busy, onClick: () => {
        void press2();
      }, dataAttrs: { "data-uninstall": id, "data-armed": armed ? "true" : void 0 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "trash", size: 13 }),
        busy ? t2("pro.catalog.uninstall.busy") : armed ? t2("pro.catalog.uninstall.confirm") : t2("pro.catalog.uninstall.button")
      ] }),
      armed && /* @__PURE__ */ jsxRuntimeExports.jsx(Note$4, { children: t2("pro.catalog.uninstall.armed") })
    ] }),
    done && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { role: "status", "data-uninstall-result": "ok", style: { margin: 0, fontSize: 12, lineHeight: 1.45, color: "var(--cth-ink-700)", overflowWrap: "anywhere" }, children: t2("pro.catalog.uninstall.done", { name: name2 }) }),
    error !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(Problem$2, { dataAttrs: { "data-uninstall-result": "failed" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t2("pro.catalog.uninstall.failed") }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: error })
    ] }),
    way === "prompt" && !open2 && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", style: { alignSelf: "flex-start" }, onClick: () => setOpen(true), dataAttrs: { "data-show-uninstall-prompt": id }, children: t2("pro.catalog.uninstall.showPrompt") }),
    showPrompt && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      way === "skill" && /* @__PURE__ */ jsxRuntimeExports.jsx(Note$4, { children: t2("pro.catalog.uninstall.promptFailed") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CodeBox, { dataAttrs: { "data-uninstall-prompt": id }, style: { maxHeight: 260 }, children: prompt2 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(InstallInAgent, { verb: "uninstall", entryId: id, prompt: prompt2, agents, primary: false, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Btn, { size: "sm", onClick: () => {
        void copyPrompt(prompt2, t2);
      }, dataAttrs: { "data-copy-uninstall-prompt": id }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "copy", size: 13 }),
        t2("pro.catalog.copyPrompt")
      ] }) })
    ] })
  ] });
}
function WhoGetsIt({ server, config: config2, agents }) {
  const { t: t2 } = useTranslation();
  const floor = mcpEnabledFor(server, config2.mcpDefaults, void 0, "");
  const [busy, setBusy] = reactExports.useState(null);
  const setFloor = (enabled) => {
    setBusy("floor");
    window.cth.updateConfig({ mcpDefaults: { ...config2.mcpDefaults ?? {}, [server.id]: { enabled } } }).catch(() => void 0).finally(() => setBusy(null));
  };
  const setAgent = (agentId, enabled) => {
    setBusy(agentId);
    window.cth.setAgentMcp(agentId, server.id, enabled).catch(() => void 0).finally(() => setBusy(null));
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-who-gets-it": server.id, style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionH, { right: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: TIER_TONE[server.tier], children: t2(`pro.caps.tier.${server.tier}`) }), children: t2("pro.catalog.whoHeading") }),
    server.tier !== "safe-readonly" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0, fontSize: 12, color: "var(--cth-ink-500)", lineHeight: 1.45, padding: 10, borderRadius: 8, border: "1px solid var(--cth-ink-300)", background: "var(--cth-cream-200)" }, children: t2(`pro.caps.tierNote.${server.tier}`) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { flex: 1, display: "flex", flexDirection: "column" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, fontWeight: 500, color: "var(--cth-ink-900)" }, children: t2("pro.caps.workspaceDefault") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 11.5, color: "var(--cth-ink-500)" }, children: t2("pro.caps.workspaceHint") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { opacity: busy === "floor" ? 0.5 : 1 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on: floor, onChange: setFloor, label: t2("pro.caps.workspaceDefault") }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 1, background: "var(--cth-ink-300)" } }),
    agents.map((a) => {
      const supported = providerOf(a) === "opencode" || providerOf(a) === "antigravity";
      const own2 = hasOwnMcpRow(config2.agentMcp, a.id, server.id);
      const on = mcpEnabledFor(server, config2.mcpDefaults, config2.agentMcp, a.id);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-agent-switch": a.id, style: { display: "flex", alignItems: "center", gap: 10, minHeight: 32 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Portrait, { agent: a, size: 26 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, fontWeight: 500, color: "var(--cth-ink-900)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: a.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 11.5, color: "var(--cth-ink-500)" }, children: !supported ? t2("pro.caps.notForEngine", { engine: PROVIDER_LABEL$1[providerOf(a)] ?? providerOf(a) }) : own2 ? t2("pro.caps.ownRow") : t2("pro.caps.followsWorkspace") })
        ] }),
        supported && own2 && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "ghost", disabled: busy === a.id, onClick: () => setAgent(a.id, null), children: t2("pro.caps.useWorkspace") }),
        supported && /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on, onChange: (v2) => setAgent(a.id, v2), label: `${a.name}: ${on ? t2("common.on") : t2("common.off")}` })
      ] }, a.id);
    })
  ] });
}
function BrowserPanel({ config: config2, agents }) {
  const { t: t2 } = useTranslation();
  const inOffice = OFFICE_WINDOW.inOffice;
  const windowOffice = useWindowOffice();
  const officeName = windowOffice.name || t2(officeNameKey("cloud") ?? "");
  const [status, setStatus] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(null);
  const [error, setError] = reactExports.useState("");
  const [opened, setOpened] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (inOffice) return void 0;
    let alive = true;
    const read2 = () => {
      Promise.resolve().then(() => window.cth.browserStatus()).then((s) => {
        if (alive && s) setStatus(s);
      }, () => void 0);
    };
    read2();
    const timer2 = window.setInterval(read2, 1500);
    return () => {
      alive = false;
      window.clearInterval(timer2);
    };
  }, [inOffice]);
  const act2 = (which) => {
    setBusy(which);
    setError("");
    Promise.resolve().then(() => which === "install" ? window.cth.browserInstall() : window.cth.browserOpen()).then((s) => {
      if (!s || s.state === "failed") throw new Error(s?.message || t2("pro.browser.requestFailed", "The browser request failed. Try again."));
      setStatus(s);
      setOpened(s.state === "ready");
    }).catch((err) => {
      setError(err instanceof Error ? err.message : String(err));
      setOpened(false);
    }).finally(() => setBusy(null));
  };
  const setAgent = (agentId, on) => {
    setBusy(agentId);
    setError("");
    Promise.resolve().then(() => window.cth.setAgentBrowser(agentId, on)).then((result) => {
      if (!result || result.ok === false) throw new Error(result?.error || t2("pro.browser.settingFailed", "Could not change browser access."));
    }).catch((err) => setError(err instanceof Error ? err.message : String(err))).finally(() => setBusy(null));
  };
  const state2 = busy === "install" ? "installing" : busy === "open" ? "opening" : error ? "failed" : opened && status?.state === "installed" ? "ready" : status?.state;
  const mb = (n) => Math.round(n / 1e6);
  const chip2 = !status ? null : state2 === "installing" ? { tone: "muted", words: status.progress ? t2("pro.browser.state.installingMb", { done: mb(status.progress.done), total: mb(status.progress.total) }) : t2("pro.browser.state.installing") } : state2 === "installed" ? { tone: "ok", words: t2("pro.browser.state.installed") } : state2 === "ready" ? { tone: "ok", words: t2("pro.browser.state.checked", "Ready") } : state2 === "opening" ? { tone: "muted", words: t2("pro.browser.state.opening") } : state2 === "failed" ? { tone: "warn", words: t2("pro.browser.state.failed") } : state2 === "unsupported" ? { tone: "muted", words: t2("pro.browser.state.unsupported") } : { tone: "muted", words: t2("pro.browser.state.notInstalled") };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-browser-panel": state2 ?? (inOffice ? "office" : "reading"), style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionH, { right: chip2 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: chip2.tone, children: chip2.words }) : void 0, children: t2("pro.browser.heading") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Note$4, { children: t2("pro.browser.managedLead", "Open a dedicated browser window. Agents have separate saved logins for each project.") }),
    inOffice && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-browser-office": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Note$4, { children: t2("pro.browser.notInOffice", { office: officeName }) }) }),
    !inOffice && status?.message && /* @__PURE__ */ jsxRuntimeExports.jsx(Note$4, { children: status.message }),
    !inOffice && error && /* @__PURE__ */ jsxRuntimeExports.jsx(Problem$2, { dataAttrs: { "data-browser-failed": "1" }, children: error }),
    !inOffice && status && state2 !== "unsupported" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: [
      status.driverInstalled === false && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "primary", disabled: state2 === "installing", onClick: () => act2("install"), dataAttrs: { "data-browser-install": "1" }, children: state2 === "installing" ? t2("pro.browser.state.installing") : t2("pro.browser.install") }),
      status.driverInstalled && status.firefoxAvailable && /* @__PURE__ */ jsxRuntimeExports.jsxs(Btn, { kind: "primary", disabled: state2 === "opening", onClick: () => act2("open"), dataAttrs: { "data-browser-open": "1" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "external", size: 13 }),
        t2("pro.browser.open")
      ] })
    ] }),
    !inOffice && agents.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionH, { children: t2("pro.catalog.whoHeading") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Note$4, { children: t2("pro.browser.switchNote") }),
      agents.map((a) => {
        const on = browserOnFor(config2?.agentBrowserOff, a.id) && config2?.agentBrowser?.[a.id] !== false;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-browser-agent": a.id, style: { display: "flex", alignItems: "center", gap: 10, minHeight: 32 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Portrait, { agent: a, size: 26 }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, fontWeight: 500, color: "var(--cth-ink-900)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: a.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 11.5, color: "var(--cth-ink-500)" }, children: on ? t2("pro.browser.agentOn") : t2("pro.browser.agentOff") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { opacity: busy === a.id ? 0.5 : 1 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on, onChange: (v2) => setAgent(a.id, v2), label: `${a.name}: ${on ? t2("common.on") : t2("common.off")}` }) })
        ] }, a.id);
      })
    ] })
  ] });
}
function Steps({ items, dataName }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { "data-steps": dataName, style: { margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }, children: items.map((item, i8) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { style: { display: "flex", gap: 10, alignItems: "flex-start" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, style: {
      flexShrink: 0,
      width: 20,
      height: 20,
      borderRadius: 10,
      display: "grid",
      placeItems: "center",
      border: "1px solid var(--cth-ink-300)",
      background: "var(--cth-cream-100)",
      color: "var(--cth-ink-500)",
      fontSize: 10.5,
      fontFamily: "var(--cth-font-mono)"
    }, children: i8 + 1 }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 4 }, children: [
      item.text && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12.5, color: "var(--cth-ink-900)", lineHeight: 1.5, overflowWrap: "anywhere" }, children: item.text }),
      item.code && /* @__PURE__ */ jsxRuntimeExports.jsx(Code, { children: item.code })
    ] })
  ] }, `${i8}-${item.code ?? item.text ?? ""}`)) });
}
function Code({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("code", { style: { display: "block", padding: "6px 8px", borderRadius: 8, border: "1px solid var(--cth-ink-300)", background: "var(--cth-cream-200)", fontFamily: "var(--cth-font-mono)", fontSize: 11.5, lineHeight: 1.5, color: "var(--cth-ink-900)", overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children });
}
function Note$4({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0, fontSize: 12, color: "var(--cth-ink-500)", lineHeight: 1.45, overflowWrap: "anywhere" }, children });
}
function Problem$2({ children, dataAttrs }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "alert", ...dataAttrs, style: { display: "flex", flexDirection: "column", gap: 3, padding: "8px 10px", borderRadius: 8, border: "1px solid var(--cth-status-blocked)", background: "var(--cth-status-blocked-tint)", fontSize: 12, lineHeight: 1.45, color: "var(--cth-ink-900)", overflowWrap: "anywhere" }, children });
}
const PROVIDER_LABEL = { opencode: "OpenCode", antigravity: "Agy" };
function InstalledSkillDetail({ skill, agents, skillsOff, kind = "skill", onClose, onUninstalled }) {
  const { t: t2 } = useTranslation();
  const ids = new Set(agentsForSkill(skill, agents, skillsOff));
  const using = agents.filter((a) => ids.has(a.id));
  const engine = PROVIDER_LABEL[skill.provider] ?? skill.provider;
  const projects = skill.scope === "project" ? skill.foundIn.filter(Boolean) : [];
  const plugin = kind === "plugin";
  const facts2 = [
    { k: t2("pro.catalog.detail.kind"), v: t2(`pro.catalog.kind.${kind}`) },
    { k: t2("pro.catalog.local.engine"), v: engine },
    { k: t2("pro.catalog.local.where"), v: t2(`pro.caps.scope.${skill.scope}`) },
    ...projects.length > 0 ? [{ k: t2("pro.catalog.local.foundIn"), v: projects.join(", "), mono: true }] : [],
    { k: t2("pro.catalog.local.folder"), v: skill.path, mono: true }
  ];
  const removeFolder = async () => {
    const res = await window.cth.skillsUninstall(skill.path);
    return res?.ok ? null : res?.error ?? "";
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Sheet, { onClose, width: 620, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-installed-skill-detail": skill.path, style: { display: "flex", alignItems: "center", gap: 10, padding: "14px 18px", borderBottom: "1px solid var(--cth-ink-300)" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { style: { margin: 0, fontSize: 15, fontWeight: 600, color: "var(--cth-ink-900)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: skill.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: engine })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: plugin ? "outline" : "accent", children: t2(`pro.catalog.kind.${kind}`) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CloseX, { onClick: onClose, title: t2("common.close") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minHeight: 0, overflowY: "auto", padding: 18, display: "flex", flexDirection: "column", gap: 10 }, children: [
      skill.description ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0, fontSize: 13, color: "var(--cth-ink-900)", lineHeight: 1.5, overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children: skill.description }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Note$3, { children: t2(plugin ? "pro.catalog.installedTab.noDescriptionPlugin" : "pro.catalog.local.noDescription") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Note$3, { children: t2(plugin ? "pro.catalog.installedTab.leadPlugin" : "pro.catalog.local.lead") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Kv, { rows: facts2 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionH, { children: t2("pro.catalog.local.agents") }),
      using.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "outline", children: t2("pro.caps.noAgent") }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-skill-agents": true, style: { display: "flex", flexWrap: "wrap", gap: 6 }, children: using.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { "data-installed-skill-agent": a.id, style: { display: "inline-flex", alignItems: "center", gap: 6, height: 28, padding: "0 9px 0 3px", borderRadius: 8, border: "1px solid var(--cth-ink-300)", background: "var(--cth-cream-100)", fontSize: 12.5, color: "var(--cth-ink-900)" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Portrait, { agent: a, size: 22 }),
        a.name
      ] }, a.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: 6, fontSize: 12 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Btn, { size: "sm", onClick: () => {
        openSkillInIde(skill.path, onClose);
      }, dataAttrs: { "data-reveal-skill": skill.path }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "folder", size: 13 }),
        t2("pro.market.openFolder")
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(SkillAgentsPicker, { skill, agents }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: 6, fontSize: 12 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        UninstallSection,
        {
          id: skill.path,
          way: uninstallWayForSkill(skill),
          name: skill.name,
          agents,
          folder: skill.path,
          prompt: agentUninstallPrompt({ name: skill.name, kind, engine, where: skill.path }),
          run: removeFolder,
          onDone: onUninstalled
        }
      ) })
    ] })
  ] });
}
function Note$3({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0, fontSize: 12, color: "var(--cth-ink-500)", lineHeight: 1.45, overflowWrap: "anywhere" }, children });
}
const KIND_OF = { skill: "skill", mcp: "mcp-server", plugin: "plugin", tool: "tool", other: "app" };
function catalogKindOf(row2) {
  return KIND_OF[row2.kind];
}
async function switchOffAppServer(serverId, config2) {
  await window.cth.updateConfig({ mcpDefaults: { ...config2.mcpDefaults ?? {}, [serverId]: { enabled: false } } });
  for (const agentId of ownRowsOn(config2.agentMcp, serverId)) await window.cth.setAgentMcp(agentId, serverId, null);
  return null;
}
function scopeWords(scope, t2) {
  return t2(`pro.caps.scope.${scope}`);
}
function InstalledFacts({ row: row2, agents }) {
  const { t: t2 } = useTranslation();
  const f = row2.from;
  const engine = engineLabel(row2.engine, t2("pro.catalog.engine.any"));
  const facts2 = [
    { k: t2("pro.catalog.detail.kind"), v: t2(`pro.catalog.kind.${catalogKindOf(row2)}`) },
    { k: t2("pro.catalog.local.engine"), v: engine },
    { k: t2("pro.catalog.local.where"), v: scopeWords(row2.scope, t2) }
  ];
  const lists = [];
  if (f.type === "plugin") {
    const p = f.plugin;
    if (p.project) facts2.push({ k: t2("pro.catalog.installedTab.project"), v: p.project, mono: true });
    if (p.version) facts2.push({ k: t2("pro.catalog.installedTab.version"), v: p.version, mono: true });
    if (p.id) facts2.push({ k: t2("pro.catalog.installedTab.pluginId"), v: p.id, mono: true });
    if (p.marketplace) facts2.push({ k: t2("pro.catalog.installedTab.marketplace"), v: p.marketplace });
    facts2.push({ k: t2("pro.catalog.installedTab.enabled"), v: t2(p.enabled === true ? "pro.catalog.installedTab.yes" : p.enabled === false ? "pro.catalog.installedTab.no" : "pro.catalog.installedTab.notKnown") });
    if (p.installedAt) facts2.push({ k: t2("pro.catalog.installedTab.installedOn"), v: p.installedAt });
    if (p.where) facts2.push({ k: t2("pro.catalog.local.folder"), v: p.where, mono: true });
    if (p.source) facts2.push({ k: t2("pro.catalog.detail.source"), v: p.source, mono: true });
    lists.push({ title: t2("pro.catalog.installedTab.pluginSkills", { count: p.skills.length }), names: p.skills, data: "skills" });
    lists.push({ title: t2("pro.catalog.installedTab.pluginServers", { count: p.servers.length }), names: p.servers, data: "servers" });
  } else if (f.type === "server") {
    const s = f.server;
    if (s.project) facts2.push({ k: t2("pro.catalog.installedTab.project"), v: s.project, mono: true });
    facts2.push({ k: t2("pro.catalog.installedTab.transport"), v: t2(s.transport ? `pro.catalog.installedTab.runs.${s.transport}` : "pro.catalog.installedTab.notKnown") });
    if (s.agentId) facts2.push({ k: t2("pro.catalog.installedTab.agent"), v: agents.find((a) => a.id === s.agentId)?.name ?? s.agentId });
    if (s.where) facts2.push({ k: t2("pro.catalog.installedTab.foundIn"), v: s.where, mono: true });
  } else if (f.type === "tool") {
    facts2.push({ k: t2("pro.catalog.installedTab.command"), v: f.tool.command, mono: true });
    if (f.tool.where) facts2.push({ k: t2("pro.catalog.installedTab.foundAt"), v: f.tool.where, mono: true });
  } else if (f.type === "ran") {
    facts2.push({ k: t2("pro.catalog.installedTab.how"), v: t2("pro.catalog.installedTab.ranHere") });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-installed-facts": row2.key, style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Kv, { rows: facts2 }),
    lists.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-installed-names": l.data, style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SectionH, { children: l.title }),
      l.names.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Note$2, { children: t2("pro.catalog.installedTab.noneListed") }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexWrap: "wrap", gap: 6 }, children: l.names.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "outline", style: { fontFamily: "var(--cth-font-mono)" }, children: n }, n)) })
    ] }, l.data))
  ] });
}
function InstalledItemDetail({ row: row2, agents, config: config2, onClose, onUninstalled }) {
  const { t: t2 } = useTranslation();
  const f = row2.from;
  const kind = catalogKindOf(row2);
  const engine = engineLabel(row2.engine, t2("pro.catalog.engine.any"));
  const plugin = f.type === "plugin" ? f.plugin : null;
  const appServer = f.type === "server" && f.server.appId ? f.server.appId : null;
  const name2 = plugin?.id ?? row2.name;
  const prompt2 = agentUninstallPrompt({
    name: name2,
    kind,
    engine,
    ...plugin?.source ? { source: plugin.source } : {},
    ...row2.where ? { where: row2.where } : {}
  });
  const lead = row2.kind === "plugin" ? "pro.catalog.installedTab.leadPlugin" : row2.kind === "mcp" ? "pro.catalog.installedTab.leadServer" : "pro.catalog.installedTab.leadTool";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Sheet, { onClose, width: 620, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-installed-item-detail": row2.key, style: { display: "flex", alignItems: "center", gap: 10, padding: "14px 18px", borderBottom: "1px solid var(--cth-ink-300)" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { style: { margin: 0, fontSize: 15, fontWeight: 600, color: "var(--cth-ink-900)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: row2.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: engine })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(KindChip, { kind }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CloseX, { onClick: onClose, title: t2("common.close") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minHeight: 0, overflowY: "auto", padding: 18, display: "flex", flexDirection: "column", gap: 10 }, children: [
      row2.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0, fontSize: 13, color: "var(--cth-ink-900)", lineHeight: 1.5, overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children: row2.description }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Note$2, { children: t2(lead) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(InstalledFacts, { row: row2, agents }),
      plugin?.source && // fontSize: the kit's button takes its text size from here.
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: 6, fontSize: 12 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Btn, { size: "sm", onClick: () => {
        void window.cth.openExternal(plugin.source);
      }, dataAttrs: { "data-open-source": row2.key }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "external", size: 13 }),
        t2("pro.catalog.openSource")
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: 6, fontSize: 12 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        UninstallSection,
        {
          id: row2.key,
          way: appServer && config2 ? "mcp-local" : "prompt",
          name: row2.name,
          agents,
          prompt: prompt2,
          lead: t2("pro.catalog.installedTab.uninstallLead"),
          run: appServer && config2 ? () => switchOffAppServer(appServer, config2) : void 0,
          onDone: onUninstalled
        }
      ) })
    ] })
  ] });
}
function Note$2({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0, fontSize: 12, color: "var(--cth-ink-500)", lineHeight: 1.45, overflowWrap: "anywhere" }, children });
}
function useAgentTemplates$1() {
  const [list2, setList] = reactExports.useState(null);
  const [failed2, setFailed] = reactExports.useState(null);
  const alive = reactExports.useRef(true);
  const reload = reactExports.useCallback(() => {
    window.cth.agentTemplates().then((next) => {
      if (alive.current) {
        setList(Array.isArray(next) ? next.filter(isTemplate) : []);
        setFailed(null);
      }
    }).catch((e) => {
      if (alive.current) {
        setList([]);
        setFailed(messageOf(e));
      }
    });
  }, []);
  reactExports.useEffect(() => {
    alive.current = true;
    reload();
    const off = window.cth.onAgentTemplates(reload);
    return () => {
      alive.current = false;
      if (typeof off === "function") off();
    };
  }, [reload]);
  return { list: list2, failed: failed2, reload };
}
function isTemplate(row2) {
  const r6 = row2;
  return !!r6 && typeof r6.id === "string" && r6.id !== "" && typeof r6.name === "string";
}
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#".split("");
const MARKET_PAD = 18;
const HERO_ROWS = [OFFICE_CAST.slice(0, 5), OFFICE_CAST.slice(5, 10), OFFICE_CAST.slice(10)];
const HERO_TILE = { w: 84, h: 88, gap: 10, face: 96 };
function AgentTemplateDetail({ template, busy, problem, canUpdate, onMake, onUpdate, onDownload, onClose }) {
  const { t: t2 } = useTranslation();
  const [read2, setRead] = reactExports.useState({ status: "loading" });
  reactExports.useEffect(() => {
    let alive = true;
    setRead({ status: "loading" });
    Promise.resolve().then(() => window.cth.agentTemplateRead(template.id)).then((r6) => {
      if (alive) setRead(r6 && r6.ok ? { status: "ready", file: r6.file } : { status: "failed", error: r6 && !r6.ok && r6.error || "" });
    }).catch((e) => {
      if (alive) setRead({ status: "failed", error: e instanceof Error ? e.message : "" });
    });
    return () => {
      alive = false;
    };
  }, [template.id]);
  const [provider, setProvider] = reactExports.useState(() => capabilityIntent?.id === template.id ? capabilityIntent.provider : "opencode");
  const face = templateFace(template.character);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Sheet, { onClose, width: 720, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-template-detail": template.id, style: { display: "flex", alignItems: "center", gap: 12, padding: "14px 18px", borderBottom: "1px solid var(--cth-ink-300)" }, children: [
      face ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { width: 44, height: 48, flexShrink: 0, display: "grid", placeItems: "end center", overflow: "hidden" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(SpritePortrait, { character: face, size: 48, agent: { id: `template-${template.id}` } }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, style: { width: 36, height: 36, borderRadius: 10, display: "grid", placeItems: "center", background: "var(--cth-cream-200)", color: "var(--cth-ink-700)", flexShrink: 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "agents", size: 19 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { style: { margin: 0, fontSize: 15, fontWeight: 600, color: "var(--cth-ink-900)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: template.name }),
        template.builtIn && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: t2("pro.agentFile.templates.builtIn") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CloseX, { onClick: onClose, title: t2("common.close") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minHeight: 0, overflowY: "auto", padding: 18, display: "flex", flexDirection: "column", gap: 10 }, children: [
      template.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0, fontSize: 13, color: "var(--cth-ink-900)", lineHeight: 1.5, overflowWrap: "anywhere" }, children: template.description }),
      read2.status === "loading" && /* @__PURE__ */ jsxRuntimeExports.jsx(Note$1, { children: t2("pro.agentTemplates.detail.loading") }),
      read2.status === "failed" && /* @__PURE__ */ jsxRuntimeExports.jsx(Problem$1, { children: read2.error || t2("pro.agentTemplates.readFailed") }),
      read2.status === "ready" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, {children: [
        jsxRuntimeExports.jsx(FileParts, {file:agentFileForProvider(read2.file,provider), editor:jsxRuntimeExports.jsxs("section",{style:{display:"grid",gap:8},children:[
          jsxRuntimeExports.jsx(SectionH,{children:"Role defaults"}),
          jsxRuntimeExports.jsx(SelectBox, {ariaLabel:"Role defaults for engine",value:provider,onChange:setProvider,options:officeEngines,style:{justifySelf:"start"}}),
          jsxRuntimeExports.jsx(RoleEditor,{id:template.id,provider,saved:(message) => proToast(message || "Role defaults saved.",{tone:"ok"})},template.id+provider)
        ]})})
      ]})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", padding: "12px 18px", borderTop: "1px solid var(--cth-ink-300)", fontSize: 12.5 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "primary", onClick: onMake, dataAttrs: { "data-detail-make": template.id }, children: t2("pro.agentTemplates.make") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { disabled: !canUpdate, title: canUpdate ? void 0 : t2("pro.agentTemplates.noAgents"), onClick: onUpdate, dataAttrs: { "data-detail-update": template.id }, children: t2("pro.agentTemplates.update") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "ghost", disabled: busy, onClick: onDownload, dataAttrs: { "data-detail-download": template.id }, children: busy ? t2("pro.agentFile.saving") : t2("pro.agentTemplates.download") }),
      problem && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flexBasis: "100%" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Problem$1, { children: problem }) })
    ] })
  ] });
}
function FileParts({ file: file2, editor }) {
  const { t: t2 } = useTranslation();
  const c = file2.configs ?? {};
  const facts2 = [
    ...c.provider ? [{ k: t2("pro.agentTemplates.detail.engine"), v: ENGINE_NAME[c.provider] ?? c.provider }] : [],
    ...c.model ? [{ k: t2("pro.agentTemplates.detail.model"), v: c.model, mono: true }] : [],
    ...c.isolate ? [{ k: t2("pro.agentTemplates.detail.worktree"), v: t2("pro.agentTemplates.detail.yes") }] : [],
    ...c.tokenLimit ? [{ k: t2("pro.agentTemplates.detail.tokenLimit"), v: `${c.tokenLimit.cap.toLocaleString()}, ${t2(`pro.tokenLimit.period.${c.tokenLimit.period}`)}` }] : [],
    ...c.commandFlags?.length ? [{ k: t2("pro.agentTemplates.detail.flags"), v: c.commandFlags.join(" "), mono: true }] : []
  ];
  const skills = file2.skills ?? { catalog: [], custom: [] };
  const mcp = file2.mcpServers ?? { catalog: [], custom: [] };
  const autos = file2.automations ?? { schedules: [], webhooks: [] };
  const memories = file2.memories ?? {};
  const memoryParts = ["rules", "notes", "handoff"].filter((k2) => (memories[k2] ?? "").trim());
  const named = picksOf$1(file2);
  const catalog = useCatalogById(named.length > 0);
  const picks = catalog.status === "ready" ? resolvePicks(file2, catalog.byId) : catalog.status === "failed" ? resolvePicks(file2, /* @__PURE__ */ new Map()) : [];
  const picksIn = (g) => picks.filter((p) => p.group === g);
  const hasSkills = skills.catalog.length + skills.custom.length + picksIn("skills").length > 0;
  const hasMcp = mcp.catalog.length + mcp.custom.length + picksIn("mcpServers").length > 0;
  const hasAutos = autos.schedules.length + autos.webhooks.length > 0;
  const hasPermissions = !!file2.permissions && file2.permissions.flags.length > 0;
  const anything = !!(c.role || c.goal || facts2.length || c.capabilities?.length || c.connections?.length || hasSkills || hasMcp || named.length || hasAutos || hasPermissions || file2.cardNote?.trim() || memoryParts.length);
  if (!anything) return /* @__PURE__ */ jsxRuntimeExports.jsx(Note$1, { children: t2("pro.agentTemplates.detail.empty") });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-template-parts": true, style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
    c.role && /* @__PURE__ */ jsxRuntimeExports.jsx(Part, { title: t2("pro.agentTemplates.detail.role"), name: "role", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Para, { children: c.role }) }),
    c.goal && /* @__PURE__ */ jsxRuntimeExports.jsx(Part, { title: t2("pro.agentTemplates.detail.goal"), name: "goal", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Para, { children: c.goal }) }),
    facts2.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Kv, { rows: facts2 }),
    !!c.capabilities?.length && /* @__PURE__ */ jsxRuntimeExports.jsx(Part, { title: t2("pro.agentTemplates.detail.goodAt"), name: "capabilities", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Chips, { words: c.capabilities }) }),
    editor,
    hasSkills && (!editor || skills.custom.length || picksIn("skills").length) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Part, { title: t2("pro.agentFile.parts.skills.title"), name: "skills", children: [
      !editor && skills.catalog.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Chips, { words: skills.catalog.map(skillWord) }),
      skills.custom.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Row,
        {
          title: s.name,
          tag: t2("pro.agentTemplates.detail.custom"),
          sub: s.description,
          extra: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "muted", children: t2("pro.agentTemplates.detail.files", { n: s.files.length }) })
        },
        s.name
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsx(PickRows, { picks: picksIn("skills") })
    ] }),
    hasMcp && (!editor || mcp.custom.length || picksIn("mcpServers").length) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Part, { title: t2("pro.agentFile.parts.mcpServers.title"), name: "mcpServers", children: [
      !editor && mcp.catalog.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Chips, { words: mcp.catalog.map((id) => mcpCatalogEntry(id)?.label ?? id) }),
      mcp.custom.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Row,
        {
          title: s.name,
          tag: t2("pro.agentTemplates.detail.custom"),
          sub: s.description,
          code: [s.command, ...s.args].join(" "),
          extra: s.envNames?.length ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chips, { words: s.envNames, mono: true }) : void 0
        },
        s.name
      )),
      /* @__PURE__ */ jsxRuntimeExports.jsx(PickRows, { picks: picksIn("mcpServers") })
    ] }),
    picksIn("plugins").length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Part, { title: t2("pro.agentFile.card.groupPlugins"), name: "plugins", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PickRows, { picks: picksIn("plugins") }) }),
    picksIn("tools").length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Part, { title: t2("pro.agentFile.card.groupTools"), name: "tools", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PickRows, { picks: picksIn("tools") }) }),
    picksIn("unlisted").length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Part, { title: t2("pro.agentFile.card.groupUnlisted"), name: "unlisted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(PickRows, { picks: picksIn("unlisted") }) }),
    named.length > 0 && catalog.status === "loading" && /* @__PURE__ */ jsxRuntimeExports.jsx(Note$1, { children: t2("pro.agentTemplates.detail.picksLoading") }),
    picks.some((p) => p.entry) && /* @__PURE__ */ jsxRuntimeExports.jsx(Note$1, { children: t2("pro.agentTemplates.detail.picksNote") }),
    !!c.connections?.length && /* @__PURE__ */ jsxRuntimeExports.jsxs(Part, { title: t2("pro.agentTemplates.detail.connections"), name: "connections", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Chips, { words: c.connections }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Note$1, { children: t2("pro.agentTemplates.detail.connectionsNote") })
    ] }),
    hasAutos && /* @__PURE__ */ jsxRuntimeExports.jsxs(Part, { title: t2("pro.agentFile.parts.automations.title"), name: "automations", children: [
      autos.schedules.map((s, i8) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Row,
        {
          title: s.label,
          tag: t2("pro.agentTemplates.detail.schedule"),
          sub: s.weekly ? formatWeekly(s.weekly) : t2("pro.autos.every", { interval: fmtInterval(s.intervalMs) })
        },
        `s${i8}`
      )),
      autos.webhooks.map((w2, i8) => /* @__PURE__ */ jsxRuntimeExports.jsx(Row, { title: w2.name, tag: t2("pro.agentTemplates.detail.webhook"), sub: w2.description }, `w${i8}`))
    ] }),
    hasPermissions && file2.permissions && /* @__PURE__ */ jsxRuntimeExports.jsxs(Part, { title: t2("pro.agentFile.parts.permissions.title"), name: "permissions", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Kv, { rows: [
        { k: t2("pro.agentTemplates.detail.engine"), v: ENGINE_NAME[file2.permissions.provider] ?? file2.permissions.provider },
        { k: t2("pro.agentTemplates.detail.flags"), v: file2.permissions.flags.join(" "), mono: true }
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Note$1, { children: t2("pro.agentTemplates.detail.permissionsNote") })
    ] }),
    !!file2.cardNote?.trim() && /* @__PURE__ */ jsxRuntimeExports.jsx(Part, { title: t2("pro.agentFile.parts.cardNotes.title"), name: "cardNotes", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Para, { children: file2.cardNote }) }),
    memoryParts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Part, { title: t2("pro.agentFile.parts.memories.title"), name: "memories", children: memoryParts.map((k2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, fontWeight: 600, color: "var(--cth-ink-700)" }, children: t2(`pro.agentTemplates.detail.${k2}`) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CodeBox, { style: { maxHeight: 160 }, children: memories[k2] })
    ] }, k2)) })
  ] });
}
function Part({ title, name: name2, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-template-part": name2, style: { display: "flex", flexDirection: "column", gap: 6, minWidth: 0 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SectionH, { children: title }),
    children
  ] });
}
function Para({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0, fontSize: 12.5, color: "var(--cth-ink-900)", lineHeight: 1.5, overflowWrap: "anywhere", whiteSpace: "pre-wrap" }, children });
}
function Chips({ words: words2, mono: mono2 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", gap: 4, flexWrap: "wrap" }, children: words2.map((w2, i8) => /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "muted", style: mono2 ? { fontFamily: "var(--cth-font-mono)" } : void 0, children: w2 }, `${i8}-${w2}`)) });
}
function Row({ title, tag, sub, code, extra, pick: pick2 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-template-pick": pick2, style: { padding: "8px 10px", borderRadius: 8, border: "1px solid var(--cth-ink-300)", background: "var(--cth-cream-100)", display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "flex", alignItems: "center", gap: 6, minWidth: 0 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { style: { flex: 1, minWidth: 0, fontSize: 12.5, fontWeight: 600, color: "var(--cth-ink-900)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "outline", children: tag })
    ] }),
    sub && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-700)", lineHeight: 1.45, overflowWrap: "anywhere" }, children: sub }),
    code && /* @__PURE__ */ jsxRuntimeExports.jsx("code", { style: { fontFamily: "var(--cth-font-mono)", fontSize: 11.5, color: "var(--cth-ink-700)", overflowWrap: "anywhere" }, children: code }),
    extra && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { display: "flex", flexWrap: "wrap", gap: 4 }, children: extra })
  ] });
}
function PickRows({ picks }) {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: picks.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    Row,
    {
      pick: p.id,
      title: p.name,
      tag: p.entry ? p.entry.maker : t2("pro.agentFile.card.pickUnlisted"),
      sub: p.why,
      extra: p.entry?.wave === 3 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "muted", children: t2("pro.agentFile.card.pickUnreviewed") }) : void 0
    },
    p.key
  )) });
}
function Note$1({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0, fontSize: 12, color: "var(--cth-ink-500)", lineHeight: 1.45, overflowWrap: "anywhere" }, children });
}
function Problem$1({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "alert", style: { padding: "8px 10px", borderRadius: 8, border: "1px solid var(--cth-status-blocked)", background: "var(--cth-status-blocked-tint)", fontSize: 12, lineHeight: 1.45, color: "var(--cth-ink-900)", overflowWrap: "anywhere" }, children });
}
const CANCELLED = "cancelled";
const messageOf = (e) => e instanceof Error ? e.message : "";
function makeAgentFrom(template) {
  openAgentSheet({ mode: "add", templateId: template.id });
}
function updateAgentWith(template, agentId) {
  openAgentFileUpdate(agentId, template.id);
}
function splitTemplates(list2) {
  const byName2 = (a, b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id);
  return { shipped: list2.filter((x) => x.builtIn).sort(byName2), own: list2.filter((x) => !x.builtIn).sort(byName2) };
}
function templateFileText(file2) {
  return `${JSON.stringify(file2, null, 2)}
`;
}
function updatableAgents(agents) {
  return agents.filter((a) => !a.isGod && !a.isAssistant);
}
function AgentTemplatesTab({ templates, agents }) {
  const { t: t2 } = useTranslation();
  const { list: list2, failed: failed2, reload } = templates;
  const [busy, setBusy] = reactExports.useState(null);
  const [problem, setProblem] = reactExports.useState(null);
  const [pick2, setPick] = reactExports.useState(null);
  const [opened, setOpened] = reactExports.useState(() => capabilityIntent ? {id:capabilityIntent.id} : null);
  reactExports.useEffect(() => clearCapabilityIntent, []);
  const [q, setQ] = reactExports.useState("");
  const targets = updatableAgents(agents);
  const download = async (template) => {
    setBusy(template.id);
    setProblem(null);
    try {
      const opened2 = await window.cth.agentTemplateRead(template.id);
      if (!opened2.ok) {
        setProblem({ id: template.id, text: opened2.error || t2("pro.agentTemplates.readFailed") });
        return;
      }
      const res = await window.cth.agentFileSave(templateFileText(opened2.file), agentFileName(opened2.file.name));
      if (res.ok) proToast(t2("pro.agentFile.saved"), { tone: "ok" });
      else if (res.error !== CANCELLED) setProblem({ id: template.id, text: res.error || t2("pro.agentFile.saveFailed") });
    } catch (e) {
      setProblem({ id: template.id, text: messageOf(e) || t2("pro.agentFile.saveFailed") });
    } finally {
      setBusy(null);
    }
  };
  const make = (template) => makeAgentFrom(template);
  const update = (template, agentId) => {
    setPick(null);
    updateAgentWith(template, agentId);
  };
  const all = splitTemplates(list2 ?? []);
  const shipped = all.shipped.filter((x) => templateMatches(x, q));
  const own2 = all.own.filter((x) => templateMatches(x, q));
  const total = all.shipped.length + all.own.length;
  const card2 = (template) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    TemplateCard,
    {
      template,
      busy: busy === template.id,
      problem: problem?.id === template.id ? problem.text : null,
      canUpdate: targets.length > 0,
      onOpen: () => setOpened(template),
      onDownload: () => {
        void download(template);
      },
      onMake: () => make(template),
      onUpdate: () => setPick(template)
    },
    template.id
  );
  const shown2 = opened && (list2 ?? []).find((x) => x.id === opened.id);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-agent-templates-tab": true, style: { flex: 1, minHeight: 0, overflow: "auto", padding: 18, display: "flex", flexDirection: "column" }, children: [
    list2 === null ? /* @__PURE__ */ jsxRuntimeExports.jsx(Muted$1, { children: t2("pro.agentFile.templates.loading") }) : failed2 !== null ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start", maxWidth: 520 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Problem, { children: failed2 || t2("pro.agentFile.templates.loadFailed") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: reload, children: t2("pro.catalog.retry") })
    ] }) : list2.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      SetupEmpty,
      {
        icon: "agents",
        title: t2("pro.agentTemplates.empty.title"),
        lead: t2("pro.agentTemplates.empty.lead"),
        steps: [t2("pro.agentTemplates.empty.s1"), t2("pro.agentTemplates.empty.s2"), t2("pro.agentTemplates.empty.s3")]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 18, minWidth: 0, width: "100%" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Muted$1, { children: t2("pro.agentTemplates.lead") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-template-search": true, style: { display: "flex", alignItems: "center", gap: 10 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SearchBox, { value: q, onChange: setQ, placeholder: t2("pro.agentTemplates.search"), style: { flex: 1, height: 34 } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-template-shown": true, style: { fontSize: 12, color: "var(--cth-ink-500)", fontFamily: "var(--cth-font-mono)", whiteSpace: "nowrap" }, children: t2("pro.agentTemplates.shown", { shown: shipped.length + own2.length, total }) })
      ] }),
      shipped.length + own2.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Muted$1, { children: t2("pro.agentTemplates.noMatch", { q: q.trim() }) }),
      shipped.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Section$1, { title: t2("pro.agentTemplates.shipped"), n: shipped.length, children: shipped.map(card2) }),
      own2.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Section$1, { title: t2("pro.agentFile.templates.heading"), n: own2.length, children: own2.map(card2) })
    ] }),
    shown2 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      AgentTemplateDetail,
      {
        template: shown2,
        busy: busy === shown2.id,
        problem: problem?.id === shown2.id ? problem.text : null,
        canUpdate: targets.length > 0,
        onMake: () => {
          setOpened(null);
          make(shown2);
        },
        onUpdate: () => {
          setOpened(null);
          setPick(shown2);
        },
        onDownload: () => {
          void download(shown2);
        },
        onClose: () => setOpened(null)
      }
    ),
    pick2 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Sheet, { onClose: () => setPick(null), width: 440, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, padding: "14px 18px", borderBottom: "1px solid var(--cth-ink-300)" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { style: { margin: 0, fontSize: 15, fontWeight: 600, color: "var(--cth-ink-900)" }, children: t2("pro.agentTemplates.pickTitle") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)", lineHeight: 1.4, overflowWrap: "anywhere" }, children: t2("pro.agentTemplates.pickSub", { name: pick2.name }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CloseX, { onClick: () => setPick(null), title: t2("common.close") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1, minHeight: 0, overflowY: "auto", padding: 18, display: "flex", flexDirection: "column", gap: 4 }, children: targets.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", "data-update-agent": a.id, onClick: () => update(pick2, a.id), style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        width: "100%",
        height: 36,
        padding: "0 9px 0 5px",
        borderRadius: 10,
        cursor: "pointer",
        font: "inherit",
        fontSize: 12.5,
        fontWeight: 500,
        textAlign: "start",
        border: "1px solid var(--cth-ink-300)",
        background: "var(--cth-cream-100)",
        color: "var(--cth-ink-900)"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Portrait, { agent: a, size: 24 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: a.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "arrowRight", size: 14 })
      ] }, a.id)) })
    ] })
  ] });
}
function partWord$1(t2, part) {
  return AGENT_FILE_ALL_PARTS.includes(part) ? t2(`pro.agentFile.parts.${part}.title`) : part;
}
function TemplateCard({ template, busy, problem, canUpdate, onOpen, onDownload, onMake, onUpdate }) {
  const { t: t2 } = useTranslation();
  const face = templateFace(template.character);
  const about = template.description || template.role;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card$3,
    {
      onOpen,
      ariaLabel: template.name,
      dataAttrs: { "data-template": template.id },
      style: { padding: "12px 14px", borderRadius: 10, background: "var(--cth-cream-100)", gap: 8 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10 }, children: [
          face ? /* @__PURE__ */ jsxRuntimeExports.jsx(SpritePortrait, { character: face, size: 40, agent: { id: `template-${template.id}` } }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, style: { width: 30, height: 30, borderRadius: 9, display: "grid", placeItems: "center", background: "var(--cth-cream-200)", color: "var(--cth-ink-700)", flexShrink: 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "agents", size: 17 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { style: { fontWeight: 600, fontSize: 13, color: "var(--cth-ink-900)", flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: template.name }),
          template.builtIn && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "muted", children: t2("pro.agentFile.templates.builtIn") })
        ] }),
        about && /* @__PURE__ */ jsxRuntimeExports.jsx("small", { title: about, style: { fontSize: 12, color: "var(--cth-ink-700)", lineHeight: 1.45, overflowWrap: "anywhere", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }, children: about }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", gap: 4, flexWrap: "wrap" }, children: (template.parts ?? []).map((part) => /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { children: partWord$1(t2, part) }, part)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-template-actions": true, onClick: (e) => e.stopPropagation(), style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", marginTop: "auto", fontSize: 12 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "primary", onClick: onMake, dataAttrs: { "data-template-make": template.id }, children: t2("pro.agentTemplates.make") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: !canUpdate, title: canUpdate ? void 0 : t2("pro.agentTemplates.noAgents"), onClick: onUpdate, dataAttrs: { "data-template-update": template.id }, children: t2("pro.agentTemplates.update") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "ghost", disabled: busy, onClick: onDownload, dataAttrs: { "data-template-download": template.id }, children: busy ? t2("pro.agentFile.saving") : t2("pro.agentTemplates.download") })
        ] }),
        problem && /* @__PURE__ */ jsxRuntimeExports.jsx(Problem, { children: problem })
      ]
    }
  );
}
function Section$1({ title, n, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { style: { minWidth: 0 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { style: { margin: "0 0 10px", fontSize: 13, fontWeight: 600, color: "var(--cth-ink-900)", display: "flex", alignItems: "center", gap: 8 }, children: [
      title,
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--cth-ink-500)", fontWeight: 500, fontSize: 12, fontFamily: "var(--cth-font-mono)" }, children: n })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "grid", gap: 8, gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))" }, children })
  ] });
}
function CapabilitiesScreen({ config: config2, viewRequest, onReady }) {
  const { t: t2 } = useTranslation();
  const agents = useStore((s) => s.agents);
  const [view2, setView] = reactExports.useState(() => viewRequest?.view ?? (capabilityIntent ? "templates" : "market"));
  reactExports.useLayoutEffect(() => {
    if (viewRequest) setView(viewRequest.view);
  }, [viewRequest]);
  const [query, setQuery] = reactExports.useState(EMPTY_QUERY);
  const diagnosticsId = reactExports.useId();
  const findSkill = (name) => {
    setQuery({ ...EMPTY_QUERY, q: name });
    setView("market");
  };
  const [openId, setOpenId] = reactExports.useState(null);
  const [skillPath, setSkillPath] = reactExports.useState(null);
  const [itemKey, setItemKey] = reactExports.useState(null);
  const [managing, setManaging] = reactExports.useState(false);
  const [gen, setGen] = reactExports.useState(0);
  const [installedQuery, setInstalledQuery] = reactExports.useState(EMPTY_INSTALLED_QUERY);
  const catalog = useCatalog();
  const skills = useLocalSkills(gen);
  const installed = useInstalledScan(agents, gen, config2);
  const templates = useAgentTemplates$1();
  const ready = view2 === "market" ? catalog.state.status !== "loading" :
    view2 === "installed" ? installed.payload !== null && skills !== null :
    templates.list !== null;
  reactExports.useLayoutEffect(() => {
    if (ready) onReady?.();
  }, [ready, onReady]);
  const rescan = reactExports.useCallback(() => setGen((g) => g + 1), []);
  const refreshSkills = () => {
    invalidateSkillInventory();
    rescan();
  };
  useFreshWhileOpen(view2 === "installed", rescan);
  const payload = catalog.state.status === "ready" ? catalog.state.payload : null;
  const opened = openId && payload ? payload.entries.find((e) => e.id === openId) : void 0;
  reactExports.useEffect(() => {
    if (openId && payload && !opened) setOpenId(null);
  }, [openId, payload, opened]);
  const openSkill = skillPath && skills ? skills.find((s) => s.path === skillPath) : void 0;
  reactExports.useEffect(() => {
    if (skillPath && skills && !openSkill) setSkillPath(null);
  }, [skillPath, skills, openSkill]);
  const installs2 = useInstalls();
  const ran = reactExports.useMemo(() => ranTools(installs2.runs, payload?.entries ?? []), [installs2.runs, payload]);
  const rows = reactExports.useMemo(() => installedRows(skills, installed.payload, ran), [skills, installed.payload, ran]);
  const index2 = reactExports.useMemo(() => payload ? catalogIndex(payload.entries) : null, [payload]);
  const foundByEntry = reactExports.useMemo(() => {
    const out = /* @__PURE__ */ new Map();
    if (!index2) return out;
    for (const row2 of rows) {
      if (row2.from.type === "skill" || row2.from.type === "server" && row2.from.server.appId) continue;
      const entry = catalogEntryForRow(row2, index2);
      if (entry && !out.has(entry.id)) out.set(entry.id, row2);
    }
    return out;
  }, [rows, index2]);
  const presentIds = reactExports.useMemo(() => new Set(foundByEntry.keys()), [foundByEntry]);
  const listed2 = reactExports.useMemo(() => index2 ? rows.map((r6) => {
    if (r6.description) return r6;
    const e = catalogEntryForRow(r6, index2);
    return e ? { ...r6, description: e.what } : r6;
  }) : rows, [rows, index2]);
  const foundRow = opened ? foundByEntry.get(opened.id) : void 0;
  const present = foundRow ? { details: /* @__PURE__ */ jsxRuntimeExports.jsx(InstalledFacts, { row: foundRow, agents }) } : null;
  const openItem = itemKey ? listed2.find((r6) => r6.key === itemKey) : void 0;
  reactExports.useEffect(() => {
    if (itemKey && installed.payload && !openItem) setItemKey(null);
  }, [itemKey, installed.payload, openItem]);
  const openInstalled = (row2) => {
    const entry = index2 ? catalogEntryForRow(row2, index2) : void 0;
    if (entry) setOpenId(entry.id);
    else if (row2.from.type === "skill") setSkillPath(row2.from.skill.path);
    else setItemKey(row2.key);
  };
  const ready2 = skills !== null && installed.payload !== null;
  const capOffice = useCapOffice();
  const officeCaps = useOfficeCaps(capOffice, payload?.entries ?? null);
  const inCloud = reactExports.useMemo(() => officeCaps ? (e) => {
    const st2 = officeCapState(e, officeCaps, isBuiltIn(e.id));
    return st2 === "installed" || st2 === "builtIn";
  } : null, [officeCaps]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Bar$1, { title: t2("pro.caps.title"), sub: t2("pro.caps.sub") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Tabs,
      {
        value: view2,
        ariaLabel: t2("pro.market.tabsLabel"),
        dataAttrs: { "data-capabilities-tabs": true },
        onChange: setView,
        tabs: [
          { value: "market", label: t2("pro.market.tab.market") },
          { value: "installed", label: t2("pro.market.tab.installed"), count: ready2 ? rows.length : void 0 },
          { value: "templates", label: t2("pro.catalog.tab.templates"), count: templates.list?.length },
          {
            value: "diagnostics",
            label: t2("pro.catalog.tab.diagnostics"),
            dataAttrs: { id: `${diagnosticsId}-tab`, "aria-controls": view2 === "diagnostics" ? diagnosticsId : void 0 }
          }
        ]
      }
    ),
    view2 === "market" && /* @__PURE__ */ jsxRuntimeExports.jsx(
      Marketplace,
      {
        state: catalog.state,
        onRetry: catalog.retry,
        query,
        onQuery: setQuery,
        onOpen: setOpenId,
        shippedTemplates: splitTemplates(templates.list ?? []).shipped.length,
        onTemplates: () => setView("templates"),
        skills: skills ?? [],
        presentIds,
        config: config2,
        agents,
        inCloud
      }
    ),
    view2 === "installed" && /* @__PURE__ */ jsxRuntimeExports.jsx(
      Installed,
      {
        rows: ready2 ? listed2 : null,
        reading: installed.reading,
        query: installedQuery,
        onQuery: setInstalledQuery,
        agents,
        config: config2,
        onOpen: openInstalled,
        onRefresh: refreshSkills,
        onManage: (check) => setManaging(check === true ? "updates" : "skills"),
        onGoMarket: () => setView("market")
      }
    ),
    view2 === "templates" && /* @__PURE__ */ jsxRuntimeExports.jsx(AgentTemplatesTab, { templates, agents }),
    view2 === "diagnostics" && jsxRuntimeExports.jsx(CapabilityDiagnostics, {
      agents, roles: templates.list ?? [], onFindSkill: findSkill, panelId: diagnosticsId
    }),
    opened && payload && /* @__PURE__ */ jsxRuntimeExports.jsx(
      CapabilityDetail,
      {
        entry: opened,
        purposes: payload.purposes,
        config: config2,
        agents,
        skills: skills ?? [],
        present,
        officeCaps,
        onClose: () => setOpenId(null),
        onInstalled: rescan,
        onUninstalled: rescan
      }
    ),
    openSkill && /* @__PURE__ */ jsxRuntimeExports.jsx(
      InstalledSkillDetail,
      {
        skill: openSkill,
        agents,
        skillsOff: config2?.agentSkillsOff,
        kind: "skill",
        onClose: () => setSkillPath(null),
        onUninstalled: rescan
      }
    ),
    openItem && /* @__PURE__ */ jsxRuntimeExports.jsx(InstalledItemDetail, { row: openItem, agents, config: config2, onClose: () => setItemKey(null), onUninstalled: rescan }),
    managing && /* @__PURE__ */ jsxRuntimeExports.jsx(SkillsSheet, { checkOnOpen:managing === "updates", local:skills, onClose: () => setManaging(false), onChanged: rescan, onRefresh: refreshSkills })
  ] });
}
function Marketplace({ state: state2, onRetry, query, onQuery, onOpen, shippedTemplates, onTemplates, skills, presentIds, config: config2, agents, inCloud }) {
  const { t: t2 } = useTranslation();
  const technical = useTechnical();
  const scroller = reactExports.useRef(null);
  const content = reactExports.useRef(null);
  const bar = reactExports.useRef(null);
  const list2 = reactExports.useRef(null);
  const payload = state2.status === "ready" ? state2.payload : null;
  const total = payload?.entries.length ?? 0;
  const sorted = reactExports.useMemo(() => payload ? sortedCatalog(payload.entries) : [], [payload]);
  const purposes = reactExports.useMemo(() => payload ? purposeOptions(payload.purposes, payload.entries) : [], [payload]);
  const engines = reactExports.useMemo(() => payload ? engineOptions(payload.entries) : [], [payload]);
  const asked2 = reactExports.useDeferredValue(query);
  const featuredIds = reactExports.useMemo(() => featuredIdsOf(payload), [payload]);
  const view2 = reactExports.useMemo(() => catalogView(sorted, asked2, featuredIds), [sorted, asked2, featuredIds]);
  const [columns, setColumns] = reactExports.useState(DEFAULT_COLUMNS);
  const layout = reactExports.useMemo(() => layoutRows(view2.sections, columns), [view2.sections, columns]);
  const hasList = view2.shown > 0;
  const range = useRowWindow(scroller, content, list2, layout, setColumns);
  const featured = reactExports.useMemo(() => payload ? featuredSection(payload.entries, featuredIds) : [], [payload, featuredIds]);
  const showFeatured = featured.length > 0 && !queryNarrows(asked2);
  const builtIn = reactExports.useMemo(() => payload ? builtInSection(payload.entries) : [], [payload]);
  const showBuiltIn = builtIn.length > 0 && !queryNarrows(asked2);
  const agentIds = reactExports.useMemo(() => agents.map((a) => a.id), [agents]);
  const card2 = (e, place = "list") => /* @__PURE__ */ jsxRuntimeExports.jsx(
    EntryCard,
    {
      entry: e,
      onOpen,
      place,
      on: localServerState(e, config2?.mcpDefaults, config2?.agentMcp, agentIds) === "on",
      here: !!installedSkillFor(e, skills),
      found: presentIds.has(e.id),
      cloud: inCloud ? inCloud(e) : void 0
    },
    e.id
  );
  const listGap = () => {
    const sc = scroller.current;
    const el2 = list2.current;
    if (!sc || !el2) return null;
    return el2.getBoundingClientRect().top - sc.getBoundingClientRect().top - (bar.current?.offsetHeight ?? 0);
  };
  const firstAsk = reactExports.useRef(true);
  reactExports.useEffect(() => {
    if (firstAsk.current) {
      firstAsk.current = false;
      return;
    }
    const gap2 = listGap();
    if (gap2 !== null && gap2 < 0 && scroller.current) scroller.current.scrollTop += gap2;
  }, [asked2]);
  const jump = (letter) => {
    const gap2 = listGap();
    const at2 = layout.letterTop[letter];
    if (gap2 === null || at2 === void 0 || !scroller.current) return;
    scroller.current.scrollTop += gap2 + at2;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: scroller, "data-market-scroller": true, style: { flex: 1, minHeight: 0, overflow: "auto", padding: MARKET_PAD }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: content, style: { display: "flex", flexDirection: "column", gap: 12, minWidth: 0 }, children: [
    state2.status === "failed" && /* @__PURE__ */ jsxRuntimeExports.jsx(CatalogMissing, { failed: true, title: t2("pro.catalog.failedTitle"), lead: t2("pro.catalog.failedLead"), detail: technical ? state2.error : "", onRetry }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(TemplatesHero, { shipped: shippedTemplates, onOpen: onTemplates }),
    state2.status === "loading" && /* @__PURE__ */ jsxRuntimeExports.jsx(Muted, { children: t2("pro.catalog.loading") }),
    payload && total === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(CatalogMissing, { title: t2("pro.catalog.emptyTitle"), lead: t2("pro.catalog.emptyLead"), detail: "", onRetry }),
    payload && total > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      showBuiltIn && /* @__PURE__ */ jsxRuntimeExports.jsx(BuiltInSection, { columns, children: builtIn.map((e) => card2(e, "builtIn")) }),
      showFeatured && /* @__PURE__ */ jsxRuntimeExports.jsx(FeaturedSection, { count: view2.counts.featured, columns, onAll: () => onQuery({ ...EMPTY_QUERY, filter: "featured" }), children: featured.map((e) => card2(e, "featured")) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: bar, style: { position: "sticky", top: -MARKET_PAD, zIndex: 2, background: "var(--cth-cream-50)", padding: `${MARKET_PAD}px 0 6px`, marginTop: 6 - MARKET_PAD }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(FilterBar, { query, onQuery, view: view2, total, purposes, engines, onJump: jump }) }),
      !hasList && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", padding: "8px 0" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Muted, { children: t2("pro.market.noMatch") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: () => onQuery(EMPTY_QUERY), children: t2("pro.catalog.clear") })
      ] }),
      hasList && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: list2, "data-catalog-list": true, "data-rows": layout.rows.length, style: { position: "relative", height: layout.height }, children: layout.rows.slice(range.start, range.end).map((row2) => row2.kind === "letter" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { "data-letter": row2.letter, style: { ...ROW, top: row2.top, height: LETTER_H, margin: 0, padding: "0 0 8px", boxSizing: "border-box", display: "flex", alignItems: "flex-end", gap: 8, fontSize: 13, fontWeight: 600, color: "var(--cth-ink-900)" }, children: [
        row2.letter === FEATURED_SECTION ? t2("pro.catalog.featured.title") : row2.letter,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--cth-ink-500)", fontWeight: 500, fontSize: 12, fontFamily: "var(--cth-font-mono)" }, children: row2.count })
      ] }, row2.key) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { ...ROW, top: row2.top, height: CARD_H, display: "grid", gap: CARD_GAP, gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }, children: row2.entries.map((e) => card2(e)) }, row2.key)) }),
      payload.checkedAt && /* @__PURE__ */ jsxRuntimeExports.jsx(Muted, { children: t2("pro.catalog.checkedOn", { day: payload.checkedAt }) }),
      payload.dropped > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Muted, { children: t2("pro.catalog.dropped", { count: payload.dropped }) })
    ] })
  ] }) });
}
const ROW = { position: "absolute", left: 0, right: 0 };
function useRowWindow(scroller, content, list2, layout, onColumns) {
  const [range, setRange] = reactExports.useState(() => visibleRows(layout.rows, 0, FALLBACK_VIEW_H));
  const measure = reactExports.useCallback(() => {
    const sc = scroller.current;
    const el2 = list2.current;
    if (!sc || !el2) return;
    const top2 = sc.getBoundingClientRect().top - el2.getBoundingClientRect().top;
    const next = visibleRows(layout.rows, top2, sc.clientHeight);
    setRange((prev) => prev.start === next.start && prev.end === next.end ? prev : next);
  }, [scroller, list2, layout]);
  const latest = reactExports.useRef(measure);
  latest.current = measure;
  reactExports.useLayoutEffect(() => {
    measure();
  }, [measure]);
  reactExports.useEffect(() => {
    const sc = scroller.current;
    if (!sc) return;
    const onScroll = () => latest.current();
    sc.addEventListener("scroll", onScroll, { passive: true });
    return () => sc.removeEventListener("scroll", onScroll);
  }, [scroller]);
  reactExports.useLayoutEffect(() => {
    const sc = scroller.current;
    const el2 = content.current;
    if (!sc || !el2) return;
    const fit = () => {
      onColumns(columnsFor(el2.clientWidth));
      latest.current();
    };
    fit();
    if (typeof ResizeObserver === "undefined") return;
    const watch2 = new ResizeObserver(fit);
    watch2.observe(sc);
    watch2.observe(el2);
    return () => watch2.disconnect();
  }, [scroller, content, onColumns]);
  return range;
}
function TemplatesHero({ shipped, onOpen }) {
  const { t: t2, i18n } = useTranslation();
  const rtl = i18n.dir() === "rtl";
  const fade = `linear-gradient(to ${rtl ? "right" : "left"}, black 60%, transparent 100%)`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-templates-hero": true, "aria-label": t2("pro.catalog.hero.title"), style: {
    position: "relative",
    overflow: "hidden",
    minHeight: 200,
    padding: "22px 24px",
    borderRadius: 14,
    boxSizing: "border-box",
    border: "1px solid var(--cth-ink-300)",
    background: "linear-gradient(115deg, var(--cth-accent-soft) 0%, var(--cth-cream-100) 62%)",
    display: "flex",
    alignItems: "center",
    minWidth: 0
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-hidden": true, "data-hero-cast": true, style: { position: "absolute", top: 0, bottom: 0, insetInlineEnd: 0, width: "min(64%, 620px)", pointerEvents: "none", WebkitMaskImage: fade, maskImage: fade }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
      position: "absolute",
      top: "50%",
      insetInlineEnd: -30,
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      gap: HERO_TILE.gap,
      transform: `translateY(-37%) rotate(${rtl ? 6 : -6}deg)`
    }, children: HERO_ROWS.map((row2, i8) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", gap: HERO_TILE.gap, marginInlineEnd: i8 % 2 ? (HERO_TILE.w + HERO_TILE.gap) / 2 : 0 }, children: row2.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-hero-tile": c.name, style: {
      width: HERO_TILE.w,
      height: HERO_TILE.h,
      boxSizing: "border-box",
      overflow: "hidden",
      borderRadius: 12,
      border: "1px solid var(--cth-ink-300)",
      background: `color-mix(in srgb, ${c.shirt} 16%, var(--cth-cream-50))`,
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "center",
      flex: "none"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(SpritePortrait, { character: c.name, size: HERO_TILE.face }, c.name) }, c.name)) }, i8)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { position: "relative", zIndex: 1, maxWidth: 440, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 11, fontWeight: 600, letterSpacing: 0.4, textTransform: "uppercase", color: "var(--cth-accent-text)" }, children: t2("pro.catalog.hero.eyebrow") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { style: { margin: 0, fontSize: 20, fontWeight: 600, lineHeight: 1.25, color: "var(--cth-ink-900)" }, children: t2("pro.catalog.hero.title") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { margin: 0, fontSize: 12.5, color: "var(--cth-ink-700)", lineHeight: 1.5 }, children: [
        t2("pro.catalog.hero.lead"),
        shipped > 0 ? ` ${t2("pro.catalog.hero.count", { count: shipped })}` : ""
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Btn, { kind: "primary", onClick: onOpen, style: { marginTop: 4 }, dataAttrs: { "data-hero-cta": "templates" }, children: [
        t2("pro.catalog.hero.cta"),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "arrowRight", size: 14 })
      ] })
    ] })
  ] });
}
const SELECT_IN_BAR = { flex: "1 1 150px", minWidth: 0, maxWidth: "min(230px, 100%)", height: 30 };
const WRAPPING_FILTERS = { flexWrap: "wrap", minWidth: 0, maxWidth: "100%", boxSizing: "border-box" };
function kindOption(t2, value, count) {
  return { value, label: `${t2(`pro.catalog.filter.${value}`)} ${count}` };
}
function engineChoices(t2, engines) {
  return [{ value: "", label: t2("pro.catalog.engineAll") }, ...engines.map((e) => ({ value: e.id, label: `${e.label} (${e.count.toLocaleString("en-US")})` }))];
}
const SEARCH_IN_BAR = { flex: "1 1 180px", minWidth: 0, height: 34, background: "var(--cth-cream-50)" };
function FilterBar({ query, onQuery, view: view2, total, purposes, engines, onJump }) {
  const { t: t2 } = useTranslation();
  const present = new Set(view2.sections.map((s) => s.letter));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(BarBox, { data: { "data-catalog-bar": "" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SearchBox, { value: query.q, onChange: (q) => onQuery({ ...query, q }), placeholder: t2("pro.catalog.search"), style: SEARCH_IN_BAR }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-catalog-shown": true, style: { fontSize: 12, color: "var(--cth-ink-500)", fontFamily: "var(--cth-font-mono)", whiteSpace: "nowrap" }, children: t2("pro.catalog.shown", { shown: view2.shown, total }) }),
      queryNarrows(query) && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "ghost", onClick: () => onQuery(EMPTY_QUERY), children: t2("pro.catalog.clear") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Seg$1, { value: query.filter, ariaLabel: t2("pro.catalog.kindLabel"), style: WRAPPING_FILTERS, onChange: (filter) => onQuery({ ...query, filter }), options: [
        kindOption(t2, "all", view2.counts.all),
        kindOption(t2, "featured", view2.counts.featured),
        ...CATALOG_FILTERS.map((f) => kindOption(t2, f, view2.counts[f]))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SelectBox,
        {
          ariaLabel: t2("pro.catalog.purposeLabel"),
          value: query.purpose,
          onChange: (purpose) => onQuery({ ...query, purpose }),
          style: SELECT_IN_BAR,
          options: [{ value: "", label: t2("pro.catalog.purposeAll") }, ...purposes.map((p) => ({ value: p.id, label: `${p.label} (${p.count})` }))]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SelectBox,
        {
          ariaLabel: t2("pro.catalog.engineLabel"),
          value: query.engine,
          onChange: (engine) => onQuery({ ...query, engine }),
          style: SELECT_IN_BAR,
          options: engineChoices(t2, engines)
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FilterChip, { on: query.reviewed, onClick: () => onQuery({ ...query, reviewed: !query.reviewed }), children: t2("pro.catalog.reviewedOnly") })
    ] }),
    query.filter !== "featured" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "group", "aria-label": t2("pro.catalog.jumpLabel"), style: { display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap" }, children: LETTERS.map((letter) => {
      const has = present.has(letter);
      return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "data-jump": letter, disabled: !has, onClick: () => onJump(letter), style: {
        minWidth: 22,
        height: 22,
        padding: "0 4px",
        borderRadius: 6,
        border: "1px solid transparent",
        background: "transparent",
        font: "inherit",
        fontSize: 11.5,
        fontWeight: 600,
        fontFamily: "var(--cth-font-mono)",
        cursor: has ? "pointer" : "default",
        color: has ? "var(--cth-ink-700)" : "var(--cth-ink-300)"
      }, children: letter }, letter);
    }) })
  ] });
}
function FeaturedSection({ count, columns, onAll, children }) {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-featured-section": true, "aria-label": t2("pro.catalog.featured.title"), style: { display: "flex", flexDirection: "column", gap: 8, minWidth: 0, marginTop: 4 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, minHeight: 26, fontSize: 12 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { style: { margin: 0, fontSize: 13, fontWeight: 600, color: "var(--cth-ink-900)" }, children: t2("pro.catalog.featured.title") }),
      count > children.length && /* @__PURE__ */ jsxRuntimeExports.jsxs(Btn, { size: "sm", kind: "ghost", onClick: onAll, style: { marginInlineStart: "auto" }, dataAttrs: { "data-featured-all": String(count) }, children: [
        t2("pro.catalog.featured.seeAll", { n: count }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "arrowRight", size: 13 })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "grid", gap: CARD_GAP, gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }, children })
  ] });
}
function BuiltInSection({ columns, children }) {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-builtin-section": true, "aria-label": t2("pro.catalog.builtIn.title"), style: { display: "flex", flexDirection: "column", gap: 8, minWidth: 0, marginTop: 4 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", alignItems: "center", gap: 8, minHeight: 26, fontSize: 12 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { style: { margin: 0, fontSize: 13, fontWeight: 600, color: "var(--cth-ink-900)" }, children: t2("pro.catalog.builtIn.title") }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "grid", gap: CARD_GAP, gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }, children })
  ] });
}
const EntryCard = reactExports.memo(function EntryCard2({ entry, on, here, found, cloud, place, onOpen }) {
  const { t: t2 } = useTranslation();
  const builtIn = isBuiltIn(entry.id);
  const placed = cloud !== void 0 && !builtIn ? placeOf(on || here || found, cloud) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card$3,
    {
      onClick: () => onOpen(entry.id),
      ariaLabel: entry.name,
      dataAttrs: place === "featured" ? { "data-featured-entry": entry.id } : place === "builtIn" ? { "data-builtin-entry": entry.id } : { "data-entry": entry.id },
      style: { height: CARD_H, boxSizing: "border-box", padding: "10px 12px", gap: 6, borderRadius: 10, background: "var(--cth-cream-100)", overflow: "hidden" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "flex", alignItems: "center", gap: 6, minWidth: 0 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { style: { fontWeight: 600, fontSize: 13, color: "var(--cth-ink-900)", flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: entry.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(KindChip, { kind: entry.kind })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-700)", lineHeight: "17px", height: 34, overflowWrap: "anywhere", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }, children: entry.what }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "flex", alignItems: "center", gap: 6, minWidth: 0, marginTop: "auto" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 11.5, color: "var(--cth-ink-500)", flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: entry.maker }),
          builtIn && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "ok", children: t2("pro.catalog.builtIn.chip") }),
          placed && placed !== "off" && /* @__PURE__ */ jsxRuntimeExports.jsx(PlaceChip, { place: placed }),
          !placed && !builtIn && on && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "ok", children: t2("pro.market.on") }),
          !placed && !builtIn && (here || found) && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "ok", children: t2("pro.market.installed") })
        ] })
      ]
    }
  );
});
function CatalogMissing({ failed, title, lead, detail, onRetry }) {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: failed ? "alert" : "status", "data-catalog-missing": true, style: { padding: "18px 20px", borderRadius: 12, border: "1px solid var(--cth-ink-300)", background: "var(--cth-cream-100)", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("b", { style: { fontSize: 14, fontWeight: 600, color: "var(--cth-ink-900)" }, children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12.5, color: "var(--cth-ink-500)", lineHeight: 1.5 }, children: lead }),
    detail && /* @__PURE__ */ jsxRuntimeExports.jsx("code", { style: { fontFamily: "var(--cth-font-mono)", fontSize: 11.5, color: "var(--cth-ink-500)", overflowWrap: "anywhere" }, children: detail }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "primary", onClick: onRetry, dataAttrs: { "data-catalog-retry": "1" }, children: t2("pro.catalog.retry") })
  ] });
}
function Installed({ rows, reading, query, onQuery, agents, config: config2, onOpen, onRefresh, onManage, onGoMarket }) {
  const { t: t2 } = useTranslation();
  const technical = useTechnical();
  const anyWords = t2("pro.catalog.engine.any");
  const all = rows ?? [];
  const view2 = reactExports.useMemo(() => installedView(all, query, (id) => engineLabel(id, anyWords)), [all, query, anyWords]);
  const engines = reactExports.useMemo(() => installedEngineOptions(all, query.engine), [all, query.engine]);
  const narrows = installedQueryNarrows(query);
  const refresh = /* @__PURE__ */ jsxRuntimeExports.jsxs(Btn, { size: "sm", onClick: onRefresh, disabled: reading, dataAttrs: { "data-installed-refresh": reading ? "reading" : "idle" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "update", size: 13 }),
    reading ? t2("pro.catalog.installedTab.reading") : t2("pro.catalog.installedTab.refresh")
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-installed-tab": true, style: { flex: 1, minHeight: 0, overflow: "auto", padding: 18, display: "flex", flexDirection: "column" }, children: rows === null ? /* @__PURE__ */ jsxRuntimeExports.jsx(Muted, { children: t2("pro.market.scanning") }) : all.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 10, fontSize: 12 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      SetupEmpty,
      {
        icon: "capabilities",
        title: t2("pro.catalog.installedEmpty.title"),
        lead: t2("pro.catalog.installedEmpty.lead"),
        steps: [t2("pro.catalog.installedEmpty.s1"), t2("pro.catalog.installedEmpty.s2"), t2("pro.catalog.installedEmpty.s3")],
        action: { label: t2("pro.market.empty.action"), run: onGoMarket }
      }
    ),
    refresh
  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { style: { minWidth: 0, display: "flex", flexDirection: "column", gap: 12 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(BarBox, { data: { "data-installed-bar": "" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", fontSize: 12 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SearchBox, { value: query.q, onChange: (q) => onQuery({ ...query, q }), placeholder: t2("pro.catalog.installedTab.search"), style: SEARCH_IN_BAR }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-installed-shown": true, style: { fontSize: 12, color: "var(--cth-ink-500)", fontFamily: "var(--cth-font-mono)", whiteSpace: "nowrap" }, children: t2("pro.catalog.shown", { shown: view2.rows.length, total: all.length }) }),
        narrows && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "ghost", onClick: () => onQuery(EMPTY_INSTALLED_QUERY), children: t2("pro.catalog.clear") }),
        jsxRuntimeExports.jsx(Btn,{size:"sm",onClick:() => onManage(true),children:"Check skill updates"}), refresh
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Seg$1, { value: query.kind, ariaLabel: t2("pro.catalog.kindLabel"), style: WRAPPING_FILTERS, onChange: (kind) => onQuery({ ...query, kind }), options: [
          kindOption(t2, "all", view2.counts.all),
          ...INSTALLED_KINDS.map((f) => kindOption(t2, f, view2.counts[f]))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SelectBox,
          {
            ariaLabel: t2("pro.catalog.engineLabel"),
            value: query.engine,
            onChange: (engine) => onQuery({ ...query, engine }),
            style: SELECT_IN_BAR,
            options: engineChoices(t2, engines)
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { style: { margin: "4px 0 0", fontSize: 13, fontWeight: 600, color: "var(--cth-ink-900)", display: "flex", alignItems: "center", flexWrap: "wrap", gap: 8 }, children: [
      t2(`pro.catalog.installedTab.heading.${query.kind}`),
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--cth-ink-500)", fontWeight: 500, fontSize: 12, fontFamily: "var(--cth-font-mono)" }, children: view2.rows.length }),
      (query.kind === "all" || query.kind === "skill") && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "data-manage-skills": true, onClick: onManage, style: { marginInlineStart: "auto", border: "none", background: "transparent", padding: 0, font: "inherit", fontSize: 11.5, fontWeight: 500, color: "var(--cth-accent-text)", cursor: "pointer", whiteSpace: "nowrap" }, children: t2("pro.market.manageSkills") })
    ] }),
    view2.rows.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-installed-none": query.kind, style: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", padding: "4px 0", fontSize: 12 }, children: query.q.trim() || query.engine ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Muted, { children: t2("pro.catalog.installedTab.noMatch") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: () => onQuery(EMPTY_INSTALLED_QUERY), children: t2("pro.catalog.clear") })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Muted, { children: t2(`pro.catalog.installedTab.none.${query.kind}`) }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-installed-list": true, style: { display: "grid", gap: 8, gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))" }, children: view2.rows.map((r6) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkillCard, { row: r6, who: whoUses(r6, agents, config2), path: technical ? r6.where : void 0, onOpen: () => onOpen(r6) }, r6.key)) })
  ] }) });
}
function whoUses(row2, agents, config2) {
  const f = row2.from;
  if (f.type === "skill") return agentsForSkill(f.skill, agents, config2?.agentSkillsOff);
  if (f.type !== "server") return null;
  if (f.server.agentId) return [f.server.agentId];
  const own2 = f.server.appId ? mcpCatalogEntry(f.server.appId) : void 0;
  if (f.server.engine === "opencode" && f.server.scope === "user") {
    return agents.filter((a) => !a.archived && !a.isGod && providerOf(a) === "opencode").map((a) => a.id);
  }
  if (!own2) return null;
  const floor = config2?.mcpDefaults;
  const perAgent = config2?.agentMcp;
  return agents.filter((a) => !a.archived && !a.isGod && mcpEnabledFor(own2, floor, perAgent, a.id)).map((a) => a.id);
}
function SkillCard({ row: row2, who, path, onOpen }) {
  const { t: t2 } = useTranslation();
  const agentById = useAgentById();
  const using = (who ?? []).map(agentById).filter((a) => !!a);
  const f = row2.from;
  const mono2 = { fontFamily: "var(--cth-font-mono)", fontSize: 11, color: "var(--cth-ink-500)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", minWidth: 0 };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card$3,
    {
      onClick: onOpen,
      ariaLabel: row2.name,
      dataAttrs: { "data-installed-item": row2.key, "data-installed-kind": row2.kind, ...f.type === "skill" ? { "data-installed-skill": f.skill.path } : {} },
      style: { padding: "11px 12px", borderRadius: 10, background: "var(--cth-cream-100)", gap: 6 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { style: { fontWeight: 600, fontSize: 13, color: "var(--cth-ink-900)", flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: row2.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "muted", children: engineLabel(row2.engine, t2("pro.catalog.engine.any")) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "outline", children: scopeWords(row2.scope, t2) })
        ] }),
        row2.description && /* @__PURE__ */ jsxRuntimeExports.jsx("small", { title: row2.description, style: { fontSize: 12, color: "var(--cth-ink-700)", lineHeight: 1.45, overflowWrap: "anywhere", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }, children: row2.description }),
        path && /* @__PURE__ */ jsxRuntimeExports.jsx("code", { style: mono2, children: path }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "flex", alignItems: "center", gap: 6, marginTop: "auto", minHeight: 24, minWidth: 0 }, children: [
          who !== null && (using.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "outline", children: t2("pro.caps.noAgent") }) : /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarStack, { agents: using })),
          f.type === "plugin" && f.plugin.enabled !== null && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: f.plugin.enabled ? "ok" : "outline", children: f.plugin.enabled ? t2("pro.market.on") : t2("pro.catalog.installedTab.off") }),
          f.type === "plugin" && f.plugin.skills.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "muted", children: t2("pro.catalog.installedTab.skillCount", { count: f.plugin.skills.length }) }),
          f.type === "plugin" && f.plugin.servers.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "muted", children: t2("pro.catalog.installedTab.serverCount", { count: f.plugin.servers.length }) }),
          f.type === "server" && f.server.transport && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "muted", children: t2(`pro.catalog.installedTab.chip.${f.server.transport}`) }),
          f.type === "tool" && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "ok", children: t2("pro.catalog.installedTab.found") }),
          f.type === "tool" && f.tool.command !== row2.name && /* @__PURE__ */ jsxRuntimeExports.jsx("code", { style: mono2, children: f.tool.command }),
          f.type === "ran" && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "ok", children: t2("pro.market.installed") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { marginInlineStart: "auto", flexShrink: 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(KindChip, { kind: catalogKindOf(row2) }) })
        ] })
      ]
    }
  );
}
function AvatarStack({ agents, max = 8 }) {
  const shown2 = agents.slice(0, max);
  const more = agents.length - shown2.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center" }, title: agents.map((a) => a.name).join(", "), children: [
    shown2.map((a, i8) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { marginInlineStart: i8 ? -6 : 0, borderRadius: 7, border: "2px solid var(--cth-cream-100)", background: "var(--cth-cream-200)", display: "grid", placeItems: "center", width: 24, height: 24, overflow: "hidden" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Portrait, { agent: a, size: 20 }) }, a.id)),
    more > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { marginInlineStart: 6, fontSize: 11, color: "var(--cth-ink-500)", fontFamily: "var(--cth-font-mono)" }, children: [
      "+",
      more
    ] })
  ] });
}
function useCatalog() {
  const [state2, setState2] = reactExports.useState({ status: "loading" });
  const alive = reactExports.useRef(true);
  const asked2 = reactExports.useRef(0);
  const load2 = reactExports.useCallback(() => {
    const mine = ++asked2.current;
    const settle2 = (next) => {
      if (alive.current && mine === asked2.current) setState2(next);
    };
    let call2;
    try {
      call2 = Promise.resolve(window.cth.capabilitiesCatalog());
    } catch (e) {
      call2 = Promise.reject(e);
    }
    call2.then((raw2) => {
      const payload = readPayload(raw2);
      const entries = payload && payload.entries.length ? withBuiltIn(payload.entries) : payload?.entries ?? [];
      settle2(payload ? { status: "ready", payload: { ...payload, entries } } : { status: "failed", error: "" });
    }).catch((e) => settle2({ status: "failed", error: e instanceof Error ? e.message : "" }));
  }, []);
  const retry = reactExports.useCallback(() => {
    setState2({ status: "loading" });
    load2();
  }, [load2]);
  reactExports.useEffect(() => {
    alive.current = true;
    load2();
    let off;
    try {
      off = window.cth.onCapabilitiesCatalog(load2);
    } catch {
    }
    return () => {
      alive.current = false;
      if (typeof off === "function") off();
    };
  }, [load2]);
  return { state: state2, retry };
}
function useInstalledScan(agents, gen, config2) {
  const cwds = reactExports.useMemo(() => [...new Set(agents.map((a) => a.cwd).filter(Boolean))].sort(), [agents]);
  const ids = reactExports.useMemo(() => agents.filter((a) => !a.archived).map((a) => a.id).sort(), [agents]);
  const key = `${cwds.join("\n")}|${ids.join(",")}`;
  const servers = config2;
  const [payload, setPayload] = reactExports.useState(null);
  const [reading, setReading] = reactExports.useState(true);
  reactExports.useEffect(() => {
    let alive = true;
    setReading(true);
    let call2;
    try {
      call2 = Promise.resolve(window.cth.capabilitiesInstalled({ cwds, agentIds: ids }));
    } catch (e) {
      call2 = Promise.reject(e);
    }
    call2.then((raw2) => {
      if (alive) setPayload(readInstalledPayload(raw2));
    }).catch(() => {
      if (alive) setPayload((prev) => prev ?? readInstalledPayload(null));
    }).finally(() => {
      if (alive) setReading(false);
    });
    return () => {
      alive = false;
    };
  }, [key, gen, servers?.mcpDefaults, servers?.agentMcp, servers?.agentCustomMcp]);
  return { payload, reading };
}
function useFreshWhileOpen(open2, read2) {
  reactExports.useEffect(() => {
    if (open2) read2();
  }, [open2, read2]);
  reactExports.useEffect(() => {
    if (!open2) return;
    let last = 0;
    const again = () => {
      const now2 = Date.now();
      if (now2 - last < 1e3) return;
      last = now2;
      read2();
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") again();
    };
    window.addEventListener("focus", again);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.removeEventListener("focus", again);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [open2, read2]);
}
function useLocalSkills(gen) {
  const [rows,setRows] = reactExports.useState(null);
  reactExports.useEffect(() => {
    let active = true;
    skillInventory().then(items => { if (active) setRows(items); }).catch(e => proToast(e.message,{tone:"bad"}));
    return () => { active = false; };
  },[gen]);
  return rows;
}

export default CapabilitiesScreen;
