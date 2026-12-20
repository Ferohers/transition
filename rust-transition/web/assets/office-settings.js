import { isLeonardoUrl, leonardoPreset, createMcpRegistration, oauthDraft, oauthChanges, registrationMode } from "../src/mcp-oauth.js";
import { resetQuotaPosition } from "../src/home-quota.js";
import {
  t as useTranslation,
  n as reactExports,
  l as jsxRuntimeExports,
  p as setLanguage,
  O as OFFERED_LANGUAGES
} from "./index-ChdtDDPz.js";
import {
  d_ as useAppSkin,
  n as Card$3,
  o as Chip$2,
  e as Btn,
  aA as ProIcon,
  d as BooCopied,
  eb as useStore,
  cH as officeThemeForHive,
  ap as OFFICE_WINDOW,
  ct as normalizeSeason,
  c8 as isPackTheme,
  c6 as isOwnBuiltInTheme,
  aG as SEASONS,
  ad as LanternMark,
  aZ as Switch,
  bX as inputStyle$3,
  aR as SelectBox,
  aC as Rattled,
  N as Field$1,
  dT as textareaStyle$2,
  aj as Notice$3,
  d6 as proToast,
  bW as inferAgentProvider,
  aw as Panel,
  p as CloseX,
  aP as SectionH,
  aE as Row$4,
  a as Bar$1,
  aT as Sheet
} from "./ui-CyUfM8WT.js";
import {
  d as bundledOwnCover
} from "./themeCatalog-CVKmJPh3.js";
import {
  normalizeResponseStyle,
  RESPONSE_STYLE_MAX,
  isDefaultStyle,
  DEFAULT_RESPONSE_STYLE
} from "../src/receiver-routing.js";
import {
  createBrandKitSection
} from "../src/brand-kit.js";
import {
  createTempManagementSection
} from "../src/temp-management.js";
import {
  createAgentBrowserSection
} from "../src/agent-browser-settings.js";
import {
  o as officeNameKey
} from "./global-DYy7uepk.js";
import {
  PRO_HOME
} from "../src/pro-screens.js";
import {
  useTeamsMode,
  useFreeAccount,
  useSoloLicense,
  useSwitchingToTeams,
  soloOrSwitching,
  freeAdmits,
  proGateAdmits,
  useFunnelPingWhen,
  useOrg,
  isInOrg,
  navFor,
  useStanding,
  freeDoor,
  DEFAULT_HERO,
  FreeAllowanceLine,
  openSwitchToTeams,
  PLANS_URL,
  DISCORD_URL,
  GITHUB_REPO_URL,
  row$1,
  officeSettingsText,
  btn$1,
  settingsChrome,
  useWindowOffice,
  head,
  useSettingsDraft,
  lastSegment,
  useConfigValue,
  brandLogoDataUrl,
  sanitizeBrandSvg,
  Trans,
  lastRenderer,
  webglRendererName,
  ProviderLogo,
  OSS_BLOG_LINKS,
  Line$2,
  isDownloadId,
  MOONSHINE_MB,
  DOWNLOADABLE_MODELS,
  isDownloadableModel,
  saveGroqKey,
  isComposingKey,
  cleanCustomWords,
  useTranscribeShared,
  sizeLabel,
  useCloudEnable,
  refreshCloudEnable,
  ltrAmount,
  fmtMoney$1,
  currentPlan,
  monthlyPrices,
  maxDisplayPrices,
  LIST_PRICES,
  memoryLabel,
  endingTerm,
  CollapsibleSection,
  CLOUD_OS,
  errText$1,
  groupPassword,
  formatBytesShort,
  refreshModelCatalog,
  useModelCatalogVersion,
  agentModels,
  knowCloudEnable,
  createSettingsDraft,
  useIntegrityIssues,
  cloudOfficeSettingsEnd,
  isArabicTerminalEnabled,
  isArabicTerminalFollowingLanguage,
  resolveTaskHygiene,
  TASK_HYGIENE_KEYS,
  officeSavePatch,
  voiceController,
  guardedLeave,
  officeGreyedSettings,
  officePieceDraw,
  editFor,
  keyTaskId$1,
  keyTask,
  SettingsFrameProvider,
  ProjectThemeRows,
  InfoTip,
  setArabicTerminalEnabled,
  notifyArabicTerminalChangeAll,
  TASK_HYGIENE_DEFAULTS,
  ShareFileButton,
  IntegrationsScreen,
  VoiceInputSettings,
  VoiceShortcutSettings,
  REALTIME_MODEL,
  whenShort,
  WorktreesPanel,
  hiveFolderName,
  Note$7,
  ErrorLine,
  usePaneNav,
  SharingChip,
  AppChromeSlot,
  ProConnectionChip,
  LimitsChip
} from "./index--nBMM_aP.js";

function SettingsHeroCard() {
  const { t: t2 } = useTranslation();
  const skin = useAppSkin();
  const teamsMode = useTeamsMode();
  const { free } = useFreeAccount();
  const { license } = useSoloLicense();
  const switching = useSwitchingToTeams();
  const freeUser = skin !== "professional" && soloOrSwitching(teamsMode, switching) && freeAdmits(free) && !proGateAdmits(teamsMode, license);
  useFunnelPingWhen(freeUser, { event: "paywall_shown", plan: "pro", trigger: "manual" });
  const org = useOrg();
  const signedIn = freeAdmits(free) || license !== null || isInOrg(teamsMode);
  const email2 = org?.you?.email || free?.email || null;
  const offerTeams = navFor(useStanding()).offerTeams;
  const [signOutArmed, setSignOutArmed] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!signOutArmed) return;
    const id = window.setTimeout(() => setSignOutArmed(false), 6e3);
    return () => window.clearTimeout(id);
  }, [signOutArmed]);
  const signOut = () => {
    if (!signOutArmed) {
      setSignOutArmed(true);
      return;
    }
    void freeDoor.signOut();
  };
  const [version2, setVersion] = reactExports.useState(null);
  const [hero, setHero] = reactExports.useState(DEFAULT_HERO);
  reactExports.useEffect(() => {
    let alive = true;
    window.cth.appInfo().then((i8) => {
      if (alive) setVersion(i8.version);
    }).catch(() => {
    });
    window.cth.heroPayload().then((r6) => {
      if (alive) setHero(r6.hero);
    }).catch(() => {
    });
    return () => {
      alive = false;
    };
  }, []);
  const showReleaseNotes = () => {
    window.dispatchEvent(new CustomEvent("cth:show-release-notes"));
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card$3, { style: { padding: 16, gap: 12 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 15, fontWeight: 600, lineHeight: "20px" }, children: "Munder Difflin" }),
      version2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontFamily: "var(--cth-font-mono)", fontSize: 12.5, color: "var(--cth-ink-700)" }, children: [
        "v",
        version2
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "muted", children: hero.plan.label })
    ] }),
    signedIn && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-account-row": true, style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { flex: 1, minWidth: 0, fontSize: 12.5, color: "var(--cth-ink-700)", lineHeight: "18px", overflowWrap: "anywhere" }, children: [
        email2 ? t2("settingsHero.account.signedInAs", { email: email2 }) : t2("settingsHero.account.signedIn"),
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FreeAllowanceLine, { free })
      ] }),
      offerTeams && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: openSwitchToTeams, children: t2("pro.menu.switchToTeams") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: signOut, children: signOutArmed ? t2("pro.menu.signOutConfirm") : t2("pro.menu.signOut") })
    ] }),
    freeUser && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 10, padding: 12, border: "1px solid var(--cth-ink-300)", borderRadius: 8, background: "var(--cth-cream-100)" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, fontWeight: 600, lineHeight: "18px" }, children: t2("settingsHero.plans.title") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "flex-start" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "outline", children: "PRO" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12.5, color: "var(--cth-ink-700)", lineHeight: "18px" }, children: t2("settingsHero.plans.pro") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "flex-start" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "outline", children: "TEAMS" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12.5, color: "var(--cth-ink-700)", lineHeight: "18px" }, children: t2("settingsHero.plans.teams") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Btn, { kind: "primary", size: "sm", onClick: () => void window.cth.openExternal(PLANS_URL), children: [
        t2("settingsHero.plans.cta"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "external", size: 11 })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Btn, { size: "sm", onClick: showReleaseNotes, title: t2("settingsHero.whatsNewTitle"), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "sparkle" }),
        " ",
        t2("settingsHero.whatsNew")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Btn, { size: "sm", onClick: () => void window.cth.openExternal(DISCORD_URL), children: [
        t2("settingsHero.joinDiscord"),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "external", size: 11 })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "ghost", size: "sm", onClick: () => void window.cth.openExternal(`${GITHUB_REPO_URL}/issues/new`), children: t2("settingsHero.reportProblem") })
    ] })
  ] });
}
function versionNotice(tool2) {
  if (!tool2.found || !tool2.version || !tool2.pinnedVersion || tool2.version === tool2.pinnedVersion) return null;
  return { installed: tool2.version, pinned: tool2.pinnedVersion, command: tool2.switchCommand ?? tool2.installCommand };
}
function setupPrompt(missing2) {
  if (missing2.length === 0) return "";
  const lines = missing2.map((t2) => {
    const cmd2 = t2.installCommand ? `
  install: ${t2.installCommand}` : "";
    const note2 = t2.note ? `
  note: ${t2.note}` : "";
    return `- ${t2.label} (${t2.id})${cmd2}${note2}`;
  });
  return [
    "Set up my missing local tooling. These are the tools this harness uses that are not installed on this machine:",
    "",
    ...lines,
    "",
    "For each one: run the install command in your own terminal, then VERIFY it actually resolves",
    "(`which <bin>`, or `where <bin>` on Windows) before moving on — do not assume an installer that",
    "printed no error succeeded. Install uv BEFORE mempalace; mempalace is installed BY uv and will",
    "fail outright without it.",
    "",
    "If a command needs my password or a decision only I can make, stop and ask me rather than",
    "guessing or working around it. When you are done, report one line per tool: installed, already",
    "present, or failed with the reason."
  ].join("\n");
}
function ToolVersionNotice({ tool: tool2 }) {
  const { t: t2 } = useTranslation();
  const [copied, setCopied] = reactExports.useState(false);
  const notice = versionNotice(tool2);
  if (!notice) return null;
  const copy2 = () => {
    void navigator.clipboard.writeText(notice.command).then(
      () => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1200);
      },
      () => {
      }
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-testid": "tool-version-notice",
      style: {
        padding: "6px 8px",
        display: "flex",
        flexDirection: "column",
        gap: 6,
        background: "var(--cth-status-waiting-tint, var(--cth-cream-100))",
        boxShadow: "inset 0 0 0 1px var(--cth-status-waiting)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 12, lineHeight: 1.5, color: "var(--cth-ink-900)" }, children: t2("setupPanel.versionNotice", { installed: notice.installed, pinned: notice.pinned }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6, alignItems: "stretch" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("code", { style: {
            flex: 1,
            minWidth: 0,
            fontFamily: "var(--cth-font-mono)",
            fontSize: 11,
            padding: "4px 6px",
            background: "var(--cth-cream-100)",
            boxShadow: "inset 0 0 0 1px var(--cth-ink-300)",
            color: "var(--cth-ink-900)",
            overflowX: "auto",
            whiteSpace: "pre"
          }, children: notice.command }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: copy2,
              style: {
                flexShrink: 0,
                fontFamily: "var(--cth-font-ui)",
                fontSize: 11,
                padding: "0 8px",
                background: "var(--cth-cream-200)",
                boxShadow: "inset 0 0 0 1px var(--cth-ink-300)",
                border: "none",
                cursor: "pointer",
                color: "var(--cth-ink-900)",
                position: "relative",
                isolation: "isolate"
              },
              children: [
                copied ? t2("common.copy") + " ✓" : t2("common.copy"),
                copied && /* @__PURE__ */ jsxRuntimeExports.jsx(BooCopied, {})
              ]
            }
          )
        ] })
      ]
    }
  );
}
const SECTIONS = [
  { kind: "prerequisite", titleKey: "setupPanel.sections.prerequisites.title", blurbKey: "setupPanel.sections.prerequisites.blurb" },
  { kind: "memory", titleKey: "setupPanel.sections.memory.title", blurbKey: "setupPanel.sections.memory.blurb" },
  { kind: "engine", titleKey: "setupPanel.sections.engine.title", blurbKey: "setupPanel.sections.engine.blurb" }
];
function StatusChip({ tool: tool2 }) {
  const { t: t2 } = useTranslation();
  const ready2 = tool2.found;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
    fontFamily: "var(--cth-font-display)",
    fontSize: 9,
    letterSpacing: 0.5,
    padding: "2px 6px",
    flexShrink: 0,
    whiteSpace: "nowrap",
    background: ready2 ? "var(--cth-mint-light)" : "var(--cth-cream-200)",
    boxShadow: `inset 0 0 0 1px ${ready2 ? "var(--cth-mint)" : "var(--cth-ink-300)"}`,
    color: "var(--cth-ink-900)"
  }, children: ready2 ? t2("setupPanel.statusReady") : tool2.essential ? t2("setupPanel.statusMissing") : t2("setupPanel.statusNotSetUp") });
}
function ToolRow$1({ tool: tool2 }) {
  const { t: t2 } = useTranslation();
  const [copied, setCopied] = reactExports.useState(false);
  const copy2 = () => {
    void navigator.clipboard.writeText(tool2.installCommand).then(
      () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
      },
      () => {
      }
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: {
    padding: 10,
    display: "flex",
    flexDirection: "column",
    gap: 6,
    background: "var(--cth-paper-100)",
    boxShadow: "inset 0 0 0 1px var(--cth-ink-300)"
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontFamily: "var(--cth-font-display)", fontSize: 11, flex: 1, minWidth: 0 }, children: tool2.label.toUpperCase() }),
      tool2.essential && !tool2.found && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 10, color: "var(--cth-ink-500)", flexShrink: 0 }, children: t2("setupPanel.recommended") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(StatusChip, { tool: tool2 })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 12, color: "var(--cth-ink-700)", lineHeight: 1.5 }, children: tool2.why }),
    tool2.found && tool2.path && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: {
      fontFamily: "var(--cth-font-mono)",
      fontSize: 11,
      color: "var(--cth-ink-500)",
      wordBreak: "break-all"
    }, children: [
      tool2.path,
      tool2.detail ? ` · ${tool2.detail}` : ""
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ToolVersionNotice, { tool: tool2 }),
    !tool2.found && tool2.installCommand && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6, alignItems: "stretch" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("code", { style: {
        flex: 1,
        minWidth: 0,
        fontFamily: "var(--cth-font-mono)",
        fontSize: 11,
        padding: "4px 6px",
        background: "var(--cth-cream-100)",
        boxShadow: "inset 0 0 0 1px var(--cth-ink-300)",
        color: "var(--cth-ink-900)",
        overflowX: "auto",
        whiteSpace: "pre"
      }, children: tool2.installCommand }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          onClick: copy2,
          style: {
            flexShrink: 0,
            fontFamily: "var(--cth-font-ui)",
            fontSize: 11,
            padding: "0 8px",
            background: "var(--cth-cream-200)",
            boxShadow: "inset 0 0 0 1px var(--cth-ink-300)",
            border: "none",
            cursor: "pointer",
            color: "var(--cth-ink-900)",
            position: "relative",
            isolation: "isolate"
          },
          children: [
            copied ? t2("common.copy") + " ✓" : t2("common.copy"),
            copied && /* @__PURE__ */ jsxRuntimeExports.jsx(BooCopied, {})
          ]
        }
      )
    ] }),
    (tool2.note || tool2.docsUrl) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 11, color: "var(--cth-ink-500)", display: "flex", gap: 8, flexWrap: "wrap" }, children: [
      tool2.note && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: tool2.note }),
      tool2.docsUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: tool2.docsUrl,
          onClick: (e) => {
            e.preventDefault();
            void window.cth.openExternal(tool2.docsUrl);
          },
          style: { color: "var(--cth-ink-700)" },
          children: t2("setupPanel.docs")
        }
      )
    ] })
  ] });
}
const officeSettingsActions = { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 };
const activeSignInPhases = ["starting", "approval", "verifying", "cancelling"];

function AntigravitySettingsSection({ draft, configured }) {
  const api = window.cth;
  const [id, setId] = reactExports.useState(() => window.sessionStorage.getItem("md-agy-sign-in"));
  const [attempt, setAttempt] = reactExports.useState(null);
  const [code, setCode] = reactExports.useState("");
  const [pending, setPending] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const [effectiveModel, setEffectiveModel] = reactExports.useState(void 0);
  const [account, setAccount] = reactExports.useState(null);
  const [imageStatus, setImageStatus] = reactExports.useState(null);
  const phase = attempt?.phase;
  const active = !!id && (!phase || activeSignInPhases.includes(phase));
  reactExports.useEffect(() => {
    if (active) return;
    let cancelled = false;
    void api.antigravityEffectiveModel().catch(() => null).then((runtime) => {
      if (!cancelled) setEffectiveModel(runtime);
    });
    return () => { cancelled = true; };
  }, [api, active, configured]);
  reactExports.useEffect(() => {
    if (active) return;
    let cancelled = false;
    void api.antigravityAccount().catch(() => null).then((profile) => {
      if (!cancelled) setAccount(profile?.email ?? null);
    });
    return () => { cancelled = true; };
  }, [api, active]);
  reactExports.useEffect(() => {
    let cancelled = false;
    const refresh = () => void api.antigravityImageStatus().catch(() => null).then((status) => {
      if (!cancelled) setImageStatus(status);
    });
    refresh();
    const timer = setInterval(refresh, 15000);
    return () => { cancelled = true; clearInterval(timer); };
  }, [api]);
  const imageOutcome = {
    exported: "Verified export",
    limited: "Limit reported by AGY",
    generationFailed: "Generation failed",
    exportFailed: "Generation finished, export failed"
  }[imageStatus?.outcome];
  const messages = {
    starting: "Starting Antigravity CLI…",
    verifying: "Checking sign-in with Antigravity CLI…",
    connected: "Antigravity is connected. Open Limits and refresh to read your Google quotas.",
    unverified: "Antigravity saved the sign-in. The model list could not be verified.",
    expired: "The sign-in expired. Start again to get a fresh link.",
    failedToStart: "Antigravity CLI could not start sign-in. Check the installation in Capabilities.",
    failed: "Antigravity did not accept the code. Start again and use the latest approval link.",
    cancelled: "Sign-in cancelled.",
    cancelling: "Cancelling sign-in…"
  };
  reactExports.useEffect(() => {
    if (!active) return;
    let stopped = false;
    let timer;
    const refresh = async () => {
      const result = await api.antigravitySignInStatus(id).catch(() => null);
      if (stopped) return;
      if (result) setAttempt(result);
      if (result && !activeSignInPhases.includes(result.phase)) {
        window.sessionStorage.removeItem("md-agy-sign-in");
      } else {
        timer = window.setTimeout(refresh, 1000);
      }
    };
    void refresh();
    return () => { stopped = true; window.clearTimeout(timer); };
  }, [active, id]);
  const start = async () => {
    setPending(true);
    setError("");
    const result = await api.antigravitySignInStart().catch(() => null);
    setPending(false);
    if (!result?.id) {
      setError(result?.error || "Could not start Antigravity sign-in.");
      return;
    }
    window.sessionStorage.setItem("md-agy-sign-in", result.id);
    setAttempt(result);
    setId(result.id);
  };
  const submit = async (event) => {
    event.preventDefault();
    if (!code.trim() || pending) return;
    setPending(true);
    setError("");
    const result = await api.antigravitySignInSubmit(id, code).catch(() => null);
    setCode("");
    setPending(false);
    if (!result || result.phase === "invalidCode") {
      setError(result ? "Paste the complete code or return URL on one line." : "Could not send the code. Try again.");
      return;
    }
    setAttempt(result);
  };
  const cancel = async () => {
    setCode("");
    setError("");
    setPending(true);
    const result = await api.antigravitySignInCancel(id).catch(() => null);
    setPending(false);
    if (result) setAttempt(result);
    else setError("Could not cancel sign-in. Try again.");
  };
  const support = effectiveModel?.effortSupport;
  return jsxRuntimeExports.jsxs("div", { "data-antigravity-settings": true, style: { display: "flex", flexDirection: "column", gap: 6, minWidth: 0 }, children: [
    jsxRuntimeExports.jsx("div", { style: { marginBottom: 12 }, children: jsxRuntimeExports.jsx(AntigravityEffortSetting, { draft, configured, support }) }),
    jsxRuntimeExports.jsx("div", { style: kindHead, children: "Antigravity sign-in" }),
    jsxRuntimeExports.jsxs("div", { style: row$1, children: [
      jsxRuntimeExports.jsx("p", { style: officeSettingsText, children: "Approve with your Google account. This office saves the sign-in for Antigravity agents." }),
      jsxRuntimeExports.jsx("div", { style: officeSettingsActions, children: active
        ? jsxRuntimeExports.jsx("button", { type: "button", onClick: cancel, disabled: pending || phase === "cancelling", style: { ...btn$1, opacity: pending || phase === "cancelling" ? 0.5 : 1 }, children: "Cancel sign-in" })
        : jsxRuntimeExports.jsx("button", { type: "button", onClick: start, disabled: pending, style: { ...btn$1, opacity: pending ? 0.5 : 1 }, children: "Sign in to Antigravity" }) }),
      messages[phase] && jsxRuntimeExports.jsx("p", { role: "status", style: officeSettingsText, children: messages[phase] }),
      error && jsxRuntimeExports.jsx("p", { role: "alert", style: officeSettingsText, children: error }),
      phase === "approval" && attempt.approvalUrl && jsxRuntimeExports.jsxs("form", { onSubmit: submit, style: { display: "grid", gap: 8 }, children: [
        jsxRuntimeExports.jsx("a", { href: attempt.approvalUrl, target: "_blank", rel: "noopener noreferrer", children: "Open Google sign-in" }),
        jsxRuntimeExports.jsx("label", { htmlFor: "md-agy-code", style: officeSettingsText, children: "Paste the authorization code or the return URL from your browser." }),
        jsxRuntimeExports.jsx("input", { id: "md-agy-code", name: "antigravityCode", type: "password", autoComplete: "off", spellCheck: false, maxLength: 4096, value: code, onChange: (event) => setCode(event.target.value), style: { ...settingsChrome("inline").input, maxWidth: "100%" } }),
        jsxRuntimeExports.jsx("div", { style: officeSettingsActions, children: jsxRuntimeExports.jsx("button", { type: "submit", disabled: pending || !code.trim(), style: { ...btn$1, background: "var(--cth-accent)", color: "var(--cth-accent-ink)", boxShadow: "inset 0 0 0 1px var(--cth-accent)", opacity: pending || !code.trim() ? 0.5 : 1 }, children: "Verify sign-in" }) })
      ] })
    ] }),
    !active && jsxRuntimeExports.jsxs("div", { style: { ...row$1, ...officeSettingsText, overflowWrap: "anywhere" }, "data-agy-effective-model": true, children: [
      account && jsxRuntimeExports.jsxs("div", { children: ["Signed in as ", account] }),
      jsxRuntimeExports.jsxs("div", { children: ["Effective model · ", effectiveModel?.model?.label ?? (effectiveModel === void 0 ? "Checking…" : "Unavailable")] }),
      (effectiveModel?.model?.effort || !support?.adjustable) && jsxRuntimeExports.jsxs("div", { children: [
        "Reasoning effort · ",
        effectiveModel?.model?.effort ?? (effectiveModel === void 0 ? "Checking host…" : support ? "Fixed by the host model" : "Host levels unavailable")
      ] }),
      jsxRuntimeExports.jsxs("div", { children: ["Latest Office image run · ", imageOutcome ?? "No result recorded", imageOutcome && ` · ${new Date(imageStatus.observedAt).toLocaleString()}`] })
    ] })
  ] });
}

