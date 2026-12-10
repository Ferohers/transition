import {
  n as reactExports,
  t as useTranslation,
  l as jsxRuntimeExports,
  i as instance,
  x as writeToUs
} from "./index-ChdtDDPz.js";
import {
  e as Btn,
  aZ as Switch,
  o as Chip$2,
  bX as inputStyle$3,
  eb as useStore,
  aT as Sheet,
  p as CloseX,
  b4 as WEBHOOK_SOURCES,
  b3 as WEBHOOK_AUTHS,
  dT as textareaStyle$2,
  b0 as TRIGGER_MODES,
  T as GITHUB_WEBHOOK_EVENTS,
  aj as Notice$3,
  ec as useTechnical,
  N as Field$1,
  cp as monoInputStyle$1,
  r as CodeBox,
  aA as ProIcon,
  aR as SelectBox,
  bM as fmtWhen,
  e1 as useCloudOffices,
  ap as OFFICE_WINDOW,
  d6 as proToast,
  s as ConfirmDialog,
  aP as SectionH,
  ay as Portrait,
  b2 as Tabs,
  aO as SearchBox
} from "./ui-CyUfM8WT.js";
import {
  o as officeNameKey
} from "./global-DYy7uepk.js";
import {
  keyCheckUncheckedNames,
  Notice,
  Small$1,
  useKeyCheckList,
  refreshKeyCheck,
  openKeyCheck,
  slackMissingFields,
  SLACK_BOT_SCOPES,
  useSettingsDraft,
  resolveSlackMode,
  resolvePollSeconds,
  resolveCatchupSeconds,
  settingsChrome,
  useSettingsChrome,
  resolveSlackChannels,
  slackModeFor,
  FieldRow,
  SLACK_MODES,
  monoInput,
  joinSlackChannels,
  SLACK_POLL_CHOICES,
  SLACK_CATCHUP_CHOICES,
  Disclosure$1,
  AgentPicker,
  listWebhooks,
  webhooksStatus,
  saveWebhooks,
  rowAddressState,
  generateWebhookSecret,
  webhookFromForm,
  newWebhook,
  tempReceiverLabel,
  receiverWords,
  useOptionalPaneNav,
  inboundFormProblem,
  JsonEditor,
  authHeaderExample,
  API_AUTH_MODES,
  apiAuthOf,
  testVerdict,
  useWindowOffice,
  validateApiAuth,
  authTypeNeedsSecret,
  integrationsClient,
  resolveTemplate,
  recordConnTest,
  useConnTests,
  apiAuthPreview,
  editFor,
  keyTaskId$1,
  keyTask,
  MARKS,
  isConnectionProvider,
  switchAgents,
  useAccountConnections,
  accountDoors,
  readAllAgents,
  readOfficeGrants,
  forgetAccountList,
  setAccountUse,
  useRequest,
  connectAccount,
  disconnectAccount,
  reconnectAccount,
  setOfficeAgent,
  setOfficeAll,
  setAllAgents,
  accountRows,
  accountTiles,
  PlaceRow,
  useTeamsMode,
  useOrg,
  useSoloLicense,
  useCloudEnable,
  cloudOfficePlace,
  cloudOfficeHeld,
  cloudEnableOffered,
  setUpCloudOffice,
  ConfirmComputerSheet,
  NotYetPlace,
  WherePart,
  connectionLabel,
  lastCatalog,
  whenShort,
  namesList,
  WAITING_ASK_MS,
  askAgainIn,
  lastListFailure,
  readLogos,
  useConsoleHosts,
  useRetry,
  triedAtLine,
  ConfirmedLine,
  UnavailableNotice,
  listFailureKey,
  RetryButton,
  ConfirmBox,
  cloudDeviceConfirmed,
  tileLineKey,
  ACCOUNT_TABS,
  readSecretsInCloud,
  readGithubInCloud,
  setGithubInCloud,
  setSecretInCloud,
  officeTooOld,
  itemRef,
  createSettingsDraft,
  publishNeedLook,
  SettingsFrameProvider,
  defaultTab,
  integrationsChanged,
  peekWantedIntegration,
  takeWantedIntegration,
  accountItem,
  receiverOptions,
  receiverLabel,
  slackCode,
  isConnectionRecord,
  SLACK_ITEM,
  SLACK_TONE,
  slackNeedsLook,
  MUSE_ASKME_ITEM,
  webhookItem,
  HOOK_TONE,
  hookNeedsLook,
  officeHookItem,
  connCode,
  GITHUB_ITEM,
  CONN_TONE,
  connNeedsLook,
  placeOf,
  connItem,
  secretItem,
  KEY_TONE,
  officeKeyItem,
  NEW_SECRET_ITEM,
  KEYS_ITEM,
  isKnownConnectionProvider,
  nangoOffer,
  NANGO_ITEM,
  newConnItem,
  PROVIDERS_ITEM,
  pickItem,
  setLeaveGuard,
  ScreenActiveContext,
  INTEGRATIONS_EVENT,
  blankInboundForm,
  matchesQuery,
  useWidth,
  PlaceChip,
  openPaywall
} from "./index--nBMM_aP.js";