function OfficeMemoryAutomation() {
  const api = window.cth;
  const [status, setStatus] = reactExports.useState(null);
  const [pending, setPending] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const [digest, setDigest] = reactExports.useState(null);
  const refresh = reactExports.useCallback(async () => {
    const result = await api.memoryAutomation().catch(() => null);
    if (result) setStatus(result);
    return result;
  }, [api]);
  reactExports.useEffect(() => {
    void refresh();
    const timer = window.setInterval(refresh, 3000);
    return () => window.clearInterval(timer);
  }, [refresh]);
  const run = async (action) => {
    setPending(true);
    setError("");
    setDigest(null);
    const result = await action().catch(() => null);
    if (!result?.ok) setError(result?.error || "The memory operation could not be started.");
    if (result?.output) setDigest(result.output);
    await refresh();
    setPending(false);
  };
  const busy = pending || status?.busy;
  const last = status?.last;
  return jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
    jsxRuntimeExports.jsx("div", { style: kindHead, children: "Memory automation" }),
    jsxRuntimeExports.jsxs("div", { style: row$1, children: [
      jsxRuntimeExports.jsx("p", { style: officeSettingsText, children: "The office archives older notes and refreshes the local search index every ten minutes." }),
      jsxRuntimeExports.jsxs("div", { style: officeSettingsActions, children: [
        jsxRuntimeExports.jsx("button", { type: "button", onClick: () => run(async () => {
          const config = await api.updateConfig({ reflectEnabled: !status.reflectEnabled });
          return { ok: config?.reflectEnabled === !status.reflectEnabled };
        }), disabled: !status || busy, style: { ...btn$1, opacity: !status || busy ? 0.5 : 1 }, children: status?.reflectEnabled === false ? "Enable archiving" : "Pause archiving" }),
        jsxRuntimeExports.jsx("button", { type: "button", onClick: () => run(api.memoryReflectNow), disabled: !status?.reflectEnabled || busy, style: { ...btn$1, opacity: !status?.reflectEnabled || busy ? 0.5 : 1 }, children: "Archive now" }),
        jsxRuntimeExports.jsx("button", { type: "button", onClick: () => run(api.memoryMineNow), disabled: !status?.semanticEnabled || !status?.mempalaceInstalled || busy, style: { ...btn$1, opacity: !status?.semanticEnabled || !status?.mempalaceInstalled || busy ? 0.5 : 1 }, children: "Index now" }),
        jsxRuntimeExports.jsx("button", { type: "button", onClick: () => run(() => api.memoryWakeUp()), disabled: !status?.semanticEnabled || !status?.mempalaceInstalled || busy, style: { ...btn$1, opacity: !status?.semanticEnabled || !status?.mempalaceInstalled || busy ? 0.5 : 1 }, children: "View wake-up digest" })
      ] }),
      jsxRuntimeExports.jsx("p", { role: "status", style: officeSettingsText, children: status?.busy ? "Memory automation is running…" : last
        ? `Last run ${new Date(last.completedAt).toLocaleString()} · ${last.archived} archived · ${last.codexUpdated} Codex updates · ${last.indexed} indexed`
        : !status ? "Checking memory automation…" : !status.mempalaceInstalled ? "Install MemPalace from Capabilities to enable semantic search." : "Waiting for the first run." }),
      (error || last?.errors?.length > 0) && jsxRuntimeExports.jsx("p", { role: "alert", style: officeSettingsText, children: error || last.errors.join(" ") }),
      digest && jsxRuntimeExports.jsx("pre", { style: { ...officeSettingsText, whiteSpace: "pre-wrap", overflowWrap: "anywhere", maxHeight: 320, overflowY: "auto" }, children: digest })
    ] })
  ] });
}
function SetupPanel({ onDone } = {}) {
  const { t: t2 } = useTranslation();
  const [tools, setTools] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(false);
  const requestDispatchSeed = useStore((s) => s.requestDispatchSeed);
  const requestCommandCenterTab = useStore((s) => s.requestCommandCenterTab);
  const refresh = reactExports.useCallback(async () => {
    setBusy(true);
    try {
      setTools(await window.cth.toolsStatus());
    } catch {
      setTools([]);
    } finally {
      setBusy(false);
    }
  }, []);
  reactExports.useEffect(() => {
    void refresh();
  }, [refresh]);
  const missingEssential = reactExports.useMemo(
    () => (tools ?? []).filter((t22) => !t22.found && t22.essential),
    [tools]
  );
  const readyCount = (tools ?? []).filter((t22) => t22.found).length;
  const askMichael = () => {
    if (missingEssential.length === 0) return;
    requestDispatchSeed(setupPrompt(missingEssential));
    requestCommandCenterTab("floor");
    onDone?.();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "flex-start", gap: 8, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minWidth: 200 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontFamily: "var(--cth-font-display)", fontSize: 12 }, children: t2("setupPanel.title") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 12, color: "var(--cth-ink-500)", marginTop: 2 }, children: tools === null ? t2("setupPanel.checking") : t2("setupPanel.summary", { ready: readyCount, total: tools.length, missing: missingEssential.length }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "ghost", onClick: () => void refresh(), disabled: busy, children: busy ? t2("setupPanel.checkingBtn") : t2("setupPanel.recheck") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: {
      padding: 10,
      display: "flex",
      gap: 10,
      alignItems: "center",
      flexWrap: "wrap",
      background: missingEssential.length ? "var(--cth-lemon-light)" : "var(--cth-cream-100)",
      boxShadow: "inset 0 0 0 1px var(--cth-ink-300)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1, minWidth: 220, fontSize: 12, color: "var(--cth-ink-700)", lineHeight: 1.5 }, children: missingEssential.length ? t2("setupPanel.askDesc", { count: missingEssential.length }) : t2("setupPanel.allReady") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "primary", onClick: askMichael, disabled: missingEssential.length === 0, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", gap: 4, alignItems: "center" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "sparkle" }),
        " ",
        t2("setupPanel.askMichael")
      ] }) })
    ] }),
    SECTIONS.map((section) => {
      const rows = (tools ?? []).filter((t22) => t22.kind === section.kind);
      if (rows.length === 0) return null;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
          fontFamily: "var(--cth-font-display)",
          fontSize: 10,
          letterSpacing: 0.5,
          color: "var(--cth-ink-500)",
          textTransform: "uppercase"
        }, children: t2(section.titleKey) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 11, color: "var(--cth-ink-500)", marginTop: -2 }, children: t2(section.blurbKey) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: rows.map((t22) => /* @__PURE__ */ jsxRuntimeExports.jsx(ToolRow$1, { tool: t22 }, t22.id)) })
      ] }, section.kind);
    })
  ] });
}
const KINDS = ["prerequisite", "memory", "engine"];
const kindHead = { fontFamily: "var(--cth-font-display)", fontSize: 10, letterSpacing: 0.5, color: "var(--cth-ink-500)", textTransform: "uppercase" };
function PrerequisitesCheck() {
  const { t: t2 } = useTranslation();
  const [tools, setTools] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(false);
  const office2 = useWindowOffice();
  const inOffice = office2.inOffice;
  const where = { office: office2.name };
  const [noAnswer, setNoAnswer] = reactExports.useState(false);
  const check = async () => {
    setBusy(true);
    setNoAnswer(false);
    try {
      setTools(await window.cth.toolsStatus());
    } catch {
      setTools([]);
      setNoAnswer(inOffice);
    } finally {
      setBusy(false);
    }
  };
  reactExports.useEffect(() => {
    void check();
  }, []);
  const found = (tools ?? []).filter((x) => x.found).length;
  if (inOffice && !office2.known) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: head, children: t2("pro.prereq.title") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1, minWidth: 220, fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-700)" }, children: inOffice ? t2("pro.prereq.office.confirm", where) : t2("pro.prereq.confirm") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: busy, onClick: () => {
        void check();
      }, style: { ...btn$1, opacity: busy ? 0.6 : 1 }, children: busy ? t2("pro.prereq.checking") : tools ? t2("pro.prereq.recheck") : t2("pro.prereq.check") })
    ] }),
    tools && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      noAnswer ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-status-waiting)" }, "data-prereq-no-answer": true, children: t2("pro.prereq.office.noAnswer", where) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: inOffice ? t2("pro.prereq.office.summary", { found, total: tools.length, ...where }) : t2("pro.prereq.summary", { found, total: tools.length }) }),
      KINDS.map((kind) => {
        const rows = tools.filter((x) => x.kind === kind);
        if (rows.length === 0) return null;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: kindHead, children: t2(`pro.prereq.kind.${kind}`) }),
          rows.map((x) => /* @__PURE__ */ jsxRuntimeExports.jsx(ToolRow, { tool: x, inOffice }, x.id))
        ] }, kind);
      }),
      inOffice && !noAnswer && tools.some((x) => !x.found) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: t2("pro.prereq.office.foot", where) })
    ] })
  ] });
}
function ToolRow({ tool: tool2, inOffice }) {
  const { t: t2 } = useTranslation();
  const [copied, setCopied] = reactExports.useState(false);
  const copy2 = () => {
    void navigator.clipboard.writeText(tool2.installCommand).then(
      () => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1200);
      },
      () => {
      }
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: row$1, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontFamily: "var(--cth-font-display)", fontSize: 11, flex: 1, minWidth: 0 }, children: tool2.label.toUpperCase() }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
        fontFamily: "var(--cth-font-display)",
        fontSize: 9,
        letterSpacing: 0.5,
        padding: "2px 6px",
        whiteSpace: "nowrap",
        color: "var(--cth-ink-900)",
        background: tool2.found ? "var(--cth-status-success-tint)" : "var(--cth-cream-200)",
        boxShadow: `inset 0 0 0 1px ${tool2.found ? "var(--cth-status-success)" : "var(--cth-ink-300)"}`
      }, children: tool2.found ? t2("pro.prereq.found") : t2("pro.prereq.missing") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 12, color: "var(--cth-ink-700)", lineHeight: 1.5 }, children: tool2.why }),
    tool2.found && (tool2.path || tool2.detail) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontFamily: "var(--cth-font-mono)", fontSize: 11, color: "var(--cth-ink-500)", wordBreak: "break-all" }, children: [tool2.path, tool2.detail].filter(Boolean).join(" · ") }),
    !inOffice && /* @__PURE__ */ jsxRuntimeExports.jsx(ToolVersionNotice, { tool: tool2 }),
    !tool2.found && !inOffice && tool2.installCommand && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6, alignItems: "stretch" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("code", { style: { flex: 1, minWidth: 0, fontFamily: "var(--cth-font-mono)", fontSize: 11, padding: "4px 6px", background: "var(--cth-cream-100)", boxShadow: "inset 0 0 0 1px var(--cth-ink-300)", color: "var(--cth-ink-900)", overflowX: "auto", whiteSpace: "pre" }, children: tool2.installCommand }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: copy2, style: { ...btn$1, flexShrink: 0, fontSize: 11, position: "relative", isolation: "isolate" }, children: [
        copied ? t2("pro.prereq.copied") : t2("common.copy"),
        copied && /* @__PURE__ */ jsxRuntimeExports.jsx(BooCopied, {})
      ] })
    ] }),
    (tool2.note || tool2.docsUrl) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 11, color: "var(--cth-ink-500)", display: "flex", gap: 8, flexWrap: "wrap" }, children: [
      tool2.note && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: tool2.note }),
      tool2.docsUrl && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
        void window.cth.openExternal(tool2.docsUrl);
      }, style: { border: "none", background: "none", padding: 0, font: "inherit", fontSize: 11, color: "var(--cth-ink-700)", cursor: "pointer", textDecoration: "underline" }, children: t2("pro.prereq.docs") })
    ] })
  ] });
}
const THEME_META = [
  { id: "office", label: "Munder Difflin", blurb: "The original floor, where every office starts", swatch: "#6b5a4a" },
  { id: "starhike", label: "Star Hike", blurb: "The starship bridge", swatch: "#1f6b66" },
  { id: "open-seas", label: "One Fragment", blurb: "", swatch: "#208a9a" },
  { id: "playroom", label: "Toy Tale", blurb: "", swatch: "#e1b55a" },
  { id: "neon-district", label: "Cyber Dunk", blurb: "", swatch: "#273045" },
  { id: "executive-wing", label: "Off-white House", blurb: "", swatch: "#c9c0a8" },
  { id: "hacker-house", label: "South of Market", blurb: "", swatch: "#ad8c64" },
  { id: "wizard-school", label: "Hurry Porter", blurb: "", swatch: "#79619c" }
];
const OFFICE_ART$1 = "https://limezu.itch.io/";
const STAR_ART = "https://github.com/Prozzta/guppyos";
const artLink = (url) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  "a",
  {
    href: url,
    onClick: (e) => {
      e.preventDefault();
      void window.cth.openExternal(url);
    },
    style: { color: "var(--cth-ink-700)", textDecoration: "underline", textUnderlineOffset: 2 }
  }
);
function OfficeThemePicker({ config: config2 }) {
  const { t: t2 } = useTranslation();
  const page = useSettingsDraft();
  const [current2, setCurrent] = reactExports.useState(() => officeThemeForHive(config2, config2.harnessHome));
  const [chosen, setChosen] = reactExports.useState(null);
  const waiting2 = chosen && page?.hasTask("office:theme") ? chosen : null;
  const [busy, setBusy] = reactExports.useState(false);
  const [note2, setNote] = reactExports.useState("");
  const project2 = !OFFICE_WINDOW.inOffice && config2.harnessHome ? lastSegment(config2.harnessHome) : "";
  const [seasonPick, stageSeason] = useConfigValue(config2, "seasonalTheme", "none");
  const season = normalizeSeason(seasonPick);
  const halloweenHere = !isPackTheme(waiting2 ?? current2);
  const setOfficeTheme = useStore((s) => s.setOfficeTheme);
  const [read2, setRead] = reactExports.useState(!OFFICE_WINDOW.inOffice);
  reactExports.useEffect(() => {
    if (!OFFICE_WINDOW.inOffice) return;
    let live2 = true;
    void window.cth.hiveTheme().then((v2) => {
      if (live2) {
        setCurrent(v2.theme);
        setRead(true);
      }
    }, () => {
      if (live2) setNote(t2("officeTheme.notRead"));
    });
    return () => {
      live2 = false;
    };
  }, [t2]);
  const onSelect = (id) => {
    setNote("");
    if (busy) return;
    if (id === current2) {
      setChosen(null);
      page?.setTask("office:theme", null);
      return;
    }
    if (!page) {
      void applyTheme(id);
      return;
    }
    setChosen(id);
    page.setTask("office:theme", () => applyTheme(id, true));
  };
  const applyTheme = async (id, strict = false) => {
    setBusy(true);
    try {
      const r6 = await window.cth.setHiveTheme(null, id);
      if (!r6.ok) throw new Error(r6.error);
      setCurrent(id);
      setChosen(null);
      setOfficeTheme(id);
    } catch (e) {
      if (strict) throw e;
      setNote(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(false);
    }
  };
  const labelOf2 = (theme2) => isOwnBuiltInTheme(theme2.id) ? t2(`officeTheme.builtIn.${theme2.id}.name`) : theme2.label;
  const waitingMeta = waiting2 ? THEME_META.find((t22) => t22.id === waiting2) : null;
  if (!read2) return note2 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "status", style: { fontSize: 12, color: "var(--cth-ink-700)" }, children: note2 }) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
      fontFamily: "var(--cth-font-display)",
      fontSize: 8,
      lineHeight: "12px",
      color: "var(--cth-ink-500)",
      textTransform: "uppercase"
    }, children: t2("officeTheme.title") }) }),
    project2 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)", marginBottom: 10 }, children: t2("officeTheme.forProject", { project: project2 }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8 }, children: THEME_META.map((theme2) => {
      const cover = bundledOwnCover(theme2.id);
      const isCurrent = theme2.id === current2;
      const isWaiting = theme2.id === waiting2;
      const card2 = {
        display: "flex",
        alignItems: "center",
        gap: 8,
        textAlign: "start",
        padding: 8,
        cursor: busy ? "default" : "pointer",
        minWidth: 0,
        // Every card's edge is the 1px shadow below, the box and the buttons alike (P1).
        border: "none",
        font: "inherit",
        color: "inherit",
        background: isCurrent || isWaiting ? "var(--cth-paper-100)" : "transparent",
        boxShadow: isCurrent || isWaiting ? "inset 0 0 0 1.5px var(--cth-ink-500)" : "inset 0 0 0 1px var(--cth-ink-300)",
        opacity: busy && !isCurrent ? 0.6 : 1
      };
      const swatch = /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
        width: 28,
        height: 28,
        flexShrink: 0,
        background: theme2.swatch,
        ...cover ? { backgroundImage: `url(${cover})`, backgroundSize: "cover", backgroundPosition: "center", imageRendering: "pixelated" } : {},
        boxShadow: "inset 0 0 0 1.5px var(--cth-ink-500)"
      } });
      const head2 = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "flex", alignItems: "center", gap: 6, minWidth: 0 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-900)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: labelOf2(theme2) }),
          isCurrent && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontFamily: "var(--cth-font-display)", fontSize: 7, color: "var(--cth-mint)", textTransform: "uppercase" }, children: t2("officeTheme.current") }),
          isWaiting && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontFamily: "var(--cth-font-display)", fontSize: 7, color: "var(--cth-ink-700)", textTransform: "uppercase" }, "data-theme-waiting": true, children: t2("officeTheme.onSave") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { dir: isOwnBuiltInTheme(theme2.id) ? void 0 : "ltr", style: { fontSize: 11, lineHeight: "14px", color: "var(--cth-ink-500)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: isOwnBuiltInTheme(theme2.id) ? t2(`officeTheme.builtIn.${theme2.id}.description`) : theme2.blurb })
      ] });
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", "aria-pressed": isCurrent || isWaiting, "data-office-theme": theme2.id, onClick: () => onSelect(theme2.id), disabled: busy, style: card2, children: [
        swatch,
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { display: "flex", flexDirection: "column", gap: 1, minWidth: 0 }, children: head2 })
      ] }, theme2.id);
    }) }),
    waitingMeta && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: 10, fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-700)" }, children: t2("officeTheme.keepsAgents", { label: labelOf2(waitingMeta) }) }),
    note2 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: 10, fontSize: 12, color: "var(--cth-ink-500)" }, children: note2 }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-season-theme": true, style: { marginTop: 14, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2, opacity: halloweenHere ? 1 : 0.5 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: t2("settings.general.seasonTheme") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("settings.general.seasonThemeDesc") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-label": t2("settings.general.seasonTheme"), style: { display: "inline-flex", gap: 4, flexShrink: 0 }, children: SEASONS.map((v2) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Btn, { kind: season === v2 ? "primary" : "default", size: "sm", disabled: !halloweenHere, dataAttrs: { "data-season": v2, "data-on": season === v2 ? "1" : void 0 }, onClick: () => stageSeason(v2), children: [
        v2 === "halloween" && /* @__PURE__ */ jsxRuntimeExports.jsx(LanternMark, { staged: season }),
        v2 === "halloween" ? t2("officeTheme.on") : t2("officeTheme.off")
      ] }, v2)) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-custom-logo-setting": true, style: { marginTop: 16, paddingTop: 14, borderTop: "1px solid var(--cth-ink-300)", display: "flex", flexDirection: "column", gap: 8 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
        fontFamily: "var(--cth-font-display)",
        fontSize: 8,
        lineHeight: "12px",
        color: "var(--cth-ink-500)",
        textTransform: "uppercase"
      }, children: "Sidebar logo (SVG)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: "Custom SVG shown in the top-left sidebar header (recommended up to 212 × 32 px)." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
          height: 40,
          minWidth: 140,
          maxWidth: 220,
          padding: "4px 10px",
          borderRadius: 0,
          border: "none",
          boxShadow: "inset 0 0 0 1px var(--cth-ink-300)",
          background: "var(--cth-paper-100)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }, children: brandLogoDataUrl(config2?.customLogoSvg) ? /* @__PURE__ */ jsxRuntimeExports.jsx("img", {
          src: brandLogoDataUrl(config2.customLogoSvg),
          alt: "Uploaded sidebar logo",
          style: { maxWidth: "100%", maxHeight: 30, width: "auto", height: "auto", objectFit: "contain", display: "block" }
        }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 11.5, color: "var(--cth-ink-500)" }, children: "No custom logo" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { htmlFor: "theme-logo-upload", style: {
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          height: 28,
          padding: "0 10px",
          borderRadius: 0,
          border: "none",
          boxShadow: "inset 0 0 0 1px var(--cth-ink-300)",
          background: "var(--cth-cream-200)",
          color: "var(--cth-ink-900)",
          fontSize: 12,
          fontWeight: 400,
          cursor: "pointer"
        }, children: [
          "Upload SVG",
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
            id: "theme-logo-upload",
            name: "customLogoSvg",
            type: "file",
            accept: ".svg,image/svg+xml",
            "data-logo-upload": true,
            style: { display: "none" },
            onChange: (e) => {
              const file2 = e.target.files?.[0];
              e.target.value = "";
              if (!file2) return;
              const reader = new FileReader();
              reader.onload = async () => {
                const safe = sanitizeBrandSvg(String(reader.result ?? ""));
                if (!safe) {
                  setNote("Invalid SVG file (or exceeds 256 KB).");
                  return;
                }
                setNote("");
                await window.cth.updateConfig({ customLogoSvg: safe });
              };
              reader.readAsText(file2);
            }
          })
        ] }),
        config2?.customLogoSvg && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, {
          size: "sm",
          kind: "ghost",
          onClick: () => {
            setNote("");
            void window.cth.updateConfig({ customLogoSvg: null });
          },
          children: "Reset"
        })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { "data-art-credits": true, style: { margin: "14px 0 0", fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Trans,
      {
        i18nKey: "pro.home.theme.creditsLine",
        values: { office: "LimeZu", star: "Prozzta" },
        components: { office: artLink(OFFICE_ART$1), star: artLink(STAR_ART) }
      }
    ) })
  ] });
}
const GRAPHICS_MODES = ["auto", "gpu", "cpu"];
function isSoftwareRenderer(name2) {
  return typeof name2 === "string" && /swiftshader|llvmpipe|softpipe|software|basic render driver|microsoft basic|warp/i.test(name2);
}
function gpuNameOf(renderer) {
  const s = renderer.trim();
  const m = /^ANGLE \((?:[^,]*), (.*?)(?: \(0x[0-9a-f]+\))?(?: Direct3D.*| OpenGL.*| Vulkan.*)?, [^,]*\)$/i.exec(s);
  return (m ? m[1].replace(/^ANGLE Metal Renderer: /i, "") : s).trim();
}
function renderingState(webglRenderer, status) {
  const software = status.hardwareDisabled || isSoftwareRenderer(webglRenderer) || status.hardwareCompositing === false;
  if (software) return status.applied === "cpu" ? { kind: "cpu" } : { kind: "fallback" };
  if (webglRenderer) return { kind: "gpu", name: gpuNameOf(webglRenderer) };
  return status.hardwareCompositing ? { kind: "gpu", name: null } : { kind: "unknown" };
}
function currentRendererName() {
  return lastRenderer ?? probeWebglRenderer();
}
function probeWebglRenderer() {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    const name2 = webglRendererName(gl);
    try {
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
    }
    return name2;
  } catch {
    return null;
  }
}
const REFRESH_MS = 1e4;
function GraphicsSetting() {
  const { t: t2 } = useTranslation();
  const page = useSettingsDraft();
  const [status, setStatus] = reactExports.useState(null);
  const [renderer, setRenderer] = reactExports.useState(null);
  const [staged2, setStaged] = reactExports.useState(null);
  const [confirming, setConfirming] = reactExports.useState(false);
  const [failed2, setFailed] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const refresh = () => {
      void window.cth.graphicsStatus().then(setStatus).catch(() => {
      });
    };
    refresh();
    setRenderer(currentRendererName());
    const timer2 = window.setInterval(refresh, REFRESH_MS);
    return () => window.clearInterval(timer2);
  }, []);
  const stored = status?.stored ?? "auto";
  const shown2 = staged2 && page?.hasTask("graphics:mode") ? staged2 : stored;
  const label2 = (m) => t2(`graphics.${m}`);
  const choose = (mode) => {
    setFailed(false);
    setConfirming(false);
    if (mode === stored) {
      setStaged(null);
      page?.setTask("graphics:mode", null);
      return;
    }
    const save = async () => {
      try {
        setStatus(await window.cth.setGraphicsMode(mode));
        setStaged(null);
      } catch (e) {
        setFailed(true);
        throw e;
      }
    };
    if (!page) {
      void save().catch(() => {
      });
      return;
    }
    setStaged(mode);
    page.setTask("graphics:mode", save);
  };
  const restart = async () => {
    if (!confirming) {
      const fresh = await window.cth.graphicsStatus().catch(() => null);
      if (fresh) setStatus(fresh);
      if (!fresh || fresh.runningAgents > 0) {
        setConfirming(true);
        return;
      }
    }
    void window.cth.graphicsRestart();
  };
  const state2 = status ? renderingState(renderer, status) : null;
  const what = !state2 ? null : state2.kind === "gpu" ? state2.name ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { dir: "ltr", children: [
    state2.name,
    " (GPU)"
  ] }) : t2("graphics.onGpuNoName") : state2.kind === "cpu" ? t2("graphics.onCpu") : state2.kind === "fallback" ? t2("graphics.onCpuFallback") : t2("graphics.unknown");
  const [before, after] = t2("graphics.drawing", { what: "" }).split("");
  const restartPending = !!status && status.applied !== status.stored;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-graphics-setting": true, style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: t2("settings.general.graphics") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("settings.general.graphicsDesc") })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "aria-label": t2("settings.general.graphics"), style: { display: "inline-flex", gap: 4, flexShrink: 0 }, children: GRAPHICS_MODES.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: shown2 === m ? "primary" : "default", size: "sm", dataAttrs: { "data-graphics-mode": m }, onClick: () => choose(m), children: label2(m) }, m)) })
    ] }),
    what !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { "data-graphics-indicator": true, style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-700)" }, children: [
      before,
      what,
      after
    ] }),
    restartPending && !staged2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-graphics-restart": true, style: { display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--cth-ink-900)", flexWrap: "wrap" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: confirming && status ? t2("graphics.confirm", { count: status.runningAgents }) : t2("graphics.restartNeeded", { mode: label2(stored) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: confirming ? "primary" : "default", onClick: () => void restart(), children: confirming ? t2("graphics.restart") : t2("graphics.restartNow") }),
      confirming && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: () => setConfirming(false), children: t2("graphics.later") })
    ] }),
    failed2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "alert", style: { display: "flex", alignItems: "baseline", gap: 8, fontSize: 12, color: "var(--cth-ink-900)" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 10.5, fontWeight: 600, lineHeight: "18px", padding: "0 7px", borderRadius: 6, background: "var(--cth-peach-light)", boxShadow: "inset 0 0 0 1px var(--cth-ink-300)" }, children: t2("settings.general.graphics") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t2("graphics.saveFailed") })
    ] })
  ] });
}
const POLL_MS$2 = 5e3;
const heading = { fontFamily: "var(--cth-font-display)", fontSize: 8, lineHeight: "12px", color: "var(--cth-ink-500)", textTransform: "uppercase" };
const desc = { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" };
const row = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 12,
  padding: "8px 10px",
  boxShadow: "inset 0 0 0 1px var(--cth-ink-300)",
  borderRadius: 8,
  background: "var(--cth-cream-100)"
};
const mono = { fontFamily: "var(--cth-font-mono)", fontSize: 12, color: "var(--cth-ink-900)", overflowWrap: "anywhere", minWidth: 0 };
function CodexFoldersSection() {
  const { t: t2 } = useTranslation();
  const [folders, setFolders] = reactExports.useState(null);
  const [waiting2, setWaiting] = reactExports.useState([]);
  const [busy, setBusy] = reactExports.useState(null);
  const [refused2, setRefused] = reactExports.useState(null);
  const readAllowed = () => window.cth.codexAllowedFolders().then(setFolders, () => setFolders((f) => f ?? []));
  const readWaiting = () => window.cth.codexWaitingFolders().then((w2) => setWaiting(Array.isArray(w2) ? w2 : []), () => {
  });
  reactExports.useEffect(() => {
    let live2 = true;
    void window.cth.codexAllowedFolders().then((f) => {
      if (live2) setFolders(f);
    }, () => {
      if (live2) setFolders([]);
    });
    const read2 = () => {
      void window.cth.codexWaitingFolders().then((w2) => {
        if (live2) setWaiting(Array.isArray(w2) ? w2 : []);
      }, () => {
      });
    };
    read2();
    const timer2 = setInterval(read2, POLL_MS$2);
    return () => {
      live2 = false;
      clearInterval(timer2);
    };
  }, []);
  const withdraw = async (folder) => {
    setBusy(folder);
    try {
      setFolders(await window.cth.codexWithdrawFolder(folder));
    } catch {
    }
    setBusy(null);
  };
  const allow = async (folder) => {
    setBusy(folder);
    setRefused(null);
    try {
      const r6 = await window.cth.codexAllowWaitingFolder(folder);
      if (!r6.ok && r6.error !== "not-waiting") setRefused({ folder, error: r6.error ?? "refused" });
    } catch (e) {
      setRefused({ folder, error: e instanceof Error ? e.message : String(e) });
    }
    await Promise.all([readWaiting(), readAllowed()]);
    setBusy(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-codex-folders": true, style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
    waiting2.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-codex-waiting": true, style: { display: "flex", flexDirection: "column", gap: 6, marginBottom: 10 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: heading, children: t2("settings.codexFolders.waitingTitle") }),
      !window.cth.isWeb && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: desc, children: t2("settings.codexFolders.waitingDesc") }),
      waiting2.map((w2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { ...row, alignItems: "flex-start" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { dir: "ltr", style: mono, children: w2.folder }),
          w2.loads.map((e) => (
            // The entry's own folder only when it is not the key itself, as in a temp's worktree.
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }, children: [
              !(w2.loads.length === 1 && e.folder === w2.folder) && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { dir: "ltr", style: { ...mono, fontSize: 11, color: "var(--cth-ink-500)", marginTop: 2 }, children: e.folder }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { dir: "ltr", style: { display: "flex", flexWrap: "wrap", gap: "2px 10px", fontSize: 11.5, color: "var(--cth-ink-700)" }, children: [
                e.files.length ? e.files.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontFamily: "var(--cth-font-mono)", overflowWrap: "anywhere" }, children: f }, f)) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { dir: "auto", children: t2("codexLayer.unreadable") }),
                e.more > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { dir: "auto", children: t2("codexLayer.more", { count: e.more }) })
              ] })
            ] }, e.folder)
          )),
          refused2?.folder === w2.folder && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-900)" }, children: refused2.error })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "primary", size: "sm", disabled: busy !== null, onClick: () => void allow(w2.folder), dataAttrs: { "data-codex-allow-waiting": "true" }, children: t2("settings.codexFolders.allow") })
      ] }, w2.folder))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: heading, children: t2("settings.codexFolders.title") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: desc, children: t2("settings.codexFolders.desc") }),
    folders && folders.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: desc, children: t2("settings.codexFolders.empty") }),
    folders?.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: row, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { dir: "ltr", style: mono, children: f }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: busy !== null, onClick: () => void withdraw(f), children: t2("settings.codexFolders.withdraw") })
    ] }, f))
  ] });
}
function CodexFoldersGreyed({ sentence: sentence2 }) {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-codex-folders": true, "data-office-greyed": "codexFolders", style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: heading, children: t2("settings.codexFolders.title") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { ...desc, color: "var(--cth-ink-900)" }, children: sentence2 })
  ] });
}
function codexMemoryOnList(on) {
  if (!Array.isArray(on)) return [];
  return [...new Set(on.filter((id) => typeof id === "string" && id.length > 0))];
}
function CodexMemorySwitches({ config: config2 }) {
  const { t: t2 } = useTranslation();
  const agents = useStore((s) => s.agents);
  const codex = reactExports.useMemo(() => agents.filter((a) => a.provider === "codex"), [agents]);
  const [on, setOn] = reactExports.useState(() => codexMemoryOnList(config2.agentCodexMemoryOn));
  reactExports.useEffect(() => {
    setOn(codexMemoryOnList(config2.agentCodexMemoryOn));
  }, [config2.agentCodexMemoryOn]);
  const [busy, setBusy] = reactExports.useState(null);
  if (codex.length === 0) return null;
  const flip = (agentId, next) => {
    setBusy(agentId);
    Promise.resolve().then(() => window.cth.setAgentCodexMemory(agentId, next)).then((c) => setOn(codexMemoryOnList(c?.agentCodexMemoryOn)), () => void 0).finally(() => setBusy(null));
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-codex-memory": true, style: { display: "flex", flexDirection: "column", gap: 8, marginTop: 16 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: t2("settings.memory.codex.title") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("settings.memory.codex.desc") })
    ] }),
    codex.map((a) => {
      const isOn = on.includes(a.id);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-codex-memory-agent": a.id,
          "data-on": isOn ? "1" : "0",
          style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            padding: "8px 10px",
            boxShadow: "inset 0 0 0 1px var(--cth-ink-300)",
            borderRadius: 8,
            background: "var(--cth-cream-100)"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "flex", flexDirection: "column", minWidth: 0 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, fontWeight: 500, color: "var(--cth-ink-900)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: a.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 11.5, color: "var(--cth-ink-500)" }, children: isOn ? t2("settings.memory.codex.on") : t2("settings.memory.codex.off") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { opacity: busy === a.id ? 0.5 : 1 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Switch,
              {
                on: isOn,
                disabled: busy === a.id,
                onChange: (v2) => flip(a.id, v2),
                label: `${a.name}: ${isOn ? t2("common.on") : t2("common.off")}`
              }
            ) })
          ]
        },
        a.id
      );
    })
  ] });
}
const DEFAULT_CLAUDE_OUTPUT_STYLE = "Concise";
const CLAUDE_OUTPUT_STYLES = ["Concise", "default", "Explanatory", "Learning"];
const STYLE_NAME = /^[A-Za-z0-9][A-Za-z0-9 ._-]{0,59}$/;
function normalizeClaudeOutputStyle(value) {
  if (typeof value !== "string") return DEFAULT_CLAUDE_OUTPUT_STYLE;
  const name2 = value.trim();
  return STYLE_NAME.test(name2) ? name2 : DEFAULT_CLAUDE_OUTPUT_STYLE;
}
const noteStyle = {
  fontSize: 11,
  lineHeight: "15px",
  color: "var(--cth-ink-500)"
};
function ResponseStyleSection({ config: config2, chrome: chrome2 = "modal" }) {
  const { t: t2 } = useTranslation();
  const kit = settingsChrome(chrome2);
  const labelStyle2 = kit.label;
  const saved = normalizeResponseStyle(config2.responseStyle);
  const page = useSettingsDraft();
  const [staged2, stageStyle] = useConfigValue(config2, "responseStyle", saved);
  const [outputStyle, stageOutputStyle] = useConfigValue(config2, "claudeOutputStyle", normalizeClaudeOutputStyle(config2?.claudeOutputStyle));
  const [draft, setDraft] = reactExports.useState(staged2);
  reactExports.useEffect(() => {
    if (!page || !("responseStyle" in page.patch())) setDraft(saved);
  }, [saved]);
  const pending2 = normalizeResponseStyle(staged2) !== saved;
  const atCap = draft.length >= RESPONSE_STYLE_MAX;
  const edit = (value) => {
    setDraft(value);
    stageStyle(normalizeResponseStyle(value));
  };
  const currentStyle = normalizeClaudeOutputStyle(outputStyle);
  const styleOptions = CLAUDE_OUTPUT_STYLES.includes(currentStyle) ? [...CLAUDE_OUTPUT_STYLES] : [currentStyle, ...CLAUDE_OUTPUT_STYLES];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: labelStyle2, children: t2("responseStyle.title") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("responseStyle.desc") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: labelStyle2, children: t2("responseStyle.label") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            style: {
              ...noteStyle,
              fontFamily: "var(--cth-font-figures)",
              color: atCap ? "var(--cth-status-blocked)" : "var(--cth-ink-500)"
            },
            children: t2("responseStyle.counter", { used: draft.length, max: RESPONSE_STYLE_MAX })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          id: "settings-style-brief",
          name: "responseStyle",
          value: draft,
          maxLength: RESPONSE_STYLE_MAX,
          rows: 9,
          spellCheck: false,
          onChange: (e) => edit(e.currentTarget.value),
          style: {
            // The form's own input shape, so this field cannot be the one that
            // looks different. Height comes off it because a textarea sizes by
            // rows, and the face is mono because this is a brief an agent
            // receives verbatim and whitespace in it is meaningful.
            ...kit.input,
            width: "100%",
            height: "auto",
            padding: "8px 10px",
            fontFamily: "var(--cth-font-mono)",
            fontSize: 12,
            lineHeight: "17px",
            outline: "none",
            resize: "vertical"
          }
        }
      ),
      atCap && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { ...noteStyle, color: "var(--cth-status-blocked)" }, children: t2("responseStyle.atCap") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Btn,
        {
          size: "sm",
          disabled: isDefaultStyle(normalizeResponseStyle(draft)),
          onClick: () => edit(DEFAULT_RESPONSE_STYLE),
          children: t2("responseStyle.reset")
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: noteStyle, "data-response-style-note": true, children: pending2 ? t2("settings.frame.onSave") : isDefaultStyle(saved) ? t2("responseStyle.usingDefault") : t2("responseStyle.edited") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4, marginTop: 6 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: labelStyle2, children: t2("responseStyle.claudeStyleLabel") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("responseStyle.claudeStyleDesc") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "select",
        {
          id: "settings-claude-output-style",
          name: "claudeOutputStyle",
          "aria-label": t2("responseStyle.claudeStyleLabel"),
          value: currentStyle,
          onChange: (e) => stageOutputStyle(e.target.value),
          style: { alignSelf: "flex-start", height: 28, padding: "0 8px", borderRadius: 6, border: "1px solid var(--cth-ink-300)", background: "var(--cth-cream-50)", color: "var(--cth-ink-900)", font: "inherit", fontSize: 12.5 },
          children: styleOptions.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s === "default" ? t2("responseStyle.claudeStyleOff") : s }, s))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: noteStyle, children: t2("responseStyle.claudeStyleApplies") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: noteStyle, children: t2("responseStyle.reach") })
  ] });
}
const CLIS = [
  { id: "opencode", label: "OpenCode", hint: "http://localhost:11434/v1 (Ollama) — injected as a local provider" },
  { id: "crush", label: "Crush", hint: "OpenAI-compatible endpoint — used as the proxy upstream" },
  { id: "pi", label: "Pi", hint: "local models are file-based (models.json); base-URL reserved" },
  { id: "qwen", label: "Qwen", hint: "OpenAI-compatible endpoint — used as the proxy upstream" }
];
const labelStyle = {
  fontFamily: "var(--cth-font-display)",
  fontSize: 8,
  lineHeight: "12px",
  color: "var(--cth-ink-700)",
  textTransform: "uppercase"
};
const headStyle = {
  fontFamily: "var(--cth-font-display)",
  fontSize: 8,
  lineHeight: "12px",
  color: "var(--cth-ink-500)",
  textTransform: "uppercase",
  marginBottom: 2
};
const linkStyle = { color: "var(--cth-ink-900)", textDecoration: "underline", cursor: "pointer" };
function AiEnginesSettings({ config: config2, draw = "live" }) {
  if (draw === "wait") return null;
  return draw === "greyed" ? /* @__PURE__ */ jsxRuntimeExports.jsx(AiEnginesGreyed, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(AiEnginesLive, { config: config2 });
}
function AiEnginesGreyed() {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ai-engines": "greyed", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: headStyle, children: t2("aiEngines.providers") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 12, color: "var(--cth-ink-700)", lineHeight: "18px" }, children: t2("aiEngines.providersDesc") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-office-greyed": "aiEngines", style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-900)" }, children: t2("pro.office.notYet.sentence") })
  ] });
}
function AiEnginesLive({ config: config2 }) {
  const { t: t2 } = useTranslation();
  const [baseUrls, stageBaseUrls] = useConfigValue(config2, "providerBaseUrls", {});
  const [models, stageModels] = useConfigValue(config2, "providerDefaultModels", {});
  const put = (o, id, value) => {
    const next = { ...o };
    if (value.trim()) next[id] = value;
    else delete next[id];
    return next;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: headStyle, children: t2("aiEngines.providers") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 12, color: "var(--cth-ink-700)", lineHeight: "18px" }, children: t2("aiEngines.providersDesc") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: headStyle, children: t2("aiEngines.localEndpoint") }),
      CLIS.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { htmlFor: `ai-engine-url-${c.id}`, style: { ...labelStyle, display: "flex", alignItems: "center", gap: 6 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ProviderLogo, { provider: c.id, size: 12 }),
          " ",
          c.label
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: `ai-engine-url-${c.id}`,
              name: `${c.id}BaseUrl`,
              placeholder: `base-URL — ${c.hint}`,
              value: baseUrls[c.id] ?? "",
              onChange: (e) => stageBaseUrls(put(baseUrls, c.id, e.target.value)),
              onBlur: (e) => {
                if (e.target.value !== e.target.value.trim()) stageBaseUrls(put(baseUrls, c.id, e.target.value.trim()));
              },
              style: inputStyle$3
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: `ai-engine-model-${c.id}`,
              name: `${c.id}DefaultModel`,
              "aria-label": `${c.label} default model`,
              placeholder: t2("aiEngines.defaultModelPlaceholder"),
              value: models[c.id] ?? "",
              onChange: (e) => stageModels(put(models, c.id, e.target.value)),
              onBlur: (e) => {
                if (e.target.value !== e.target.value.trim()) stageModels(put(models, c.id, e.target.value.trim()));
              },
              style: { ...inputStyle$3, maxWidth: 220 }
            }
          )
        ] })
      ] }, c.id)),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 12, color: "var(--cth-ink-700)", lineHeight: "17px" }, children: [
        t2("aiEngines.runningOpenModels"),
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: OSS_BLOG_LINKS.openModels,
            onClick: (e) => {
              e.preventDefault();
              void window.cth.openExternal(OSS_BLOG_LINKS.openModels);
            },
            style: linkStyle,
            children: t2("aiEngines.runOnOpenModels")
          }
        ),
        " ",
        "·",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "a",
          {
            href: OSS_BLOG_LINKS.macMini,
            onClick: (e) => {
              e.preventDefault();
              void window.cth.openExternal(OSS_BLOG_LINKS.macMini);
            },
            style: linkStyle,
            children: t2("aiEngines.setUpMacMini")
          }
        ),
        "."
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
      fontSize: 12,
      color: "var(--cth-ink-700)",
      lineHeight: "17px",
      padding: 8,
      boxShadow: "inset 0 0 0 1px var(--cth-ink-300)",
      background: "var(--cth-paper-100)"
    }, children: t2("aiEngines.autoModeCaveat") })
  ] });
}
const DEFAULT_TRANSCRIBE_VOCABULARY = [
  // The product and its words (founder, 30 Sep: Task Board and the harness words)
  "Munder Difflin",
  "Harness",
  "Task Board",
  "agent harness",
  "multi-agent harness",
  "meta harness",
  // The labs and models people say most
  "Anthropic",
  "Claude",
  "Claude Code",
  "Opus",
  "Sonnet",
  "Haiku",
  "Mythos",
  "Fable",
  "OpenAI",
  "ChatGPT",
  "GPT",
  "Codex",
  "Gemini",
  "Google DeepMind",
  "Antigravity",
  "Cursor",
  "Copilot",
  "Windsurf",
  "GitHub",
  "MCP",
  "LLM",
  "RAG",
  "AGI",
  "Grok",
  "xAI",
  "Groq",
  "Llama",
  "Mistral",
  "DeepSeek",
  "Qwen",
  "Kimi",
  "Meta",
  "Perplexity",
  // Startup words said as letters
  "YC",
  "Y Combinator",
  "SaaS",
  "B2B",
  "ARR",
  "MRR",
  "MVP",
  "PMF",
  "GTM",
  // Agent work
  "agentic",
  "subagent",
  "tool calling",
  "system prompt",
  "context window",
  "evals",
  "inference",
  "fine tuning",
  "embeddings",
  "vector database",
  "vibe coding",
  "Hugging Face",
  "OpenRouter",
  "Ollama",
  "vLLM",
  "LangChain",
  "LangGraph",
  "Whisper",
  // Code and where it lives
  "TypeScript",
  "Python",
  "Node.js",
  "React",
  "Next.js",
  "Tailwind",
  "VS Code",
  "pull request",
  "macOS",
  "API",
  "SDK",
  "CLI",
  "Vercel",
  "Supabase",
  "Docker",
  "AWS",
  // Tools a team talks about
  "Slack",
  "Notion",
  "Linear",
  "Jira",
  "Figma",
  "Stripe",
  "Razorpay",
  // Money and growth
  "CAC",
  "LTV",
  "KPI",
  "burn rate",
  "UPI",
  "GST",
  "lakh",
  "crore",
  "SAFE",
  // How a team talks
  "LGTM"
];
const SHIPPED_VOCABULARY = DEFAULT_TRANSCRIBE_VOCABULARY;
const DOWNLOAD_FAILURE_KEY = {
  "not-found": "settings.transcribe.downloadNotFound",
  network: "settings.transcribe.downloadNetwork",
  stalled: "settings.transcribe.downloadStalled",
  aborted: "settings.transcribe.downloadCancelled",
  "disk-full": "settings.transcribe.downloadDiskFull",
  "no-permission": "settings.transcribe.downloadNoPermission",
  checksum: "settings.transcribe.downloadChecksum",
  size: "settings.transcribe.downloadShort",
  busy: "settings.transcribe.downloadBusy",
  // The two with no words of their own keep the raw reason.
  http: "settings.transcribe.downloadFailed",
  bundled: "settings.transcribe.downloadFailed",
  other: "settings.transcribe.downloadFailed"
};
function downloadFailureKey(code) {
  return DOWNLOAD_FAILURE_KEY[code] ?? DOWNLOAD_FAILURE_KEY.other;
}
function folderOf(file2) {
  return file2.replace(/[\\/][^\\/]*$/, "") || file2;
}
const hint$1 = { fontSize: 12, color: "var(--cth-ink-500)", lineHeight: "16px" };
const DEFAULT_GROQ_MODEL = "whisper-large-v3-turbo";
const MODEL_ROW_TEXT = {
  base: { name: "settings.transcribe.modelBase", desc: "settings.transcribe.modelBaseDesc" },
  small: { name: "settings.transcribe.modelSmall", desc: "settings.transcribe.modelSmallDesc" },
  turbo: { name: "settings.transcribe.modelTurbo", desc: "settings.transcribe.modelTurboDesc" }
};
function DictationPanel({ shared, config: config2 }) {
  const { t: t2 } = useTranslation();
  const { cfg, status } = shared;
  const models = useModelDownloads(shared);
  const engineName2 = (e) => e === "apple" ? t2("settings.transcribe.engineApple") : e === "whisper" ? t2("settings.transcribe.engineWhisper") : e === "moonshine" ? t2("settings.transcribe.engineMoonshine") : e === "groq" ? t2("settings.transcribe.engineGroq") : t2("settings.transcribe.engineNone");
  const nothing = !!status && status.chosen?.dictation === null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-dictation-panel": !cfg.dictation ? "off" : nothing ? "nothing" : "on", style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Line$2, { label: t2("settings.transcribe.dictationSwitch"), info: t2("settings.transcribe.dictationSwitchDesc"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Toggle, { on: cfg.dictation, label: t2("settings.transcribe.dictationSwitch"), onChange: (next) => {
      void shared.save({ dictation: next });
    } }) }),
    cfg.dictation && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SuggestSmall, { shared, models }),
      status?.warming && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: hint$1, role: "status", "data-transcribe-warming": true, children: t2("settings.transcribe.warming") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "auto 1fr", columnGap: 12, rowGap: 2, fontSize: 12 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--cth-ink-500)" }, children: t2("settings.transcribe.dictationUses") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-transcribe-dictation-engine": true, children: status?.chosen?.dictation === "whisper" && status?.model?.inUse ? t2("settings.transcribe.whisperWith", { model: t2(MODEL_ROW_TEXT[status.model.inUse].name) }) : engineName2(status?.chosen?.dictation) })
      ] }),
      nothing && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "alert", style: { ...hint$1, color: "var(--cth-ink-900)" }, "data-transcribe-nothing": true, children: t2("settings.transcribe.nothingCanTranscribe") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(EngineLine, { shared }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ModelRows, { shared, models }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(GroqFields, { shared, config: config2 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
        display: "flex",
        flexDirection: "column",
        gap: 10,
        paddingTop: 16,
        marginTop: 6,
        borderTop: "1px solid var(--cth-ink-100)"
      }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(VocabularyLines, { shared }) })
    ] })
  ] });
}
function Toggle({ on, onChange, label: label2 }) {
  const { t: t2 } = useTranslation();
  const skin = useAppSkin();
  if (skin === "professional") return /* @__PURE__ */ jsxRuntimeExports.jsx(Switch, { on, onChange, label: label2 });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: on ? "primary" : "default", title: label2, onClick: () => onChange(!on), dataAttrs: { "data-toggle": on ? "on" : "off" }, children: on ? t2("common.on") : t2("common.off") });
}
function EngineLine({ shared }) {
  const { t: t2 } = useTranslation();
  const { cfg, status, save } = shared;
  const engines = [
    { value: "auto", label: t2("settings.transcribe.engineAuto") },
    { value: "whisper", label: t2("settings.transcribe.engineWhisper"), disabled: !!status && !status.engines?.whisper },
    // 0.5.8: Moonshine Medium, dictation only; offered once its model is on disk.
    ...status && status.moonshine?.helper !== false ? [{ value: "moonshine", label: t2("settings.transcribe.engineMoonshine") + (!status.engines?.moonshine ? ` (${t2("settings.transcribe.needsMoonshine")})` : ""), disabled: !status.engines?.moonshine }] : [],
    { value: "groq", label: t2("settings.transcribe.engineGroq") + (status && !status.engines?.groq ? ` (${t2("settings.transcribe.needsGroqKey")})` : ""), disabled: !!status && !status.engines?.groq },
    { value: "apple", label: t2("settings.transcribe.engineApple") + (status && !status.engines?.apple ? ` (${t2("settings.transcribe.needsMac26")})` : ""), disabled: !!status && !status.engines?.apple }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Line$2, { label: t2("settings.transcribe.engine"), info: t2("settings.transcribe.engineHint"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectBox, { value: cfg.engine, ariaLabel: t2("settings.transcribe.engine"), options: engines, onChange: (v2) => {
    void save({ engine: v2 });
  }, style: { maxWidth: 240 } }) });
}
function useModelDownloads(shared) {
  const { t: t2 } = useTranslation();
  const [download, setDownload] = reactExports.useState(null);
  const [error, setError] = reactExports.useState(null);
  const fetching = reactExports.useRef(false);
  reactExports.useEffect(() => window.cth.onTranscribeDownloadProgress?.((p) => {
    if (isDownloadId(p.id)) setDownload({ id: p.id, received: p.received, total: p.total });
  }) ?? void 0, []);
  const fetchModel = async (id) => {
    if (fetching.current) return;
    fetching.current = true;
    setError(null);
    setDownload({ id, received: 0, total: null });
    const r6 = await window.cth.transcribeDownloadModel(id);
    fetching.current = false;
    setDownload(null);
    await shared.refresh();
    if (r6?.ok) {
      void shared.save(id === "moonshine" ? { engine: "moonshine" } : { model: id, ...shared.cfg.engine === "moonshine" ? { engine: "auto" } : {} });
      return;
    }
    const size = id === "moonshine" ? MOONSHINE_MB : DOWNLOADABLE_MODELS.find((m) => m.id === id)?.mb ?? 0;
    const where = id === "moonshine" ? shared.status?.moonshine?.path ?? "" : shared.status?.model?.path?.[id] ?? "";
    setError({ id, text: t2(downloadFailureKey(r6?.code), { error: r6?.error, folder: folderOf(where), size }) });
  };
  const running = shared.status?.model?.downloading;
  reactExports.useEffect(() => {
    if (isDownloadId(running) && !fetching.current) void fetchModel(running);
  }, [running]);
  return { download, error, fetchModel };
}
function ModelRows({ shared, models }) {
  const { t: t2 } = useTranslation();
  const { cfg, live: live2, status, save } = shared;
  const busy = models.download !== null;
  const moonPending = cfg.engine !== live2.engine && cfg.engine === "moonshine";
  const picked2 = moonPending ? "moonshine" : cfg.model !== live2.model ? cfg.model : status?.chosen?.dictation === "moonshine" ? "moonshine" : status?.chosen?.dictation === "whisper" ? status?.model?.inUse ?? null : null;
  const ids = ["small", "base", "turbo"];
  const useWhisper = (id) => {
    void save({ model: id, ...cfg.engine === "moonshine" ? { engine: "auto" } : {} });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Line$2, { label: t2("settings.transcribe.model"), info: t2("settings.transcribe.modelHint"), stack: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 8, width: "100%" }, children: [
    status && status.moonshine?.helper !== false && /* @__PURE__ */ jsxRuntimeExports.jsx(MoonshineRow, { shared, models, inUse: picked2 === "moonshine", busy }),
    ids.map((id) => {
      const installed = status?.model?.installed?.[id] ?? false;
      const mine = models.download?.id === id ? models.download : null;
      const percent = mine && mine.total ? Math.round(100 * mine.received / mine.total) : null;
      const error = models.error?.id === id && !mine && !installed ? models.error.text : "";
      const inUse = picked2 === id;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-transcribe-model-row": id, style: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 8, minWidth: 0 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2, flex: "1 1 240px", minWidth: 0 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12.5, color: "var(--cth-ink-900)" }, children: t2(MODEL_ROW_TEXT[id].name) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: hint$1, children: t2(MODEL_ROW_TEXT[id].desc) }),
          error && /* @__PURE__ */ jsxRuntimeExports.jsx(Rattled, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { role: "alert", style: { ...hint$1, color: "var(--cth-ink-900)" }, "data-transcribe-download-error": true, children: error }) })
        ] }),
        installed ? inUse ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "outline", children: t2("settings.transcribe.inUse") }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: busy, onClick: () => useWhisper(id), dataAttrs: { "data-transcribe-use": id }, children: t2("settings.transcribe.use") }) : mine ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 8, flexShrink: 0 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: hint$1, "data-transcribe-download": true, children: percent === null ? t2("settings.transcribe.downloading") : t2("settings.transcribe.downloadingPct", { pct: percent }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "ghost", onClick: () => {
            void window.cth.transcribeCancelDownload();
          }, dataAttrs: { "data-transcribe-download-cancel": "" }, children: t2("settings.transcribe.downloadCancel") })
        ] }) : isDownloadableModel(id) ? /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: busy, onClick: () => {
          void models.fetchModel(id);
        }, dataAttrs: { "data-transcribe-download-start": id }, children: t2("settings.transcribe.download") }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: hint$1, children: t2("settings.transcribe.modelMissing") })
      ] }, id);
    })
  ] }) });
}
function MoonshineRow({ shared, models, inUse, busy }) {
  const { t: t2 } = useTranslation();
  const { status, save } = shared;
  const installed = status?.moonshine?.installed ?? false;
  const mine = models.download?.id === "moonshine" ? models.download : null;
  const percent = mine && mine.total ? Math.round(100 * mine.received / mine.total) : null;
  const error = models.error?.id === "moonshine" && !mine && !installed ? models.error.text : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-transcribe-model-row": "moonshine", style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, minWidth: 0 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12.5, color: "var(--cth-ink-900)" }, children: t2("settings.transcribe.modelMoonshine") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: hint$1, children: t2("settings.transcribe.modelMoonshineDesc") }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx(Rattled, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { role: "alert", style: { ...hint$1, color: "var(--cth-ink-900)" }, "data-transcribe-download-error": true, children: error }) })
    ] }),
    installed ? inUse ? /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "outline", children: t2("settings.transcribe.inUse") }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: busy, onClick: () => {
      void save({ engine: "moonshine" });
    }, dataAttrs: { "data-transcribe-use": "moonshine" }, children: t2("settings.transcribe.use") }) : mine ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 8, flexShrink: 0 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: hint$1, "data-transcribe-download": true, children: percent === null ? t2("settings.transcribe.downloading") : t2("settings.transcribe.downloadingPct", { pct: percent }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "ghost", onClick: () => {
        void window.cth.transcribeCancelDownload();
      }, dataAttrs: { "data-transcribe-download-cancel": "" }, children: t2("settings.transcribe.downloadCancel") })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: busy, onClick: () => {
      void models.fetchModel("moonshine");
    }, dataAttrs: { "data-transcribe-download-start": "moonshine" }, children: t2("settings.transcribe.download") })
  ] });
}
function SuggestSmall({ shared, models }) {
  const { t: t2 } = useTranslation();
  const { status, live: live2 } = shared;
  const [closed, setClosed] = reactExports.useState(false);
  if (!status || closed || live2.dismissed.includes("suggestSmall")) return null;
  if (status.model.installed.small || models.download?.id === "small") return null;
  if (status.moonshine?.helper) return null;
  if (!status.engines.whisper && !status.model.installed.base) return null;
  const close = () => {
    setClosed(true);
    void window.cth.transcribeSetConfig({ dismissed: [...live2.dismissed, "suggestSmall"] }).then((r6) => shared.setStatus(r6.status)).catch(() => void 0);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-transcribe-suggest-small": true, role: "note", style: { display: "flex", alignItems: "center", gap: 8, padding: "6px 8px", borderRadius: 8, border: "1px solid var(--cth-ink-300)", fontSize: 12 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1, minWidth: 0, color: "var(--cth-ink-900)" }, children: t2("settings.transcribe.suggestSmall") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "primary", disabled: models.download !== null, onClick: () => {
      void models.fetchModel("small");
    }, children: t2("settings.transcribe.download") }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "ghost", title: t2("settings.transcribe.suggestClose"), onClick: close, dataAttrs: { "data-transcribe-suggest-close": "" }, children: "×" })
  ] });
}
function GroqFields({ shared, config: config2 }) {
  const { t: t2 } = useTranslation();
  const page = useSettingsDraft();
  const hasGroqKey = useStore((s) => s.hasGroqKey);
  const [draft, setDraft] = reactExports.useState("");
  const savedModel = config2?.freeflowModel || DEFAULT_GROQ_MODEL;
  const [model, setModel] = reactExports.useState(savedModel);
  const waitingKey = !!page?.hasTask("groqKey");
  const waitingModel = !!page?.hasTask("groqModel");
  reactExports.useEffect(() => {
    if (!waitingKey) setDraft("");
  }, [waitingKey]);
  reactExports.useEffect(() => {
    if (!waitingModel) setModel(savedModel);
  }, [waitingModel, savedModel]);
  const typeKey = (v2) => {
    setDraft(v2);
    if (!page) return;
    const key = v2.trim();
    page.setTask("groqKey", key ? async () => {
      const r6 = await saveGroqKey(key);
      if (!r6.ok) throw new Error(t2("settings.voice.couldNotSave"));
      await shared.refresh();
    } : null);
  };
  const pickModel = (v2) => {
    setModel(v2);
    page?.setTask("groqModel", v2 !== savedModel ? async () => {
      const r6 = await window.cth.freeflowSetConfig({ model: v2 });
      if (!r6?.ok) throw new Error(r6?.error || t2("integrations.couldNotSave"));
    } : null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Field$1,
      {
        label: hasGroqKey ? `${t2("settings.voice.groqKey")} ${t2("aiEngines.setCheck")}` : t2("settings.voice.groqKey"),
        hint: hasGroqKey ? t2("settings.transcribe.keyOk", "Groq key on file.") : t2("settings.transcribe.keyMissing", "No Groq key. Groq is used only when no model on this machine can run, or when you pick it."),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-groq-key-entry": true, style: { display: "flex", gap: 8, alignItems: "center", maxWidth: 480 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "password",
            value: draft,
            autoComplete: "off",
            onChange: (e) => typeKey(e.target.value),
            onKeyDown: (e) => {
              if (isComposingKey(e)) return;
              if (e.key === "Enter") e.preventDefault();
            },
            placeholder: waitingKey && !draft ? t2("settings.transcribe.keyWaiting", "Key typed, saved when you press Save") : hasGroqKey ? t2("aiEngines.keyStoredPlaceholder") : t2("settings.voice.groqPlaceholder"),
            "aria-label": t2("settings.voice.groqKey"),
            style: { ...inputStyle$3, flex: 1, minWidth: 0 }
          }
        ) })
      }
    ),
    (hasGroqKey || shared.cfg.engine === "groq") && /* @__PURE__ */ jsxRuntimeExports.jsx(Line$2, { label: t2("settings.voice.model"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      SelectBox,
      {
        value: model,
        ariaLabel: t2("settings.voice.model"),
        style: { maxWidth: 220 },
        onChange: pickModel,
        options: [{ value: "whisper-large-v3-turbo", label: t2("settings.voice.fast") }, { value: "whisper-large-v3", label: t2("settings.voice.accurate") }]
      }
    ) })
  ] });
}
function VocabularyLines({ shared }) {
  const { t: t2 } = useTranslation();
  const { cfg, status, save } = shared;
  const [text2, setText] = reactExports.useState(cfg.customWords.join("\n"));
  const words2 = cfg.customWords.join("\n");
  reactExports.useEffect(() => {
    setText((cur2) => cleanCustomWords(cur2).join("\n") === words2 ? cur2 : words2);
  }, [words2]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Line$2, { label: t2("settings.transcribe.vocabulary"), info: t2("settings.transcribe.vocabularyDesc", { count: SHIPPED_VOCABULARY.length }), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Toggle, { on: cfg.defaultVocabulary, label: t2("settings.transcribe.vocabulary"), onChange: (next) => save({ defaultVocabulary: next }) }) }),
    cfg.defaultVocabulary && /* @__PURE__ */ jsxRuntimeExports.jsx(DefaultWords, { shared }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Line$2, { label: t2("settings.transcribe.customWords"), info: t2("settings.transcribe.customWordsInfo", "Names and words the engines should spell your way, one per line."), stack: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "textarea",
        {
          value: text2,
          rows: 4,
          "data-transcribe-words": true,
          onChange: (e) => {
            setText(e.target.value);
            save({ customWords: cleanCustomWords(e.target.value) });
          },
          placeholder: t2("settings.transcribe.customWordsPlaceholder"),
          "aria-label": t2("settings.transcribe.customWords"),
          style: { ...textareaStyle$2, width: "100%", fontFamily: "var(--cth-font-mono)", fontSize: 12 }
        }
      ),
      status && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 11.5, color: "var(--cth-ink-500)" }, children: t2("settings.transcribe.wordsCount", { total: status.words.total, custom: status.words.custom, whisper: status.words.whisperKept }) })
    ] })
  ] });
}
function DefaultWords({ shared }) {
  const { t: t2 } = useTranslation();
  const { cfg, save } = shared;
  const hidden = reactExports.useMemo(() => new Set(cfg.hiddenDefaults.map((w2) => w2.toLowerCase())), [cfg.hiddenDefaults]);
  const shown2 = SHIPPED_VOCABULARY.filter((w2) => !hidden.has(w2.toLowerCase()));
  const removed = SHIPPED_VOCABULARY.length - shown2.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Line$2, { label: t2("settings.transcribe.defaultWords", "Default words"), info: t2("settings.transcribe.defaultWordsInfo", "Shipped with the app, most said first. Remove any you never say; your own words always come first."), stack: true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexWrap: "wrap", gap: 4, maxHeight: 132, overflowY: "auto" }, "data-transcribe-default-words": true, children: shown2.map((w2) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Chip$2,
      {
        tone: "outline",
        title: t2("settings.transcribe.defaultTag", "default"),
        ariaLabel: t2("settings.transcribe.removeWord", { word: w2, defaultValue: `Remove ${w2}` }),
        onClick: () => {
          void save({ hiddenDefaults: [...cfg.hiddenDefaults, w2] });
        },
        children: [
          w2,
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, style: { marginInlineStart: 2 }, children: "×" })
        ]
      },
      w2
    )) }),
    removed > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "ghost", onClick: () => {
      void save({ hiddenDefaults: [] });
    }, dataAttrs: { "data-transcribe-restore-words": String(removed) }, children: t2("settings.transcribe.restoreWords", { count: removed, defaultValue: `Put back ${removed} removed` }) })
  ] });
}
function ClassicDictationSettings({ config: config2 }) {
  const shared = useTranscribeShared(config2);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-classic-dictation": true, style: { width: "100%", minWidth: 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(DictationPanel, { shared, config: config2 }) });
}
const MUTED$6 = { fontSize: 11.5, lineHeight: 1.45, color: "var(--cth-ink-500)" };
function dayLabel(day, lang) {
  const d = /* @__PURE__ */ new Date(`${day}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return day;
  try {
    return d.toLocaleDateString(lang, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  } catch {
    return day;
  }
}
function platform() {
  const p = typeof window !== "undefined" ? window.cth?.platform : "";
  return typeof p === "string" ? p : "";
}
function CloudExportRow({ deleted }) {
  const { t: t2, i18n } = useTranslation();
  const [info, setInfo] = reactExports.useState(null);
  const [state2, setState2] = reactExports.useState({ phase: "idle" });
  const read2 = reactExports.useCallback(() => {
    void window.cth.cloudExportInfo().then(setInfo, () => setInfo({ ok: false, error: "offline" }));
  }, []);
  reactExports.useEffect(() => {
    read2();
    void window.cth.cloudExportState().then(setState2, () => void 0);
    return window.cth.onCloudExport(setState2);
  }, [read2]);
  if (!info) return null;
  const foot = /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: MUTED$6, children: t2("pro.cloud.export.left", { deleted }) });
  const box2 = (children) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-cloud-export": true, style: { display: "flex", flexDirection: "column", gap: 8, padding: "10px 12px", border: "1px solid var(--cth-ink-300)", borderRadius: 10, marginTop: 8 }, children });
  if (!info.ok) {
    return box2(
      /* @__PURE__ */ jsxRuntimeExports.jsx(Notice$3, { tone: "waiting", word: t2("pro.cloud.export.failed.word"), action: /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: read2, children: t2("pro.cloud.button.tryAgain") }), children: t2("pro.cloud.export.failed.noAnswer") })
    );
  }
  if (!info.export) {
    return box2(
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-cloud-export-none": true, style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13 }, children: t2("pro.cloud.export.none.head") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: MUTED$6, children: [
          t2("pro.cloud.export.none.text"),
          " ",
          t2("pro.cloud.export.writeToUs")
        ] })
      ] })
    );
  }
  const ex = info.export;
  const day = dayLabel(ex.day, i18n.language);
  const size = sizeLabel(ex.size, t2);
  const download = (kind = "primary") => /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind, onClick: () => {
    void window.cth.cloudExportDownload(t2("pro.cloud.export.fileName", { day })).then(setState2, () => void 0);
  }, children: t2("pro.cloud.export.download") });
  const tryAgain = /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: () => {
    void window.cth.cloudExportDownload(t2("pro.cloud.export.fileName", { day })).then(setState2, () => void 0);
  }, children: t2("pro.cloud.button.tryAgain") });
  let sub = t2("pro.cloud.export.what", { size });
  let right = download();
  let mid = null;
  if (state2.phase === "downloading") {
    const total = state2.size || ex.size;
    const pct = total > 0 ? Math.min(100, Math.round(state2.done / total * 100)) : 0;
    right = /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: () => {
      void window.cth.cloudExportCancel().then(setState2, () => void 0);
    }, children: t2("pro.dialog.cancel") });
    mid = /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1, display: "block", height: 6, borderRadius: 3, background: "var(--cth-ink-300)", overflow: "hidden" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { display: "block", height: "100%", width: `${pct}%`, background: "var(--cth-status-thinking)" } }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { ...MUTED$6, fontVariantNumeric: "tabular-nums" }, children: t2("pro.cloud.export.progress", { done: sizeLabel(state2.done, t2), size: sizeLabel(total, t2) }) })
    ] });
  } else if (state2.phase === "saved") {
    const parts2 = state2.path.split(/[\\/]/);
    const file2 = parts2.pop() ?? state2.path;
    const folder = parts2.pop() ?? "";
    sub = t2("pro.cloud.export.saved", { folder, file: file2 });
    const showIn = platform() === "darwin" ? "pro.files.showIn.darwin" : platform() === "win32" ? "pro.files.showIn.win32" : "pro.files.showIn.other";
    right = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "ok", children: t2("pro.cloud.export.savedChip") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", kind: "ghost", onClick: () => {
        void window.cth.cloudExportShow();
      }, children: t2(showIn) }),
      download("ghost")
    ] });
  } else if (state2.phase === "failed" && state2.why !== "none") {
    right = tryAgain;
    const [word, text2] = state2.why === "altered" ? [t2("pro.cloud.export.altered.word"), `${t2("pro.cloud.export.altered.text", { day })} ${t2("pro.cloud.export.altered.ifSame")}`] : state2.why === "space" ? [t2("pro.cloud.export.space.word"), t2(platform() === "darwin" ? "pro.cloud.export.space.darwin" : "pro.cloud.export.space.other", { size: sizeLabel(state2.size ?? ex.size, t2) })] : [t2("pro.cloud.export.failed.word"), t2(state2.why === "stopped" ? "pro.cloud.export.failed.stopped" : "pro.cloud.export.failed.noAnswer")];
    mid = /* @__PURE__ */ jsxRuntimeExports.jsx(Notice$3, { tone: "waiting", word, children: text2 });
  }
  return box2(
    /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "flex-start", gap: 10 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--cth-ink-500)", marginTop: 2, display: "inline-flex" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "doc", size: 16 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 2 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13 }, children: t2("pro.cloud.export.head", { day }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MUTED$6, children: sub })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { display: "flex", gap: 6, flexShrink: 0, alignItems: "center" }, children: right })
      ] }),
      mid,
      foot
    ] })
  );
}
const DEVELOPER_SECTION = "Developer";
function settingsNavFor(sections, devBuild) {
  return sections.filter((s) => s !== DEVELOPER_SECTION || devBuild);
}
function CloudOfficeSizeSection() {
  const { t: t2, i18n } = useTranslation();
  const enable = useCloudEnable();
  const ready2 = enable.state?.kind === "ready";
  const [sizes, setSizes] = reactExports.useState(null);
  const [notRead, setNotRead] = reactExports.useState(false);
  const [pick2, setPick] = reactExports.useState(null);
  const [asking2, setAsking] = reactExports.useState(false);
  const [busy, setBusy] = reactExports.useState(false);
  const [result, setResult] = reactExports.useState(null);
  const [diskRun, setDiskRun] = reactExports.useState(false);
  const restarting = enable.state?.kind === "ready" && enable.state.restarting === true;
  const wasRestarting = reactExports.useRef(false);
  reactExports.useEffect(() => {
    if (restarting) wasRestarting.current = true;
    else if (wasRestarting.current) {
      wasRestarting.current = false;
      setDiskRun(false);
    }
  }, [restarting]);
  const read2 = reactExports.useCallback(async () => {
    const a = await window.cth.cloudOfficeSizes();
    if (!a.ok) {
      setNotRead(true);
      return;
    }
    setNotRead(false);
    setSizes(a.sizes);
    setPick(a.sizes.now);
  }, []);
  reactExports.useEffect(() => {
    void refreshCloudEnable();
  }, []);
  reactExports.useEffect(() => {
  }, [ready2, read2]);
  return null;
}
const K$5 = "settings.billing";
const MUTED$3 = { fontSize: 12, lineHeight: 1.45, color: "var(--cth-ink-500)", margin: 0 };
const ROW$1 = { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 };
const NUM = { fontVariantNumeric: "tabular-nums" };
const DAYS = { ...MUTED$3, color: "var(--cth-ink-900)", fontWeight: 600 };
function Card$1({ plan, current: current2, name: name2, price, per, lines, was, extra }) {
  const { t: t2 } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-billing-plan": plan,
      "data-billing-current": current2 ? "" : void 0,
      "aria-current": current2 ? "true" : void 0,
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 8,
        padding: 14,
        borderRadius: 10,
        minWidth: 0,
        border: `1px solid ${current2 ? "var(--cth-accent)" : "var(--cth-ink-300)"}`,
        background: current2 ? "var(--cth-accent-soft)" : "var(--cth-cream-50)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { ...ROW$1, alignItems: "flex-start" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { style: { fontSize: 14 }, children: name2 }),
          current2 && /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "ok", children: t2(`${K$5}.current`) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "flex", alignItems: "baseline", gap: 4, minHeight: 26 }, "data-billing-price": plan, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { style: { fontSize: 20, ...NUM }, children: price }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MUTED$3, children: per })
        ] }),
        was && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: MUTED$3, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("del", { children: was }),
          " · ",
          t2("paywall.v2.pro.launch")
        ] }),
        lines.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12.5, lineHeight: 1.45 }, children: l }, l)),
        extra
      ]
    }
  );
}
function BillingSection() {
  const { t: t2, i18n } = useTranslation();
  const money = reactExports.useCallback((m) => ltrAmount(fmtMoney$1(m)), []);
  const [view2, setView] = reactExports.useState(null);
  const [opened, setOpened] = reactExports.useState(null);
  const mode = useTeamsMode();
  const { license } = useSoloLicense();
  const load2 = reactExports.useCallback(async () => {
    const r6 = await window.cth.billingPlanView?.().catch(() => null);
    if (r6?.ok) setView(r6.value);
  }, []);
  reactExports.useEffect(() => {
    void load2();
  }, [load2]);
  reactExports.useEffect(() => {
    const onFocus = () => {
      void load2();
    };
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [load2]);
  const current2 = currentPlan({ inTeam: isInOrg(mode), view: view2, licenceAdmits: proGateAdmits(mode, license) });
  const prices = monthlyPrices(view2);
  const max = maxDisplayPrices(view2);
  const per = t2(`${K$5}.perMonth`);
  const base2 = view2?.prices.cloud.base ?? null;
  const cloudLines = [t2(`${K$5}.plan.cloud.blurb`)];
  if (!max.own) cloudLines.unshift(t2("paywall.v2.cloud.parts", { pro: money(LIST_PRICES.proLaunch.monthly), office: money(LIST_PRICES.cloudOfficeLaunch.monthly) }));
  if (max.own) cloudLines.unshift(t2(`${K$5}.grandfathered`));
  if (base2) cloudLines.push(t2(`${K$5}.size.words`, { cpus: base2.cpus, memory: memoryLabel(base2.memoryMb), disk: base2.diskGb }));
  const when = (iso) => new Date(iso).toLocaleDateString(i18n.language);
  const term = endingTerm(view2);
  const day = (iso) => new Date(iso).toLocaleDateString(i18n.language, { day: "numeric", month: "short", year: "numeric" });
  const dashboard = async () => {
    const r6 = await window.cth.billingPortalOpen?.().catch(() => null);
    setOpened(r6?.ok ? "dashboard" : "failed");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(CollapsibleSection, { id: "billing", title: t2(`${K$5}.title`), defaultOpen: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14, maxWidth: 760 }, "data-billing": true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 10 }, "data-billing-plans": true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card$1, { plan: "free", current: current2 === "free", name: t2(`${K$5}.plan.free.name`), price: money({ amountMinor: 0, currency: "USD" }), per, lines: [t2(`${K$5}.plan.free.blurb`)] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card$1, { plan: "pro", current: current2 === "pro", name: t2(`${K$5}.plan.pro.name`), price: money(prices.pro), was: !view2?.grandfathered ? money(LIST_PRICES.pro.monthly) : void 0, per, lines: [t2(`${K$5}.plan.pro.blurb`)] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card$1, { plan: "cloud", current: current2 === "cloud", name: `${t2(`${K$5}.plan.cloud.name`)} · ${t2("paywall.v2.cloud.bundle")}`, price: money(prices.cloud), was: !max.own ? money(LIST_PRICES.cloud.monthly) : void 0, per, lines: cloudLines }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card$1, { plan: "teams", current: current2 === "teams", name: t2(`${K$5}.plan.teams.name`), price: money(prices.teamsSeat), per: t2(`${K$5}.perSeatMonth`), lines: [t2(`${K$5}.plan.teams.blurb`)], extra: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gap: 6, borderTop: "1px solid var(--cth-ink-300)", paddingTop: 8 }, "data-billing-cloud-addon": true, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: t2("paywall.v2.teams.cloudAddon") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: money(LIST_PRICES.teamsCloud.monthly) }),
          " ",
          t2(`${K$5}.perSeatMonth`)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MUTED$3, children: t2("paywall.v2.teams.cloudOnTop") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MUTED$3, children: t2("paywall.v2.teams.cloudMachine") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MUTED$3, children: t2("paywall.v2.cloud.os", { os: CLOUD_OS }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: MUTED$3, children: t2("paywall.v2.teams.cloudAgents") })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: MUTED$3, "data-billing-tax": true, children: t2(`${K$5}.plusTax`) }),
    view2 && (view2.endsAt || view2.grandfathered) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 4 }, "data-billing-mine": true, children: [
      view2.endsAt && view2.plan !== "free" && (term ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: DAYS, "data-billing-days-left": term.days, children: t2("pro.plan.daysLeft", { plan: t2(`${K$5}.plan.${view2.plan}.name`), count: term.days, date: day(term.endsAt) }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: MUTED$3, children: t2(`${K$5}.endsAt`, { date: when(view2.endsAt) }) })),
      view2.cloud?.cancelAtEnd && view2.endsAt && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: MUTED$3, children: t2(`${K$5}.cancelAtEnd`, { date: when(view2.endsAt) }) }),
      view2.grandfathered && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: MUTED$3, "data-billing-grandfathered": true, children: t2(`${K$5}.grandfathered`) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "primary", onClick: () => void dashboard(), dataAttrs: { "data-billing-dashboard": "" }, children: t2(`${K$5}.dashboard`) }) }),
    opened && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: MUTED$3, "data-billing-opened": opened, children: t2(opened === "dashboard" ? `${K$5}.manageOpened` : `${K$5}.notOpened`) })
  ] }) });
}
function freeflowKey(apiKey, model) {
  return JSON.stringify([apiKey, model]);
}
const openAiBroker = {
  set: (backend, key) => window.cth.providerKeySet({ backend, key }),
  clear: (backend) => window.cth.providerKeyClear(backend)
};
function clearLocalState() {
  try {
    const keys2 = [];
    for (let i8 = 0; i8 < window.localStorage.length; i8++) {
      const k2 = window.localStorage.key(i8);
      if (k2 && k2.startsWith("cth.")) keys2.push(k2);
    }
    for (const k2 of keys2) window.localStorage.removeItem(k2);
  } catch {
  }
}
const DEV_BUILD = false;
const NAV_SECTIONS = settingsNavFor(["General", "Theme", "Prerequisites", "OpenCode", "Antigravity", "Agents & Models", ...[], "Autonomy & Budgets", "Temp Management", "Agent Browser", "Integrations", "Voice", "Dictation & Meetings", "Memory & Knowledge", "File sharing", "Brand Kit", "Project Management", "Backup Management", "Developer"], DEV_BUILD);
const navSectionsFor = (chrome2) => NAV_SECTIONS.filter((s) =>
  (s !== "Integrations" || chrome2 === "modal") && (!["File sharing", "Antigravity"].includes(s) || window.cth?.isWeb)
);
const NAV_SECTION_KEYS = {
  "General": "settings.nav.general",
  "Theme": "settings.nav.theme",
  "Prerequisites": "settings.nav.prerequisites",
  "OpenCode": "settings.nav.opencode",
  "Antigravity": "settings.nav.antigravity",
  "Agents & Models": "settings.nav.agentsModels",
  "Cloud Office": "settings.nav.cloudOffice",
  "Billing": "settings.nav.billing",
  "Autonomy & Budgets": "settings.nav.autonomyBudgets",
  "Temp Management": "settings.nav.tempManagement",
  "Agent Browser": "settings.nav.agentBrowser",
  "Integrations": "integrations.screen.title",
  "Voice": "settings.nav.voice",
  "Dictation & Meetings": "settings.nav.dictation",
  "Memory & Knowledge": "settings.nav.memoryKnowledge",
  "File sharing": "settings.nav.fileSharing",
  "Brand Kit": "settings.nav.brandKit",
  "Project Management": "settings.nav.projectManagement",
  "Backup Management": "settings.nav.backupManagement",
  "Developer": "settings.nav.developer"
};
const BrandKitSection = createBrandKitSection(reactExports, Btn, ProIcon);
const TempManagementSection = createTempManagementSection(reactExports, { Btn, Switch, Chip: Chip$2, proToast });
const AgentBrowserSection = createAgentBrowserSection(reactExports, { Btn, Switch, Chip: Chip$2, proToast });
function ProjectManagementSection({ chrome: chrome2, onOpen }) {
  const { t: t2 } = useTranslation();
  const { sectionHeadTight, panel, card: card2, errorText } = settingsChrome(chrome2);
  const [projects, setProjects] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(true);
  const [loadError, setLoadError] = reactExports.useState("");
  const [confirmation, setConfirmation] = reactExports.useState(null);
  const [actionError, setActionError] = reactExports.useState("");
  const [downloadError, setDownloadError] = reactExports.useState("");
  const [sharingKey, setSharingKey] = reactExports.useState(null);
  const [sharedProject, setSharedProject] = reactExports.useState(null);
  const [busy, setBusy] = reactExports.useState(false);
  const [note, setNote] = reactExports.useState("");
  const downloadKey = reactExports.useRef(null);
  const headingRef = reactExports.useRef(null);
  const confirmButtonRef = reactExports.useRef(null);
  const listRequest = reactExports.useRef(0);
  const confirmationId = reactExports.useId();
  const load = reactExports.useCallback(async (background = false) => {
    const request = ++listRequest.current;
    if (!background) {
      setLoading(true);
      setLoadError("");
    }
    try {
      const res = await window.cth.projectManagementList?.();
      if (!res?.ok || !Array.isArray(res.projects)) throw new Error(res?.error || "Could not load projects.");
      if (request === listRequest.current) {
        setProjects(res.projects);
        setLoadError("");
      }
    } catch (e) {
      if (!background && request === listRequest.current) setLoadError(errText$1(e));
    } finally {
      if (request === listRequest.current) setLoading(false);
    }
  }, []);
  reactExports.useEffect(() => {
    void load();
    return window.cth.onProjectsChanged?.(() => void load(true));
  }, [load]);
  reactExports.useEffect(() => {
    if (actionError) confirmButtonRef.current?.focus();
  }, [actionError]);
  reactExports.useEffect(() => window.cth.onProjectsDownloadError?.(({ key, error }) => {
    if (key === downloadKey.current) setDownloadError(error);
  }), []);
  const cancelRemoval = () => {
    setConfirmation(null);
    setActionError("");
    confirmation?.trigger.focus();
  };
  const download = (key) => {
    downloadKey.current = key;
    setDownloadError("");
    const link = document.createElement("a");
    link.href = window.cth.projectManagementDownloadUrl(key);
    link.download = "";
    document.body.append(link);
    link.click();
    link.remove();
  };
  const shareProject = async (project) => {
    if (!window.cth.fileShareProject || sharingKey) return;
    setSharingKey(project.key);
    setDownloadError("");
    setNote("");
    try {
      const res = await window.cth.fileShareProject(project.key);
      if (!res?.ok || !res.share) throw new Error(res?.error || "Could not share the project.");
      setSharedProject(res.share);
      proToast(`Shared ${res.share.name} in File sharing`, { tone: "ok" });
    } catch (e) {
      setDownloadError(errText$1(e));
    } finally {
      setSharingKey(null);
    }
  };
  const copySharedProject = (share) => {
    const details = share.password
      ? `${share.url}\n${t2("team.fileShare.password", { password: groupPassword(share.password) })}`
      : share.url;
    void navigator.clipboard.writeText(details).then(
      () => proToast(share.password ? t2("team.fileShare.copied") : "Link copied", { tone: "ok" }),
      () => setDownloadError("Clipboard unavailable. Select the link and password to copy them.")
    );
  };
  const remove = async (project) => {
    setBusy(true);
    setActionError("");
    setNote("");
    try {
      const res = await window.cth.projectManagementRemove?.(project.key, project.action);
      if (!res?.ok) throw new Error(res?.error || "Could not remove the project.");
      setProjects((rows) => rows.filter((row) => row.key !== project.key));
      setConfirmation(null);
      setNote(project.action === "trash" ? `Moved ${project.name} to Trash.` : `Removed ${project.name} from the list.`);
      headingRef.current?.focus();
      await load();
    } catch (e) {
      setActionError(errText$1(e));
    } finally {
      setBusy(false);
    }
  };
  const muted = { fontSize: 11, lineHeight: "16px", color: "var(--cth-ink-500)", overflowWrap: "anywhere" };
  const actions = { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" };
  const flatBtn = (kind = "default", disabled = false) => ({
    display: "inline-flex",
    alignItems: "center",
    gap: 5,
    padding: "4px 10px",
    border: "none",
    borderRadius: 0,
    cursor: disabled ? "default" : "pointer",
    opacity: disabled ? 0.5 : 1,
    fontFamily: "var(--cth-font-ui)",
    fontSize: 12,
    lineHeight: "16px",
    color: kind === "danger" ? "var(--cth-status-blocked)" : "var(--cth-ink-900)",
    background: kind === "danger" ? "var(--cth-paper-100)" : "var(--cth-cream-200)",
    boxShadow: `inset 0 0 0 1px ${kind === "danger" ? "var(--cth-status-blocked)" : "var(--cth-ink-300)"}`
  });
  const flatBadge = {
    fontFamily: "var(--cth-font-display)",
    fontSize: 8,
    letterSpacing: 0.5,
    padding: "2px 6px",
    whiteSpace: "nowrap",
    color: "var(--cth-ink-700)",
    background: "var(--cth-cream-200)",
    boxShadow: "inset 0 0 0 1px var(--cth-ink-300)"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-project-management": true, style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: headingRef, tabIndex: -1, style: { ...head, marginBottom: 0 }, children: t2("settings.nav.projectManagement", "Project Management") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: busy || loading || !!confirmation || !!sharingKey, onClick: () => void load(), style: flatBtn("default", busy || loading || !!confirmation || !!sharingKey), children: loadError ? "Retry" : "Refresh" })
    ] }),
    loading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "status", style: muted, children: "Loading projects…" }),
    loadError && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "alert", style: { ...errorText, overflowWrap: "anywhere" }, children: loadError }),
    downloadError && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "alert", style: { ...errorText, overflowWrap: "anywhere" }, children: downloadError }),
    note && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "status", style: { ...muted, color: "var(--cth-ink-700)" }, children: note }),
    sharedProject && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "status", style: { ...row$1, boxShadow: "inset 0 0 0 1.5px var(--cth-ink-500)" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-900)" }, children: `Shared ${sharedProject.name}` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: muted, children: "Added to Settings → File sharing" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { flex: 1, minWidth: 0, fontFamily: "var(--cth-font-mono)", fontSize: 11, color: "var(--cth-ink-700)", overflowWrap: "anywhere" }, children: [
          sharedProject.url,
          sharedProject.password && /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          sharedProject.password && t2("team.fileShare.password", { password: groupPassword(sharedProject.password) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => copySharedProject(sharedProject), style: flatBtn("default", false), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "copy", size: 12 }),
          sharedProject.password ? t2("team.fileShare.copy") : "Copy link"
        ] })
      ] })
    ] }),
    !loading && !loadError && projects?.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0, ...muted }, children: "No projects in this workspace yet." }),
    !!projects?.length && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { role: "list", style: { listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 6 }, children: projects.map((project) => {
      const asking = confirmation?.key === project.key;
      const trash = project.action === "trash";
      const actionLabel = trash ? "Move to Trash" : "Remove from list";
      const sharingThis = sharingKey === project.key;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { "data-project-management-row": true, style: { ...row$1, boxShadow: asking ? "inset 0 0 0 1.5px var(--cth-ink-500)" : "inset 0 0 0 1px var(--cth-ink-300)", minWidth: 0 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "flex-start", gap: 12, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flex: "1 1 220px", minWidth: 0, flexDirection: "column", gap: 3 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-900)", overflowWrap: "anywhere" }, children: project.name }),
              project.git && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: flatBadge, children: "GIT" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { dir: "ltr", style: { fontFamily: "var(--cth-font-mono)", fontSize: 11, color: "var(--cth-ink-500)", textAlign: "start", wordBreak: "break-all" }, children: project.path })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: actions, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", disabled: busy, onClick: () => onOpen(project.path), "aria-label": `Open ${project.name} in the editor`, style: flatBtn("default", busy), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "folder", size: 12 }),
              "Open"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", disabled: busy, onClick: () => download(project.key), "aria-label": `Download ${project.name} zip`, style: flatBtn("default", busy), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "download", size: 12 }),
              "Download"
            ] }),
            window.cth?.isWeb && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", disabled: busy || !!sharingKey, onClick: () => void shareProject(project), "aria-label": `Share ${project.name} zip`, style: flatBtn("default", busy || !!sharingKey), children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "share", size: 12 }),
              sharingThis ? "Sharing…" : "Share"
            ] }),
            project.action && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: busy || loading, "aria-label": `${actionLabel} (${project.name})`, "aria-expanded": asking, "aria-controls": asking ? confirmationId : void 0, onClick: (event) => {
              if (asking) cancelRemoval();
              else {
                setActionError("");
                setConfirmation({ key: project.key, trigger: event.currentTarget });
              }
            }, style: flatBtn("danger", busy || loading), children: actionLabel })
          ] })
        ] }),
        project.blockedReason && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: muted, children: project.blockedReason }),
        asking && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: confirmationId, role: "group", "aria-labelledby": `${confirmationId}-message`, style: { display: "flex", flexDirection: "column", gap: 8, paddingTop: 8, borderTop: "1px solid var(--cth-ink-300)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { id: `${confirmationId}-message`, style: { ...muted, color: "var(--cth-ink-900)" }, children: trash ? `Move ${project.name} and its files to Trash?` : `Remove ${project.name} from this workspace’s project list? The folder and its files stay where they are.` }),
          actionError && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { ...errorText, overflowWrap: "anywhere" }, role: "alert", children: actionError }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: actions, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: busy, onClick: cancelRemoval, autoFocus: true, style: flatBtn("default", busy), children: t2("common.cancel", "Cancel") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: busy, onClick: () => void remove(project), ref: confirmButtonRef, style: flatBtn("danger", busy), children: busy ? trash ? "Moving to Trash…" : "Removing…" : actionLabel })
          ] })
        ] })
      ] }, project.key);
    }) })
  ] });
}
function BackupManagementSection({ chrome: chrome2 }) {
  const { sectionHead: sectionHead2, panel, card: card2, warnTile, errorText, input: inputStyle2, statusDot } = settingsChrome(chrome2);
  const [status, setStatus] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(true);
  const [statusError, setStatusError] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState("");
  const [err, setErr] = reactExports.useState("");
  const [note, setNote] = reactExports.useState("");
  const [stopConfirm, setStopConfirm] = reactExports.useState(null);
  const [restorePrompt, setRestorePrompt] = reactExports.useState(null);
  const [deleteConfirm, setDeleteConfirm] = reactExports.useState(null);
  const [dirDraft, setDirDraft] = reactExports.useState("");
  const fileInputRef = reactExports.useRef(null);
  const load = reactExports.useCallback(async () => {
    setLoading(true);
    setStatusError("");
    try {
      const res = await window.cth.backupStatus?.();
      if (!Array.isArray(res?.backups)) {
        setStatusError(res?.error || "Backup status is unavailable. Select Refresh to try again.");
        return;
      }
      setStatus(res);
      setDirDraft(res.backupsDir || "");
    } catch (e) {
      setStatusError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }, []);
  reactExports.useEffect(() => {
    void load();
  }, [load]);
  const applyBackupDir = async (nextPath) => {
    setErr("");
    setNote("");
    setBusy("setdir");
    try {
      const res = await window.cth.backupSetDir?.(nextPath);
      if (!res?.ok) {
        setErr(res?.error || "Selected backup folder is not writable.");
        return;
      }
      setStatus((prev) => prev ? {
        ...prev,
        backupsDir: res.backupsDir,
        dirCheck: res.dirCheck,
        backups: res.backups ?? prev.backups
      } : prev);
      setDirDraft(res.backupsDir || "");
      setNote(`Backup folder verified & active: ${res.backupsDir}`);
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy("");
    }
  };
  const onBrowseBackupDir = async () => {
    const pick = await window.cth.chooseFolder?.({ mode: "dir" });
    if (!pick?.ok || !pick.path) return;
    setDirDraft(pick.path);
    await applyBackupDir(pick.path);
  };
  const onCreate = async (stopFirst = false) => {
    setErr("");
    setNote("");
    setBusy("create");
    try {
      const res = await window.cth.backupCreate?.(stopFirst);
      if (!res) {
        setErr("Backup request failed.");
        return;
      }
      if (res.needsStop) {
        setStopConfirm({ runningCount: res.runningCount || 0, runningPtys: res.runningPtys || [] });
        return;
      }
      if (!res.ok) {
        setErr(res.error || "Failed to create backup.");
        return;
      }
      setStopConfirm(null);
      setNote(`Backup created: ${res.backup?.name || "ok"}${res.stoppedAgents ? ` (paused & resumed ${res.stoppedAgents} active session(s))` : ""}`);
      await load();
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy("");
    }
  };
  const inspectRestore = async (name, targetHome) => {
    setErr("");
    setNote("");
    setBusy(`inspect:${name}`);
    try {
      const info = await window.cth.backupInspect?.(name, targetHome);
      if (!info?.ok) {
        setErr(info?.error || "Failed to inspect backup archive.");
        return;
      }
      setRestorePrompt({
        name,
        targetHome: info.targetHome || "",
        targetDirty: info.targetDirty,
        runningCount: info.runningCount || 0
      });
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy("");
    }
  };
  const onConfirmRestore = async () => {
    if (!restorePrompt?.targetDirty || busy) return;
    setErr("");
    setNote("");
    setBusy(`restore:${restorePrompt.name}`);
    try {
      const allowCleaning = restorePrompt.targetDirty.dirty || restorePrompt.runningCount > 0;
      const res = await window.cth.backupRestore?.(restorePrompt.name, allowCleaning, restorePrompt.targetHome || void 0);
      if (!res?.ok) {
        if (res?.needsClean) {
          setRestorePrompt((prev) => prev ? { ...prev, targetHome: res.targetHome || "", targetDirty: res.targetDirty, runningCount: res.runningCount || 0 } : prev);
          setErr("The destination or running systems changed. Review the updated details before restoring.");
        } else {
          setErr(res?.error || "Restore failed.");
        }
        return;
      }
      setNote("Restore complete — reloading Duman Office…");
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy("");
    }
  };
  const onDelete = async (name) => {
    setErr("");
    setNote("");
    setBusy(`delete:${name}`);
    try {
      const res = await window.cth.backupDelete?.(name);
      if (!res?.ok) {
        setErr(res?.error || "Delete failed.");
        return;
      }
      setDeleteConfirm(null);
      setNote(`Deleted ${name}`);
      await load();
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy("");
    }
  };
  const onImportFile = async (ev) => {
    const file = ev.target.files?.[0];
    ev.target.value = "";
    if (!file) return;
    setErr("");
    setNote("");
    setBusy("import");
    try {
      const res = await window.cth.backupImportFile?.(file);
      if (!res?.ok) {
        setErr(res?.error || "Import failed.");
        return;
      }
      setNote(`Imported backup: ${res.backup?.name || file.name}`);
      await load();
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy("");
    }
  };
  const backups = status?.backups ?? [];
  const runningCount = status?.runningCount ?? 0;
  const dirCheck = status?.dirCheck;
  const dirWritable = !loading && !statusError && !!dirCheck?.writable;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: sectionHead2, children: "Backup Management" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: panel, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12.5, fontWeight: 600, color: "var(--cth-ink-900)" }, children: "Backup Folder" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11.5, color: dirWritable ? "var(--cth-ink-700)" : "var(--cth-status-blocked)" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, style: statusDot(dirWritable) }),
              loading ? "Checking…" : statusError ? "Status unavailable" : dirWritable ? "Writable · ready" : dirCheck?.error || "Not writable"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
              id: "settings-backup-folder",
              name: "backupFolder",
              type: "text",
              "aria-label": "Backup Folder",
              value: dirDraft,
              onChange: (e) => setDirDraft(e.target.value),
              placeholder: status?.defaultBackupsDir || "~/backups",
              style: { ...inputStyle2, flex: 1, minWidth: 220, fontFamily: "var(--cth-font-mono)", fontSize: 12 }
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: !!busy, onClick: () => void onBrowseBackupDir(), children: "Choose…" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: !!busy || !dirDraft.trim(), onClick: () => void applyBackupDir(dirDraft.trim()), children: busy === "setdir" ? "Checking…" : "Check & Save" }),
            dirCheck?.isCustom && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: !!busy, onClick: () => void applyBackupDir(null), children: "Reset Default" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 1, background: "var(--cth-ink-300)" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, minWidth: 0 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, style: statusDot(runningCount === 0) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, color: "var(--cth-ink-900)", fontWeight: 500 }, children: loading || statusError || !status ? "Session status unavailable" : runningCount > 0 ? `${runningCount} active session(s) running` : "All agents & workers stopped" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { id: "settings-backup-import", name: "backupImport", ref: fileInputRef, type: "file", accept: ".tar.gz,.tgz,application/gzip", style: { display: "none" }, onChange: (e) => void onImportFile(e) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: !!busy || !dirWritable, onClick: () => fileInputRef.current?.click(), children: busy === "import" ? "Importing…" : "Import .tar.gz" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: !!busy || loading, onClick: () => void load(), children: "Refresh" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "primary", size: "sm", disabled: !!busy || !dirWritable, onClick: () => void onCreate(false), children: busy === "create" ? "Creating…" : "Create Backup" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 12, lineHeight: "17px", color: "var(--cth-ink-700)" }, children: "Warning: Taking a backup or restoring stops all running agents and background workers first so workspace files and SQLite state stay consistent." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 3, fontSize: 11.5, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [/* @__PURE__ */ jsxRuntimeExports.jsx("strong", { style: { color: "var(--cth-ink-700)" }, children: "Included: " }), status?.includedSummary ?? "Config, SQLite database, knowledge base, templates/themes, roster, hive agents, memories, board, tasks, projects."] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [/* @__PURE__ */ jsxRuntimeExports.jsx("strong", { style: { color: "var(--cth-ink-700)" }, children: "Excluded: " }), status?.excludedSummary ?? "Secret keys (broker-master.key, integration-secrets.json), live PTYs, git worktrees, runtime logs, bin scripts, fleet.json, auto roster-backups."] })
        ] })
      ] })
    ] }),
    stopConfirm && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { ...panel, borderColor: "var(--cth-status-blocked)" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 10, alignItems: "flex-start" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: warnTile, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "bell" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, display: "flex", flexDirection: "column", gap: 4 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, fontWeight: 600, color: "var(--cth-ink-900)" }, children: "Stop running agents before taking backup?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "17px", color: "var(--cth-ink-700)" }, children: `${stopConfirm.runningCount} active session(s) (${(stopConfirm.runningPtys || []).join(", ") || "workers"}) are still running. Stopping them prevents half-written board, task, or database files inside the backup.` })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: !!busy, onClick: () => setStopConfirm(null), children: "Cancel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "danger", size: "sm", disabled: !!busy, onClick: () => void onCreate(true), children: busy === "create" ? "Stopping & Backing Up…" : "Stop Systems & Create Backup" })
      ] })
    ] }),
    restorePrompt && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { ...panel, borderColor: "var(--cth-status-blocked)" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 10, alignItems: "flex-start" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: warnTile, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "bell" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, display: "flex", flexDirection: "column", gap: 6 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, fontWeight: 600, color: "var(--cth-ink-900)" }, children: `Restore ${restorePrompt.name}` }),
          restorePrompt.runningCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-status-blocked)" }, children: `${restorePrompt.runningCount} live system(s)/agent(s) will be stopped safely before restoring.` }),
          !restorePrompt.targetDirty ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { role: "status", style: { fontSize: 12, color: "var(--cth-ink-700)" }, children: busy.startsWith("inspect:") ? "Checking the destination folder…" : "Check the destination folder before restoring." }) : restorePrompt.targetDirty.dirty ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 12, lineHeight: "17px", color: "var(--cth-ink-700)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { style: { color: "var(--cth-status-blocked)" }, children: "Target folder is dirty: " }),
            `${restorePrompt.targetDirty.totalCount} leftover item(s) exist in ${restorePrompt.targetHome || "workspace"} (${restorePrompt.targetDirty.entries.slice(0, 8).join(", ")}${restorePrompt.targetDirty.totalCount > 8 ? ", …" : ""}). Leftover files from previous runs can break restored agents and must be removed cleanly before restore.`
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-700)" }, children: `Target workspace (${restorePrompt.targetHome || "default"}) is clean and ready.` }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "flex", flexDirection: "column", gap: 4, fontSize: 11.5, color: "var(--cth-ink-700)" }, children: [
            "Restore workspace folder",
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", {
              type: "text",
              value: restorePrompt.targetHome,
              disabled: !!busy,
              onChange: (e) => {
                setErr("");
                setRestorePrompt({ ...restorePrompt, targetHome: e.target.value, targetDirty: null, runningCount: 0 });
              },
              style: { ...inputStyle2, fontFamily: "var(--cth-font-mono)", fontSize: 12 }
            })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 8 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: !!busy, onClick: () => setRestorePrompt(null), children: "Cancel" }),
        !restorePrompt.targetDirty && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: !!busy || !restorePrompt.targetHome.trim(), onClick: () => void inspectRestore(restorePrompt.name, restorePrompt.targetHome.trim()), children: "Check folder" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "danger", size: "sm", disabled: !!busy || !restorePrompt.targetDirty, onClick: () => void onConfirmRestore(), children: busy.startsWith("restore:") ? "Restoring…" : restorePrompt.targetDirty?.dirty ? "Stop Systems, Clean Folder & Restore" : "Stop Systems & Restore" })
      ] })
    ] }),
    err && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: errorText, children: err }),
    statusError && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "alert", style: errorText, children: statusError }),
    note && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 12, color: "var(--cth-mint)" }, children: note }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: sectionHead2, children: status ? `Available Backups (${backups.length})` : "Available Backups" }),
      !status ? loading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: "Loading backups…" }) : backups.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { ...panel, fontSize: 12.5, color: "var(--cth-ink-500)" }, children: "No backups created yet. Click Create Backup above to save a compressed snapshot." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: backups.map((b) => {
        const m = b.manifest;
        const tsText = b.createdAtMs ? new Date(b.createdAtMs).toLocaleString() : "";
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: card2(restorePrompt?.name === b.name), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2, minWidth: 0, flex: 1 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12.5, fontWeight: 600, fontFamily: "var(--cth-font-mono)", color: "var(--cth-ink-900)", overflowWrap: "anywhere" }, children: b.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontSize: 11.5, color: "var(--cth-ink-500)" }, children: [
                tsText,
                " · ",
                formatBytesShort(b.sizeBytes),
                m?.godName ? ` · Orchestrator: ${m.godName}` : "",
                m?.harnessHome ? ` · ${m.harnessHome}` : ""
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6, flexShrink: 0, alignItems: "center" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("a", {
                href: window.cth.backupDownloadUrl?.(b.name),
                download: b.name,
                style: { textDecoration: "none" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", children: "Download" })
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: !!busy, onClick: () => void inspectRestore(b.name), children: busy === `inspect:${b.name}` ? "Checking…" : "Restore" }),
              deleteConfirm === b.name ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "danger", size: "sm", disabled: !!busy, onClick: () => void onDelete(b.name), children: busy === `delete:${b.name}` ? "Deleting…" : "Confirm" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: !!busy, onClick: () => setDeleteConfirm(null), children: "Cancel" })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "danger", size: "sm", disabled: !!busy, onClick: () => setDeleteConfirm(b.name), children: "Delete" })
            ] })
          ] })
        ] }, b.name);
      }) })
    ] })
  ] });
}
const McpRegistration = createMcpRegistration(reactExports, Switch);
function OpenCodeSettingsSection({ chrome: chrome2 }) {
  const { sectionHead: sectionHead2, panel, input: inputStyle2, statusDot, chip: chip2, errorText } = settingsChrome(chrome2);
  const [data, setData] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(false);
  const [busy, setBusy] = reactExports.useState("");
  const [err, setErr] = reactExports.useState("");
  const [adding, setAdding] = reactExports.useState(false);
  const [provId, setProvId] = reactExports.useState("");
  const [provName, setProvName] = reactExports.useState("");
  const [provBaseUrl, setProvBaseUrl] = reactExports.useState("");
  const [provApiKey, setProvApiKey] = reactExports.useState("");
  const [provEnv, setProvEnv] = reactExports.useState("");
  const [provModels, setProvModels] = reactExports.useState("");
  const [keyEditing, setKeyEditing] = reactExports.useState(null);
  const [keyDraft, setKeyDraft] = reactExports.useState("");
  const [editName, setEditName] = reactExports.useState("");
  const [editBaseUrl, setEditBaseUrl] = reactExports.useState("");
  const [editModels, setEditModels] = reactExports.useState("");
  const [removeConfirm, setRemoveConfirm] = reactExports.useState(null);
  const [addingMcp, setAddingMcp] = reactExports.useState(false);
  const [mcpName, setMcpName] = reactExports.useState("");
  const [mcpKind, setMcpKind] = reactExports.useState("remote");
  const [mcpUrl, setMcpUrl] = reactExports.useState("");
  const [mcpCmd, setMcpCmd] = reactExports.useState("");
  const [registration, setRegistration] = reactExports.useState(oauthDraft);
  const [mcpNoAuth, setMcpNoAuth] = reactExports.useState(false);
  const [mcpErr, setMcpErr] = reactExports.useState("");
  const [mcpRemoveConfirm, setMcpRemoveConfirm] = reactExports.useState(null);
  const [mcpAuth, setMcpAuth] = reactExports.useState(null);
  const [mcpCallbackDraft, setMcpCallbackDraft] = reactExports.useState("");
  const mcpAuthActive = !!mcpAuth?.id && ["starting", "approval", "verifying"].includes(mcpAuth.phase);

  reactExports.useEffect(() => {
    if (!mcpAuthActive || !mcpAuth?.id) return;
    let stopped = false;
    let timer;
    const poll = async () => {
      try {
        const r = await fetch(`/api/v1/opencode/mcps/auth/${encodeURIComponent(mcpAuth.id)}`, { cache: "no-store" });
        const d = await r.json();
        if (stopped) return;
        if (d?.ok) {
          if (d.phase === "connected") {
            setData(prev => prev && { ...prev, mcps: (prev.mcps ?? []).map(m =>
              m.name === d.mcpName && m.type === "remote" ? { ...m, connected: true } : m
            ) });
            setMcpAuth(null);
            proToast(`Signed in to ${d.mcpName}.`, { tone: "ok" });
            setMcpCallbackDraft("");
            return;
          }
          setMcpAuth(d);
          if (["failed", "cancelled", "expired"].includes(d.phase)) {
            setMcpCallbackDraft("");
            if (d.error) setErr(d.error);
            return;
          }
        }
      } catch {
      }
      if (!stopped) timer = window.setTimeout(poll, 1000);
    };
    timer = window.setTimeout(poll, 600);
    return () => { stopped = true; window.clearTimeout(timer); };
  }, [mcpAuthActive, mcpAuth?.id]);

  const load = reactExports.useCallback(async () => {
    setLoading(true);
    setErr("");
    try {
      const r = await fetch("/api/v1/opencode/overview", { cache: "no-store" });
      const d = await r.json();
      if (!d?.ok) setErr(d?.error || "Could not load OpenCode configuration.");
      else setData(d);
    } catch {
      setErr("Could not reach OpenCode settings endpoint.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch once on mount when user clicks OpenCode — never poll.
  reactExports.useEffect(() => {
    void load();
  }, [load]);

  const onAddProvider = async () => {
    if (!provId.trim()) return;
    setBusy("add");
    setErr("");
    try {
      const models = provModels.split(",").map((s) => s.trim()).filter(Boolean);
      const r = await fetch("/api/v1/opencode/providers", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          id: provId.trim(),
          name: provName.trim(),
          baseUrl: provBaseUrl.trim(),
          apiKey: provApiKey.trim(),
          envVar: provEnv.trim(),
          models
        })
      });
      const d = await r.json();
      if (!d?.ok) {
        setErr(d?.error || "Could not save provider.");
      } else {
        proToast(`Saved provider ${d.id}${d.backup ? " (backup saved)" : ""}.`, { tone: "ok" });
        setAdding(false);
        setProvId("");
        setProvName("");
        setProvBaseUrl("");
        setProvApiKey("");
        setProvEnv("");
        setProvModels("");
        await load();
      }
    } catch {
      setErr("Could not save provider.");
    } finally {
      setBusy("");
    }
  };

  const openEditProvider = (pr) => {
    if (keyEditing === pr.id) {
      setKeyEditing(null);
      return;
    }
    setKeyEditing(pr.id);
    setEditName(pr.name || pr.id);
    setEditBaseUrl(pr.baseURL || "");
    setEditModels(Array.isArray(pr.models) ? pr.models.join(", ") : "");
    setKeyDraft("");
  };

  const onSaveProviderEdit = async (pr) => {
    setBusy(`edit:${pr.id}`);
    setErr("");
    try {
      const models = editModels.split(/[\n,]+/).map((s) => s.trim()).filter(Boolean);
      const r = await fetch("/api/v1/opencode/providers", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          id: pr.id,
          name: editName.trim() || pr.id,
          baseUrl: editBaseUrl.trim(),
          apiKey: keyDraft.trim(),
          models,
          replaceModels: true
        })
      });
      const d = await r.json();
      if (!d?.ok) {
        setErr(d?.error || "Could not update provider.");
      } else {
        proToast(`Updated ${pr.id} (${models.length} ${models.length === 1 ? "model" : "models"}${keyDraft.trim() ? " · key updated" : ""}).`, { tone: "ok" });
        setKeyEditing(null);
        setKeyDraft("");
        await load();
        void refreshModelCatalog(true);
      }
    } catch {
      setErr("Could not update provider.");
    } finally {
      setBusy("");
    }
  };

  const onSaveKey = async (id) => {
    setBusy(`key:${id}`);
    setErr("");
    try {
      const r = await fetch(`/api/v1/opencode/providers/${encodeURIComponent(id)}/key`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ apiKey: keyDraft })
      });
      const d = await r.json();
      if (!d?.ok) {
        setErr(d?.error || "Could not save API key.");
      } else {
        proToast(d.hasApiKey ? `API key saved for ${id} (backup created).` : `API key cleared for ${id}.`, { tone: "ok" });
        setKeyEditing(null);
        setKeyDraft("");
        await load();
      }
    } catch {
      setErr("Could not save API key.");
    } finally {
      setBusy("");
    }
  };

  const onRemoveProvider = async (id) => {
    setBusy(`rm:${id}`);
    setErr("");
    try {
      const r = await fetch(`/api/v1/opencode/providers/${encodeURIComponent(id)}`, { method: "DELETE" });
      const d = await r.json();
      if (!d?.ok) {
        setErr(d?.error || "Could not remove provider.");
      } else {
        proToast(`Removed provider ${id} (backup saved).`, { tone: "ok" });
        setRemoveConfirm(null);
        await load();
      }
    } catch {
      setErr("Could not remove provider.");
    } finally {
      setBusy("");
    }
  };

  const onBackupNow = async () => {
    setBusy("backup");
    setErr("");
    try {
      const r = await fetch("/api/v1/opencode/backup", { method: "POST" });
      const d = await r.json();
      if (!d?.ok) setErr(d?.error || "Backup failed.");
      else {
        proToast(`OpenCode backup created: ${d.backup}`, { tone: "ok" });
        await load();
      }
    } catch {
      setErr("Backup failed.");
    } finally {
      setBusy("");
    }
  };

  const onRestore = async (name) => {
    setBusy(`restore:${name}`);
    setErr("");
    try {
      const r = await fetch("/api/v1/opencode/restore", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name })
      });
      const d = await r.json();
      if (!d?.ok) setErr(d?.error || "Restore failed.");
      else {
        proToast(`Restored ${name}.`, { tone: "ok" });
        await load();
      }
    } catch {
      setErr("Restore failed.");
    } finally {
      setBusy("");
    }
  };

  const onDeleteBackup = async (name) => {
    setBusy(`delbak:${name}`);
    setErr("");
    try {
      const r = await fetch(`/api/v1/opencode/backups/${encodeURIComponent(name)}`, { method: "DELETE" });
      const d = await r.json();
      if (!d?.ok) setErr(d?.error || "Could not remove backup.");
      else {
        proToast(`Removed backup ${name}.`, { tone: "ok" });
        await load();
      }
    } catch {
      setErr("Could not remove backup.");
    } finally {
      setBusy("");
    }
  };

  const useMcpPreset = ({ name, url, noAuth = false }) => {
    setMcpErr("");
    setMcpNoAuth(noAuth);
    setRegistration(oauthDraft(url));
    setMcpKind("remote");
    setMcpName(name);
    setMcpUrl(url);
    setAddingMcp(true);
  };
  const onAddMcp = async () => {
    if (!mcpName.trim()) return;
    if (isLeonardo && mcps.some(m => m.name === mcpName.trim() && !isLeonardoUrl(m.target))) {
      setMcpErr("That name belongs to another MCP server. Choose a different name.");
      return;
    }
    let registrationChanges = {};
    if (mcpKind === "remote" && !mcpNoAuth) {
      try {
        registrationChanges = oauthChanges(registration, registrationEnabled, hasRegistration);
      } catch (error) {
        setMcpErr(error.message);
        return;
      }
    }
    setBusy("add-mcp");
    setErr("");
    setMcpErr("");
    try {
      const command = mcpKind === "local" ? mcpCmd.trim().split(/\s+/).filter(Boolean) : [];
      const r = await fetch("/api/v1/opencode/mcps", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: mcpName.trim(),
          kind: mcpKind,
          url: mcpUrl.trim(),
          command,
          noAuth: mcpKind === "remote" && !isLeonardo && mcpNoAuth,
          ...registrationChanges
        })
      });
      const d = await r.json();
      if (!d?.ok) setMcpErr(d?.error || "Could not save MCP server.");
      else {
        proToast(`Saved MCP ${d.name}. Restart running OpenCode agents to load it.`, { tone: "ok" });
        setAddingMcp(false);
        setRegistration(oauthDraft());
        setMcpName("");
        setMcpUrl("");
        setMcpCmd("");
        setMcpNoAuth(false);
        setMcpErr("");
        await load();
      }
    } catch {
      setMcpErr("Could not save MCP server.");
    } finally {
      setBusy("");
    }
  };

  const onRemoveMcp = async (name, { logoutFirst = false } = {}) => {
    setBusy(`rm-mcp:${name}`);
    setErr("");
    try {
      if (logoutFirst) {
        try {
          await fetch(`/api/v1/opencode/mcps/${encodeURIComponent(name)}/logout`, { method: "POST" });
        } catch {
        }
      }
      const r = await fetch(`/api/v1/opencode/mcps/${encodeURIComponent(name)}`, { method: "DELETE" });
      const d = await r.json();
      if (!d?.ok) setErr(d?.error || "Could not remove MCP server.");
      else {
        proToast(logoutFirst ? `Disconnected and removed MCP ${name}.` : `Removed MCP ${name}.`, { tone: "ok" });
        setMcpRemoveConfirm(null);
        if (mcpAuth?.mcpName === name) setMcpAuth(null);
        await load();
      }
    } catch {
      setErr(logoutFirst ? "Could not disconnect MCP." : "Could not remove MCP server.");
    } finally {
      setBusy("");
    }
  };

  const onStartMcpAuth = async (name) => {
    setBusy(`auth-mcp:${name}`);
    setErr("");
    setMcpCallbackDraft("");
    try {
      const r = await fetch(`/api/v1/opencode/mcps/${encodeURIComponent(name)}/auth`, { method: "POST" });
      const d = await r.json();
      if (!d?.ok) setErr(d?.error || "Could not start MCP sign-in.");
      else setMcpAuth(d);
    } catch {
      setErr("Could not start MCP sign-in.");
    } finally {
      setBusy("");
    }
  };

  const onSubmitMcpCallback = async (event) => {
    event.preventDefault();
    if (!mcpAuth?.id || !mcpCallbackDraft.trim()) return;
    setBusy("verify-mcp");
    setErr("");
    try {
      const r = await fetch(`/api/v1/opencode/mcps/auth/${encodeURIComponent(mcpAuth.id)}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ callbackUrl: mcpCallbackDraft.trim() })
      });
      const d = await r.json();
      if (!d?.ok) setErr(d?.error || "Callback URL was rejected.");
      else {
        setMcpCallbackDraft("");
        setMcpAuth(d);
      }
    } catch {
      setErr("Could not verify MCP sign-in.");
    } finally {
      setBusy("");
    }
  };

  const onCancelMcpAuth = async () => {
    if (!mcpAuth?.id) { setMcpAuth(null); return; }
    setBusy("cancel-mcp");
    try {
      await fetch(`/api/v1/opencode/mcps/auth/${encodeURIComponent(mcpAuth.id)}`, { method: "DELETE" });
    } catch {
    } finally {
      setMcpAuth(null);
      setMcpCallbackDraft("");
      setBusy("");
    }
  };

  const onDisconnectMcp = (name) => onRemoveMcp(name, { logoutFirst: true });

  const providers = data?.providers ?? [];
  const mcps = data?.mcps ?? [];
  const leonardo = leonardoPreset(mcps);
  const isLeonardo = mcpKind === "remote" && isLeonardoUrl(mcpUrl);
  const { registered: hasRegistration, enabled: registrationEnabled } = registrationMode(mcps, mcpName, mcpUrl, registration.enabled);
  const plugins = data?.plugins ?? [];
  const skills = data?.skills ?? [];
  const backups = data?.backups ?? [];
  const secrets = data?.availableSecrets ?? [];
  const versionText = data?.version ? String(data.version).replace(/^opencode\s+/i, "") : "v2";
  const rowTitle = { fontFamily: "var(--cth-font-display)", fontSize: 11, color: "var(--cth-ink-900)" };
  const flatBtn = (kind = "default", disabled = false) => ({
    padding: "4px 10px",
    border: "none",
    borderRadius: 0,
    cursor: disabled ? "default" : "pointer",
    opacity: disabled ? 0.5 : 1,
    fontFamily: "var(--cth-font-ui)",
    fontSize: 12,
    lineHeight: "16px",
    color: kind === "danger" ? "var(--cth-status-blocked)" : kind === "primary" ? "var(--cth-accent-ink)" : "var(--cth-ink-900)",
    background: kind === "danger" ? "var(--cth-paper-100)" : kind === "primary" ? "var(--cth-accent)" : "var(--cth-cream-200)",
    boxShadow: `inset 0 0 0 1px ${kind === "danger" ? "var(--cth-status-blocked)" : kind === "primary" ? "var(--cth-accent)" : "var(--cth-ink-300)"}`
  });
  const badge = (ok) => ({
    fontFamily: "var(--cth-font-display)",
    fontSize: 9,
    letterSpacing: 0.5,
    padding: "2px 6px",
    whiteSpace: "nowrap",
    color: "var(--cth-ink-900)",
    background: ok ? "var(--cth-status-success-tint)" : "var(--cth-cream-200)",
    boxShadow: `inset 0 0 0 1px ${ok ? "var(--cth-status-success)" : "var(--cth-ink-300)"}`
  });
  const flatInput = { ...inputStyle2, borderRadius: 0 };

  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 14 }, "data-opencode-settings": true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { ...head, marginBottom: 4 }, children: "OpenCode V2 Status" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: row$1, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8, minWidth: 0 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: rowTitle, children: data ? data.installed ? `OPENCODE ${versionText.toUpperCase()}` : "OPENCODE NOT DETECTED" : "LOADING…" }),
            data && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: badge(!!data.installed), children: data.installed ? "Found" : "Missing" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: !!busy || loading, onClick: () => void onBackupNow(), style: flatBtn("default", !!busy || loading), children: busy === "backup" ? "Backing up…" : "Backup config" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: loading, onClick: () => void load(), style: flatBtn("default", loading), children: loading ? "Refreshing…" : "Refresh" })
          ] })
        ] }),
        data?.configPath && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 11, lineHeight: "16px", color: "var(--cth-ink-500)", fontFamily: "var(--cth-font-mono)", wordBreak: "break-all" }, children: [
          "Config: ",
          data.configPath.replace(/^\/Users\/[^/]+/, "~"),
          " · automatic backup taken before every edit"
        ] }),
        (err || data?.parseError) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: errorText, children: err || data?.parseError })
      ] })
    ] }),

    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: kindHead, children: `Providers (${providers.length})` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setAdding((v2) => !v2), style: flatBtn(adding ? "default" : "primary", false), children: adding ? "Cancel" : "+ Add provider" })
      ] }),
      adding && /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => { e.preventDefault(); void onAddProvider(); }, style: row$1, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", name: "providerId", placeholder: "Provider ID (e.g. openrouter)", value: provId, onChange: (e) => setProvId(e.target.value), style: flatInput }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", name: "providerName", placeholder: "Display name (e.g. OpenRouter)", value: provName, onChange: (e) => setProvName(e.target.value), style: flatInput })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", name: "providerBaseUrl", placeholder: "Base URL (e.g. https://api.example.com/v1)", value: provBaseUrl, onChange: (e) => setProvBaseUrl(e.target.value), style: { ...flatInput, fontFamily: "var(--cth-font-mono)", fontSize: 12 } }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", name: "providerApiKey", autoComplete: "off", placeholder: "API Key (or {env:MY_API_KEY})", value: provApiKey, onChange: (e) => setProvApiKey(e.target.value), style: { ...flatInput, fontFamily: "var(--cth-font-mono)", fontSize: 12 } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", name: "providerEnv", placeholder: "Env var name (optional)", value: provEnv, onChange: (e) => setProvEnv(e.target.value), style: { ...flatInput, fontFamily: "var(--cth-font-mono)", fontSize: 12 } })
        ] }),
        secrets.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", fontSize: 11, color: "var(--cth-ink-500)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Link from Keys & secrets:" }),
          secrets.map((sec) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => { setProvApiKey(`{env:${sec}}`); setProvEnv(sec); }, style: flatBtn("default", false), children: sec }, sec))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 11, color: "var(--cth-ink-500)" }, children: "Tip: Secrets saved under Integrations → Keys and secrets are injected into agents as env vars — reference them as {env:NAME} without storing raw keys in opencode.json." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", name: "providerModels", placeholder: "Model IDs, comma-separated (optional, e.g. gpt-4o, claude-3.7)", value: provModels, onChange: (e) => setProvModels(e.target.value), style: { ...flatInput, fontFamily: "var(--cth-font-mono)", fontSize: 12 } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", justifyContent: "flex-end", gap: 6 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: !!busy || !provId.trim(), style: flatBtn("primary", !!busy || !provId.trim()), children: busy === "add" ? "Saving…" : "Save provider" }) })
      ] }),
      providers.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { ...row$1, fontSize: 12, color: "var(--cth-ink-500)" }, children: "No custom providers configured in opencode.json yet." }) : providers.map((pr) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: row$1, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, minWidth: 0, flexWrap: "wrap" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: rowTitle, children: String(pr.name || pr.id).toUpperCase() }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: badge(false), children: pr.id }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: badge(false), children: `${pr.modelCount || 0} ${(pr.modelCount || 0) === 1 ? "model" : "models"}` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: badge(!!pr.hasApiKey), children: pr.hasApiKey ? `key ${pr.apiKeyHint}` : "no key" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: !!busy, onClick: () => openEditProvider(pr), style: flatBtn("default", !!busy), children: keyEditing === pr.id ? "Cancel" : "Edit" }),
            removeConfirm === pr.id ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: !!busy, onClick: () => void onRemoveProvider(pr.id), style: flatBtn("danger", !!busy), children: busy === `rm:${pr.id}` ? "Removing…" : "Confirm" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setRemoveConfirm(null), style: flatBtn("default", false), children: "Cancel" })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: !!busy, onClick: () => setRemoveConfirm(pr.id), style: flatBtn("danger", !!busy), children: "Remove" })
          ] })
        ] }),
        pr.baseURL && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 11, lineHeight: "16px", fontFamily: "var(--cth-font-mono)", color: "var(--cth-ink-500)", wordBreak: "break-all" }, children: pr.baseURL }),
        Array.isArray(pr.models) && pr.models.length > 0 && keyEditing !== pr.id && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", gap: 4, flexWrap: "wrap" }, children: pr.models.map((mid) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontFamily: "var(--cth-font-mono)", fontSize: 10.5, padding: "1px 5px", color: "var(--cth-ink-700)", background: "var(--cth-cream-100)", boxShadow: "inset 0 0 0 1px var(--cth-ink-300)" }, children: mid }, mid)) }),
        keyEditing === pr.id && /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => { e.preventDefault(); void onSaveProviderEdit(pr); }, style: { display: "flex", flexDirection: "column", gap: 8, paddingTop: 6, marginTop: 2, borderTop: "1px solid var(--cth-ink-300)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr 2fr", gap: 8 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "flex", flexDirection: "column", gap: 3, fontFamily: "var(--cth-font-display)", fontSize: 8, letterSpacing: 0.5, color: "var(--cth-ink-500)", textTransform: "uppercase" }, children: [
              "Display name",
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", name: `name-${pr.id}`, value: editName, onChange: (e) => setEditName(e.target.value), style: flatInput })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "flex", flexDirection: "column", gap: 3, fontFamily: "var(--cth-font-display)", fontSize: 8, letterSpacing: 0.5, color: "var(--cth-ink-500)", textTransform: "uppercase" }, children: [
              "Base URL",
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", name: `url-${pr.id}`, value: editBaseUrl, onChange: (e) => setEditBaseUrl(e.target.value), placeholder: "https://api.example.com/v1", style: { ...flatInput, fontFamily: "var(--cth-font-mono)", fontSize: 12 } })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "flex", flexDirection: "column", gap: 3, fontFamily: "var(--cth-font-display)", fontSize: 8, letterSpacing: 0.5, color: "var(--cth-ink-500)", textTransform: "uppercase" }, children: [
            "Models (comma or newline separated)",
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", name: `models-${pr.id}`, value: editModels, onChange: (e) => setEditModels(e.target.value), placeholder: "e.g. glm-5, qwen-3, deepseek-r1", style: { ...flatInput, fontFamily: "var(--cth-font-mono)", fontSize: 12 } })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "flex", flexDirection: "column", gap: 3, fontFamily: "var(--cth-font-display)", fontSize: 8, letterSpacing: 0.5, color: "var(--cth-ink-500)", textTransform: "uppercase" }, children: [
            "API key (leave blank to keep current)",
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", name: `key-${pr.id}`, autoComplete: "off", placeholder: pr.hasApiKey ? `Current: ${pr.apiKeyHint} — enter new key or {env:SECRET}` : "Paste API key or {env:SECRET_NAME}", value: keyDraft, onChange: (e) => setKeyDraft(e.target.value), style: { ...flatInput, fontFamily: "var(--cth-font-mono)", fontSize: 12 } })
          ] }),
          secrets.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", fontSize: 11, color: "var(--cth-ink-500)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Use saved secret:" }),
            secrets.map((sec) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setKeyDraft(`{env:${sec}}`), style: flatBtn("default", false), children: sec }, sec))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 6 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: !!busy, onClick: () => setKeyEditing(null), style: flatBtn("default", !!busy), children: "Cancel" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: !!busy, style: flatBtn("primary", !!busy), children: busy === `edit:${pr.id}` ? "Saving…" : "Save changes" })
          ] })
        ] })
      ] }, pr.id))
    ] }),

    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: kindHead, children: `Added MCPs (${mcps.length})` }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => { if (addingMcp) useMcpPreset({ name: "", url: "" }); setAddingMcp(!addingMcp); }, style: flatBtn(addingMcp ? "default" : "primary", false), children: addingMcp ? "Cancel" : "+ Add MCP" })
      ] }),
      addingMcp && /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => { e.preventDefault(); void onAddMcp(); }, style: row$1, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", fontSize: 11, color: "var(--cth-ink-500)" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Quick preset:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => useMcpPreset({ name: "canva", url: "https://mcp.canva.com/mcp" }), style: flatBtn("default", false), children: "Canva" }),
          jsxRuntimeExports.jsx("button", { type: "button", onClick: () => useMcpPreset(leonardo), style: flatBtn("default", false), children: "Leonardo.Ai" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "1fr auto", gap: 8 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", name: "mcpName", placeholder: "MCP name (e.g. canva or parallel-search — no spaces)", value: mcpName, onChange: (e) => { setMcpName(e.target.value); if (mcpErr) setMcpErr(""); }, style: flatInput }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { name: "mcpKind", value: mcpKind, onChange: (e) => setMcpKind(e.target.value), style: flatInput, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "remote", children: "Remote (URL)" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "local", children: "Local (command)" })
          ] })
        ] }),
        mcpKind === "remote"
          ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", name: "mcpUrl", placeholder: "Server URL (e.g. https://mcp.canva.com/mcp)", value: mcpUrl, onChange: (e) => { setMcpUrl(e.target.value); setRegistration(oauthDraft(e.target.value)); setMcpNoAuth(false); setMcpErr(""); }, style: { ...flatInput, fontFamily: "var(--cth-font-mono)", fontSize: 12 } }),
            !mcpNoAuth && jsxRuntimeExports.jsx(McpRegistration, {
              draft: registration, enabled: registrationEnabled, registered: hasRegistration,
              update: value => { setRegistration(value); setMcpErr(""); }, inputStyle: flatInput
            }),
            !isLeonardo && (!registrationEnabled || mcpNoAuth) && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "inline-flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--cth-ink-700)", cursor: "pointer", userSelect: "none" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", name: "mcpNoAuth", checked: mcpNoAuth, onChange: (e) => setMcpNoAuth(e.target.checked), style: { position: "absolute", opacity: 0, width: 1, height: 1, pointerEvents: "none" } }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, style: { width: 14, height: 14, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0, borderRadius: 0, background: mcpNoAuth ? "var(--cth-accent)" : "var(--cth-paper-100)", color: "var(--cth-accent-ink)", boxShadow: `inset 0 0 0 1px ${mcpNoAuth ? "var(--cth-accent)" : "var(--cth-ink-300)"}`, fontFamily: "var(--cth-font-mono)", fontSize: 10, fontWeight: 700, lineHeight: 1 }, children: mcpNoAuth ? "✓" : "" }),
              "No sign-in required (no OAuth)"
            ] })
          ] })
          : /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "text", name: "mcpCmd", placeholder: "Command (e.g. npx -y @modelcontextprotocol/server-filesystem /path)", value: mcpCmd, onChange: (e) => setMcpCmd(e.target.value), style: { ...flatInput, fontFamily: "var(--cth-font-mono)", fontSize: 12 } }),
        mcpErr && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: errorText, children: mcpErr }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", justifyContent: "flex-end", gap: 6 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: !!busy || !mcpName.trim(), style: flatBtn("primary", !!busy || !mcpName.trim()), children: busy === "add-mcp" ? "Saving…" : "Save MCP" }) })
      ] }),
      mcps.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { ...row$1, fontSize: 12, color: "var(--cth-ink-500)" }, children: "No MCP servers configured in opencode.json." }) : mcps.map((m) => {
        const authForThis = mcpAuth?.mcpName === m.name ? mcpAuth : null;
        const isConnected = !!m.connected;
        const isOAuthRemote = m.type === "remote" && !m.noAuth;
        const liveAgents = m.liveAgents ?? [];
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: row$1, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, minWidth: 0, flexWrap: "wrap" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: rowTitle, children: String(m.name).toUpperCase() }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: badge(false), children: m.type }),
              liveAgents.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", {
                style: badge(true), title: liveAgents.join(", "), children: "Connected"
              }) : m.noAuth ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: badge(true), children: "No sign-in" }) : isConnected && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: badge(true), children: m.type === "remote" ? "Signed in" : "Enabled" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }, children: [
              isOAuthRemote && authForThis && ["starting", "approval", "verifying"].includes(authForThis.phase)
                ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: !!busy, onClick: () => void onCancelMcpAuth(), style: flatBtn("default", !!busy), children: "Cancel sign-in" })
                : isOAuthRemote && !liveAgents.length && !mcpAuthActive && (!isConnected || isLeonardoUrl(m.target)) && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: !!busy, onClick: () => void onStartMcpAuth(m.name), style: flatBtn(isConnected ? "default" : "primary", !!busy), children: busy === `auth-mcp:${m.name}` ? "Starting…" : isConnected ? "Sign in again" : "Connect" }),
              mcpRemoveConfirm === m.name ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: !!busy, onClick: () => void (isOAuthRemote ? onDisconnectMcp(m.name) : onRemoveMcp(m.name)), style: flatBtn("danger", !!busy), children: busy === `rm-mcp:${m.name}` ? (isOAuthRemote && isConnected ? "Disconnecting…" : "Removing…") : "Confirm" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setMcpRemoveConfirm(null), style: flatBtn("default", false), children: "Cancel" })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: !!busy, onClick: () => setMcpRemoveConfirm(m.name), style: flatBtn("danger", !!busy), children: isOAuthRemote && isConnected ? "Disconnect" : "Remove" })
            ] })
          ] }),
          m.target && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 11, lineHeight: "16px", fontFamily: "var(--cth-font-mono)", color: "var(--cth-ink-500)", wordBreak: "break-all" }, children: m.target }),
          m.type === "remote" && m.scope === "global" && !liveAgents.length && (m.noAuth || !isConnected) && !(mcpAuthActive && authForThis) && jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", flexWrap: "wrap", gap: 6, fontSize: 12 }, children: [
            isLeonardoUrl(m.target) && m.noAuth && "Configure OAuth to enable sign-in.",
            jsxRuntimeExports.jsx("button", { type: "button", disabled: !!busy, onClick: () => useMcpPreset({ name: m.name, url: m.target, noAuth: m.noAuth && !isLeonardoUrl(m.target) }), style: flatBtn("default", !!busy), children: "Configure OAuth" })
          ] }),
          authForThis && authForThis.phase === "starting" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: "Starting OAuth sign-in…" }),
          authForThis && authForThis.phase === "verifying" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: "Verifying callback with OpenCode…" }),
          authForThis?.phase === "approval" && authForThis.error && jsxRuntimeExports.jsx("div", { role: "alert", style: errorText, children: authForThis.error }),
          authForThis && authForThis.phase === "approval" && authForThis.approvalUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => void onSubmitMcpCallback(e), style: { display: "flex", flexDirection: "column", gap: 6, padding: 8, background: "var(--cth-cream-100)", boxShadow: "inset 0 0 0 1px var(--cth-ink-300)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontSize: 12, color: "var(--cth-ink-700)" }, children: [
              "1. ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: authForThis.approvalUrl, target: "_blank", rel: "noopener noreferrer", style: { textDecoration: "underline", color: "var(--cth-ink-900)" }, children: `Open ${m.name} sign-in` }),
              " in your browser and approve access."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 12, color: "var(--cth-ink-700)" }, children: "2. If sign-in doesn’t finish automatically, paste the full localhost or 127.0.0.1 URL from the address bar here, including code and state. This works even if the callback page can’t load." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", name: "mcpCallback", "aria-label": "OAuth callback URL", autoComplete: "off", spellCheck: false, placeholder: "http://127.0.0.1:.../callback?code=...&state=...", value: mcpCallbackDraft, onChange: (e) => setMcpCallbackDraft(e.target.value), style: { ...flatInput, flex: 1, minWidth: 220, fontFamily: "var(--cth-font-mono)", fontSize: 12 } }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "submit", disabled: !!busy || !mcpCallbackDraft.trim(), style: flatBtn("primary", !!busy || !mcpCallbackDraft.trim()), children: busy === "verify-mcp" ? "Verifying…" : "Verify sign-in" })
            ] })
          ] })
        ] }, m.name);
      })
    ] }),

    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: kindHead, children: `Plugins (${plugins.length}) & Skills (${skills.length})` }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: row$1, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: rowTitle, children: "PLUGINS" }),
        plugins.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: "No plugins configured." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: plugins.map((pl) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: badge(false), children: `${pl.name} (${pl.source})` }, `${pl.source}:${pl.name}`)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: row$1, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: rowTitle, children: "AVAILABLE SKILLS" }),
        skills.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: "No OpenCode skills found." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" }, children: skills.map((sk) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: badge(false), children: sk.name }, sk.name)) })
      ] })
    ] }),

    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: kindHead, children: `Config Backups (${backups.length}/5)` }),
      backups.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { ...row$1, fontSize: 12, color: "var(--cth-ink-500)" }, children: "No backups yet. Up to 5 timestamped backups are kept automatically before edits." }) : backups.slice(0, 5).map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { ...row$1, flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 11, fontFamily: "var(--cth-font-mono)", color: "var(--cth-ink-700)", wordBreak: "break-all" }, children: b.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6, flexShrink: 0 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: !!busy, onClick: () => void onRestore(b.name), style: flatBtn("default", !!busy), children: busy === `restore:${b.name}` ? "Restoring…" : "Restore" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", disabled: !!busy, onClick: () => void onDeleteBackup(b.name), style: flatBtn("danger", !!busy), children: busy === `delbak:${b.name}` ? "Removing…" : "Remove" })
        ] })
      ] }, b.name))
    ] })
  ] });
}
const antigravityEffortLabels = { low: "Low", medium: "Medium", high: "High", xhigh: "Extra high", max: "Maximum" };
function AntigravityEffortSetting({ draft, configured, support }) {
  const selected = draft.value("antigravityEffort", configured);
  const levels = support?.adjustable
    ? Object.keys(antigravityEffortLabels).filter((level) => support.available.includes(level))
    : [];
  const options = [{ value: "cli-default", label: "CLI default" }, ...levels.map((level) => ({ value: level, label: antigravityEffortLabels[level] }))];
  if (!options.some((option) => option.value === selected)) {
    options.push({ value: selected, label: `${antigravityEffortLabels[selected]} (saved)` });
  }
  return jsxRuntimeExports.jsx(Line$2, {
    label: "Antigravity default reasoning effort",
    info: "Uses the selected level if supported, then Medium, then the host model’s default. Explicit agent model and effort choices take precedence.",
    children: jsxRuntimeExports.jsx(SelectBox, {
      ariaLabel: "Antigravity default reasoning effort",
      value: selected,
      options,
      style: { width: 152, minWidth: 0 },
      onChange: (value) => {
        if (value === configured) draft.unstage(["antigravityEffort"]);
        else draft.stage({ antigravityEffort: value });
      }
    })
  });
}
function DefaultAgentModelSetting({ config: config2, godName, heading }) {
  const { t: t2 } = useTranslation();
  useModelCatalogVersion();
  const [model, setModel] = useConfigValue(config2, "defaultModel", null);
  const provider = inferAgentProvider(config2.defaultCommand);
  const options = new Map([["", t2("pro.agents.cliDefault")]]);
  for (const entry of agentModels(provider)) {
    if (entry.id) options.set(entry.id, entry.label);
  }
  if (model && !options.has(model)) {
    options.set(model, t2("pro.sheet.modelCurrent", { model }));
  }
  const label = t2("settings.agentsModels.defaultModel");
  return jsxRuntimeExports.jsxs("div", { "data-default-agent-model": true, children: [
    jsxRuntimeExports.jsx("label", { htmlFor: "settings-default-agent-model", style: { ...heading, display: "block" }, children: label }),
    jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6, minWidth: 0 }, children: [
      jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("settings.agentsModels.defaultModelDesc", { godName }) }),
      jsxRuntimeExports.jsx(SelectBox, {
        id: "settings-default-agent-model",
        ariaLabel: label,
        value: model ?? "",
        options: Array.from(options, ([value, label]) => ({ value, label })),
        onChange: (value) => setModel(value || null),
        style: { maxWidth: 440, borderRadius: 0 }
      })
    ] })
  ] });
}
function HomeQuotaSettings({ config, draft, heading }) {
  const { t } = useTranslation();
  const reset = "resetHomeQuotaPosition";
  const toggle = (key, saved, label) => jsxRuntimeExports.jsxs("div", {
    style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, fontSize: 13 },
    children: [
      label,
      jsxRuntimeExports.jsx(Switch, {
        label, on: draft.value(key, saved),
        onChange: value => value === saved ? draft.unstage([key]) : draft.stage({ [key]: value })
      })
    ]
  });
  return jsxRuntimeExports.jsxs("div", { "data-quota-settings": true, children: [
    jsxRuntimeExports.jsx("div", { style: heading, children: t("settings.general.remainingQuota") }),
    jsxRuntimeExports.jsxs("div", { style: { display: "grid", gap: 12 }, children: [
      toggle("homeQuotaDesktop", config.homeQuotaDesktop !== false, t("settings.general.quotaDesktop")),
      toggle("homeQuotaMobile", config.homeQuotaMobile === true, t("settings.general.quotaMobile")),
      jsxRuntimeExports.jsx("div", { children: jsxRuntimeExports.jsx(Btn, {
        size: "sm", disabled: draft.hasTask(reset),
        onClick: () => draft.setTask(reset, resetQuotaPosition),
        children: t("settings.general.resetQuota")
      }) })
    ] })
  ] });
}
function SettingsModal({ config: config2, onClose, initialSection, chrome: chrome2 = "modal" }) {
  const skin = useAppSkin();
  const {
    sectionHead: sectionHead2,
    sectionHeadTight,
    sectionHeadFlush,
    rule: sectionRule,
    input: slackInputStyle,
    label: slackLabelStyle,
    navColumn,
    navRow,
    pane,
    footer,
    panel,
    optionCard,
    statusDot,
    warnTile,
    dangerHead,
    errorText
  } = settingsChrome(chrome2);
  useTeamsMode();
  const { t: t2, i18n } = useTranslation();
  const godName = useStore((s) => s.agents.find((a) => a.isGod)?.name) ?? "the orchestrator";
  const [confirming, setConfirming] = reactExports.useState(false);
  const [busy, setBusy] = reactExports.useState(false);
  const [activeSection, setActiveSection] = reactExports.useState(initialSection && navSectionsFor(chrome2).includes(initialSection) ? initialSection : "General");
  const cloudEnable = useCloudEnable();
  const cloudOfficePage = cloudEnable.state?.kind === "ready";
  reactExports.useEffect(() => {
    void knowCloudEnable();
  }, []);
  const [draft] = reactExports.useState(createSettingsDraft);
  reactExports.useSyncExternalStore(draft.subscribe, draft.version);
  const [changeHome, setChangeHome] = reactExports.useState(null);
  const [changeMode, setChangeMode] = reactExports.useState("move");
  const [freshTheme, setFreshTheme] = reactExports.useState("office");
  const settingsPaused = useIntegrityIssues().some((i8) => (i8.file.split(/[\\/]/).pop() ?? i8.file) === "config.json");
  const [changeBusy, setChangeBusy] = reactExports.useState(false);
  const [changeErr, setChangeErr] = reactExports.useState("");
  const notificationsSaved = config2.notifications === true;
  const notifications = draft.value("notifications", notificationsSaved);
  const toggleNotifications = () => {
    const next = !notifications;
    if (next === notificationsSaved) draft.unstage(["notifications"]);
    else draft.stage({ notifications: next });
  };
  const cfgX = config2;
  const [pending2, setPending] = reactExports.useState({});
  const [autoCompactPending, setAutoCompactPending] = reactExports.useState(null);
  const [saveBusy, setSaveBusy] = reactExports.useState(false);
  const [saveNote, setSaveNote] = reactExports.useState("");
  const [saveBad, setSaveBad] = reactExports.useState(false);
  const stagedDirty = Object.keys(pending2).length > 0 || autoCompactPending !== null;
  const stage2 = (patch) => setPending((prev) => ({ ...prev, ...patch }));
  const { license: soloLicense } = useSoloLicense();
  const cloudEnd = cloudOfficeSettingsEnd(soloLicense);
  const [idleMinutes, setIdleMinutes] = reactExports.useState(config2.agentIdleMinutes ?? 60);
  const [keepAwake, setKeepAwake] = reactExports.useState(cfgX.strongKeepalive === true);
  const toggleKeepAwake = async () => {
    const next = !keepAwake;
    setKeepAwake(next);
    stage2({ strongKeepalive: next });
  };
  const keepOrderSaved = cfgX.keepAgentOrder === true;
  const keepOrder2 = draft.value("keepAgentOrder", keepOrderSaved);
  const toggleKeepOrder = () => {
    const next = !keepOrder2;
    if (next === keepOrderSaved) draft.unstage(["keepAgentOrder"]);
    else draft.stage({ keepAgentOrder: next });
  };
  const groupByProjectSaved = cfgX.sidebarGroupByProject !== false;
  const groupByProject = draft.value("sidebarGroupByProject", groupByProjectSaved);
  const toggleGroupByProject = () => {
    const next = !groupByProject;
    if (next === groupByProjectSaved) draft.unstage(["sidebarGroupByProject"]);
    else draft.stage({ sidebarGroupByProject: next });
  };
  const bareRailSaved = cfgX.sidebarAgentsNotesOnly === true;
  const bareRail = draft.value("sidebarAgentsNotesOnly", bareRailSaved);
  const toggleBareRail = () => {
    const next = !bareRail;
    if (next === bareRailSaved) draft.unstage(["sidebarAgentsNotesOnly"]);
    else draft.stage({ sidebarAgentsNotesOnly: next });
  };
  const openLastHiveSaved = cfgX.openLastHiveOnLaunch === true;
  const openLastHive = draft.value("openLastHiveOnLaunch", openLastHiveSaved);
  const toggleOpenLastHive = () => {
    const next = !openLastHive;
    if (next === openLastHiveSaved) draft.unstage(["openLastHiveOnLaunch"]);
    else draft.stage({ openLastHiveOnLaunch: next });
  };
  const [simpleMode, setSimpleMode] = reactExports.useState(cfgX.audience === "non-technical");
  const [arabicTerminal, setArabicTerminal] = reactExports.useState(isArabicTerminalEnabled);
  const [arabicFollowsLanguage, setArabicFollowsLanguage] = reactExports.useState(isArabicTerminalFollowingLanguage);
  reactExports.useEffect(() => {
    setArabicTerminal(isArabicTerminalEnabled());
    setArabicFollowsLanguage(isArabicTerminalFollowingLanguage());
  }, [i18n.language]);
  const toggleSimpleMode = async () => {
    const next = !simpleMode;
    setSimpleMode(next);
    stage2({ audience: next ? "non-technical" : "technical" });
  };
  const [autoModeOn, setAutoModeOn] = reactExports.useState(cfgX.autoMode !== false);
  const toggleAutoMode = async () => {
    const next = !autoModeOn;
    setAutoModeOn(next);
    stage2({ autoMode: next });
  };
  const [orchSpawnOn, setOrchSpawnOn] = reactExports.useState(cfgX.orchestratorMaySpawn !== false);
  const toggleOrchSpawn = async () => {
    if (orchSpawnDraw !== "live") return;
    const next = !orchSpawnOn;
    setOrchSpawnOn(next);
    stage2({ orchestratorMaySpawn: next });
  };
  const [orchLastingOn, setOrchLastingOn] = reactExports.useState(cfgX.orchestratorMayAddLasting === true);
  const toggleOrchLasting = async () => {
    if (orchSpawnDraw !== "live") return;
    const next = !orchLastingOn;
    setOrchLastingOn(next);
    stage2({ orchestratorMayAddLasting: next });
  };
  const [skillDiscoveryOn, setSkillDiscoveryOn] = reactExports.useState(cfgX.skillDiscoveryEnabled !== false);
  const toggleSkillDiscovery = () => {
    const next = !skillDiscoveryOn;
    setSkillDiscoveryOn(next);
    stage2({ skillDiscoveryEnabled: next });
  };
  const [maxTurnsVal, setMaxTurnsVal] = reactExports.useState(cfgX.maxTurns != null ? String(cfgX.maxTurns) : "");
  const maxTurnsPatch = () => {
    const n = maxTurnsVal.trim() === "" ? void 0 : Number(maxTurnsVal);
    return { maxTurns: Number.isFinite(n) && n > 0 ? Math.round(n) : void 0 };
  };
  const [semMemOn, setSemMemOn] = reactExports.useState(cfgX.semanticMemory !== false);
  const toggleSemMem = async () => {
    const next = !semMemOn;
    setSemMemOn(next);
    stage2({ semanticMemory: next });
  };
  const [embedModel, setEmbedModel] = reactExports.useState(config2.embeddingModel === "embeddinggemma" ? "embeddinggemma" : "minilm");
  const saveEmbedModel = (m) => {
    setEmbedModel(m);
    stage2({ embeddingModel: m });
  };
  const [memStatus, setMemStatus] = reactExports.useState(null);
  reactExports.useEffect(() => {
    let alive = true;
    window.cth.memoryStatus().then((s) => {
      if (alive) setMemStatus(s);
    }).catch(() => void 0);
    return () => {
      alive = false;
    };
  }, [semMemOn]);
  const memFolder = memStatus?.palacePath ?? null;
  const memState = !memStatus ? "" : !memStatus.available ? t2("memoryPanel.notSetUp") : !semMemOn ? t2("common.off") : memStatus.initialized ? t2("memoryPanel.onReady") : t2("memoryPanel.onGettingReady");
  const breakerCfg = config2;
  const [velocityCeiling, setVelocityCeiling] = reactExports.useState(breakerCfg.circuitBreaker?.tokenVelocityPerMin != null ? String(breakerCfg.circuitBreaker.tokenVelocityPerMin) : "");
  const [brkEnabled, setBrkEnabled] = reactExports.useState(breakerCfg.circuitBreaker?.enabled !== false);
  const [brkHardStop, setBrkHardStop] = reactExports.useState(breakerCfg.circuitBreaker?.hardStop === true);
  const [brkRepeated, setBrkRepeated] = reactExports.useState(breakerCfg.circuitBreaker?.repeatedToolLimit != null ? String(breakerCfg.circuitBreaker.repeatedToolLimit) : "");
  const [brkErrStorm, setBrkErrStorm] = reactExports.useState(breakerCfg.circuitBreaker?.errorStormLimit != null ? String(breakerCfg.circuitBreaker.errorStormLimit) : "");
  const budgetPatch = () => {
    const vel = velocityCeiling.trim() === "" ? void 0 : Number(velocityCeiling);
    const rep = brkRepeated.trim() === "" ? void 0 : Number(brkRepeated);
    const storm = brkErrStorm.trim() === "" ? void 0 : Number(brkErrStorm);
    return {
      circuitBreaker: {
        ...breakerCfg.circuitBreaker ?? {},
        enabled: brkEnabled,
        hardStop: brkHardStop,
        tokenVelocityPerMin: Number.isFinite(vel) ? vel : void 0,
        repeatedToolLimit: Number.isFinite(rep) ? Math.round(rep) : void 0,
        errorStormLimit: Number.isFinite(storm) ? Math.round(storm) : void 0
      }
    };
  };
  const hygieneCfg = resolveTaskHygiene(config2.taskHygiene);
  const [hygiene2, setHygiene] = reactExports.useState(() => {
    const out = {};
    for (const k2 of TASK_HYGIENE_KEYS) out[k2] = String(hygieneCfg[k2]);
    return out;
  });
  const [ticketPrefix, setTicketPrefix] = reactExports.useState(config2.ticketPrefix ?? "");
  const [ticketPrefixNow, setTicketPrefixNow] = reactExports.useState("");
  reactExports.useEffect(() => {
    void window.cth.hiveTicketPrefix?.().then((p) => setTicketPrefixNow(typeof p === "string" ? p : "")).catch(() => void 0);
  }, []);
  const ticketPrefixValid = ticketPrefix === "" || /^[A-Z][A-Z0-9]{2}$/.test(ticketPrefix);
  const hygienePatch = () => {
    const out = {};
    for (const k2 of TASK_HYGIENE_KEYS) {
      const n = Number(hygiene2[k2]);
      if (hygiene2[k2].trim() !== "" && Number.isFinite(n) && n > 0) out[k2] = Math.round(n);
    }
    return out;
  };
  const formPatchKey = JSON.stringify({ ...maxTurnsPatch(), ...budgetPatch() });
  const formBase = reactExports.useRef(formPatchKey);
  const dirty = stagedDirty || draft.dirty() || formPatchKey !== formBase.current;
  const saveAll = async () => {
    setSaveBusy(true);
    setSaveNote("");
    setSaveBad(false);
    try {
      const base2 = {
        ...maxTurnsPatch(),
        ...budgetPatch(),
        ...pending2
      };
      if (autoCompactPending !== null) {
        const trigger = await window.cth.getContextTrigger();
        await window.cth.setContextTrigger({ ...trigger, compact: { ...trigger.compact, enabled: autoCompactPending } });
      }
      const result = await draft.commit(base2, async (patch) => {
        const configPatch = officeSavePatch(patch, windowOffice);
        const savedConfig = await window.cth.updateConfig(configPatch);
        if (Object.hasOwn(configPatch, "antigravityEffort") && savedConfig?.antigravityEffort !== configPatch.antigravityEffort) {
          throw new Error("Could not save the Antigravity reasoning effort.");
        }
        if (Object.hasOwn(configPatch, "realtimeVoiceName")) {
          if (!savedConfig || savedConfig.error || savedConfig.realtimeVoiceName !== configPatch.realtimeVoiceName) {
            throw new Error("Could not save the Gemini voice.");
          }
          voiceController.applySavedGeminiVoice(savedConfig.realtimeVoiceName);
        }
      });
      if (result.errors.some((e) => e.id === "config")) throw new Error(result.errors[0].message);
      setPending({});
      setAutoCompactPending(null);
      formBase.current = formPatchKey;
      if (!result.ok) {
        setSaveBad(true);
        setSaveNote(t2("settings.frame.partlySaved", { error: result.errors[0].message }));
        return;
      }
      setSaveNote(t2("settings.saved"));
      setTimeout(() => setSaveNote(""), 1800);
    } catch (e) {
      setSaveBad(true);
      setSaveNote(e instanceof Error ? e.message : String(e));
    } finally {
      setSaveBusy(false);
    }
  };
  const closeSettings = (afterClose) => {
    guardedLeave(() => {
      if (dirty && !window.confirm(t2("settings.unsavedWarning"))) return;
      draft.reset();
      onClose();
      afterClose?.();
    });
  };
  const requestClose = () => closeSettings();
  const openManagedProject = (path) => {
    const openProject = () => useStore.getState().openProjectInIde(path);
    if (chrome2 === "modal") closeSettings(openProject);
    else openProject();
  };
  const openBrandKitFile = (root, rel) => {
    const open = () => useStore.getState().openFileInIde(`${root}/${rel}`, { line: 1, column: 1 }, root, true);
    if (chrome2 === "modal") closeSettings(open);
    else return open();
  };
  const ticketPrefixField = /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "flex", flexDirection: "column", gap: 4, ...slackLabelStyle }, children: [
    t2("settings.autonomy.ticketPrefix"),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        id: "settings-ticket-prefix",
        name: "ticketPrefix",
        type: "text",
        maxLength: 3,
        value: ticketPrefix,
        "data-ticket-prefix": true,
        onChange: (e) => setTicketPrefix(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "")),
        onBlur: () => {
          if (ticketPrefixValid) stage2({ ticketPrefix: ticketPrefix || void 0 });
        },
        placeholder: ticketPrefixNow || "V53",
        "aria-invalid": !ticketPrefixValid,
        style: { ...slackInputStyle, width: 140, fontFamily: "var(--cth-font-mono)", ...ticketPrefixValid ? {} : { borderColor: "var(--cth-coral)" } }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 11, color: "var(--cth-ink-500)" }, children: t2("settings.autonomy.ticketPrefixHint", { example: `${ticketPrefix.length === 3 && ticketPrefixValid ? ticketPrefix : ticketPrefixNow || "V53"}-299` }) })
  ] });
  const [kgEnabled, setKgEnabled] = reactExports.useState(
    config2.knowledgeGraph?.enabled === true
  );
  const [kgDocCount, setKgDocCount] = reactExports.useState(0);
  const [kgBusy, setKgBusy] = reactExports.useState(false);
  const [kgNote, setKgNote] = reactExports.useState("");
  const refreshKgStatus = async () => {
    try {
      const s = await window.cth.kgStatus();
      setKgDocCount(s.docCount);
    } catch {
    }
  };
  const toggleKg = async () => {
    const next = !kgEnabled;
    setKgEnabled(next);
    try {
      stage2({ knowledgeGraph: { enabled: next } });
      if (next) await refreshKgStatus();
    } catch {
      setKgEnabled(!next);
    }
  };
  const addKgFiles = async () => {
    setKgBusy(true);
    setKgNote("");
    try {
      const res = await window.cth.kgAddFiles();
      if (!res.ok) {
        setKgNote(res.error === "cancelled" ? "" : res.error ?? "failed");
        return;
      }
      const added = res.results.filter((r6) => r6.ok).length;
      const failed2 = res.results.length - added;
      setKgNote(`added ${added} document${added === 1 ? "" : "s"}${failed2 ? `, ${failed2} failed` : ""}`);
      await refreshKgStatus();
    } catch (e) {
      setKgNote(e instanceof Error ? e.message : String(e));
    } finally {
      setKgBusy(false);
    }
  };
  const [autoCompactOn, setAutoCompactOn] = reactExports.useState(config2.contextTrigger?.compact?.enabled === true);
  const windowOffice = useWindowOffice();
  const greyedInOffice = officeGreyedSettings(windowOffice.inOffice);
  const autoCompactDraw = officePieceDraw(windowOffice, greyedInOffice.autoCompact);
  const orchSpawnDraw = officePieceDraw(windowOffice, greyedInOffice.whoAddsAgents);
  const breakerDraw = officePieceDraw(windowOffice, greyedInOffice.circuitBreaker);
  const hygieneDraw = officePieceDraw(windowOffice, greyedInOffice.taskHygiene);
  const enginesDraw = officePieceDraw(windowOffice, greyedInOffice.aiEngines);
  const codexFoldersDraw = officePieceDraw(windowOffice, true);
  const codexMemoryDraw = officePieceDraw(windowOffice, true);
  const toggleAutoCompact = async () => {
    if (autoCompactDraw !== "live") return;
    const next = !autoCompactOn;
    setAutoCompactOn(next);
    setAutoCompactPending(next);
  };
  const [autoUpdateOn, setAutoUpdateOn] = reactExports.useState(config2.autoUpdate !== false);
  const toggleAutoUpdate = async () => {
    const next = !autoUpdateOn;
    setAutoUpdateOn(next);
    try {
      stage2({ autoUpdate: next });
    } catch {
      setAutoUpdateOn(!next);
    }
  };
  const hasOpenAiKey = useStore((s) => s.hasOpenAiKey);
  const setHasOpenAiKey = useStore((s) => s.setHasOpenAiKey);
  const [openAiVoiceKey, setOpenAiVoiceKey] = reactExports.useState("");
  const [geminiVoiceKey, setGeminiVoiceKey] = reactExports.useState("");
  const [hasGeminiVoiceKey, setHasGeminiVoiceKey] = reactExports.useState(false);
  const [hasOpenAiVoiceKeyOnly, setHasOpenAiVoiceKeyOnly] = reactExports.useState(false);
  const [realtimeVoiceName, setRealtimeVoiceName] = reactExports.useState(config2.realtimeVoiceName ?? "");
  const [realtimeSpeakCompletions, setRealtimeSpeakCompletions] = reactExports.useState(config2.realtimeSpeakCompletions !== false);
  const [realtimeSpeakQuestions, setRealtimeSpeakQuestions] = reactExports.useState(config2.realtimeSpeakQuestions !== false);
  const [realtimeSpeakFloorUpdates, setRealtimeSpeakFloorUpdates] = reactExports.useState(config2.realtimeSpeakFloorUpdates !== false);
  const [realtimeQuietMode, setRealtimeQuietMode] = reactExports.useState(config2.realtimeQuietMode === true);
  const voiceKeyDraw = officePieceDraw(windowOffice, greyedInOffice.voiceKey);
  const typeGeminiVoiceKey = (text2) => {
    if (voiceKeyDraw !== "live") return;
    setGeminiVoiceKey(text2);
    const edit = editFor(text2);
    draft.setTask(keyTaskId$1("gemini"), edit ? keyTask("gemini", edit, openAiBroker, (has) => {
      setHasGeminiVoiceKey(has);
      if (has) setHasOpenAiKey(true);
      setGeminiVoiceKey("");
    }) : null);
  };
  const typeOpenAiVoiceKey = (text2) => {
    if (voiceKeyDraw !== "live") return;
    setOpenAiVoiceKey(text2);
    const edit = editFor(text2);
    draft.setTask(keyTaskId$1("openai"), edit ? keyTask("openai", edit, openAiBroker, (has) => {
      setHasOpenAiVoiceKeyOnly(has);
      if (has || hasGeminiVoiceKey) setHasOpenAiKey(true);
      else setHasOpenAiKey(false);
      setOpenAiVoiceKey("");
    }) : null);
  };
  const pickRealtimeVoice = (nextVoice) => {
    setRealtimeVoiceName(nextVoice);
    stage2({ realtimeVoiceName: nextVoice });
  };
  const toggleSpeakPart = (key, nextVal) => {
    if (key === "realtimeSpeakCompletions") setRealtimeSpeakCompletions(nextVal);
    if (key === "realtimeSpeakQuestions") setRealtimeSpeakQuestions(nextVal);
    if (key === "realtimeSpeakFloorUpdates") setRealtimeSpeakFloorUpdates(nextVal);
    if (key === "realtimeQuietMode") setRealtimeQuietMode(nextVal);
    stage2({ [key]: nextVal });
  };
  const setHasGroqKeyStore = useStore((s) => s.setHasGroqKey);
  const [groqKey, setGroqKey] = reactExports.useState(config2.groqApiKey ?? "");
  const [freeflowModel, setFreeflowModel] = reactExports.useState(config2.freeflowModel ?? "whisper-large-v3-turbo");
  const [showGroqKey, setShowGroqKey] = reactExports.useState(false);
  reactExports.useEffect(() => {
    let alive = true;
    window.cth.getConfig().then((c) => {
      if (!alive) return;
      const cc = c;
      setVelocityCeiling(cc.circuitBreaker?.tokenVelocityPerMin != null ? String(cc.circuitBreaker.tokenVelocityPerMin) : "");
      const kgOn = cc.knowledgeGraph?.enabled === true;
      setKgEnabled(kgOn);
      setGroqKey(cc.groqApiKey ?? "");
      setFreeflowModel(cc.freeflowModel ?? "whisper-large-v3-turbo");
      setRealtimeVoiceName(cc.realtimeVoiceName ?? "");
      setRealtimeSpeakCompletions(cc.realtimeSpeakCompletions !== false);
      setRealtimeSpeakQuestions(cc.realtimeSpeakQuestions !== false);
      setRealtimeSpeakFloorUpdates(cc.realtimeSpeakFloorUpdates !== false);
      setRealtimeQuietMode(cc.realtimeQuietMode === true);
      freeflowBase.current = freeflowKey(cc.groqApiKey ?? "", cc.freeflowModel ?? "whisper-large-v3-turbo");
    }).catch(() => {
    });
    window.cth.realtimeHasKey?.().then((rk) => {
      if (!alive || !rk) return;
      if (typeof rk.hasGeminiKey === "boolean") setHasGeminiVoiceKey(rk.hasGeminiKey);
      if (typeof rk.hasOpenAiKey === "boolean") setHasOpenAiVoiceKeyOnly(rk.hasOpenAiKey);
      if (typeof rk.hasKey === "boolean") setHasOpenAiKey(rk.hasKey);
    }).catch(() => {
    });
    window.cth.kgStatus().then((s) => {
      if (alive) setKgDocCount(s.docCount);
    }).catch(() => {
    });
    return () => {
      alive = false;
    };
  }, []);
  const freeflowBase = reactExports.useRef(freeflowKey(config2.groqApiKey ?? "", config2.freeflowModel ?? "whisper-large-v3-turbo"));
  reactExports.useEffect(() => {
    const apiKey = groqKey;
    const model = freeflowModel.trim() || "whisper-large-v3-turbo";
    const key = freeflowKey(apiKey, model);
    draft.setTask("freeflow", key === freeflowBase.current ? null : async () => {
      const r6 = await window.cth.freeflowSetConfig({ apiKey, model });
      if (!r6?.ok) throw new Error(r6?.error || t2("integrations.couldNotSave"));
      freeflowBase.current = key;
      setHasGroqKeyStore(!!apiKey.trim());
    });
  }, [groqKey, freeflowModel]);
  const reset = async () => {
    setBusy(true);
    clearLocalState();
    await window.cth.resetAll();
  };
  const pickNewHome = async () => {
    setChangeErr("");
    const res = await window.cth.chooseFolder({ mode: "floor" });
    if (!res.ok) return;
    setChangeMode("move");
    setFreshTheme("office");
    setChangeHome(res.path);
  };
  const applyChangeHome = async () => {
    if (!changeHome) return;
    setChangeBusy(true);
    setChangeErr("");
    try {
      if (changeMode === "fresh") {
        const r6 = await window.cth.setHiveTheme(changeHome, freshTheme);
        if (!r6.ok) {
          setChangeErr(r6.error);
          setChangeBusy(false);
          return;
        }
        clearLocalState();
      }
      const res = await window.cth.changeHome(changeHome, changeMode);
      if (!res.ok) {
        setChangeErr(res.error ?? "Could not change the home folder.");
        setChangeBusy(false);
      }
    } catch (e) {
      setChangeErr(e instanceof Error ? e.message : String(e));
      setChangeBusy(false);
    }
  };
  const modalTitle = t2("settings.title");
  const sections = navSectionsFor(chrome2).filter(section => section !== "Cloud Office" || cloudOfficePage);
  const chooseSection = section => {
    if (section !== activeSection) guardedLeave(() => setActiveSection(section));
  };
  reactExports.useEffect(() => {
    if (!confirming && !changeHome) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (confirming && !busy) {
        e.preventDefault();
        e.stopPropagation();
        setConfirming(false);
      } else if (changeHome && !changeBusy) {
        e.preventDefault();
        e.stopPropagation();
        setChangeHome(null);
        setChangeErr("");
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [confirming, busy, changeHome, changeBusy]);
  const flatPopupOverlay = {
    position: "fixed",
    inset: 0,
    zIndex: 320,
    background: "rgba(23, 21, 14, 0.45)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 24
  };
  const flatPopupCard = (width) => ({
    width,
    maxWidth: "92vw",
    maxHeight: "86vh",
    display: "flex",
    flexDirection: "column",
    background: "var(--cth-cream-50)",
    border: "1px solid var(--cth-ink-300)",
    borderRadius: 0,
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.25)",
    overflow: "hidden",
    fontFamily: "var(--cth-font-ui)",
    color: "var(--cth-ink-900)"
  });
  const flatPopupHeader = {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "14px 16px 14px 20px",
    borderBottom: "1px solid var(--cth-ink-100)",
    background: "var(--cth-paper-100)"
  };
  const flatPopupFooter = {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    gap: 8,
    padding: "12px 20px",
    borderTop: "1px solid var(--cth-ink-100)",
    background: "var(--cth-cream-100)"
  };
  const flatBtnStyle = { borderRadius: 0 };
  const resetPopup = confirming && /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
    onClick: busy ? void 0 : () => setConfirming(false),
    style: flatPopupOverlay,
    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
      role: "alertdialog",
      "aria-modal": true,
      "aria-labelledby": "settings-reset-dialog-title",
      "data-settings-reset-dialog": "1",
      "data-settings-flat-controls": "1",
      onClick: (e) => e.stopPropagation(),
      style: flatPopupCard(460),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: flatPopupHeader, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: "settings-reset-dialog-title", style: { margin: 0, fontSize: 15, fontWeight: 600, flex: 1, color: "var(--cth-ink-900)" }, children: t2("settings.resetTitle") }),
          !busy && /* @__PURE__ */ jsxRuntimeExports.jsx(CloseX, { onClick: () => setConfirming(false), title: t2("common.cancel") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: 20, display: "flex", gap: 12, alignItems: "flex-start" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: warnTile, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "bell" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1, fontSize: 13.5, lineHeight: "20px", color: "var(--cth-ink-700)" }, children: t2("settings.resetConfirm.body", { godName }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: flatPopupFooter, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { onClick: () => setConfirming(false), disabled: busy, style: flatBtnStyle, children: t2("common.cancel") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "danger", onClick: reset, disabled: busy, style: flatBtnStyle, children: busy ? t2("settings.resetting") : t2("settings.eraseEverything") })
        ] })
      ]
    })
  });
  const changeHomePopup = changeHome && /* @__PURE__ */ jsxRuntimeExports.jsx("div", {
    onClick: changeBusy ? void 0 : () => {
      setChangeHome(null);
      setChangeErr("");
    },
    style: flatPopupOverlay,
    children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", {
      role: "dialog",
      "aria-modal": true,
      "aria-labelledby": "settings-change-home-dialog-title",
      "data-settings-change-home-dialog": "1",
      "data-settings-flat-controls": "1",
      onClick: (e) => e.stopPropagation(),
      style: flatPopupCard(520),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: flatPopupHeader, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: "settings-change-home-dialog-title", style: { margin: 0, fontSize: 15, fontWeight: 600, flex: 1, color: "var(--cth-ink-900)" }, children: t2("settings.changeHomeTitle") }),
          !changeBusy && /* @__PURE__ */ jsxRuntimeExports.jsx(CloseX, { onClick: () => {
            setChangeHome(null);
            setChangeErr("");
          }, title: t2("common.cancel") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: 20, display: "flex", flexDirection: "column", gap: 16, overflowY: "auto" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: t2("settings.changeHome.newHome") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("code", { style: {
              fontFamily: "var(--cth-font-mono, monospace)",
              fontSize: 12,
              color: "var(--cth-ink-900)",
              wordBreak: "break-all"
            }, children: changeHome })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexDirection: "column", gap: 8 }, children: [
            ["move", t2("settings.changeHome.moveTitle"), t2("settings.changeHome.moveDesc")],
            ["fresh", t2("settings.changeHome.freshTitle"), t2("settings.changeHome.freshDesc")]
          ].map(([value, title, desc2]) => {
            const selected = changeMode === value;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setChangeMode(value),
                disabled: changeBusy,
                style: { ...optionCard(selected), cursor: changeBusy ? "default" : "pointer" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: {
                    fontSize: 13,
                    lineHeight: "20px",
                    color: "var(--cth-ink-900)",
                    fontWeight: selected ? 700 : 400
                  }, children: [
                    selected ? "◉ " : "○ ",
                    title
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: desc2 })
                ]
              },
              value
            );
          }) }),
          changeMode === "fresh" && /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectThemeRows, { pick: freshTheme, onPick: setFreshTheme }),
          changeErr && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: errorText, children: changeErr })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: flatPopupFooter, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { onClick: () => {
            setChangeHome(null);
            setChangeErr("");
          }, disabled: changeBusy, style: flatBtnStyle, children: t2("common.cancel") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "primary", onClick: applyChangeHome, disabled: changeBusy, style: flatBtnStyle, children: changeBusy ? t2("settings.apply") : changeMode === "move" ? t2("settings.moveAndRestart") : t2("settings.switchAndRestart") })
        ] })
      ]
    })
  });
  const body2 = /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsFrameProvider, { draft, chrome: chrome2, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-settings-flat-edge": true, style: { display: "flex", flex: 1, overflow: "hidden", minHeight: 0 }, children: [
      jsxRuntimeExports.jsx("div", { className: "settings-section-picker", children: jsxRuntimeExports.jsx(SelectBox, {
        ariaLabel: t2("settings.title"), value: activeSection, onChange: chooseSection,
        options: sections.map(value => ({ value, label: t2(NAV_SECTION_KEYS[value], value) }))
      }) }),
      jsxRuntimeExports.jsx("nav", { "aria-label": t2("settings.title"), style: { ...navColumn, overflowY: "auto" }, children: sections.map((section) => {
        const active = activeSection === section;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "aria-current": active ? "page" : void 0,
            onClick: () => chooseSection(section),
            style: navRow(active),
            children: t2(NAV_SECTION_KEYS[section], section)
          },
          section
        );
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-settings-flat": "1", style: pane, children: [
        activeSection === "General" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: sectionHead2, children: t2("settings.general.homeFolder") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 12, fontSize: 13, lineHeight: "20px", alignItems: "center" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
                flex: 1,
                color: "var(--cth-ink-900)",
                wordBreak: "break-all",
                fontFamily: "var(--cth-font-mono, monospace)"
              }, children: config2.harnessHome ?? "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: pickNewHome, children: t2("settings.change") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-open-last-hive": true, style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 12 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: t2("settings.general.openLastHive") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("settings.general.openLastHiveDesc") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: openLastHive ? "primary" : "default", size: "sm", onClick: toggleOpenLastHive, children: openLastHive ? t2("common.on") : t2("common.off") })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 1, background: "var(--cth-ink-300)" } }),
          jsxRuntimeExports.jsx(HomeQuotaSettings, { config: cfgX, draft, heading: sectionHead2 }),
          jsxRuntimeExports.jsx("div", { style: { height: 1, background: "var(--cth-ink-300)" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: sectionHead2, children: t2("settings.general.environment") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: t2("settings.general.keepAwake") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("settings.general.keepAwakeDesc") })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: keepAwake ? "primary" : "default", size: "sm", onClick: toggleKeepAwake, children: keepAwake ? t2("common.on") : t2("common.off") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, fontSize: 13, color: "var(--cth-ink-900)" }, children: [
                "Sleep agents after inactivity (minutes)",
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    "aria-label": "Agent sleep timeout in minutes",
                    name: "agentIdleMinutes",
                    type: "number",
                    min: 1,
                    step: 1,
                    value: idleMinutes,
                    style: { ...slackInputStyle, width: 96 },
                    onChange: (e) => {
                      const value = Number(e.target.value);
                      if (Number.isFinite(value) && value >= 1) {
                        setIdleMinutes(value);
                        stage2({ agentIdleMinutes: value });
                      }
                    }
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-keep-agent-order": true, style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: [
                  t2("settings.general.keepAgentOrder"),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(InfoTip, { text: t2("settings.general.keepAgentOrderInfo"), label: t2("settings.general.keepAgentOrder") })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: keepOrder2 ? "primary" : "default", size: "sm", onClick: toggleKeepOrder, children: keepOrder2 ? t2("common.on") : t2("common.off") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-sidebar-group-by-project": true, style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: [
                  t2("settings.general.sidebarGroupByProject"),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(InfoTip, { text: t2("settings.general.sidebarGroupByProjectInfo"), label: t2("settings.general.sidebarGroupByProject") })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: groupByProject ? "primary" : "default", size: "sm", onClick: toggleGroupByProject, children: groupByProject ? t2("common.on") : t2("common.off") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-sidebar-agents-notes-only": true, style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: [
                  t2("settings.general.sidebarAgentsNotesOnly"),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(InfoTip, { text: t2("settings.general.sidebarAgentsNotesOnlyInfo"), label: t2("settings.general.sidebarAgentsNotesOnly") })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: bareRail ? "primary" : "default", size: "sm", onClick: toggleBareRail, children: bareRail ? t2("common.on") : t2("common.off") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: t2("settings.general.simpleMode") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("settings.general.simpleModeDesc") })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: simpleMode ? "primary" : "default", size: "sm", onClick: toggleSimpleMode, children: simpleMode ? t2("common.on") : t2("common.off") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(GraphicsSetting, {}),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: t2("settings.general.arabicTerminal") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("settings.general.arabicTerminalDesc") }),
                  arabicFollowsLanguage && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("settings.general.arabicTerminalFollowsLanguage") })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: arabicTerminal ? "primary" : "default", size: "sm", onClick: () => {
                  const next = !arabicTerminal;
                  setArabicTerminalEnabled(next);
                  setArabicTerminal(next);
                  setArabicFollowsLanguage(false);
                  notifyArabicTerminalChangeAll();
                }, children: arabicTerminal ? t2("common.on") : t2("common.off") })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 1, background: "var(--cth-ink-300)" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: sectionHead2, children: t2("settings.general.language") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: t2("settings.general.language") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("settings.general.languageDesc") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "select",
                {
                  id: "settings-language",
                  name: "language",
                  value: i18n.language,
                  onChange: (e) => setLanguage(e.target.value),
                  style: slackInputStyle,
                  "aria-label": t2("settings.general.language"),
                  children: OFFERED_LANGUAGES.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: l.code, children: l.label }, l.code))
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 1, background: "var(--cth-ink-300)" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: sectionHead2, children: t2("settings.general.notifications") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: t2("settings.general.desktopNotifications") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("settings.general.desktopNotificationsDesc") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: notifications ? "primary" : "default", size: "sm", onClick: toggleNotifications, children: notifications ? t2("common.on") : t2("common.off") })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 1, background: "var(--cth-ink-300)" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: sectionHead2, children: t2("settings.general.maintenance") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-auto-compact": autoCompactDraw, style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: t2("settings.general.autoCompact") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("settings.general.autoCompactDesc") }),
                autoCompactDraw === "greyed" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-office-greyed": "autoCompact", style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-900)" }, children: t2("pro.office.notYet.sentence") })
              ] }),
              autoCompactDraw === "live" && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: autoCompactOn ? "primary" : "default", size: "sm", onClick: toggleAutoCompact, children: autoCompactOn ? t2("common.on") : t2("common.off") })
            ] })
          ] })
        ] }),
        activeSection === "Theme" && /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeThemePicker, { config: config2 }),
        activeSection === "Prerequisites" && (chrome2 === "inline" ? /* @__PURE__ */ jsxRuntimeExports.jsx(PrerequisitesCheck, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(SetupPanel, { onDone: onClose })),
        activeSection === "Agents & Models" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          jsxRuntimeExports.jsx(DefaultAgentModelSetting, { config: config2, godName, heading: sectionHead2 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 1, background: "var(--cth-ink-300)" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AiEnginesSettings, { config: config2, draw: enginesDraw }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 1, background: "var(--cth-ink-300)" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ResponseStyleSection, { config: config2, chrome: chrome2 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 1, background: "var(--cth-ink-300)" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: sectionHead2, children: t2("settings.agentsModels.advanced") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, color: "var(--cth-ink-900)" }, children: t2("settings.agentsModels.maxTurns") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "settings-max-turns",
                  name: "maxTurns",
                  type: "number",
                  min: "1",
                  step: "10",
                  value: maxTurnsVal,
                  onChange: (e) => setMaxTurnsVal(e.target.value),
                  placeholder: t2("settings.agentsModels.unlimited"),
                  style: { ...slackInputStyle, width: 120 }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: t2("settings.agentsModels.blankUnlimited") })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 18 } }),
          codexFoldersDraw === "live" && /* @__PURE__ */ jsxRuntimeExports.jsx(CodexFoldersSection, {}),
          codexFoldersDraw === "greyed" && /* @__PURE__ */ jsxRuntimeExports.jsx(CodexFoldersGreyed, { sentence: t2("pro.office.notYet.sentence") })
        ] }),
        activeSection === "Autonomy & Budgets" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: sectionHead2, children: t2("settings.autonomy.autonomy") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: autoModeOn ? t2("settings.autonomy.autoOn") : t2("settings.autonomy.autoOff") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("settings.autonomy.autoDesc") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: autoModeOn ? "primary" : "default", size: "sm", onClick: toggleAutoMode, children: autoModeOn ? t2("settings.autonomy.autonomous") : t2("settings.autonomy.askFirst") })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 1, background: "var(--cth-ink-300)", margin: "12px 0" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: "Who can add agents" }),
              orchSpawnDraw === "live" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: orchSpawnOn ? `${godName} can hire on his own. Every agent he starts spends tokens you did not approve.` : `Only you. ${godName} can still ask, and his request waits in the queue instead of failing.` }),
              orchSpawnDraw === "greyed" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-office-greyed": "whoAddsAgents", style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-900)" }, children: t2("pro.office.notYet.sentence") })
            ] }),
            orchSpawnDraw === "live" && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: orchSpawnOn ? "primary" : "default", size: "sm", onClick: toggleOrchSpawn, children: orchSpawnOn ? `me and ${godName}` : "only me" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 1, background: "var(--cth-ink-300)", margin: "12px 0" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: t2("settings.autonomy.lasting", { god: godName }) }),
              orchSpawnDraw === "live" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: orchLastingOn ? t2("settings.autonomy.lastingOn", { god: godName }) : t2("settings.autonomy.lastingOff", { god: godName }) }),
              orchSpawnDraw === "greyed" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-office-greyed": "whoAddsAgents", style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-900)" }, children: t2("pro.office.notYet.sentence") })
            ] }),
            orchSpawnDraw === "live" && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: orchLastingOn ? "primary" : "default", size: "sm", onClick: toggleOrchLasting, children: orchLastingOn ? t2("settings.autonomy.lastingYes", { god: godName }) : t2("settings.autonomy.lastingNo") })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 1, background: "var(--cth-ink-300)", margin: "12px 0" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: "Skill finder" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: skillDiscoveryOn ? "Agents proactively search skills.sh and propose missing skills for assigned tasks (requires your approval before install)." : "Disabled. Agents will only use already-installed skills." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: skillDiscoveryOn ? "primary" : "default", size: "sm", onClick: toggleSkillDiscovery, children: skillDiscoveryOn ? t2("common.on") : t2("common.off") })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 1, background: "var(--cth-ink-300)" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: sectionHead2, children: t2("settings.autonomy.breaker") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("settings.autonomy.breakerDesc") }),
                  breakerDraw === "greyed" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-office-greyed": "circuitBreaker", style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-900)" }, children: t2("pro.office.notYet.sentence") })
                ] }),
                breakerDraw === "live" && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: brkEnabled ? "primary" : "default", size: "sm", onClick: () => {
                  setBrkEnabled(!brkEnabled);
                }, children: brkEnabled ? t2("common.on") : t2("common.off") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: breakerDraw === "live" ? "flex" : "none", gap: 20, flexWrap: "wrap" }, children: breakerDraw === "live" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "flex", flexDirection: "column", gap: 4, ...slackLabelStyle }, children: [
                  t2("settings.autonomy.velocity"),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "settings-velocity-ceiling",
                      name: "tokenVelocityPerMin",
                      type: "number",
                      min: "0",
                      step: "1000",
                      value: velocityCeiling,
                      onChange: (e) => setVelocityCeiling(e.target.value),
                      placeholder: t2("settings.autonomy.velocityPlaceholder"),
                      style: { ...slackInputStyle, width: 180 }
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "flex", flexDirection: "column", gap: 4, ...slackLabelStyle }, children: [
                  t2("settings.autonomy.repeatedLimit"),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "settings-repeated-limit",
                      name: "repeatedToolLimit",
                      type: "number",
                      min: "0",
                      step: "5",
                      value: brkRepeated,
                      onChange: (e) => setBrkRepeated(e.target.value),
                      placeholder: t2("settings.autonomy.defaultPlaceholder"),
                      style: { ...slackInputStyle, width: 140 }
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "flex", flexDirection: "column", gap: 4, ...slackLabelStyle }, children: [
                  t2("settings.autonomy.errorStormLimit"),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "settings-error-storm-limit",
                      name: "errorStormLimit",
                      type: "number",
                      min: "0",
                      step: "5",
                      value: brkErrStorm,
                      onChange: (e) => setBrkErrStorm(e.target.value),
                      placeholder: t2("settings.autonomy.defaultPlaceholder"),
                      style: { ...slackInputStyle, width: 140 }
                    }
                  )
                ] })
              ] }) }),
              breakerDraw === "live" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: t2("settings.autonomy.hardStop") }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("settings.autonomy.hardStopDesc") })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: brkHardStop ? "danger" : "default", size: "sm", onClick: () => {
                  setBrkHardStop(!brkHardStop);
                }, children: brkHardStop ? t2("settings.autonomy.killOnTrip") : t2("settings.autonomy.steerFirst") })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 1, background: "var(--cth-ink-300)" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: sectionHead2, children: t2("settings.autonomy.hygiene") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
              hygieneDraw !== "live" && ticketPrefixField,
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("settings.autonomy.hygieneDesc", { godName }) }),
              hygieneDraw === "greyed" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-office-greyed": "taskHygiene", style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-900)" }, children: t2("pro.office.notYet.sentence") }),
              hygieneDraw === "live" && ticketPrefixField,
              hygieneDraw === "live" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", gap: 20, flexWrap: "wrap" }, children: TASK_HYGIENE_KEYS.map((k2) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: { display: "flex", flexDirection: "column", gap: 4, ...slackLabelStyle }, children: [
                t2(`settings.autonomy.hygieneField.${k2}`),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: `settings-hygiene-${k2}`,
                    name: `hygiene-${k2}`,
                    type: "number",
                    min: "1",
                    step: "1",
                    value: hygiene2[k2],
                    onChange: (e) => setHygiene({ ...hygiene2, [k2]: e.target.value }),
                    onBlur: () => stage2({ taskHygiene: hygienePatch() }),
                    placeholder: String(TASK_HYGIENE_DEFAULTS[k2]),
                    style: { ...slackInputStyle, width: 140 }
                  }
                )
              ] }, k2)) })
            ] })
          ] })
        ] }),
        activeSection === "Temp Management" && /* @__PURE__ */ jsxRuntimeExports.jsx(TempManagementSection, { config: config2, heading: sectionHeadFlush, panel }),
        activeSection === "Agent Browser" && /* @__PURE__ */ jsxRuntimeExports.jsx(AgentBrowserSection, { config: config2, heading: sectionHeadFlush, panel }),
        activeSection === "Dictation & Meetings" && /* @__PURE__ */ jsxRuntimeExports.jsx(ClassicDictationSettings, { config: config2 }),
        activeSection === "Memory & Knowledge" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          window.cth?.isWeb && /* @__PURE__ */ jsxRuntimeExports.jsx(OfficeMemoryAutomation, {}),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: sectionHead2, children: t2("settings.memory.semanticMemory") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: t2("settings.memory.crossSession") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("settings.memory.crossSessionDesc") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }, children: [
                memState && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-testid": "memory-state", style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: memState }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: semMemOn ? "primary" : "default", size: "sm", onClick: toggleSemMem, disabled: memStatus ? !memStatus.available : false, children: semMemOn ? t2("common.on") : t2("common.off") })
              ] })
            ] }),
            memStatus && !memStatus.available && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { marginTop: 8, fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: [
              t2("memoryPanel.notInstalled"),
              " ",
              t2("memoryPanel.plainNotesStill")
            ] }),
            memStatus?.available && semMemOn && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 12 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: t2("memoryPanel.searchLanguage") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("settings.memory.modelDesc") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  id: "settings-search-language",
                  name: "embeddingModel",
                  value: embedModel,
                  onChange: (e) => saveEmbedModel(e.target.value === "embeddinggemma" ? "embeddinggemma" : "minilm"),
                  style: { ...slackInputStyle, width: 220 },
                  "aria-label": t2("memoryPanel.searchLanguage"),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: "minilm", children: [
                      t2("memoryPanel.modelFast"),
                      " · ",
                      t2("memoryPanel.modelFastDetail")
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: "embeddinggemma", children: [
                      t2("memoryPanel.modelMultilingual"),
                      " · ",
                      t2("memoryPanel.modelMultilingualDetail")
                    ] })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 12 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2, minWidth: 0 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: t2("settings.memory.folder") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)", fontFamily: memFolder ? "var(--cth-font-mono)" : void 0, overflowWrap: "anywhere" }, children: memFolder ? memFolder.replace(/^\/Users\/[^/]+/, "~") : t2("settings.memory.noFolder") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: !memFolder || !memStatus?.initialized, onClick: () => {
                if (memFolder) void window.cth.revealPath(memFolder);
              }, children: t2("settings.memory.reveal") })
            ] }),
            codexMemoryDraw === "live" && /* @__PURE__ */ jsxRuntimeExports.jsx(CodexMemorySwitches, { config: config2 })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 1, background: "var(--cth-ink-300)" } }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: sectionHead2, children: t2("settings.memory.kg") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: t2("settings.memory.kgTitle") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: t2("settings.memory.kgDesc") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: kgEnabled ? "primary" : "default", size: "sm", onClick: toggleKg, children: kgEnabled ? t2("common.on") : t2("common.off") })
            ] }),
            kgEnabled && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, marginTop: 10 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", onClick: addKgFiles, disabled: kgBusy, children: kgBusy ? t2("settings.memory.adding") : t2("settings.memory.addFiles") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: kgDocCount === 1 ? t2("settings.memory.docCount", { count: kgDocCount }) : t2("settings.memory.docCountPlural", { count: kgDocCount }) }),
              kgNote && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-mint)" }, children: kgNote })
            ] })
          ] })
        ] }),
        activeSection === "OpenCode" && /* @__PURE__ */ jsxRuntimeExports.jsx(OpenCodeSettingsSection, { chrome: chrome2 }),
        activeSection === "Antigravity" && jsxRuntimeExports.jsx(AntigravitySettingsSection, { draft, configured: config2.antigravityEffort ?? "medium" }),
        activeSection === "File sharing" && window.cth?.isWeb && /* @__PURE__ */ jsxRuntimeExports.jsx(ShareFileButton, { flat: true }),
        activeSection === "Project Management" && /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectManagementSection, { chrome: chrome2, onOpen: openManagedProject }),
        activeSection === "Brand Kit" && /* @__PURE__ */ jsxRuntimeExports.jsx(BrandKitSection, { onOpen: openBrandKitFile, key: config2.harnessHome, panel, heading: sectionHeadFlush }),
        activeSection === "Backup Management" && /* @__PURE__ */ jsxRuntimeExports.jsx(BackupManagementSection, { chrome: chrome2 }),
        activeSection === "Integrations" && /* @__PURE__ */ jsxRuntimeExports.jsx(IntegrationsScreen, { config: config2, framed: "settings" }),
        activeSection === "Developer" && DEV_BUILD,
        activeSection === "Cloud Office" && /* @__PURE__ */ jsxRuntimeExports.jsx(CloudOfficeSizeSection, {}),
        activeSection === "Billing" && /* @__PURE__ */ jsxRuntimeExports.jsx(BillingSection, {}),
        activeSection === "Voice" && /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: (e) => e.preventDefault(), style: { display: "flex", flexDirection: "column", gap: 12 }, "data-orchestrator-voice": true, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: sectionHeadTight, children: t2("settings.voice.title") }),
          voiceKeyDraw === "live" && jsxRuntimeExports.jsx(VoiceInputSettings, { panel, heading: sectionHeadFlush }),
          voiceKeyDraw === "live" && jsxRuntimeExports.jsx(VoiceShortcutSettings, { panel, heading: sectionHeadFlush }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: panel, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: sectionHeadFlush, children: "Gemini 4 Live API key" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "17px", color: "var(--cth-ink-700)" }, children: `Powers real-time two-way voice and announcements with ${godName} using gemini-4-live. Also uses your Google Gemini provider key if already set.` }),
            voiceKeyDraw === "live" && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "settings-gemini-voice-key",
                name: "geminiVoiceKey",
                type: "password",
                autoComplete: "off",
                "aria-label": "Gemini 4 Live API key",
                "data-gemini-voice-key": true,
                value: geminiVoiceKey,
                onChange: (e) => typeGeminiVoiceKey(e.target.value),
                placeholder: hasGeminiVoiceKey ? t2("settings.voice.keyPlaceholderSaved") : "AIza…",
                style: { ...slackInputStyle, fontFamily: "var(--cth-font-mono)" }
              }
            ),
            voiceKeyDraw === "live" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: {
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 12,
              lineHeight: "16px",
              color: hasGeminiVoiceKey ? "var(--cth-ink-900)" : "var(--cth-ink-500)"
            }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, style: statusDot(hasGeminiVoiceKey) }),
              draft.hasTask(keyTaskId$1("gemini")) ? t2("settings.keys.willSave") : hasGeminiVoiceKey ? `Gemini 4 Live key saved — ${godName} uses Gemini voice.` : "No Gemini key set yet."
            ] }),
            voiceKeyDraw === "live" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, paddingTop: 10, marginTop: 4, borderTop: "1px solid var(--cth-ink-100)" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: "Voice" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: "Saving a new Gemini voice restarts the active Gemini session." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { width: 220, flexShrink: 0 }, "data-gemini-voice-select": true, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectBox,
                {
                  ariaLabel: "Gemini Voice",
                  value: realtimeVoiceName,
                  onChange: pickRealtimeVoice,
                  options: [
                    { value: "", label: "Default (Gemini)" },
                    { value: "Veda", label: "Veda" },
                    { value: "Leda", label: "Leda (Youthful)" },
                    { value: "Puck", label: "Puck (Upbeat)" },
                    { value: "Charon", label: "Charon (Informative)" },
                    { value: "Kore", label: "Kore (Firm)" },
                    { value: "Fenrir", label: "Fenrir (Excitable)" },
                    { value: "Aoede", label: "Aoede (Breezy)" },
                    { value: "Zephyr", label: "Zephyr (Bright)" },
                    { value: "Orus", label: "Orus (Firm)" },
                    { value: "Vindemiatrix", label: "Vindemiatrix (Gentle)" },
                    { value: "Sulafat", label: "Sulafat (Warm)" },
                    { value: "Despina", label: "Despina (Smooth)" },
                    { value: "Callirrhoe", label: "Callirrhoe (Easy-going)" }
                  ]
                }
              ) })
            ] })
          ] }),
          voiceKeyDraw === "live" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: panel, "data-voice-speak-parts": true, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: sectionHeadFlush, children: "Proactive announcements" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 12 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: realtimeQuietMode ? "var(--cth-ink-500)" : "var(--cth-ink-900)" }, children: "Speak task completions" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: "Announce out loud when a dispatched task finishes." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: !realtimeQuietMode && realtimeSpeakCompletions ? "primary" : "default", size: "sm", disabled: realtimeQuietMode, onClick: () => toggleSpeakPart("realtimeSpeakCompletions", !realtimeSpeakCompletions), children: !realtimeQuietMode && realtimeSpeakCompletions ? t2("common.on") : t2("common.off") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: realtimeQuietMode ? "var(--cth-ink-500)" : "var(--cth-ink-900)" }, children: "Speak agent questions & blockers" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: "Announce when an agent is waiting on a HumanQA answer." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: !realtimeQuietMode && realtimeSpeakQuestions ? "primary" : "default", size: "sm", disabled: realtimeQuietMode, onClick: () => toggleSpeakPart("realtimeSpeakQuestions", !realtimeSpeakQuestions), children: !realtimeQuietMode && realtimeSpeakQuestions ? t2("common.on") : t2("common.off") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: realtimeQuietMode ? "var(--cth-ink-500)" : "var(--cth-ink-900)" }, children: "Include live floor updates" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: "Feed background agent status changes into the live voice session." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: !realtimeQuietMode && realtimeSpeakFloorUpdates ? "primary" : "default", size: "sm", disabled: realtimeQuietMode, onClick: () => toggleSpeakPart("realtimeSpeakFloorUpdates", !realtimeSpeakFloorUpdates), children: !realtimeQuietMode && realtimeSpeakFloorUpdates ? t2("common.on") : t2("common.off") })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, paddingTop: 10, borderTop: "1px solid var(--cth-ink-100)" }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 2 }, children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-900)" }, children: "Quiet mode (only reply when I speak)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" }, children: "Never interrupt proactively — only respond after you talk." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: realtimeQuietMode ? "primary" : "default", size: "sm", onClick: () => toggleSpeakPart("realtimeQuietMode", !realtimeQuietMode), children: realtimeQuietMode ? t2("common.on") : t2("common.off") })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: panel, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: sectionHeadFlush, children: `${t2("settings.voice.openaiKey")} (Fallback)` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, lineHeight: "17px", color: "var(--cth-ink-700)" }, children: t2("settings.voice.openaiKeyDesc1", { godName, model: REALTIME_MODEL }) }),
            voiceKeyDraw === "live" && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "settings-openai-voice-key",
                name: "openAiVoiceKey",
                type: "password",
                autoComplete: "off",
                "aria-label": t2("settings.voice.openaiKey"),
                "data-voice-key": true,
                value: openAiVoiceKey,
                onChange: (e) => typeOpenAiVoiceKey(e.target.value),
                placeholder: hasOpenAiVoiceKeyOnly ? t2("settings.voice.keyPlaceholderSaved") : "sk-…",
                style: { ...slackInputStyle, fontFamily: "var(--cth-font-mono)" }
              }
            ),
            voiceKeyDraw === "greyed" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-office-greyed": "voiceKey", style: { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-900)" }, children: t2("pro.office.notYet.sentence") }),
            voiceKeyDraw === "live" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: {
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontSize: 12,
              lineHeight: "16px",
              color: hasOpenAiVoiceKeyOnly ? "var(--cth-ink-900)" : "var(--cth-ink-500)"
            }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, style: statusDot(hasOpenAiVoiceKeyOnly) }),
              draft.hasTask(keyTaskId$1("openai")) ? t2("settings.keys.willSave") : hasOpenAiVoiceKeyOnly ? t2("settings.voice.keySaved", { godName }) : hasGeminiVoiceKey ? "Optional fallback — Gemini 4 Live is active." : t2("settings.voice.noKey", { godName })
            ] })
          ] })
        ] }),
        activeSection === "General" && cloudEnd && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-cloud-office-licence": true, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: sectionHead2, children: t2(officeNameKey("cloud") ?? "") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", border: "1px solid var(--cth-ink-300)" }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1, minWidth: 0, fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-700)" }, children: cloudEnd.kind === "stopped" ? t2(cloudEnd.cause === "office" ? "pro.cloud.settings.officeStopped" : "pro.cloud.settings.licenceStopped", { stopped: whenShort(cloudEnd.stopped, i18n.language), deleted: whenShort(cloudEnd.deleted, i18n.language) }) : t2("pro.cloud.settings.licenceDeleted", { deleted: whenShort(cloudEnd.deleted, i18n.language) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flexShrink: 0, border: "1px solid var(--cth-ink-300)", padding: "1px 8px", fontSize: 11, lineHeight: "16px", color: "var(--cth-ink-700)" }, children: t2(cloudEnd.kind === "stopped" ? "pro.cloud.settings.chip.stopped" : "pro.cloud.settings.chip.deleted") })
            ] }),
            cloudEnd.kind === "stopped" && /* @__PURE__ */ jsxRuntimeExports.jsx(CloudExportRow, { deleted: whenShort(cloudEnd.deleted, i18n.language) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: sectionRule })
        ] }),
        activeSection === "General" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(WorktreesPanel, { chrome: chrome2 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: sectionRule })
        ] }),
        activeSection === "General" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 16 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: dangerHead, children: t2("settings.general.dangerZone") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0, fontSize: 13, lineHeight: "20px", color: "var(--cth-ink-700)" }, children: t2("settings.general.dangerDesc", { godName }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", justifyContent: "flex-end" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "danger", onClick: () => setConfirming(true), children: t2("settings.general.resetStartOver") }) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-settings-flat-controls": "1", style: footer, children: [
      saveNote && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: saveBad ? "var(--cth-coral)" : "var(--cth-mint)" }, "data-save-note": saveBad ? "bad" : "ok", children: saveNote }),
      settingsPaused ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-700)" }, "data-save-blocked": true, children: t2("integrity.saveBlocked") }) : dirty && !saveNote && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, color: "var(--cth-ink-500)" }, children: t2("settings.unsavedChanges") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { onClick: requestClose, style: flatBtnStyle, children: t2("settings.close") }),
      activeSection !== "Integrations" && activeSection !== "OpenCode" && activeSection !== "Project Management" && activeSection !== "Backup Management" && activeSection !== "Temp Management" && activeSection !== "Agent Browser" && /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { kind: "primary", onClick: () => void saveAll(), disabled: saveBusy || !dirty || settingsPaused, style: flatBtnStyle, children: saveBusy ? t2("settings.saving") : t2("settings.save") })
    ] }),
    resetPopup,
    changeHomePopup
  ] }) });
  if (chrome2 === "inline") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", overflow: "hidden" }, children: body2 });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      onClick: busy ? void 0 : () => guardedLeave(onClose),
      style: {
        position: "fixed",
        inset: 0,
        background: "rgba(26, 19, 32, 0.7)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 300
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          onClick: (e) => e.stopPropagation(),
          style: {
            width: activeSection === "Integrations" ? 1120 : 840,
            maxWidth: "92vw",
            maxHeight: "88vh",
            display: "flex",
            flexDirection: "column",
            filter: "drop-shadow(4px 4px 0 rgba(26, 19, 32, 0.25))"
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Panel, { title: modalTitle, noPadding: true, style: { display: "flex", flexDirection: "column", overflow: "hidden", maxHeight: "88vh" }, children: body2 })
        }
      )
    }
  );
}
const SKIP_KEY = "cth.skipHivePickerOnce";
const folderName = hiveFolderName;
function WorkspacePicker({ config: config2, onClose }) {
  const { t: t2 } = useTranslation();
  const current2 = config2.harnessHome;
  const recents = (config2.recentHives ?? []).filter((h) => h && h !== current2);
  const [busy, setBusy] = reactExports.useState();
  const [error, setError] = reactExports.useState();
  const open2 = async (path) => {
    if (!path) return;
    if (current2 && path === current2) {
      onClose();
      return;
    }
    setError(void 0);
    setBusy(path);
    try {
      window.localStorage.setItem(SKIP_KEY, "1");
      const res = await window.cth.changeHome(path, "fresh");
      if (!res.ok) {
        window.localStorage.removeItem(SKIP_KEY);
        setError(res.error ?? t2("pro.workspace.errOpen"));
        setBusy(void 0);
      }
    } catch (e) {
      window.localStorage.removeItem(SKIP_KEY);
      setError(e instanceof Error ? e.message : String(e));
      setBusy(void 0);
    }
  };
  const browse = async () => {
    setError(void 0);
    const res = await window.cth.chooseFolder({ mode: "floor" });
    if (res.ok) void open2(res.path);
    else if (res.error !== "cancelled") setError(res.error);
  };
  const mono2 = { fontFamily: "var(--cth-font-mono)", fontSize: 11.5 };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", minHeight: 0 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 10, padding: "14px 16px 0 20px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { style: { margin: 0, fontSize: 15, fontWeight: 600, flex: 1 }, children: t2("pro.workspace.title") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CloseX, { onClick: onClose, title: t2("pro.workspace.close") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "8px 20px 20px", display: "flex", flexDirection: "column", gap: 12, overflowY: "auto" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Note$7, { children: t2("pro.workspace.lead") }),
      current2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionH, { children: t2("pro.workspace.current") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Row$4,
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "folder", size: 16 }),
            title: folderName(current2),
            sub: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: mono2, title: current2, children: current2 }),
            right: /* @__PURE__ */ jsxRuntimeExports.jsx(Chip$2, { tone: "accent", children: t2("pro.workspace.current") }),
            style: { padding: "8px 4px" }
          }
        )
      ] }),
      recents.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionH, { children: t2("pro.workspace.recent") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", flexDirection: "column", maxHeight: 240, overflowY: "auto" }, children: recents.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Row$4,
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "folder", size: 16 }),
            title: folderName(h),
            sub: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: mono2, title: h, children: h }),
            right: /* @__PURE__ */ jsxRuntimeExports.jsx(Btn, { size: "sm", disabled: !!busy, onClick: () => {
              void open2(h);
            }, children: busy === h ? t2("pro.onboarding.team.opening") : t2("pro.workspace.switch") }),
            style: { padding: "8px 4px", opacity: busy && busy !== h ? 0.5 : 1 }
          },
          h
        )) })
      ] }),
      error && /* @__PURE__ */ jsxRuntimeExports.jsx(ErrorLine, { children: error }),
      busy && /* @__PURE__ */ jsxRuntimeExports.jsx(Note$7, { children: t2("pro.workspace.opening", { name: folderName(busy) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 8, justifyContent: "flex-end", flexWrap: "wrap", marginTop: 4 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Btn, { disabled: !!busy, onClick: () => {
          void browse();
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "folder", size: 14 }),
          t2("pro.workspace.openAnother")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Btn, { disabled: !!busy, onClick: () => {
          void browse();
        }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "plus", size: 14 }),
          t2("pro.workspace.createNew")
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Note$7, { children: t2("pro.workspace.note") })
    ] })
  ] });
}
function SettingsScreen({ config: config2, section, onReady }) {
  const { t: t2 } = useTranslation();
  const nav2 = usePaneNav();
  const [workspace, setWorkspace] = reactExports.useState(false);
  reactExports.useLayoutEffect(() => {
    if (config2) onReady?.();
  }, [config2, onReady]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { position: "absolute", inset: 0, display: "flex", flexDirection: "column", fontFamily: "var(--cth-font-ui)", color: "var(--cth-ink-900)", background: "var(--cth-cream-100)" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Bar$1, { title: t2("pro.menu.settings"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(SharingChip, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsx(AppChromeSlot, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProConnectionChip, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(LimitsChip, { skin: "professional" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-sim-picker-slot": true, style: { display: "contents" } }),
      config2 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Btn, { onClick: () => setWorkspace(true), title: config2.harnessHome ?? void 0, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ProIcon, { name: "folder", size: 14 }),
        t2("pro.workspace.title"),
        config2.harnessHome && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--cth-ink-500)", fontWeight: 400 }, children: folderName(config2.harnessHome) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1, minHeight: 0, position: "relative" }, children: config2 && /* @__PURE__ */ jsxRuntimeExports.jsx(SettingsModal, { config: config2, initialSection: section, onClose: () => nav2.go(PRO_HOME), chrome: "inline" }, section ?? "") }),
    workspace && config2 && /* @__PURE__ */ jsxRuntimeExports.jsx(Sheet, { onClose: () => setWorkspace(false), width: 560, children: /* @__PURE__ */ jsxRuntimeExports.jsx(WorkspacePicker, { config: config2, onClose: () => setWorkspace(false) }) })
  ] });
}

export default SettingsScreen;