function slugify(label2) {
  const base2 = label2.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40).replace(/-+$/g, "");
  return base2.length >= 2 ? base2 : `${base2 || "api"}-x`;
}
const storeUnreadable = (h) => h?.store === "unreadable";
const keysToEnterAgain = (h) => h?.lost ?? null;
const secretUnopened = (h, name2) => h?.store === "ok" && h.secrets.includes(name2);
const connectionKeyUnopened = (h, id) => h?.store === "ok" && h.connections.includes(id);
function useOfficeStoreHealth(inOffice) {
  const [health, setHealth] = reactExports.useState(null);
  const alive = reactExports.useRef(true);
  reactExports.useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  const reload = reactExports.useCallback(() => {
    if (!inOffice) {
      setHealth(null);
      return;
    }
    const b = window.cth;
    void (b?.secretStoreHealth?.() ?? Promise.resolve(null)).then((h) => {
      if (alive.current) setHealth(h ?? null);
    }).catch(() => {
      if (alive.current) setHealth(null);
    });
  }, [inOffice]);
  reactExports.useEffect(reload, [reload]);
  return [health, reload];
}
function keyCheckWaiting(list2) {
  return list2.integrations.length + list2.keys.length;
}
function keyCheckLaterShown(list2) {
  return keyCheckWaiting(list2) + list2.lost.length > 0 || list2.notInUse === true;
}
function keyCheckShowLabelKey(list2) {
  return keyCheckLaterButtons(list2).check ? "keys.check.later.unchecked.buttonJoined" : "keys.check.later.unchecked.button";
}
function keyCheckLaterButtons(list2) {
  return {
    check: keyCheckWaiting(list2) + list2.lost.length > 0,
    show: list2.notInUse === true && keyCheckUncheckedNames(list2).length > 0
  };
}
function keyCheckLater(list2, t2) {
  const i8 = list2.integrations.length;
  const k2 = list2.keys.length;
  const l = list2.lost.length;
  const off = i8 > 0 && k2 > 0 ? t2("keys.check.later.both", { n: i8 + k2 }) : i8 > 0 ? t2(i8 === 1 ? "keys.check.later.integration.one" : "keys.check.later.integration.many", { n: i8 }) : k2 > 0 ? t2(k2 === 1 ? "keys.check.later.key.one" : "keys.check.later.key.many", { n: k2 }) : "";
  const lost = l > 0 ? t2(l === 1 ? "keys.check.later.lost.one" : "keys.check.later.lost.many", { n: l }) : "";
  const u = keyCheckUncheckedNames(list2).length;
  const unchecked = list2.notInUse !== true ? "" : u === 0 ? t2("keys.check.later.unchecked.unknown") : t2(u === 1 ? "keys.check.later.unchecked.one" : "keys.check.later.unchecked.many", { n: u });
  return [off, lost, unchecked].filter(Boolean).join(" ");
}
function keyCheckLaterRest(list2, t2) {
  if (keyCheckWaiting(list2) > 0) return t2("keys.check.later.rest");
  if (list2.lost.length > 0) return t2("keys.check.later.lost.rest");
  if (list2.notInUse === true) return t2("keys.check.later.unchecked.rest");
  return "";
}
function KeyCheckLaterNotice({ list: list2, onCheck, onShow }) {
  const { t: t2 } = useTranslation();
  if (!keyCheckLaterShown(list2)) return null;
  const buttons = keyCheckLaterButtons(list2);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Notice,
    {
      name: "later",
      word: keyCheckLater(list2, t2),
      text: keyCheckLaterRest(list2, t2),
      right: (buttons.check || buttons.show) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flexShrink: 0, display: "flex", alignItems: "center", gap: 6 }, children: [
        buttons.check && /* @__PURE__ */ jsxRuntimeExports.jsx(Small$1, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: onCheck, dataAttrs: { "data-key-check-act": "check-now" }, children: t2("keys.check.later.button") }) }),
        buttons.show && /* @__PURE__ */ jsxRuntimeExports.jsx(Small$1, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: onShow, dataAttrs: { "data-key-check-act": "show-them" }, children: t2(keyCheckShowLabelKey(list2)) }) })
      ] })
    }
  );
}
function KeyCheckLaterLine() {
  const list2 = useKeyCheckList();
  reactExports.useEffect(() => {
    void refreshKeyCheck();
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    KeyCheckLaterNotice,
    {
      list: list2,
      onCheck: () => openKeyCheck({ front: true }),
      onShow: () => openKeyCheck({ front: true, notInUse: true })
    }
  );
}
function slackFieldsShown(way, mode) {
  if (way === "auto" || mode === "socket") return ["botToken", "appToken", "channelId"];
  if (mode === "polling") return ["botToken", "channelId"];
  return ["signingSecret", "botToken"];
}
function slackSaveAction(f) {
  if (!f.on) return "stop";
  return slackMissingFields(f).length === 0 ? "start" : "none";
}
const SLACK_BOT_EVENTS = ["message.channels", "message.groups", "message.im", "message.mpim"];
const SLACK_BOT_HANDLE = "munder-difflin";
function slackAppManifest() {
  return {
    display_information: {
      name: "Munder Difflin",
      description: "Your Munder Difflin office in Slack. Mention it in a channel or message it directly."
    },
    features: {
      app_home: { home_tab_enabled: false, messages_tab_enabled: true, messages_tab_read_only_enabled: false },
      bot_user: { display_name: SLACK_BOT_HANDLE, always_online: true }
    },
    oauth_config: { scopes: { bot: [...SLACK_BOT_SCOPES.socket] } },
    settings: {
      event_subscriptions: { bot_events: [...SLACK_BOT_EVENTS] },
      org_deploy_enabled: false,
      socket_mode_enabled: true,
      token_rotation_enabled: false
    }
  };
}
function slackAppManifestText() {
  return JSON.stringify(slackAppManifest(), null, 2);
}
function boundPortLines(b) {
  if (!b || typeof b.port !== "number" || !(b.port > 0)) return [];
  if (typeof b.movedFrom === "number" && b.movedFrom !== b.port) {
    return [{ key: "boundPortMoved", port: b.port, from: b.movedFrom, warn: true }];
  }
  return [{ key: "boundPort", port: b.port, warn: false }];
}
function BoundPortNote({ bound }) {
  const { t: t2 } = useTranslation();
  const lines = boundPortLines(bound);
  if (lines.length === 0) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: lines.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      "data-bound-port": l.warn ? "moved" : "same",
      style: { fontSize: 12, lineHeight: "16px", color: l.warn ? "var(--cth-status-blocked)" : "var(--cth-ink-500)" },
      children: t2(`settings.connections.${l.key}`, { port: l.port, from: l.from })
    },
    l.key
  )) });
}
function useField(config2) {
  const draft = useSettingsDraft();
  return {
    draft,
    get: (k2, fallback) => draft ? draft.value(k2, config2[k2] ?? fallback) : config2[k2] ?? fallback
  };
}
function slackFieldsOf(c) {
  return {
    on: c.slackEnabled ?? false,
    way: resolveSlackMode(c),
    botToken: c.slackBotToken ?? "",
    appToken: c.slackAppToken ?? "",
    channelId: c.slackChannelId ?? "",
    signingSecret: c.slackSigningSecret ?? ""
  };
}
async function applySlack() {
  const c = await window.cth.getConfig();
  const f = slackFieldsOf(c);
  const running = (await window.cth.slackStatus().catch(() => null))?.running === true;
  if (running || !f.on) await window.cth.slackStop().catch(() => void 0);
  await window.cth.slackSetConfig({
    enabled: f.on,
    mode: resolveSlackMode(c),
    signingSecret: f.signingSecret,
    botToken: f.botToken,
    appToken: f.appToken,
    channelId: f.channelId,
    port: c.slackPort ?? 3847,
    proactivePosting: c.slackProactivePosting ?? false,
    pollSeconds: resolvePollSeconds(c.slackPollSeconds),
    catchupSeconds: resolveCatchupSeconds(c.slackSocketCatchupSeconds),
    tempCwd: c.slackTempCwd ?? ""
  });
  const action = slackSaveAction(f);
  if (action === "start") {
    const r6 = await window.cth.slackStart();
    if (!r6.ok) throw new Error(`Slack: ${r6.error ?? instance.t("settings.connections.slackWay.startFailed")}`);
  }
  if (action === "none") {
    const missing2 = slackMissingFields(f).map((k2) => instance.t(`settings.conn.slack.field.${k2}`).toLowerCase());
    throw new Error(`Slack: ${instance.t("settings.connections.diag.missing", { fields: missing2.join(", ") })}`);
  }
}
function stageSlack(draft, p) {
  if (!draft) return;
  draft.stage(p);
  draft.setTask("slack:apply", applySlack);
}
function useSlackView(config2, live2) {
  const { t: t2 } = useTranslation();
  const { draft, get } = useField(config2);
  const on = get("slackEnabled", false);
  const botToken = get("slackBotToken", "");
  const appToken = get("slackAppToken", "");
  const channelId = get("slackChannelId", "");
  const signingSecret = get("slackSigningSecret", "");
  const mode = get("slackMode", resolveSlackMode(config2));
  const fields = { on, way: mode, botToken, appToken, channelId, signingSecret };
  const missing2 = slackMissingFields(fields);
  const missingIfOn = slackMissingFields({ ...fields });
  const running = live2?.running === true;
  const fieldName = (k2) => t2(`settings.conn.slack.field.${k2}`);
  const stateText = running ? t2("settings.conn.state.connected") : on && missing2.length ? t2("settings.conn.state.needs", { fields: missing2.map(fieldName).join(", ") }) : on ? t2("settings.conn.state.notConnected") : t2("settings.conn.state.off");
  return { draft, get, on, botToken, appToken, channelId, signingSecret, mode, missing: missing2, missingIfOn, running, stateText, fieldName };
}
function SlackSwitch({ config: config2, disabled }) {
  const { t: t2 } = useTranslation();
  const { draft, get } = useField(config2);
  const on = get("slackEnabled", false);
  const stage2 = (p) => stageSlack(draft, p);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on, disabled, onChange: (v2) => stage2({ slackEnabled: v2 }), label: t2("settings.conn.slack.switch") });
}
function SlackSetup({ config: config2, live: live2, onRecheck }) {
  const { t: t2 } = useTranslation();
  const { draft, get, on, appToken, botToken, channelId, signingSecret, mode, running, stateText, fieldName } = useSlackView(config2, live2);
  const { codeBox } = settingsChrome(useSettingsChrome());
  const [channels, setChannels] = reactExports.useState([]);
  const [testNote, setTestNote] = reactExports.useState("");
  const [testing, setTesting] = reactExports.useState(false);
  const [manifestCopied, setManifestCopied] = reactExports.useState(false);
  const pickedChannels = resolveSlackChannels(channelId);
  const autoMode = slackModeFor({ way: "auto", appToken });
  const way = mode === autoMode ? "auto" : mode;
  const shown2 = slackFieldsShown(way, mode);
  const stage2 = (p) => stageSlack(draft, p);
  const setAppToken = (v2) => stage2(way === "auto" ? { slackAppToken: v2, slackMode: slackModeFor({ way: "auto", appToken: v2 }) } : { slackAppToken: v2 });
  const setWay = (w2) => stage2({ slackMode: w2 === "auto" ? autoMode : w2 });
  const test = async () => {
    setTesting(true);
    setTestNote("");
    try {
      const r6 = await window.cth.slackTest({ mode, botToken, appToken, signingSecret });
      if (r6.channels) {
        setChannels(r6.channels);
      }
      const parts2 = [];
      if (r6.team) parts2.push(t2("settings.connections.diag.ok", { team: r6.team, bot: r6.botName ?? "?" }));
      else if (r6.error) parts2.push(t2("settings.connections.diag.authFail", { error: r6.error }));
      if (r6.socket) parts2.push(r6.socket.ok ? t2("settings.connections.diag.socketOk") : t2("settings.connections.diag.socketFail", { error: r6.socket.error ?? "?" }));
      if (r6.missingScopes?.length) parts2.push(t2("settings.connections.scopes.missing", { scopes: r6.missingScopes.join(", ") }));
      setTestNote(parts2.join(" ") || t2("settings.connections.diag.noToken"));
    } catch (e) {
      setTestNote(e instanceof Error ? e.message : String(e));
    } finally {
      setTesting(false);
    }
  };
  const pending2 = !!draft?.hasTask("slack:apply");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14 }, "data-slack-card": true, children: [
    running && !!live2?.liveMissing?.length && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "note", style: { display: "flex", flexDirection: "column", gap: 6, padding: "10px 12px", borderRadius: 10, border: "1px solid var(--cth-ink-300)", background: "var(--cth-status-waiting-tint)" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { style: { flex: 1, minWidth: 160, fontSize: 13, fontWeight: 600, color: "var(--cth-ink-900)" }, children: t2("integrations.screen.slack.needsEvents", { events: live2.liveMissing.join(", ") }) }),
        onRecheck && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: onRecheck, children: t2("integrations.screen.slack.checkAgain") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: 1.5, color: "var(--cth-ink-700)" }, "data-slack-live-missing": true, children: t2("settings.conn.slack.liveMissing", { events: live2.liveMissing.join(", ") }) })
    ] }),
    (on || running) && !live2?.answersIn && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: running ? "ok" : "outline", style: { fontSize: 11 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-slack-state": running ? "on" : "off", children: stateText }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(FieldRow, { label: t2("settings.conn.slack.wayLabel"), info: t2("settings.conn.slack.wayInfo"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("select", { "aria-label": t2("settings.conn.slack.wayLabel"), value: way, onChange: (e) => setWay(e.target.value), style: { ...inputStyle$3, maxWidth: 280 }, "data-slack-way": true, children: ["auto", ...SLACK_MODES].map((w2) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: w2, children: t2(`settings.conn.slack.wayChoice.${w2}`) }, w2)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, "data-slack-mode": mode, children: t2(`settings.conn.slack.way.${mode}`) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12 }, "data-slack-fields": shown2.join(" "), children: [
      shown2.includes("botToken") && /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: fieldName("botToken"), info: t2("settings.conn.slack.botTokenInfo"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", autoComplete: "off", value: botToken, onChange: (e) => stage2({ slackBotToken: e.target.value }), placeholder: "xoxb-...", style: monoInput, "data-slack-bot-token": true }) }),
      shown2.includes("appToken") && /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: fieldName("appToken"), info: t2("settings.conn.slack.appTokenInfo"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", autoComplete: "off", value: appToken, onChange: (e) => setAppToken(e.target.value), placeholder: "xapp-...", style: monoInput, "data-slack-app-token": true }) }),
      shown2.includes("signingSecret") && /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: fieldName("signingSecret"), info: t2("settings.conn.slack.signingSecretInfo"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", autoComplete: "off", value: signingSecret, onChange: (e) => stage2({ slackSigningSecret: e.target.value }), style: monoInput, "data-slack-signing-secret": true }) }),
      shown2.includes("channelId") && /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: fieldName("channelId"), info: t2("settings.conn.slack.channelInfo"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        SlackChannelPicker,
        {
          label: fieldName("channelId"),
          channels,
          picked: pickedChannels,
          typed: channelId,
          onPick: (ids) => stage2({ slackChannelId: joinSlackChannels(ids) }),
          onType: (raw2) => stage2({ slackChannelId: raw2 })
        }
      ) }),
      mode === "polling" && /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2("settings.connections.slackWay.checkEvery"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { "aria-label": t2("settings.connections.slackWay.checkEvery"), value: resolvePollSeconds(get("slackPollSeconds", 60)), onChange: (e) => stage2({ slackPollSeconds: Number(e.target.value) }), style: inputStyle$3, children: SLACK_POLL_CHOICES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: everyLabel(t2, s) }, s)) }) }),
      mode === "socket" && /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2("settings.connections.slackWay.catchupEvery"), info: t2("settings.connections.slackWay.catchupEveryHint"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { "aria-label": t2("settings.connections.slackWay.catchupEvery"), value: resolveCatchupSeconds(get("slackSocketCatchupSeconds", 300)), onChange: (e) => stage2({ slackSocketCatchupSeconds: Number(e.target.value) }), style: inputStyle$3, children: SLACK_CATCHUP_CHOICES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: everyLabel(t2, s) }, s)) }) }),
      mode === "webhook" && /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2("settings.connections.port"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "number", value: String(get("slackPort", 3847)), onChange: (e) => stage2({ slackPort: Number(e.target.value) || 3847 }), style: { ...monoInput, maxWidth: 110 } }) })
    ] }),
    mode === "webhook" && live2?.url && /* @__PURE__ */ jsxRuntimeExports.jsxs(FieldRow, { label: t2("settings.connections.requestUrl"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { readOnly: true, value: live2.url, onFocus: (e) => e.currentTarget.select(), style: monoInput }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: () => {
          void window.cth.copyToClipboard(live2.url ?? "");
        }, children: t2("common.copy") })
      ] }),
      running && /* @__PURE__ */ jsxRuntimeExports.jsx(BoundPortNote, { bound: live2 })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: () => {
        void test();
      }, disabled: testing, dataAttrs: { "data-slack-test-btn": "true" }, children: testing ? t2("settings.connections.diag.testing") : t2("settings.connections.diag.test") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Btn,
        {
          size: "sm",
          onClick: () => {
            void window.cth.copyToClipboard(slackAppManifestText());
            setManifestCopied(true);
            window.setTimeout(() => setManifestCopied(false), 2e3);
          },
          dataAttrs: { "data-slack-copy-manifest": "true" },
          children: manifestCopied ? t2("settings.conn.slack.manifestCopied") : t2("settings.conn.slack.copyManifest")
        }
      )
    ] }),
    testNote && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-700)" }, "data-slack-test": true, children: testNote }),
    live2?.lastError && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-status-blocked)" }, "data-slack-error": true, children: live2.lastError }),
    running && live2?.catchupError && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, "data-slack-catchup-off": true, children: t2("settings.conn.slack.catchupOff", { error: live2.catchupError }) }),
    pending2 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 11.5, color: "var(--cth-ink-500)" }, "data-slack-pending": true, children: t2("settings.conn.appliesOnSave") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Disclosure$1, { title: t2("settings.conn.slack.howTo"), dataAttr: "slack-howto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: t2("settings.conn.slack.manifestInfo") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { style: codeBox, "data-slack-steps": true, children: t2("settings.conn.slack.steps", { scopes: SLACK_BOT_SCOPES.socket.join(", "), events: SLACK_BOT_EVENTS.join(", "), handle: SLACK_BOT_HANDLE }) })
    ] })
  ] });
}
function SlackChannelPicker({ label: label2, channels, picked: picked2, typed, onPick, onType }) {
  const { t: t2 } = useTranslation();
  const [open2, setOpen] = reactExports.useState(false);
  const [choosing, setChoosing] = reactExports.useState(false);
  const boxRef = reactExports.useRef(null);
  const all = picked2.length === 0 && !choosing;
  const close = () => {
    setOpen(false);
    setChoosing(false);
  };
  reactExports.useEffect(() => {
    if (!open2) return;
    const down = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) close();
    };
    window.addEventListener("mousedown", down);
    return () => window.removeEventListener("mousedown", down);
  }, [open2]);
  const rows = [...channels.map((c) => ({ id: c.id, label: `#${c.name}` })), ...picked2.filter((id) => !channels.some((c) => c.id === id)).map((id) => ({ id, label: id }))];
  const nameOf = (id) => rows.find((r6) => r6.id === id)?.label ?? id;
  const summary = all ? t2("settings.conn.slack.allChannels") : picked2.length === 0 ? t2("settings.conn.slack.pickChannels") : picked2.length <= 2 ? picked2.map(nameOf).join(", ") : t2("settings.conn.slack.channelsCount", { n: picked2.length });
  const row2 = { display: "flex", alignItems: "center", gap: 8, padding: "4px 6px", fontSize: 12, borderRadius: 6 };
  const hint2 = { fontSize: 11, color: "var(--cth-ink-500)", padding: "4px 6px" };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: boxRef, style: { position: "relative" }, "data-slack-channels": true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        "aria-haspopup": "true",
        "aria-expanded": open2,
        "aria-label": label2,
        onClick: () => open2 ? close() : setOpen(true),
        style: { ...inputStyle$3, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, cursor: "pointer", textAlign: "left" },
        "data-slack-channels-button": true,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: summary }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: "10", height: "6", viewBox: "0 0 10 6", "aria-hidden": "true", style: { flexShrink: 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M1 1l4 4 4-4", fill: "none", stroke: "currentColor", strokeWidth: "1.5" }) })
        ]
      }
    ),
    open2 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        role: "group",
        "aria-label": label2,
        style: { position: "absolute", top: "calc(100% + 4px)", left: 0, right: 0, zIndex: 20, display: "flex", flexDirection: "column", gap: 2, padding: 6, maxHeight: 240, overflowY: "auto", border: "1px solid var(--cth-ink-300)", borderRadius: 8, background: "var(--cth-cream-100)", boxShadow: "0 6px 18px rgba(0,0,0,0.12)" },
        "data-slack-channels-menu": true,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: row2, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: all, onChange: (e) => {
              if (e.target.checked) {
                setChoosing(false);
                onPick([]);
              } else setChoosing(true);
            }, "data-slack-all-channels": true }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: t2("settings.conn.slack.allChannels") }),
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--cth-ink-500)" }, children: t2("settings.conn.slack.anyChannel") })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { borderTop: "1px solid var(--cth-ink-300)", margin: "4px 0" } }),
          channels.length > 0 ? rows.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { ...row2, opacity: all ? 0.5 : 1, cursor: all ? "not-allowed" : "pointer" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                type: "checkbox",
                disabled: all,
                checked: picked2.includes(c.id),
                onChange: (e) => {
                  setChoosing(true);
                  onPick(e.target.checked ? [...picked2, c.id] : picked2.filter((x) => x !== c.id));
                }
              }
            ),
            c.label
          ] }, c.id)) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            !all && /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: typed, onChange: (e) => onType(e.target.value), placeholder: "C0123ABCD, C0456EFGH", "aria-label": label2, style: monoInput, "data-slack-channel": true }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: hint2, children: t2("settings.conn.slack.listChannels") })
          ] }),
          !all && picked2.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: hint2, children: t2("settings.conn.slack.noneMeansAll") })
        ]
      }
    )
  ] });
}
function SlackWhoAnswers({ config: config2, godName }) {
  const { t: t2 } = useTranslation();
  const { draft, get } = useField(config2);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 12 }, "data-slack-who": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2("integrations.hub.in.who"), info: t2("settings.conn.slack.answeredByInfo", { godName }), children: /* @__PURE__ */ jsxRuntimeExports.jsx(AgentPicker, { value: get("responder", ""), onChange: (id) => draft?.stage({ responder: id }), label: t2("integrations.hub.in.who"), godName }) }) });
}
function everyLabel(t2, s) {
  if (s === 0) return t2("settings.connections.slackWay.off");
  if (s < 60) return t2("settings.connections.slackWay.everySeconds", { n: s });
  if (s === 60) return t2("settings.connections.slackWay.everyMinute");
  if (s < 3600) return t2("settings.connections.slackWay.everyMinutes", { n: Math.round(s / 60) });
  return t2("settings.connections.slackWay.everyHour");
}
const sourceOf = (w2) => w2.source ?? "custom";
const WEBHOOKS_TASK = "webhooks:save";
const pending$1 = { hooks: null, tokens: {}, stale: false, removed: [] };
function useInboundHooks(config2) {
  const { t: t2 } = useTranslation();
  const draft = useSettingsDraft();
  const agents = useStore((s) => s.agents);
  const stored = useStore((s) => s.webhookTriggers);
  const setStored = useStore((s) => s.setWebhookTriggers);
  const [, bump2] = reactExports.useState(0);
  const [status, setStatus] = reactExports.useState(null);
  if ((pending$1.hooks || Object.keys(pending$1.tokens).length) && draft && !draft.hasTask(WEBHOOKS_TASK)) {
    pending$1.hooks = null;
    pending$1.tokens = {};
    pending$1.stale = false;
    pending$1.removed = [];
  }
  const hooks = pending$1.hooks ?? stored;
  const telegramTokens = pending$1.tokens;
  reactExports.useEffect(() => {
    const load2 = () => {
      void listWebhooks().then((list2) => {
        if (Array.isArray(list2)) setStored(list2);
      });
    };
    load2();
    return window.cth.onWebhooksChanged?.(() => {
      if (pending$1.hooks) {
        pending$1.stale = true;
        bump2((v2) => v2 + 1);
      }
      load2();
    });
  }, [setStored]);
  reactExports.useEffect(() => {
    let alive = true;
    const tick2 = () => {
      void webhooksStatus().then((s) => {
        if (alive) setStatus(s);
      });
    };
    tick2();
    const id = window.setInterval(tick2, 2e3);
    return () => {
      alive = false;
      window.clearInterval(id);
    };
  }, []);
  const save = async () => {
    if (pending$1.hooks && pending$1.stale) throw new Error(t2("settings.conn.inbound.changedByAgent"));
    if (pending$1.hooks) {
      const removed = new Set(pending$1.removed);
      const saved = await saveWebhooks(pending$1.hooks.filter((w2) => !removed.has(w2.id)));
      if (!saved) throw new Error(t2("settings.integ.saveFailed"));
      useStore.getState().setWebhookTriggers(saved);
      pending$1.hooks = null;
      pending$1.removed = [];
    }
    const errors = [];
    for (const [id, token] of Object.entries(pending$1.tokens)) {
      if (!token.trim()) {
        delete pending$1.tokens[id];
        continue;
      }
      let r6 = await window.cth.telegramSetWebhook(id, token);
      for (let i8 = 0; i8 < 5 && !r6.ok && r6.error === "no-public-url"; i8++) {
        await new Promise((res) => setTimeout(res, 2e3));
        r6 = await window.cth.telegramSetWebhook(id, token);
      }
      if (r6.ok) delete pending$1.tokens[id];
      else errors.push(t2("settings.integ.telegram.registerFailed", { error: r6.error ?? "?" }));
    }
    if (errors.length) throw new Error(errors.join(" "));
  };
  const touch = () => {
    draft?.setTask(WEBHOOKS_TASK, save);
    bump2((v2) => v2 + 1);
  };
  const setHooks = (next) => {
    pending$1.hooks = next;
    touch();
  };
  const reload = () => {
    pending$1.hooks = null;
    pending$1.stale = false;
    pending$1.removed = [];
    if (!Object.keys(pending$1.tokens).length) draft?.setTask(WEBHOOKS_TASK, null);
    void listWebhooks().then((list2) => {
      if (Array.isArray(list2)) setStored(list2);
    });
    bump2((v2) => v2 + 1);
  };
  const setToken = (id, v2) => {
    pending$1.tokens = { ...pending$1.tokens, [id]: v2 };
    touch();
  };
  const urlOf = (id) => status?.endpoints?.find((e) => e.id === id)?.url ?? "";
  const patchHook = (id, p) => setHooks(hooks.map((w2) => w2.id === id ? { ...w2, ...p } : w2));
  const removeHook = (id) => {
    pending$1.removed = [...pending$1.removed.filter((x) => x !== id), id];
    setHooks(pending$1.hooks ?? hooks);
  };
  const undoRemove = (id) => {
    pending$1.removed = pending$1.removed.filter((x) => x !== id);
    setHooks(pending$1.hooks ?? hooks);
  };
  const addRow = (w2) => setHooks([...(pending$1.hooks ?? hooks).filter((x) => x.id !== w2.id), w2]);
  const isRemoved = (id) => pending$1.removed.includes(id);
  const creatingSince = reactExports.useRef({});
  const addressState = (w2) => {
    const saved = stored.find((x) => x.id === w2.id);
    const url = urlOf(w2.id);
    const waiting2 = !!saved && saved.enabled && !url;
    if (!waiting2) delete creatingSince.current[w2.id];
    else if (creatingSince.current[w2.id] === void 0) creatingSince.current[w2.id] = Date.now();
    return rowAddressState({
      saved: !!saved,
      enabled: !!saved?.enabled,
      url,
      starting: status?.starting === true,
      error: status?.error,
      creatingForMs: waiting2 ? Date.now() - (creatingSince.current[w2.id] ?? Date.now()) : 0
    });
  };
  const [retrying, setRetrying] = reactExports.useState(false);
  const retry = () => {
    setRetrying(true);
    creatingSince.current = {};
    void window.cth.webhooksRetry().catch(() => void 0).then(() => webhooksStatus()).then((st2) => {
      setStatus(st2);
      setRetrying(false);
    });
  };
  const add2 = async (f, telegramToken) => {
    const secret = await generateWebhookSecret();
    const w2 = webhookFromForm(f, newWebhook(secret, hooks.length));
    pending$1.hooks = [...hooks, w2];
    if (f.source === "telegram" && telegramToken.trim()) pending$1.tokens = { ...pending$1.tokens, [w2.id]: telegramToken.trim() };
    touch();
    return w2;
  };
  const agentName = (id) => tempReceiverLabel(id, agents, receiverWords(t2)) ?? (id && agents.find((a) => a.id === id && !a.archived)?.name || t2("settings.integ.defaultAgent"));
  const responder = draft ? draft.value("webhookResponder", config2.webhookResponder ?? "") : config2.webhookResponder ?? "";
  const running = status?.running === true;
  return {
    hooks,
    stored,
    status,
    running,
    telegramTokens,
    stale: pending$1.stale && !!pending$1.hooks,
    urlOf,
    patchHook,
    removeHook,
    undoRemove,
    addRow,
    isRemoved,
    addressState,
    retrying,
    retry,
    reload,
    setToken,
    add: add2,
    agentName,
    responder
  };
}
function WebhookSetup({ api: api2, hook: w2 }) {
  const { t: t2 } = useTranslation();
  const { codeBox } = settingsChrome(useSettingsChrome());
  const nav2 = useOptionalPaneNav();
  const { status, running, urlOf, addressState, retrying, retry, patchHook, isRemoved, telegramTokens, setToken, stale, reload } = api2;
  const s = sourceOf(w2);
  const gone = isRemoved(w2.id);
  const addr = addressState(w2);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12, ...gone ? { opacity: 0.75 } : {} }, "data-integ-row": w2.id, "data-integ-source": s, "data-integ-address": addr, ...gone ? { "data-integ-removed": "true" } : {}, children: [
    stale && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "alert", style: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", fontSize: 12.5, color: "var(--cth-status-blocked)" }, "data-inbound-stale": true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1, minWidth: 200 }, children: t2("settings.conn.inbound.changedByAgent") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: reload, dataAttrs: { "data-inbound-reload": "true" }, children: t2("settings.conn.inbound.reload") })
    ] }),
    gone ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-status-blocked)" }, "data-integ-removed-note": true, children: t2("settings.conn.inbound.deleteOnSave") }) : /* @__PURE__ */ jsxRuntimeExports.jsx(AddressLine, { state: addr, url: urlOf(w2.id), error: status?.error, retrying, onRetry: retry }),
    running && /* @__PURE__ */ jsxRuntimeExports.jsx(BoundPortNote, { bound: status }),
    s !== "custom" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 11.5, color: "var(--cth-ink-500)" }, "data-integ-inbound": true, children: t2(`settings.integ.${s}.inboundOnly`) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      EndpointEditor,
      {
        hook: w2,
        url: urlOf(w2.id),
        onPatch: (p) => patchHook(w2.id, p),
        telegramToken: s === "telegram" ? telegramTokens[w2.id] ?? "" : void 0,
        onTelegramToken: (v2) => setToken(w2.id, v2)
      }
    ),
    s !== "custom" && /* @__PURE__ */ jsxRuntimeExports.jsx(Disclosure$1, { title: t2("settings.integ.howTo"), dataAttr: `integ-howto-${s}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { style: codeBox, children: t2(`settings.integ.${s}.steps`) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1, minWidth: 200, fontSize: 12, color: "var(--cth-ink-500)" }, children: t2("settings.integ.list.same") }),
      nav2 && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "ghost", onClick: () => nav2.go("automations"), children: t2("settings.integ.list.open") })
    ] })
  ] });
}
function WebhookSwitch({ api: api2, hook: w2 }) {
  const { t: t2 } = useTranslation();
  const gone = api2.isRemoved(w2.id);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }, "data-webhook-controls": true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12.5, fontWeight: 500, color: "var(--cth-ink-700)" }, children: w2.enabled ? t2("integrations.screen.on") : t2("integrations.screen.off") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on: w2.enabled, onChange: (enabled) => api2.patchHook(w2.id, { enabled }), label: t2("settings.integ.enabled", { name: w2.name }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(DeleteControl, { gone, name: w2.name, onDelete: () => api2.removeHook(w2.id), onUndo: () => api2.undoRemove(w2.id) })
  ] });
}
function WebhookWhoAnswers({ api: api2, hook: w2, godName }) {
  const { t: t2 } = useTranslation();
  const draft = useSettingsDraft();
  const { responder, patchHook } = api2;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14 }, "data-webhook-who": true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0, fontSize: 13, lineHeight: 1.5, color: "var(--cth-ink-700)", maxWidth: 560 }, children: t2("integrations.screen.who.webhookLead", { godName }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2("integrations.screen.who.thisWebhook"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(AgentPicker, { value: w2.to ?? "", onChange: (to) => patchHook(w2.id, { to }), label: t2("settings.conn.answeredBy"), godName }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(FieldRow, { label: t2("settings.conn.inbound.defaultAgent"), info: t2("settings.conn.webhook.answeredByInfo", { godName }), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(AgentPicker, { value: responder, onChange: (id) => draft?.stage({ webhookResponder: id }), label: t2("settings.conn.inbound.defaultAgent"), godName }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: t2("integrations.screen.who.defaultShared") })
    ] })
  ] });
}
function AddInboundSheet({ initial: initial2, godName, onClose, onAdd }) {
  const { t: t2 } = useTranslation();
  const { codeBox } = settingsChrome(useSettingsChrome());
  const [f, setF] = reactExports.useState(initial2);
  const [telegramToken, setTelegramToken] = reactExports.useState("");
  const set2 = (p) => setF((x) => ({ ...x, ...p }));
  const custom = f.source === "custom";
  const problem = inboundFormProblem(f);
  const changeType = (source) => {
    const sampleName = (s) => s === "custom" ? "" : t2(`settings.integ.${s}.title`);
    set2({ source, name: f.name === sampleName(f.source) ? sampleName(source) : f.name });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Sheet, { onClose, width: 600, zIndex: 320, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, padding: "14px 18px", borderBottom: "1px solid var(--cth-ink-300)" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { style: { margin: 0, fontSize: 15, fontWeight: 600, color: "var(--cth-ink-900)", flex: 1 }, children: t2("settings.conn.inbound.form.title") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CloseX, { onClick: onClose, title: t2("common.cancel") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: 18, display: "flex", flexDirection: "column", gap: 14, overflowY: "auto", minHeight: 0 }, "data-inbound-form": true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2("settings.conn.inbound.form.type"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { "aria-label": t2("settings.conn.inbound.form.type"), value: f.source, onChange: (e) => changeType(e.target.value), style: { ...inputStyle$3, maxWidth: 280 }, "data-inbound-type": true, children: WEBHOOK_SOURCES.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: t2(`settings.conn.inbound.form.typeChoice.${s}`) }, s)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2("settings.integ.field.name"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: f.name, onChange: (e) => set2({ name: e.target.value }), placeholder: t2("settings.integ.custom.namePlaceholder"), style: inputStyle$3, "data-inbound-name": true }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2("settings.integ.field.description"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: f.description, onChange: (e) => set2({ description: e.target.value }), placeholder: t2("settings.integ.custom.descriptionPlaceholder"), style: inputStyle$3 }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2("settings.conn.inbound.form.accepts"), info: custom ? t2("settings.conn.inbound.form.acceptsInfo") : void 0, children: custom ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { borderRadius: 8, border: "1px solid var(--cth-ink-300)", overflow: "hidden" }, "data-inbound-schema": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(JsonEditor, { value: f.schema, onChange: (schema) => set2({ schema }) }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12.5, color: "var(--cth-ink-700)" }, "data-inbound-accepts": f.source, children: t2(`settings.conn.inbound.form.acceptsService.${f.source}`) }) }),
      problem === "schema" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-status-blocked)" }, children: t2("settings.conn.inbound.form.badSchema") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2("settings.conn.inbound.form.auth"), children: custom ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { "aria-label": t2("settings.conn.inbound.form.auth"), value: f.auth, onChange: (e) => set2({ auth: e.target.value }), style: { ...inputStyle$3, maxWidth: 320 }, "data-inbound-auth": true, children: WEBHOOK_AUTHS.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: a, children: t2(`settings.conn.inbound.form.authChoice.${a}`) }, a)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { style: { ...codeBox, margin: 0 }, "data-inbound-auth-example": true, children: authHeaderExample(f.auth) })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12.5, color: "var(--cth-ink-700)" }, children: t2(`settings.conn.inbound.form.authService.${f.source}`) }) }),
      f.source === "telegram" && /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2("settings.integ.telegram.botToken"), info: t2("settings.integ.telegram.botTokenInfo"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", autoComplete: "off", value: telegramToken, onChange: (e) => setTelegramToken(e.target.value), placeholder: "123456789:AA...", style: monoInput }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2("settings.conn.inbound.form.goesTo"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(AgentPicker, { value: f.to, onChange: (to) => set2({ to }), label: t2("settings.conn.inbound.form.goesTo"), godName }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2("settings.conn.inbound.form.prompt"), info: t2("settings.integ.promptInfo"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: f.prompt, onChange: (e) => set2({ prompt: e.target.value }), placeholder: t2(`settings.integ.promptPlaceholder.${f.source}`), style: { ...textareaStyle$2, minHeight: 64 }, "data-inbound-prompt": true }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: t2("settings.conn.inbound.form.afterSave") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, padding: "12px 18px", borderTop: "1px solid var(--cth-ink-300)" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { onClick: onClose, children: t2("common.cancel") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "primary", disabled: problem !== null, onClick: () => onAdd(f, telegramToken), dataAttrs: { "data-inbound-confirm": "true" }, children: t2("settings.conn.inbound.form.confirm") })
    ] })
  ] });
}
function EndpointEditor({ hook: w2, url, onPatch, telegramToken, onTelegramToken }) {
  const { t: t2 } = useTranslation();
  const [showSecret, setShowSecret] = reactExports.useState(false);
  const modes = reactExports.useMemo(() => TRIGGER_MODES, []);
  const custom = (w2.source ?? "custom") === "custom";
  const auth = w2.auth ?? "header";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 10 }, "data-integ-endpoint": w2.id, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2("settings.integ.field.name"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: w2.name, onChange: (e) => onPatch({ name: e.target.value }), style: inputStyle$3 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2("settings.integ.field.description"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: w2.description ?? "", onChange: (e) => onPatch({ description: e.target.value }), style: inputStyle$3 }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2("settings.integ.field.url"), info: t2("settings.integ.urlInfo"), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { readOnly: true, value: url || t2("settings.integ.urlAfterSave"), onFocus: (e) => e.currentTarget.select(), style: { ...monoInput, color: url ? "var(--cth-ink-900)" : "var(--cth-ink-500)" }, "data-integ-url": true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: !url, onClick: () => {
        void window.cth.copyToClipboard(url);
      }, children: t2("common.copy") })
    ] }) }),
    custom && /* @__PURE__ */ jsxRuntimeExports.jsxs(FieldRow, { label: t2("settings.conn.inbound.form.auth"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("select", { "aria-label": t2("settings.conn.inbound.form.auth"), value: auth, onChange: (e) => onPatch({ auth: e.target.value }), style: { ...inputStyle$3, maxWidth: 320 }, "data-integ-auth": true, children: WEBHOOK_AUTHS.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: a, children: t2(`settings.conn.inbound.form.authChoice.${a}`) }, a)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 11.5, color: "var(--cth-ink-500)", fontFamily: "var(--cth-font-mono)" }, children: authHeaderExample(auth) })
    ] }),
    w2.source !== "telegram" && /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2("settings.integ.field.secret"), info: t2(`settings.integ.secretInfo.${w2.source ?? "custom"}`), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: showSecret ? "text" : "password", readOnly: w2.source !== "linear", value: w2.secret, onChange: (e) => onPatch({ secret: e.target.value.trim() }), onFocus: (e) => e.currentTarget.select(), style: monoInput, "data-integ-secret": w2.source ?? "custom" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: () => setShowSecret((v2) => !v2), children: showSecret ? t2("common.hide") : t2("common.show") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: () => {
        void window.cth.copyToClipboard(w2.secret);
      }, children: t2("common.copy") })
    ] }) }),
    telegramToken !== void 0 && onTelegramToken && /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2("settings.integ.telegram.botToken"), info: t2("settings.integ.telegram.botTokenInfo"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", autoComplete: "off", value: telegramToken, onChange: (e) => onTelegramToken(e.target.value), placeholder: "123456789:AA...", style: monoInput, "data-integ-telegram-token": true }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2("settings.integ.field.prompt"), info: t2("settings.integ.promptInfo"), children: /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: w2.prompt ?? "", onChange: (e) => onPatch({ prompt: e.target.value }), placeholder: t2(`settings.integ.promptPlaceholder.${w2.source ?? "custom"}`), style: { ...textareaStyle$2, minHeight: 56 } }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Disclosure$1, { title: t2("settings.integ.more"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2("settings.connections.mode"), info: modes.find((m) => m.value === w2.mode)?.blurb, children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { "aria-label": t2("settings.connections.mode"), value: w2.mode, onChange: (e) => onPatch({ mode: e.target.value }), style: { ...inputStyle$3, maxWidth: 240 }, children: modes.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: m.value, children: m.label }, m.value)) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on: w2.guardrails === true, onChange: (guardrails) => onPatch({ guardrails }), label: t2("settings.integ.guardrails") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12.5, color: "var(--cth-ink-900)" }, children: t2("settings.integ.guardrails") })
      ] })
    ] })
  ] });
}
function DeleteControl({ gone, name: name2, onDelete, onUndo }) {
  const { t: t2 } = useTranslation();
  const [asking2, setAsking] = reactExports.useState(false);
  if (gone) return /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: onUndo, dataAttrs: { "data-integ-undo": "true" }, children: t2("settings.conn.inbound.undo") });
  if (!asking2) return /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "ghost", onClick: () => setAsking(true), title: t2("settings.conn.inbound.deleteNamed", { name: name2 }), dataAttrs: { "data-integ-delete": "true" }, children: t2("settings.conn.inbound.delete") });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6 }, role: "group", "aria-label": t2("settings.conn.inbound.deleteNamed", { name: name2 }), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: () => setAsking(false), children: t2("settings.conn.inbound.keep") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "danger", onClick: () => {
      setAsking(false);
      onDelete();
    }, dataAttrs: { "data-integ-delete-confirm": "true" }, children: t2("settings.conn.inbound.deleteConfirm") })
  ] });
}
function AddressLine({ state: state2, url, error, retrying, onRetry }) {
  const { t: t2 } = useTranslation();
  if (state2 === "unsaved") return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, "data-integ-address-line": "unsaved", children: t2("settings.integ.urlAfterSave") });
  if (state2 === "off") return null;
  if (state2 === "ready") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, minWidth: 0 }, "data-integ-address-line": "ready", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("code", { style: { fontFamily: "var(--cth-font-mono)", fontSize: 11.5, color: "var(--cth-ink-700)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", minWidth: 0 }, children: url }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "ghost", onClick: () => {
        void window.cth.copyToClipboard(url);
      }, children: t2("common.copy") })
    ] });
  }
  if (state2 === "creating" || retrying) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { role: "status", style: { display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--cth-ink-700)" }, "data-integ-address-line": "creating", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: "@keyframes md-inbound-spin { to { transform: rotate(360deg); } }" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, style: { width: 12, height: 12, borderRadius: "50%", border: "2px solid var(--cth-ink-300)", borderTopColor: "var(--cth-ink-700)", animation: "md-inbound-spin 0.8s linear infinite" } }),
      t2("settings.conn.inbound.creatingAddress")
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "alert", style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", fontSize: 12, color: "var(--cth-status-blocked)" }, "data-integ-address-line": "failed", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1, minWidth: 160 }, children: error ? t2("settings.conn.inbound.addressFailed", { error }) : t2("settings.conn.inbound.addressTimedOut") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: onRetry, dataAttrs: { "data-integ-retry": "true" }, children: t2("settings.conn.inbound.retry") })
  ] });
}
const GIT_TEMPLATE_ID = "git-https";
const GIT_HOST_START = "https://github.com";
const isGitConnection = (rec) => rec.templateId === GIT_TEMPLATE_ID;
function gitHostOf(url) {
  if (typeof url !== "string" || url.length === 0 || url.length > 2048) return null;
  if (/[\\\s\u0000-\u001f\u007f]/.test(url)) return null;
  if (!/^https:\/\/[^/?#@:]/i.test(url)) return null;
  let u;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  if (u.protocol !== "https:" || u.hostname === "" || u.username !== "" || u.password !== "") return null;
  return u.host.toLowerCase();
}
function gitConnectionHost(baseUrl) {
  const host = gitHostOf(baseUrl);
  if (!host) return null;
  const u = new URL(baseUrl);
  return u.pathname.replace(/\/+$/, "") === "" && u.search === "" && u.hash === "" ? host : null;
}
function gitAddressProblem(baseUrl) {
  if (gitConnectionHost(baseUrl)) return null;
  return gitHostOf(baseUrl) ? "host-only" : "not-https";
}
function gitHostTaken(rec, others) {
  if (!isGitConnection(rec)) return null;
  const host = gitConnectionHost(rec.baseUrl);
  if (!host) return null;
  return others.some((o) => o.id !== rec.id && isGitConnection(o) && gitConnectionHost(o.baseUrl) === host) ? host : null;
}
function templateNameKey(tpl) {
  if (tpl.idSuggestion === GIT_TEMPLATE_ID) return "pro.conn.kind.git";
  return tpl.kind === "github" ? "pro.conn.kind.github" : null;
}
const OFFICE_KEY_MAX_CHARS = 64 * 1024;
const NOT_SAVED$1 = "office.conn.head.notSaved";
function officeSaveWords(code, office2, provider, host = "") {
  const say2 = (key, head2 = NOT_SAVED$1, write = false, vars = {}) => ({ head: head2, key: `office.conn.${key}`, vars: { office: office2, ...vars }, write });
  switch (code) {
    case "no_secret_store":
      return say2("noStore", NOT_SAVED$1, true);
    case "secret_store_damaged":
      return say2("keysUnreadable", NOT_SAVED$1, true);
    case "key_needs_check":
      return say2("providerAddress", NOT_SAVED$1, false, { provider });
    case "address_has_key":
      return say2("addressHasKey");
    case "not_saved":
      return say2("notSaved");
    case "record_left":
      return say2("keyNotSaved", "office.conn.head.keyNotSaved");
    case "git_not_https":
      return say2("git.host.notHttps");
    case "git_host_only":
      return say2("git.host.hostOnly");
    case "git_host_taken":
      return say2("git.host.taken", NOT_SAVED$1, false, { host });
    case "office_unreachable":
      return say2("unconfirmed", "office.conn.head.unconfirmed");
    default:
      return null;
  }
}
function officeKeyTooLong(secret, office2) {
  return secret.length > OFFICE_KEY_MAX_CHARS ? { head: NOT_SAVED$1, key: "office.conn.keyTooLong", vars: { office: office2 }, write: false } : null;
}
function officeRemoveWords(code, office2) {
  return code === "not_removed" ? { head: "office.conn.head.notRemoved", key: "office.conn.notRemoved", vars: { office: office2 }, write: false } : null;
}
const OFFICE_CONN_TWINS = {
  "pro.conn.secretNote": "office.conn.secretNote",
  "pro.conn.empty": "office.conn.empty",
  "pro.conn.userHint": "office.conn.userHint"
};
function connKey(key, inOffice) {
  return inOffice && Object.hasOwn(OFFICE_CONN_TWINS, key) ? OFFICE_CONN_TWINS[key] : key;
}
const GITHUB_HOST = "github.com";
const GITHUB_API = "https://api.github.com";
function isGithubToken(r6) {
  return r6.kind === "github" && r6.authType === "github" && r6.baseUrl.replace(/\/+$/, "") === GITHUB_API;
}
function servesGithub(r6) {
  return isGithubToken(r6) || isGitConnection(r6) && gitConnectionHost(r6.baseUrl) === GITHUB_HOST;
}
const BOTH = /* @__PURE__ */ new Set(["linear", "jira", "sentry"]);
const serviceKind = (id) => id && BOTH.has(id) ? "both" : "use";
const kindShown = (kind, filter) => filter === null || kind === "both" || kind === filter;
const SIGN_IN_SERVICES = ["google-mail", "google-calendar", "google-drive", "notion", "github", "linear", "jira", "slack"];
function nangoServices(fromConsole, label2) {
  const seen2 = /* @__PURE__ */ new Set();
  const listed2 = [];
  for (const s of fromConsole ?? []) {
    const id = typeof s?.id === "string" ? s.id.trim() : "";
    if (!id || seen2.has(id)) continue;
    seen2.add(id);
    listed2.push({ ...s, id, name: typeof s.name === "string" && s.name.trim() || label2(id) });
  }
  return listed2.length ? listed2 : SIGN_IN_SERVICES.map((id) => ({ id, name: label2(id) }));
}
function nangoCards(services, offer, rows) {
  const cards = services.map((s) => ({ ...s, offer: offer(s.id), connectionId: rows.find((r6) => r6.provider === s.id)?.connectionId ?? null }));
  const later = (c) => c.offer === "soon" && !c.connectionId;
  return [...cards.filter((c) => !later(c)), ...cards.filter(later)];
}
function drawableLogo(url) {
  const u = typeof url === "string" ? url.trim() : "";
  if (/^data:image\/(png|jpeg|gif|webp|svg\+xml)[;,]/i.test(u)) return u;
  return u.startsWith("https://app.harnessmd.com/") ? u : null;
}
function tileLetter(name2) {
  const m = /[\p{L}\p{N}]/u.exec(name2);
  return m ? m[0].toUpperCase() : "?";
}
const LIST_ORDER = ["slack", "github", "linear", "jira", "monday", "notion", "confluence", "stripe", "sentry", "hubspot", "razorpay"];
function workingFirst(rows) {
  const rank2 = (r6) => {
    if (r6.soon) return LIST_ORDER.length + 2;
    const id = r6.key.split(":").pop() ?? "";
    if (id === "my-api") return LIST_ORDER.length + 1;
    const at2 = LIST_ORDER.indexOf(id);
    return at2 < 0 ? LIST_ORDER.length : at2;
  };
  return rows.map((r6, i8) => ({ r: r6, i: i8 })).sort((a, b) => rank2(a.r) - rank2(b.r) || a.i - b.i).map((x) => x.r);
}
function connectNeeds(d) {
  return { baseUrl: !d.baseUrl.trim() || d.baseUrl.includes("your-domain"), user: d.authType === "basic" && !d.authUser.trim() };
}
const OWN_TOKEN_WORD = /* @__PURE__ */ new Set(["jira", "confluence", "razorpay"]);
const keepsTokenWord = (templateId) => !!templateId && OWN_TOKEN_WORD.has(templateId);
function githubRecords(records) {
  const served = records.filter(servesGithub);
  return { api: served.find(isGithubToken) ?? null, git: served.find((r6) => !isGithubToken(r6)) ?? null };
}
const GITHUB_EVENT_WORD = { pull_request: "pr", issues: "issues", checks_failed: "checks", push: "push" };
const githubEventsOn = (events) => events ?? GITHUB_WEBHOOK_EVENTS;
function githubEventsAfter(events, event, on) {
  const had = githubEventsOn(events);
  return GITHUB_WEBHOOK_EVENTS.filter((e) => e === event ? on : had.includes(e));
}
const CUSTOM_AUTH = API_AUTH_MODES;
const authOf = (d) => apiAuthOf(d);
const authChoices = (tpl) => tpl && !CUSTOM_AUTH.includes(tpl.authType) ? [tpl.authType, ...CUSTOM_AUTH] : [...CUSTOM_AUTH];
const connTaskId = (id) => `conn:${id}`;
const connRemoveTaskId = (id) => `conn-remove:${id}`;
const isGitTemplate = (x) => isGitConnection({ templateId: x.idSuggestion });
const blankCustom = (x) => x.kind === "custom-rest" && !x.baseUrl;
const templateName = (t2, x) => {
  const key = templateNameKey(x);
  return key ? t2(key) : x.label;
};
const wordsText = (t2, w2) => `${t2(w2.head)} ${t2(w2.key, w2.vars)}`;
function useFmtTest() {
  const { t: t2 } = useTranslation();
  return (r6) => {
    if (r6.ok) return r6.status ? t2("pro.conn.okStatus", { status: r6.status }) : t2("pro.conn.ok");
    const verdict = testVerdict(r6.status);
    if (verdict === "key_rejected") return t2("pro.conn.keyRejected", { status: r6.status });
    if (verdict === "not_found") return t2("pro.conn.pathNotFound");
    return t2("pro.conn.fail", { error: [r6.error, r6.status].filter(Boolean).join(" ") });
  };
}
function useConnectionDraft({ record: record2, template, templates, records, onSaved, onRemoved, stageOnOpen = true }) {
  const { t: t2 } = useTranslation();
  const settings = useSettingsDraft();
  const [busy, setBusy] = reactExports.useState(false);
  const win = useWindowOffice();
  const inOffice = win.known && win.inOffice;
  const winRef = reactExports.useRef({ name: win.name, inOffice });
  winRef.current = { name: win.name, inOffice };
  const ck = (key) => connKey(key, winRef.current.inOffice);
  const [refused2, setRefused] = reactExports.useState(null);
  const [notRemoved, setNotRemoved] = reactExports.useState(null);
  const [typedTest, setTypedTest] = reactExports.useState(null);
  const freeId = (seed2) => {
    const taken = new Set((records ?? []).map((r6) => r6.id));
    const base2 = slugify(seed2);
    let id = base2;
    for (let n = 2; taken.has(id); n += 1) id = slugify(`${base2}-${n}`);
    return id;
  };
  const fromTemplate = (tpl2) => ({
    isNew: true,
    id: freeId(tpl2.idSuggestion || tpl2.label),
    label: isGitTemplate(tpl2) ? t2("pro.conn.kind.git") : blankCustom(tpl2) ? t2("integrations.screen.addSheet.customApi") : tpl2.label,
    kind: tpl2.kind,
    baseUrl: isGitTemplate(tpl2) ? GIT_HOST_START : tpl2.baseUrl,
    authType: tpl2.authType,
    authHeader: tpl2.authHeader ?? "",
    authPrefix: tpl2.authPrefix ?? "",
    authQuery: tpl2.authQuery ?? "",
    authUser: tpl2.authUser ?? "",
    templateId: tpl2.idSuggestion,
    probePath: tpl2.probePath ?? "",
    enabled: true,
    hasSecret: false,
    createdAt: Date.now(),
    secret: ""
  });
  const fromRecord = (r6) => ({
    isNew: false,
    id: r6.id,
    label: r6.label,
    kind: r6.kind,
    baseUrl: r6.baseUrl,
    authType: r6.authType,
    authHeader: r6.authHeader ?? "",
    authPrefix: r6.authPrefix ?? "",
    authQuery: r6.authQuery ?? "",
    authUser: r6.authUser ?? "",
    templateId: r6.templateId,
    probePath: r6.probePath ?? "",
    enabled: r6.enabled,
    hasSecret: r6.hasSecret,
    createdAt: r6.createdAt,
    secret: ""
  });
  const [start2] = reactExports.useState(() => record2 ? fromRecord(record2) : template ? fromTemplate(template) : null);
  const [draft, setDraft] = reactExports.useState(start2);
  const idOf = (d) => d.isNew ? slugify(d.id || d.label) : d.id;
  const validate = (d) => {
    if (!d.label.trim()) return t2(ck("pro.conn.errLabel"));
    if (isGitConnection(d)) {
      const address = gitAddressProblem(d.baseUrl.trim());
      if (address) return t2(address === "host-only" ? "office.conn.git.host.hostOnly" : "office.conn.git.host.notHttps");
      const taken = gitHostTaken({ id: idOf(d), templateId: d.templateId, baseUrl: d.baseUrl.trim() }, records ?? []);
      if (taken) return t2("office.conn.git.host.taken", { office: winRef.current.name, host: taken });
    }
    if (d.kind === "custom-rest") {
      const u = d.baseUrl.trim();
      if (!/^https:\/\//.test(u) && !/^http:\/\/(127\.0\.0\.1|localhost|\[::1\])(:\d+)?(\/|$)/.test(u)) return t2(ck("pro.conn.errUrl"));
    }
    const bad = validateApiAuth(authOf(d));
    if (bad === "header") return t2(ck("pro.conn.errHeader"));
    if (bad === "prefix") return t2(ck("pro.conn.errPrefix"));
    if (bad === "param") return t2(ck("pro.conn.errParam"));
    if (bad === "user") return t2(ck("pro.conn.errUser"));
    if (d.isNew && (records ?? []).some((r6) => r6.id === idOf(d))) return t2(ck("pro.conn.errDuplicate"));
    return null;
  };
  const recordOf = (d) => {
    const now2 = Date.now();
    const id = idOf(d);
    const at2 = d.authType;
    return {
      id,
      label: d.label.trim(),
      kind: d.kind,
      baseUrl: d.baseUrl.trim(),
      authType: at2,
      authHeader: at2 === "header" || at2 === "prefix" ? d.authHeader.trim() : void 0,
      authPrefix: at2 === "prefix" ? d.authPrefix.trim() : void 0,
      authQuery: at2 === "query" ? d.authQuery.trim() : void 0,
      authUser: at2 === "basic" ? d.authUser.trim() : void 0,
      secretRef: authTypeNeedsSecret(at2) ? `int:${id}` : void 0,
      templateId: d.templateId,
      probePath: d.probePath.trim() || void 0,
      enabled: d.enabled,
      createdAt: d.isNew ? now2 : d.createdAt,
      updatedAt: now2
    };
  };
  const saveTask = (d) => async () => {
    const v2 = validate(d);
    if (v2) throw new Error(v2);
    const id = idOf(d);
    const record22 = recordOf(d);
    const office2 = winRef.current;
    setRefused(null);
    const long = office2.inOffice ? officeKeyTooLong(d.secret, office2.name) : null;
    if (long) {
      setRefused(long);
      throw new Error(wordsText(t2, long));
    }
    const res = await integrationsClient.save(record22, d.secret.trim() ? d.secret : void 0);
    if (!res.ok) {
      const tpl2 = resolveTemplate(templates, d);
      const words2 = office2.inOffice ? officeSaveWords(res.code, office2.name, tpl2?.label ?? t2(ck(`pro.conn.kind.${d.kind}`)), gitConnectionHost(d.baseUrl.trim()) ?? "") : null;
      if (words2) {
        setRefused(words2);
        throw new Error(wordsText(t2, words2));
      }
      throw new Error(res.error || t2(ck("pro.conn.saveFailed")));
    }
    if (d.secret.trim()) recordConnTest(id, null);
    setDraft((x) => x ? { ...x, secret: "", hasSecret: x.hasSecret || !!d.secret.trim(), isNew: false } : x);
    onSaved(id);
  };
  const sameAsStart = (d) => !d.isNew && !d.secret && JSON.stringify({ ...d, secret: "" }) === JSON.stringify({ ...start2, secret: "" });
  const patch = (p) => {
    if (!draft) return;
    const next = { ...draft, ...p };
    setDraft(next);
    setRefused(null);
    setTypedTest(null);
    settings?.setTask(connTaskId(start2?.id ?? next.id), sameAsStart(next) ? null : saveTask(next));
  };
  reactExports.useEffect(() => {
    if (stageOnOpen && start2?.isNew && settings && !settings.hasTask(connTaskId(start2.id))) settings.setTask(connTaskId(start2.id), saveTask(start2));
  }, []);
  const removing = !!record2 && !!settings?.hasTask(connRemoveTaskId(record2.id));
  const remove2 = () => {
    if (!record2 || !settings) return;
    settings.setTask(connTaskId(record2.id), null);
    setNotRemoved(null);
    settings.setTask(connRemoveTaskId(record2.id), async () => {
      const r6 = await integrationsClient.remove(record2.id);
      if (!r6.ok) {
        const office2 = winRef.current;
        const words2 = office2.inOffice ? officeRemoveWords(r6.code, office2.name) : null;
        if (words2) {
          setNotRemoved(words2);
          throw new Error(wordsText(t2, words2));
        }
        throw new Error(t2(ck("pro.conn.removeFailed")));
      }
      recordConnTest(record2.id, null);
      onRemoved(record2.id);
    });
  };
  const undoRemove = () => {
    if (record2) settings?.setTask(connRemoveTaskId(record2.id), null);
    setNotRemoved(null);
  };
  const test = async (id) => {
    setBusy(true);
    recordConnTest(id, null);
    try {
      recordConnTest(id, await integrationsClient.test(id));
    } catch {
      recordConnTest(id, { ok: false, error: t2(ck("pro.conn.testFailed")) });
    } finally {
      setBusy(false);
    }
  };
  const canTest = !!draft && (!draft.isNew || !authTypeNeedsSecret(draft.authType) || !!draft.secret.trim());
  const testNow = async () => {
    if (!draft) return;
    if (!draft.isNew && !draft.secret.trim()) {
      await test(draft.id);
      return;
    }
    const bad = validate(draft);
    if (bad) {
      setTypedTest({ ok: false, error: bad });
      return;
    }
    setBusy(true);
    setTypedTest(null);
    try {
      setTypedTest(await integrationsClient.testDraft(recordOf(draft), draft.secret));
    } catch {
      setTypedTest({ ok: false, error: t2(ck("pro.conn.testFailed")) });
    } finally {
      setBusy(false);
    }
  };
  const tpl = draft ? resolveTemplate(templates, draft) : void 0;
  return { draft, patch, idOf, tpl, record: record2, removing, remove: remove2, undoRemove, test, testNow, canTest, typedTest, busy, win, inOffice, ck, refused: refused2, notRemoved };
}
function OfficeConnRefusal({ words: words2, kind }) {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-office-save-refused": kind === "save" ? "" : void 0, "data-office-not-removed": kind === "remove" ? "" : void 0, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    Notice$3,
    {
      tone: "waiting",
      word: t2(words2.head),
      action: words2.write && writeToUs ? /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: writeToUs, children: t2("pro.cloud.button.writeToUs") }) : void 0,
      children: t2(words2.key, words2.vars)
    }
  ) });
}
function ConnectionSetup({ c, health = null }) {
  const { t: t2 } = useTranslation();
  const technical = useTechnical();
  const tests2 = useConnTests();
  const fmtTest = useFmtTest();
  const { draft, patch, idOf, tpl, record: record2, removing, remove: remove2, undoRemove, testNow, canTest, typedTest, busy, win, inOffice, ck, refused: refused2, notRemoved } = c;
  const [needs] = reactExports.useState(() => draft ? connectNeeds(draft) : { baseUrl: false, user: false });
  if (!draft) return null;
  const tr2 = typedTest ?? (draft.isNew ? void 0 : tests2[draft.id]);
  const git = isGitConnection(draft);
  const keptHost = inOffice && record2 && isGitConnection(record2) ? gitConnectionHost(record2.baseUrl) : null;
  const officeLine = { fontSize: 12, lineHeight: 1.45, color: "var(--cth-ink-500)" };
  const labelField = /* @__PURE__ */ jsxRuntimeExports.jsx(Field$1, { label: t2(ck("pro.conn.label")), hint: technical ? `${t2(ck("pro.conn.id"))}: ${idOf(draft)}` : void 0, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: `cth-conn-label-${draft.id}`, name: "connectionLabel", "aria-label": t2(ck("pro.conn.label")), value: draft.label, onChange: (e) => patch({ label: e.target.value, ...draft.isNew ? { id: slugify(e.target.value) } : {} }), style: { ...inputStyle$3, maxWidth: 420 } }) });
  const urlField = /* @__PURE__ */ jsxRuntimeExports.jsx(Field$1, { label: git ? t2("office.conn.git.host.label") : t2(ck("pro.conn.baseUrl")), hint: git ? t2("office.conn.git.host.help") : draft.kind !== "custom-rest" ? t2(ck("pro.conn.baseUrlFixed"), { kind: tpl ? templateName(t2, tpl) : draft.kind }) : void 0, children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: `cth-conn-url-${draft.id}`, name: "connectionBaseUrl", "aria-label": git ? t2("office.conn.git.host.label") : t2(ck("pro.conn.baseUrl")), value: draft.baseUrl, readOnly: draft.kind !== "custom-rest", placeholder: "https://api.example.com", onChange: (e) => patch({ baseUrl: e.target.value }), style: { ...monoInputStyle$1, maxWidth: 520, opacity: draft.kind !== "custom-rest" ? 0.7 : 1 } }) });
  const userField = draft.authType === "basic" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Field$1, { label: git ? t2("office.conn.git.user.label") : t2(ck("pro.conn.user")), hint: git ? t2("office.conn.git.user.help") : t2(ck("pro.conn.userHint")), children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: `cth-conn-user-${draft.id}`, name: "connectionUser", "aria-label": git ? t2("office.conn.git.user.label") : t2(ck("pro.conn.user")), value: draft.authUser, placeholder: "you@example.com", onChange: (e) => patch({ authUser: e.target.value }), style: { ...monoInputStyle$1, maxWidth: 320 } }) }) : null;
  const sendsField = /* @__PURE__ */ jsxRuntimeExports.jsx(Field$1, { label: t2(ck("pro.conn.sends")), hint: draft.authType === "none" ? void 0 : t2(ck("pro.conn.sendsMasked")), children: /* @__PURE__ */ jsxRuntimeExports.jsx(CodeBox, { style: { maxHeight: "none", maxWidth: 520 }, children: apiAuthPreview(authOf(draft)) || t2(ck("pro.conn.sendsNothing")) }) });
  const ownWord = keepsTokenWord(draft.templateId);
  const tokenWord = ownWord && tpl?.secretLabel ? tpl.secretLabel : t2("integrations.hub.use.token");
  const tokenHint = [
    !draft.isNew && draft.hasSecret ? t2(ck("pro.conn.secretKeep")) : "",
    inOffice ? !draft.isNew && draft.hasSecret ? "" : t2(ck("pro.conn.secretNote")) : t2("integrations.hub.use.tokenSave"),
    ownWord ? tpl?.secretHelp : ""
  ].filter(Boolean).join(" ");
  const actions = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: busy || removing || !canTest, onClick: () => {
      void testNow();
    }, dataAttrs: { "data-connection-test": draft.id }, children: t2("integrations.hub.use.test") }),
    tpl?.docsUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs(Btn, { size: "sm", kind: "ghost", onClick: () => {
      void window.cth.openExternal(tpl.docsUrl);
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "external", size: 13 }),
      t2(ck("pro.conn.docs"), { kind: tpl.label })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1 } }),
    record2 && (removing ? /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: undoRemove, dataAttrs: { "data-connection-undo": record2.id }, children: t2("settings.keys.undo") }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "ghost", onClick: remove2, dataAttrs: { "data-connection-remove": record2.id }, children: t2(ck("pro.conn.remove")) }))
  ] });
  const verdict = tr2 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: tr2.ok ? "var(--cth-status-success)" : "var(--cth-status-blocked)" }, "data-connection-verdict": tr2.ok ? "ok" : "fail", children: fmtTest(tr2) }) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14, ...removing ? { opacity: 0.75 } : {} }, "data-connection-setup": draft.id, children: [
    inOffice && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-office-keys-here": true, style: officeLine, children: t2("office.conn.keysHere", { office: win.name }) }),
    inOffice && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-office-read-by-agents": true, style: { ...officeLine, color: "var(--cth-ink-900)" }, children: t2("office.readByAgents", { office: win.name }) }),
    inOffice && storeUnreadable(health) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-office-store-unreadable": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Notice$3,
      {
        tone: "waiting",
        word: t2("office.conn.head.cannotRead"),
        action: writeToUs ? /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: writeToUs, children: t2("pro.cloud.button.writeToUs") }) : void 0,
        children: t2("office.conn.storeUnreadable", { office: win.name })
      }
    ) }),
    inOffice && record2 && connectionKeyUnopened(health, record2.id) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-office-key-unopened": record2.id, style: officeLine, children: t2("office.conn.row.keyUnopened", { office: win.name }) }),
    removing && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-status-blocked)" }, "data-connection-removing": true, children: t2("integrations.screen.conn.removeOnSave") }),
    removing && keptHost && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: officeLine, "data-office-git-remove": true, children: t2("office.conn.git.remove.body", { office: win.name, host: keptHost }) }),
    notRemoved && /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeConnRefusal, { words: notRemoved, kind: "remove" }),
    refused2 && /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeConnRefusal, { words: refused2, kind: "save" }),
    tr2 && !tr2.ok && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "note", style: { padding: "10px 12px", borderRadius: 10, border: "1px solid var(--cth-ink-300)", background: "var(--cth-status-blocked-tint)", fontSize: 12.5, lineHeight: 1.5, color: "var(--cth-ink-900)" }, "data-connection-failed": true, children: fmtTest(tr2) }),
    git ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      labelField,
      urlField,
      userField,
      authTypeNeedsSecret(draft.authType) && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Field$1,
        {
          label: t2("office.conn.git.token.label"),
          hint: [!draft.isNew && draft.hasSecret ? t2(ck("pro.conn.secretKeep")) : "", t2("office.conn.git.token.help", { office: win.name }), keptHost ? t2("office.conn.git.token.changeNote", { office: win.name, host: keptHost }) : ""].filter(Boolean).join(" "),
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: `cth-conn-git-token-${draft.id}`, name: "connectionGitToken", "aria-label": t2("office.conn.git.token.label"), type: "password", autoComplete: "off", value: draft.secret, onChange: (e) => patch({ secret: e.target.value }), style: { ...monoInputStyle$1, maxWidth: 520 } })
        }
      ),
      sendsField,
      actions,
      verdict
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      needs.baseUrl && urlField,
      needs.user && userField,
      authTypeNeedsSecret(draft.authType) && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "block", fontSize: 12, color: "var(--cth-ink-500)" }, "data-connection-token": true, children: [
        tokenWord,
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: `cth-conn-token-${draft.id}`, name: "connectionToken", "aria-label": tokenWord, type: "password", autoComplete: "off", spellCheck: false, value: draft.secret, onChange: (e) => patch({ secret: e.target.value }), style: { ...inputStyle$3, display: "block", maxWidth: 420, margin: "3px 0 6px" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { display: "block", lineHeight: 1.45 }, children: tokenHint })
      ] }),
      actions,
      verdict,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { "data-connection-more": true, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { style: { fontSize: 12.5, fontWeight: 600, color: "var(--cth-ink-900)", cursor: "pointer" }, children: t2("integrations.hub.use.moreFields") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14, marginTop: 10 }, children: [
          !keepsTokenWord(draft.templateId) && tpl?.secretHelp && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: officeLine, children: blankCustom(tpl) ? t2("integrations.hub.use.customHelp") : tpl.secretHelp }),
          labelField,
          !needs.baseUrl && urlField,
          /* @__PURE__ */ jsxRuntimeExports.jsx(Field$1, { label: t2(ck("pro.conn.auth")), hint: t2(ck(`pro.conn.authWhy.${draft.authType}`)), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectBox, { ariaLabel: t2(ck("pro.conn.auth")), value: draft.authType, onChange: (v2) => patch({ authType: v2 }), options: authChoices(tpl).map((a) => ({ value: a, label: t2(ck(`pro.conn.authKind.${a}`)) })), style: { maxWidth: 300 } }) }),
          (draft.authType === "header" || draft.authType === "prefix") && /* @__PURE__ */ jsxRuntimeExports.jsx(Field$1, { label: t2(ck("pro.conn.header")), hint: t2(ck("pro.conn.headerHint")), children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: `cth-conn-header-${draft.id}`, name: "connectionAuthHeader", "aria-label": t2(ck("pro.conn.header")), value: draft.authHeader, placeholder: "X-Api-Key", onChange: (e) => patch({ authHeader: e.target.value }), style: { ...monoInputStyle$1, maxWidth: 320 } }) }),
          draft.authType === "prefix" && /* @__PURE__ */ jsxRuntimeExports.jsx(Field$1, { label: t2(ck("pro.conn.prefix")), hint: t2(ck("pro.conn.prefixHint")), children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: `cth-conn-prefix-${draft.id}`, name: "connectionAuthPrefix", "aria-label": t2(ck("pro.conn.prefix")), value: draft.authPrefix, placeholder: "Token", onChange: (e) => patch({ authPrefix: e.target.value }), style: { ...monoInputStyle$1, maxWidth: 200 } }) }),
          draft.authType === "query" && /* @__PURE__ */ jsxRuntimeExports.jsx(Field$1, { label: t2(ck("pro.conn.param")), hint: t2(ck("pro.conn.paramHint")), children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: `cth-conn-query-${draft.id}`, name: "connectionAuthQuery", "aria-label": t2(ck("pro.conn.param")), value: draft.authQuery, placeholder: "api_key", onChange: (e) => patch({ authQuery: e.target.value }), style: { ...monoInputStyle$1, maxWidth: 320 } }) }),
          !needs.user && userField,
          draft.kind === "custom-rest" && /* @__PURE__ */ jsxRuntimeExports.jsx(Field$1, { label: t2(ck("pro.conn.probe")), hint: t2(ck("pro.conn.probeHint")), children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: `cth-conn-probe-${draft.id}`, name: "connectionProbePath", "aria-label": t2(ck("pro.conn.probe")), value: draft.probePath, placeholder: tpl?.probePath ?? "me", onChange: (e) => patch({ probePath: e.target.value }), style: { ...monoInputStyle$1, maxWidth: 320 } }) }),
          sendsField
        ] })
      ] })
    ] })
  ] });
}
const SECRET_NAME_RE = /^[A-Z0-9_]+$/;
const SECRET_NAME_MAX = 64;
const RESERVED_SECRET_NAMES = /* @__PURE__ */ new Set([
  // the shell and the OS
  "PATH",
  "HOME",
  "SHELL",
  "USER",
  "LOGNAME",
  "TMPDIR",
  "PWD",
  "TERM",
  "LANG",
  "LC_ALL",
  // the harness
  "AGENT_ID",
  "AGENT_NAME",
  "AGENT_DIR",
  "HIVE_ROOT",
  "MD_BROKER_URL",
  "MEMPALACE_PALACE_PATH",
  "HIVE_AUTO_APPROVE",
  // the provider keys (their own rows, BACKEND_KEY_ENV in main)
  "ANTHROPIC_API_KEY",
  "OPENAI_API_KEY",
  "GEMINI_API_KEY",
  "GOOGLE_GENERATIVE_AI_API_KEY",
  "OPENROUTER_API_KEY",
  "GROQ_API_KEY"
]);
function secretNameProblem(name2) {
  if (!name2) return "empty";
  if (!SECRET_NAME_RE.test(name2)) return "shape";
  if (name2.length > SECRET_NAME_MAX) return "long";
  if (RESERVED_SECRET_NAMES.has(name2)) return "reserved";
  return null;
}
const OFFICE_RESERVED_SECRET_NAMES = /* @__PURE__ */ new Set([
  "MD_BROKER_TOKEN",
  "MD_OFFICE_HOOK_TOKEN",
  "MD_OFFICE_HOOK_TOKEN_FILE",
  "MD_SECRETS_FILE"
]);
const OFFICE_RESERVED_SECRET_PREFIX = "MD_";
const OFFICE_STEERING_SECRET_NAMES = /* @__PURE__ */ new Set([
  // the engines' addresses outside their own prefixes
  "OPENAI_BASE_URL",
  "OPENAI_API_BASE",
  // (M30-436 follow up) the same, read from the office's Antigravity, Grok and OpenCode builds: Google's API
  // host for Vertex, all of Google's hosts, the host Google's sign in asks for a token, Grok's Cursor calls,
  // and where an engine sends its telemetry (the headers the office sets itself stay taken)
  "GOOGLE_VERTEX_BASE_URL",
  "GOOGLE_CLOUD_UNIVERSE_DOMAIN",
  "GCE_METADATA_HOST",
  "CURSOR_API_ENDPOINT",
  "CURSOR_API_URL",
  "OTEL_EXPORTER_OTLP_ENDPOINT",
  "OTEL_EXPORTER_OTLP_TRACES_ENDPOINT",
  "OTEL_EXPORTER_OTLP_METRICS_ENDPOINT",
  "OTEL_EXPORTER_OTLP_LOGS_ENDPOINT",
  // (M30-436 security read, god 11 Nov) a proxy and a certificate to trust: together they let someone read the
  // traffic that carries the office's provider keys, and an office has no corporate proxy to need them. NO_PROXY
  // stays taken: it only sends traffic round a proxy, and it is joined to the office's own (launch.py).
  "HTTPS_PROXY",
  "HTTP_PROXY",
  "ALL_PROXY",
  "NODE_USE_ENV_PROXY",
  "NODE_EXTRA_CA_CERTS",
  "SSL_CERT_FILE",
  "SSL_CERT_DIR",
  "REQUESTS_CA_BUNDLE",
  "CURL_CA_BUNDLE",
  // Node
  "NODE_OPTIONS",
  "NODE_PATH",
  // the shell
  "BASH_ENV",
  "ENV",
  "ZDOTDIR",
  "PROMPT_COMMAND",
  // git and ssh
  "GIT_SSH_COMMAND",
  "GIT_SSH",
  "GIT_EXEC_PATH",
  "GIT_ASKPASS",
  "SSH_ASKPASS",
  "GIT_PROXY_COMMAND",
  "GIT_EXTERNAL_DIFF",
  "GIT_PAGER",
  "GIT_EDITOR",
  "GIT_TEMPLATE_DIR",
  "GIT_TRACE",
  "GIT_TRACE2",
  // programs run by name
  "PAGER",
  "EDITOR",
  "VISUAL",
  "BROWSER",
  // Python, Perl, Ruby, Java
  "PYTHONSTARTUP",
  "PYTHONPATH",
  "PYTHONHOME",
  "PERL5OPT",
  "PERL5LIB",
  "RUBYOPT",
  "RUBYLIB",
  "JAVA_TOOL_OPTIONS",
  "JDK_JAVA_OPTIONS",
  // Claude Code, outside its prefixes
  "IS_SANDBOX",
  "SDK_NATIVE_BIN",
  "DS_CHROMIUM_PATH",
  "CLIPBOARD_NAPI_NODE_PATH",
  "SESSION_INGRESS_URL",
  // the two that switch a check off
  "NODE_TLS_REJECT_UNAUTHORIZED",
  "GIT_SSL_NO_VERIFY",
  // more of the same kinds
  "GCONV_PATH",
  "LESSOPEN",
  "LESSCLOSE",
  "GIT_SEQUENCE_EDITOR",
  "PYTHONBREAKPOINT",
  "NODE_REPL_EXTERNAL_MODULE",
  "SHELLOPTS",
  "BASHOPTS",
  "PS4",
  "RUSTC_WRAPPER",
  "CC",
  // what the office sets for its engines
  "DISABLE_AUTOUPDATER"
]);
const OFFICE_STEERING_SECRET_PREFIXES = ["ANTHROPIC_", "CLAUDE_", "CODEX_", "LD_", "DYLD_", "GIT_CONFIG_", "GIT_TRACE_", "GIT_TRACE2_", "GIT_CURL_", "XDG_", "BUN_", "NPM_CONFIG_", "HIVE_", "GROK_", "XAI_", "AGY_", "ANTIGRAVITY_", "JETSKI_", "OPENCODE_", "GEMINI_", "GOOGLE_GEMINI_", "GOOGLE_GENERATIVE_AI_", "GROQ_", "OPENROUTER_", "OPENAI_"];
function officeSecretNameProblem(name2) {
  const problem = secretNameProblem(name2);
  if (problem !== null) return problem;
  if (OFFICE_RESERVED_SECRET_NAMES.has(name2) || name2.startsWith(OFFICE_RESERVED_SECRET_PREFIX)) return "reserved";
  if (isOfficeProviderKeyName(name2)) return "reserved";
  return OFFICE_STEERING_SECRET_NAMES.has(name2) || OFFICE_STEERING_SECRET_PREFIXES.some((p) => name2.startsWith(p)) ? "reserved" : null;
}
const OFFICE_PROVIDER_KEY_NAMES = [
  "ANTHROPIC_API_KEY",
  "OPENAI_API_KEY",
  "GEMINI_API_KEY",
  "GOOGLE_GENERATIVE_AI_API_KEY",
  "OPENROUTER_API_KEY",
  "GROQ_API_KEY",
  "XAI_API_KEY"
];
function isOfficeProviderKeyName(name2) {
  return typeof name2 === "string" && OFFICE_PROVIDER_KEY_NAMES.includes(name2);
}
const OFFICE_SECRET_MAX_BYTES = 64 * 1024;
const HALF_PAIR = /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/;
const secretBytes = (value) => new TextEncoder().encode(value).length;
function officeSecretValueProblem(value) {
  if (value === "") return "empty";
  if (value.length > OFFICE_SECRET_MAX_BYTES) return "long";
  if (value.includes("\0")) return "zero";
  if (HALF_PAIR.test(value)) return "text";
  return secretBytes(value) > OFFICE_SECRET_MAX_BYTES ? "long" : null;
}
const OFFICE_SAVE_MAX_BYTES = 160 * 1024;
const OFFICE_SAVE_MAX_ENTRIES = 200;
function officeSaveTooLarge(set2, remove2) {
  return set2.length + remove2.length > OFFICE_SAVE_MAX_ENTRIES || secretBytes(JSON.stringify([{ set: set2, remove: remove2 }])) > OFFICE_SAVE_MAX_BYTES;
}
const secretTaskId = (name2) => `secret:${name2}`;
function secretTask(name2, edit, store2, done) {
  return async () => {
    const r6 = edit.kind === "set" ? await store2.set(name2, edit.value) : await store2.remove(name2);
    if (!r6.ok) throw new Error(r6.error || `${name2} was refused`);
    done();
  };
}
function connectionFor(name2, connectionIds) {
  const n = name2.toUpperCase();
  return connectionIds.find((id) => {
    const stem = id.toUpperCase().replace(/-/g, "_");
    return n === stem || n.startsWith(`${stem}_`);
  });
}
const NOT_SAVED = "office.conn.head.notSaved";
function officeSecretWords(code, office2, name2) {
  const say2 = (key, write = false, vars = {}, head2 = NOT_SAVED) => ({ head: head2, key, vars: { office: office2, ...vars }, write });
  switch (code) {
    case "no_secret_store":
      return say2("office.conn.noStore", true);
    case "secret_store_damaged":
      return say2("office.conn.keysUnreadable", true);
    case "no_launcher":
      return say2("office.keys.custom.noLauncher", true);
    case "too_long":
      return say2("office.keys.custom.tooLong");
    case "too_much":
      return say2("office.keys.custom.tooMuch");
    case "too_many":
      return say2("office.keys.custom.tooManyAtOnce");
    case "bad_value":
      return name2 ? say2("office.keys.custom.badValue", false, { name: name2 }) : say2("office.keys.custom.notSaved");
    case "office_unreachable":
      return say2("office.conn.unconfirmed", false, {}, "office.conn.head.unconfirmed");
    default:
      return say2("office.keys.custom.notSaved");
  }
}
function officeSaveCount(adds, removals, office2) {
  return adds + removals > OFFICE_SAVE_MAX_ENTRIES ? officeSecretWords("too_many", office2) : null;
}
function officeSecretCheck(sets, office2) {
  for (const s of sets) {
    const problem = officeSecretValueProblem(s.value);
    if (problem === "long") return officeSecretWords("too_long", office2, s.name);
    if (problem !== null) return officeSecretWords("bad_value", office2, s.name);
  }
  return null;
}
const PROVIDER_KEY_BACKENDS = [
  { id: "anthropic", label: "Anthropic", envVar: "ANTHROPIC_API_KEY" },
  { id: "openai", label: "OpenAI", envVar: "OPENAI_API_KEY" },
  { id: "google", label: "Google Gemini", envVar: "GEMINI_API_KEY" },
  { id: "openrouter", label: "OpenRouter", envVar: "OPENROUTER_API_KEY" },
  { id: "groq", label: "Groq", envVar: "GROQ_API_KEY" }
];
const broker = {
  set: (backend, key) => window.cth.providerKeySet({ backend, key }),
  clear: (backend) => window.cth.providerKeyClear(backend)
};
const secretStore = {
  set: (name2, value) => window.cth.customSecretSet({ name: name2, value }),
  remove: (name2) => window.cth.customSecretRemove(name2)
};
const NOTE = { fontSize: 11.5, color: "var(--cth-ink-500)" };
const LEAD = { margin: 0, fontSize: 12.5, lineHeight: 1.5, color: "var(--cth-ink-700)", maxWidth: 600 };
const OFFICE_SECRETS_TASK = secretTaskId("office");
const waiting = { set: {}, remove: {}, added: {} };
let refusal$1 = null;
let version = 0;
const listeners = /* @__PURE__ */ new Set();
const changed = () => {
  version += 1;
  for (const l of listeners) l();
};
const subscribe$4 = (l) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};
function useOfficeSecrets() {
  reactExports.useSyncExternalStore(subscribe$4, () => version);
  return { pending: (n) => n in waiting.set || n in waiting.remove, removing: (n) => n in waiting.remove, refusal: refusal$1 };
}
function resetOfficeSecrets() {
  waiting.set = {};
  waiting.remove = {};
  waiting.added = {};
  refusal$1 = null;
  changed();
}
async function officeSave(office2) {
  const set2 = Object.entries(waiting.set).map(([name2, value]) => ({ name: name2, value }));
  const gone = Object.keys(waiting.remove);
  const refuse = (w2) => {
    refusal$1 = w2;
    changed();
    throw new Error(`${instance.t(w2.head)} ${instance.t(w2.key, w2.vars)}`);
  };
  const many = officeSaveCount(set2.length, gone.length, office2);
  if (many) refuse(many);
  const bad = officeSecretCheck(set2, office2);
  if (bad) refuse(bad);
  let r6;
  try {
    r6 = await window.cth.customSecretApply({ set: set2, remove: gone });
  } catch {
    r6 = { ok: false, code: "office_unreachable" };
  }
  if (!r6.ok) refuse(officeSecretWords(r6.code, office2, r6.name));
  const added = [];
  for (const s of set2) {
    if (waiting.set[s.name] !== s.value) continue;
    delete waiting.set[s.name];
    if (waiting.added[s.name]) added.push(waiting.added[s.name]);
    delete waiting.added[s.name];
  }
  for (const n of gone) delete waiting.remove[n];
  refusal$1 = null;
  changed();
  for (const done of added) done();
}
function stageOffice(draft, office2) {
  const any2 = Object.keys(waiting.set).length + Object.keys(waiting.remove).length > 0;
  refusal$1 = null;
  changed();
  draft?.setTask(OFFICE_SECRETS_TASK, any2 ? () => officeSave(office2) : null);
}
function officeSet(draft, office2, name2, value, onAdded) {
  waiting.set[name2] = value;
  delete waiting.remove[name2];
  if (onAdded) waiting.added[name2] = onAdded;
  else delete waiting.added[name2];
  stageOffice(draft, office2);
}
function officeRemove(draft, office2, name2) {
  waiting.remove[name2] = true;
  delete waiting.set[name2];
  delete waiting.added[name2];
  stageOffice(draft, office2);
}
function officeUndo(draft, office2, name2) {
  delete waiting.set[name2];
  delete waiting.remove[name2];
  delete waiting.added[name2];
  stageOffice(draft, office2);
}
function officeTooLarge(name2, value) {
  const set2 = Object.entries({ ...waiting.set, [name2]: value }).map(([n, v2]) => ({ name: n, value: v2 }));
  return officeSaveTooLarge(set2, Object.keys(waiting.remove).filter((k2) => k2 !== name2));
}
function LiveLine() {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { "data-keys-live": true, style: { margin: 0, fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("settings.keys.live") });
}
function OfficeReadByAgents({ office: office2 }) {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-office-read-by-agents": true, style: { fontSize: 12, lineHeight: 1.45, color: "var(--cth-ink-900)" }, children: t2("office.readByAgents", { office: office2 }) });
}
function OfficeProvidersNotice({ office: office2 }) {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-office-providers": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Notice$3, { tone: "thinking", word: t2("office.keys.providers.head"), children: t2("office.keys.providers.line", { office: office2 }) }) });
}
function OfficeSecretsUnreadable({ office: office2 }) {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-secret-store-unreadable": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    Notice$3,
    {
      tone: "waiting",
      word: t2("office.conn.head.cannotRead"),
      action: writeToUs ? /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: writeToUs, children: t2("pro.cloud.button.writeToUs") }) : void 0,
      children: t2("office.keys.custom.storeUnreadable", { office: office2 })
    }
  ) });
}
function OfficeKeysLost({ office: office2, names: names2 }) {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-office-keys-lost": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Notice$3, { tone: "waiting", word: t2("office.keys.custom.lostHead"), children: names2.length > 0 ? t2("office.keys.custom.lostNames", { office: office2, names: names2.join(", ") }) : t2("office.keys.custom.lostAny", { office: office2 }) }) });
}
function OfficeSecretRefusal() {
  const { t: t2 } = useTranslation();
  const { refusal: words2 } = useOfficeSecrets();
  if (!words2) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-secret-refusal": words2.key, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    Notice$3,
    {
      tone: "waiting",
      word: t2(words2.head),
      action: words2.write && writeToUs ? /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: writeToUs, children: t2("pro.cloud.button.writeToUs") }) : void 0,
      children: t2(words2.key, words2.vars)
    }
  ) });
}
function officeSecretNote(name2, health) {
  if (officeSecretNameProblem(name2) !== null) return "reservedKept";
  return secretUnopened(health, name2) ? "unopened" : null;
}
function ProviderKeySetup({ backend, hasKey, onSettled }) {
  const { t: t2 } = useTranslation();
  const draft = useSettingsDraft();
  const setHasOpenAiKey = useStore((s) => s.setHasOpenAiKey);
  const [typed, setTyped] = reactExports.useState("");
  const [removing, setRemoving] = reactExports.useState(false);
  const office2 = useWindowOffice();
  const b = PROVIDER_KEY_BACKENDS.find((x) => x.id === backend);
  const settled = (has) => {
    setTyped("");
    setRemoving(false);
    if (backend === "openai") setHasOpenAiKey(has);
    onSettled(has);
  };
  const type = (text2) => {
    setTyped(text2);
    setRemoving(false);
    const edit = editFor(text2);
    draft?.setTask(keyTaskId$1(backend), edit ? keyTask(backend, edit, broker, settled) : null);
  };
  const remove2 = () => {
    setTyped("");
    setRemoving(true);
    draft?.setTask(keyTaskId$1(backend), keyTask(backend, { kind: "clear" }, broker, settled));
  };
  const undo2 = () => {
    setRemoving(false);
    draft?.setTask(keyTaskId$1(backend), null);
  };
  if (!b) return null;
  if (office2.inOffice) return office2.known ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-keys-secrets": true, "data-provider-setup": backend, children: /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeProvidersNotice, { office: office2.name }) }) : null;
  const pending2 = draft?.hasTask(keyTaskId$1(backend)) ?? false;
  const note2 = removing ? t2("settings.keys.willRemove") : pending2 ? t2("settings.keys.willSave") : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12 }, "data-keys-secrets": true, "data-provider-setup": backend, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(LiveLine, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: LEAD, children: t2("settings.keys.providers.info") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FieldRow,
      {
        label: hasKey ? t2("integrations.screen.key.replace") : t2("integrations.screen.key.value"),
        note: note2 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: NOTE, "data-key-note": backend, children: note2 }),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6, alignItems: "center", maxWidth: 520 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: `cth-provider-key-${backend}`,
              name: `providerKey-${backend}`,
              type: "password",
              autoComplete: "off",
              "aria-label": b.label,
              "data-provider-key": backend,
              placeholder: hasKey ? t2("integrations.screen.key.stored") : t2("aiEngines.keyPlaceholder", { label: b.label }),
              value: typed,
              disabled: removing,
              onChange: (e) => type(e.target.value),
              style: { ...inputStyle$3, flex: 1, minWidth: 0 }
            }
          ),
          removing ? /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: undo2, children: t2("settings.keys.undo") }) : hasKey && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: remove2, children: t2("settings.keys.remove") })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: NOTE, children: t2("settings.keys.envVar", { name: b.envVar }) })
  ] });
}
function CustomSecretSetup({ name: name2, connections, health = null, onSettled }) {
  const { t: t2 } = useTranslation();
  const draft = useSettingsDraft();
  const [value, setValue] = reactExports.useState("");
  const [removing, setRemoving] = reactExports.useState(false);
  const [atOnce, setAtOnce] = reactExports.useState(false);
  const office2 = useWindowOffice();
  const inOffice = office2.known && office2.inOffice;
  const os2 = useOfficeSecrets();
  const conn = connectionFor(name2, connections.map((c) => c.id));
  const connLabel = connections.find((c) => c.id === conn)?.label ?? conn;
  const done = () => {
    setValue("");
    setRemoving(false);
    onSettled();
  };
  const type = (text2) => {
    setValue(text2);
    setRemoving(false);
    setAtOnce(false);
    if (inOffice) {
      if (text2 && officeTooLarge(name2, text2)) {
        setAtOnce(true);
        officeUndo(draft, office2.name, name2);
        return;
      }
      if (text2) officeSet(draft, office2.name, name2, text2);
      else officeUndo(draft, office2.name, name2);
      return;
    }
    draft?.setTask(secretTaskId(name2), text2 ? secretTask(name2, { kind: "set", value: text2 }, secretStore, done) : null);
  };
  const remove2 = () => {
    setValue("");
    setRemoving(true);
    setAtOnce(false);
    if (inOffice) {
      officeRemove(draft, office2.name, name2);
      return;
    }
    draft?.setTask(secretTaskId(name2), secretTask(name2, { kind: "remove" }, secretStore, done));
  };
  const undo2 = () => {
    setValue("");
    setRemoving(false);
    setAtOnce(false);
    if (inOffice) {
      officeUndo(draft, office2.name, name2);
      return;
    }
    draft?.setTask(secretTaskId(name2), null);
  };
  const isRemoving = inOffice ? os2.removing(name2) : removing;
  const pending2 = inOffice ? os2.pending(name2) : draft?.hasTask(secretTaskId(name2)) ?? false;
  const note2 = isRemoving ? t2("settings.keys.willRemove") : pending2 ? t2("settings.keys.custom.willReplace") : null;
  const kept2 = inOffice && !note2 ? officeSecretNote(name2, health) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12 }, "data-custom-secrets": true, "data-secret-row": name2, children: [
    !inOffice && /* @__PURE__ */ jsxRuntimeExports.jsx(LiveLine, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: LEAD, children: inOffice ? t2("office.keys.custom.info", { office: office2.name }) : t2("settings.keys.custom.info") }),
    inOffice && /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeReadByAgents, { office: office2.name }),
    kept2 === "reservedKept" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: 1.4, color: "var(--cth-ink-500)" }, "data-secret-reserved-kept": name2, children: t2("office.keys.custom.row.reservedKept", { office: office2.name }) }),
    kept2 === "unopened" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: 1.4, color: "var(--cth-ink-500)" }, "data-secret-unopened": name2, children: t2("office.keys.custom.row.unopened", { office: office2.name }) }),
    conn && !kept2 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-status-waiting)" }, "data-secret-conn": name2, children: t2("settings.keys.custom.notConnection", { id: connLabel }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      FieldRow,
      {
        label: t2("integrations.screen.key.replace"),
        note: note2 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: NOTE, "data-secret-note": name2, children: note2 }) || atOnce && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { role: "alert", style: { fontSize: 11, color: "var(--cth-status-blocked)" }, "data-secret-at-once": true, children: t2("office.keys.custom.tooMuchAtOnce") }),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6, alignItems: "center", maxWidth: 520 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: `cth-secret-value-${name2}`,
              name: `secretValue-${name2}`,
              type: "password",
              autoComplete: "off",
              "aria-label": t2("settings.keys.custom.value"),
              "data-secret-value": true,
              placeholder: t2("integrations.screen.key.stored"),
              value,
              disabled: isRemoving,
              onChange: (e) => type(e.target.value),
              style: { ...inputStyle$3, flex: 1, minWidth: 0 }
            }
          ),
          isRemoving || pending2 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: undo2, children: t2("settings.keys.undo") }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: remove2, children: t2("settings.keys.remove") })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: NOTE, children: t2("settings.keys.envVar", { name: name2 }) }),
    inOffice && /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeSecretRefusal, {})
  ] });
}
function AddSecretSetup({ taken, onAdded }) {
  const { t: t2 } = useTranslation();
  const draft = useSettingsDraft();
  const [name2, setName] = reactExports.useState("");
  const [value, setValue] = reactExports.useState("");
  const [atOnce, setAtOnce] = reactExports.useState(false);
  const office2 = useWindowOffice();
  const inOffice = office2.known && office2.inOffice;
  const os2 = useOfficeSecrets();
  const nameProblem2 = (n) => inOffice ? officeSecretNameProblem(n) : secretNameProblem(n);
  const problem = name2 ? nameProblem2(name2) : null;
  const problemText = problem && t2(`settings.keys.custom.problem.${problem}`);
  const stageFor = (n, v2, prev) => {
    const ok = !!n && !nameProblem2(n) && !!v2;
    setAtOnce(false);
    if (inOffice) {
      if (prev && prev !== n) officeUndo(draft, office2.name, prev);
      if (!n) return;
      if (ok && officeTooLarge(n, v2)) {
        setAtOnce(true);
        officeUndo(draft, office2.name, n);
        return;
      }
      if (ok) officeSet(draft, office2.name, n, v2, () => {
        setValue("");
        onAdded(n);
      });
      else officeUndo(draft, office2.name, n);
      return;
    }
    if (prev && prev !== n) draft?.setTask(secretTaskId(prev), null);
    if (n) draft?.setTask(secretTaskId(n), ok ? secretTask(n, { kind: "set", value: v2 }, secretStore, () => {
      setValue("");
      onAdded(n);
    }) : null);
  };
  const typeName2 = (n) => {
    stageFor(n, value, name2);
    setName(n);
  };
  const typeValue = (v2) => {
    stageFor(name2, v2, name2);
    setValue(v2);
  };
  const pending2 = !!name2 && (inOffice ? os2.pending(name2) : draft?.hasTask(secretTaskId(name2)) ?? false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12 }, "data-custom-secrets": true, "data-secret-add": true, children: [
    !inOffice && /* @__PURE__ */ jsxRuntimeExports.jsx(LiveLine, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: LEAD, children: inOffice ? t2("office.keys.custom.info", { office: office2.name }) : t2("settings.keys.custom.info") }),
    inOffice && /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeReadByAgents, { office: office2.name }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12, maxWidth: 620 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        FieldRow,
        {
          label: t2("settings.keys.custom.name"),
          note: problemText && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { role: "alert", style: { fontSize: 11, color: "var(--cth-status-blocked)" }, "data-secret-problem": problem, children: problemText }),
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "cth-new-secret-name",
              name: "secretName",
              type: "text",
              autoComplete: "off",
              spellCheck: false,
              "aria-label": t2("settings.keys.custom.name"),
              "aria-invalid": !!problem,
              "data-secret-name": true,
              placeholder: "MY_API_TOKEN",
              value: name2,
              onChange: (e) => typeName2(e.target.value),
              style: monoInput
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        FieldRow,
        {
          label: t2("settings.keys.custom.value"),
          note: atOnce && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { role: "alert", style: { fontSize: 11, color: "var(--cth-status-blocked)" }, "data-secret-at-once": true, children: t2("office.keys.custom.tooMuchAtOnce") }),
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "cth-new-secret-value",
              name: "secretValue",
              type: "password",
              autoComplete: "off",
              "aria-label": t2("settings.keys.custom.value"),
              "data-secret-value": true,
              value,
              onChange: (e) => typeValue(e.target.value),
              style: { ...inputStyle$3, minWidth: 0 }
            }
          )
        }
      )
    ] }),
    pending2 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: NOTE, "data-secret-note": name2, children: taken.includes(name2) ? t2("settings.keys.custom.willReplace") : t2("settings.keys.willSave") }),
    inOffice && /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeSecretRefusal, {})
  ] });
}
const officeKeptUnreadable = (inOffice, health) => inOffice && storeUnreadable(health);
const slackLogo = "" + new URL("slack-HdowSKAS.png", import.meta.url).href;
const openaiLogo = "" + new URL("openai-BrgxchGN.png", import.meta.url).href;
const mondayLogo = "" + new URL("monday-CajTJqOh.png", import.meta.url).href;
const IMAGES = { slack: slackLogo, openai: openaiLogo, monday: mondayLogo };
const LABEL = {
  slack: "Slack",
  github: "GitHub",
  linear: "Linear",
  telegram: "Telegram",
  jira: "Jira",
  confluence: "Confluence",
  notion: "Notion",
  stripe: "Stripe",
  sentry: "Sentry",
  hubspot: "HubSpot",
  razorpay: "Razorpay",
  monday: "monday.com",
  anthropic: "Anthropic",
  openai: "OpenAI",
  gemini: "Google Gemini",
  openrouter: "OpenRouter",
  groq: "Groq",
  gmail: "Gmail",
  googlecalendar: "Google Calendar",
  googledrive: "Google Drive",
  webhook: "Webhook",
  rest: "REST API",
  key: "Key"
};
const PROVIDER_ENV = {
  ANTHROPIC_API_KEY: "anthropic",
  OPENAI_API_KEY: "openai",
  GEMINI_API_KEY: "gemini",
  GOOGLE_GENERATIVE_AI_API_KEY: "gemini",
  OPENROUTER_API_KEY: "openrouter",
  GROQ_API_KEY: "groq"
};
const PROVIDER_IDS = new Set(Object.values(PROVIDER_ENV));
const NAMES = [
  [/slack/, "slack"],
  [/github/, "github"],
  [/linear/, "linear"],
  [/telegram/, "telegram"],
  [/confluence|atlassian\.net\/wiki/, "confluence"],
  [/jira|atlassian\.net/, "jira"],
  [/notion/, "notion"],
  [/stripe/, "stripe"],
  [/sentry/, "sentry"],
  [/hubspot|hubapi/, "hubspot"],
  [/razorpay/, "razorpay"],
  [/monday/, "monday"],
  [/anthropic/, "anthropic"],
  [/openrouter/, "openrouter"],
  [/openai/, "openai"],
  [/gemini|generativelanguage/, "gemini"],
  [/groq/, "groq"],
  [/gmail|google[- ]mail/, "gmail"],
  [/google[- ]calendar/, "googlecalendar"],
  [/google[- ]drive/, "googledrive"]
];
function logoIdFor(x) {
  const kind = (x.kind ?? "").toLowerCase();
  if (x.envVar || kind === "key" || kind === "secret") {
    const byEnv = PROVIDER_ENV[(x.envVar ?? "").trim().toUpperCase()];
    if (byEnv) return byEnv;
    return x.templateId && PROVIDER_IDS.has(x.templateId) ? x.templateId : "key";
  }
  for (const words2 of [x.templateId, x.source, x.label, x.name, urlWords(x.baseUrl)]) {
    const w2 = (words2 ?? "").toLowerCase();
    if (!w2) continue;
    for (const [re2, id] of NAMES) if (re2.test(w2)) return id;
  }
  return kind === "webhook" ? "webhook" : "rest";
}
function urlWords(url) {
  if (!url) return "";
  try {
    const u = new URL(url);
    return u.hostname + u.pathname;
  } catch {
    return "";
  }
}
const GENERIC_PATHS = {
  // A pair of braces: the body of a request.
  rest: "M8 4c-1.7 0-3 .6-3 2.5v3C5 11 4 12 3 12c1 0 2 1 2 2.5v3C5 19.4 6.3 20 8 20M16 4c1.7 0 3 .6 3 2.5v3c0 1.5 1 2.5 2 2.5-1 0-2 1-2 2.5v3c0 1.9-1.3 2.5-3 2.5",
  // A key: the bow, the shaft and two bits.
  key: "M8 15m-4 0a4 4 0 1 0 8 0a4 4 0 1 0-8 0M10.8 12.2L20 3M17 6l2.5 2.5M14.5 8.5l2 2"
};
function Mark$1({ id, size }) {
  if (id === "muse") return /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: size, height: size, viewBox: "0 0 100 100", fill: "none", "aria-hidden": true, focusable: "false", style: { display: "block" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M24.6257 16.1214C28.2365 16.1214 30.8187 18.9408 30.8187 23.3643C30.8185 27.7868 30.1055 31.7765 28.9225 40.2466C28.0743 46.1813 26.62 55.2418 26.0132 59.0088C27.1782 56.7815 29.9074 51.5757 30.3914 50.5982C36.1081 39.061 42.0657 28.7544 43.7826 26.0254C46.0594 22.382 48.062 20.9229 51.1597 20.9229C52.7685 20.923 54.6826 21.7357 55.6315 22.819C56.9178 24.2895 57.1859 26.6602 57.1411 29.244C57.0738 33.2073 56.5599 39.5264 55.8553 46.5698C55.5416 49.7057 54.9365 56.1066 54.5288 60.4004C58.1883 53.8532 64.9609 41.8109 67.6921 37.6058C70.0727 33.9402 72.466 31.5797 75.6836 31.5796C78.4595 31.5796 81.8809 33.5416 81.6772 38.7573C81.3774 46.4556 80.2673 63.2232 79.7607 70.7479C83.1662 65.7913 87.6377 58.4543 89.3148 55.6966C91.0104 52.908 92.75 50.6542 95.3898 50.5778C98.0987 50.4995 99.913 52.341 99.9959 55.1839C100.078 58.0277 98.3835 61.2256 96.1344 64.856C93.6937 68.7957 90.9621 73.0123 87.6383 76.9491C84.3148 80.8856 81.2604 83.8782 76.5991 83.8786C72.4243 83.8786 69.4869 81.1043 69.283 76.0254C69.1768 73.364 69.6804 67.6405 70.0602 63.1673C70.5 57.9875 71.0315 52.9861 71.403 49.6786C67.7337 56.3979 60.0101 70.4676 56.5348 75.9603C53.1343 81.3339 51.4774 83.2269 47.8882 83.2275C44.2977 83.2275 42.7226 80.6416 42.6717 76.7497C42.6142 72.5285 45.7852 47.1821 46.8587 38.737C45.1183 42.4616 40.839 51.6056 38.1551 57.0435C35.5587 62.3055 31.204 71.3978 28.0436 76.6357C25.7668 80.4094 23.2092 83.2273 19.4173 83.2275C15.6252 83.2275 13.4847 80.6784 13.4847 76.5788C13.4847 72.4794 14.6716 65.6492 15.9465 57.1777C16.5839 53.0781 17.3108 48.6133 18.1315 43.8761C18.7324 40.448 19.7764 34.4169 20.4183 30.7129C17.502 35.2539 12.2536 43.4278 10.6567 45.8903C8.88113 48.6291 7.28747 50.626 4.64681 50.6266C1.7329 50.6266 0.000532901 48.3522 0 45.7113C0 43.0703 1.34323 41.0344 3.52376 37.4512C6.32403 32.8465 11.3578 26.57 14.1154 23.2747C17.3656 19.3912 20.6139 16.1219 24.6257 16.1214Z", fill: "url(#md-muse-mark)" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: "md-muse-mark", x1: "133.245", y1: "109.046", x2: "24.9203", y2: "-12.5565", gradientUnits: "userSpaceOnUse", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0.254808", stopColor: "#0082FB" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0.697115", stopColor: "#0064E0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "1", stopColor: "#0040DC" })
    ] }) })
  ] });
  if (id === "webhook") return /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "hook", size });
  if (id === "rest" || id === "key") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "svg",
      {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        "aria-hidden": true,
        focusable: "false",
        style: { display: "block" },
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.7,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: GENERIC_PATHS[id] })
      }
    );
  }
  const m = MARKS[id];
  const src = m.image ? IMAGES[id] : void 0;
  if (src) return /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, width: size, height: size, alt: "", draggable: false, style: { display: "block", objectFit: "contain" } });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("svg", { width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": true, focusable: "false", style: { display: "block" }, fill: m.hex, children: m.path ? /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: m.path }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
    "text",
    {
      x: "12",
      y: "12",
      textAnchor: "middle",
      dominantBaseline: "central",
      fontSize: 19,
      fontWeight: 700,
      style: { fontFamily: "var(--cth-font-ui)" },
      children: m.initial
    }
  ) });
}
function ServiceLogo({ id, size = 28, title }) {
  const label2 = title ?? LABEL[id];
  const tile = {
    width: size,
    height: size,
    flex: `0 0 ${size}px`,
    boxSizing: "border-box",
    borderRadius: Math.round(size / 4),
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    background: "var(--cth-paper-200)",
    border: "1px solid var(--cth-ink-300)",
    color: "var(--cth-ink-700)"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { role: "img", "aria-label": label2, "data-service-logo": id, style: tile, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mark$1, { id, size: Math.round(size * 0.6) }) });
}
function LetterTile({ letter, src, size = 28, title }) {
  const [broken, setBroken] = reactExports.useState(false);
  const tile = {
    width: size,
    height: size,
    flex: `0 0 ${size}px`,
    boxSizing: "border-box",
    borderRadius: Math.round(size / 4),
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    background: "var(--cth-paper-200)",
    border: "1px solid var(--cth-ink-300)",
    color: "var(--cth-ink-700)",
    fontFamily: "var(--cth-font-ui)",
    fontSize: Math.round(size * 0.42),
    fontWeight: 600,
    lineHeight: 1
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { role: "img", "aria-label": title, "data-service-logo": src && !broken ? "image" : "letter", style: tile, children: src && !broken ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src, alt: "", width: Math.round(size * 0.62), height: Math.round(size * 0.62), style: { objectFit: "contain" }, onError: () => setBroken(true) }) : letter });
}
const KEY_RE = /^(slack|webhook:[A-Za-z0-9._-]{1,80}|conn:[a-z0-9][a-z0-9-]{0,63}|secret:[A-Z0-9_]{1,64})$/;
function isIntegrationActivityKey(v2) {
  return typeof v2 === "string" && KEY_RE.test(v2);
}
const ICON = { in: "inbox", out: "send", error: "bell", info: "check" };
function IntegrationActivity({ activityKey }) {
  const { t: t2, i18n } = useTranslation();
  const [items, setItems] = reactExports.useState(null);
  reactExports.useEffect(() => {
    let alive = true;
    setItems(null);
    if (!activityKey || !isIntegrationActivityKey(activityKey) || typeof window.cth?.integrationsActivity !== "function") {
      setItems([]);
      return void 0;
    }
    window.cth.integrationsActivity(activityKey).then((list2) => {
      if (alive) setItems(Array.isArray(list2) ? [...list2].sort((a, b) => b.at - a.at) : []);
    }).catch(() => {
      if (alive) setItems([]);
    });
    return () => {
      alive = false;
    };
  }, [activityKey]);
  const sentence2 = (it2) => {
    const key = `integrationActivity.${it2.event}`;
    if (it2.event && i18n.exists(key)) return t2(key, { ...it2.params ?? {} });
    return t2(`integrations.screen.activity.fallback.${it2.kind in ICON ? it2.kind : "info"}`);
  };
  if (items === null) return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: QUIET, "data-activity": "loading", children: t2("integrations.screen.activity.reading") });
  if (items.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4, padding: "8px 0" }, "data-activity": "empty", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("b", { style: { fontSize: 13, fontWeight: 600, color: "var(--cth-ink-900)" }, children: t2("integrations.screen.activity.empty") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: QUIET, children: activityKey ? t2("integrations.screen.activity.emptyLine") : t2("integrations.screen.activity.unsaved") })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { style: { listStyle: "none", margin: 0, padding: 0, border: "1px solid var(--cth-ink-300)", borderRadius: 10, background: "var(--cth-cream-100)", overflow: "hidden" }, "data-activity": "list", children: items.map((it2, i8) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { "data-activity-kind": it2.kind, style: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "8px 12px",
    boxShadow: i8 > 0 ? "inset 0 1px 0 var(--cth-ink-100)" : void 0
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, style: {
      width: 28,
      height: 28,
      flex: "none",
      display: "inline-grid",
      placeItems: "center",
      borderRadius: 8,
      border: "1px solid var(--cth-ink-300)",
      background: it2.kind === "error" ? "var(--cth-status-blocked-tint)" : "var(--cth-cream-200)",
      color: it2.kind === "error" ? "var(--cth-status-blocked)" : "var(--cth-ink-500)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: ICON[it2.kind] ?? "check", size: 14 }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1, minWidth: 0, fontSize: 13, lineHeight: "18px", color: "var(--cth-ink-700)" }, children: sentence2(it2) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("time", { dateTime: Number.isFinite(it2.at) ? new Date(it2.at).toISOString() : void 0, style: { flex: "none", fontFamily: "var(--cth-font-figures)", fontSize: 11, color: "var(--cth-ink-500)", whiteSpace: "nowrap" }, children: fmtWhen(it2.at, i18n.language) })
  ] }, `${it2.at}-${i8}`)) });
}
const QUIET = { margin: 0, fontSize: 12.5, lineHeight: 1.5, color: "var(--cth-ink-500)" };
const known = (p) => isConnectionProvider(p);
function useCloudTabOffice() {
  const { offices } = useCloudOffices();
  return reactExports.useMemo(() => {
    const office2 = OFFICE_WINDOW.office ? offices.find((o) => o.officeId === OFFICE_WINDOW.office) ?? null : offices.find((o) => o.input.kind === "cloud") ?? null;
    const officeId = OFFICE_WINDOW.office ?? office2?.officeId ?? null;
    const asleep = !OFFICE_WINDOW.inOffice && office2?.input.state === "asleep";
    return { officeId, asleep, agents: switchAgents(office2?.agents ?? []).map((a) => ({ id: a.id, name: a.name, orchestrator: a.isGod === true })) };
  }, [offices]);
}
function useAccountsTab(tab) {
  const conns = useAccountConnections();
  const macAgents = useStore((s) => s.agents);
  const cloud = useCloudTabOffice();
  const doors = reactExports.useMemo(() => accountDoors(), []);
  const officeId = tab === "cloud" ? cloud.officeId : null;
  const [grants, setGrants] = reactExports.useState(null);
  const [grantsWhy, setGrantsWhy] = reactExports.useState(null);
  const round = reactExports.useRef(0);
  const alive = reactExports.useRef(true);
  reactExports.useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  const readGrants = reactExports.useCallback(async () => {
    const mine = ++round.current;
    const take2 = (g, why) => {
      if (!alive.current || mine !== round.current) return;
      setGrants(g);
      setGrantsWhy(why);
    };
    if (tab === "local") {
      if (OFFICE_WINDOW.inOffice) {
        take2(null, "this_mac_only");
        return;
      }
      const all = await readAllAgents();
      take2(conns.grantsKnown ? { agents: conns.grants, allAgents: all ?? [] } : null, conns.grantsKnown ? null : "not_read");
      return;
    }
    if (!officeId) {
      take2(null, "no_office");
      return;
    }
    if (cloud.asleep) {
      take2(null, "asleep");
      return;
    }
    const r6 = await readOfficeGrants(officeId);
    take2(r6.ok ? { agents: r6.agents, allAgents: r6.allAgents } : null, r6.ok ? null : r6.code ?? r6.error);
  }, [tab, officeId, cloud.asleep, conns.grants, conns.grantsKnown]);
  reactExports.useEffect(() => {
    void readGrants();
  }, [readGrants]);
  const agents = tab === "local" ? OFFICE_WINDOW.inOffice ? [] : switchAgents(macAgents).map((a) => ({ id: a.id, name: a.name, orchestrator: a.isGod === true, agent: a })) : cloud.agents;
  const agentsSettable = tab === "local" ? !OFFICE_WINDOW.inOffice : doors.office && officeId !== null && !cloud.asleep;
  const afterList = async (r6) => {
    forgetAccountList();
    await conns.refresh();
    return r6;
  };
  const afterGrants = async (r6) => {
    if (tab === "local") await conns.refresh();
    await readGrants();
    return r6;
  };
  const setUse = (row2, on) => setAccountUse(useRequest(row2, tab, on)).then(afterList);
  const connect2 = (provider) => connectAccount(provider, tab).then(afterList);
  const disconnect2 = (row2) => OFFICE_WINDOW.inOffice ? Promise.resolve({ ok: false, error: "this_mac_only", code: "this_mac_only" }) : disconnectAccount(row2.connectionId, row2.provider).then(afterList);
  const reconnect = (row2) => OFFICE_WINDOW.inOffice ? Promise.resolve({ ok: false, error: "this_mac_only", code: "this_mac_only" }) : reconnectAccount(row2.connectionId, row2.provider).then(afterList);
  const setAgent = (agentId, provider, on) => {
    if (!agentsSettable) return Promise.resolve({ ok: false, error: "not_settable", code: "not_settable" });
    if (tab === "cloud") return setOfficeAgent(officeId, agentId, provider, on).then(afterGrants);
    return window.cth.setAgentConnection(agentId, provider, on).then(() => ({ ok: true }), (err) => ({ ok: false, error: err instanceof Error ? err.message : String(err) })).then(afterGrants);
  };
  const setAll = (provider, on) => {
    if (!agentsSettable) return Promise.resolve({ ok: false, error: "not_settable", code: "not_settable" });
    return (tab === "cloud" ? setOfficeAll(officeId, provider, on) : setAllAgents(provider, on)).then(afterGrants);
  };
  const reload = async () => {
    forgetAccountList();
    await conns.refresh();
  };
  const rows = accountRows(conns.rows, tab, known);
  return {
    known: conns.known,
    offered: conns.offered,
    asked: conns.asked,
    failure: conns.failure,
    confirmed: conns.confirmed,
    rows,
    tiles: accountTiles(rows, known, conns.services, conns.catalog),
    catalog: conns.catalog ?? [],
    doors,
    officeId,
    agents,
    agentsSettable,
    grants,
    grantsWhy,
    setUse,
    connect: connect2,
    disconnect: disconnect2,
    reconnect,
    setAgent,
    setAll,
    reload
  };
}
function RentCloudButton() {
  return null;
}
function NoOfficePlace() {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PlaceRow, { place: "cloud", dim: true, line: t2("integrations.where.noOffice"), control: /* @__PURE__ */ jsxRuntimeExports.jsx(RentCloudButton, {}) });
}
function useCloudOfficePlace() {
  const mode = useTeamsMode();
  const org = useOrg();
  const { license } = useSoloLicense();
  const enable = useCloudEnable();
  const { offices } = useCloudOffices();
  const listed2 = offices.some((o) => o.input.kind !== "sandbox");
  const tabOffice = offices.find((o) => o.input.kind === "cloud");
  const place = cloudOfficePlace(mode, license, enable.state, listed2 || cloudOfficeHeld(enable), cloudEnableOffered(enable.state), Date.now(), org?.you?.cloudOffice === true);
  return { place, reach: !tabOffice ? "away" : tabOffice.input.state === "asleep" ? "asleep" : "connected" };
}
function cloudPlaceLine(t2, cloud, line2) {
  return cloud.reach === "away" ? t2("integrations.where.away") : cloud.reach === "asleep" ? t2("integrations.where.asleep") : line2;
}
function useCloudSetUp() {
  const [confirming, setConfirming] = reactExports.useState(false);
  const [busy, setBusy] = reactExports.useState(false);
  const press2 = () => {
    if (busy) return;
    setBusy(true);
    void setUpCloudOffice(() => setConfirming(true)).finally(() => setBusy(false));
  };
  return { press: press2, busy, sheet: confirming ? /* @__PURE__ */ jsxRuntimeExports.jsx(ConfirmComputerSheet, { onClose: () => setConfirming(false) }) : null };
}
function NotSetUpPlace() {
  const { t: t2 } = useTranslation();
  const setUp2 = useCloudSetUp();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PlaceRow,
      {
        place: "cloud",
        dim: true,
        line: t2("integrations.where.notSetUp"),
        control: /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "primary", disabled: setUp2.busy, onClick: setUp2.press, dataAttrs: { "data-where-set-up": "" }, children: t2("integrations.where.setUp") })
      }
    ),
    setUp2.sheet
  ] });
}
function TeamInactivePlace() {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PlaceRow, { place: "cloud", dim: true, line: t2("pro.cloud.teamInactive") });
}
function MissingOfficePlace({ cloud }) {
  return cloud.place === "notSetUp" ? /* @__PURE__ */ jsxRuntimeExports.jsx(NotSetUpPlace, {}) : cloud.place === "teamInactive" ? /* @__PURE__ */ jsxRuntimeExports.jsx(TeamInactivePlace, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(NoOfficePlace, {});
}
function PlacePicks({ cards, value, onChange, label: label2 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "radiogroup", "aria-label": label2, style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 8 }, "data-place-picks": value, children: cards.map((c) => {
    const on = c.value === value;
    const press2 = () => {
      if (c.setUp) c.setUp();
      else if (c.rent) return;
      else if (!c.disabled) onChange(c.value);
    };
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        role: "radio",
        "aria-checked": on,
        "aria-disabled": c.disabled || void 0,
        onClick: press2,
        "data-place-pick": c.value,
        style: {
          display: "flex",
          alignItems: "flex-start",
          gap: 10,
          textAlign: "start",
          padding: "10px 12px",
          borderRadius: 10,
          font: "inherit",
          border: `1px solid ${on ? "var(--cth-accent-line)" : "var(--cth-ink-300)"}`,
          background: on ? "var(--cth-accent-soft)" : c.disabled ? "var(--cth-cream-100)" : "var(--cth-cream-50)",
          cursor: c.disabled && !c.rent && !c.setUp ? "default" : "pointer"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, style: { width: 30, height: 30, flexShrink: 0, borderRadius: 8, display: "grid", placeItems: "center", background: "var(--cth-cream-200)", color: "var(--cth-ink-700)", opacity: c.disabled ? 0.55 : 1 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: c.place === "here" ? "computer" : "cloud", size: 15 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, fontWeight: 500, color: c.disabled ? "var(--cth-ink-500)" : "var(--cth-ink-900)" }, children: c.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: c.line })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, style: { width: 14, height: 14, flexShrink: 0, marginTop: 2, borderRadius: "50%", boxSizing: "border-box", border: on ? "4px solid var(--cth-accent-text)" : "1.5px solid var(--cth-ink-500)" } })
        ]
      },
      c.value
    );
  }) });
}
const LOCAL = "local";
function slackMoveNotice(t2, a, to, from, nameOf) {
  const K2 = "integrations.slack.answersIn";
  if (a.ok) {
    if (a.warning) return { tone: "waiting", word: t2(`${K2}.forced.word`), text: t2(`${K2}.forced.text`) };
    return { tone: "working", word: t2(`${K2}.moved.word`, { office: nameOf(a.where) }), text: a.where === LOCAL ? t2(`${K2}.moved.offThere`, { office: nameOf(from) }) : t2(`${K2}.moved.offHere`) };
  }
  const still = t2(`${K2}.still`, { where: nameOf(from) });
  if (a.code === "unreachable") {
    return to === LOCAL ? { tone: "waiting", word: t2(`${K2}.force.word`, { office: nameOf(from) }), text: t2(`${K2}.force.text`, { office: nameOf(from) }), action: "force" } : { tone: "waiting", word: t2(`${K2}.unreachable`, { office: nameOf(to) }), text: still, action: "retry" };
  }
  if (a.code === "missing_tokens") return { tone: "waiting", word: t2(`${K2}.missing.word`), text: t2(`${K2}.missing.text`) };
  if (a.code === "office_refused") return { tone: "waiting", word: t2(`${K2}.refused`, { office: nameOf(to) }), text: still, action: "retry" };
  if (a.code === "bad_target") return { tone: "waiting", word: t2(`${K2}.badTarget`), text: still };
  return { tone: "waiting", word: t2(`${K2}.failed`), text: still, action: "retry" };
}
let said = null;
const hear = /* @__PURE__ */ new Set();
function say(next) {
  said = next;
  hear.forEach((f) => f());
}
const subscribe$3 = (f) => {
  hear.add(f);
  return () => {
    hear.delete(f);
  };
};
const SLACK_PLACE_TASK = "slack:answersIn";
const SLACK_OFFICE_POST_TASK = "slack:officePost";
const STAGED$1 = /* @__PURE__ */ new WeakMap();
const stagedOf$2 = (d) => {
  let m = STAGED$1.get(d);
  if (!m) {
    m = {};
    STAGED$1.set(d, m);
  }
  return m;
};
function useWhere(api2, gen) {
  const [now2, setNow] = reactExports.useState(null);
  reactExports.useEffect(() => {
    let alive = true;
    void (api2.slackAnswersIn?.() ?? Promise.resolve(null)).then((r6) => {
      if (alive && r6) setNow({ where: r6.where, picked: r6.picked === true });
    }).catch(() => void 0);
    return () => {
      alive = false;
    };
  }, [api2, gen]);
  return now2;
}
function SlackPlaces({ draft, setUp: setUp2, gen, cloud }) {
  const { t: t2 } = useTranslation();
  const { offices } = useCloudOffices();
  const officeSetUp = useCloudSetUp();
  const api2 = window.cth;
  const now2 = useWhere(api2, gen);
  const notice = reactExports.useSyncExternalStore(subscribe$3, () => said);
  const [busy, setBusy] = reactExports.useState(false);
  const K2 = "integrations.where.slack";
  const nameOf = (id) => {
    if (id === LOCAL) return t2("pro.office.main");
    const key = officeNameKey(offices.find((o) => o.officeId === id)?.input.kind);
    return key ? t2(key) : "";
  };
  const officeIds = offices.map((o) => o.officeId).filter((id) => nameOf(id) !== "");
  if (!api2.slackAnswerIn || now2 === null) return null;
  const saved = now2.picked || setUp2 ? now2.where : officeIds[0] ?? LOCAL;
  const m = stagedOf$2(draft);
  const shown2 = (draft.hasTask(SLACK_PLACE_TASK) ? m.to : void 0) ?? saved;
  const pick2 = (to) => {
    say(null);
    if (to === saved) {
      delete m.to;
      draft.setTask(SLACK_PLACE_TASK, null);
      return;
    }
    m.to = to;
    draft.setTask(SLACK_PLACE_TASK, async () => {
      const from = now2.where;
      const a = await api2.slackAnswerIn(to).catch((e) => ({ ok: false, code: "failed", error: e instanceof Error ? e.message : String(e) }));
      delete m.to;
      if (!a.ok) {
        const n = slackMoveNotice(t2, a, to, from, nameOf);
        say({ ...n, to });
        throw new Error(`${n.word} ${n.text}`);
      }
      say(a.warning ? { ...slackMoveNotice(t2, a, to, from, nameOf), to } : null);
    });
  };
  const again = async (to, force = false) => {
    setBusy(true);
    const a = await api2.slackAnswerIn(to, force).catch((e) => ({ ok: false, code: "failed", error: e instanceof Error ? e.message : String(e) }));
    setBusy(false);
    say(a.ok && !a.warning ? null : { ...slackMoveNotice(t2, a, to, now2.where, nameOf), to });
  };
  const live2 = (id) => setUp2 && now2.where === id;
  const cards = [
    ...officeIds.length ? officeIds.map((id) => ({
      value: id,
      place: "cloud",
      title: officeIds.length > 1 ? nameOf(id) : t2("integrations.where.cloud"),
      line: [live2(id) ? t2(`${K2}.now`) : "", t2(`${K2}.cloudLine`), !setUp2 && !now2.picked && id === officeIds[0] ? t2(`${K2}.pickedForYou`) : ""].filter(Boolean).join(" ")
    })) : [cloud.place === "office" ? { value: "away", place: "cloud", title: t2("integrations.where.cloud"), line: t2("integrations.where.away"), disabled: true } : cloud.place === "notSetUp" ? { value: "setUp", place: "cloud", title: t2("integrations.where.cloud"), line: t2("integrations.where.notSetUp"), disabled: true, setUp: officeSetUp.press } : cloud.place === "teamInactive" ? { value: "teamInactive", place: "cloud", title: t2("integrations.where.cloud"), line: t2("pro.cloud.teamInactive"), disabled: true } : { value: "rent", place: "cloud", title: t2("integrations.where.cloud"), line: t2("integrations.where.noOffice"), disabled: true, rent: true }],
    { value: LOCAL, place: "here", title: t2("integrations.where.here"), line: [live2(LOCAL) ? t2(`${K2}.now`) : "", t2(`${K2}.hereLine`)].filter(Boolean).join(" ") }
  ];
  const placeName = (id) => id === LOCAL ? t2(`${K2}.placeHere`) : t2(`${K2}.placeCloud`, { office: nameOf(id) });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, "data-slack-places": shown2, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: t2(`${K2}.answersIn`) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(PlacePicks, { cards, value: shown2, onChange: pick2, label: t2(`${K2}.answersIn`) }),
    officeSetUp.sheet,
    notice ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      Notice$3,
      {
        tone: notice.tone,
        word: notice.word,
        action: notice.action === "force" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: () => say(null), children: t2("pro.dialog.cancel") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: busy, onClick: () => {
            void again(LOCAL, true);
          }, dataAttrs: { "data-slack-force": "true" }, children: t2("integrations.slack.answersIn.force.button") })
        ] }) : notice.action === "retry" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: busy, onClick: () => {
          void again(notice.to);
        }, children: t2("integrations.slack.answersIn.tryAgain") }) : void 0,
        children: notice.text
      }
    ) : !setUp2 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "17px", color: "var(--cth-ink-500)" }, "data-slack-places-why": "setup", children: t2(`${K2}.notSetUp`, { place: placeName(shown2) }) }) : shown2 !== now2.where ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "17px", color: "var(--cth-ink-500)" }, "data-slack-places-why": "moves", children: t2(`${K2}.moves`, { place: placeName(shown2) }) }) : null
  ] });
}
function SlackPostPlaces({ config: config2, draft, setUp: setUp2, gen, cloud: place }) {
  const { t: t2 } = useTranslation();
  const api2 = window.cth;
  const now2 = useWhere(api2, gen);
  const { offices } = useCloudOffices();
  const { get, on } = useSlackView(config2, null);
  const K2 = "integrations.where.slack";
  const officeId = now2 && now2.where !== LOCAL ? now2.where : null;
  const [officePost, setOfficePost] = reactExports.useState(null);
  reactExports.useEffect(() => {
    let alive = true;
    setOfficePost(null);
    if (!officeId || !api2.cloudOfficeConfig) return void 0;
    void api2.cloudOfficeConfig(officeId).then((r6) => {
      if (alive && r6.state.reached) setOfficePost(r6.config.slackProactivePosting === true);
    }).catch(() => void 0);
    return () => {
      alive = false;
    };
  }, [api2, officeId, gen]);
  if (!now2) return null;
  if (!setUp2) return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0, fontSize: 12.5, lineHeight: 1.5, color: "var(--cth-ink-500)" }, "data-slack-post-why": "setup", children: t2(`${K2}.postSetUp`) });
  const m = stagedOf$2(draft);
  const label2 = t2("integrations.hub.sl.post");
  const hereLive = now2.where === LOCAL ? on : !!get("slackBotToken", "");
  const hereOn = hereLive && get("slackProactivePosting", false);
  const here = /* @__PURE__ */ jsxRuntimeExports.jsx(PlaceRow, { place: "here", line: t2(hereOn ? `${K2}.postOn` : `${K2}.postOff`), control: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on: hereOn, disabled: !hereLive, label: label2, onChange: (v2) => stageSlack(draft, { slackProactivePosting: v2 }) }) });
  const shownOffice = (draft.hasTask(SLACK_OFFICE_POST_TASK) ? m.officePost : void 0) ?? officePost ?? false;
  const cloud = offices.length === 0 ? place.place === "office" ? /* @__PURE__ */ jsxRuntimeExports.jsx(PlaceRow, { place: "cloud", dim: true, line: t2("integrations.where.away") }) : /* @__PURE__ */ jsxRuntimeExports.jsx(MissingOfficePlace, { cloud: place }) : officeId ? /* @__PURE__ */ jsxRuntimeExports.jsx(
    PlaceRow,
    {
      place: "cloud",
      line: officePost === null ? t2("pro.caps.conn.notReadTitle") : t2(shownOffice ? `${K2}.postOn` : `${K2}.postOff`),
      control: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Switch,
        {
          on: shownOffice,
          disabled: officePost === null || !api2.cloudOfficeConfigUpdate,
          label: `${label2}, ${t2("integrations.where.cloud")}`,
          onChange: (v2) => {
            if (v2 === officePost) {
              delete m.officePost;
              draft.setTask(SLACK_OFFICE_POST_TASK, null);
              return;
            }
            m.officePost = v2;
            draft.setTask(SLACK_OFFICE_POST_TASK, async () => {
              const r6 = await api2.cloudOfficeConfigUpdate(officeId, { slackProactivePosting: v2 });
              delete m.officePost;
              if (!r6.state.reached || r6.state.refused.includes("slackProactivePosting")) throw new Error(t2(`${K2}.postNotSaved`));
              setOfficePost(r6.config.slackProactivePosting === true);
            });
          }
        }
      )
    }
  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(NotYetPlace, { place: "cloud", line: t2(`${K2}.postNotHere`) });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-slack-post-places": true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: "0 0 8px", fontSize: 12.5, lineHeight: 1.5, color: "var(--cth-ink-700)" }, children: t2(`${K2}.postLine`) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(WherePart, { title: t2(`${K2}.postTitle`), children: [
      here,
      cloud
    ] })
  ] });
}
const providerLabel = (p) => connectionLabel(p, lastCatalog());
const accountLogo = (p) => logoIdFor({ templateId: p, label: providerLabel(p) });
const MUTED$4 = { fontSize: 12, lineHeight: "17px", color: "var(--cth-ink-500)" };
const GROUP_HEAD$1 = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  margin: 0,
  padding: "14px 10px 6px",
  fontFamily: "var(--cth-font-mono)",
  fontSize: 11,
  lineHeight: "14px",
  fontWeight: 500,
  textTransform: "uppercase",
  letterSpacing: "var(--cth-track-label)",
  color: "var(--cth-ink-500)"
};
const QUIET_NOTE$1 = { margin: 0, padding: "4px 10px 2px", ...MUTED$4 };
function IntegrationsHead({ summary, framed }) {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: {
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    gap: 12,
    minWidth: 0,
    flexWrap: "wrap",
    ...framed === "page" ? { padding: "10px 16px 0" } : { padding: "0 0 12px" }
  }, "data-integrations-head-bar": true, children: [
    framed === "page" && /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { style: { margin: 0, fontSize: 18, lineHeight: "24px", fontWeight: 600, color: "var(--cth-ink-900)", whiteSpace: "nowrap" }, children: t2("integrations.screen.title") }),
    summary && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)", whiteSpace: "nowrap", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }, children: summary })
  ] });
}
const ACCOUNT_TASK = "account:";
const useTaskId = (tab, connectionId) => `${ACCOUNT_TASK}use:${tab}:${connectionId}`;
const allTaskId = (tab, provider) => `${ACCOUNT_TASK}all:${tab}:${provider}`;
const agentTaskId = (tab, provider, agentId) => `${ACCOUNT_TASK}agent:${tab}:${provider}:${agentId}`;
const keyTaskId = (name2) => `${ACCOUNT_TASK}key:${name2}`;
const GITHUB_TASK = `${ACCOUNT_TASK}key::github`;
const STAGED = /* @__PURE__ */ new WeakMap();
function stagedOf$1(d) {
  let m = STAGED.get(d);
  if (!m) {
    m = /* @__PURE__ */ new Map();
    STAGED.set(d, m);
  }
  return m;
}
function staged$1(d, id) {
  const m = stagedOf$1(d);
  return d.hasTask(id) && m.has(id) ? m.get(id) : null;
}
function stage(d, id, next, saved, run) {
  const m = stagedOf$1(d);
  if (saved !== null && next === saved) {
    m.delete(id);
    d.setTask(id, null);
    return;
  }
  m.set(id, next);
  d.setTask(id, async () => {
    const r6 = await run();
    m.delete(id);
    if (!r6.ok) {
      d.setTask(id, null);
      throw new Error(r6.code ?? r6.error);
    }
  });
}
function accountsSaveNote(errors, t2) {
  const mine = errors.filter((e) => e.id.startsWith(ACCOUNT_TASK));
  if (mine.length === 0) return null;
  const key = mine.find((e) => e.id.startsWith(`${ACCOUNT_TASK}key:`));
  if (key && mine.length === 1) return t2(key.message === "unreachable" ? "integrations.accounts.key.unreachable" : "integrations.accounts.key.refused");
  return t2("integrations.accounts.partSaved");
}
function shownUse(d, tab, row2) {
  return staged$1(d, useTaskId(tab, row2.connectionId)) ?? row2.on ?? tab === "local";
}
function accountListRow(acc, tab, d, row2, t2, lang) {
  const name2 = providerLabel(row2.provider);
  if (row2.status === "reconnect") return { name: name2, logo: accountLogo(row2.provider), line: t2("pro.caps.conn.broken", { provider: name2 }), chip: t2("settings.accounts.chip.reconnect"), tone: "warn" };
  const on = shownUse(d, tab, row2);
  const when = whenShort(row2.createdAt, lang);
  const twin = !!row2.account && acc.rows.filter((r6) => r6.provider === row2.provider).length > 1;
  const after = twin ? "After" : "";
  const g = acc.grants;
  let line2;
  if (!g || !on) line2 = t2(`settings.accounts.row.connectedOnly${after}`, { when });
  else {
    const all = g.allAgents.includes(row2.provider);
    const names2 = all ? [t2("integrations.accounts.everyAgent")] : acc.agents.filter((a) => (g.agents[a.id] ?? []).includes(row2.provider)).map((a) => a.name);
    line2 = names2.length ? t2(`settings.accounts.row.connected${after}`, { when, names: namesList(names2, lang) }) : t2(`settings.accounts.row.unused${after}`, { when });
  }
  if (row2.callable === false) line2 = t2("integrations.accounts.notCallable");
  line2 = line2.replace(/\s+/g, " ").trim();
  return { name: name2, logo: accountLogo(row2.provider), line: twin ? `${row2.account} · ${line2}` : line2, chip: t2(on ? "integrations.screen.on" : "integrations.screen.off"), tone: on ? "ok" : "off" };
}
const againKey = (connectionId) => `again:${connectionId}`;
const WAITING_CHECK_MS = 15e3;
function useConnectFlow(acc, onConnected) {
  const { t: t2 } = useTranslation();
  const [phases, setPhases] = reactExports.useState({});
  const [confirming, setConfirming] = reactExports.useState(false);
  const [tick2, setTick] = reactExports.useState(0);
  const set2 = (p, next) => setPhases((cur2) => {
    const out = { ...cur2 };
    if (next) out[p] = next;
    else delete out[p];
    return out;
  });
  const done = reactExports.useRef({ onConnected, reload: acc.reload });
  done.current = { onConnected, reload: acc.reload };
  reactExports.useEffect(() => {
    const now2 = Date.now();
    for (const [p, ph] of Object.entries(phases)) {
      if (ph?.phase !== "waiting") continue;
      if (ph.again) {
        const row2 = acc.rows.find((r6) => r6.connectionId === ph.again);
        if (row2 && !row2.account && !ph.hidden) set2(p, { ...ph, hidden: true });
        else if (row2 && row2.status === "ok" && (ph.hidden && row2.account || ph.broken)) {
          set2(p, { phase: "done", connectionId: row2.connectionId });
          proToast(t2("integrations.nango.againToast", { provider: providerLabel(row2.provider) }), { tone: "ok" });
          done.current.onConnected(row2, true);
        } else if (Date.parse(ph.until) <= now2) set2(p, { phase: "expired" });
        continue;
      }
      const fresh = acc.rows.find((r6) => r6.provider === p && r6.status === "ok" && !ph.had.includes(r6.connectionId));
      if (fresh) {
        set2(p, { phase: "done", connectionId: fresh.connectionId });
        proToast(t2("settings.accounts.connectedToast", { provider: providerLabel(p) }), { tone: "ok" });
        done.current.onConnected(fresh, false);
      } else if (Date.parse(ph.until) <= now2) set2(p, { phase: "expired" });
    }
  }, [acc.rows, phases, tick2]);
  const waiting2 = Object.values(phases).some((ph) => ph?.phase === "waiting");
  reactExports.useEffect(() => {
    if (!waiting2) return void 0;
    let asking2 = false;
    let gap2 = WAITING_ASK_MS;
    let notBefore = 0;
    const ask2 = () => {
      const at2 = Date.now();
      if (asking2 || at2 < notBefore) return;
      asking2 = true;
      void done.current.reload().finally(() => {
        asking2 = false;
        gap2 = askAgainIn(gap2, lastListFailure() === "rate_limited");
        notBefore = gap2 > WAITING_ASK_MS ? at2 + gap2 - WAITING_ASK_MS / 2 : 0;
      });
    };
    window.addEventListener("focus", ask2);
    const again = window.setInterval(ask2, WAITING_ASK_MS);
    const id = window.setInterval(() => setTick((n) => n + 1), WAITING_CHECK_MS);
    return () => {
      window.removeEventListener("focus", ask2);
      window.clearInterval(again);
      window.clearInterval(id);
    };
  }, [waiting2]);
  const connect2 = async (provider) => {
    const had = acc.rows.filter((r22) => r22.provider === provider && r22.status === "ok").map((r22) => r22.connectionId);
    set2(provider, { phase: "opening" });
    const r6 = await acc.connect(provider);
    if (r6.ok) {
      set2(provider, { phase: "waiting", until: r6.until, had });
      return;
    }
    if (r6.code === "confirm_needed") {
      set2(provider, null);
      setConfirming(true);
      return;
    }
    set2(provider, { phase: "failed" });
  };
  const reconnect = async (row2) => {
    const key = againKey(row2.connectionId);
    set2(key, { phase: "opening" });
    const r6 = await acc.reconnect(row2);
    if (r6.ok) {
      set2(key, { phase: "waiting", until: r6.until, had: [], again: row2.connectionId, broken: row2.status === "reconnect" });
      return;
    }
    if (r6.code === "confirm_needed") {
      set2(key, null);
      setConfirming(true);
      return;
    }
    set2(key, { phase: "failed" });
  };
  return { phases, connect: connect2, reconnect, cancel: (p) => set2(p, null), confirming, setConfirming };
}
const logoMemo = /* @__PURE__ */ new Map();
function useNangoLogos(catalog) {
  const want = catalog.filter((c) => typeof c.logoKey === "string" && c.logoKey).map((c) => ({ id: c.id, key: c.logoKey }));
  const sig = want.map((w2) => `${w2.id}:${w2.key}`).join(",");
  const [, bump2] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const missing2 = want.filter((w2) => logoMemo.get(w2.id)?.key !== w2.key);
    if (!missing2.length) return void 0;
    let alive = true;
    void readLogos(missing2).then((got) => {
      for (const w2 of missing2) if (got[w2.id]) logoMemo.set(w2.id, { key: w2.key, src: got[w2.id] });
      if (alive) bump2((n) => n + 1);
    });
    return () => {
      alive = false;
    };
  }, [sig]);
  const out = {};
  for (const w2 of want) {
    const m = logoMemo.get(w2.id);
    if (m && m.key === w2.key) out[w2.id] = m.src;
  }
  return out;
}
function AccountsGroup({ acc, tab, flow, tiles, count, quiet, children, bare: bare2 = false }) {
  const { t: t2, i18n } = useTranslation();
  const { accounts: consoleHost } = useConsoleHosts();
  const failure = acc.asked ? null : acc.failure;
  const askConfirm = failure === "confirm_needed" && !acc.confirmed;
  const again = useRetry(acc.reload);
  reactExports.useEffect(() => {
    again.clear();
  }, [failure]);
  const tried = triedAtLine(t2, again.triedAt, i18n.language);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "section",
    {
      "aria-label": t2("integrations.screen.group.accounts"),
      "data-integrations-group": "accounts",
      style: bare2 && !quiet && (acc.confirmed || failure) ? { flexShrink: 0, padding: "8px 2px 6px", boxShadow: "inset 0 1px 0 var(--cth-ink-300)" } : void 0,
      children: [
        !bare2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { style: GROUP_HEAD$1, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t2("integrations.screen.group.accounts") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontFamily: "var(--cth-font-figures)" }, children: count })
        ] }),
        acc.confirmed && !quiet && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { padding: "2px 10px 6px" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ConfirmedLine, {}) }),
        failure === "upstream_unavailable" && !quiet && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { padding: "2px 10px 6px" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(UnavailableNotice, { confirmed: acc.confirmed, r: again }) }),
        failure && failure !== "upstream_unavailable" && !quiet && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6, padding: "2px 10px 6px" }, "data-accounts-failure": failure, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { ...MUTED$4, color: "var(--cth-ink-900)" }, children: [t2(listFailureKey(failure, acc.confirmed), { console: consoleHost }), askConfirm ? null : tried].filter(Boolean).join(" ") }),
          askConfirm && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: () => flow.setConfirming(true), children: t2("settings.accounts.confirm.title") }) }),
          !askConfirm && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(RetryButton, { r: again }) })
        ] }),
        children,
        !bare2 && !quiet && acc.asked && acc.rows.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: QUIET_NOTE$1, children: t2("integrations.screen.noneConnected") }),
        tiles.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-accounts-tiles": true, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { ...QUIET_NOTE$1, padding: "8px 10px 2px" }, children: t2("integrations.accounts.tilesHead") }),
          tiles.map((x) => /* @__PURE__ */ jsxRuntimeExports.jsx(Tile2, { provider: x.provider, soon: x.soon === true, tab, acc, flow }, x.provider)),
          tiles.some((x) => x.soon !== true) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { ...QUIET_NOTE$1, padding: "4px 10px 2px" }, "data-accounts-via-nango": true, children: t2("integrations.accounts.viaNango") })
        ] }),
        flow.confirming && /* @__PURE__ */ jsxRuntimeExports.jsx(Sheet, { onClose: () => flow.setConfirming(false), width: 460, zIndex: 1200, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { padding: 18 }, "data-accounts-confirm-sheet": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          ConfirmBox,
          {
            start: null,
            onConfirmed: () => {
              flow.setConfirming(false);
              cloudDeviceConfirmed();
              void acc.reload();
            },
            onKey: () => {
              flow.setConfirming(false);
              void acc.reload();
            }
          }
        ) }) })
      ]
    }
  );
}
function GmailSendOnly({ provider, style: style2 }) {
  const { t: t2 } = useTranslation();
  if (provider !== "google-mail") return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { ...MUTED$4, display: "block", ...style2 }, "data-gmail-send-only": true, children: t2("integrations.accounts.gmailSendOnly") });
}
function Tile2({ provider, soon, tab, acc, flow }) {
  const { t: t2 } = useTranslation();
  const ph = flow.phases[provider];
  const name2 = providerLabel(provider);
  const notYet = tab === "cloud" && !acc.doors.madeFor;
  const line2 = soon ? t2("integrations.accounts.comingSoon") : ph?.phase === "waiting" ? t2("settings.accounts.waiting") : ph?.phase === "expired" ? t2("settings.accounts.expired") : ph?.phase === "failed" ? t2("settings.accounts.startFailedTitle") : notYet ? t2("integrations.accounts.notAvailable") : acc.catalog.find((c) => c.id === provider)?.callable === false ? t2("integrations.accounts.notCallable") : t2(tileLineKey(provider));
  const chip2 = ph?.phase === "opening" ? { tone: "think", text: t2("settings.accounts.chip.opening") } : ph?.phase === "waiting" ? { tone: "think", text: t2("settings.accounts.chip.waiting") } : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, margin: "1px 0", padding: "8px 10px" }, "data-accounts-tile": provider, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ServiceLogo, { id: accountLogo(provider), size: 32, title: name2 }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "flex", alignItems: "center", gap: 8, minWidth: 0 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 13.5, fontWeight: 500, lineHeight: "18px" }, children: name2 }),
        chip2 && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: chip2.tone, children: chip2.text })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MUTED$4, children: line2 }),
      !soon && /* @__PURE__ */ jsxRuntimeExports.jsx(GmailSendOnly, { provider })
    ] }),
    soon ? null : ph?.phase === "waiting" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: () => flow.cancel(provider), children: t2("settings.accounts.cancel") }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: notYet || ph?.phase === "opening", onClick: () => {
      void flow.connect(provider);
    }, children: t2("settings.accounts.connectBtn") })
  ] });
}
function AccountControl({ acc, tab, row: row2, draft, inOffice }) {
  const { t: t2 } = useTranslation();
  const label2 = t2(tab === "local" ? "integrations.accounts.useOnMac" : "integrations.accounts.useInCloud");
  const live2 = acc.doors.setUse;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 10 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", flexDirection: "column", alignItems: "flex-end", gap: 2 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 8, fontSize: 12.5, fontWeight: 500, color: live2 ? "var(--cth-ink-900)" : "var(--cth-ink-500)" }, children: [
        label2,
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Switch,
          {
            on: shownUse(draft, tab, row2),
            disabled: !live2,
            label: label2,
            onChange: (v2) => stage(draft, useTaskId(tab, row2.connectionId), v2, row2.on, () => acc.setUse(row2, v2))
          }
        )
      ] }),
      !live2 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MUTED$4, children: t2("integrations.accounts.notAvailable") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AccountMenu, { acc, row: row2, draft, inOffice })
  ] });
}
function useRemoveAccount(acc, draft) {
  const { t: t2 } = useTranslation();
  const [asking2, setAsking] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(null);
  const disconnect2 = async (row2) => {
    const name22 = providerLabel(row2.provider);
    setAsking(null);
    setBusy(row2.connectionId);
    for (const tab of ACCOUNT_TABS) draft.setTask(useTaskId(tab, row2.connectionId), null);
    const r6 = await acc.disconnect(row2);
    setBusy(null);
    if (r6.ok) proToast(t2("settings.accounts.disconnectedToast", { provider: name22 }));
    else proToast(`${t2("settings.accounts.notDisconnectedTitle")} ${t2("settings.accounts.notDisconnected", { provider: name22 })}`, { tone: "bad", wrap: true });
  };
  const name2 = asking2 ? providerLabel(asking2.provider) : "";
  const dialog = asking2 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
    ConfirmDialog,
    {
      title: t2("settings.accounts.disconnect.title", { provider: name2 }),
      body: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: "0 0 8px" }, children: t2("settings.accounts.disconnect.stopsAll", { provider: name2 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0 }, children: asking2.account ? t2("settings.accounts.disconnect.deletedWith", { account: asking2.account }) : t2("settings.accounts.disconnect.deleted") })
      ] }),
      confirmLabel: t2("settings.accounts.disconnectBtn"),
      onConfirm: () => {
        void disconnect2(asking2);
      },
      onClose: () => setAsking(null)
    }
  ) : null;
  return { ask: setAsking, busy, dialog };
}
function AccountMenu({ acc, row: row2, draft, inOffice }) {
  const { t: t2 } = useTranslation();
  const [open2, setOpen] = reactExports.useState(false);
  const remove2 = useRemoveAccount(acc, draft);
  const busy = remove2.busy === row2.connectionId;
  const box2 = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!open2) return void 0;
    const away = (e) => {
      if (box2.current && !box2.current.contains(e.target)) setOpen(false);
    };
    const esc2 = (e) => {
      if (e.key === "Escape" && !e.defaultPrevented) {
        e.preventDefault();
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", away);
    window.addEventListener("keydown", esc2);
    return () => {
      document.removeEventListener("mousedown", away);
      window.removeEventListener("keydown", esc2);
    };
  }, [open2]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { ref: box2, style: { position: "relative", display: "inline-flex" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "aria-label": t2("integrations.accounts.more"),
        title: t2("integrations.accounts.more"),
        "aria-haspopup": "menu",
        "aria-expanded": open2,
        disabled: busy,
        onClick: () => setOpen((v2) => !v2),
        "data-account-menu": true,
        style: { width: 28, height: 28, borderRadius: 7, border: "1px solid var(--cth-ink-300)", background: "var(--cth-cream-100)", color: "var(--cth-ink-700)", display: "grid", placeItems: "center", cursor: busy ? "default" : "pointer", opacity: busy ? 0.55 : 1 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "more", size: 14 })
      }
    ),
    open2 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "menu", style: { position: "absolute", right: 0, top: 34, zIndex: 20, width: 250, padding: 4, borderRadius: 10, border: "1px solid var(--cth-ink-300)", background: "var(--cth-cream-50)", boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        role: "menuitem",
        disabled: inOffice,
        onClick: () => {
          setOpen(false);
          remove2.ask(row2);
        },
        "data-account-disconnect": inOffice ? "greyed" : "live",
        style: { width: "100%", display: "flex", alignItems: "flex-start", gap: 8, padding: "7px 10px", borderRadius: 7, border: "none", background: "transparent", font: "inherit", textAlign: "start", color: "var(--cth-ink-900)", cursor: inOffice ? "default" : "pointer", opacity: inOffice ? 0.55 : 1 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "trash", size: 14, style: { marginTop: 2 } }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12.5 }, children: t2("settings.accounts.disconnectBtn") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MUTED$4, children: t2(inOffice ? "integrations.accounts.disconnectHere" : "integrations.accounts.disconnectSub") })
          ] })
        ]
      }
    ) }),
    remove2.dialog
  ] });
}
function AccountBody({ acc, tab, row: row2, draft, onReconnect, part = "all" }) {
  const { t: t2 } = useTranslation();
  const p = row2.provider;
  const useOn = shownUse(draft, tab, row2);
  const g = acc.grants;
  const why = acc.grantsWhy;
  const whyLine = g ? null : why === "this_mac_only" ? t2("integrations.accounts.macAgentsHere") : why === "no_office" ? t2("integrations.accounts.noOffice") : why === "asleep" ? t2("integrations.accounts.asleep") : why === "unreachable" ? t2("integrations.accounts.unreachable") : why === "not_available" ? t2("integrations.accounts.notAvailable") : t2("pro.caps.conn.notReadTitle");
  const allDoor = tab === "cloud" || acc.doors.allAgents;
  const settable = acc.agentsSettable && useOn;
  const savedAll = g ? g.allAgents.includes(p) : false;
  const allOn = staged$1(draft, allTaskId(tab, p)) ?? savedAll;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12 }, "data-account-pane": tab, children: [
    part !== "agents" && row2.status === "reconnect" && /* @__PURE__ */ jsxRuntimeExports.jsx(Notice$3, { tone: "waiting", word: t2("pro.caps.conn.brokenTitle"), action: /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: onReconnect, children: t2("settings.accounts.reconnectBtn") }), children: t2("pro.caps.conn.broken", { provider: providerLabel(p) }) }),
    part !== "agents" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0, fontSize: 12.5, lineHeight: 1.5, color: "var(--cth-ink-700)" }, children: t2("integrations.accounts.desc", { line: t2(tileLineKey(p)) }) }),
    part !== "agents" && /* @__PURE__ */ jsxRuntimeExports.jsx(GmailSendOnly, { provider: p, style: { fontSize: 12.5, lineHeight: 1.5 } }),
    part === "all" && /* @__PURE__ */ jsxRuntimeExports.jsx(SectionH, { children: t2(tab === "local" ? "integrations.accounts.agentsMac" : "integrations.accounts.agentsCloud") }),
    part === "about" ? null : whyLine ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MUTED$4, "data-account-agents-why": why ?? "", children: whyLine }) : g && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      !useOn && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MUTED$4, "data-account-use-off": true, children: t2(tab === "local" ? "integrations.accounts.macOff" : "integrations.accounts.cloudOff") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6, opacity: useOn ? 1 : 0.55 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", border: "1px solid var(--cth-ink-300)", borderRadius: 10, background: "var(--cth-cream-100)", opacity: allDoor ? 1 : 0.55 }, "data-account-all": allOn ? "on" : "off", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, fontWeight: 600, color: "var(--cth-ink-900)" }, children: t2("integrations.accounts.allAgents") }),
            !allDoor ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MUTED$4, children: t2("integrations.accounts.notAvailable") }) : allOn && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MUTED$4, children: t2("integrations.accounts.allAgentsOn") })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Switch,
            {
              on: allOn,
              disabled: !settable || !allDoor,
              label: t2("integrations.accounts.allAgents"),
              onChange: (v2) => stage(draft, allTaskId(tab, p), v2, savedAll, () => acc.setAll(p, v2))
            }
          )
        ] }),
        acc.agents.map((a) => {
          const savedOwn = (g.agents[a.id] ?? []).includes(p);
          const own2 = staged$1(draft, agentTaskId(tab, p, a.id)) ?? savedOwn;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            AgentRow,
            {
              a,
              on: allOn || own2,
              locked: allOn,
              disabled: !settable,
              onChange: (v2) => stage(draft, agentTaskId(tab, p, a.id), v2, savedOwn, () => acc.setAgent(a.id, p, v2))
            },
            a.id
          );
        })
      ] })
    ] })
  ] });
}
function AgentRow({ a, on, locked, disabled, onChange }) {
  const { t: t2 } = useTranslation();
  const line2 = t2(on ? "pro.caps.conn.rowOn" : "pro.caps.conn.rowOff", { name: a.name });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, minHeight: 34 }, "data-account-agent": a.id, children: [
    a.agent ? /* @__PURE__ */ jsxRuntimeExports.jsx(Portrait, { agent: a.agent, size: 26 }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, style: { width: 26, height: 26, flexShrink: 0, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--cth-cream-200)", border: "1px solid var(--cth-ink-300)", fontSize: 11.5, fontWeight: 600, color: "var(--cth-ink-700)" }, children: a.name.slice(0, 1).toUpperCase() }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 500, color: "var(--cth-ink-900)", minWidth: 0 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: a.name }),
        a.orchestrator && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "muted", children: t2("pro.agents.orchestrator") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MUTED$4, children: line2 })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on, disabled: disabled || locked, onChange, label: line2 })
  ] });
}
function useSecretsInCloud(officeId) {
  const [read2, setRead] = reactExports.useState({ inCloud: null, failed: false });
  const [gen, setGen] = reactExports.useState(0);
  reactExports.useEffect(() => {
    let alive = true;
    setRead({ inCloud: null, failed: false });
    if (!officeId) return void 0;
    void readSecretsInCloud(officeId).then((names2) => {
      if (alive) setRead({ inCloud: names2 ? new Set(names2) : null, failed: !names2 });
    });
    return () => {
      alive = false;
    };
  }, [officeId, gen]);
  const reload = reactExports.useCallback(() => setGen((n) => n + 1), []);
  return { ...read2, reload };
}
function useGithubInCloud(officeId) {
  const [read2, setRead] = reactExports.useState({ on: null, failed: false });
  const [gen, setGen] = reactExports.useState(0);
  reactExports.useEffect(() => {
    let alive = true;
    setRead({ on: null, failed: false });
    if (!officeId) return void 0;
    void readGithubInCloud(officeId).then((on) => {
      if (alive) setRead({ on, failed: on === null });
    });
    return () => {
      alive = false;
    };
  }, [officeId, gen]);
  const reload = reactExports.useCallback(() => setGen((n) => n + 1), []);
  return { ...read2, reload };
}
function CloudGithub({ officeId, hasToken, draft, cloud }) {
  const { t: t2 } = useTranslation();
  const label2 = t2("integrations.hub.use.cloudSw");
  const on = hasToken && (staged$1(draft, GITHUB_TASK) ?? cloud.on ?? false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-github-cloud": true, children: [
    cloud.failed ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6, margin: "0 0 8px" }, "data-github-cloud-unread": true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MUTED$4, children: t2("pro.caps.conn.notReadTitle") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: cloud.reload, children: t2("settings.accounts.tryAgain") }) })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, marginBottom: 8, fontSize: 12.5, color: "var(--cth-ink-900)" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Switch,
        {
          on,
          disabled: !hasToken || !officeId || cloud.on === null,
          label: label2,
          onChange: (v2) => stage(draft, GITHUB_TASK, v2, cloud.on, async () => {
            const r6 = await setGithubInCloud(officeId, v2);
            cloud.reload();
            return r6;
          })
        }
      ),
      label2
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { ...MUTED$4, margin: 0 }, children: t2(hasToken ? "integrations.hub.use.gh.cloudLine" : "integrations.hub.use.gh.cloudNoToken") })
  ] });
}
function cloudKeysLine(names2, cloud, t2) {
  const { inCloud } = cloud;
  return inCloud ? t2("integrations.accounts.keysCloud", { inCloud: names2.filter((n) => inCloud.has(n)).length, count: names2.length }) : t2("integrations.accounts.keysMac", { count: names2.length });
}
function CloudKeys({ secrets, officeId, draft, cloud }) {
  const { t: t2 } = useTranslation();
  const doors = accountDoors();
  const { inCloud, reload } = cloud;
  const asked2 = doors.secretInCloud && officeId !== null;
  const unknown2 = asked2 && inCloud === null;
  const failed2 = unknown2 && cloud.failed;
  const why = !doors.secretInCloud ? t2("integrations.accounts.notAvailable") : !officeId ? t2("integrations.accounts.noOffice") : null;
  const label2 = t2("integrations.accounts.useInCloud");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-integrations-cloud-keys": true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { style: { ...GROUP_HEAD$1, padding: "0 2px 6px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t2("integrations.screen.run.custom") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontFamily: "var(--cth-font-figures)" }, children: secrets.length })
    ] }),
    why && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { ...MUTED$4, margin: "0 0 8px" }, children: why }),
    failed2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6, margin: "0 0 8px" }, "data-cloud-keys-unread": true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MUTED$4, children: t2("pro.caps.conn.notReadTitle") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: reload, children: t2("settings.accounts.tryAgain") }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginBottom: 18 }, children: [
      secrets.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: QUIET_NOTE$1, children: t2("integrations.screen.keysPage.noSecrets") }),
      secrets.map((name2) => {
        const saved = inCloud?.has(name2) ?? false;
        const reserved = officeSecretNameProblem(name2) !== null;
        const on = reserved && !saved ? false : staged$1(draft, keyTaskId(name2)) ?? saved;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, minHeight: 40, padding: "6px 0", borderBottom: "1px solid var(--cth-ink-300)" }, "data-cloud-key": name2, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontFamily: "var(--cth-font-mono)", fontSize: 12.5, color: "var(--cth-ink-900)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: name2 }),
            !unknown2 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MUTED$4, "data-cloud-key-reserved": reserved ? saved ? "sent" : "kept" : void 0, children: t2(reserved ? saved ? "integrations.accounts.key.reservedSent" : "integrations.accounts.key.reserved" : saved ? "integrations.accounts.key.inCloud" : "integrations.accounts.key.onlyHere") })
          ] }),
          !unknown2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--cth-ink-700)" }, children: [
            label2,
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Switch,
              {
                on,
                disabled: !asked2 || reserved && !on,
                label: `${label2}, ${name2}`,
                onChange: (v2) => stage(draft, keyTaskId(name2), v2, saved, async () => {
                  const r6 = await setSecretInCloud(officeId, name2, v2);
                  reload();
                  return r6;
                })
              }
            )
          ] })
        ] }, name2);
      })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { style: { ...GROUP_HEAD$1, padding: "0 2px 6px" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t2("integrations.screen.run.providers") }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { ...MUTED$4, margin: 0 }, children: t2("office.keys.providers.head") })
  ] });
}
function AccountUseSwitch({ acc, tab, row: row2, draft }) {
  const { t: t2 } = useTranslation();
  const label2 = t2(tab === "local" ? "integrations.accounts.useOnMac" : "integrations.accounts.useInCloud");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Switch,
    {
      on: shownUse(draft, tab, row2),
      disabled: !acc.doors.setUse,
      label: label2,
      onChange: (v2) => stage(draft, useTaskId(tab, row2.connectionId), v2, row2.on, () => acc.setUse(row2, v2))
    }
  );
}
function GithubCloudSwitch({ officeId, hasToken, draft, cloud }) {
  const { t: t2 } = useTranslation();
  if (cloud.failed) return /* @__PURE__ */ jsxRuntimeExports.jsx(RetryRead, { onRetry: cloud.reload });
  const on = hasToken && (staged$1(draft, GITHUB_TASK) ?? cloud.on ?? false);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Switch,
    {
      on,
      disabled: !hasToken || !officeId || cloud.on === null,
      label: t2("integrations.hub.use.cloudSw"),
      onChange: (v2) => stage(draft, GITHUB_TASK, v2, cloud.on, async () => {
        const r6 = await setGithubInCloud(officeId, v2);
        cloud.reload();
        return r6;
      })
    }
  );
}
function secretInCloudShown(draft, name2, cloud) {
  if (!cloud.inCloud) return null;
  const saved = cloud.inCloud.has(name2);
  if (officeSecretNameProblem(name2) !== null && !saved) return false;
  return staged$1(draft, keyTaskId(name2)) ?? saved;
}
function SecretCloudSwitch({ name: name2, officeId, draft, cloud }) {
  const { t: t2 } = useTranslation();
  if (cloud.failed) return /* @__PURE__ */ jsxRuntimeExports.jsx(RetryRead, { onRetry: cloud.reload });
  const asked2 = accountDoors().secretInCloud && officeId !== null;
  const saved = cloud.inCloud?.has(name2) ?? false;
  const reserved = officeSecretNameProblem(name2) !== null;
  const on = secretInCloudShown(draft, name2, cloud) ?? false;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Switch,
    {
      on,
      disabled: !asked2 || cloud.inCloud === null || reserved && !on,
      label: `${t2("integrations.accounts.useInCloud")}, ${name2}`,
      onChange: (v2) => stage(draft, keyTaskId(name2), v2, saved, async () => {
        const r6 = await setSecretInCloud(officeId, name2, v2);
        cloud.reload();
        return r6;
      })
    }
  );
}
function secretCloudLine(name2, cloud, t2) {
  const saved = cloud.inCloud?.has(name2) ?? false;
  if (officeSecretNameProblem(name2) !== null) return t2(saved ? "integrations.accounts.key.reservedSent" : "integrations.accounts.key.reserved");
  return t2(saved ? "integrations.accounts.key.inCloud" : "integrations.accounts.key.onlyHere");
}
const providerBridge = () => window.cth;
function providerKeysInCloudReady() {
  const b = providerBridge();
  return typeof b.cloudOfficeKeys === "function" && typeof b.cloudSetProviderKeyInCloud === "function";
}
function useProviderKeysInCloud(officeId) {
  const [read2, setRead] = reactExports.useState({ inCloud: null, failed: false });
  const [gen, setGen] = reactExports.useState(0);
  reactExports.useEffect(() => {
    let alive = true;
    setRead({ inCloud: null, failed: false });
    if (!officeId || !providerKeysInCloudReady()) return void 0;
    providerBridge().cloudOfficeKeys(officeId).then(
      (names2) => {
        if (alive) setRead({ inCloud: new Set(names2), failed: false });
      },
      () => {
        if (alive) setRead({ inCloud: null, failed: true });
      }
    );
    return () => {
      alive = false;
    };
  }, [officeId, gen]);
  const reload = reactExports.useCallback(() => setGen((n) => n + 1), []);
  return { ...read2, reload };
}
const providerCloudTaskId = (backend) => `${ACCOUNT_TASK}key:provider:${backend}`;
function ProviderKeyCloudSwitch({ backend, envVar, label: label2, officeId, hasKey, draft, cloud }) {
  const { t: t2 } = useTranslation();
  if (cloud.failed) return /* @__PURE__ */ jsxRuntimeExports.jsx(RetryRead, { onRetry: cloud.reload });
  const saved = cloud.inCloud?.has(envVar) ?? false;
  const on = hasKey && (staged$1(draft, providerCloudTaskId(backend)) ?? saved);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Switch,
    {
      on,
      disabled: !hasKey || !officeId || cloud.inCloud === null,
      label: `${t2("integrations.accounts.useInCloud")}, ${label2}`,
      onChange: (v2) => stage(draft, providerCloudTaskId(backend), v2, cloud.inCloud ? saved : null, async () => {
        const r6 = await providerBridge().cloudSetProviderKeyInCloud(officeId, backend, v2);
        cloud.reload();
        return r6;
      })
    }
  );
}
const OFFICE_ONLY_KEYS = [{ envVar: "XAI_API_KEY", label: "xAI" }];
function officeKeysReady() {
  const b = providerBridge();
  return typeof b.cloudOfficeKeys === "function" && typeof b.cloudSetOfficeKey === "function" && typeof b.cloudRemoveOfficeKey === "function";
}
const officeKeyTaskId = (name2) => `${ACCOUNT_TASK}key:office:${name2}`;
function officeKeyShownInCloud(draft, name2, cloud) {
  if (!officeKeysReady() || !cloud.inCloud) return false;
  return staged$1(draft, officeKeyTaskId(name2)) ?? cloud.inCloud.has(name2);
}
function OfficeOnlyKey({ name: name2, label: label2, officeId, draft, cloud }) {
  const { t: t2 } = useTranslation();
  const [value, setValue] = reactExports.useState("");
  const id = officeKeyTaskId(name2);
  reactExports.useEffect(() => {
    if (!draft.hasTask(id)) setValue("");
  }, [cloud.inCloud, draft, id]);
  if (cloud.failed) return /* @__PURE__ */ jsxRuntimeExports.jsx(RetryRead, { onRetry: cloud.reload });
  const saved = cloud.inCloud?.has(name2) ?? false;
  const removing = saved && staged$1(draft, id) === false;
  const off = !officeId || cloud.inCloud === null;
  const type = (v2) => {
    setValue(v2);
    const m = stagedOf$1(draft);
    if (!v2.trim()) {
      m.delete(id);
      draft.setTask(id, null);
      return;
    }
    m.set(id, true);
    draft.setTask(id, async () => {
      const r6 = await providerBridge().cloudSetOfficeKey(officeId, name2, v2.trim());
      m.delete(id);
      cloud.reload();
      if (!r6.ok) {
        draft.setTask(id, null);
        throw new Error(r6.code ?? r6.error);
      }
    });
  };
  const remove2 = (on) => {
    setValue("");
    stage(draft, id, !on, true, async () => {
      const r6 = await providerBridge().cloudRemoveOfficeKey(officeId, name2);
      cloud.reload();
      return r6;
    });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, "data-office-key": name2, children: [
    saved && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MUTED$4, children: t2(removing ? "integrations.where.officeKey.removing" : "integrations.where.officeKey.kept") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: off, onClick: () => remove2(!removing), dataAttrs: { "data-office-key-remove": removing ? "undo" : "" }, children: removing ? t2("pro.dialog.cancel") : t2("settings.keys.remove") })
    ] }),
    !removing && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "password",
        autoComplete: "off",
        spellCheck: false,
        value,
        disabled: off,
        "aria-label": `${t2("integrations.where.officeKey.label")}, ${label2}`,
        placeholder: t2(saved ? "integrations.where.officeKey.replace" : "integrations.where.officeKey.placeholder"),
        onChange: (e) => type(e.target.value),
        style: { ...inputStyle$3, maxWidth: 420 }
      }
    )
  ] });
}
function RetryRead({ onRetry }) {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, "data-where-unread": true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MUTED$4, children: t2("pro.caps.conn.notReadTitle") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: onRetry, children: t2("settings.accounts.tryAgain") })
  ] });
}
const OFFICE_SECRET_MAX = 512;
const OFFICE_SECRET_MIN = 24;
const officeHooksTaskId = (officeId) => `officeHooks:${officeId}`;
function officeWebhookCall() {
  if (typeof window === "undefined") return null;
  const call2 = window.cth?.cloudOfficeWebhooks;
  return typeof call2 === "function" ? call2.bind(window.cth) : null;
}
function tooOld(e) {
  if (officeTooOld(e)) return true;
  const words2 = e instanceof Error ? e.message : typeof e === "string" ? e : "";
  return /\(unknown_(?:call|group)\)/.test(words2);
}
function officeHookAddress(url, id) {
  const base2 = typeof url === "string" ? url.trim().replace(/\/+$/, "") : "";
  if (!base2 || !id) return "";
  return `${base2}/${id}`;
}
function moveToOffice(localRow, newSecret) {
  return { ...localRow, secret: newSecret, hasSecret: newSecret !== "" };
}
function moveToLocal(officeRow, newSecret) {
  const row2 = { ...officeRow, secret: newSecret };
  delete row2.hasSecret;
  return row2;
}
function cloudLandsInAllowed(source) {
  return (source ?? "custom") !== "telegram";
}
function officeErrorKey(code) {
  const known2 = ["office_unreachable", "unknown_call", "no_secret_store", "bad_secret", "not_saved"];
  const name2 = {
    office_unreachable: "officeUnreachable",
    unknown_call: "tooOld",
    no_secret_store: "noSecretStore",
    bad_secret: "badSecret",
    not_saved: "notSaved"
  };
  const hit = known2.find((c) => c === code);
  return `integrations.officeHooks.error.${hit ? name2[hit] : name2.not_saved}`;
}
const str = (v2, fallback = "") => typeof v2 === "string" ? v2 : fallback;
const num = (v2) => typeof v2 === "number" && Number.isFinite(v2) ? v2 : 0;
const errText = (e) => e instanceof Error ? e.message : String(e);
class OfficeHookError extends Error {
  code;
  constructor(code, message) {
    super(message || code);
    this.name = "OfficeHookError";
    this.code = code;
  }
}
function officeRowsOf(answer2) {
  const rows = answer2?.webhooks;
  if (!Array.isArray(rows)) return null;
  return rows.filter((r6) => !!r6 && typeof r6 === "object" && typeof r6.id === "string");
}
function officeHeldOf(answer2) {
  const rows = Array.isArray(answer2) ? answer2 : answer2?.held;
  if (!Array.isArray(rows)) return [];
  return rows.filter((r6) => !!r6 && typeof r6 === "object" && typeof r6.id === "string").map((r6) => ({
    id: str(r6.id),
    sourceId: str(r6.sourceId),
    sourceName: str(r6.sourceName),
    peer: str(r6.peer),
    title: str(r6.title),
    body: str(r6.body),
    kind: r6.kind === "directive" || r6.kind === "communication" ? r6.kind : "",
    at: num(r6.at)
  }));
}
function refusal(answer2) {
  const a = answer2;
  if (a && typeof a === "object" && a.ok === false) return new OfficeHookError(str(a.code, "not_saved"), str(a.error));
  return null;
}
const thrownCode = (e) => tooOld(e) ? "unknown_call" : "office_unreachable";
const asRefusal = (e) => ({ ok: false, code: thrownCode(e), error: errText(e) });
async function readOp(call2, officeId, op) {
  try {
    const value = await call2(officeId, op);
    const no = refusal(value);
    return no ? { error: no } : { value };
  } catch (e) {
    return { error: new OfficeHookError(thrownCode(e), errText(e)) };
  }
}
const staged = {};
const stagedOf = (officeId) => staged[officeId] ??= { rows: null, removed: [], shown: {} };
function dropOfficeHookEdits(officeId) {
  delete staged[officeId];
}
function useOfficeHooks(officeId, draft, poll = true) {
  const call2 = officeWebhookCall();
  const available = call2 !== null && officeId !== null;
  const taskId = officeHooksTaskId(officeId ?? "");
  const [stored, setStored] = reactExports.useState([]);
  const [url, setUrl] = reactExports.useState("");
  const [status, setStatus] = reactExports.useState(null);
  const [held2, setHeld] = reactExports.useState([]);
  const [reach, setReach] = reactExports.useState(available ? "reading" : "unreachable");
  const [error, setError] = reactExports.useState(void 0);
  const [code, setCode] = reactExports.useState(void 0);
  const [, bump2] = reactExports.useState(0);
  const redraw = reactExports.useCallback(() => bump2((v2) => v2 + 1), []);
  const alive = reactExports.useRef(true);
  reactExports.useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  const mine = stagedOf(officeId ?? "");
  if (officeId !== null && (mine.rows || mine.removed.length) && draft && !draft.hasTask(taskId)) {
    mine.rows = null;
    mine.removed = [];
    mine.shown = {};
  }
  const hooks = mine.rows ?? stored;
  const failed2 = reactExports.useCallback((e) => {
    if (!alive.current) return;
    setReach("unreachable");
    setError(e.message || e.code);
    setCode(e.code);
  }, []);
  const read2 = reactExports.useCallback(async () => {
    if (!call2 || officeId === null) return;
    const listed2 = await readOp(call2, officeId, "list");
    if (!alive.current) return;
    if ("error" in listed2) {
      failed2(listed2.error);
      return;
    }
    const rows = officeRowsOf(listed2.value);
    if (rows) setStored(rows);
    setUrl(str(listed2.value.url));
    setReach("ok");
    setError(void 0);
    setCode(void 0);
    const [st2, hd] = await Promise.all([readOp(call2, officeId, "status"), readOp(call2, officeId, "held")]);
    if (!alive.current) return;
    if ("value" in st2) {
      const s = st2.value;
      const endpoints = Array.isArray(s.endpoints) ? s.endpoints.filter((e) => !!e && typeof e.id === "string") : [];
      setStatus({ running: s.running === true, url: str(s.url), endpoints });
      if (str(s.url)) setUrl(str(s.url));
    }
    if ("value" in hd) setHeld(officeHeldOf(hd.value));
  }, [call2, failed2, officeId]);
  reactExports.useEffect(() => {
    void read2();
  }, [read2]);
  reactExports.useEffect(() => {
    if (!available || !poll) return void 0;
    const id = window.setInterval(() => {
      void read2();
    }, 5e3);
    return () => window.clearInterval(id);
  }, [available, poll, read2]);
  const save = reactExports.useCallback(async () => {
    if (!call2 || officeId === null) throw new OfficeHookError("not_saved", "not available in this build");
    const own2 = stagedOf(officeId);
    for (const id of own2.removed) {
      const answer2 = await call2(officeId, "remove", id).catch(asRefusal);
      const no = refusal(answer2);
      if (no) {
        failed2(no);
        throw no;
      }
    }
    if (own2.rows) {
      const gone = new Set(own2.removed);
      const rowsOut = own2.rows.filter((w2) => !gone.has(w2.id));
      const answer2 = await call2(officeId, "save", rowsOut).catch(asRefusal);
      const no = refusal(answer2);
      if (no) {
        failed2(no);
        throw no;
      }
      const rows = officeRowsOf(answer2);
      if (rows && alive.current) {
        setStored(rows);
        setUrl(str(answer2.url) || url);
      }
    }
    own2.rows = null;
    own2.removed = [];
    own2.shown = {};
    if (alive.current) {
      setReach("ok");
      setError(void 0);
      setCode(void 0);
    }
  }, [call2, failed2, officeId, url]);
  const touch = reactExports.useCallback(() => {
    if (!available || officeId === null) return;
    draft?.setTask(taskId, save);
    redraw();
  }, [available, draft, officeId, redraw, save, taskId]);
  const setRows = reactExports.useCallback((next) => {
    if (!available || officeId === null) return;
    stagedOf(officeId).rows = next;
    touch();
  }, [available, officeId, touch]);
  const patch = reactExports.useCallback((id, partial2) => {
    setRows((mine.rows ?? stored).map((w2) => w2.id === id ? { ...w2, ...partial2 } : w2));
  }, [mine.rows, setRows, stored]);
  const add2 = reactExports.useCallback((row2) => {
    if (!available || officeId === null) return false;
    if (typeof row2.secret !== "string" || row2.secret.length > OFFICE_SECRET_MAX || row2.secret !== "" && row2.secret.length < OFFICE_SECRET_MIN) return false;
    const own2 = stagedOf(officeId);
    if (row2.secret) own2.shown[row2.id] = row2.secret;
    setRows([...own2.rows ?? stored, { ...row2, hasSecret: row2.secret !== "" }]);
    return true;
  }, [available, officeId, setRows, stored]);
  const remove2 = reactExports.useCallback((id) => {
    if (!available || officeId === null) return;
    const own2 = stagedOf(officeId);
    own2.removed = [...own2.removed.filter((x) => x !== id), id];
    setRows(own2.rows ?? stored);
  }, [available, officeId, setRows, stored]);
  const undoRemove = reactExports.useCallback((id) => {
    if (!available || officeId === null) return;
    const own2 = stagedOf(officeId);
    own2.removed = own2.removed.filter((x) => x !== id);
    setRows(own2.rows ?? stored);
  }, [available, officeId, setRows, stored]);
  const isRemoved = reactExports.useCallback((id) => officeId === null ? false : stagedOf(officeId).removed.includes(id), [officeId]);
  const shownSecret = reactExports.useCallback((id) => officeId === null ? "" : stagedOf(officeId).shown[id] ?? "", [officeId]);
  const decide2 = reactExports.useCallback(async (id, decision) => {
    if (!call2 || officeId === null) return false;
    const answer2 = await call2(officeId, "decide", { id, decision }).catch(asRefusal);
    const no = refusal(answer2);
    if (no) {
      failed2(no);
      return false;
    }
    if (alive.current) setHeld((list2) => list2.filter((m) => m.id !== id));
    void read2();
    return true;
  }, [call2, failed2, officeId, read2]);
  const reload = reactExports.useCallback(() => {
    if (officeId !== null) {
      dropOfficeHookEdits(officeId);
      draft?.setTask(taskId, null);
    }
    setReach(available ? "reading" : "unreachable");
    setError(void 0);
    setCode(void 0);
    redraw();
    void read2();
  }, [available, draft, officeId, read2, redraw, taskId]);
  return {
    available,
    reach,
    error,
    /** The office's own refusal code, for the words (officeErrorKey). */
    code,
    hooks,
    stored,
    url,
    status,
    held: held2,
    /** What the office holds for one webhook, grouped by the webhook it came in on. */
    heldFor: (id) => held2.filter((m) => m.sourceId === id),
    /** The office's own address for one row: the one it named in 'status', else
     *  built from the office's endpoint root, never a guess at the host. */
    addressOf: (id) => status?.endpoints?.find((e) => e.id === id)?.url || officeHookAddress(url, id),
    isRemoved,
    shownSecret,
    patch,
    add: add2,
    remove: remove2,
    undoRemove,
    decide: decide2,
    reload
  };
}
const K$6 = "integrations.officeHooks";
function LandsIn({ value, onChange, hasOffice, cloudAllowed = true, onRent, locked = false, away, notSetUp, teamInactive }) {
  const { t: t2 } = useTranslation();
  const canPickCloud = cloudAllowed && hasOffice;
  const still = locked || away !== void 0;
  const cloudSub = !cloudAllowed ? t2(`${K$6}.landsIn.cloud.notYet`) : hasOffice ? away ?? t2(`${K$6}.landsIn.cloud.sub`) : notSetUp ? t2("integrations.where.notSetUp") : teamInactive ? t2("pro.cloud.teamInactive") : t2(`${K$6}.landsIn.cloud.none`);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, "data-lands-in": value, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: t2(`${K$6}.landsIn.label`) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 8 }, role: "radiogroup", "aria-label": t2(`${K$6}.landsIn.label`), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        PickCard,
        {
          on: value === "here" || !canPickCloud,
          title: t2(`${K$6}.landsIn.here.title`),
          sub: t2(`${K$6}.landsIn.here.sub`),
          onClick: still ? void 0 : () => onChange("here"),
          dataAttr: "here"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        PickCard,
        {
          on: value === "cloud" && canPickCloud,
          title: t2(`${K$6}.landsIn.cloud.title`),
          sub: cloudSub,
          onClick: canPickCloud && !still ? () => onChange("cloud") : void 0,
          action: !hasOffice && cloudAllowed && notSetUp ? /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "primary", disabled: notSetUp.busy, onClick: notSetUp.press, dataAttrs: { "data-lands-in-set-up": "true" }, children: t2("integrations.where.setUp") }) : !hasOffice && cloudAllowed && onRent && !teamInactive ? /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "primary", onClick: onRent, dataAttrs: { "data-lands-in-rent": "true" }, children: t2(`${K$6}.landsIn.rent`) }) : void 0,
          dataAttr: "cloud"
        }
      )
    ] })
  ] });
}
function PickCard({ on, title, sub, onClick, action, dataAttr }) {
  const off = !onClick;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      role: "radio",
      "aria-checked": on,
      "aria-disabled": off || void 0,
      tabIndex: off ? -1 : 0,
      onClick,
      onKeyDown: (e) => {
        if (onClick && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick();
        }
      },
      "data-lands-in-pick": dataAttr,
      "data-lands-in-on": on ? "true" : void 0,
      style: {
        display: "flex",
        alignItems: "flex-start",
        gap: 10,
        padding: "10px 12px",
        borderRadius: 10,
        textAlign: "start",
        border: `1px solid ${on ? "var(--cth-accent)" : "var(--cth-ink-300)"}`,
        background: on ? "var(--cth-accent-soft)" : "transparent",
        cursor: off ? "default" : "pointer",
        opacity: off ? 0.75 : 1
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, style: {
          marginTop: 2,
          width: 14,
          height: 14,
          borderRadius: 7,
          flex: "none",
          border: on ? "4px solid var(--cth-accent)" : "1.5px solid var(--cth-ink-500)"
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "flex", flexDirection: "column", gap: 2, minWidth: 0, flex: 1 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, fontWeight: 500, color: on ? "var(--cth-accent-text)" : "var(--cth-ink-900)" }, children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: sub }),
          action && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { marginTop: 6 }, children: action })
        ] })
      ]
    }
  );
}
function OfficeWebhookPane({ api: api2, hook: w2, agents }) {
  const { t: t2, i18n } = useTranslation();
  const { available, reach, error, code, patch, isRemoved, shownSecret, addressOf, heldFor, decide: decide2, reload } = api2;
  if (!available) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Notice$3, { tone: "waiting", word: t2(`${K$6}.notAvailable.word`), children: t2(`${K$6}.notAvailable.text`) });
  }
  const gone = isRemoved(w2.id);
  const address = addressOf(w2.id);
  const secretOnce = shownSecret(w2.id);
  const waiting2 = heldFor(w2.id);
  const orchestrator = agents.find((a) => a.orchestrator);
  const others = agents.filter((a) => !a.orchestrator);
  const answeredBy2 = w2.to && others.some((a) => a.id === w2.to) ? w2.to : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12, ...gone ? { opacity: 0.75 } : {} }, "data-office-hook": w2.id, "data-office-reach": reach, children: [
    reach === "reading" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { role: "status", style: { fontSize: 12, color: "var(--cth-ink-500)" }, "data-office-hook-reading": true, children: t2(`${K$6}.reading`) }),
    reach === "unreachable" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Notice$3, { tone: "waiting", word: t2(`${K$6}.unreachable.word`), action: /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: reload, dataAttrs: { "data-office-hook-retry": "true" }, children: t2(`${K$6}.tryAgain`) }), children: [
      code ? t2(officeErrorKey(code)) : t2(`${K$6}.unreachable.text`),
      error && code !== "office_unreachable" ? ` ${t2(`${K$6}.unreachable.said`, { error })}` : ""
    ] }),
    gone && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-status-blocked)" }, "data-office-hook-removed": true, children: t2(`${K$6}.removedOnSave`) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on: w2.enabled, onChange: (enabled) => patch(w2.id, { enabled }), label: t2(`${K$6}.switchLabel`, { name: w2.name }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12.5, color: "var(--cth-ink-900)" }, children: w2.enabled ? t2("integrations.screen.on") : t2("integrations.screen.off") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2(`${K$6}.who.label`), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "select",
      {
        "aria-label": t2(`${K$6}.who.label`),
        value: answeredBy2,
        onChange: (e) => patch(w2.id, { to: e.target.value }),
        style: { ...inputStyle$3, maxWidth: 280 },
        "data-office-hook-who": true,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: orchestrator ? t2(`${K$6}.who.orchestratorNamed`, { name: orchestrator.name }) : t2(`${K$6}.who.orchestrator`) }),
          others.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: a.id, children: a.name }, a.id))
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2(`${K$6}.address.label`), info: t2(`${K$6}.address.info`), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { readOnly: true, dir: "ltr", value: address, onFocus: (e) => e.currentTarget.select(), style: monoInput, "data-office-hook-address": true }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: !address, onClick: () => {
        void window.cth.copyToClipboard(address);
      }, children: t2("common.copy") })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(SecretRow, { row: w2, once: secretOnce }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2(`${K$6}.mode.label`), info: t2(`${K$6}.mode.info`), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "select",
      {
        "aria-label": t2(`${K$6}.mode.label`),
        value: w2.mode,
        onChange: (e) => patch(w2.id, { mode: e.target.value }),
        style: { ...inputStyle$3, maxWidth: 280 },
        "data-office-hook-mode": true,
        children: TRIGGER_MODES.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: m.value, children: t2(`${K$6}.mode.choice.${m.value}`) }, m.value))
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(HeldList, { messages: waiting2, onDecide: decide2, locale: i18n.language })
  ] });
}
function SecretRow({ row: row2, once }) {
  const { t: t2 } = useTranslation();
  if (once) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2(`${K$6}.secret.label`), note: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-status-blocked)" }, "data-office-hook-secret-once": true, children: t2(`${K$6}.secret.once`) }), children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { readOnly: true, dir: "ltr", value: once, onFocus: (e) => e.currentTarget.select(), style: monoInput, "data-office-hook-secret": "once" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: () => {
        void window.cth.copyToClipboard(once);
      }, children: t2("common.copy") })
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(FieldRow, { label: t2(`${K$6}.secret.label`), children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12.5, color: "var(--cth-ink-700)" }, "data-office-hook-secret": row2.hasSecret ? "set" : "none", children: row2.hasSecret ? t2(`${K$6}.secret.set`) : t2(`${K$6}.secret.none`) }) });
}
function HeldList({ messages, onDecide, locale }) {
  const { t: t2 } = useTranslation();
  const [busy, setBusy] = reactExports.useState(null);
  const [failed2, setFailed] = reactExports.useState(false);
  const act2 = async (id, decision) => {
    setBusy(id);
    setFailed(false);
    const ok = await onDecide(id, decision);
    setBusy(null);
    if (!ok) setFailed(true);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, "data-office-hook-held": messages.length, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12.5, fontWeight: 500, color: "var(--cth-ink-900)" }, children: t2(`${K$6}.held.title`, { n: messages.length }) }),
    messages.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: t2(`${K$6}.held.none`) }),
    failed2 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { role: "alert", style: { fontSize: 12, color: "var(--cth-status-blocked)" }, "data-office-hook-held-failed": true, children: t2(`${K$6}.held.failed`) }),
    messages.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { border: "1px solid var(--cth-ink-300)", borderRadius: 10, padding: "9px 11px", display: "flex", flexDirection: "column", gap: 6 }, "data-office-hook-held-row": m.id, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: [
        t2(`${K$6}.held.from`, { name: m.peer || m.sourceName || t2(`${K$6}.held.someone`) }),
        m.at ? ` · ${fmtWhen(m.at, locale)}` : ""
      ] }),
      m.title && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, color: "var(--cth-ink-900)" }, children: m.title }),
      m.body && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12.5, lineHeight: "18px", color: "var(--cth-ink-700)", whiteSpace: "pre-wrap" }, children: m.body }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "primary", disabled: busy === m.id, onClick: () => {
          void act2(m.id, "approved");
        }, dataAttrs: { "data-office-hook-approve": m.id }, children: t2(`${K$6}.held.approve`) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: busy === m.id, onClick: () => {
          void act2(m.id, "rejected");
        }, dataAttrs: { "data-office-hook-decline": m.id }, children: t2(`${K$6}.held.decline`) })
      ] })
    ] }, m.id))
  ] });
}
function hubTabOf(key, inOffice) {
  const r6 = key ? itemRef(key) : null;
  if (r6?.kind === "providers" || r6?.kind === "officeKey") return "providers";
  if (r6?.kind === "secret") return !inOffice && PROVIDER_KEY_BACKENDS.some((b) => b.envVar === r6.name) ? "providers" : "keys";
  return r6?.kind === "keys" || r6?.kind === "newSecret" ? "keys" : "apps";
}
const CHIP_TONE = { ok: "ok", warn: "warn", bad: "bad", off: "outline" };
function IntegrationsScreen({ config: config2, framed = "page", onReady }) {
  const [draft] = reactExports.useState(createSettingsDraft);
  reactExports.useSyncExternalStore(draft.subscribe, draft.version);
  reactExports.useEffect(() => () => {
    draft.reset();
    resetOfficeSecrets();
    publishNeedLook(null);
  }, [draft]);
  const office2 = useWindowOffice();
  const props = { config: config2, draft, framed, office: office2, onReady };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsFrameProvider, { draft, chrome: "inline", children: config2 && office2.known ? office2.inOffice ? /* @__PURE__ */ jsxRuntimeExports.jsx(Body, { ...props, inbound: null }) : /* @__PURE__ */ jsxRuntimeExports.jsx(LiveBody, props) : null });
}
function LiveBody(p) {
  const inbound = useInboundHooks(p.config);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Body, { ...p, inbound });
}
function Body({ config: config2, draft, framed, office: office2, inbound, onReady }) {
  const { t: t2, i18n } = useTranslation();
  const active = reactExports.useContext(ScreenActiveContext);
  const agents = useStore((s) => s.agents);
  const godName = agents.find((a) => a.isGod)?.name ?? t2("integrations.screen.orchestrator");
  const tests2 = useConnTests();
  const inOffice = office2.inOffice;
  const officeSecrets = useOfficeSecrets();
  const acctTab = defaultTab(inOffice);
  const view2 = inOffice ? acctTab === "cloud" ? "office" : "officeLocal" : acctTab === "local" ? "mac" : "macCloud";
  const acc = useAccountsTab(acctTab);
  const accCloud = useAccountsTab("cloud");
  const cloudId = view2 === "mac" ? accCloud.officeId : null;
  const cloudPlace = useCloudOfficePlace();
  const officeHeld = view2 === "mac" && cloudPlace.place === "office";
  const [live2, setLive] = reactExports.useState(null);
  const readSlack = () => {
    window.cth.slackStatus().then(setLive).catch(() => {
    });
  };
  reactExports.useEffect(() => {
    if (inOffice) return void 0;
    readSlack();
    const id = window.setInterval(readSlack, 5e3);
    return () => window.clearInterval(id);
  }, [inOffice]);
  const [gen, setGen] = reactExports.useState(0);
  const reload = () => {
    setGen((g) => g + 1);
    integrationsChanged();
  };
  const [records, setRecords] = reactExports.useState([]);
  const [templates, setTemplates] = reactExports.useState([]);
  const [loaded, setLoaded] = reactExports.useState(false);
  reactExports.useLayoutEffect(() => {
    if (loaded) onReady?.();
  }, [loaded, onReady]);
  const [hasKey, setHasKey] = reactExports.useState({});
  const [secrets, setSecrets] = reactExports.useState([]);
  const [health, reloadHealth] = useOfficeStoreHealth(inOffice);
  reactExports.useEffect(() => {
    let alive = true;
    if (gen > 0) reloadHealth();
    void Promise.all([integrationsClient.list().catch(() => []), integrationsClient.listTemplates().catch(() => [])]).then(([r6, tp]) => {
      if (alive) {
        setRecords(Array.isArray(r6) ? r6 : []);
        setTemplates(Array.isArray(tp) ? tp : []);
        setLoaded(true);
      }
    });
    if (!inOffice) {
      void Promise.all(PROVIDER_KEY_BACKENDS.map((b) => window.cth.providerKeyHas(b.id).then((h) => [b.id, h === true]).catch(() => [b.id, false]))).then((pairs) => {
        if (alive) setHasKey(Object.fromEntries(pairs));
      });
    }
    window.cth.customSecretList().then((n) => {
      if (alive && Array.isArray(n)) setSecrets([...n].sort());
    }).catch(() => void 0);
    return () => {
      alive = false;
    };
  }, [gen]);
  const keptSecrets = officeKeptUnreadable(inOffice, health) ? [] : secrets;
  const ownApps = view2 === "mac" || view2 === "office";
  const offered = ownApps ? templates.filter((x) => !isGitTemplate(x) && x.kind !== "github") : [];
  const [selected, setPicked] = reactExports.useState(() => peekWantedIntegration());
  const [hubTab, setHubTab] = reactExports.useState(() => hubTabOf(peekWantedIntegration(), inOffice));
  const setSelected = (key) => {
    setPicked(key);
    if (key) setHubTab(hubTabOf(key, inOffice));
  };
  reactExports.useEffect(() => {
    takeWantedIntegration();
  }, []);
  const [paneGen, setPaneGen] = reactExports.useState(0);
  const [saveGen, setSaveGen] = reactExports.useState(0);
  const [query, setQuery] = reactExports.useState("");
  const [kindFilter, setKindFilter] = reactExports.useState(null);
  const [addingHook, setAddingHook] = reactExports.useState(false);
  const [hookForm, setHookForm] = reactExports.useState(null);
  const [saving, setSaving] = reactExports.useState(false);
  const [note2, setNote] = reactExports.useState(null);
  const [connecting2, setConnecting] = reactExports.useState(null);
  const connectingRef = reactExports.useRef(null);
  connectingRef.current = connecting2;
  const flow = useConnectFlow(acc, (row2, again) => {
    if (!again && connectingRef.current !== row2.provider) setSelected(accountItem(row2.connectionId));
  });
  const openConnect = (id) => {
    if (flow.phases[id]?.phase === "done") flow.cancel(id);
    setConnecting(id);
  };
  const logos = useNangoLogos(acc.catalog);
  const keysInCloud = useSecretsInCloud(view2 === "macCloud" ? acc.officeId : cloudId);
  const githubInCloud = useGithubInCloud(view2 === "macCloud" ? acc.officeId : cloudId);
  const providersInCloud = useProviderKeysInCloud(cloudId);
  const officeHooks = useOfficeHooks(cloudId, draft, selected?.startsWith("officehook:") === true);
  const hookMove = useHookMove(draft, inbound, officeHooks, cloudId, setSelected);
  const slack = useSlackView(config2, live2);
  const answerOptions2 = receiverOptions(agents, { value: "", label: godName }, receiverWords(t2));
  const answeredBy2 = (value) => receiverLabel(value ?? "", answerOptions2);
  const slackAnswerer = answeredBy2(draft.value("responder", config2.responder ?? ""));
  const hookAnswerer = (w2) => w2.to ? answeredBy2(w2.to) : answeredBy2(inbound?.responder);
  const officeAnswerer = (to) => {
    const named = to ? accCloud.agents.find((a) => a.id === to) : void 0;
    const boss = accCloud.agents.find((a) => a.orchestrator);
    return named?.name ?? (boss ? boss.name : t2("integrations.officeHooks.who.orchestrator"));
  };
  const sCode = slackCode({ on: slack.on, missing: slack.missing, status: live2 });
  const { offices: cloudOffices } = useCloudOffices();
  const movedKey = officeNameKey(cloudOffices.find((o) => o.officeId === live2?.answersIn)?.input.kind);
  const movedTo = movedKey ? t2(movedKey) : "";
  const slackListed = false;
  const slackElsewhere = false;
  const gh = githubRecords(records.filter((r6) => !isConnectionRecord(r6)));
  const ghRecord = gh.api ?? gh.git;
  const ghHook = inbound?.hooks.find((w2) => sourceOf(w2) === "github" && !inbound.isRemoved(w2.id) && w2.enabled);
  const kindWord = (k2) => t2(`integrations.hub.line.${k2 === "both" && view2 !== "mac" ? "use" : k2}`);
  const broughtIn = (name2) => `${kindWord("in")}, ${t2("integrations.hub.line.answered", { name: name2 })}`;
  const tokenWord = (k2) => t2(`integrations.hub.preset.token.${k2 === "both" && view2 === "mac" ? "both" : "use"}`);
  const twinOf = (id) => !!id && SIGN_IN_SERVICES.includes(id);
  const rows = [];
  {
    const out = rows;
    const slackLine = sCode === "moved" ? movedTo ? t2("integrations.screen.line.slackMoved", { office: movedTo }) : t2("integrations.screen.line.slackMovedElsewhere") : sCode === "off" ? kindWord("in") : sCode === "needs" ? slack.stateText : sCode === "down" ? live2?.lastError || live2?.configError || slack.stateText : sCode === "starting" ? t2("integrations.screen.line.starting") : broughtIn(slackAnswerer);
    if (slackListed) out.push({ key: SLACK_ITEM, group: "chat", kind: "in", part: "preset", name: t2("integrations.hub.name.slackApp"), logo: "slack", line: slackLine, tone: SLACK_TONE[sCode], chip: t2(`integrations.screen.chip.slack.${sCode}`), attn: slackNeedsLook(sCode), place: sCode === "off" ? void 0 : live2?.answersIn ? "cloud" : "here" });
    out.push({ key: MUSE_ASKME_ITEM, group: "webhooks", kind: "use", part: "preset", name: "Muse AI (Ask me)", logo: "muse", line: "Read-only GET feed · Muse reads your Ask me box", tone: config2?.askMeFeed?.enabled ? "ok" : "off", chip: config2?.askMeFeed?.enabled ? "on" : "off", attn: false });
    if (slackElsewhere) out.push({ key: SLACK_ITEM, group: "chat", kind: "in", part: "preset", name: t2("integrations.screen.greyed.slack.name"), logo: "slack", line: t2("integrations.slack.answersIn.rowLine"), tone: "off", chip: "", attn: false });
    for (const w2 of view2 === "mac" ? inbound?.hooks ?? [] : []) {
      const s = sourceOf(w2);
      const moving = hookMove.moving(w2.id);
      if (moving && inbound?.isRemoved(w2.id)) continue;
      const c = inbound?.isRemoved(w2.id) ? "removing" : inbound?.addressState(w2) ?? "off";
      const line2 = moving && c === "unsaved" ? t2("integrations.officeHooks.move.rowHere") : c === "unsaved" ? t2("integrations.screen.line.addedOnSave") : c === "removing" ? t2("integrations.screen.line.removedOnSave") : c === "off" ? t2("integrations.screen.line.offAnsweredBy", { name: hookAnswerer(w2) }) : c === "failed" ? t2("integrations.screen.line.hookFailed") : c === "creating" ? t2("integrations.screen.line.hookCreating") : broughtIn(hookAnswerer(w2));
      out.push({
        key: webhookItem(w2.id),
        group: "webhooks",
        kind: "in",
        name: w2.name || t2(`settings.integ.sourceName.${s}`),
        logo: logoIdFor({ kind: "webhook", templateId: s === "custom" ? void 0 : s, label: w2.name }),
        line: line2,
        tone: HOOK_TONE[c],
        chip: t2(`integrations.screen.chip.hook.${c}`),
        attn: hookNeedsLook(c),
        place: c === "off" || c === "unsaved" || c === "removing" ? void 0 : "here"
      });
    }
    for (const w2 of view2 === "mac" && officeHooks.available ? officeHooks.hooks : []) {
      const s = sourceOf(w2);
      const moving = hookMove.moving(w2.id);
      if (moving && officeHooks.isRemoved(w2.id)) continue;
      const saved = officeHooks.stored.some((x) => x.id === w2.id);
      const c = officeHooks.isRemoved(w2.id) ? "removing" : !saved ? "unsaved" : w2.enabled ? "ready" : "off";
      const who = officeAnswerer(w2.to);
      const line2 = moving && c === "unsaved" ? t2("integrations.officeHooks.move.rowCloud") : c === "unsaved" ? t2("integrations.screen.line.addedOnSave") : c === "removing" ? t2("integrations.screen.line.removedOnSave") : c === "off" ? t2("integrations.screen.line.offAnsweredBy", { name: who }) : broughtIn(who);
      out.push({
        key: officeHookItem(w2.id),
        group: "webhooks",
        kind: "in",
        name: w2.name || t2(`settings.integ.sourceName.${s}`),
        logo: logoIdFor({ kind: "webhook", templateId: s === "custom" ? void 0 : s, label: w2.name }),
        line: line2,
        tone: HOOK_TONE[c],
        chip: t2(`integrations.screen.chip.hook.${c}`),
        attn: false,
        place: c === "ready" ? "cloud" : void 0
      });
    }
    if (ghRecord && ownApps) {
      const code = connCode({ enabled: ghRecord.enabled, needsSecret: authTypeNeedsSecret(ghRecord.authType), hasSecret: ghRecord.hasSecret, test: tests2[ghRecord.id] });
      const ok = code === "ready" || code === "passed";
      const kind = ghHook ? "both" : "use";
      out.push({
        key: GITHUB_ITEM,
        group: "apps",
        kind,
        part: "preset",
        name: t2("integrations.hub.name.githubGit"),
        logo: "github",
        line: code === "failed" ? `${kindWord("use")}, ${t2("integrations.hub.line.keyFailed")}` : ok ? kindWord(kind) : t2(`integrations.screen.line.conn.${code}`),
        tone: CONN_TONE[code],
        chip: ok ? t2("integrations.hub.chip.connected") : t2(`integrations.screen.chip.conn.${code}`),
        attn: connNeedsLook(code),
        place: ok ? placeOf(true, githubInCloud.on === true) : void 0
      });
    }
    if (view2 === "macCloud" && ghRecord && githubInCloud.on) {
      out.push({ key: GITHUB_ITEM, group: "apps", kind: "use", part: "preset", name: t2("integrations.hub.name.githubGit"), logo: "github", line: kindWord("use"), tone: "ok", chip: t2("integrations.hub.chip.connected"), attn: false });
    }
    const customApi = (r6) => {
      const id = resolveTemplate(templates, r6)?.idSuggestion;
      return !id || id === "my-api";
    };
    for (const r6 of view2 === "mac" || view2 === "office" ? records : []) {
      if (isConnectionRecord(r6) || r6 === gh.api || r6 === gh.git) continue;
      const removing = draft.hasTask(connRemoveTaskId(r6.id));
      const code = connCode({ enabled: r6.enabled, needsSecret: authTypeNeedsSecret(r6.authType), hasSecret: r6.hasSecret, test: tests2[r6.id] });
      const unopened = inOffice && !removing && connectionKeyUnopened(health, r6.id);
      const kind = serviceKind(r6.templateId);
      const ok = code === "ready" || code === "passed";
      const twin = twinOf(resolveTemplate(templates, r6)?.idSuggestion);
      out.push({
        key: connItem(r6.id),
        group: "apps",
        kind,
        part: customApi(r6) ? "custom" : "preset",
        name: r6.label,
        logo: logoIdFor({ kind: r6.kind, templateId: r6.templateId, label: r6.label, baseUrl: r6.baseUrl }),
        line: removing ? t2("integrations.screen.line.removedOnSave") : unopened ? t2("office.conn.row.keyUnopened", { office: office2.name }) : code === "failed" ? `${kindWord("use")}, ${t2("integrations.hub.line.keyFailed")}` : ok ? twin ? tokenWord(kind) : kindWord(kind) : t2(`integrations.screen.line.conn.${code}`),
        tone: removing || unopened ? "warn" : CONN_TONE[code],
        chip: t2(`integrations.screen.chip.conn.${removing ? "removing" : code}`),
        attn: unopened || !removing && connNeedsLook(code),
        place: ok && !removing && !unopened ? "here" : void 0
      });
    }
    for (const b of view2 === "mac" ? PROVIDER_KEY_BACKENDS : []) {
      const pending2 = draft.hasTask(keyTaskId$1(b.id));
      const code = hasKey[b.id] ? "saved" : "unset";
      out.push({
        key: secretItem(b.envVar),
        group: "keys",
        run: "providers",
        name: b.label,
        logo: logoIdFor({ kind: "key", envVar: b.envVar, label: b.label }),
        line: t2(`integrations.hub.key.${code === "saved" ? "saved" : "unset"}`),
        tone: pending2 ? "warn" : KEY_TONE[code],
        // A chip only for what is there: "Not set" is the line already (239-13).
        chip: pending2 ? t2("integrations.screen.chip.key.pending") : code === "saved" ? t2("integrations.hub.key.saved") : "",
        attn: false,
        place: !pending2 && code === "saved" ? placeOf(true, providerShownInCloud(draft, b, providersInCloud)) : void 0
      });
    }
    for (const k2 of view2 === "mac" ? OFFICE_ONLY_KEYS : []) {
      const pending2 = draft.hasTask(officeKeyTaskId(k2.envVar));
      const inCloud = officeKeyShownInCloud(draft, k2.envVar, providersInCloud);
      out.push({
        key: officeKeyItem(k2.envVar),
        group: "keys",
        run: "providers",
        name: k2.label,
        logo: "key",
        line: t2(`integrations.hub.key.${inCloud ? "saved" : "unset"}`),
        tone: pending2 ? "warn" : KEY_TONE[inCloud ? "saved" : "unset"],
        chip: pending2 ? t2("integrations.screen.chip.key.pending") : "",
        attn: false,
        place: !pending2 && inCloud ? "cloud" : void 0
      });
    }
    const providerEnv = new Set(PROVIDER_KEY_BACKENDS.map((b) => b.envVar));
    for (const n of view2 === "officeLocal" ? [] : keptSecrets) {
      if (!inOffice && providerEnv.has(n)) continue;
      const pending2 = inOffice ? officeSecrets.pending(n) : draft.hasTask(secretTaskId(n));
      const kept2 = inOffice && !pending2 ? officeSecretNote(n, health) : null;
      out.push({
        key: secretItem(n),
        group: "keys",
        run: "custom",
        name: n,
        logo: logoIdFor({ kind: "key", envVar: n }),
        line: kept2 ? t2(`office.keys.custom.row.${kept2}`, { office: office2.name }) : t2("integrations.hub.key.saved"),
        tone: pending2 || kept2 ? "warn" : "ok",
        chip: pending2 ? t2("integrations.screen.chip.key.pending") : "",
        attn: false,
        mono: true,
        place: pending2 || kept2 ? void 0 : placeOf(true, view2 === "mac" && secretInCloudShown(draft, n, keysInCloud) === true)
      });
    }
    if (selected === NEW_SECRET_ITEM) {
      out.push({ key: NEW_SECRET_ITEM, group: "keys", run: "custom", name: t2("integrations.screen.newSecret"), logo: "key", line: t2("integrations.screen.line.addedOnSave"), tone: "warn", chip: t2("integrations.screen.chip.key.pending"), attn: false, compact: true });
    }
  }
  const connected = rows.filter((r6) => r6.group !== "keys" && r6.group !== "webhooks");
  const hookRows = rows.filter((r6) => r6.group === "webhooks");
  const keyRows = rows.filter((r6) => r6.group === "keys");
  const savedProviders = view2 === "mac" ? PROVIDER_KEY_BACKENDS.filter((b) => hasKey[b.id]).length : 0;
  const customNames = keyRows.filter((r6) => r6.run === "custom" && r6.key !== NEW_SECRET_ITEM).map((r6) => r6.name);
  const customCount = customNames.length;
  const keysRow = {
    key: KEYS_ITEM,
    group: "keys",
    name: t2("integrations.screen.keysPage.title"),
    logo: "key",
    // An office has no provider keys to count: its line is its own secrets. The
    // Cloud tab here says how many of this computer's are in the Cloud Office.
    line: view2 === "macCloud" ? cloudKeysLine(customNames, keysInCloud, t2) : view2 !== "mac" ? t2("settings.keys.custom.summary", { count: customCount }) : t2("integrations.screen.keysPage.line", { set: savedProviders, total: PROVIDER_KEY_BACKENDS.length, custom: customCount }),
    // No chip on the Cloud tab: "2 saved" would read as both in the Cloud Office (Pam's N4 review).
    tone: savedProviders + customCount ? "ok" : "off",
    chip: view2 === "macCloud" ? "" : t2("integrations.screen.keysPage.chip", { n: savedProviders + customCount }),
    attn: false
  };
  const accountRowsList = acc.known && acc.offered ? acc.rows.map((r6) => {
    const base2 = accountListRow(acc, acctTab, draft, r6, t2, i18n.language);
    const inCloud = accCloud.rows.find((c) => c.connectionId === r6.connectionId);
    const place = view2 === "mac" && base2.tone !== "warn" ? placeOf(shownUse(draft, "local", r6), officeHeld && !!inCloud && shownUse(draft, "cloud", inCloud)) : void 0;
    const look = logos[r6.provider] ? { src: logos[r6.provider] } : base2.logo === "rest" ? { letter: tileLetter(base2.name) } : {};
    return { key: accountItem(r6.connectionId), group: "apps", kind: serviceKind(r6.provider), part: "nango", ...base2, ...look, name: t2("integrations.hub.name.account", { app: base2.name }), app: base2.name, place, attn: false };
  }) : [];
  const addedTemplates = new Set(records.map((r6) => resolveTemplate(templates, r6)?.idSuggestion).filter(Boolean));
  const otherRows = [];
  if (ownApps ? !ghRecord : view2 === "macCloud" && !(ghRecord && githubInCloud.on)) otherRows.push({ key: GITHUB_ITEM, group: "apps", kind: "use", part: "preset", name: t2("integrations.hub.name.githubGit"), logo: "github", line: kindWord("both"), tone: "off", chip: "", attn: false });
  const others = acc.catalog.filter((c) => !isKnownConnectionProvider(c.id)).map((c) => ({ id: c.id, name: c.label, ...logos[c.id] ? { logo: logos[c.id] } : {}, ...c.categories[0] ? { category: c.categories[0] } : {}, ...c.callable === false ? { callable: false } : {} })).sort((x, y2) => x.name.localeCompare(y2.name, i18n.language));
  const nangoList = others.length ? [...SIGN_IN_SERVICES.map((id) => ({ id, name: providerLabel(id), ...logos[id] ? { logo: logos[id] } : {} })), ...others] : null;
  const cards = nangoCards(nangoServices(nangoList, providerLabel), (id) => nangoOffer(acc, id), acc.known && acc.offered ? acc.rows : []);
  const nangoLook = accountRowsList.filter((r6) => r6.tone === "warn").length;
  const nangoRow = {
    key: NANGO_ITEM,
    group: "apps",
    kind: cards.some((c) => serviceKind(c.id) !== "use") ? "both" : "use",
    part: "nango",
    name: t2("integrations.nango.item.title"),
    logo: "rest",
    letter: "N",
    line: t2("integrations.nango.item.line"),
    tone: nangoLook ? "warn" : accountRowsList.length ? "ok" : "off",
    chip: cards.some((c) => c.offer === "pro") ? t2("mode.pro") : nangoLook ? t2("settings.accounts.chip.reconnect") : accountRowsList.length ? t2("integrations.nango.item.connected", { n: accountRowsList.length }) : "",
    attn: false
  };
  const blankApi = (x) => x.idSuggestion === "my-api";
  const notAdded = offered.filter((x) => !addedTemplates.has(x.idSuggestion));
  for (const x of [...notAdded.filter((y2) => !blankApi(y2)), ...notAdded.filter(blankApi)]) {
    const kind = serviceKind(x.idSuggestion);
    otherRows.push({
      key: newConnItem(x.idSuggestion),
      group: "apps",
      kind,
      part: blankApi(x) ? "custom" : "preset",
      name: blankApi(x) ? t2("integrations.screen.addSheet.customApi") : templateName(t2, x),
      logo: logoIdFor({ kind: x.kind, templateId: x.idSuggestion, label: x.label, baseUrl: x.baseUrl }),
      line: twinOf(x.idSuggestion) ? tokenWord(kind) : kindWord(kind),
      tone: "off",
      chip: "",
      attn: false
    });
  }
  const providerRows = keyRows.filter((r6) => r6.run === "providers");
  const customRows = keyRows.filter((r6) => r6.run === "custom");
  const BLANK_API = newConnItem("my-api");
  const setUpIn = (part) => [...accountRowsList, ...connected].filter((r6) => (r6.part ?? "preset") === part);
  const toAddIn = (part) => workingFirst(otherRows.filter((r6) => (r6.part ?? "preset") === part && r6.key !== BLANK_API));
  const appParts = [
    { part: "custom", rows: [...otherRows.filter((r6) => r6.key === BLANK_API), ...setUpIn("custom"), ...toAddIn("custom")] },
    { part: "preset", rows: [...setUpIn("preset"), ...toAddIn("preset")] }
  ];
  const keys2 = hubTab === "providers" ? providerRows.length ? providerRows.map((r6) => r6.key) : [PROVIDERS_ITEM] : hubTab === "keys" ? [KEYS_ITEM, ...customRows.map((r6) => r6.key)] : [...accountRowsList.length ? [nangoRow] : [], ...setUpIn("custom"), ...setUpIn("preset"), ...hookRows, nangoRow, ...appParts.flatMap((g) => g.rows), ...accountRowsList].map((r6) => r6.key);
  const attnKeys = rows.filter((r6) => r6.attn).map((r6) => r6.key);
  const providersRow = { key: PROVIDERS_ITEM, group: "keys", name: t2("integrations.hub.tab.providers"), logo: "key", line: "", tone: "off", chip: "", attn: false };
  const wanted2 = selected === PROVIDERS_ITEM ? providerRows[0]?.key ?? PROVIDERS_ITEM : selected?.startsWith("service:") ? NANGO_ITEM : selected;
  reactExports.useEffect(() => {
    const r6 = selected ? itemRef(selected) : null;
    if (r6?.kind === "service") {
      openConnect(r6.provider);
      setPicked(NANGO_ITEM);
    }
  }, [selected]);
  const shownKey = pickItem(wanted2, null, keys2, attnKeys);
  reactExports.useEffect(() => {
    publishNeedLook(attnKeys.length);
  }, [attnKeys.length]);
  const [leaving, setLeaving] = reactExports.useState(null);
  const released = reactExports.useRef(false);
  const dirty = draft.dirty();
  const dirtyRef = reactExports.useRef(dirty);
  dirtyRef.current = dirty;
  const ask2 = (proceed) => {
    if (!dirtyRef.current || released.current) {
      proceed();
      return;
    }
    setLeaving(() => proceed);
  };
  reactExports.useEffect(() => active ? setLeaveGuard((proceed) => {
    if (!dirtyRef.current || released.current) return false;
    setLeaving(() => proceed);
    return true;
  }) : void 0, [active]);
  const go = (proceed) => {
    setLeaving(null);
    released.current = true;
    try {
      proceed();
    } finally {
      released.current = false;
    }
  };
  const select = (key) => {
    if (key === shownKey) return;
    ask2(() => {
      setSelected(key);
      setNote(null);
    });
  };
  const pickHub = (next) => {
    if (next === hubTab) return;
    ask2(() => {
      setHubTab(next);
      setPicked(null);
      setNote(null);
    });
  };
  reactExports.useEffect(() => {
    const onOpen = () => {
      const item = takeWantedIntegration();
      if (item) select(item);
    };
    window.addEventListener(INTEGRATIONS_EVENT, onOpen);
    return () => window.removeEventListener(INTEGRATIONS_EVENT, onOpen);
  });
  const save = async () => {
    setSaving(true);
    setNote(null);
    try {
      const r6 = await draft.commit({}, (patch) => Object.keys(patch).length ? window.cth.updateConfig(patch) : Promise.resolve());
      reload();
      setSaveGen((g) => g + 1);
      if (!r6.ok) {
        const other2 = r6.errors.find((e) => e.id.startsWith(HOOK_MOVE_TASK)) ?? r6.errors.find((e) => !e.id.startsWith(ACCOUNT_TASK));
        setNote({ bad: true, text: other2 ? t2("settings.frame.partlySaved", { error: other2.message }) : accountsSaveNote(r6.errors, t2) ?? "" });
        return false;
      }
      setNote({ bad: false, text: t2("pro.saveBar.saved") });
      return true;
    } catch (e) {
      setNote({ bad: true, text: e instanceof Error ? e.message : String(e) });
      return false;
    } finally {
      setSaving(false);
    }
  };
  const discard = () => {
    draft.reset();
    resetOfficeSecrets();
    setPaneGen((g) => g + 1);
    setNote(null);
    if (selected?.startsWith("new:") || selected?.startsWith("webhook:") && !(inbound?.stored ?? []).some((w2) => webhookItem(w2.id) === selected) || selected?.startsWith("officehook:") && !officeHooks.stored.some((w2) => officeHookItem(w2.id) === selected)) setSelected(null);
  };
  const openHookForm = (source) => {
    setAddingHook(false);
    setHookForm(blankInboundForm(source, source === "custom" ? "" : t2(`settings.integ.${source}.title`)));
  };
  const shows = (r6) => kindShown(r6.kind ?? "use", kindFilter) && matchesQuery(query, [r6.name, r6.line, r6.chip]);
  const partsShown = appParts.map((g) => ({ ...g, rows: g.rows.filter(shows) })).filter((g) => g.rows.length > 0);
  const nangoShown = kindShown(nangoRow.kind ?? "use", kindFilter) && matchesQuery(query, [nangoRow.name, nangoRow.line, nangoRow.chip, ...cards.map((c) => c.name), ...accountRowsList.map((r6) => r6.name)]);
  const hooksShown = hookRows.filter(shows);
  const hookPart = view2 === "mac" && kindFilter !== "use";
  const hookGreyed = (view2 === "office" || view2 === "macCloud") && kindFilter !== "use" && query.trim() === "";
  const nothing = !nangoShown && partsShown.length === 0 && hooksShown.length === 0 && !hookPart && !hookGreyed;
  const onCount = (k2) => [...accountRowsList, ...connected, ...hookRows].filter((r6) => r6.tone !== "off" && (r6.kind === k2 || r6.kind === "both")).length;
  const setUp2 = accountRowsList.length + (view2 === "mac" ? (slack.on || sCode === "moved" ? 1 : 0) + (inbound?.stored.length ?? 0) + (officeHooks.available ? officeHooks.stored.length : 0) + savedProviders : 0) + (ownApps ? records.filter((r6) => !isConnectionRecord(r6)).length - (gh.api && gh.git ? 1 : 0) + customCount : 0);
  const root2 = reactExports.useRef(null);
  const width2 = useWidth(root2);
  const narrow = width2 > 0 && width2 < 980;
  const listWidth = !narrow ? 320 : width2 < 720 ? 232 : 268;
  const shown2 = shownKey === KEYS_ITEM ? keysRow : shownKey === PROVIDERS_ITEM ? providersRow : shownKey === NANGO_ITEM ? nangoRow : rows.find((r6) => r6.key === shownKey) ?? accountRowsList.find((r6) => r6.key === shownKey) ?? otherRows.find((r6) => r6.key === shownKey) ?? null;
  const foot = { dirty, saving, note: note2, save, discard };
  const accounts = { acc, accCloud, hasOffice: officeHeld, cloud: cloudPlace, gen: saveGen, flow, tab: acctTab, draft, view: view2, keysInCloud, githubInCloud, providersInCloud };
  const side = framed === "page" ? narrow ? 12 : 16 : 0;
  const pane = shownKey && shown2 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
    Pane,
    {
      itemKey: shownKey,
      row: shown2,
      foot,
      narrow,
      config: config2,
      godName,
      live: live2,
      onRecheck: readSlack,
      inbound,
      hookAnswerer,
      slackAnswerer,
      officeHooks,
      hookMove,
      records,
      templates,
      hasKey,
      secrets: keptSecrets,
      keyRows,
      query,
      onPick: select,
      office: office2,
      health,
      accounts,
      nango: { cards, rows: accountRowsList, open: openConnect },
      onSaved: (key) => setSelected(key),
      onGone: () => setSelected(null),
      onChanged: reload,
      onAddHook: () => setAddingHook(true),
      onKeySettled: (id, has) => setHasKey((m) => ({ ...m, [id]: has }))
    },
    `${shownKey}:${paneGen}`
  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { margin: "auto", fontSize: 12.5, color: "var(--cth-ink-500)" }, children: t2("integrations.screen.pickOne") });
  const page = /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      ref: root2,
      style: framed === "page" ? { position: "absolute", inset: 0, display: "flex", flexDirection: "column", fontFamily: "var(--cth-font-ui)", color: "var(--cth-ink-900)", background: "var(--cth-cream-50)" } : { height: "min(680px, 72vh)", display: "flex", flexDirection: "column", fontFamily: "var(--cth-font-ui)", color: "var(--cth-ink-900)" },
      "data-integrations-screen": framed,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(IntegrationsHead, { framed, summary: framed === "page" ? t2("integrations.hub.head.summary", { set: setUp2, look: attnKeys.length }) : "" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Tabs,
          {
            value: hubTab,
            onChange: pickHub,
            ariaLabel: t2("integrations.hub.head.title"),
            style: { padding: `0 ${side}px`, background: "transparent", flexShrink: 0 },
            dataAttrs: { "data-integrations-tabs": hubTab },
            tabs: [
              { value: "apps", label: t2("integrations.hub.tab.apps") },
              { value: "providers", label: t2("integrations.hub.tab.providers") },
              { value: "keys", label: t2("integrations.hub.tab.keys") }
            ]
          }
        ),
        hubTab === "apps" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flexShrink: 0, display: "grid", gridTemplateColumns: narrow ? "minmax(0, 1fr)" : "minmax(0, 1fr) minmax(0, 1fr)", gap: 10, padding: `${narrow ? 8 : 10}px ${side}px 0` }, "data-integrations-kinds": true, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(KindCard, { kind: "in", icon: "eventIn", count: onCount("in"), on: kindFilter === "in", onPress: () => setKindFilter(kindFilter === "in" ? null : "in") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(KindCard, { kind: "use", icon: "agentUse", count: onCount("use"), on: kindFilter === "use", onPress: () => setKindFilter(kindFilter === "use" ? null : "use") })
        ] }),
        shownKey === PROVIDERS_ITEM ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1, minHeight: 0, display: "flex", padding: framed === "page" ? narrow ? 12 : 16 : "10px 0 0" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "aria-label": t2("integrations.hub.tab.providers"), className: "cth-scroll-hidden", style: { flex: 1, minWidth: 0, minHeight: 0, overflowY: "auto" }, "data-integrations-pane": PROVIDERS_ITEM, children: pane }) }) : hubTab === "keys" ? (
          // M30-459 (founder, 11 Nov 2026: "the keys listing at the left is not required the grid is enough"): no list,
          // the grid takes the whole width. A key opens from its card, and its page leads back to the grid.
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1, minHeight: 0, display: "flex", padding: framed === "page" ? narrow ? 12 : 16 : "10px 0 0" }, "data-integrations-keys-only": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "aria-label": shown2?.name ?? t2("integrations.hub.tab.keys"), style: { ...CARD, flex: 1 }, "data-integrations-pane": shownKey ?? "", children: shownKey === KEYS_ITEM ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "cth-scroll-hidden", style: { flex: 1, minHeight: 0, overflowY: "auto", padding: narrow ? 18 : 24 }, children: pane }) : pane }) })
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minHeight: 0, display: "grid", gridTemplateColumns: `var(--office-split-columns, ${listWidth}px minmax(0, 1fr))`, gap: narrow ? 12 : 16, padding: framed === "page" ? narrow ? 12 : 16 : "10px 0 0" }, "data-office-split": "integrations", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { "aria-label": t2("integrations.screen.listLabel"), style: CARD, children: [
            hubTab === "apps" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flexShrink: 0, padding: "12px 12px 10px" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(SearchBox, { value: query, onChange: setQuery, placeholder: t2("integrations.hub.list.search"), style: { minWidth: 0 } }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cth-scroll-hidden", style: { flex: 1, minHeight: 0, overflowY: "auto", padding: hubTab === "apps" ? "0 6px 16px" : "8px 6px 16px" }, "data-integrations-list": hubTab, children: [
              hubTab === "apps" && nangoShown && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "aria-label": nangoRow.name, "data-integrations-group": "nango", style: { paddingTop: 2 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ItemRow, { row: nangoRow, selected: shownKey === NANGO_ITEM || shownKey?.startsWith("account:") === true, onPick: select }) }),
              hubTab === "apps" && partsShown.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "aria-label": t2(`integrations.hub.list.${g.part}`), "data-integrations-group": g.part, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { style: GROUP_HEAD, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t2(`integrations.hub.list.${g.part}`) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: FIGURES, children: g.rows.filter((r6) => r6.tone !== "off").length })
                ] }),
                g.rows.map((r6) => /* @__PURE__ */ jsxRuntimeExports.jsx(ItemRow, { row: r6, selected: r6.key === shownKey, onPick: select }, r6.key))
              ] }, g.part)),
              hubTab === "apps" && (hookPart || hookGreyed || hooksShown.length > 0) && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "aria-label": t2("integrations.hub.list.webhooks"), "data-integrations-group": "webhooks", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { style: GROUP_HEAD, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t2("integrations.hub.list.webhooks") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: FIGURES, children: hooksShown.length })
                ] }),
                hooksShown.map((r6) => /* @__PURE__ */ jsxRuntimeExports.jsx(ItemRow, { row: r6, selected: r6.key === shownKey, onPick: select }, r6.key)),
                hookPart && /* @__PURE__ */ jsxRuntimeExports.jsx(AddRow, { label: t2("integrations.hub.list.addHook"), onClick: () => setAddingHook(true), data: "webhook" }),
                hookGreyed && /* @__PURE__ */ jsxRuntimeExports.jsx(GreyedRow, { logo: "webhook", name: t2("integrations.hub.list.webhooks"), greyed: "inbound", line: noHookLine(t2, view2) })
              ] }),
              hubTab === "providers" && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "aria-label": t2("integrations.hub.tab.providers"), "data-integrations-group": "providers", children: providerRows.map((r6) => /* @__PURE__ */ jsxRuntimeExports.jsx(ItemRow, { row: r6, selected: r6.key === shownKey, onPick: select }, r6.key)) }),
              hubTab === "apps" && nothing && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { padding: "24px 10px", margin: 0, fontSize: 12, color: "var(--cth-ink-500)", textAlign: "center" }, "data-integrations-empty": true, children: t2("integrations.hub.list.none") })
            ] }),
            acc.known && acc.offered && /* @__PURE__ */ jsxRuntimeExports.jsx(AccountsGroup, { bare: true, acc, tab: acctTab, flow, tiles: [], count: accountRowsList.length, quiet: query.trim() !== "", children: null })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "aria-label": shown2?.name ?? t2("integrations.screen.title"), style: CARD, "data-integrations-pane": shownKey ?? "", children: pane })
        ] }),
        connecting2 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          NangoConnectSheet,
          {
            provider: connecting2,
            card: cards.find((c) => c.id === connecting2),
            row: { name: t2("integrations.hub.name.account", { app: cards.find((c) => c.id === connecting2)?.name ?? providerLabel(connecting2) }), app: cards.find((c) => c.id === connecting2)?.name ?? providerLabel(connecting2) },
            accounts,
            onClose: () => setConnecting(null),
            onOpen: select
          }
        ),
        addingHook && /* @__PURE__ */ jsxRuntimeExports.jsx(AddHookSheet, { onClose: () => setAddingHook(false), onWebhook: openHookForm }),
        hookForm && inbound && /* @__PURE__ */ jsxRuntimeExports.jsx(
          AddInboundSheet,
          {
            initial: hookForm,
            godName,
            onClose: () => setHookForm(null),
            onAdd: (f, tok) => {
              if (!inbound) return;
              void inbound.add(f, tok).then((w2) => {
                setHookForm(null);
                setSelected(webhookItem(w2.id));
              });
            }
          }
        ),
        leaving && /* @__PURE__ */ jsxRuntimeExports.jsx(Sheet, { onClose: () => setLeaving(null), width: 420, zIndex: 1200, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-leave-dialog": true, style: { padding: "18px 20px", display: "flex", flexDirection: "column", gap: 10 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { style: { margin: 0, fontSize: 15, fontWeight: 600, color: "var(--cth-ink-900)" }, children: t2("pro.saveBar.leaveTitle") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0, fontSize: 12.5, lineHeight: 1.5, color: "var(--cth-ink-700)" }, children: t2("pro.saveBar.leaveBody") }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, marginTop: 6, flexWrap: "wrap" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "ghost", onClick: () => setLeaving(null), children: t2("pro.dialog.cancel") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { onClick: () => {
              discard();
              go(leaving);
            }, disabled: saving, children: t2("pro.saveBar.discard") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "primary", onClick: () => {
              const proceed = leaving;
              void save().then((ok) => {
                if (ok) go(proceed);
                else setLeaving(null);
              });
            }, disabled: saving, children: saving ? t2("pro.saveBar.saving") : t2("pro.saveBar.save") })
          ] })
        ] }) })
      ]
    }
  );
  return page;
}
const CARD = {
  minWidth: 0,
  minHeight: 0,
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
  border: "1px solid var(--cth-ink-300)",
  borderRadius: 12,
  background: "var(--cth-cream-100)"
};
const GROUP_HEAD = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  margin: 0,
  padding: "14px 10px 6px",
  fontFamily: "var(--cth-font-mono)",
  fontSize: 11,
  lineHeight: "14px",
  fontWeight: 500,
  textTransform: "uppercase",
  letterSpacing: "var(--cth-track-label)",
  color: "var(--cth-ink-500)"
};
const FIGURES = { fontFamily: "var(--cth-font-figures)" };
const QUIET_NOTE = { margin: 0, padding: "4px 10px 2px", fontSize: 12, lineHeight: "17px", color: "var(--cth-ink-500)" };
const KEYS_NOTE = {
  display: "flex",
  gap: 8,
  alignItems: "flex-start",
  margin: "0 0 18px",
  padding: "8px 10px",
  background: "var(--cth-cream-50)",
  border: "1px solid var(--cth-ink-300)",
  borderRadius: 8,
  fontSize: 12,
  lineHeight: "17px",
  color: "var(--cth-ink-700)"
};
const TOKEN_INPUT = { ...inputStyle$3, display: "block", maxWidth: 420, margin: "3px 0 10px" };
const QUIET_LINE = { margin: 0, fontSize: 12.5, lineHeight: 1.5, color: "var(--cth-ink-500)" };
const BODY_LINE = { margin: "0 0 8px", fontSize: 12.5, lineHeight: 1.5, color: "var(--cth-ink-700)" };
const TILES = { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(260px, 100%), 1fr))", gap: 8 };
const FOLD_PART = { paddingTop: 14, boxShadow: "inset 0 1px 0 var(--cth-ink-300)" };
const FOLD_HEAD = { fontSize: 12.5, fontWeight: 600, color: "var(--cth-ink-900)", cursor: "pointer" };
function KindCard({ kind, icon, count, on, onPress }) {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: onPress, "aria-pressed": on, "data-integrations-kind": kind, style: {
    display: "grid",
    gridTemplateColumns: "30px minmax(0, 1fr) auto",
    gap: "2px 10px",
    alignItems: "start",
    padding: "8px 10px",
    textAlign: "start",
    cursor: "pointer",
    font: "inherit",
    color: "var(--cth-ink-900)",
    border: "1px solid var(--cth-ink-300)",
    borderRadius: 10,
    background: on ? "var(--cth-surface-active)" : "var(--cth-cream-100)"
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { gridRow: "1 / 3", width: 30, height: 30, borderRadius: 8, background: "var(--cth-cream-50)", display: "grid", placeItems: "center", color: "var(--cth-ink-700)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: icon, size: 15 }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("b", { style: { fontSize: 13, fontWeight: 600 }, children: t2(`integrations.hub.kind.${kind}`) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontFamily: "var(--cth-font-mono)", fontSize: 11, color: "var(--cth-ink-500)", whiteSpace: "nowrap" }, children: t2("integrations.hub.kind.count", { n: count }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("small", { style: { gridColumn: "2 / 4", fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-700)" }, children: t2(`integrations.hub.kind.${kind}Body`) })
  ] });
}
function ItemRow({ row: r6, selected, onPick, tile = false }) {
  const [hover, setHover] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: () => onPick(r6.key),
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      "aria-current": selected || void 0,
      "data-integration-row": r6.key,
      "data-integration-attn": r6.attn ? "true" : void 0,
      style: {
        width: "100%",
        display: "grid",
        gridTemplateColumns: `${r6.compact ? 24 : 32}px minmax(0, 1fr) auto`,
        gap: "0 9px",
        alignItems: "center",
        margin: 0,
        padding: 6,
        border: tile ? "1px solid var(--cth-ink-300)" : "none",
        borderRadius: 9,
        cursor: "pointer",
        font: "inherit",
        textAlign: "start",
        color: "var(--cth-ink-900)",
        background: selected ? "var(--cth-surface-active)" : hover ? "var(--cth-cream-50)" : tile ? "var(--cth-cream-100)" : "transparent"
      },
      children: [
        r6.letter || r6.src ? /* @__PURE__ */ jsxRuntimeExports.jsx(LetterTile, { letter: r6.letter ?? tileLetter(r6.name), src: r6.src, size: 32, title: r6.name }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ServiceLogo, { id: r6.logo, size: r6.compact ? 24 : 32, title: r6.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { minWidth: 0, display: "block" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
            display: "block",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            fontSize: r6.mono ? 12 : 13,
            fontWeight: 500,
            lineHeight: "17px",
            fontFamily: r6.mono ? "var(--cth-font-mono)" : void 0
          }, children: r6.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { display: "block", fontSize: 11.5, lineHeight: "15px", color: "var(--cth-ink-500)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontFamily: r6.compact && !r6.mono && r6.group === "keys" ? "var(--cth-font-mono)" : void 0 }, children: r6.line })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(RowChip, { row: r6 })
      ]
    }
  );
}
function RowChip({ row: r6 }) {
  if (r6.place && r6.tone !== "warn" && r6.tone !== "bad") return /* @__PURE__ */ jsxRuntimeExports.jsx(PlaceChip, { place: r6.place });
  return r6.chip ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: CHIP_TONE[r6.tone], children: r6.chip }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", {});
}
function GreyedRow({ logo, name: name2, greyed, line: line2 }) {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-integration-greyed": greyed, style: { display: "flex", alignItems: "center", gap: 9, padding: 6, opacity: 0.6 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ServiceLogo, { id: logo, size: 32, title: name2 }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { flex: 1, minWidth: 0, display: "block" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { display: "block", fontSize: 13, fontWeight: 500, lineHeight: "17px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: name2 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-office-greyed": greyed, style: { display: "block", fontSize: 11.5, lineHeight: "15px", color: "var(--cth-ink-900)" }, children: line2 ?? t2("pro.office.notYet.sentence") })
    ] })
  ] });
}
function AddRow({ label: label2, onClick, data }) {
  const [hover, setHover] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick,
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      "data-integrations-add-row": data,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        width: "100%",
        marginTop: 2,
        padding: "6px 10px",
        border: "none",
        borderRadius: 8,
        background: hover ? "var(--cth-cream-50)" : "transparent",
        color: "var(--cth-ink-700)",
        font: "inherit",
        fontSize: 12,
        fontWeight: 500,
        cursor: "pointer"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "plus", size: 12 }),
        label2
      ]
    }
  );
}
function providerShownInCloud(draft, b, cloud) {
  if (!providerKeysInCloudReady() || !cloud.inCloud) return false;
  return draft.hasTask(providerCloudTaskId(b.id)) ? !cloud.inCloud.has(b.envVar) : cloud.inCloud.has(b.envVar);
}
function MuseAskMePane(p) {
  const [enabled, setEnabled] = reactExports.useState(false);
  const [allowAnswers, setAllowAnswers] = reactExports.useState(false);
  const [hasToken, setHasToken] = reactExports.useState(false);
  const [freshToken, setFreshToken] = reactExports.useState("");
  const [showToken, setShowToken] = reactExports.useState(false);
  const [feedPath, setFeedPath] = reactExports.useState("/api/v1/ask-me/feed");
  const [answerPath, setAnswerPath] = reactExports.useState("/api/v1/ask-me/feed/answer");
  const [origin, setOrigin] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(false);
  reactExports.useEffect(() => {
    let alive = true;
    fetch("/api/v1/diagnostics/ask-me-feed", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (!alive || !d?.ok) return;
        setEnabled(!!d.enabled);
        setAllowAnswers(!!d.allowAnswers);
        setHasToken(!!d.hasToken);
        if (d.feedPath) setFeedPath(d.feedPath);
        if (d.answerPath) setAnswerPath(d.answerPath);
        setOrigin(d.origin || null);
      })
      .catch(() => {});
    return () => { alive = false; };
  }, []);
  const baseOrigin = origin || window.location.origin;
  const feedUrl = `${baseOrigin}${feedPath}`;
  const answerUrl = `${baseOrigin}${answerPath}`;
  const save = async (nextEnabled, regenerate = false, nextAllowAnswers = allowAnswers) => {
    setBusy(true);
    try {
      const r = await fetch("/api/v1/diagnostics/ask-me-feed", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ enabled: nextEnabled, allowAnswers: nextAllowAnswers, regenerate })
      });
      const d = await r.json();
      if (!d?.ok) {
        proToast(d?.error || "Could not save Muse AI Ask me feed.", { tone: "bad" });
      } else {
        setEnabled(!!d.enabled);
        setAllowAnswers(!!d.allowAnswers);
        setHasToken(!!d.hasToken);
        if (d.token) {
          setFreshToken(d.token);
          setShowToken(false);
        }
        proToast(
          regenerate
            ? "New token generated — old token revoked."
            : nextAllowAnswers !== allowAnswers
              ? d.allowAnswers ? "Muse AI answer-back enabled." : "Muse AI set to read-only."
              : d.enabled ? "Muse AI Ask me feed enabled." : "Muse AI Ask me feed disabled.",
          { tone: "ok" }
        );
        p.onChanged?.();
      }
    } catch {
      proToast("Could not save Muse AI Ask me feed.", { tone: "bad" });
    } finally {
      setBusy(false);
    }
  };
  const copy = (label, text) => {
    void navigator.clipboard?.writeText(text);
    proToast(`${label} copied.`, { tone: "ok" });
  };
  const labelStyle = { fontSize: 11, fontWeight: 600, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--cth-ink-500)" };
  const maskedToken = freshToken ? showToken ? freshToken : "••••••••••••••••••••••••" : hasToken ? "••••••••••••••••••••••••" : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    PaneFrame,
    {
      ...p,
      meta: allowAnswers ? "GET feed + POST answers · wakes waiting agents" : "Read-only GET · Muse reads only your Ask me box",
      control: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on: enabled, disabled: busy, onChange: (v2) => void save(v2, false, allowAnswers), label: "Enable Muse AI Ask me feed" }),
      setup: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "muse-feed-url", style: labelStyle, children: "Read endpoint (GET)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6, alignItems: "center" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "muse-feed-url", name: "museFeedUrl", type: "text", readOnly: true, value: feedUrl, style: { ...TOKEN_INPUT, flex: 1, minWidth: 0 } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: () => copy("Endpoint URL", feedUrl), children: "Copy" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: QUIET_LINE, children: "Muse polls this URL to read open Ask me questions." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "muse-feed-token", style: labelStyle, children: "Token" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "muse-feed-token", name: "museFeedToken", type: "text", readOnly: true, value: maskedToken, placeholder: "Turn on the feed to generate a token", style: TOKEN_INPUT }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: !freshToken, onClick: () => setShowToken((v2) => !v2), children: showToken ? "Hide" : "Show" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: !freshToken, onClick: () => copy("Token", freshToken), children: "Copy" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: busy || !enabled, onClick: () => void save(true, true, allowAnswers), children: "Regenerate" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: QUIET_LINE, children: ["Send as ", /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: "Authorization: Bearer <token>" }), ". Regenerate to revoke at once."] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 8, paddingTop: 10, borderTop: "1px solid var(--cth-ink-100)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, fontWeight: 600, color: "var(--cth-ink-900)" }, children: "Allow Muse AI to post answers back" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: QUIET_LINE, children: "Only answers open Ask me questions and wakes the waiting agent. Cannot approve tools or run commands." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on: allowAnswers, disabled: busy || !enabled, onChange: (v2) => void save(enabled, false, v2), label: "Allow Muse AI to post answers back" })
          ] }),
          allowAnswers && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("label", { htmlFor: "muse-answer-url", style: labelStyle, children: "Answer endpoint (POST)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6, alignItems: "center" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "muse-answer-url", name: "museAnswerUrl", type: "text", readOnly: true, value: answerUrl, style: { ...TOKEN_INPUT, flex: 1, minWidth: 0 } }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: () => copy("Answer URL", answerUrl), children: "Copy" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: QUIET_LINE, children: ["POST JSON: ", /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: '{"taskId":"<id>","answer":"<your reply>"}' }), " with the same Bearer token."] })
          ] })
        ] })
      ] }),
      activityKey: null
    }
  );
}
function Pane(p) {
  const ref = itemRef(p.itemKey);
  if (!ref) return null;
  switch (ref.kind) {
    case "museAskMe":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(MuseAskMePane, { ...p });
    case "slack":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(SlackPane, { ...p });
    case "webhook":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(WebhookPane, { ...p, id: ref.id });
    case "officeHook":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeHookPane, { ...p, id: ref.id });
    case "conn":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(ConnPane, { ...p, id: ref.id });
    case "newConn":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(ConnPane, { ...p, templateId: ref.templateId });
    case "secret":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(KeyPane, { ...p, name: ref.name });
    case "newSecret":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(NewSecretPane, { ...p });
    case "keys":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(KeysPane, { ...p });
    case "providers":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(ProvidersPane, { ...p });
    case "github":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(GitHubPane, { ...p });
    case "service":
    case "nango":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(NangoPane, { ...p });
    case "account":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(AccountPane, { ...p, id: ref.id });
    case "officeKey":
      return /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeKeyPane, { ...p, name: ref.name });
  }
}
function PaneSection({ part, children }) {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-integrations-part": part, style: part === "in" ? { paddingBottom: 14, marginBottom: 14, boxShadow: "inset 0 -1px 0 var(--cth-ink-300)" } : { paddingBottom: 14 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { style: { display: "flex", alignItems: "center", gap: 8, margin: "0 0 8px", fontSize: 13, fontWeight: 600, color: "var(--cth-ink-900)" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: part === "in" ? "eventIn" : "agentUse", size: 14 }),
      t2(part === "in" ? "integrations.hub.sec.in" : "integrations.hub.sec.use")
    ] }),
    children
  ] });
}
function noHookLine(t2, view2) {
  return t2(view2 === "macCloud" ? "integrations.hub.cl.hook" : "pro.office.notYet.sentence");
}
function EventsPart({ p }) {
  const { t: t2 } = useTranslation();
  if (p.accounts.view !== "mac") return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: QUIET_LINE, children: noHookLine(t2, p.accounts.view) });
  if (p.row.kind === "both") return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: QUIET_LINE, children: t2("integrations.hub.in.off") });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: BODY_LINE, children: t2("integrations.hub.in.noEvents", { app: p.row.app ?? p.row.name }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Btn, { size: "sm", onClick: p.onAddHook, dataAttrs: { "data-integrations-add-hook": "" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "plus", size: 12 }),
      t2("integrations.hub.list.addHook")
    ] })
  ] });
}
function ToggleLine({ label: label2, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }, children: [
    children,
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12.5, color: "var(--cth-ink-900)" }, children: label2 })
  ] });
}
function AccountPane(p) {
  const { t: t2 } = useTranslation();
  const a = p.accounts;
  const row2 = a.acc.rows.find((r6) => r6.connectionId === p.id);
  if (!row2) return null;
  const reconnect = () => {
    void a.flow.connect(row2.provider);
  };
  const back = { label: t2("integrations.nango.item.title"), onClick: () => p.onPick(NANGO_ITEM) };
  if (a.view !== "mac") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      PaneFrame,
      {
        ...p,
        meta: row2.account ?? "",
        activityKey: null,
        back,
        control: /* @__PURE__ */ jsxRuntimeExports.jsx(AccountControl, { acc: a.acc, tab: a.tab, row: row2, draft: a.draft, inOffice: p.office.inOffice }),
        setup: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(PaneSection, { part: "in", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EventsPart, { p }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(PaneSection, { part: "use", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: BODY_LINE, children: t2("integrations.hub.use.signedIn", { app: p.row.app ?? p.row.name }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AccountBody, { acc: a.acc, tab: a.tab, row: row2, draft: a.draft, onReconnect: reconnect })
          ] })
        ] })
      }
    );
  }
  const cloudRow = a.accCloud.rows.find((r6) => r6.connectionId === p.id);
  const hereOn = shownUse(a.draft, "local", row2);
  const cloudOn = cloudRow ? shownUse(a.draft, "cloud", cloudRow) : false;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    PaneFrame,
    {
      ...p,
      meta: row2.account ?? "",
      activityKey: null,
      back,
      control: /* @__PURE__ */ jsxRuntimeExports.jsx(AccountMenu, { acc: a.acc, row: row2, draft: a.draft, inOffice: false }),
      setup: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(WherePart, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            PlaceRow,
            {
              place: "here",
              line: t2(hereOn ? "integrations.where.hereOn" : "integrations.where.hereOff"),
              control: /* @__PURE__ */ jsxRuntimeExports.jsx(AccountUseSwitch, { acc: a.acc, tab: "local", row: row2, draft: a.draft }),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(AccountBody, { acc: a.acc, tab: "local", row: row2, draft: a.draft, onReconnect: reconnect, part: "agents" })
            }
          ),
          !a.hasOffice ? /* @__PURE__ */ jsxRuntimeExports.jsx(MissingOfficePlace, { cloud: a.cloud }) : cloudRow ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            PlaceRow,
            {
              place: "cloud",
              line: cloudPlaceLine(t2, a.cloud, t2(cloudOn ? "integrations.where.cloudOn" : "integrations.where.cloudOff")),
              control: /* @__PURE__ */ jsxRuntimeExports.jsx(AccountUseSwitch, { acc: a.accCloud, tab: "cloud", row: cloudRow, draft: a.draft }),
              children: a.cloud.reach !== "away" && /* @__PURE__ */ jsxRuntimeExports.jsx(AccountBody, { acc: a.accCloud, tab: "cloud", row: cloudRow, draft: a.draft, onReconnect: reconnect, part: "agents" })
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(PlaceRow, { place: "cloud", dim: true, line: t2("pro.caps.conn.notReadTitle") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(PaneSection, { part: "in", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EventsPart, { p }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(PaneSection, { part: "use", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: BODY_LINE, children: t2("integrations.hub.use.signedIn", { app: p.row.app ?? p.row.name }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AccountBody, { acc: a.acc, tab: "local", row: row2, draft: a.draft, onReconnect: reconnect, part: "about" })
        ] })
      ] })
    }
  );
}
function KeysPane(p) {
  const { t: t2 } = useTranslation();
  if (p.accounts.view === "macCloud") {
    const names2 = p.keyRows.filter((r6) => r6.run === "custom" && r6.key !== NEW_SECRET_ITEM && matchesQuery(p.query, [r6.name])).map((r6) => r6.name);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(PaneFrame, { ...p, meta: p.row.line, setup: /* @__PURE__ */ jsxRuntimeExports.jsx(CloudKeys, { secrets: names2, officeId: p.accounts.acc.officeId, draft: p.accounts.draft, cloud: p.accounts.keysInCloud }), activityKey: null });
  }
  const inRun = p.keyRows.filter((r6) => r6.run === "custom");
  const inOffice = p.office.inOffice;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-integrations-keys": true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: BODY_LINE, children: t2("integrations.hub.keys.line") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginBottom: 12 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(KeyCheckLaterLine, {}) }),
    inOffice && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 10, marginBottom: 18 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeProvidersNotice, { office: p.office.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeReadByAgents, { office: p.office.name }),
      storeUnreadable(p.health) && /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeSecretsUnreadable, { office: p.office.name }),
      keysToEnterAgain(p.health) && /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeKeysLost, { office: p.office.name, names: keysToEnterAgain(p.health) ?? [] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeSecretRefusal, {})
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TILES, "data-integrations-run": "custom", children: inRun.map((r6) => /* @__PURE__ */ jsxRuntimeExports.jsx(ItemRow, { row: r6, selected: false, onPick: p.onPick, tile: true }, r6.key)) }),
    inRun.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { ...QUIET_NOTE, padding: "0 0 6px" }, children: t2("integrations.screen.keysPage.noSecrets") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: 6, maxWidth: 260 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(AddRow, { label: t2("integrations.screen.addSecret"), onClick: () => p.onPick(NEW_SECRET_ITEM), data: "secret" }) })
  ] });
}
function ProvidersPane(p) {
  const { t: t2 } = useTranslation();
  if (p.accounts.view !== "mac") return /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeProvidersNotice, { office: p.office.name || t2("integrations.hub.mach.cloud") });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-integrations-providers": true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: BODY_LINE, children: t2("integrations.hub.prov.line") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: TILES, children: p.keyRows.filter((r6) => r6.run === "providers").map((r6) => /* @__PURE__ */ jsxRuntimeExports.jsx(ItemRow, { row: r6, selected: false, onPick: p.onPick, tile: true }, r6.key)) })
  ] });
}
function serviceUseLine(t2, i18n, s) {
  if (s.callable === false) return t2("integrations.accounts.notCallable");
  const key = tileLineKey(s.id);
  return i18n.exists(key) ? t2(key) : s.category?.trim() || t2("integrations.hub.line.use");
}
function NangoLogo({ id, name: name2, logo, size }) {
  const src = drawableLogo(logo);
  const mark2 = accountLogo(id);
  if (!src && mark2 !== "rest" && mark2 !== "webhook" && mark2 !== "key") return /* @__PURE__ */ jsxRuntimeExports.jsx(ServiceLogo, { id: mark2, size, title: name2 });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(LetterTile, { letter: tileLetter(name2), src, size, title: name2 });
}
const NANGO_GRID = { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(118px, 1fr))", gap: 10 };
const NANGO_HEAD = { ...GROUP_HEAD, padding: "0 0 8px" };
function NangoPane(p) {
  const { t: t2 } = useTranslation();
  const a = p.accounts;
  const [q, setQ] = reactExports.useState(p.query);
  const [editing, setEditing] = reactExports.useState(null);
  const remove2 = useRemoveAccount(a.acc, a.draft);
  const free = p.nango.cards.some((c) => c.offer === "pro");
  const accountOf = (key) => a.acc.rows.find((r6) => accountItem(r6.connectionId) === key);
  const mine = p.nango.rows.filter((r6) => matchesQuery(q, [r6.name, r6.line, r6.app ?? "", accountOf(r6.key)?.provider ?? ""]));
  const shownCards = p.nango.cards.filter((c) => matchesQuery(q, [c.name, c.id, c.category ?? ""]));
  const edited = editing ? accountOf(editing) : void 0;
  const editedRow = editing ? p.nango.rows.find((r6) => r6.key === editing) : void 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    PaneFrame,
    {
      ...p,
      meta: p.row.line,
      activityKey: null,
      setup: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-nango-screen": true, style: { display: "flex", flexDirection: "column", gap: 16 }, children: [
        free && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-nango-free": true, style: { display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", padding: "10px 12px", border: "1px solid var(--cth-ink-300)", borderRadius: 10, background: "var(--cth-cream-50)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1, minWidth: 180, fontSize: 12.5, lineHeight: 1.5, color: "var(--cth-ink-700)" }, children: t2("settings.accounts.free") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "primary", size: "sm", onClick: () => openPaywall("pro_feature"), dataAttrs: { "data-integrations-get-pro": "" }, children: t2("paywall.buy") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SearchBox, { value: q, onChange: setQ, placeholder: t2("integrations.nango.search"), style: { minWidth: 0 } }),
        mine.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "aria-label": t2("integrations.nango.connected"), "data-nango-connected": true, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { style: NANGO_HEAD, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t2("integrations.nango.connected") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: FIGURES, children: mine.length })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: mine.map((r6) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-nango-connection": r6.key, style: { display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto auto", gap: 6, alignItems: "center", paddingInlineEnd: 8, border: "1px solid var(--cth-ink-300)", borderRadius: 10, background: "var(--cth-cream-100)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ItemRow, { row: r6, selected: false, onPick: p.onPick }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: () => {
              const row2 = accountOf(r6.key);
              if (row2 && a.flow.phases[againKey(row2.connectionId)]?.phase === "done") a.flow.cancel(againKey(row2.connectionId));
              setEditing(r6.key);
            }, dataAttrs: { "data-nango-edit": r6.key }, children: t2("integrations.nango.edit") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Btn,
              {
                size: "sm",
                disabled: p.office.inOffice || remove2.busy === accountOf(r6.key)?.connectionId,
                onClick: () => {
                  const row2 = accountOf(r6.key);
                  if (row2) remove2.ask(row2);
                },
                dataAttrs: { "data-nango-remove": r6.key },
                children: t2("integrations.nango.remove")
              }
            )
          ] }, r6.key)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "aria-label": t2("integrations.nango.all"), "data-nango-all": true, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { style: NANGO_HEAD, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t2("integrations.nango.all") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: FIGURES, children: shownCards.length })
          ] }),
          shownCards.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: NANGO_GRID, "data-nango-grid": true, children: shownCards.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(NangoCardTile, { card: c, onPick: () => c.connectionId ? p.onPick(accountItem(c.connectionId)) : p.nango.open(c.id) }, c.id)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: QUIET_LINE, "data-integrations-empty": true, children: t2("integrations.hub.list.none") })
        ] }),
        edited && editedRow && /* @__PURE__ */ jsxRuntimeExports.jsx(
          NangoEditSheet,
          {
            row: editedRow,
            account: edited,
            accounts: a,
            logo: /* @__PURE__ */ jsxRuntimeExports.jsx(NangoLogo, { id: edited.provider, name: editedRow.app ?? editedRow.name, logo: p.nango.cards.find((c) => c.id === edited.provider)?.logo, size: 36 }),
            inOffice: p.office.inOffice,
            onOpen: () => {
              a.flow.cancel(againKey(edited.connectionId));
              setEditing(null);
              p.onPick(editedRow.key);
            },
            onRemove: () => {
              setEditing(null);
              remove2.ask(edited);
            },
            onClose: () => setEditing(null)
          }
        ),
        remove2.dialog
      ] })
    }
  );
}
function NangoCardTile({ card: c, onPick }) {
  const { t: t2 } = useTranslation();
  const [hover, setHover] = reactExports.useState(false);
  const chip2 = c.connectionId ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "ok", children: t2("integrations.hub.chip.connected") }) : c.offer === "pro" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "outline", children: t2("mode.pro") }) : c.offer === "soon" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "outline", children: t2("integrations.hub.chip.soon") }) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: onPick,
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      "data-nango-card": c.id,
      "data-nango-offer": c.connectionId ? "connected" : c.offer,
      style: {
        aspectRatio: "1 / 1",
        minWidth: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 6,
        padding: 10,
        border: "1px solid var(--cth-ink-300)",
        borderRadius: 12,
        background: hover ? "var(--cth-cream-50)" : "var(--cth-cream-100)",
        font: "inherit",
        color: "var(--cth-ink-900)",
        cursor: "pointer",
        textAlign: "center",
        opacity: c.offer === "soon" && !c.connectionId ? 0.7 : 1
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(NangoLogo, { id: c.id, name: c.name, logo: c.logo, size: 36 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { maxWidth: "100%", fontSize: 12.5, fontWeight: 500, lineHeight: "16px", overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }, children: c.name }),
        chip2,
        c.callable === false && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 10.5, lineHeight: "13px", color: "var(--cth-ink-500)" }, "data-nango-not-callable": true, children: t2("integrations.nango.card.notCallable") })
      ]
    }
  );
}
function NangoEditSheet({ row: row2, account, logo, accounts: a, inOffice, onOpen, onRemove, onClose }) {
  const { t: t2 } = useTranslation();
  const key = againKey(account.connectionId);
  const ph = a.flow.phases[key];
  const app = row2.app ?? row2.name;
  const close = () => {
    if (ph && ph.phase !== "waiting" && ph.phase !== "opening") a.flow.cancel(key);
    onClose();
  };
  const can2 = a.acc.doors.reconnect && !inOffice;
  const line2 = ph?.phase === "done" ? t2("integrations.nango.againDone", { app }) : !a.acc.doors.reconnect ? t2("integrations.nango.editNote") : inOffice ? t2("integrations.nango.againHere") : ph?.phase === "waiting" ? t2("integrations.nango.againWaiting") : ph?.phase === "expired" ? t2("integrations.nango.againExpired") : ph?.phase === "failed" ? t2("integrations.nango.againFailed") : t2("integrations.nango.againLine", { app });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Sheet, { onClose: close, width: 460, zIndex: 1100, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-nango-edit-sheet": row2.key, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12, padding: "14px 18px", boxShadow: "inset 0 -1px 0 var(--cth-ink-300)" }, children: [
      logo,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minWidth: 0 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { style: { margin: 0, fontSize: 15, fontWeight: 600, color: "var(--cth-ink-900)" }, children: row2.name }),
        account.account && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: "2px 0 0", fontSize: 12, color: "var(--cth-ink-500)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: account.account })
      ] }),
      ph?.phase === "done" && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "ok", children: t2("integrations.hub.chip.connected") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CloseX, { onClick: close, title: t2("common.close") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "16px 18px 18px", display: "flex", flexDirection: "column", gap: 14 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { ...BODY_LINE, margin: 0 }, "data-nango-again": ph?.phase ?? (can2 ? "ready" : "off"), children: line2 }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { onClick: onRemove, disabled: inOffice, dataAttrs: { "data-nango-edit-remove": "" }, children: t2("integrations.nango.remove") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { onClick: onOpen, dataAttrs: { "data-nango-edit-open": "" }, children: t2("integrations.nango.open") }),
        ph?.phase === "done" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "primary", onClick: close, children: t2("integrations.nango.done") }) : can2 && (ph?.phase === "waiting" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { onClick: () => a.flow.cancel(key), children: t2("settings.accounts.cancel") }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "primary", disabled: ph?.phase === "opening", onClick: () => {
          void a.flow.reconnect(account);
        }, dataAttrs: { "data-nango-edit-again": "" }, children: t2("integrations.nango.again") }))
      ] }),
      can2 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: QUIET_LINE, "data-integrations-via-nango": true, children: t2("integrations.accounts.viaNango") })
    ] })
  ] }) });
}
function NangoConnectSheet(p) {
  const { t: t2, i18n } = useTranslation();
  const a = p.accounts;
  const offer = nangoOffer(a.acc, p.provider);
  const soon = offer !== "connect";
  const ph = a.flow.phases[p.provider];
  const callable = a.acc.catalog.find((c) => c.id === p.provider)?.callable;
  const notYet = a.tab === "cloud" && !a.acc.doors.madeFor;
  const done = ph?.phase === "done" ? ph.connectionId : null;
  const close = () => {
    if (ph && ph.phase !== "waiting" && ph.phase !== "opening") a.flow.cancel(p.provider);
    p.onClose();
  };
  const line2 = done ? t2("integrations.nango.connectedLine", { app: p.row.app ?? p.row.name }) : offer === "pro" ? t2("settings.accounts.free") : soon ? t2("integrations.hub.use.soon", { app: p.row.app ?? p.row.name }) : ph?.phase === "waiting" ? t2("integrations.nango.waiting") : ph?.phase === "expired" ? t2("settings.accounts.expired") : ph?.phase === "failed" ? t2("settings.accounts.startFailedTitle") : notYet ? t2("integrations.accounts.notAvailable") : serviceUseLine(t2, i18n, { id: p.provider, category: p.card?.category, callable });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Sheet, { onClose: close, width: 460, zIndex: 1100, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-nango-connect": p.provider, "data-nango-connect-phase": ph?.phase ?? "ready", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12, padding: "14px 18px", boxShadow: "inset 0 -1px 0 var(--cth-ink-300)" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(NangoLogo, { id: p.provider, name: p.row.app ?? p.row.name, logo: p.card?.logo, size: 36 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { style: { flex: 1, minWidth: 0, margin: 0, fontSize: 15, fontWeight: 600, color: "var(--cth-ink-900)" }, children: p.row.name }),
      done && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "ok", children: t2("integrations.hub.chip.connected") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CloseX, { onClick: close, title: t2("common.close") })
    ] }),
    done ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "16px 18px 18px", display: "flex", flexDirection: "column", gap: 14 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { ...BODY_LINE, margin: 0 }, "data-nango-connected-line": true, children: line2 }),
      callable === false && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { ...QUIET_LINE, margin: 0 }, "data-nango-not-callable": true, children: t2("integrations.accounts.notCallable") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { onClick: close, children: t2("integrations.nango.done") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "primary", onClick: () => {
          close();
          p.onOpen(accountItem(done));
        }, dataAttrs: { "data-nango-connect-open": "" }, children: t2("integrations.nango.open") })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "16px 18px 18px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: offer === "soon" ? QUIET_LINE : BODY_LINE, "data-integrations-service": p.provider, children: line2 }),
      !soon && /* @__PURE__ */ jsxRuntimeExports.jsx(GmailSendOnly, { provider: p.provider, style: { fontSize: 12.5, lineHeight: 1.5, margin: "0 0 10px" } }),
      soon && callable === false && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { ...QUIET_LINE, margin: "0 0 10px" }, "data-nango-not-callable": true, children: t2("integrations.accounts.notCallable") }),
      offer === "pro" && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "primary", onClick: () => openPaywall("pro_feature"), dataAttrs: { "data-integrations-get-pro": "" }, children: t2("paywall.buy") }),
      !soon && (ph?.phase === "waiting" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: () => a.flow.cancel(p.provider), children: t2("settings.accounts.cancel") }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "primary", disabled: notYet || ph?.phase === "opening", onClick: () => {
        void a.flow.connect(p.provider);
      }, children: t2("integrations.hub.use.connect") })),
      !soon && !notYet && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { ...QUIET_LINE, marginTop: 8 }, "data-integrations-via-nango": true, children: t2("integrations.accounts.viaNango") })
    ] })
  ] }) });
}
function GitHubEvents({ p, connected }) {
  const { t: t2 } = useTranslation();
  const api2 = p.inbound;
  if (!api2 || p.accounts.view !== "mac") return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: QUIET_LINE, children: noHookLine(t2, p.accounts.view) });
  if (!connected) return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: QUIET_LINE, children: t2("integrations.hub.in.off") });
  const hook = api2.hooks.find((w2) => sourceOf(w2) === "github" && !api2.isRemoved(w2.id));
  const label2 = t2("integrations.hub.in.switch");
  if (!hook) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleLine, { label: label2, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on: false, label: label2, onChange: () => {
        void api2.add(blankInboundForm("github", t2("settings.integ.github.title")), "");
      } }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: QUIET_LINE, children: t2("integrations.hub.in.off") })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleLine, { label: label2, children: /* @__PURE__ */ jsxRuntimeExports.jsx(WebhookSwitch, { api: api2, hook }) }),
    hook.enabled ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(GitHubEventBoxes, { api: api2, hook }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(WebhookWhoAnswers, { api: api2, hook, godName: p.godName }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(WebhookSetup, { api: api2, hook })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: QUIET_LINE, children: t2("integrations.hub.in.off") })
  ] });
}
function GitHubEventBoxes({ api: api2, hook }) {
  const { t: t2 } = useTranslation();
  const on = githubEventsOn(hook.events);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexWrap: "wrap", gap: "6px 14px" }, "data-github-events": true, children: GITHUB_WEBHOOK_EVENTS.map((e) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12.5, color: "var(--cth-ink-900)" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: on.includes(e), "data-github-event": e, onChange: (x) => api2.patchHook(hook.id, { events: githubEventsAfter(hook.events, e, x.target.checked) }) }),
    t2(`integrations.hub.in.${GITHUB_EVENT_WORD[e]}`)
  ] }, e)) });
}
function GitHubPane(p) {
  const { t: t2 } = useTranslation();
  const gh = githubRecords(p.records.filter((r6) => !isConnectionRecord(r6)));
  const kept2 = gh.api ?? gh.git;
  const template = p.templates.find((x) => x.idSuggestion === "github");
  const [notRemoved, setNotRemoved] = reactExports.useState(false);
  if (p.accounts.view === "macCloud") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      PaneFrame,
      {
        ...p,
        meta: p.row.line,
        activityKey: null,
        setup: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(PaneSection, { part: "in", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GitHubEvents, { p, connected: !!kept2 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(PaneSection, { part: "use", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CloudGithub, { officeId: p.accounts.acc.officeId, hasToken: !!kept2?.enabled && kept2.hasSecret, draft: p.accounts.draft, cloud: p.accounts.githubInCloud }) })
        ] })
      }
    );
  }
  const disconnect2 = async () => {
    setNotRemoved(false);
    const done = await Promise.all([gh.api, gh.git].filter((r6) => r6 !== null).map((r6) => integrationsClient.remove(r6.id).catch(() => ({ ok: false }))));
    if (done.some((r6) => !r6.ok)) setNotRemoved(true);
    p.onChanged();
  };
  const control = kept2 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: () => {
    void disconnect2();
  }, dataAttrs: { "data-github-disconnect": "" }, children: t2("integrations.hub.use.disconnect") }) : void 0;
  const hasToken = !!kept2?.enabled && !!kept2?.hasSecret;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    PaneFrame,
    {
      ...p,
      meta: p.row.line,
      control,
      activityKey: kept2 ? connItem(kept2.id) : null,
      setup: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        kept2 && p.accounts.view === "mac" && /* @__PURE__ */ jsxRuntimeExports.jsxs(WherePart, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(PlaceRow, { place: "here", line: t2("integrations.where.ghHere") }),
          p.accounts.hasOffice ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            PlaceRow,
            {
              place: "cloud",
              line: cloudPlaceLine(t2, p.accounts.cloud, t2(hasToken ? "integrations.hub.use.gh.cloudLine" : "integrations.hub.use.gh.cloudNoToken")),
              control: /* @__PURE__ */ jsxRuntimeExports.jsx(GithubCloudSwitch, { officeId: p.accounts.accCloud.officeId, hasToken, draft: p.accounts.draft, cloud: p.accounts.githubInCloud })
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(MissingOfficePlace, { cloud: p.accounts.cloud })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(PaneSection, { part: "in", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GitHubEvents, { p, connected: !!kept2 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(PaneSection, { part: "use", children: [
          notRemoved && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { ...BODY_LINE, color: "var(--cth-status-blocked)" }, "data-github-not-removed": true, children: t2("pro.conn.removeFailed") }),
          kept2 ? /* @__PURE__ */ jsxRuntimeExports.jsx(GitHubTokened, { p, record: kept2 }) : template ? /* @__PURE__ */ jsxRuntimeExports.jsx(GitHubTokenForm, { p, template }) : null
        ] })
      ] })
    }
  );
}
function GitHubTokenForm({ p, template }) {
  const { t: t2 } = useTranslation();
  const c = useConnectionDraft({ template, templates: p.templates, records: p.records, stageOnOpen: false, onSaved: () => {
    p.onChanged();
    p.onSaved(GITHUB_ITEM);
  }, onRemoved: () => void 0 });
  const fmtTest = useFmtTest();
  if (!c.draft) return null;
  const label2 = t2("integrations.hub.use.token");
  const rejected = c.typedTest?.ok === false && c.typedTest.status === 401;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-github-token": true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: BODY_LINE, children: t2("integrations.hub.use.gh.tokenOnly") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "block", fontSize: 12, color: "var(--cth-ink-500)", margin: "10px 0 3px" }, children: [
      label2,
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", autoComplete: "off", spellCheck: false, disabled: c.busy || p.foot.saving, value: c.draft.secret, "aria-label": label2, onChange: (e) => c.patch({ secret: e.target.value }), style: TOKEN_INPUT })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { ...QUIET_LINE, marginBottom: 8 }, children: t2("integrations.hub.use.gh.restart") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 10 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: c.busy || p.foot.saving || !c.canTest, onClick: () => {
        void c.testNow();
      }, dataAttrs: { "data-github-test": "" }, children: t2("integrations.hub.use.test") }),
      c.typedTest && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { role: "status", style: { fontSize: 12, color: c.typedTest.ok ? "var(--cth-status-success)" : "var(--cth-status-blocked)" }, children: fmtTest(c.typedTest) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "primary", disabled: !c.draft.secret.trim() || c.busy || rejected || p.foot.saving, onClick: () => {
      void p.foot.save();
    }, dataAttrs: { "data-github-connect": "" }, children: t2("integrations.hub.use.connect") })
  ] });
}
function GitHubTokened({ p, record: record2 }) {
  const { t: t2 } = useTranslation();
  const c = useConnectionDraft({ record: record2, templates: p.templates, records: p.records, onSaved: () => p.onChanged(), onRemoved: () => void 0 });
  const tests2 = useConnTests();
  const fmtTest = useFmtTest();
  const result = tests2[record2.id];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-github-tokened": true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: BODY_LINE, children: t2("integrations.hub.use.gh.tokened") }),
    result?.ok === false && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: KEYS_NOTE, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t2("integrations.hub.use.keyFailed", { app: p.row.name }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { ...QUIET_LINE, marginBottom: 8 }, children: t2("integrations.hub.use.gh.restart") }),
    c.draft && !c.draft.enabled && /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleLine, { label: t2("pro.conn.enabled"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on: false, onChange: (v2) => c.patch({ enabled: v2 }), label: t2("pro.conn.enabled") }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 10, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: c.busy, onClick: () => {
        void c.test(record2.id);
      }, dataAttrs: { "data-github-test": "" }, children: t2("integrations.hub.use.test") }),
      result && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: result.ok ? "var(--cth-status-success)" : "var(--cth-status-blocked)" }, children: fmtTest(result) })
    ] })
  ] });
}
function GreyedPane(p) {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    PaneFrame,
    {
      ...p,
      meta: "",
      activityKey: null,
      setup: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-office-greyed": p.greyed, style: { fontSize: 12.5, lineHeight: 1.45, color: "var(--cth-ink-900)" }, children: t2("pro.office.notYet.sentence") })
    }
  );
}
function SlackPane(p) {
  if (p.office.inOffice || p.accounts.view === "macCloud") return /* @__PURE__ */ jsxRuntimeExports.jsx(SlackElsewherePane, { ...p });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(SlackLivePane, { ...p });
}
function SlackElsewherePane(p) {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    PaneFrame,
    {
      ...p,
      meta: "",
      activityKey: null,
      setup: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "18px", color: "var(--cth-ink-500)" }, children: t2("integrations.slack.answersIn.whose") })
    }
  );
}
function SlackLivePane(p) {
  const { t: t2 } = useTranslation();
  const { live: live2 } = p;
  const { on, missing: missing2, missingIfOn, fieldName } = useSlackView(p.config, live2);
  const firstVisit = p.config.slackEnabled !== true && !p.config.slackBotToken && !live2?.answersIn;
  const meta2 = [live2?.team ? t2("integrations.screen.slack.workspace", { team: live2.team }) : "", live2?.botName ? `@${live2.botName}` : ""].filter(Boolean).join(" · ") || p.row.line;
  const setup2 = /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { open: firstVisit || on && missing2.length > 0 && !live2?.answersIn, "data-slack-setup-fold": true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { style: FOLD_HEAD, children: t2("integrations.hub.sl.setup") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: 10 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(SlackSetup, { config: p.config, live: live2, onRecheck: p.onRecheck }) })
  ] });
  const waiting2 = !on && missingIfOn.length > 0;
  const setUp2 = !!p.config.slackBotToken;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    PaneFrame,
    {
      ...p,
      meta: meta2,
      activityKey: "slack",
      setup: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        firstVisit && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginBottom: 14 }, children: setup2 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(WherePart, { boxed: false, children: /* @__PURE__ */ jsxRuntimeExports.jsx(SlackPlaces, { draft: p.accounts.draft, setUp: setUp2, gen: p.accounts.gen, cloud: p.accounts.cloud }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(PaneSection, { part: "in", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: BODY_LINE, children: t2("integrations.hub.sl.what") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ToggleLine, { label: t2("integrations.hub.sl.line"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SlackSwitch, { config: p.config, disabled: waiting2 }) }),
          waiting2 && !live2?.answersIn && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: QUIET_LINE, "data-slack-needs": true, children: t2("settings.conn.state.needs", { fields: missingIfOn.map(fieldName).join(", ") }) }),
          !firstVisit && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14 }, children: [
            !live2?.answersIn && /* @__PURE__ */ jsxRuntimeExports.jsx(SlackWhoAnswers, { config: p.config, godName: p.godName }),
            setup2
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(PaneSection, { part: "use", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: BODY_LINE, children: t2("integrations.hub.sl.useLine") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SlackPostPlaces, { config: p.config, draft: p.accounts.draft, setUp: setUp2, gen: p.accounts.gen, cloud: p.accounts.cloud })
        ] })
      ] })
    }
  );
}
function WebhookPane(p) {
  const { t: t2 } = useTranslation();
  const api2 = p.inbound;
  if (!api2) return /* @__PURE__ */ jsxRuntimeExports.jsx(GreyedPane, { ...p, greyed: "inbound" });
  const w2 = api2.hooks.find((x) => x.id === p.id);
  if (!w2) return null;
  const saved = api2.stored.some((x) => x.id === w2.id);
  const meta2 = [t2(`settings.integ.sourceName.${sourceOf(w2)}`), w2.description ?? ""].filter(Boolean).join(" · ");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    PaneFrame,
    {
      ...p,
      meta: meta2,
      control: /* @__PURE__ */ jsxRuntimeExports.jsx(WebhookSwitch, { api: api2, hook: w2 }),
      setup: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        p.accounts.view === "mac" && /* @__PURE__ */ jsxRuntimeExports.jsx(HookWhere, { ...p, hook: w2, value: "here" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(PaneSection, { part: "in", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(WebhookWhoAnswers, { api: api2, hook: w2, godName: p.godName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(WebhookSetup, { api: api2, hook: w2 })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(PaneSection, { part: "use", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: QUIET_LINE, children: t2("integrations.hub.use.noAct") }) })
      ] }),
      activityKey: saved ? webhookItem(w2.id) : null
    }
  );
}
function OfficeHookPane(p) {
  const { t: t2 } = useTranslation();
  const api2 = p.officeHooks;
  const w2 = api2.hooks.find((x) => x.id === p.id);
  if (!w2) return null;
  const meta2 = [t2(`settings.integ.sourceName.${sourceOf(w2)}`), w2.description ?? ""].filter(Boolean).join(" · ");
  const control = !p.hookMove.moving(w2.id) && api2.available ? /* @__PURE__ */ jsxRuntimeExports.jsx(DeleteControl, { gone: api2.isRemoved(w2.id), name: w2.name, onDelete: () => api2.remove(w2.id), onUndo: () => api2.undoRemove(w2.id) }) : void 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    PaneFrame,
    {
      ...p,
      meta: meta2,
      control,
      setup: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(HookWhere, { ...p, hook: w2, value: "cloud" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(PaneSection, { part: "in", children: /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeWebhookPane, { api: p.officeHooks, hook: w2, agents: p.accounts.accCloud.agents }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(PaneSection, { part: "use", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: QUIET_LINE, children: t2("integrations.hub.use.noAct") }) })
      ] }),
      activityKey: null
    }
  );
}
function HookWhere({ hook: w2, value, hookMove, accounts }) {
  const { t: t2 } = useTranslation();
  const setUp2 = useCloudSetUp();
  const away = accounts.hasOffice && accounts.cloud.reach === "away" ? t2("integrations.where.away") : void 0;
  const notSetUp = !accounts.hasOffice && accounts.cloud.place === "notSetUp" ? { press: setUp2.press, busy: setUp2.busy } : void 0;
  const moving = hookMove.moving(w2.id);
  const locked = !moving && hookMove.busy;
  const line2 = moving ? t2(value === "cloud" ? "integrations.officeHooks.move.toCloud" : "integrations.officeHooks.move.toHere") : locked ? t2("integrations.officeHooks.move.busy") : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(WherePart, { boxed: false, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      LandsIn,
      {
        value,
        onChange: (next) => {
          if (next !== value) void hookMove.to(w2, next);
        },
        hasOffice: accounts.hasOffice,
        cloudAllowed: cloudLandsInAllowed(sourceOf(w2)),
        onRent: null,
        locked,
        away,
        notSetUp,
        teamInactive: !accounts.hasOffice && accounts.cloud.place === "teamInactive"
      }
    ),
    line2 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { ...QUIET_LINE, marginTop: 8 }, "data-hook-move": moving ? value : "busy", children: line2 }),
    setUp2.sheet
  ] });
}
const HOOK_MOVE_TASK = "hookMove:";
const hookMoveTaskId = (id) => `${HOOK_MOVE_TASK}${id}`;
function useHookMove(draft, inbound, office2, officeId, select) {
  const { t: t2 } = useTranslation();
  const here = reactExports.useRef(inbound);
  here.current = inbound;
  const there = reactExports.useRef(office2);
  there.current = office2;
  const minting = reactExports.useRef(false);
  const moving = (id) => draft.hasTask(hookMoveTaskId(id));
  const busy = draft.hasTask(WEBHOOKS_TASK) || officeId !== null && draft.hasTask(officeHooksTaskId(officeId));
  const to = async (w2, place) => {
    if (!inbound || officeId === null || !office2.available) return;
    const name2 = w2.name || t2(`settings.integ.sourceName.${sourceOf(w2)}`);
    if (moving(w2.id)) {
      draft.setTask(hookMoveTaskId(w2.id), null);
      inbound.reload();
      office2.reload();
      select(place === "here" ? webhookItem(w2.id) : officeHookItem(w2.id));
      return;
    }
    if (busy || minting.current) return;
    if (place === "cloud" && !cloudLandsInAllowed(sourceOf(w2))) return;
    const officeTask = officeHooksTaskId(officeId);
    minting.current = true;
    const secret = await generateWebhookSecret().finally(() => {
      minting.current = false;
    });
    if (place === "cloud") {
      if (!office2.add(moveToOffice(w2, secret))) return;
      draft.setTask(hookMoveTaskId(w2.id), async () => {
        if (draft.hasTask(officeTask)) {
          here.current?.undoRemove(w2.id);
          throw new Error(t2("integrations.officeHooks.move.keptHere", { name: name2 }));
        }
        if (!here.current?.isRemoved(w2.id)) here.current?.removeHook(w2.id);
      });
      inbound.removeHook(w2.id);
      select(officeHookItem(w2.id));
    } else {
      inbound.addRow(moveToLocal(w2, secret));
      draft.setTask(hookMoveTaskId(w2.id), async () => {
        if (draft.hasTask(WEBHOOKS_TASK)) {
          there.current.undoRemove(w2.id);
          throw new Error(t2("integrations.officeHooks.move.keptCloud", { name: name2 }));
        }
        if (!there.current.isRemoved(w2.id)) there.current.remove(w2.id);
      });
      office2.remove(w2.id);
      select(webhookItem(w2.id));
    }
  };
  return { busy, moving, to };
}
function ConnPane(p) {
  const { t: t2 } = useTranslation();
  const record2 = p.id ? p.records.find((r6) => r6.id === p.id) : void 0;
  const template = p.templateId ? p.templates.find((x) => x.idSuggestion === p.templateId) : void 0;
  const c = useConnectionDraft({
    record: record2,
    template,
    templates: p.templates,
    records: p.records,
    stageOnOpen: false,
    onSaved: (id) => p.onSaved(connItem(id)),
    onRemoved: () => p.onGone()
  });
  const tests2 = useConnTests();
  if (!c.draft) return null;
  const control = /* @__PURE__ */ jsxRuntimeExports.jsx(OnWord, { on: c.draft.enabled, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on: c.draft.enabled, onChange: (v2) => c.patch({ enabled: v2 }), label: t2("pro.conn.enabled") }) });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    PaneFrame,
    {
      ...p,
      meta: p.row.line,
      control: record2 ? control : void 0,
      activityKey: record2 ? connItem(record2.id) : null,
      setup: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        record2 && p.accounts.view === "mac" && /* @__PURE__ */ jsxRuntimeExports.jsxs(WherePart, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(PlaceRow, { place: "here", line: t2(c.draft.enabled ? "integrations.where.connHere" : "integrations.where.hereOff") }),
          p.accounts.hasOffice ? /* @__PURE__ */ jsxRuntimeExports.jsx(NotYetPlace, { place: "cloud", line: t2("integrations.where.connNotYet") }) : /* @__PURE__ */ jsxRuntimeExports.jsx(MissingOfficePlace, { cloud: p.accounts.cloud })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(PaneSection, { part: "in", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EventsPart, { p }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(PaneSection, { part: "use", children: [
          record2 && tests2[record2.id]?.ok === false && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: KEYS_NOTE, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t2("integrations.hub.use.keyFailed", { app: p.row.name }) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ConnectionSetup, { c, health: p.health }),
          !record2 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: 10 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "primary", disabled: !p.foot.dirty || p.foot.saving, onClick: () => {
            void p.foot.save();
          }, dataAttrs: { "data-conn-connect": "" }, children: t2("integrations.hub.use.connect") }) })
        ] })
      ] })
    }
  );
}
function OfficeKeyPane(p) {
  const { t: t2 } = useTranslation();
  const a = p.accounts;
  const k2 = OFFICE_ONLY_KEYS.find((x) => x.envVar === p.name);
  if (!k2) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    PaneFrame,
    {
      ...p,
      meta: k2.envVar,
      activityKey: null,
      setup: /* @__PURE__ */ jsxRuntimeExports.jsxs(WherePart, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(NotYetPlace, { place: "here", line: t2("integrations.where.officeKey.here") }),
        !a.hasOffice ? /* @__PURE__ */ jsxRuntimeExports.jsx(MissingOfficePlace, { cloud: a.cloud }) : officeKeysReady() ? /* @__PURE__ */ jsxRuntimeExports.jsx(PlaceRow, { place: "cloud", line: cloudPlaceLine(t2, a.cloud, t2("integrations.where.officeKey.cloudLine")), children: /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeOnlyKey, { name: k2.envVar, label: k2.label, officeId: a.accCloud.officeId, draft: a.draft, cloud: a.providersInCloud }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(NotYetPlace, { place: "cloud", line: t2("integrations.where.keyNotYet") })
      ] })
    }
  );
}
function KeyPane(p) {
  const { t: t2 } = useTranslation();
  const a = p.accounts;
  const mac2 = a.view === "mac";
  const b = PROVIDER_KEY_BACKENDS.find((x) => x.envVar === p.name);
  if (b) {
    const where2 = mac2 && p.hasKey[b.id] === true && /* @__PURE__ */ jsxRuntimeExports.jsxs(WherePart, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PlaceRow, { place: "here", line: t2("integrations.where.keyHere") }),
      !a.hasOffice ? /* @__PURE__ */ jsxRuntimeExports.jsx(MissingOfficePlace, { cloud: a.cloud }) : providerKeysInCloudReady() ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        PlaceRow,
        {
          place: "cloud",
          line: cloudPlaceLine(t2, a.cloud, t2("integrations.where.keyCloud")),
          control: /* @__PURE__ */ jsxRuntimeExports.jsx(ProviderKeyCloudSwitch, { backend: b.id, envVar: b.envVar, label: b.label, officeId: a.accCloud.officeId, hasKey: true, draft: a.draft, cloud: a.providersInCloud })
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(NotYetPlace, { place: "cloud", line: t2("integrations.where.keyNotYet") })
    ] });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      PaneFrame,
      {
        ...p,
        meta: b.envVar,
        setup: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          where2,
          /* @__PURE__ */ jsxRuntimeExports.jsx(ProviderKeySetup, { backend: b.id, hasKey: p.hasKey[b.id] === true, onSettled: (has) => p.onKeySettled(b.id, has) })
        ] }),
        activityKey: secretItem(b.envVar)
      }
    );
  }
  if (!p.secrets.includes(p.name)) return null;
  const where = mac2 && /* @__PURE__ */ jsxRuntimeExports.jsxs(WherePart, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PlaceRow, { place: "here", line: t2("integrations.where.secretHere") }),
    a.hasOffice ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      PlaceRow,
      {
        place: "cloud",
        line: cloudPlaceLine(t2, a.cloud, secretCloudLine(p.name, a.keysInCloud, t2)),
        control: /* @__PURE__ */ jsxRuntimeExports.jsx(SecretCloudSwitch, { name: p.name, officeId: a.accCloud.officeId, draft: a.draft, cloud: a.keysInCloud })
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(MissingOfficePlace, { cloud: a.cloud })
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    PaneFrame,
    {
      ...p,
      meta: p.row.line,
      back: { label: t2("integrations.screen.keysPage.back"), onClick: () => p.onPick(KEYS_ITEM) },
      setup: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        where,
        /* @__PURE__ */ jsxRuntimeExports.jsx(CustomSecretSetup, { name: p.name, connections: p.records.map((r6) => ({ id: r6.id, label: r6.label })), health: p.health, onSettled: () => void 0 })
      ] }),
      activityKey: secretItem(p.name)
    }
  );
}
function NewSecretPane(p) {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    PaneFrame,
    {
      ...p,
      meta: t2("integrations.screen.line.customSecret"),
      back: { label: t2("integrations.screen.keysPage.back"), onClick: () => p.onPick(KEYS_ITEM) },
      setup: /* @__PURE__ */ jsxRuntimeExports.jsx(AddSecretSetup, { taken: p.secrets, onAdded: (name2) => p.onSaved(secretItem(name2)) }),
      activityKey: null
    }
  );
}
function OnWord({ on, children }) {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 8 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12.5, fontWeight: 500, color: "var(--cth-ink-700)" }, children: on ? t2("integrations.screen.on") : t2("integrations.screen.off") }),
    children
  ] });
}
function PaneFrame({ row: row2, foot, narrow, meta: meta2, control, setup: setup2, activityKey, back, office: office2 }) {
  const { t: t2 } = useTranslation();
  const side = narrow ? 18 : 24;
  const { dirty, saving, note: note2, save, discard } = foot;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    back && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: back.onClick, "data-integrations-back": true, style: {
      alignSelf: "flex-start",
      display: "inline-flex",
      alignItems: "center",
      gap: 4,
      margin: `12px ${side - 6}px -6px`,
      padding: "3px 6px",
      border: "none",
      borderRadius: 6,
      background: "transparent",
      color: "var(--cth-ink-500)",
      font: "inherit",
      fontSize: 12,
      fontWeight: 500,
      cursor: "pointer"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "chevronLeft", size: 12 }),
      back.label
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { style: { flexShrink: 0, display: "flex", alignItems: "center", gap: 14, padding: `16px ${side}px 12px`, boxShadow: "inset 0 -1px 0 var(--cth-ink-300)" }, "data-integrations-head": true, children: [
      row2.letter || row2.src ? /* @__PURE__ */ jsxRuntimeExports.jsx(LetterTile, { letter: row2.letter ?? tileLetter(row2.name), src: row2.src, size: 44, title: row2.name }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ServiceLogo, { id: row2.logo, size: 44, title: row2.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minWidth: 0 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", minWidth: 0 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { style: { margin: 0, fontSize: 18, lineHeight: "24px", fontWeight: 600, letterSpacing: "var(--cth-track-row)", fontFamily: row2.mono ? "var(--cth-font-mono)" : void 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", minWidth: 0 }, children: row2.name }),
          (row2.chip || row2.place) && /* @__PURE__ */ jsxRuntimeExports.jsx(RowChip, { row: row2 })
        ] }),
        meta2 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: "3px 0 0", fontSize: 12.5, lineHeight: "18px", color: "var(--cth-ink-500)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: meta2 })
      ] }),
      control && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flexShrink: 0, display: "flex", alignItems: "center" }, "data-integrations-switch": true, children: control })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cth-scroll-hidden", style: { flex: 1, minHeight: 0, overflowY: "auto", padding: `16px ${side}px 20px` }, "data-integrations-page": true, children: [
      setup2,
      activityKey !== null && !office2.inOffice && /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { "data-integrations-activity": true, style: FOLD_PART, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("summary", { style: FOLD_HEAD, children: t2("integrations.hub.sec.activity") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: 10 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(IntegrationActivity, { activityKey }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { style: { flexShrink: 0, display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", padding: `12px ${side}px`, background: "var(--cth-cream-50)", boxShadow: "inset 0 1px 0 var(--cth-ink-300)" }, "data-integrations-foot": dirty ? "dirty" : "clean", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { flex: 1, minWidth: 160, margin: 0, fontSize: 12.5, lineHeight: "18px", display: "flex", alignItems: "center", gap: 8, color: dirty ? "var(--cth-ink-900)" : "var(--cth-ink-500)" }, children: [
        dirty && !note2?.bad && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, style: { flex: "none", width: 8, height: 8, borderRadius: "50%", background: "var(--cth-status-waiting)" } }),
        note2 && (note2.bad || !dirty) ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: note2.bad ? "var(--cth-status-blocked)" : "var(--cth-status-success)" }, "data-save-note": note2.bad ? "bad" : "ok", children: note2.text }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: dirty ? t2("pro.saveBar.unsaved") : t2("integrations.screen.foot.idle") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { onClick: discard, disabled: !dirty || saving, dataAttrs: { "data-discard": "" }, children: t2("pro.saveBar.discard") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "primary", onClick: () => {
        void save();
      }, disabled: !dirty || saving, dataAttrs: { "data-save": "" }, children: saving ? t2("pro.saveBar.saving") : t2("pro.saveBar.save") })
    ] })
  ] });
}
function AddHookSheet({ onClose, onWebhook }) {
  const { t: t2 } = useTranslation();
  const sources = ["github", "linear", "telegram", "custom"];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Sheet, { onClose, width: 560, zIndex: 1200, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, padding: "14px 18px", boxShadow: "inset 0 -1px 0 var(--cth-ink-300)" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { style: { flex: 1, margin: 0, fontSize: 15, fontWeight: 600, color: "var(--cth-ink-900)" }, children: t2("integrations.hub.list.addHook") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CloseX, { onClick: onClose, title: t2("common.close") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(210px, 100%), 1fr))", gap: 8, padding: 18 }, "data-add-sheet": true, children: sources.map((x) => {
      const name2 = t2(`settings.integ.sourceName.${x}`);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => onWebhook(x), "data-add-pick": `webhook:${x}`, style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 12px",
        minWidth: 0,
        textAlign: "start",
        cursor: "pointer",
        font: "inherit",
        border: "1px solid var(--cth-ink-300)",
        borderRadius: 10,
        background: "var(--cth-cream-100)",
        color: "var(--cth-ink-900)"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ServiceLogo, { id: x === "custom" ? "webhook" : logoIdFor({ kind: "webhook", templateId: x }), size: 28, title: name2 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: name2 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 11.5, color: "var(--cth-ink-500)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: t2(`integrations.screen.addSheet.webhook.${x}`) })
        ] })
      ] }, x);
    }) })
  ] });
}

export default IntegrationsScreen;
