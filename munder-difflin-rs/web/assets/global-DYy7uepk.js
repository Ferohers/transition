const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./freemarker2-CEfFRfpw.js","./ui-CyUfM8WT.js","./index-ChdtDDPz.js","./ui-J-tJ2CZk.css","./handlebars-BL3LPhNA.js","./html-CMjPcTfx.js","./javascript-zVJOSAE9.js","./typescript-B2w7T_kd.js","./liquid-CqnjVp3k.js","./mdx-BeuW1AVP.js","./python-BCWwknnc.js","./razor-yAXjY6X7.js","./xml-8tnOJxNw.js","./yaml-CIxrMSa9.js","./cssMode-LeejCqUS.js","./htmlMode-B0L7rSx4.js","./jsonMode-DqZLmM6M.js","./tsMode-xvGDzCPq.js"])))=>i.map(i=>d[i]);
import { cP as opensIde, ap as OFFICE_WINDOW, eb as useStore, cG as officeThemeCounts, e3 as useKitOn, ch as keycap, dD as settle, aQ as Seg, d_ as useAppSkin, cc as isTempAgentId, ej as watchCloudOffices, ck as looksLikeCloudPath, cT as parseCloudPath, b5 as WORKING_STATES, a0 as IS_IDE_WINDOW, dQ as tabsWithHandoff, ds as seedBuffers, cY as planIdeOpen, bi as buildHandoff, bT as ideAgentsOf, aW as SpritePortrait, dg as reconnectCloudOffice, ef as wakeCloudOffice, a1 as IS_MAC_PLATFORM } from "./ui-CyUfM8WT.js";
import { n as reactExports, D as DEFAULT_GOD_NAME, o as resolveGodName, t as useTranslation, j as isRtlLanguage, d as directionFor, l as jsxRuntimeExports, c as commonjsGlobal, g as getDefaultExportFromCjs, W as We, _ as __vitePreload } from "./index-ChdtDDPz.js";
const MIME_BY_EXT = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  bmp: "image/bmp",
  ico: "image/x-icon",
  avif: "image/avif",
  svg: "image/svg+xml"
};
function extensionOf(p) {
  if (typeof p !== "string") return "";
  const clean = p.split("#")[0].split("?")[0];
  const base = clean.split("/").pop() ?? "";
  const dot = base.lastIndexOf(".");
  if (dot < 0 || dot === base.length - 1) return "";
  return base.slice(dot + 1).toLowerCase();
}
function imageMimeForPath(p) {
  return MIME_BY_EXT[extensionOf(p)] ?? null;
}
function isImagePath(p) {
  return imageMimeForPath(p) !== null;
}
function isSvgPath(p) {
  return extensionOf(p) === "svg";
}
function formatBytes(n) {
  if (!Number.isFinite(n) || n < 0) return "—";
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}
const IDE_Z_INDEX = 290;
function coveredAboveIde(doc, win, z = IDE_Z_INDEX) {
  let stack;
  try {
    stack = doc.elementsFromPoint(win.innerWidth / 2, win.innerHeight / 2) ?? [];
  } catch {
    return false;
  }
  const seen = /* @__PURE__ */ new Set();
  for (const hit of stack) {
    for (let el = hit; el && !seen.has(el); el = el.parentElement) {
      seen.add(el);
      let cs;
      try {
        cs = win.getComputedStyle(el);
      } catch {
        continue;
      }
      if (cs.position !== "fixed") continue;
      const zi = parseInt(cs.zIndex, 10);
      if (!Number.isFinite(zi) || zi <= z) continue;
      const r = el.getBoundingClientRect?.();
      if (r && r.width >= win.innerWidth * 0.9 && r.height >= win.innerHeight * 0.9) return true;
    }
  }
  return false;
}
function ideChordOpens(e, deps) {
  return opensIde(e, deps.isOpen(), deps.mac) && !deps.covered();
}
function installIdeShortcut(target, deps) {
  const onKey = (e) => {
    if (!ideChordOpens(e, deps)) return;
    e.preventDefault();
    deps.open();
  };
  target.addEventListener("keydown", onKey);
  return () => target.removeEventListener("keydown", onKey);
}
function takeFocusForPanel(root2, doc) {
  const before = doc.activeElement;
  if (!root2) return () => {
  };
  try {
    root2.focus({ preventScroll: true });
  } catch {
  }
  if (doc.activeElement === before && before && before !== doc.body) {
    try {
      before.blur?.();
    } catch {
    }
  }
  return () => {
    if (!before || before === doc.body || before.isConnected === false) return;
    try {
      before.focus({ preventScroll: true });
    } catch {
    }
  };
}
const GOD_ID = "god";
function useResolvedGodName() {
  const [godName, setGodName] = reactExports.useState(DEFAULT_GOD_NAME);
  reactExports.useEffect(() => {
    let cancelled = false;
    void Promise.all([
      window.cth.hiveRegistry().catch(() => null),
      window.cth.getConfig?.().catch(() => null)
    ]).then(([reg, cfg]) => {
      if (!cancelled) setGodName(resolveGodName(reg?.agents?.[GOD_ID]?.name || cfg?.godName));
    });
    const onRename = (ev) => {
      if (!cancelled && typeof ev?.detail === "string" && ev.detail.trim()) {
        setGodName(resolveGodName(ev.detail));
      }
    };
    window.addEventListener("cth:god-name", onRename);
    return () => {
      cancelled = true;
      window.removeEventListener("cth:god-name", onRename);
    };
  }, []);
  return godName;
}
function useRtl() {
  const { i18n } = useTranslation();
  return isRtlLanguage(i18n.language);
}
function useDirectionSync() {
  const { i18n } = useTranslation();
  const lng = i18n.language;
  reactExports.useEffect(() => {
    const html2 = document.documentElement;
    html2.setAttribute("dir", directionFor(lng));
    html2.setAttribute("lang", lng || "en");
  }, [lng]);
}
const LS_KEY = "cth.theme";
const LEGACY_LS_KEY = "cth.ptyTheme";
function load() {
  try {
    const v2 = window.localStorage.getItem(LS_KEY) ?? window.localStorage.getItem(LEGACY_LS_KEY);
    if (v2 === "dark" || v2 === "light") return v2;
  } catch {
  }
  return "light";
}
let theme = load();
const subscribers = /* @__PURE__ */ new Set();
function apply$1() {
  try {
    document.documentElement.dataset.cthTheme = theme;
  } catch {
  }
}
apply$1();
function appTheme() {
  return theme;
}
function setAppTheme(next) {
  if (next === theme) return;
  theme = next;
  try {
    window.localStorage.setItem(LS_KEY, next);
  } catch {
  }
  apply$1();
  subscribers.forEach((fn) => fn());
}
function adoptAppTheme(next) {
  if (next === theme) return;
  theme = next;
  apply$1();
  subscribers.forEach((fn) => fn());
}
function toggleAppTheme() {
  const next = theme === "dark" ? "light" : "dark";
  setAppTheme(next);
  return next;
}
function useAppTheme() {
  return reactExports.useSyncExternalStore(
    (onChange) => {
      subscribers.add(onChange);
      return () => subscribers.delete(onChange);
    },
    () => theme
  );
}
function readTokens(map2, fallback2) {
  let cs = null;
  try {
    cs = getComputedStyle(document.documentElement);
  } catch {
  }
  const out = {};
  for (const key of Object.keys(map2)) {
    const v2 = cs?.getPropertyValue(map2[key]).trim();
    out[key] = v2 || fallback2[key];
  }
  return out;
}
const SURFACE_TOKENS = {
  background: "--cth-paper-100",
  foreground: "--cth-ink-900",
  selectionBackground: "--cth-cream-200",
  border: "--cth-ink-300",
  dim: "--cth-ink-500",
  gutter: "--cth-cream-100",
  lineHighlight: "--cth-cream-200",
  cursor: "--cth-coral"
};
const SURFACE_FALLBACK = {
  background: "#FCFAF0",
  foreground: "#1A1320",
  selectionBackground: "#FFEC99",
  border: "#A899B5",
  dim: "#6B5878",
  gutter: "#FFF8E7",
  lineHighlight: "#FFF8E7",
  cursor: "#D96A62"
};
function readSurface() {
  return readTokens(SURFACE_TOKENS, SURFACE_FALLBACK);
}
const OFFICE_LIGHT = {
  black: "#1A1320",
  red: "#D1453B",
  green: "#20904B",
  yellow: "#9C6B00",
  blue: "#2B6CB0",
  magenta: "#8A5CF0",
  cyan: "#1F9C94",
  white: "#3A2F44",
  brightBlack: "#6B5878",
  brightRed: "#E0584E",
  brightGreen: "#2E9E54",
  brightYellow: "#B8860B",
  brightBlue: "#3B7DC4",
  brightMagenta: "#9B72F2",
  brightCyan: "#2BA89F",
  brightWhite: "#1A1320"
};
const OFFICE_DARK = {
  black: "#222229",
  red: "#E08C82",
  green: "#74C096",
  yellow: "#CFAA57",
  blue: "#6FB3C4",
  magenta: "#A896E3",
  cyan: "#6FB3C4",
  white: "#DEDBD6",
  brightBlack: "#96919F",
  brightRed: "#EBA39C",
  brightGreen: "#96CDA9",
  brightYellow: "#E5C87E",
  brightBlue: "#8FC5D1",
  brightMagenta: "#C0B3EB",
  brightCyan: "#8FC5D1",
  brightWhite: "#EFEDE9"
};
const ANSI = {
  office: { light: OFFICE_LIGHT, dark: OFFICE_DARK },
  professional: { light: OFFICE_LIGHT, dark: OFFICE_DARK }
};
function ansiFor(skin, theme2) {
  return ANSI[skin][theme2];
}
function ansiForProvider(skin, theme2, provider, background) {
  const base = ansiFor(skin, theme2);
  if (provider === "grok" && theme2 === "light") return { ...base, brightWhite: background };
  return base;
}
function xtermTheme(skin, theme2, provider) {
  const s = readSurface();
  return {
    background: s.background,
    foreground: s.foreground,
    cursor: s.cursor,
    cursorAccent: s.background,
    selectionBackground: s.selectionBackground,
    selectionForeground: s.foreground,
    ...ansiForProvider(skin, theme2, provider, s.background)
  };
}
const paths = {
  // 16x16 each, designed on pixel grid
  // Cog with four teeth (N/S/E/W) + a square hub hole. The hole is a second
  // subpath cut out via fill-rule: evenodd (set on the <path> below).
  gear: {
    accentColor: "var(--cth-ink-300)",
    ink: "M6 1h4v3h2v2h3v4h-3v2h-2v3h-4v-3h-2v-2h-3v-4h3v-2h2v-3zM6 6h4v4h-4z"
  },
  plus: {
    accentColor: "var(--cth-mint)",
    ink: "M7 2h2v5h5v2H9v5H7V9H2V7h5V2z"
  },
  x: {
    accentColor: "var(--cth-coral)",
    ink: "M3 3h2v2h2v2h2V5h2V3h2v2h-2v2h-2v2h2v2h2v2h-2v-2h-2V9H7v2H5v2H3v-2h2v-2h2V7H5V5H3V3z"
  },
  check: {
    accentColor: "var(--cth-mint)",
    ink: "M13 4h2v2h-2v2h-2v2H9v2H7v2H5v-2H3v-2H1V8h2v2h2v2h2v-2h2V8h2V6h2V4z"
  },
  "arrow-right": {
    accentColor: "var(--cth-sky)",
    ink: "M8 3h2v2h2v2h2v2h-2v2h-2v2H8v-2h2V9H2V7h8V5H8V3z"
  },
  // Notebook + pen. Two earlier tries were solid pixel-art pencils and both read
  // as a blob at 16px; this sits next to `code` and `terminal` in the same row,
  // so it is drawn the way they are — hairline outlines, one colour, two whole
  // objects with a clear gap between them rather than one overlapping the other.
  // Notepad with the pen laid ACROSS its top-right corner, not parked beside it.
  // The pen breaks the pad's outline where it crosses, and that broken edge is
  // the whole trick — two shapes sharing one ink colour only read as "over" if
  // the lower one visibly stops. Same hairline weight as code/terminal/git.
  edit: {
    accentColor: "var(--cth-lilac)",
    ink: "M13 1h2v1h-2zM1 2h10v1h-10zM12 2h2v1h-2zM1 3h1v1h-1zM11 3h2v1h-2zM1 4h1v1h-1zM10 4h2v1h-2zM1 5h1v1h-1zM9 5h2v1h-2zM1 6h1v1h-1zM3 6h5v1h-5zM9 6h1v1h-1zM1 7h1v1h-1zM10 7h1v1h-1zM1 8h1v1h-1zM10 8h1v1h-1zM1 9h1v1h-1zM3 9h5v1h-5zM10 9h1v1h-1zM1 10h1v1h-1zM10 10h1v1h-1zM1 11h1v1h-1zM10 11h1v1h-1zM1 12h1v1h-1zM3 12h5v1h-5zM10 12h1v1h-1zM1 13h1v1h-1zM10 13h1v1h-1zM1 14h1v1h-1zM10 14h1v1h-1zM1 15h10v1h-10z"
  },
  pause: {
    accentColor: "var(--cth-lemon)",
    ink: "M4 3h3v10H4V3zm5 0h3v10H9V3z"
  },
  play: {
    accentColor: "var(--cth-mint)",
    ink: "M4 3h2v2h2v2h2v2H8v2H6v2H4V3z"
  },
  bell: {
    accentColor: "var(--cth-peach)",
    ink: "M7 1h2v1h1v1h1v6h1v2H3V9h1V3h1V2h1V1h1zm0 12h2v2H7v-2z"
  },
  folder: {
    accentColor: "var(--cth-lemon)",
    ink: "M1 3h6v1h8v9H1V3zm1 1v8h12V5H6V4H2z"
  },
  // Picture frame with a stepped mountain and a sun. The frame's two subpaths
  // cut a hole via evenodd (same trick as `terminal`); the mountain rows sit
  // inside that hole, so each adds a third crossing and fills again.
  image: {
    accentColor: "var(--cth-lemon)",
    accent: "M4 5h2v2H4V5z",
    ink: "M1 2h14v12H1V2zm1 1v10h12V3H2zM8 6h2v1H8zM7 7h4v1H7zM6 8h6v1H6zM5 9h8v1H5zM4 10h9v2H4z"
  },
  terminal: {
    accentColor: "var(--cth-mint)",
    ink: "M1 2h14v12H1V2zm1 1v10h12V3H2zm1 2h1v1h1v1h1v1H5v1H4v1H3V9h1V8h1V7H4V6H3V5zm5 5h4v1H8v-1z"
  },
  // The branch graph, which is what git's own mark is: a trunk with two commit
  // nodes and one branch arcing off into a third. Drawn at the same hairline
  // weight as `code` and `terminal` so a row of them reads as one set — a
  // solid-filled mark next to those two looks like a different icon family.
  git: {
    accentColor: "var(--cth-coral)",
    ink: "M5 1h3v1h-3zM4 2h1v1h-1zM8 2h1v1h-1zM4 3h1v1h-1zM8 3h1v1h-1zM5 4h3v1h-3zM6 5h1v1h-1zM6 6h1v1h-1zM9 6h3v1h-3zM6 7h1v1h-1zM8 7h1v1h-1zM12 7h1v1h-1zM6 8h3v1h-3zM12 8h1v1h-1zM6 9h1v1h-1zM9 9h3v1h-3zM6 10h1v1h-1zM5 11h3v1h-3zM4 12h1v1h-1zM8 12h1v1h-1zM4 13h1v1h-1zM8 13h1v1h-1zM5 14h3v1h-3z"
  },
  code: {
    accentColor: "var(--cth-sky)",
    ink: "M5 3h1v1H5v1H4v1H3v1H2v1h1v1h1v1h1v1h1v1H5v-1H4v-1H3v-1H2v-1H1V7h1V6h1V5h1V4h1V3zm5 0h1v1h1v1h1v1h1v1h1v1h-1v1h-1v1h-1v1h-1v1h-1v-1h1v-1h1v-1h1V9h1V7h-1V6h-1V5h-1V4h-1V3z"
  },
  web: {
    accentColor: "var(--cth-lilac)",
    ink: "M7 1h2v1h2v1h1v1h1v2h1v2h-1v2h-1v1h-1v1H9v1H7v-1H5v-1H4v-1H3V9H2V7h1V5h1V4h1V3h2V2h0V1zm0 2v1H5v1H4v1H3v2h2V8h0V7h2V6h0V5h2V4h0V3H7zm2 1h1v1h1v1h1v2h-1v1H9V8h1V7h0V6h0V5h-1V4z"
  },
  mcp: {
    accentColor: "var(--cth-lilac)",
    ink: "M8 1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h-1v1h-1v1h-1v1h-1v1h-1v1H8v1H7v-1H6v-1H5v-1H4v-1H3v-1H2V9H1V8h1V7h1V6h1V5h1V4h1V3h1V2h1V1zm0 2v1H7v1H6v1H5v1H4v1H3v1h1v1h1v1h1v1h1v1h1v1h1v-1h1v-1h1v-1h1v-1h1V9h1V8h-1V7h-1V6h-1V5h-1V4h-1V3h-1V2H8z"
  },
  sparkle: {
    accentColor: "var(--cth-lemon)",
    ink: "M8 1h1v3h3v1H9v3H8V5H5V4h3V1zm-4 8h1v2h2v1H5v2H4v-2H2v-1h2V9zm8-1h1v2h2v1h-2v2h-1v-2H10v-1h2V8z"
  },
  expand: {
    accentColor: "var(--cth-sky)",
    ink: "M1 1h6v2H3v4H1V1zm14 0v6h-2V3H9V1h6zM1 9h2v4h4v2H1V9zm14 0v6H9v-2h4V9h2z"
  },
  minimize: {
    accentColor: "var(--cth-sky)",
    ink: "M5 1h2v6H1V5h4V1zm4 0h2v4h4v2H9V1zM1 9h6v6H5v-4H1V9zm8 0h6v2h-4v4H9V9z"
  },
  // Wall clock at five o'clock — closing time. Ring as an evenodd cutout,
  // hands as a second subpath (minute hand up, hour hand toward 5).
  clock: {
    accentColor: "var(--cth-lemon)",
    ink: "M5 1h6v1h2v2h1v2h1v4h-1v2h-1v2h-2v1H5v-1H3v-2H2V8H1V6h1V4h1V2h2V1zm0 2H4v1H3v2H2v4h1v2h1v1h1v1h6v-1h1v-1h1v-2h1V6h-1V4h-1V3h-1V2H5v1zm2 1h2v4h2v1h1v1h-1v1h-1v-1H9v1H7V4z"
  },
  // Ruled page — the trigger-history ledger. Frame as an evenodd cutout, three
  // written lines inside it (the last one short, like a part-filled entry).
  ledger: {
    accentColor: "var(--cth-lemon)",
    ink: "M2 1h12v14H2V1zM3 2v12h10V2H3zM5 4h6v1H5zM5 7h6v1H5zM5 10h4v1H5z"
  },
  // Microphone: a solid capsule head, an open cradle, a stem, and a base.
  mic: {
    accentColor: "var(--cth-coral)",
    ink: "M6 2h4v7H6V2z M4 9h1v2H4z M11 9h1v2h-1z M4 11h8v1H4z M7 12h2v2H7z M5 14h6v1H5z"
  },
  // Filled disc with the 'i' knocked OUT of it — the dot and stem are separate
  // subpaths cut by fill-rule: evenodd, same trick as the gear's hub hole. A
  // knocked-out glyph stays legible at 16px where a 1px-stroked outline would
  // shimmer against the pixel grid.
  info: {
    accentColor: "var(--cth-sky)",
    ink: "M5 1h6v1h2v1h1v2h1v6h-1v2h-1v1h-2v1H5v-1H3v-1H2v-2H1V5h1V3h1V2h2V1z M7 4h2v2H7z M7 7h2v5H7z"
  },
  // Panel outline with the left column filled — the standard sidebar-toggle
  // glyph. Three subpaths under fill-rule: evenodd — frame, hollow interior,
  // then the left column, which lands on an ODD crossing count and so fills back
  // in. Deliberately NOT `minimize`/`expand`: those sit in the same toolbar
  // meaning "exit fullscreen", and two size-ish arrows side by side read as the
  // same control twice.
  sidebar: {
    accentColor: "var(--cth-ink-300)",
    ink: "M1 3h14v10H1z M2 4h12v8H2z M2 4h4v8H2z"
  }
};
function Icon({ name: name2, size: size2 = 1, style }) {
  const def = paths[name2];
  const dim = 16 * size2;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      viewBox: "0 0 16 16",
      width: dim,
      height: dim,
      shapeRendering: "crispEdges",
      style: { display: "inline-block", ...style },
      "aria-hidden": true,
      children: [
        def.accent && /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: def.accent, fill: def.accentColor, fillRule: "evenodd" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: def.ink, fill: "currentColor", fillRule: "evenodd" })
      ]
    }
  );
}
function layoutGraph(commits) {
  const lanes = [];
  const rows = [];
  let maxLane = 0;
  for (const c of commits) {
    let lane = lanes.findIndex((s) => s === c.sha);
    if (lane === -1) {
      lane = lanes.findIndex((s) => s === void 0);
      if (lane === -1) {
        lane = lanes.length;
        lanes.push(c.sha);
      } else lanes[lane] = c.sha;
    }
    const parents = [];
    if (c.parents.length === 0) {
      lanes[lane] = void 0;
    } else {
      for (let i = 0; i < c.parents.length; i++) {
        const p = c.parents[i];
        if (i === 0) {
          lanes[lane] = p;
          parents.push({ sha: p, lane });
        } else {
          let pl = lanes.findIndex((s) => s === void 0);
          if (pl === -1) {
            pl = lanes.length;
            lanes.push(p);
          } else lanes[pl] = p;
          parents.push({ sha: p, lane: pl });
        }
      }
    }
    while (lanes.length > 0 && lanes[lanes.length - 1] === void 0) lanes.pop();
    rows.push({ sha: c.sha, lane, parents });
    if (lane > maxLane) maxLane = lane;
    for (const p of parents) if (p.lane > maxLane) maxLane = p.lane;
  }
  return { rows, maxLane };
}
const LANE_COLORS = [
  "var(--cth-sky)",
  "var(--cth-lemon)",
  "var(--cth-mint)",
  "var(--cth-coral)",
  "var(--cth-lilac)",
  "var(--cth-peach)"
];
const ROW_H = 24;
const LANE_W = 13;
const MAX_LANES = 6;
const DOT_R = 3.5;
const BEND = 8;
function relTime(ms) {
  const delta = Math.max(0, Date.now() / 1e3 - ms / 1e3);
  if (delta < 60) return `${Math.round(delta)}s`;
  if (delta < 3600) return `${Math.round(delta / 60)}m`;
  if (delta < 86400) return `${Math.round(delta / 3600)}h`;
  if (delta < 86400 * 30) return `${Math.round(delta / 86400)}d`;
  return `${Math.round(delta / (86400 * 30))}mo`;
}
function cleanRefs(refs) {
  const out = [];
  for (const raw of refs) {
    const name2 = raw.replace("HEAD ->", "").replace("tag:", "").trim();
    if (!name2 || name2 === "HEAD") continue;
    if (!out.includes(name2)) out.push(name2);
  }
  return out;
}
function CommitGraph({ commits, currentBranch, onCommitClick }) {
  const { rows, railW, rowIndex } = reactExports.useMemo(() => {
    const layout2 = layoutGraph(commits.map((c) => ({ sha: c.sha, parents: c.parents })));
    const idx = /* @__PURE__ */ new Map();
    commits.forEach((c, i) => idx.set(c.sha, i));
    const lanes = Math.min(layout2.maxLane, MAX_LANES - 1) + 1;
    return {
      rows: layout2.rows,
      railW: lanes * LANE_W + 8,
      rowIndex: idx
    };
  }, [commits]);
  if (commits.length === 0) return null;
  const laneX = (lane) => Math.min(lane, MAX_LANES - 1) * LANE_W + LANE_W / 2 + 4;
  const rowY = (i) => i * ROW_H + ROW_H / 2;
  const height = commits.length * ROW_H;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cth-commit-graph", style: { position: "relative", minWidth: 0 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "svg",
      {
        width: railW,
        height,
        style: { position: "absolute", left: 0, top: 0, pointerEvents: "none" },
        "aria-hidden": true,
        children: [
          rows.map((r, i) => {
            const x1 = laneX(r.lane);
            const y1 = rowY(i);
            return r.parents.map((p) => {
              const j = rowIndex.get(p.sha);
              const color2 = LANE_COLORS[Math.min(p.lane, MAX_LANES - 1) % LANE_COLORS.length];
              if (j === void 0) {
                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: `M ${x1} ${y1} L ${x1} ${height}`,
                    stroke: color2,
                    strokeWidth: 1.5,
                    fill: "none",
                    opacity: 0.5
                  },
                  `${r.sha}-${p.sha}`
                );
              }
              const x2 = laneX(p.lane);
              const y2 = rowY(j);
              const d = x1 === x2 ? `M ${x1} ${y1} L ${x2} ${y2}` : `M ${x1} ${y1} L ${x1} ${y2 - BEND} Q ${x1} ${y2} ${x2} ${y2}`;
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  d,
                  stroke: color2,
                  strokeWidth: 1.5,
                  fill: "none"
                },
                `${r.sha}-${p.sha}`
              );
            });
          }),
          rows.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "circle",
            {
              cx: laneX(r.lane),
              cy: rowY(i),
              r: DOT_R,
              fill: LANE_COLORS[Math.min(r.lane, MAX_LANES - 1) % LANE_COLORS.length],
              stroke: "var(--cth-paper-100)",
              strokeWidth: 1.5
            },
            r.sha
          ))
        ]
      }
    ),
    commits.map((c, i) => {
      const refs = cleanRefs(c.refs);
      const head = refs[0];
      const isCurrent = !!head && !!currentBranch && head.endsWith(currentBranch);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          onClick: onCommitClick ? () => onCommitClick(c.sha) : void 0,
          title: `${c.shortSha} · ${c.subject}
${c.author} · ${relTime(c.time * 1e3)} ago`,
          style: {
            height: ROW_H,
            display: "flex",
            alignItems: "center",
            gap: 6,
            paddingLeft: railW + 4,
            paddingRight: 8,
            minWidth: 0,
            cursor: onCommitClick ? "pointer" : "default",
            fontSize: 12,
            lineHeight: `${ROW_H}px`,
            whiteSpace: "nowrap"
          },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
              fontFamily: "var(--cth-font-mono)",
              color: "var(--cth-ink-500)",
              flexShrink: 0
            }, children: c.shortSha }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
              flex: 1,
              minWidth: 0,
              overflow: "hidden",
              textOverflow: "ellipsis",
              color: "var(--cth-ink-900)"
            }, children: c.subject }),
            head && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
              flexShrink: 1,
              minWidth: 0,
              maxWidth: "38%",
              overflow: "hidden",
              textOverflow: "ellipsis",
              padding: "0 5px",
              fontSize: 11,
              fontFamily: "var(--cth-font-mono)",
              color: isCurrent ? "var(--cth-ink-900)" : "var(--cth-ink-700)",
              background: isCurrent ? "var(--cth-lemon-light)" : "transparent",
              boxShadow: `inset 0 0 0 1px ${isCurrent ? "var(--cth-lemon)" : "var(--cth-ink-300)"}`
            }, children: head }),
            refs.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { flexShrink: 0, fontSize: 11, color: "var(--cth-ink-500)" }, children: [
              "+",
              refs.length - 1
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
              flexShrink: 0,
              fontFamily: "var(--cth-font-mono)",
              fontSize: 11,
              color: "var(--cth-ink-500)"
            }, children: relTime(c.time * 1e3) })
          ]
        },
        c.sha
      );
    })
  ] });
}
function ok$2() {
}
function unreachable() {
}
function stringify$2(values, options) {
  const settings = {};
  const input = values[values.length - 1] === "" ? [...values, ""] : values;
  return input.join(
    (settings.padRight ? " " : "") + "," + (settings.padLeft === false ? "" : " ")
  ).trim();
}
const nameRe = /^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u;
const nameReJsx = /^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u;
const emptyOptions$3 = {};
function name(name2, options) {
  const settings = emptyOptions$3;
  const re2 = settings.jsx ? nameReJsx : nameRe;
  return re2.test(name2);
}
const re = /[ \t\n\f\r]/g;
function whitespace(thing) {
  return typeof thing === "object" ? thing.type === "text" ? empty$2(thing.value) : false : empty$2(thing);
}
function empty$2(value) {
  return value.replace(re, "") === "";
}
class Schema {
  /**
   * @param {SchemaType['property']} property
   *   Property.
   * @param {SchemaType['normal']} normal
   *   Normal.
   * @param {Space | undefined} [space]
   *   Space.
   * @returns
   *   Schema.
   */
  constructor(property, normal, space2) {
    this.normal = normal;
    this.property = property;
    if (space2) {
      this.space = space2;
    }
  }
}
Schema.prototype.normal = {};
Schema.prototype.property = {};
Schema.prototype.space = void 0;
function merge$1(definitions, space2) {
  const property = {};
  const normal = {};
  for (const definition2 of definitions) {
    Object.assign(property, definition2.property);
    Object.assign(normal, definition2.normal);
  }
  return new Schema(property, normal, space2);
}
function normalize$2(value) {
  return value.toLowerCase();
}
class Info {
  /**
   * @param {string} property
   *   Property.
   * @param {string} attribute
   *   Attribute.
   * @returns
   *   Info.
   */
  constructor(property, attribute) {
    this.attribute = attribute;
    this.property = property;
  }
}
Info.prototype.attribute = "";
Info.prototype.booleanish = false;
Info.prototype.boolean = false;
Info.prototype.commaOrSpaceSeparated = false;
Info.prototype.commaSeparated = false;
Info.prototype.defined = false;
Info.prototype.mustUseProperty = false;
Info.prototype.number = false;
Info.prototype.overloadedBoolean = false;
Info.prototype.property = "";
Info.prototype.spaceSeparated = false;
Info.prototype.space = void 0;
let powers = 0;
const boolean$1 = increment();
const booleanish = increment();
const overloadedBoolean = increment();
const number = increment();
const spaceSeparated = increment();
const commaSeparated = increment();
const commaOrSpaceSeparated = increment();
function increment() {
  return 2 ** ++powers;
}
const types = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  boolean: boolean$1,
  booleanish,
  commaOrSpaceSeparated,
  commaSeparated,
  number,
  overloadedBoolean,
  spaceSeparated
}, Symbol.toStringTag, { value: "Module" }));
const checks = (
  /** @type {ReadonlyArray<keyof typeof types>} */
  Object.keys(types)
);
class DefinedInfo extends Info {
  /**
   * @constructor
   * @param {string} property
   *   Property.
   * @param {string} attribute
   *   Attribute.
   * @param {number | null | undefined} [mask]
   *   Mask.
   * @param {Space | undefined} [space]
   *   Space.
   * @returns
   *   Info.
   */
  constructor(property, attribute, mask, space2) {
    let index2 = -1;
    super(property, attribute);
    mark(this, "space", space2);
    if (typeof mask === "number") {
      while (++index2 < checks.length) {
        const check = checks[index2];
        mark(this, checks[index2], (mask & types[check]) === types[check]);
      }
    }
  }
}
DefinedInfo.prototype.defined = true;
function mark(values, key, value) {
  if (value) {
    values[key] = value;
  }
}
function create$3(definition2) {
  const properties = {};
  const normals = {};
  for (const [property, value] of Object.entries(definition2.properties)) {
    const info = new DefinedInfo(
      property,
      definition2.transform(definition2.attributes || {}, property),
      value,
      definition2.space
    );
    if (definition2.mustUseProperty && definition2.mustUseProperty.includes(property)) {
      info.mustUseProperty = true;
    }
    properties[property] = info;
    normals[normalize$2(property)] = property;
    normals[normalize$2(info.attribute)] = property;
  }
  return new Schema(properties, normals, definition2.space);
}
const aria = create$3({
  properties: {
    ariaActiveDescendant: null,
    ariaAtomic: booleanish,
    ariaAutoComplete: null,
    ariaBusy: booleanish,
    ariaChecked: booleanish,
    ariaColCount: number,
    ariaColIndex: number,
    ariaColSpan: number,
    ariaControls: spaceSeparated,
    ariaCurrent: null,
    ariaDescribedBy: spaceSeparated,
    ariaDetails: null,
    ariaDisabled: booleanish,
    ariaDropEffect: spaceSeparated,
    ariaErrorMessage: null,
    ariaExpanded: booleanish,
    ariaFlowTo: spaceSeparated,
    ariaGrabbed: booleanish,
    ariaHasPopup: null,
    ariaHidden: booleanish,
    ariaInvalid: null,
    ariaKeyShortcuts: null,
    ariaLabel: null,
    ariaLabelledBy: spaceSeparated,
    ariaLevel: number,
    ariaLive: null,
    ariaModal: booleanish,
    ariaMultiLine: booleanish,
    ariaMultiSelectable: booleanish,
    ariaOrientation: null,
    ariaOwns: spaceSeparated,
    ariaPlaceholder: null,
    ariaPosInSet: number,
    ariaPressed: booleanish,
    ariaReadOnly: booleanish,
    ariaRelevant: null,
    ariaRequired: booleanish,
    ariaRoleDescription: spaceSeparated,
    ariaRowCount: number,
    ariaRowIndex: number,
    ariaRowSpan: number,
    ariaSelected: booleanish,
    ariaSetSize: number,
    ariaSort: null,
    ariaValueMax: number,
    ariaValueMin: number,
    ariaValueNow: number,
    ariaValueText: null,
    role: null
  },
  transform(_2, property) {
    return property === "role" ? property : "aria-" + property.slice(4).toLowerCase();
  }
});
function caseSensitiveTransform(attributes, attribute) {
  return attribute in attributes ? attributes[attribute] : attribute;
}
function caseInsensitiveTransform(attributes, property) {
  return caseSensitiveTransform(attributes, property.toLowerCase());
}
const html$5 = create$3({
  attributes: {
    acceptcharset: "accept-charset",
    classname: "class",
    htmlfor: "for",
    httpequiv: "http-equiv"
  },
  mustUseProperty: ["checked", "multiple", "muted", "selected"],
  properties: {
    // Standard Properties.
    abbr: null,
    accept: commaSeparated,
    acceptCharset: spaceSeparated,
    accessKey: spaceSeparated,
    action: null,
    allow: null,
    allowFullScreen: boolean$1,
    allowPaymentRequest: boolean$1,
    allowUserMedia: boolean$1,
    alpha: boolean$1,
    alt: null,
    as: null,
    async: boolean$1,
    autoCapitalize: null,
    autoComplete: spaceSeparated,
    autoFocus: boolean$1,
    autoPlay: boolean$1,
    blocking: spaceSeparated,
    capture: null,
    charSet: null,
    checked: boolean$1,
    cite: null,
    className: spaceSeparated,
    closedBy: null,
    colorSpace: null,
    cols: number,
    colSpan: number,
    command: null,
    commandFor: null,
    content: null,
    contentEditable: booleanish,
    controls: boolean$1,
    controlsList: spaceSeparated,
    coords: number | commaSeparated,
    crossOrigin: null,
    data: null,
    dateTime: null,
    decoding: null,
    default: boolean$1,
    defer: boolean$1,
    dir: null,
    dirName: null,
    disabled: boolean$1,
    download: overloadedBoolean,
    draggable: booleanish,
    encType: null,
    enterKeyHint: null,
    fetchPriority: null,
    form: null,
    formAction: null,
    formEncType: null,
    formMethod: null,
    formNoValidate: boolean$1,
    formTarget: null,
    headers: spaceSeparated,
    height: number,
    hidden: overloadedBoolean,
    high: number,
    href: null,
    hrefLang: null,
    htmlFor: spaceSeparated,
    httpEquiv: spaceSeparated,
    id: null,
    imageSizes: null,
    imageSrcSet: null,
    inert: boolean$1,
    inputMode: null,
    integrity: null,
    is: null,
    isMap: boolean$1,
    itemId: null,
    itemProp: spaceSeparated,
    itemRef: spaceSeparated,
    itemScope: boolean$1,
    itemType: spaceSeparated,
    kind: null,
    label: null,
    lang: null,
    language: null,
    list: null,
    loading: null,
    loop: boolean$1,
    low: number,
    manifest: null,
    max: null,
    maxLength: number,
    media: null,
    method: null,
    min: null,
    minLength: number,
    multiple: boolean$1,
    muted: boolean$1,
    name: null,
    nonce: null,
    noModule: boolean$1,
    noValidate: boolean$1,
    onAbort: null,
    onAfterPrint: null,
    onAuxClick: null,
    onBeforeMatch: null,
    onBeforePrint: null,
    onBeforeToggle: null,
    onBeforeUnload: null,
    onBlur: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onContextLost: null,
    onContextMenu: null,
    onContextRestored: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFormData: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLanguageChange: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadEnd: null,
    onLoadStart: null,
    onMessage: null,
    onMessageError: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRejectionHandled: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onScrollEnd: null,
    onSecurityPolicyViolation: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onSlotChange: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnhandledRejection: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onWheel: null,
    open: boolean$1,
    optimum: number,
    pattern: null,
    ping: spaceSeparated,
    placeholder: null,
    playsInline: boolean$1,
    popover: null,
    popoverTarget: null,
    popoverTargetAction: null,
    poster: null,
    preload: null,
    readOnly: boolean$1,
    referrerPolicy: null,
    rel: spaceSeparated,
    required: boolean$1,
    reversed: boolean$1,
    rows: number,
    rowSpan: number,
    sandbox: spaceSeparated,
    scope: null,
    scoped: boolean$1,
    seamless: boolean$1,
    selected: boolean$1,
    shadowRootClonable: boolean$1,
    shadowRootCustomElementRegistry: boolean$1,
    shadowRootDelegatesFocus: boolean$1,
    shadowRootMode: null,
    shadowRootSerializable: boolean$1,
    shape: null,
    size: number,
    sizes: null,
    slot: null,
    span: number,
    spellCheck: booleanish,
    src: null,
    srcDoc: null,
    srcLang: null,
    srcSet: null,
    start: number,
    step: null,
    style: null,
    tabIndex: number,
    target: null,
    title: null,
    translate: null,
    type: null,
    typeMustMatch: boolean$1,
    useMap: null,
    value: booleanish,
    width: number,
    wrap: null,
    writingSuggestions: null,
    // Legacy.
    // See: https://html.spec.whatwg.org/#other-elements,-attributes-and-apis
    align: null,
    // Several. Use CSS `text-align` instead,
    aLink: null,
    // `<body>`. Use CSS `a:active {color}` instead
    archive: spaceSeparated,
    // `<object>`. List of URIs to archives
    axis: null,
    // `<td>` and `<th>`. Use `scope` on `<th>`
    background: null,
    // `<body>`. Use CSS `background-image` instead
    bgColor: null,
    // `<body>` and table elements. Use CSS `background-color` instead
    border: number,
    // `<table>`. Use CSS `border-width` instead,
    borderColor: null,
    // `<table>`. Use CSS `border-color` instead,
    bottomMargin: number,
    // `<body>`
    cellPadding: null,
    // `<table>`
    cellSpacing: null,
    // `<table>`
    char: null,
    // Several table elements. When `align=char`, sets the character to align on
    charOff: null,
    // Several table elements. When `char`, offsets the alignment
    classId: null,
    // `<object>`
    clear: null,
    // `<br>`. Use CSS `clear` instead
    code: null,
    // `<object>`
    codeBase: null,
    // `<object>`
    codeType: null,
    // `<object>`
    color: null,
    // `<font>` and `<hr>`. Use CSS instead
    compact: boolean$1,
    // Lists. Use CSS to reduce space between items instead
    declare: boolean$1,
    // `<object>`
    event: null,
    // `<script>`
    face: null,
    // `<font>`. Use CSS instead
    frame: null,
    // `<table>`
    frameBorder: null,
    // `<iframe>`. Use CSS `border` instead
    hSpace: number,
    // `<img>` and `<object>`
    leftMargin: number,
    // `<body>`
    link: null,
    // `<body>`. Use CSS `a:link {color: *}` instead
    longDesc: null,
    // `<frame>`, `<iframe>`, and `<img>`. Use an `<a>`
    lowSrc: null,
    // `<img>`. Use a `<picture>`
    marginHeight: number,
    // `<body>`
    marginWidth: number,
    // `<body>`
    noResize: boolean$1,
    // `<frame>`
    noHref: boolean$1,
    // `<area>`. Use no href instead of an explicit `nohref`
    noShade: boolean$1,
    // `<hr>`. Use background-color and height instead of borders
    noWrap: boolean$1,
    // `<td>` and `<th>`
    object: null,
    // `<applet>`
    profile: null,
    // `<head>`
    prompt: null,
    // `<isindex>`
    rev: null,
    // `<link>`
    rightMargin: number,
    // `<body>`
    rules: null,
    // `<table>`
    scheme: null,
    // `<meta>`
    scrolling: booleanish,
    // `<frame>`. Use overflow in the child context
    standby: null,
    // `<object>`
    summary: null,
    // `<table>`
    text: null,
    // `<body>`. Use CSS `color` instead
    topMargin: number,
    // `<body>`
    valueType: null,
    // `<param>`
    version: null,
    // `<html>`. Use a doctype.
    vAlign: null,
    // Several. Use CSS `vertical-align` instead
    vLink: null,
    // `<body>`. Use CSS `a:visited {color}` instead
    vSpace: number,
    // `<img>` and `<object>`
    // Non-standard Properties.
    allowTransparency: null,
    autoCorrect: null,
    autoSave: null,
    credentialless: boolean$1,
    disablePictureInPicture: boolean$1,
    disableRemotePlayback: boolean$1,
    exportParts: commaSeparated,
    part: spaceSeparated,
    prefix: null,
    property: null,
    results: number,
    security: null,
    unselectable: null
  },
  space: "html",
  transform: caseInsensitiveTransform
});
const svg$3 = create$3({
  attributes: {
    accentHeight: "accent-height",
    alignmentBaseline: "alignment-baseline",
    arabicForm: "arabic-form",
    baselineShift: "baseline-shift",
    capHeight: "cap-height",
    className: "class",
    clipPath: "clip-path",
    clipRule: "clip-rule",
    colorInterpolation: "color-interpolation",
    colorInterpolationFilters: "color-interpolation-filters",
    colorProfile: "color-profile",
    colorRendering: "color-rendering",
    crossOrigin: "crossorigin",
    dataType: "datatype",
    dominantBaseline: "dominant-baseline",
    enableBackground: "enable-background",
    fillOpacity: "fill-opacity",
    fillRule: "fill-rule",
    floodColor: "flood-color",
    floodOpacity: "flood-opacity",
    fontFamily: "font-family",
    fontSize: "font-size",
    fontSizeAdjust: "font-size-adjust",
    fontStretch: "font-stretch",
    fontStyle: "font-style",
    fontVariant: "font-variant",
    fontWeight: "font-weight",
    glyphName: "glyph-name",
    glyphOrientationHorizontal: "glyph-orientation-horizontal",
    glyphOrientationVertical: "glyph-orientation-vertical",
    hrefLang: "hreflang",
    horizAdvX: "horiz-adv-x",
    horizOriginX: "horiz-origin-x",
    horizOriginY: "horiz-origin-y",
    imageRendering: "image-rendering",
    letterSpacing: "letter-spacing",
    lightingColor: "lighting-color",
    markerEnd: "marker-end",
    markerMid: "marker-mid",
    markerStart: "marker-start",
    maskType: "mask-type",
    navDown: "nav-down",
    navDownLeft: "nav-down-left",
    navDownRight: "nav-down-right",
    navLeft: "nav-left",
    navNext: "nav-next",
    navPrev: "nav-prev",
    navRight: "nav-right",
    navUp: "nav-up",
    navUpLeft: "nav-up-left",
    navUpRight: "nav-up-right",
    onAbort: "onabort",
    onActivate: "onactivate",
    onAfterPrint: "onafterprint",
    onBeforePrint: "onbeforeprint",
    onBegin: "onbegin",
    onCancel: "oncancel",
    onCanPlay: "oncanplay",
    onCanPlayThrough: "oncanplaythrough",
    onChange: "onchange",
    onClick: "onclick",
    onClose: "onclose",
    onCopy: "oncopy",
    onCueChange: "oncuechange",
    onCut: "oncut",
    onDblClick: "ondblclick",
    onDrag: "ondrag",
    onDragEnd: "ondragend",
    onDragEnter: "ondragenter",
    onDragExit: "ondragexit",
    onDragLeave: "ondragleave",
    onDragOver: "ondragover",
    onDragStart: "ondragstart",
    onDrop: "ondrop",
    onDurationChange: "ondurationchange",
    onEmptied: "onemptied",
    onEnd: "onend",
    onEnded: "onended",
    onError: "onerror",
    onFocus: "onfocus",
    onFocusIn: "onfocusin",
    onFocusOut: "onfocusout",
    onHashChange: "onhashchange",
    onInput: "oninput",
    onInvalid: "oninvalid",
    onKeyDown: "onkeydown",
    onKeyPress: "onkeypress",
    onKeyUp: "onkeyup",
    onLoad: "onload",
    onLoadedData: "onloadeddata",
    onLoadedMetadata: "onloadedmetadata",
    onLoadStart: "onloadstart",
    onMessage: "onmessage",
    onMouseDown: "onmousedown",
    onMouseEnter: "onmouseenter",
    onMouseLeave: "onmouseleave",
    onMouseMove: "onmousemove",
    onMouseOut: "onmouseout",
    onMouseOver: "onmouseover",
    onMouseUp: "onmouseup",
    onMouseWheel: "onmousewheel",
    onOffline: "onoffline",
    onOnline: "ononline",
    onPageHide: "onpagehide",
    onPageShow: "onpageshow",
    onPaste: "onpaste",
    onPause: "onpause",
    onPlay: "onplay",
    onPlaying: "onplaying",
    onPopState: "onpopstate",
    onProgress: "onprogress",
    onRateChange: "onratechange",
    onRepeat: "onrepeat",
    onReset: "onreset",
    onResize: "onresize",
    onScroll: "onscroll",
    onSeeked: "onseeked",
    onSeeking: "onseeking",
    onSelect: "onselect",
    onShow: "onshow",
    onStalled: "onstalled",
    onStorage: "onstorage",
    onSubmit: "onsubmit",
    onSuspend: "onsuspend",
    onTimeUpdate: "ontimeupdate",
    onToggle: "ontoggle",
    onUnload: "onunload",
    onVolumeChange: "onvolumechange",
    onWaiting: "onwaiting",
    onZoom: "onzoom",
    overlinePosition: "overline-position",
    overlineThickness: "overline-thickness",
    paintOrder: "paint-order",
    panose1: "panose-1",
    pointerEvents: "pointer-events",
    referrerPolicy: "referrerpolicy",
    renderingIntent: "rendering-intent",
    shapeRendering: "shape-rendering",
    stopColor: "stop-color",
    stopOpacity: "stop-opacity",
    strikethroughPosition: "strikethrough-position",
    strikethroughThickness: "strikethrough-thickness",
    strokeDashArray: "stroke-dasharray",
    strokeDashOffset: "stroke-dashoffset",
    strokeLineCap: "stroke-linecap",
    strokeLineJoin: "stroke-linejoin",
    strokeMiterLimit: "stroke-miterlimit",
    strokeOpacity: "stroke-opacity",
    strokeWidth: "stroke-width",
    tabIndex: "tabindex",
    textAnchor: "text-anchor",
    textDecoration: "text-decoration",
    textRendering: "text-rendering",
    transformOrigin: "transform-origin",
    typeOf: "typeof",
    underlinePosition: "underline-position",
    underlineThickness: "underline-thickness",
    unicodeBidi: "unicode-bidi",
    unicodeRange: "unicode-range",
    unitsPerEm: "units-per-em",
    vAlphabetic: "v-alphabetic",
    vHanging: "v-hanging",
    vIdeographic: "v-ideographic",
    vMathematical: "v-mathematical",
    vectorEffect: "vector-effect",
    vertAdvY: "vert-adv-y",
    vertOriginX: "vert-origin-x",
    vertOriginY: "vert-origin-y",
    wordSpacing: "word-spacing",
    writingMode: "writing-mode",
    xHeight: "x-height",
    // These were camelcased in Tiny. Now lowercased in SVG 2
    playbackOrder: "playbackorder",
    timelineBegin: "timelinebegin"
  },
  properties: {
    about: commaOrSpaceSeparated,
    accentHeight: number,
    accumulate: null,
    additive: null,
    alignmentBaseline: null,
    alphabetic: number,
    amplitude: number,
    arabicForm: null,
    ascent: number,
    attributeName: null,
    attributeType: null,
    azimuth: number,
    bandwidth: null,
    baselineShift: null,
    baseFrequency: null,
    baseProfile: null,
    bbox: null,
    begin: null,
    bias: number,
    by: null,
    calcMode: null,
    capHeight: number,
    className: spaceSeparated,
    clip: null,
    clipPath: null,
    clipPathUnits: null,
    clipRule: null,
    color: null,
    colorInterpolation: null,
    colorInterpolationFilters: null,
    colorProfile: null,
    colorRendering: null,
    content: null,
    contentScriptType: null,
    contentStyleType: null,
    crossOrigin: null,
    cursor: null,
    cx: null,
    cy: null,
    d: null,
    dataType: null,
    defaultAction: null,
    descent: number,
    diffuseConstant: number,
    direction: null,
    display: null,
    dur: null,
    divisor: number,
    dominantBaseline: null,
    download: boolean$1,
    dx: null,
    dy: null,
    edgeMode: null,
    editable: null,
    elevation: number,
    enableBackground: null,
    end: null,
    event: null,
    exponent: number,
    externalResourcesRequired: null,
    fill: null,
    fillOpacity: number,
    fillRule: null,
    filter: null,
    filterRes: null,
    filterUnits: null,
    floodColor: null,
    floodOpacity: null,
    focusable: null,
    focusHighlight: null,
    fontFamily: null,
    fontSize: null,
    fontSizeAdjust: null,
    fontStretch: null,
    fontStyle: null,
    fontVariant: null,
    fontWeight: null,
    format: null,
    fr: null,
    from: null,
    fx: null,
    fy: null,
    g1: commaSeparated,
    g2: commaSeparated,
    glyphName: commaSeparated,
    glyphOrientationHorizontal: null,
    glyphOrientationVertical: null,
    glyphRef: null,
    gradientTransform: null,
    gradientUnits: null,
    handler: null,
    hanging: number,
    hatchContentUnits: null,
    hatchUnits: null,
    height: null,
    href: null,
    hrefLang: null,
    horizAdvX: number,
    horizOriginX: number,
    horizOriginY: number,
    id: null,
    ideographic: number,
    imageRendering: null,
    initialVisibility: null,
    in: null,
    in2: null,
    intercept: number,
    k: number,
    k1: number,
    k2: number,
    k3: number,
    k4: number,
    kernelMatrix: commaOrSpaceSeparated,
    kernelUnitLength: null,
    keyPoints: null,
    // SEMI_COLON_SEPARATED
    keySplines: null,
    // SEMI_COLON_SEPARATED
    keyTimes: null,
    // SEMI_COLON_SEPARATED
    kerning: null,
    lang: null,
    lengthAdjust: null,
    letterSpacing: null,
    lightingColor: null,
    limitingConeAngle: number,
    local: null,
    markerEnd: null,
    markerMid: null,
    markerStart: null,
    markerHeight: null,
    markerUnits: null,
    markerWidth: null,
    mask: null,
    maskContentUnits: null,
    maskType: null,
    maskUnits: null,
    mathematical: null,
    max: null,
    media: null,
    mediaCharacterEncoding: null,
    mediaContentEncodings: null,
    mediaSize: number,
    mediaTime: null,
    method: null,
    min: null,
    mode: null,
    name: null,
    navDown: null,
    navDownLeft: null,
    navDownRight: null,
    navLeft: null,
    navNext: null,
    navPrev: null,
    navRight: null,
    navUp: null,
    navUpLeft: null,
    navUpRight: null,
    numOctaves: null,
    observer: null,
    offset: null,
    onAbort: null,
    onActivate: null,
    onAfterPrint: null,
    onBeforePrint: null,
    onBegin: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnd: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFocusIn: null,
    onFocusOut: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadStart: null,
    onMessage: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onMouseWheel: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRepeat: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onShow: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onZoom: null,
    opacity: null,
    operator: null,
    order: null,
    orient: null,
    orientation: null,
    origin: null,
    overflow: null,
    overlay: null,
    overlinePosition: number,
    overlineThickness: number,
    paintOrder: null,
    panose1: null,
    path: null,
    pathLength: number,
    patternContentUnits: null,
    patternTransform: null,
    patternUnits: null,
    phase: null,
    ping: spaceSeparated,
    pitch: null,
    playbackOrder: null,
    pointerEvents: null,
    points: null,
    pointsAtX: number,
    pointsAtY: number,
    pointsAtZ: number,
    preserveAlpha: null,
    preserveAspectRatio: null,
    primitiveUnits: null,
    propagate: null,
    property: commaOrSpaceSeparated,
    r: null,
    radius: null,
    referrerPolicy: null,
    refX: null,
    refY: null,
    rel: commaOrSpaceSeparated,
    rev: commaOrSpaceSeparated,
    renderingIntent: null,
    repeatCount: null,
    repeatDur: null,
    requiredExtensions: commaOrSpaceSeparated,
    requiredFeatures: commaOrSpaceSeparated,
    requiredFonts: commaOrSpaceSeparated,
    requiredFormats: commaOrSpaceSeparated,
    resource: null,
    restart: null,
    result: null,
    rotate: null,
    rx: null,
    ry: null,
    scale: null,
    seed: null,
    shapeRendering: null,
    side: null,
    slope: null,
    snapshotTime: null,
    specularConstant: number,
    specularExponent: number,
    spreadMethod: null,
    spacing: null,
    startOffset: null,
    stdDeviation: null,
    stemh: null,
    stemv: null,
    stitchTiles: null,
    stopColor: null,
    stopOpacity: null,
    strikethroughPosition: number,
    strikethroughThickness: number,
    string: null,
    stroke: null,
    strokeDashArray: commaOrSpaceSeparated,
    strokeDashOffset: null,
    strokeLineCap: null,
    strokeLineJoin: null,
    strokeMiterLimit: number,
    strokeOpacity: number,
    strokeWidth: null,
    style: null,
    surfaceScale: number,
    syncBehavior: null,
    syncBehaviorDefault: null,
    syncMaster: null,
    syncTolerance: null,
    syncToleranceDefault: null,
    systemLanguage: commaOrSpaceSeparated,
    tabIndex: number,
    tableValues: null,
    target: null,
    targetX: number,
    targetY: number,
    textAnchor: null,
    textDecoration: null,
    textRendering: null,
    textLength: null,
    timelineBegin: null,
    title: null,
    transformBehavior: null,
    type: null,
    typeOf: commaOrSpaceSeparated,
    to: null,
    transform: null,
    transformOrigin: null,
    u1: null,
    u2: null,
    underlinePosition: number,
    underlineThickness: number,
    unicode: null,
    unicodeBidi: null,
    unicodeRange: null,
    unitsPerEm: number,
    values: null,
    vAlphabetic: number,
    vMathematical: number,
    vectorEffect: null,
    vHanging: number,
    vIdeographic: number,
    version: null,
    vertAdvY: number,
    vertOriginX: number,
    vertOriginY: number,
    viewBox: null,
    viewTarget: null,
    visibility: null,
    width: null,
    widths: null,
    wordSpacing: null,
    writingMode: null,
    x: null,
    x1: null,
    x2: null,
    xChannelSelector: null,
    xHeight: number,
    y: null,
    y1: null,
    y2: null,
    yChannelSelector: null,
    z: null,
    zoomAndPan: null
  },
  space: "svg",
  transform: caseSensitiveTransform
});
const xlink = create$3({
  properties: {
    xLinkActuate: null,
    xLinkArcRole: null,
    xLinkHref: null,
    xLinkRole: null,
    xLinkShow: null,
    xLinkTitle: null,
    xLinkType: null
  },
  space: "xlink",
  transform(_2, property) {
    return "xlink:" + property.slice(5).toLowerCase();
  }
});
const xmlns = create$3({
  attributes: { xmlnsxlink: "xmlns:xlink" },
  properties: { xmlnsXLink: null, xmlns: null },
  space: "xmlns",
  transform: caseInsensitiveTransform
});
const xml$1 = create$3({
  properties: { xmlBase: null, xmlLang: null, xmlSpace: null },
  space: "xml",
  transform(_2, property) {
    return "xml:" + property.slice(3).toLowerCase();
  }
});
const hastToReact = {
  classId: "classID",
  dataType: "datatype",
  itemId: "itemID",
  strokeDashArray: "strokeDasharray",
  strokeDashOffset: "strokeDashoffset",
  strokeLineCap: "strokeLinecap",
  strokeLineJoin: "strokeLinejoin",
  strokeMiterLimit: "strokeMiterlimit",
  typeOf: "typeof",
  xLinkActuate: "xlinkActuate",
  xLinkArcRole: "xlinkArcrole",
  xLinkHref: "xlinkHref",
  xLinkRole: "xlinkRole",
  xLinkShow: "xlinkShow",
  xLinkTitle: "xlinkTitle",
  xLinkType: "xlinkType",
  xmlnsXLink: "xmlnsXlink"
};
const cap$1 = /[A-Z]/g;
const dash = /-[a-z]/g;
const valid = /^data[-\w.:]+$/i;
function find(schema, value) {
  const normal = normalize$2(value);
  let property = value;
  let Type = Info;
  if (normal in schema.normal) {
    return schema.property[schema.normal[normal]];
  }
  if (normal.length > 4 && normal.slice(0, 4) === "data" && valid.test(value)) {
    if (value.charAt(4) === "-") {
      const rest = value.slice(5).replace(dash, camelcase);
      property = "data" + rest.charAt(0).toUpperCase() + rest.slice(1);
    } else {
      const rest = value.slice(4);
      if (!dash.test(rest)) {
        let dashes = rest.replace(cap$1, kebab);
        if (dashes.charAt(0) !== "-") {
          dashes = "-" + dashes;
        }
        value = "data" + dashes;
      }
    }
    Type = DefinedInfo;
  }
  return new Type(property, value);
}
function kebab($0) {
  return "-" + $0.toLowerCase();
}
function camelcase($0) {
  return $0.charAt(1).toUpperCase();
}
const html$4 = merge$1([aria, html$5, xlink, xmlns, xml$1], "html");
const svg$2 = merge$1([aria, svg$3, xlink, xmlns, xml$1], "svg");
function stringify$1(values) {
  return values.join(" ").trim();
}
var cjs$2 = {};
var COMMENT_REGEX = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g;
var NEWLINE_REGEX = /\n/g;
var WHITESPACE_REGEX = /^\s*/;
var PROPERTY_REGEX = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/;
var COLON_REGEX = /^:\s*/;
var VALUE_REGEX = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/;
var SEMICOLON_REGEX = /^[;\s]*/;
var TRIM_REGEX = /^\s+|\s+$/g;
var NEWLINE = "\n";
var FORWARD_SLASH = "/";
var ASTERISK = "*";
var EMPTY_STRING = "";
var TYPE_COMMENT = "comment";
var TYPE_DECLARATION = "declaration";
function index$2(style, options) {
  if (typeof style !== "string") {
    throw new TypeError("First argument must be a string");
  }
  if (!style) return [];
  options = options || {};
  var lineno = 1;
  var column = 1;
  function updatePosition(str) {
    var lines = str.match(NEWLINE_REGEX);
    if (lines) lineno += lines.length;
    var i = str.lastIndexOf(NEWLINE);
    column = ~i ? str.length - i : column + str.length;
  }
  function position2() {
    var start = { line: lineno, column };
    return function(node2) {
      node2.position = new Position3(start);
      whitespace2();
      return node2;
    };
  }
  function Position3(start) {
    this.start = start;
    this.end = { line: lineno, column };
    this.source = options.source;
  }
  Position3.prototype.content = style;
  function error(msg) {
    var err = new Error(
      options.source + ":" + lineno + ":" + column + ": " + msg
    );
    err.reason = msg;
    err.filename = options.source;
    err.line = lineno;
    err.column = column;
    err.source = style;
    if (options.silent) ;
    else {
      throw err;
    }
  }
  function match2(re2) {
    var m = re2.exec(style);
    if (!m) return;
    var str = m[0];
    updatePosition(str);
    style = style.slice(str.length);
    return m;
  }
  function whitespace2() {
    match2(WHITESPACE_REGEX);
  }
  function comments(rules) {
    var c;
    rules = rules || [];
    while (c = comment()) {
      if (c !== false) {
        rules.push(c);
      }
    }
    return rules;
  }
  function comment() {
    var pos = position2();
    if (FORWARD_SLASH != style.charAt(0) || ASTERISK != style.charAt(1)) return;
    var i = 2;
    while (EMPTY_STRING != style.charAt(i) && (ASTERISK != style.charAt(i) || FORWARD_SLASH != style.charAt(i + 1))) {
      ++i;
    }
    i += 2;
    if (EMPTY_STRING === style.charAt(i - 1)) {
      return error("End of comment missing");
    }
    var str = style.slice(2, i - 2);
    column += 2;
    updatePosition(str);
    style = style.slice(i);
    column += 2;
    return pos({
      type: TYPE_COMMENT,
      comment: str
    });
  }
  function declaration() {
    var pos = position2();
    var prop = match2(PROPERTY_REGEX);
    if (!prop) return;
    comment();
    if (!match2(COLON_REGEX)) return error("property missing ':'");
    var val = match2(VALUE_REGEX);
    var ret = pos({
      type: TYPE_DECLARATION,
      property: trim$1(prop[0].replace(COMMENT_REGEX, EMPTY_STRING)),
      value: val ? trim$1(val[0].replace(COMMENT_REGEX, EMPTY_STRING)) : EMPTY_STRING
    });
    match2(SEMICOLON_REGEX);
    return ret;
  }
  function declarations() {
    var decls = [];
    comments(decls);
    var decl;
    while (decl = declaration()) {
      if (decl !== false) {
        decls.push(decl);
        comments(decls);
      }
    }
    return decls;
  }
  whitespace2();
  return declarations();
}
function trim$1(str) {
  return str ? str.replace(TRIM_REGEX, EMPTY_STRING) : EMPTY_STRING;
}
var cjs$1 = index$2;
var __importDefault$1 = commonjsGlobal && commonjsGlobal.__importDefault || function(mod) {
  return mod && mod.__esModule ? mod : { "default": mod };
};
Object.defineProperty(cjs$2, "__esModule", { value: true });
cjs$2.default = StyleToObject;
const inline_style_parser_1 = __importDefault$1(cjs$1);
function StyleToObject(style, iterator) {
  let styleObject = null;
  if (!style || typeof style !== "string") {
    return styleObject;
  }
  const declarations = (0, inline_style_parser_1.default)(style);
  const hasIterator = typeof iterator === "function";
  declarations.forEach((declaration) => {
    if (declaration.type !== "declaration") {
      return;
    }
    const { property, value } = declaration;
    if (hasIterator) {
      iterator(property, value, declaration);
    } else if (value) {
      styleObject = styleObject || {};
      styleObject[property] = value;
    }
  });
  return styleObject;
}
var utilities = {};
Object.defineProperty(utilities, "__esModule", { value: true });
utilities.camelCase = void 0;
var CUSTOM_PROPERTY_REGEX = /^--[a-zA-Z0-9_-]+$/;
var HYPHEN_REGEX = /-([a-z])/g;
var NO_HYPHEN_REGEX = /^[^-]+$/;
var VENDOR_PREFIX_REGEX = /^-(webkit|moz|ms|o|khtml)-/;
var MS_VENDOR_PREFIX_REGEX = /^-(ms)-/;
var skipCamelCase = function(property) {
  return !property || NO_HYPHEN_REGEX.test(property) || CUSTOM_PROPERTY_REGEX.test(property);
};
var capitalize = function(match2, character) {
  return character.toUpperCase();
};
var trimHyphen = function(match2, prefix) {
  return "".concat(prefix, "-");
};
var camelCase = function(property, options) {
  if (options === void 0) {
    options = {};
  }
  if (skipCamelCase(property)) {
    return property;
  }
  property = property.toLowerCase();
  if (options.reactCompat) {
    property = property.replace(MS_VENDOR_PREFIX_REGEX, trimHyphen);
  } else {
    property = property.replace(VENDOR_PREFIX_REGEX, trimHyphen);
  }
  return property.replace(HYPHEN_REGEX, capitalize);
};
utilities.camelCase = camelCase;
var __importDefault = commonjsGlobal && commonjsGlobal.__importDefault || function(mod) {
  return mod && mod.__esModule ? mod : { "default": mod };
};
var style_to_object_1 = __importDefault(cjs$2);
var utilities_1 = utilities;
function StyleToJS(style, options) {
  var output = {};
  if (!style || typeof style !== "string") {
    return output;
  }
  (0, style_to_object_1.default)(style, function(property, value) {
    if (property && value) {
      output[(0, utilities_1.camelCase)(property, options)] = value;
    }
  });
  return output;
}
StyleToJS.default = StyleToJS;
var cjs = StyleToJS;
const styleToJs = /* @__PURE__ */ getDefaultExportFromCjs(cjs);
const pointEnd = point$2("end");
const pointStart = point$2("start");
function point$2(type) {
  return point2;
  function point2(node2) {
    const point3 = node2 && node2.position && node2.position[type] || {};
    if (typeof point3.line === "number" && point3.line > 0 && typeof point3.column === "number" && point3.column > 0) {
      return {
        line: point3.line,
        column: point3.column,
        offset: typeof point3.offset === "number" && point3.offset > -1 ? point3.offset : void 0
      };
    }
  }
}
function position$1(node2) {
  const start = pointStart(node2);
  const end = pointEnd(node2);
  if (start && end) {
    return { start, end };
  }
}
function stringifyPosition(value) {
  if (!value || typeof value !== "object") {
    return "";
  }
  if ("position" in value || "type" in value) {
    return position(value.position);
  }
  if ("start" in value || "end" in value) {
    return position(value);
  }
  if ("line" in value || "column" in value) {
    return point$1(value);
  }
  return "";
}
function point$1(point2) {
  return index$1(point2 && point2.line) + ":" + index$1(point2 && point2.column);
}
function position(pos) {
  return point$1(pos && pos.start) + "-" + point$1(pos && pos.end);
}
function index$1(value) {
  return value && typeof value === "number" ? value : 1;
}
class VFileMessage extends Error {
  /**
   * Create a message for `reason`.
   *
   * > 🪦 **Note**: also has obsolete signatures.
   *
   * @overload
   * @param {string} reason
   * @param {Options | null | undefined} [options]
   * @returns
   *
   * @overload
   * @param {string} reason
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {string} reason
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {string} reason
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {string | null | undefined} [origin]
   * @returns
   *
   * @param {Error | VFileMessage | string} causeOrReason
   *   Reason for message, should use markdown.
   * @param {Node | NodeLike | Options | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
   *   Configuration (optional).
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (example:
   *   `'my-package:my-rule'` or `'my-rule'`).
   * @returns
   *   Instance of `VFileMessage`.
   */
  // eslint-disable-next-line complexity
  constructor(causeOrReason, optionsOrParentOrPlace, origin) {
    super();
    if (typeof optionsOrParentOrPlace === "string") {
      origin = optionsOrParentOrPlace;
      optionsOrParentOrPlace = void 0;
    }
    let reason = "";
    let options = {};
    let legacyCause = false;
    if (optionsOrParentOrPlace) {
      if ("line" in optionsOrParentOrPlace && "column" in optionsOrParentOrPlace) {
        options = { place: optionsOrParentOrPlace };
      } else if ("start" in optionsOrParentOrPlace && "end" in optionsOrParentOrPlace) {
        options = { place: optionsOrParentOrPlace };
      } else if ("type" in optionsOrParentOrPlace) {
        options = {
          ancestors: [optionsOrParentOrPlace],
          place: optionsOrParentOrPlace.position
        };
      } else {
        options = { ...optionsOrParentOrPlace };
      }
    }
    if (typeof causeOrReason === "string") {
      reason = causeOrReason;
    } else if (!options.cause && causeOrReason) {
      legacyCause = true;
      reason = causeOrReason.message;
      options.cause = causeOrReason;
    }
    if (!options.ruleId && !options.source && typeof origin === "string") {
      const index2 = origin.indexOf(":");
      if (index2 === -1) {
        options.ruleId = origin;
      } else {
        options.source = origin.slice(0, index2);
        options.ruleId = origin.slice(index2 + 1);
      }
    }
    if (!options.place && options.ancestors && options.ancestors) {
      const parent = options.ancestors[options.ancestors.length - 1];
      if (parent) {
        options.place = parent.position;
      }
    }
    const start = options.place && "start" in options.place ? options.place.start : options.place;
    this.ancestors = options.ancestors || void 0;
    this.cause = options.cause || void 0;
    this.column = start ? start.column : void 0;
    this.fatal = void 0;
    this.file = "";
    this.message = reason;
    this.line = start ? start.line : void 0;
    this.name = stringifyPosition(options.place) || "1:1";
    this.place = options.place || void 0;
    this.reason = this.message;
    this.ruleId = options.ruleId || void 0;
    this.source = options.source || void 0;
    this.stack = legacyCause && options.cause && typeof options.cause.stack === "string" ? options.cause.stack : "";
    this.actual = void 0;
    this.expected = void 0;
    this.note = void 0;
    this.url = void 0;
  }
}
VFileMessage.prototype.file = "";
VFileMessage.prototype.name = "";
VFileMessage.prototype.reason = "";
VFileMessage.prototype.message = "";
VFileMessage.prototype.stack = "";
VFileMessage.prototype.column = void 0;
VFileMessage.prototype.line = void 0;
VFileMessage.prototype.ancestors = void 0;
VFileMessage.prototype.cause = void 0;
VFileMessage.prototype.fatal = void 0;
VFileMessage.prototype.place = void 0;
VFileMessage.prototype.ruleId = void 0;
VFileMessage.prototype.source = void 0;
const own$3 = {}.hasOwnProperty;
const emptyMap = /* @__PURE__ */ new Map();
const cap = /[A-Z]/g;
const tableElements = /* @__PURE__ */ new Set(["table", "tbody", "thead", "tfoot", "tr"]);
const tableCellElement = /* @__PURE__ */ new Set(["td", "th"]);
const docs = "https://github.com/syntax-tree/hast-util-to-jsx-runtime";
function toJsxRuntime(tree, options) {
  if (!options || options.Fragment === void 0) {
    throw new TypeError("Expected `Fragment` in options");
  }
  const filePath = options.filePath || void 0;
  let create2;
  if (options.development) {
    if (typeof options.jsxDEV !== "function") {
      throw new TypeError(
        "Expected `jsxDEV` in options when `development: true`"
      );
    }
    create2 = developmentCreate(filePath, options.jsxDEV);
  } else {
    if (typeof options.jsx !== "function") {
      throw new TypeError("Expected `jsx` in production options");
    }
    if (typeof options.jsxs !== "function") {
      throw new TypeError("Expected `jsxs` in production options");
    }
    create2 = productionCreate(filePath, options.jsx, options.jsxs);
  }
  const state = {
    Fragment: options.Fragment,
    ancestors: [],
    components: options.components || {},
    create: create2,
    elementAttributeNameCase: options.elementAttributeNameCase || "react",
    evaluater: options.createEvaluater ? options.createEvaluater() : void 0,
    filePath,
    ignoreInvalidStyle: options.ignoreInvalidStyle || false,
    passKeys: options.passKeys !== false,
    passNode: options.passNode || false,
    schema: options.space === "svg" ? svg$2 : html$4,
    stylePropertyNameCase: options.stylePropertyNameCase || "dom",
    tableCellAlignToStyle: options.tableCellAlignToStyle !== false
  };
  const result = one$1(state, tree, void 0);
  if (result && typeof result !== "string") {
    return result;
  }
  return state.create(
    tree,
    state.Fragment,
    { children: result || void 0 },
    void 0
  );
}
function one$1(state, node2, key) {
  if (node2.type === "element") {
    return element$1(state, node2, key);
  }
  if (node2.type === "mdxFlowExpression" || node2.type === "mdxTextExpression") {
    return mdxExpression(state, node2);
  }
  if (node2.type === "mdxJsxFlowElement" || node2.type === "mdxJsxTextElement") {
    return mdxJsxElement(state, node2, key);
  }
  if (node2.type === "mdxjsEsm") {
    return mdxEsm(state, node2);
  }
  if (node2.type === "root") {
    return root$2(state, node2, key);
  }
  if (node2.type === "text") {
    return text$6(state, node2);
  }
}
function element$1(state, node2, key) {
  const parentSchema = state.schema;
  let schema = parentSchema;
  if (node2.tagName.toLowerCase() === "svg" && parentSchema.space === "html") {
    schema = svg$2;
    state.schema = schema;
  }
  state.ancestors.push(node2);
  const type = findComponentFromName(state, node2.tagName, false);
  const props = createElementProps(state, node2);
  let children = createChildren(state, node2);
  if (tableElements.has(node2.tagName)) {
    children = children.filter(function(child) {
      return typeof child === "string" ? !whitespace(child) : true;
    });
  }
  addNode(state, props, type, node2);
  addChildren(props, children);
  state.ancestors.pop();
  state.schema = parentSchema;
  return state.create(node2, type, props, key);
}
function mdxExpression(state, node2) {
  if (node2.data && node2.data.estree && state.evaluater) {
    const program = node2.data.estree;
    const expression = program.body[0];
    ok$2(expression.type === "ExpressionStatement");
    return (
      /** @type {Child | undefined} */
      state.evaluater.evaluateExpression(expression.expression)
    );
  }
  crashEstree(state, node2.position);
}
function mdxEsm(state, node2) {
  if (node2.data && node2.data.estree && state.evaluater) {
    return (
      /** @type {Child | undefined} */
      state.evaluater.evaluateProgram(node2.data.estree)
    );
  }
  crashEstree(state, node2.position);
}
function mdxJsxElement(state, node2, key) {
  const parentSchema = state.schema;
  let schema = parentSchema;
  if (node2.name === "svg" && parentSchema.space === "html") {
    schema = svg$2;
    state.schema = schema;
  }
  state.ancestors.push(node2);
  const type = node2.name === null ? state.Fragment : findComponentFromName(state, node2.name, true);
  const props = createJsxElementProps(state, node2);
  const children = createChildren(state, node2);
  addNode(state, props, type, node2);
  addChildren(props, children);
  state.ancestors.pop();
  state.schema = parentSchema;
  return state.create(node2, type, props, key);
}
function root$2(state, node2, key) {
  const props = {};
  addChildren(props, createChildren(state, node2));
  return state.create(node2, state.Fragment, props, key);
}
function text$6(_2, node2) {
  return node2.value;
}
function addNode(state, props, type, node2) {
  if (typeof type !== "string" && type !== state.Fragment && state.passNode) {
    props.node = node2;
  }
}
function addChildren(props, children) {
  if (children.length > 0) {
    const value = children.length > 1 ? children : children[0];
    if (value) {
      props.children = value;
    }
  }
}
function productionCreate(_2, jsx, jsxs) {
  return create2;
  function create2(_3, type, props, key) {
    const isStaticChildren = Array.isArray(props.children);
    const fn = isStaticChildren ? jsxs : jsx;
    return key ? fn(type, props, key) : fn(type, props);
  }
}
function developmentCreate(filePath, jsxDEV) {
  return create2;
  function create2(node2, type, props, key) {
    const isStaticChildren = Array.isArray(props.children);
    const point2 = pointStart(node2);
    return jsxDEV(
      type,
      props,
      key,
      isStaticChildren,
      {
        columnNumber: point2 ? point2.column - 1 : void 0,
        fileName: filePath,
        lineNumber: point2 ? point2.line : void 0
      },
      void 0
    );
  }
}
function createElementProps(state, node2) {
  const props = {};
  let alignValue;
  let prop;
  for (prop in node2.properties) {
    if (prop !== "children" && own$3.call(node2.properties, prop)) {
      const result = createProperty(state, prop, node2.properties[prop]);
      if (result) {
        const [key, value] = result;
        if (state.tableCellAlignToStyle && key === "align" && typeof value === "string" && tableCellElement.has(node2.tagName)) {
          alignValue = value;
        } else {
          props[key] = value;
        }
      }
    }
  }
  if (alignValue) {
    const style = (
      /** @type {Style} */
      props.style || (props.style = {})
    );
    style[state.stylePropertyNameCase === "css" ? "text-align" : "textAlign"] = alignValue;
  }
  return props;
}
function createJsxElementProps(state, node2) {
  const props = {};
  for (const attribute of node2.attributes) {
    if (attribute.type === "mdxJsxExpressionAttribute") {
      if (attribute.data && attribute.data.estree && state.evaluater) {
        const program = attribute.data.estree;
        const expression = program.body[0];
        ok$2(expression.type === "ExpressionStatement");
        const objectExpression = expression.expression;
        ok$2(objectExpression.type === "ObjectExpression");
        const property = objectExpression.properties[0];
        ok$2(property.type === "SpreadElement");
        Object.assign(
          props,
          state.evaluater.evaluateExpression(property.argument)
        );
      } else {
        crashEstree(state, node2.position);
      }
    } else {
      const name2 = attribute.name;
      let value;
      if (attribute.value && typeof attribute.value === "object") {
        if (attribute.value.data && attribute.value.data.estree && state.evaluater) {
          const program = attribute.value.data.estree;
          const expression = program.body[0];
          ok$2(expression.type === "ExpressionStatement");
          value = state.evaluater.evaluateExpression(expression.expression);
        } else {
          crashEstree(state, node2.position);
        }
      } else {
        value = attribute.value === null ? true : attribute.value;
      }
      props[name2] = /** @type {Props[keyof Props]} */
      value;
    }
  }
  return props;
}
function createChildren(state, node2) {
  const children = [];
  let index2 = -1;
  const countsByName = state.passKeys ? /* @__PURE__ */ new Map() : emptyMap;
  while (++index2 < node2.children.length) {
    const child = node2.children[index2];
    let key;
    if (state.passKeys) {
      const name2 = child.type === "element" ? child.tagName : child.type === "mdxJsxFlowElement" || child.type === "mdxJsxTextElement" ? child.name : void 0;
      if (name2) {
        const count = countsByName.get(name2) || 0;
        key = name2 + "-" + count;
        countsByName.set(name2, count + 1);
      }
    }
    const result = one$1(state, child, key);
    if (result !== void 0) children.push(result);
  }
  return children;
}
function createProperty(state, prop, value) {
  const info = find(state.schema, prop);
  if (value === null || value === void 0 || typeof value === "number" && Number.isNaN(value)) {
    return;
  }
  if (Array.isArray(value)) {
    value = info.commaSeparated ? stringify$2(value) : stringify$1(value);
  }
  if (info.property === "style") {
    let styleObject = typeof value === "object" ? value : parseStyle(state, String(value));
    if (state.stylePropertyNameCase === "css") {
      styleObject = transformStylesToCssCasing(styleObject);
    }
    return ["style", styleObject];
  }
  return [
    state.elementAttributeNameCase === "react" && info.space ? hastToReact[info.property] || info.property : info.attribute,
    value
  ];
}
function parseStyle(state, value) {
  try {
    return styleToJs(value, { reactCompat: true });
  } catch (error) {
    if (state.ignoreInvalidStyle) {
      return {};
    }
    const cause = (
      /** @type {Error} */
      error
    );
    const message = new VFileMessage("Cannot parse `style` attribute", {
      ancestors: state.ancestors,
      cause,
      ruleId: "style",
      source: "hast-util-to-jsx-runtime"
    });
    message.file = state.filePath || void 0;
    message.url = docs + "#cannot-parse-style-attribute";
    throw message;
  }
}
function findComponentFromName(state, name$1, allowExpression) {
  let result;
  if (!allowExpression) {
    result = { type: "Literal", value: name$1 };
  } else if (name$1.includes(".")) {
    const identifiers = name$1.split(".");
    let index2 = -1;
    let node2;
    while (++index2 < identifiers.length) {
      const prop = name(identifiers[index2]) ? { type: "Identifier", name: identifiers[index2] } : { type: "Literal", value: identifiers[index2] };
      node2 = node2 ? {
        type: "MemberExpression",
        object: node2,
        property: prop,
        computed: Boolean(index2 && prop.type === "Literal"),
        optional: false
      } : prop;
    }
    result = node2;
  } else {
    result = name(name$1) && !/^[a-z]/.test(name$1) ? { type: "Identifier", name: name$1 } : { type: "Literal", value: name$1 };
  }
  if (result.type === "Literal") {
    const name2 = (
      /** @type {string | number} */
      result.value
    );
    return own$3.call(state.components, name2) ? state.components[name2] : name2;
  }
  if (state.evaluater) {
    return state.evaluater.evaluateExpression(result);
  }
  crashEstree(state);
}
function crashEstree(state, place) {
  const message = new VFileMessage(
    "Cannot handle MDX estrees without `createEvaluater`",
    {
      ancestors: state.ancestors,
      place,
      ruleId: "mdx-estree",
      source: "hast-util-to-jsx-runtime"
    }
  );
  message.file = state.filePath || void 0;
  message.url = docs + "#cannot-handle-mdx-estrees-without-createevaluater";
  throw message;
}
function transformStylesToCssCasing(domCasing) {
  const cssCasing = {};
  let from;
  for (from in domCasing) {
    if (own$3.call(domCasing, from)) {
      cssCasing[transformStyleToCssCasing(from)] = domCasing[from];
    }
  }
  return cssCasing;
}
function transformStyleToCssCasing(from) {
  let to = from.replace(cap, toDash);
  if (to.slice(0, 3) === "ms-") to = "-" + to;
  return to;
}
function toDash($0) {
  return "-" + $0.toLowerCase();
}
const urlAttributes = {
  action: ["form"],
  cite: ["blockquote", "del", "ins", "q"],
  data: ["object"],
  formAction: ["button", "input"],
  href: ["a", "area", "base", "link"],
  icon: ["menuitem"],
  itemId: null,
  manifest: ["html"],
  ping: ["a", "area"],
  poster: ["video"],
  src: [
    "audio",
    "embed",
    "iframe",
    "img",
    "input",
    "script",
    "source",
    "track",
    "video"
  ]
};
const emptyOptions$2 = {};
function toString$1(value, options) {
  const settings = emptyOptions$2;
  const includeImageAlt = typeof settings.includeImageAlt === "boolean" ? settings.includeImageAlt : true;
  const includeHtml = typeof settings.includeHtml === "boolean" ? settings.includeHtml : true;
  return one(value, includeImageAlt, includeHtml);
}
function one(value, includeImageAlt, includeHtml) {
  if (node(value)) {
    if ("value" in value) {
      return value.type === "html" && !includeHtml ? "" : value.value;
    }
    if (includeImageAlt && "alt" in value && value.alt) {
      return value.alt;
    }
    if ("children" in value) {
      return all(value.children, includeImageAlt, includeHtml);
    }
  }
  if (Array.isArray(value)) {
    return all(value, includeImageAlt, includeHtml);
  }
  return "";
}
function all(values, includeImageAlt, includeHtml) {
  const result = [];
  let index2 = -1;
  while (++index2 < values.length) {
    result[index2] = one(values[index2], includeImageAlt, includeHtml);
  }
  return result.join("");
}
function node(value) {
  return Boolean(value && typeof value === "object");
}
const element = document.createElement("i");
function decodeNamedCharacterReference(value) {
  const characterReference2 = "&" + value + ";";
  element.innerHTML = characterReference2;
  const character = element.textContent;
  if (character.charCodeAt(character.length - 1) === 59 && value !== "semi") {
    return false;
  }
  return character === characterReference2 ? false : character;
}
function splice$2(list2, start, remove, items) {
  const end = list2.length;
  let chunkStart = 0;
  let parameters;
  if (start < 0) {
    start = -start > end ? 0 : end + start;
  } else {
    start = start > end ? end : start;
  }
  remove = remove > 0 ? remove : 0;
  if (items.length < 1e4) {
    parameters = Array.from(items);
    parameters.unshift(start, remove);
    list2.splice(...parameters);
  } else {
    if (remove) list2.splice(start, remove);
    while (chunkStart < items.length) {
      parameters = items.slice(chunkStart, chunkStart + 1e4);
      parameters.unshift(start, 0);
      list2.splice(...parameters);
      chunkStart += 1e4;
      start += 1e4;
    }
  }
}
function push(list2, items) {
  if (list2.length > 0) {
    splice$2(list2, list2.length, 0, items);
    return list2;
  }
  return items;
}
const hasOwnProperty$3 = {}.hasOwnProperty;
function combineExtensions(extensions) {
  const all2 = {};
  let index2 = -1;
  while (++index2 < extensions.length) {
    syntaxExtension(all2, extensions[index2]);
  }
  return all2;
}
function syntaxExtension(all2, extension2) {
  let hook;
  for (hook in extension2) {
    const maybe = hasOwnProperty$3.call(all2, hook) ? all2[hook] : void 0;
    const left = maybe || (all2[hook] = {});
    const right = extension2[hook];
    let code2;
    if (right) {
      for (code2 in right) {
        if (!hasOwnProperty$3.call(left, code2)) left[code2] = [];
        const value = right[code2];
        constructs(
          // @ts-expect-error Looks like a list.
          left[code2],
          Array.isArray(value) ? value : value ? [value] : []
        );
      }
    }
  }
}
function constructs(existing, list2) {
  let index2 = -1;
  const before = [];
  while (++index2 < list2.length) {
    (list2[index2].add === "after" ? existing : before).push(list2[index2]);
  }
  splice$2(existing, 0, 0, before);
}
function decodeNumericCharacterReference(value, base) {
  const code2 = Number.parseInt(value, base);
  if (
    // C0 except for HT, LF, FF, CR, space.
    code2 < 9 || code2 === 11 || code2 > 13 && code2 < 32 || // Control character (DEL) of C0, and C1 controls.
    code2 > 126 && code2 < 160 || // Lone high surrogates and low surrogates.
    code2 > 55295 && code2 < 57344 || // Noncharacters.
    code2 > 64975 && code2 < 65008 || /* eslint-disable no-bitwise */
    (code2 & 65535) === 65535 || (code2 & 65535) === 65534 || /* eslint-enable no-bitwise */
    // Out of range
    code2 > 1114111
  ) {
    return "�";
  }
  return String.fromCodePoint(code2);
}
function normalizeIdentifier(value) {
  return value.replace(/[\t\n\r ]+/g, " ").replace(/^ | $/g, "").toLowerCase().toUpperCase();
}
const asciiAlpha = regexCheck(/[A-Za-z]/);
const asciiAlphanumeric = regexCheck(/[\dA-Za-z]/);
const asciiAtext = regexCheck(/[#-'*+\--9=?A-Z^-~]/);
function asciiControl(code2) {
  return (
    // Special whitespace codes (which have negative values), C0 and Control
    // character DEL
    code2 !== null && (code2 < 32 || code2 === 127)
  );
}
const asciiDigit = regexCheck(/\d/);
const asciiHexDigit = regexCheck(/[\dA-Fa-f]/);
const asciiPunctuation = regexCheck(/[!-/:-@[-`{-~]/);
function markdownLineEnding(code2) {
  return code2 !== null && code2 < -2;
}
function markdownLineEndingOrSpace(code2) {
  return code2 !== null && (code2 < 0 || code2 === 32);
}
function markdownSpace(code2) {
  return code2 === -2 || code2 === -1 || code2 === 32;
}
const unicodePunctuation = regexCheck(new RegExp("\\p{P}|\\p{S}", "u"));
const unicodeWhitespace = regexCheck(/\s/);
function regexCheck(regex) {
  return check;
  function check(code2) {
    return code2 !== null && code2 > -1 && regex.test(String.fromCharCode(code2));
  }
}
function normalizeUri(value) {
  const result = [];
  let index2 = -1;
  let start = 0;
  let skip = 0;
  while (++index2 < value.length) {
    const code2 = value.charCodeAt(index2);
    let replace2 = "";
    if (code2 === 37 && asciiAlphanumeric(value.charCodeAt(index2 + 1)) && asciiAlphanumeric(value.charCodeAt(index2 + 2))) {
      skip = 2;
    } else if (code2 < 128) {
      if (!/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(code2))) {
        replace2 = String.fromCharCode(code2);
      }
    } else if (code2 > 55295 && code2 < 57344) {
      const next = value.charCodeAt(index2 + 1);
      if (code2 < 56320 && next > 56319 && next < 57344) {
        replace2 = String.fromCharCode(code2, next);
        skip = 1;
      } else {
        replace2 = "�";
      }
    } else {
      replace2 = String.fromCharCode(code2);
    }
    if (replace2) {
      result.push(value.slice(start, index2), encodeURIComponent(replace2));
      start = index2 + skip + 1;
      replace2 = "";
    }
    if (skip) {
      index2 += skip;
      skip = 0;
    }
  }
  return result.join("") + value.slice(start);
}
function factorySpace(effects, ok2, type, max) {
  const limit = max ? max - 1 : Number.POSITIVE_INFINITY;
  let size2 = 0;
  return start;
  function start(code2) {
    if (markdownSpace(code2)) {
      effects.enter(type);
      return prefix(code2);
    }
    return ok2(code2);
  }
  function prefix(code2) {
    if (markdownSpace(code2) && size2++ < limit) {
      effects.consume(code2);
      return prefix;
    }
    effects.exit(type);
    return ok2(code2);
  }
}
const content$1 = {
  tokenize: initializeContent
};
function initializeContent(effects) {
  const contentStart = effects.attempt(this.parser.constructs.contentInitial, afterContentStartConstruct, paragraphInitial);
  let previous2;
  return contentStart;
  function afterContentStartConstruct(code2) {
    if (code2 === null) {
      effects.consume(code2);
      return;
    }
    effects.enter("lineEnding");
    effects.consume(code2);
    effects.exit("lineEnding");
    return factorySpace(effects, contentStart, "linePrefix");
  }
  function paragraphInitial(code2) {
    effects.enter("paragraph");
    return lineStart(code2);
  }
  function lineStart(code2) {
    const token = effects.enter("chunkText", {
      contentType: "text",
      previous: previous2
    });
    if (previous2) {
      previous2.next = token;
    }
    previous2 = token;
    return data(code2);
  }
  function data(code2) {
    if (code2 === null) {
      effects.exit("chunkText");
      effects.exit("paragraph");
      effects.consume(code2);
      return;
    }
    if (markdownLineEnding(code2)) {
      effects.consume(code2);
      effects.exit("chunkText");
      return lineStart;
    }
    effects.consume(code2);
    return data;
  }
}
const document$2 = {
  tokenize: initializeDocument
};
const containerConstruct = {
  tokenize: tokenizeContainer
};
function initializeDocument(effects) {
  const self2 = this;
  const stack = [];
  let continued = 0;
  let childFlow;
  let childToken;
  let lineStartOffset;
  return start;
  function start(code2) {
    if (continued < stack.length) {
      const item = stack[continued];
      self2.containerState = item[1];
      return effects.attempt(item[0].continuation, documentContinue, checkNewContainers)(code2);
    }
    return checkNewContainers(code2);
  }
  function documentContinue(code2) {
    continued++;
    if (self2.containerState._closeFlow) {
      self2.containerState._closeFlow = void 0;
      if (childFlow) {
        closeFlow();
      }
      const indexBeforeExits = self2.events.length;
      let indexBeforeFlow = indexBeforeExits;
      let point2;
      while (indexBeforeFlow--) {
        if (self2.events[indexBeforeFlow][0] === "exit" && self2.events[indexBeforeFlow][1].type === "chunkFlow") {
          point2 = self2.events[indexBeforeFlow][1].end;
          break;
        }
      }
      exitContainers(continued);
      let index2 = indexBeforeExits;
      while (index2 < self2.events.length) {
        self2.events[index2][1].end = {
          ...point2
        };
        index2++;
      }
      splice$2(self2.events, indexBeforeFlow + 1, 0, self2.events.slice(indexBeforeExits));
      self2.events.length = index2;
      return checkNewContainers(code2);
    }
    return start(code2);
  }
  function checkNewContainers(code2) {
    if (continued === stack.length) {
      if (!childFlow) {
        return documentContinued(code2);
      }
      if (childFlow.currentConstruct && childFlow.currentConstruct.concrete) {
        return flowStart(code2);
      }
      self2.interrupt = Boolean(childFlow.currentConstruct && !childFlow._gfmTableDynamicInterruptHack);
    }
    self2.containerState = {};
    return effects.check(containerConstruct, thereIsANewContainer, thereIsNoNewContainer)(code2);
  }
  function thereIsANewContainer(code2) {
    if (childFlow) closeFlow();
    exitContainers(continued);
    return documentContinued(code2);
  }
  function thereIsNoNewContainer(code2) {
    self2.parser.lazy[self2.now().line] = continued !== stack.length;
    lineStartOffset = self2.now().offset;
    return flowStart(code2);
  }
  function documentContinued(code2) {
    self2.containerState = {};
    return effects.attempt(containerConstruct, containerContinue, flowStart)(code2);
  }
  function containerContinue(code2) {
    continued++;
    stack.push([self2.currentConstruct, self2.containerState]);
    return documentContinued(code2);
  }
  function flowStart(code2) {
    if (code2 === null) {
      if (childFlow) closeFlow();
      exitContainers(0);
      effects.consume(code2);
      return;
    }
    childFlow = childFlow || self2.parser.flow(self2.now());
    effects.enter("chunkFlow", {
      _tokenizer: childFlow,
      contentType: "flow",
      previous: childToken
    });
    return flowContinue(code2);
  }
  function flowContinue(code2) {
    if (code2 === null) {
      writeToChild(effects.exit("chunkFlow"), true);
      exitContainers(0);
      effects.consume(code2);
      return;
    }
    if (markdownLineEnding(code2)) {
      effects.consume(code2);
      writeToChild(effects.exit("chunkFlow"));
      continued = 0;
      self2.interrupt = void 0;
      return start;
    }
    effects.consume(code2);
    return flowContinue;
  }
  function writeToChild(token, endOfFile) {
    const stream = self2.sliceStream(token);
    if (endOfFile) stream.push(null);
    token.previous = childToken;
    if (childToken) childToken.next = token;
    childToken = token;
    childFlow.defineSkip(token.start);
    childFlow.write(stream);
    if (self2.parser.lazy[token.start.line]) {
      let index2 = childFlow.events.length;
      while (index2--) {
        if (
          // The token starts before the line ending…
          childFlow.events[index2][1].start.offset < lineStartOffset && // …and either is not ended yet…
          (!childFlow.events[index2][1].end || // …or ends after it.
          childFlow.events[index2][1].end.offset > lineStartOffset)
        ) {
          return;
        }
      }
      const indexBeforeExits = self2.events.length;
      let indexBeforeFlow = indexBeforeExits;
      let seen;
      let point2;
      while (indexBeforeFlow--) {
        if (self2.events[indexBeforeFlow][0] === "exit" && self2.events[indexBeforeFlow][1].type === "chunkFlow") {
          if (seen) {
            point2 = self2.events[indexBeforeFlow][1].end;
            break;
          }
          seen = true;
        }
      }
      exitContainers(continued);
      index2 = indexBeforeExits;
      while (index2 < self2.events.length) {
        self2.events[index2][1].end = {
          ...point2
        };
        index2++;
      }
      splice$2(self2.events, indexBeforeFlow + 1, 0, self2.events.slice(indexBeforeExits));
      self2.events.length = index2;
    }
  }
  function exitContainers(size2) {
    let index2 = stack.length;
    while (index2-- > size2) {
      const entry = stack[index2];
      self2.containerState = entry[1];
      entry[0].exit.call(self2, effects);
    }
    stack.length = size2;
  }
  function closeFlow() {
    childFlow.write([null]);
    childToken = void 0;
    childFlow = void 0;
    self2.containerState._closeFlow = void 0;
  }
}
function tokenizeContainer(effects, ok2, nok) {
  return factorySpace(effects, effects.attempt(this.parser.constructs.document, ok2, nok), "linePrefix", this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
}
function classifyCharacter(code2) {
  if (code2 === null || markdownLineEndingOrSpace(code2) || unicodeWhitespace(code2)) {
    return 1;
  }
  if (unicodePunctuation(code2)) {
    return 2;
  }
}
function resolveAll(constructs2, events, context) {
  const called = [];
  let index2 = -1;
  while (++index2 < constructs2.length) {
    const resolve2 = constructs2[index2].resolveAll;
    if (resolve2 && !called.includes(resolve2)) {
      events = resolve2(events, context);
      called.push(resolve2);
    }
  }
  return events;
}
const attention = {
  name: "attention",
  resolveAll: resolveAllAttention,
  tokenize: tokenizeAttention
};
function resolveAllAttention(events, context) {
  let index2 = -1;
  let open;
  let group;
  let text2;
  let openingSequence;
  let closingSequence;
  let use;
  let nextEvents;
  let offset;
  while (++index2 < events.length) {
    if (events[index2][0] === "enter" && events[index2][1].type === "attentionSequence" && events[index2][1]._close) {
      open = index2;
      while (open--) {
        if (events[open][0] === "exit" && events[open][1].type === "attentionSequence" && events[open][1]._open && // If the markers are the same:
        context.sliceSerialize(events[open][1]).charCodeAt(0) === context.sliceSerialize(events[index2][1]).charCodeAt(0)) {
          if ((events[open][1]._close || events[index2][1]._open) && (events[index2][1].end.offset - events[index2][1].start.offset) % 3 && !((events[open][1].end.offset - events[open][1].start.offset + events[index2][1].end.offset - events[index2][1].start.offset) % 3)) {
            continue;
          }
          use = events[open][1].end.offset - events[open][1].start.offset > 1 && events[index2][1].end.offset - events[index2][1].start.offset > 1 ? 2 : 1;
          const start = {
            ...events[open][1].end
          };
          const end = {
            ...events[index2][1].start
          };
          movePoint(start, -use);
          movePoint(end, use);
          openingSequence = {
            type: use > 1 ? "strongSequence" : "emphasisSequence",
            start,
            end: {
              ...events[open][1].end
            }
          };
          closingSequence = {
            type: use > 1 ? "strongSequence" : "emphasisSequence",
            start: {
              ...events[index2][1].start
            },
            end
          };
          text2 = {
            type: use > 1 ? "strongText" : "emphasisText",
            start: {
              ...events[open][1].end
            },
            end: {
              ...events[index2][1].start
            }
          };
          group = {
            type: use > 1 ? "strong" : "emphasis",
            start: {
              ...openingSequence.start
            },
            end: {
              ...closingSequence.end
            }
          };
          events[open][1].end = {
            ...openingSequence.start
          };
          events[index2][1].start = {
            ...closingSequence.end
          };
          nextEvents = [];
          if (events[open][1].end.offset - events[open][1].start.offset) {
            nextEvents = push(nextEvents, [["enter", events[open][1], context], ["exit", events[open][1], context]]);
          }
          nextEvents = push(nextEvents, [["enter", group, context], ["enter", openingSequence, context], ["exit", openingSequence, context], ["enter", text2, context]]);
          nextEvents = push(nextEvents, resolveAll(context.parser.constructs.insideSpan.null, events.slice(open + 1, index2), context));
          nextEvents = push(nextEvents, [["exit", text2, context], ["enter", closingSequence, context], ["exit", closingSequence, context], ["exit", group, context]]);
          if (events[index2][1].end.offset - events[index2][1].start.offset) {
            offset = 2;
            nextEvents = push(nextEvents, [["enter", events[index2][1], context], ["exit", events[index2][1], context]]);
          } else {
            offset = 0;
          }
          splice$2(events, open - 1, index2 - open + 3, nextEvents);
          index2 = open + nextEvents.length - offset - 2;
          break;
        }
      }
    }
  }
  index2 = -1;
  while (++index2 < events.length) {
    if (events[index2][1].type === "attentionSequence") {
      events[index2][1].type = "data";
    }
  }
  return events;
}
function tokenizeAttention(effects, ok2) {
  const attentionMarkers2 = this.parser.constructs.attentionMarkers.null;
  const previous2 = this.previous;
  const before = classifyCharacter(previous2);
  let marker;
  return start;
  function start(code2) {
    marker = code2;
    effects.enter("attentionSequence");
    return inside(code2);
  }
  function inside(code2) {
    if (code2 === marker) {
      effects.consume(code2);
      return inside;
    }
    const token = effects.exit("attentionSequence");
    const after2 = classifyCharacter(code2);
    const open = !after2 || after2 === 2 && before || attentionMarkers2.includes(code2);
    const close = !before || before === 2 && after2 || attentionMarkers2.includes(previous2);
    token._open = Boolean(marker === 42 ? open : open && (before || !close));
    token._close = Boolean(marker === 42 ? close : close && (after2 || !open));
    return ok2(code2);
  }
}
function movePoint(point2, offset) {
  point2.column += offset;
  point2.offset += offset;
  point2._bufferIndex += offset;
}
const autolink = {
  name: "autolink",
  tokenize: tokenizeAutolink
};
function tokenizeAutolink(effects, ok2, nok) {
  let size2 = 0;
  return start;
  function start(code2) {
    effects.enter("autolink");
    effects.enter("autolinkMarker");
    effects.consume(code2);
    effects.exit("autolinkMarker");
    effects.enter("autolinkProtocol");
    return open;
  }
  function open(code2) {
    if (asciiAlpha(code2)) {
      effects.consume(code2);
      return schemeOrEmailAtext;
    }
    if (code2 === 64) {
      return nok(code2);
    }
    return emailAtext(code2);
  }
  function schemeOrEmailAtext(code2) {
    if (code2 === 43 || code2 === 45 || code2 === 46 || asciiAlphanumeric(code2)) {
      size2 = 1;
      return schemeInsideOrEmailAtext(code2);
    }
    return emailAtext(code2);
  }
  function schemeInsideOrEmailAtext(code2) {
    if (code2 === 58) {
      effects.consume(code2);
      size2 = 0;
      return urlInside;
    }
    if ((code2 === 43 || code2 === 45 || code2 === 46 || asciiAlphanumeric(code2)) && size2++ < 32) {
      effects.consume(code2);
      return schemeInsideOrEmailAtext;
    }
    size2 = 0;
    return emailAtext(code2);
  }
  function urlInside(code2) {
    if (code2 === 62) {
      effects.exit("autolinkProtocol");
      effects.enter("autolinkMarker");
      effects.consume(code2);
      effects.exit("autolinkMarker");
      effects.exit("autolink");
      return ok2;
    }
    if (code2 === null || code2 === 32 || code2 === 60 || asciiControl(code2)) {
      return nok(code2);
    }
    effects.consume(code2);
    return urlInside;
  }
  function emailAtext(code2) {
    if (code2 === 64) {
      effects.consume(code2);
      return emailAtSignOrDot;
    }
    if (asciiAtext(code2)) {
      effects.consume(code2);
      return emailAtext;
    }
    return nok(code2);
  }
  function emailAtSignOrDot(code2) {
    return asciiAlphanumeric(code2) ? emailLabel(code2) : nok(code2);
  }
  function emailLabel(code2) {
    if (code2 === 46) {
      effects.consume(code2);
      size2 = 0;
      return emailAtSignOrDot;
    }
    if (code2 === 62) {
      effects.exit("autolinkProtocol").type = "autolinkEmail";
      effects.enter("autolinkMarker");
      effects.consume(code2);
      effects.exit("autolinkMarker");
      effects.exit("autolink");
      return ok2;
    }
    return emailValue(code2);
  }
  function emailValue(code2) {
    if ((code2 === 45 || asciiAlphanumeric(code2)) && size2++ < 63) {
      const next = code2 === 45 ? emailValue : emailLabel;
      effects.consume(code2);
      return next;
    }
    return nok(code2);
  }
}
const blankLine = {
  partial: true,
  tokenize: tokenizeBlankLine
};
function tokenizeBlankLine(effects, ok2, nok) {
  return start;
  function start(code2) {
    return markdownSpace(code2) ? factorySpace(effects, after2, "linePrefix")(code2) : after2(code2);
  }
  function after2(code2) {
    return code2 === null || markdownLineEnding(code2) ? ok2(code2) : nok(code2);
  }
}
const blockQuote = {
  continuation: {
    tokenize: tokenizeBlockQuoteContinuation
  },
  exit: exit$1,
  name: "blockQuote",
  tokenize: tokenizeBlockQuoteStart
};
function tokenizeBlockQuoteStart(effects, ok2, nok) {
  const self2 = this;
  return start;
  function start(code2) {
    if (code2 === 62) {
      const state = self2.containerState;
      if (!state.open) {
        effects.enter("blockQuote", {
          _container: true
        });
        state.open = true;
      }
      effects.enter("blockQuotePrefix");
      effects.enter("blockQuoteMarker");
      effects.consume(code2);
      effects.exit("blockQuoteMarker");
      return after2;
    }
    return nok(code2);
  }
  function after2(code2) {
    if (markdownSpace(code2)) {
      effects.enter("blockQuotePrefixWhitespace");
      effects.consume(code2);
      effects.exit("blockQuotePrefixWhitespace");
      effects.exit("blockQuotePrefix");
      return ok2;
    }
    effects.exit("blockQuotePrefix");
    return ok2(code2);
  }
}
function tokenizeBlockQuoteContinuation(effects, ok2, nok) {
  const self2 = this;
  return contStart;
  function contStart(code2) {
    if (markdownSpace(code2)) {
      return factorySpace(effects, contBefore, "linePrefix", self2.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(code2);
    }
    return contBefore(code2);
  }
  function contBefore(code2) {
    return effects.attempt(blockQuote, ok2, nok)(code2);
  }
}
function exit$1(effects) {
  effects.exit("blockQuote");
}
const characterEscape = {
  name: "characterEscape",
  tokenize: tokenizeCharacterEscape
};
function tokenizeCharacterEscape(effects, ok2, nok) {
  return start;
  function start(code2) {
    effects.enter("characterEscape");
    effects.enter("escapeMarker");
    effects.consume(code2);
    effects.exit("escapeMarker");
    return inside;
  }
  function inside(code2) {
    if (asciiPunctuation(code2)) {
      effects.enter("characterEscapeValue");
      effects.consume(code2);
      effects.exit("characterEscapeValue");
      effects.exit("characterEscape");
      return ok2;
    }
    return nok(code2);
  }
}
const characterReference = {
  name: "characterReference",
  tokenize: tokenizeCharacterReference
};
function tokenizeCharacterReference(effects, ok2, nok) {
  const self2 = this;
  let size2 = 0;
  let max;
  let test;
  return start;
  function start(code2) {
    effects.enter("characterReference");
    effects.enter("characterReferenceMarker");
    effects.consume(code2);
    effects.exit("characterReferenceMarker");
    return open;
  }
  function open(code2) {
    if (code2 === 35) {
      effects.enter("characterReferenceMarkerNumeric");
      effects.consume(code2);
      effects.exit("characterReferenceMarkerNumeric");
      return numeric;
    }
    effects.enter("characterReferenceValue");
    max = 31;
    test = asciiAlphanumeric;
    return value(code2);
  }
  function numeric(code2) {
    if (code2 === 88 || code2 === 120) {
      effects.enter("characterReferenceMarkerHexadecimal");
      effects.consume(code2);
      effects.exit("characterReferenceMarkerHexadecimal");
      effects.enter("characterReferenceValue");
      max = 6;
      test = asciiHexDigit;
      return value;
    }
    effects.enter("characterReferenceValue");
    max = 7;
    test = asciiDigit;
    return value(code2);
  }
  function value(code2) {
    if (code2 === 59 && size2) {
      const token = effects.exit("characterReferenceValue");
      if (test === asciiAlphanumeric && !decodeNamedCharacterReference(self2.sliceSerialize(token))) {
        return nok(code2);
      }
      effects.enter("characterReferenceMarker");
      effects.consume(code2);
      effects.exit("characterReferenceMarker");
      effects.exit("characterReference");
      return ok2;
    }
    if (test(code2) && size2++ < max) {
      effects.consume(code2);
      return value;
    }
    return nok(code2);
  }
}
const nonLazyContinuation = {
  partial: true,
  tokenize: tokenizeNonLazyContinuation
};
const codeFenced = {
  concrete: true,
  name: "codeFenced",
  tokenize: tokenizeCodeFenced
};
function tokenizeCodeFenced(effects, ok2, nok) {
  const self2 = this;
  const closeStart = {
    partial: true,
    tokenize: tokenizeCloseStart
  };
  let initialPrefix = 0;
  let sizeOpen = 0;
  let marker;
  return start;
  function start(code2) {
    return beforeSequenceOpen(code2);
  }
  function beforeSequenceOpen(code2) {
    const tail3 = self2.events[self2.events.length - 1];
    initialPrefix = tail3 && tail3[1].type === "linePrefix" ? tail3[2].sliceSerialize(tail3[1], true).length : 0;
    marker = code2;
    effects.enter("codeFenced");
    effects.enter("codeFencedFence");
    effects.enter("codeFencedFenceSequence");
    return sequenceOpen(code2);
  }
  function sequenceOpen(code2) {
    if (code2 === marker) {
      sizeOpen++;
      effects.consume(code2);
      return sequenceOpen;
    }
    if (sizeOpen < 3) {
      return nok(code2);
    }
    effects.exit("codeFencedFenceSequence");
    return markdownSpace(code2) ? factorySpace(effects, infoBefore, "whitespace")(code2) : infoBefore(code2);
  }
  function infoBefore(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("codeFencedFence");
      return self2.interrupt ? ok2(code2) : effects.check(nonLazyContinuation, atNonLazyBreak, after2)(code2);
    }
    effects.enter("codeFencedFenceInfo");
    effects.enter("chunkString", {
      contentType: "string"
    });
    return info(code2);
  }
  function info(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("chunkString");
      effects.exit("codeFencedFenceInfo");
      return infoBefore(code2);
    }
    if (markdownSpace(code2)) {
      effects.exit("chunkString");
      effects.exit("codeFencedFenceInfo");
      return factorySpace(effects, metaBefore, "whitespace")(code2);
    }
    if (code2 === 96 && code2 === marker) {
      return nok(code2);
    }
    effects.consume(code2);
    return info;
  }
  function metaBefore(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      return infoBefore(code2);
    }
    effects.enter("codeFencedFenceMeta");
    effects.enter("chunkString", {
      contentType: "string"
    });
    return meta(code2);
  }
  function meta(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("chunkString");
      effects.exit("codeFencedFenceMeta");
      return infoBefore(code2);
    }
    if (code2 === 96 && code2 === marker) {
      return nok(code2);
    }
    effects.consume(code2);
    return meta;
  }
  function atNonLazyBreak(code2) {
    return effects.attempt(closeStart, after2, contentBefore)(code2);
  }
  function contentBefore(code2) {
    effects.enter("lineEnding");
    effects.consume(code2);
    effects.exit("lineEnding");
    return contentStart;
  }
  function contentStart(code2) {
    return initialPrefix > 0 && markdownSpace(code2) ? factorySpace(effects, beforeContentChunk, "linePrefix", initialPrefix + 1)(code2) : beforeContentChunk(code2);
  }
  function beforeContentChunk(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      return effects.check(nonLazyContinuation, atNonLazyBreak, after2)(code2);
    }
    effects.enter("codeFlowValue");
    return contentChunk(code2);
  }
  function contentChunk(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("codeFlowValue");
      return beforeContentChunk(code2);
    }
    effects.consume(code2);
    return contentChunk;
  }
  function after2(code2) {
    effects.exit("codeFenced");
    return ok2(code2);
  }
  function tokenizeCloseStart(effects2, ok3, nok2) {
    let size2 = 0;
    return startBefore;
    function startBefore(code2) {
      effects2.enter("lineEnding");
      effects2.consume(code2);
      effects2.exit("lineEnding");
      return start2;
    }
    function start2(code2) {
      effects2.enter("codeFencedFence");
      return markdownSpace(code2) ? factorySpace(effects2, beforeSequenceClose, "linePrefix", self2.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(code2) : beforeSequenceClose(code2);
    }
    function beforeSequenceClose(code2) {
      if (code2 === marker) {
        effects2.enter("codeFencedFenceSequence");
        return sequenceClose(code2);
      }
      return nok2(code2);
    }
    function sequenceClose(code2) {
      if (code2 === marker) {
        size2++;
        effects2.consume(code2);
        return sequenceClose;
      }
      if (size2 >= sizeOpen) {
        effects2.exit("codeFencedFenceSequence");
        return markdownSpace(code2) ? factorySpace(effects2, sequenceCloseAfter, "whitespace")(code2) : sequenceCloseAfter(code2);
      }
      return nok2(code2);
    }
    function sequenceCloseAfter(code2) {
      if (code2 === null || markdownLineEnding(code2)) {
        effects2.exit("codeFencedFence");
        return ok3(code2);
      }
      return nok2(code2);
    }
  }
}
function tokenizeNonLazyContinuation(effects, ok2, nok) {
  const self2 = this;
  return start;
  function start(code2) {
    if (code2 === null) {
      return nok(code2);
    }
    effects.enter("lineEnding");
    effects.consume(code2);
    effects.exit("lineEnding");
    return lineStart;
  }
  function lineStart(code2) {
    return self2.parser.lazy[self2.now().line] ? nok(code2) : ok2(code2);
  }
}
const codeIndented = {
  name: "codeIndented",
  tokenize: tokenizeCodeIndented
};
const furtherStart = {
  partial: true,
  tokenize: tokenizeFurtherStart
};
function tokenizeCodeIndented(effects, ok2, nok) {
  const self2 = this;
  return start;
  function start(code2) {
    effects.enter("codeIndented");
    return factorySpace(effects, afterPrefix, "linePrefix", 4 + 1)(code2);
  }
  function afterPrefix(code2) {
    const tail3 = self2.events[self2.events.length - 1];
    return tail3 && tail3[1].type === "linePrefix" && tail3[2].sliceSerialize(tail3[1], true).length >= 4 ? atBreak(code2) : nok(code2);
  }
  function atBreak(code2) {
    if (code2 === null) {
      return after2(code2);
    }
    if (markdownLineEnding(code2)) {
      return effects.attempt(furtherStart, atBreak, after2)(code2);
    }
    effects.enter("codeFlowValue");
    return inside(code2);
  }
  function inside(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("codeFlowValue");
      return atBreak(code2);
    }
    effects.consume(code2);
    return inside;
  }
  function after2(code2) {
    effects.exit("codeIndented");
    return ok2(code2);
  }
}
function tokenizeFurtherStart(effects, ok2, nok) {
  const self2 = this;
  return furtherStart2;
  function furtherStart2(code2) {
    if (self2.parser.lazy[self2.now().line]) {
      return nok(code2);
    }
    if (markdownLineEnding(code2)) {
      effects.enter("lineEnding");
      effects.consume(code2);
      effects.exit("lineEnding");
      return furtherStart2;
    }
    return factorySpace(effects, afterPrefix, "linePrefix", 4 + 1)(code2);
  }
  function afterPrefix(code2) {
    const tail3 = self2.events[self2.events.length - 1];
    return tail3 && tail3[1].type === "linePrefix" && tail3[2].sliceSerialize(tail3[1], true).length >= 4 ? ok2(code2) : markdownLineEnding(code2) ? furtherStart2(code2) : nok(code2);
  }
}
const codeText = {
  name: "codeText",
  previous: previous$1,
  resolve: resolveCodeText,
  tokenize: tokenizeCodeText
};
function resolveCodeText(events) {
  let tailExitIndex = events.length - 4;
  let headEnterIndex = 3;
  let index2;
  let enter;
  if ((events[headEnterIndex][1].type === "lineEnding" || events[headEnterIndex][1].type === "space") && (events[tailExitIndex][1].type === "lineEnding" || events[tailExitIndex][1].type === "space")) {
    index2 = headEnterIndex;
    while (++index2 < tailExitIndex) {
      if (events[index2][1].type === "codeTextData") {
        events[headEnterIndex][1].type = "codeTextPadding";
        events[tailExitIndex][1].type = "codeTextPadding";
        headEnterIndex += 2;
        tailExitIndex -= 2;
        break;
      }
    }
  }
  index2 = headEnterIndex - 1;
  tailExitIndex++;
  while (++index2 <= tailExitIndex) {
    if (enter === void 0) {
      if (index2 !== tailExitIndex && events[index2][1].type !== "lineEnding") {
        enter = index2;
      }
    } else if (index2 === tailExitIndex || events[index2][1].type === "lineEnding") {
      events[enter][1].type = "codeTextData";
      if (index2 !== enter + 2) {
        events[enter][1].end = events[index2 - 1][1].end;
        events.splice(enter + 2, index2 - enter - 2);
        tailExitIndex -= index2 - enter - 2;
        index2 = enter + 2;
      }
      enter = void 0;
    }
  }
  return events;
}
function previous$1(code2) {
  return code2 !== 96 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function tokenizeCodeText(effects, ok2, nok) {
  let sizeOpen = 0;
  let size2;
  let token;
  return start;
  function start(code2) {
    effects.enter("codeText");
    effects.enter("codeTextSequence");
    return sequenceOpen(code2);
  }
  function sequenceOpen(code2) {
    if (code2 === 96) {
      effects.consume(code2);
      sizeOpen++;
      return sequenceOpen;
    }
    effects.exit("codeTextSequence");
    return between(code2);
  }
  function between(code2) {
    if (code2 === null) {
      return nok(code2);
    }
    if (code2 === 32) {
      effects.enter("space");
      effects.consume(code2);
      effects.exit("space");
      return between;
    }
    if (code2 === 96) {
      token = effects.enter("codeTextSequence");
      size2 = 0;
      return sequenceClose(code2);
    }
    if (markdownLineEnding(code2)) {
      effects.enter("lineEnding");
      effects.consume(code2);
      effects.exit("lineEnding");
      return between;
    }
    effects.enter("codeTextData");
    return data(code2);
  }
  function data(code2) {
    if (code2 === null || code2 === 32 || code2 === 96 || markdownLineEnding(code2)) {
      effects.exit("codeTextData");
      return between(code2);
    }
    effects.consume(code2);
    return data;
  }
  function sequenceClose(code2) {
    if (code2 === 96) {
      effects.consume(code2);
      size2++;
      return sequenceClose;
    }
    if (size2 === sizeOpen) {
      effects.exit("codeTextSequence");
      effects.exit("codeText");
      return ok2(code2);
    }
    token.type = "codeTextData";
    return data(code2);
  }
}
class SpliceBuffer {
  /**
   * @param {ReadonlyArray<T> | null | undefined} [initial]
   *   Initial items (optional).
   * @returns
   *   Splice buffer.
   */
  constructor(initial) {
    this.left = initial ? [...initial] : [];
    this.right = [];
  }
  /**
   * Array access;
   * does not move the cursor.
   *
   * @param {number} index
   *   Index.
   * @return {T}
   *   Item.
   */
  get(index2) {
    if (index2 < 0 || index2 >= this.left.length + this.right.length) {
      throw new RangeError("Cannot access index `" + index2 + "` in a splice buffer of size `" + (this.left.length + this.right.length) + "`");
    }
    if (index2 < this.left.length) return this.left[index2];
    return this.right[this.right.length - index2 + this.left.length - 1];
  }
  /**
   * The length of the splice buffer, one greater than the largest index in the
   * array.
   */
  get length() {
    return this.left.length + this.right.length;
  }
  /**
   * Remove and return `list[0]`;
   * moves the cursor to `0`.
   *
   * @returns {T | undefined}
   *   Item, optional.
   */
  shift() {
    this.setCursor(0);
    return this.right.pop();
  }
  /**
   * Slice the buffer to get an array;
   * does not move the cursor.
   *
   * @param {number} start
   *   Start.
   * @param {number | null | undefined} [end]
   *   End (optional).
   * @returns {Array<T>}
   *   Array of items.
   */
  slice(start, end) {
    const stop = end === null || end === void 0 ? Number.POSITIVE_INFINITY : end;
    if (stop < this.left.length) {
      return this.left.slice(start, stop);
    }
    if (start > this.left.length) {
      return this.right.slice(this.right.length - stop + this.left.length, this.right.length - start + this.left.length).reverse();
    }
    return this.left.slice(start).concat(this.right.slice(this.right.length - stop + this.left.length).reverse());
  }
  /**
   * Mimics the behavior of Array.prototype.splice() except for the change of
   * interface necessary to avoid segfaults when patching in very large arrays.
   *
   * This operation moves cursor is moved to `start` and results in the cursor
   * placed after any inserted items.
   *
   * @param {number} start
   *   Start;
   *   zero-based index at which to start changing the array;
   *   negative numbers count backwards from the end of the array and values
   *   that are out-of bounds are clamped to the appropriate end of the array.
   * @param {number | null | undefined} [deleteCount=0]
   *   Delete count (default: `0`);
   *   maximum number of elements to delete, starting from start.
   * @param {Array<T> | null | undefined} [items=[]]
   *   Items to include in place of the deleted items (default: `[]`).
   * @return {Array<T>}
   *   Any removed items.
   */
  splice(start, deleteCount, items) {
    const count = deleteCount || 0;
    this.setCursor(Math.trunc(start));
    const removed = this.right.splice(this.right.length - count, Number.POSITIVE_INFINITY);
    if (items) chunkedPush(this.left, items);
    return removed.reverse();
  }
  /**
   * Remove and return the highest-numbered item in the array, so
   * `list[list.length - 1]`;
   * Moves the cursor to `length`.
   *
   * @returns {T | undefined}
   *   Item, optional.
   */
  pop() {
    this.setCursor(Number.POSITIVE_INFINITY);
    return this.left.pop();
  }
  /**
   * Inserts a single item to the high-numbered side of the array;
   * moves the cursor to `length`.
   *
   * @param {T} item
   *   Item.
   * @returns {undefined}
   *   Nothing.
   */
  push(item) {
    this.setCursor(Number.POSITIVE_INFINITY);
    this.left.push(item);
  }
  /**
   * Inserts many items to the high-numbered side of the array.
   * Moves the cursor to `length`.
   *
   * @param {Array<T>} items
   *   Items.
   * @returns {undefined}
   *   Nothing.
   */
  pushMany(items) {
    this.setCursor(Number.POSITIVE_INFINITY);
    chunkedPush(this.left, items);
  }
  /**
   * Inserts a single item to the low-numbered side of the array;
   * Moves the cursor to `0`.
   *
   * @param {T} item
   *   Item.
   * @returns {undefined}
   *   Nothing.
   */
  unshift(item) {
    this.setCursor(0);
    this.right.push(item);
  }
  /**
   * Inserts many items to the low-numbered side of the array;
   * moves the cursor to `0`.
   *
   * @param {Array<T>} items
   *   Items.
   * @returns {undefined}
   *   Nothing.
   */
  unshiftMany(items) {
    this.setCursor(0);
    chunkedPush(this.right, items.reverse());
  }
  /**
   * Move the cursor to a specific position in the array. Requires
   * time proportional to the distance moved.
   *
   * If `n < 0`, the cursor will end up at the beginning.
   * If `n > length`, the cursor will end up at the end.
   *
   * @param {number} n
   *   Position.
   * @return {undefined}
   *   Nothing.
   */
  setCursor(n) {
    if (n === this.left.length || n > this.left.length && this.right.length === 0 || n < 0 && this.left.length === 0) return;
    if (n < this.left.length) {
      const removed = this.left.splice(n, Number.POSITIVE_INFINITY);
      chunkedPush(this.right, removed.reverse());
    } else {
      const removed = this.right.splice(this.left.length + this.right.length - n, Number.POSITIVE_INFINITY);
      chunkedPush(this.left, removed.reverse());
    }
  }
}
function chunkedPush(list2, right) {
  let chunkStart = 0;
  if (right.length < 1e4) {
    list2.push(...right);
  } else {
    while (chunkStart < right.length) {
      list2.push(...right.slice(chunkStart, chunkStart + 1e4));
      chunkStart += 1e4;
    }
  }
}
function subtokenize(eventsArray) {
  const jumps = {};
  let index2 = -1;
  let event;
  let lineIndex;
  let otherIndex;
  let otherEvent;
  let parameters;
  let subevents;
  let more;
  const events = new SpliceBuffer(eventsArray);
  while (++index2 < events.length) {
    while (index2 in jumps) {
      index2 = jumps[index2];
    }
    event = events.get(index2);
    if (index2 && event[1].type === "chunkFlow" && events.get(index2 - 1)[1].type === "listItemPrefix") {
      subevents = event[1]._tokenizer.events;
      otherIndex = 0;
      if (otherIndex < subevents.length && subevents[otherIndex][1].type === "lineEndingBlank") {
        otherIndex += 2;
      }
      if (otherIndex < subevents.length && subevents[otherIndex][1].type === "content") {
        while (++otherIndex < subevents.length) {
          if (subevents[otherIndex][1].type === "content") {
            break;
          }
          if (subevents[otherIndex][1].type === "chunkText") {
            subevents[otherIndex][1]._isInFirstContentOfListItem = true;
            otherIndex++;
          }
        }
      }
    }
    if (event[0] === "enter") {
      if (event[1].contentType) {
        Object.assign(jumps, subcontent(events, index2));
        index2 = jumps[index2];
        more = true;
      }
    } else if (event[1]._container) {
      otherIndex = index2;
      lineIndex = void 0;
      while (otherIndex--) {
        otherEvent = events.get(otherIndex);
        if (otherEvent[1].type === "lineEnding" || otherEvent[1].type === "lineEndingBlank") {
          if (otherEvent[0] === "enter") {
            if (lineIndex) {
              events.get(lineIndex)[1].type = "lineEndingBlank";
            }
            otherEvent[1].type = "lineEnding";
            lineIndex = otherIndex;
          }
        } else if (otherEvent[1].type === "linePrefix" || otherEvent[1].type === "listItemIndent") ;
        else {
          break;
        }
      }
      if (lineIndex) {
        event[1].end = {
          ...events.get(lineIndex)[1].start
        };
        parameters = events.slice(lineIndex, index2);
        parameters.unshift(event);
        events.splice(lineIndex, index2 - lineIndex + 1, parameters);
      }
    }
  }
  splice$2(eventsArray, 0, Number.POSITIVE_INFINITY, events.slice(0));
  return !more;
}
function subcontent(events, eventIndex) {
  const token = events.get(eventIndex)[1];
  const context = events.get(eventIndex)[2];
  let startPosition = eventIndex - 1;
  const startPositions = [];
  let tokenizer = token._tokenizer;
  if (!tokenizer) {
    tokenizer = context.parser[token.contentType](token.start);
    if (token._contentTypeTextTrailing) {
      tokenizer._contentTypeTextTrailing = true;
    }
  }
  const childEvents = tokenizer.events;
  const jumps = [];
  const gaps = {};
  let stream;
  let previous2;
  let index2 = -1;
  let current = token;
  let adjust = 0;
  let start = 0;
  const breaks = [start];
  while (current) {
    while (events.get(++startPosition)[1] !== current) {
    }
    startPositions.push(startPosition);
    if (!current._tokenizer) {
      stream = context.sliceStream(current);
      if (!current.next) {
        stream.push(null);
      }
      if (previous2) {
        tokenizer.defineSkip(current.start);
      }
      if (current._isInFirstContentOfListItem) {
        tokenizer._gfmTasklistFirstContentOfListItem = true;
      }
      tokenizer.write(stream);
      if (current._isInFirstContentOfListItem) {
        tokenizer._gfmTasklistFirstContentOfListItem = void 0;
      }
    }
    previous2 = current;
    current = current.next;
  }
  current = token;
  while (++index2 < childEvents.length) {
    if (
      // Find a void token that includes a break.
      childEvents[index2][0] === "exit" && childEvents[index2 - 1][0] === "enter" && childEvents[index2][1].type === childEvents[index2 - 1][1].type && childEvents[index2][1].start.line !== childEvents[index2][1].end.line
    ) {
      start = index2 + 1;
      breaks.push(start);
      current._tokenizer = void 0;
      current.previous = void 0;
      current = current.next;
    }
  }
  tokenizer.events = [];
  if (current) {
    current._tokenizer = void 0;
    current.previous = void 0;
  } else {
    breaks.pop();
  }
  index2 = breaks.length;
  while (index2--) {
    const slice = childEvents.slice(breaks[index2], breaks[index2 + 1]);
    const start2 = startPositions.pop();
    jumps.push([start2, start2 + slice.length - 1]);
    events.splice(start2, 2, slice);
  }
  jumps.reverse();
  index2 = -1;
  while (++index2 < jumps.length) {
    gaps[adjust + jumps[index2][0]] = adjust + jumps[index2][1];
    adjust += jumps[index2][1] - jumps[index2][0] - 1;
  }
  return gaps;
}
const content = {
  resolve: resolveContent,
  tokenize: tokenizeContent
};
const continuationConstruct = {
  partial: true,
  tokenize: tokenizeContinuation
};
function resolveContent(events) {
  subtokenize(events);
  return events;
}
function tokenizeContent(effects, ok2) {
  let previous2;
  return chunkStart;
  function chunkStart(code2) {
    effects.enter("content");
    previous2 = effects.enter("chunkContent", {
      contentType: "content"
    });
    return chunkInside(code2);
  }
  function chunkInside(code2) {
    if (code2 === null) {
      return contentEnd(code2);
    }
    if (markdownLineEnding(code2)) {
      return effects.check(continuationConstruct, contentContinue, contentEnd)(code2);
    }
    effects.consume(code2);
    return chunkInside;
  }
  function contentEnd(code2) {
    effects.exit("chunkContent");
    effects.exit("content");
    return ok2(code2);
  }
  function contentContinue(code2) {
    effects.consume(code2);
    effects.exit("chunkContent");
    previous2.next = effects.enter("chunkContent", {
      contentType: "content",
      previous: previous2
    });
    previous2 = previous2.next;
    return chunkInside;
  }
}
function tokenizeContinuation(effects, ok2, nok) {
  const self2 = this;
  return startLookahead;
  function startLookahead(code2) {
    effects.exit("chunkContent");
    effects.enter("lineEnding");
    effects.consume(code2);
    effects.exit("lineEnding");
    return factorySpace(effects, prefixed, "linePrefix");
  }
  function prefixed(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      return nok(code2);
    }
    const tail3 = self2.events[self2.events.length - 1];
    if (!self2.parser.constructs.disable.null.includes("codeIndented") && tail3 && tail3[1].type === "linePrefix" && tail3[2].sliceSerialize(tail3[1], true).length >= 4) {
      return ok2(code2);
    }
    return effects.interrupt(self2.parser.constructs.flow, nok, ok2)(code2);
  }
}
function factoryDestination(effects, ok2, nok, type, literalType, literalMarkerType, rawType, stringType, max) {
  const limit = max || Number.POSITIVE_INFINITY;
  let balance = 0;
  return start;
  function start(code2) {
    if (code2 === 60) {
      effects.enter(type);
      effects.enter(literalType);
      effects.enter(literalMarkerType);
      effects.consume(code2);
      effects.exit(literalMarkerType);
      return enclosedBefore;
    }
    if (code2 === null || code2 === 32 || code2 === 41 || asciiControl(code2)) {
      return nok(code2);
    }
    effects.enter(type);
    effects.enter(rawType);
    effects.enter(stringType);
    effects.enter("chunkString", {
      contentType: "string"
    });
    return raw(code2);
  }
  function enclosedBefore(code2) {
    if (code2 === 62) {
      effects.enter(literalMarkerType);
      effects.consume(code2);
      effects.exit(literalMarkerType);
      effects.exit(literalType);
      effects.exit(type);
      return ok2;
    }
    effects.enter(stringType);
    effects.enter("chunkString", {
      contentType: "string"
    });
    return enclosed(code2);
  }
  function enclosed(code2) {
    if (code2 === 62) {
      effects.exit("chunkString");
      effects.exit(stringType);
      return enclosedBefore(code2);
    }
    if (code2 === null || code2 === 60 || markdownLineEnding(code2)) {
      return nok(code2);
    }
    effects.consume(code2);
    return code2 === 92 ? enclosedEscape : enclosed;
  }
  function enclosedEscape(code2) {
    if (code2 === 60 || code2 === 62 || code2 === 92) {
      effects.consume(code2);
      return enclosed;
    }
    return enclosed(code2);
  }
  function raw(code2) {
    if (!balance && (code2 === null || code2 === 41 || markdownLineEndingOrSpace(code2))) {
      effects.exit("chunkString");
      effects.exit(stringType);
      effects.exit(rawType);
      effects.exit(type);
      return ok2(code2);
    }
    if (balance < limit && code2 === 40) {
      effects.consume(code2);
      balance++;
      return raw;
    }
    if (code2 === 41) {
      effects.consume(code2);
      balance--;
      return raw;
    }
    if (code2 === null || code2 === 32 || code2 === 40 || asciiControl(code2)) {
      return nok(code2);
    }
    effects.consume(code2);
    return code2 === 92 ? rawEscape : raw;
  }
  function rawEscape(code2) {
    if (code2 === 40 || code2 === 41 || code2 === 92) {
      effects.consume(code2);
      return raw;
    }
    return raw(code2);
  }
}
function factoryLabel(effects, ok2, nok, type, markerType, stringType) {
  const self2 = this;
  let size2 = 0;
  let seen;
  return start;
  function start(code2) {
    effects.enter(type);
    effects.enter(markerType);
    effects.consume(code2);
    effects.exit(markerType);
    effects.enter(stringType);
    return atBreak;
  }
  function atBreak(code2) {
    if (size2 > 999 || code2 === null || code2 === 91 || code2 === 93 && !seen || // To do: remove in the future once we’ve switched from
    // `micromark-extension-footnote` to `micromark-extension-gfm-footnote`,
    // which doesn’t need this.
    // Hidden footnotes hook.
    /* c8 ignore next 3 */
    code2 === 94 && !size2 && "_hiddenFootnoteSupport" in self2.parser.constructs) {
      return nok(code2);
    }
    if (code2 === 93) {
      effects.exit(stringType);
      effects.enter(markerType);
      effects.consume(code2);
      effects.exit(markerType);
      effects.exit(type);
      return ok2;
    }
    if (markdownLineEnding(code2)) {
      effects.enter("lineEnding");
      effects.consume(code2);
      effects.exit("lineEnding");
      return atBreak;
    }
    effects.enter("chunkString", {
      contentType: "string"
    });
    return labelInside(code2);
  }
  function labelInside(code2) {
    if (code2 === null || code2 === 91 || code2 === 93 || markdownLineEnding(code2) || size2++ > 999) {
      effects.exit("chunkString");
      return atBreak(code2);
    }
    effects.consume(code2);
    if (!seen) seen = !markdownSpace(code2);
    return code2 === 92 ? labelEscape : labelInside;
  }
  function labelEscape(code2) {
    if (code2 === 91 || code2 === 92 || code2 === 93) {
      effects.consume(code2);
      size2++;
      return labelInside;
    }
    return labelInside(code2);
  }
}
function factoryTitle(effects, ok2, nok, type, markerType, stringType) {
  let marker;
  return start;
  function start(code2) {
    if (code2 === 34 || code2 === 39 || code2 === 40) {
      effects.enter(type);
      effects.enter(markerType);
      effects.consume(code2);
      effects.exit(markerType);
      marker = code2 === 40 ? 41 : code2;
      return begin;
    }
    return nok(code2);
  }
  function begin(code2) {
    if (code2 === marker) {
      effects.enter(markerType);
      effects.consume(code2);
      effects.exit(markerType);
      effects.exit(type);
      return ok2;
    }
    effects.enter(stringType);
    return atBreak(code2);
  }
  function atBreak(code2) {
    if (code2 === marker) {
      effects.exit(stringType);
      return begin(marker);
    }
    if (code2 === null) {
      return nok(code2);
    }
    if (markdownLineEnding(code2)) {
      effects.enter("lineEnding");
      effects.consume(code2);
      effects.exit("lineEnding");
      return factorySpace(effects, atBreak, "linePrefix");
    }
    effects.enter("chunkString", {
      contentType: "string"
    });
    return inside(code2);
  }
  function inside(code2) {
    if (code2 === marker || code2 === null || markdownLineEnding(code2)) {
      effects.exit("chunkString");
      return atBreak(code2);
    }
    effects.consume(code2);
    return code2 === 92 ? escape2 : inside;
  }
  function escape2(code2) {
    if (code2 === marker || code2 === 92) {
      effects.consume(code2);
      return inside;
    }
    return inside(code2);
  }
}
function factoryWhitespace(effects, ok2) {
  let seen;
  return start;
  function start(code2) {
    if (markdownLineEnding(code2)) {
      effects.enter("lineEnding");
      effects.consume(code2);
      effects.exit("lineEnding");
      seen = true;
      return start;
    }
    if (markdownSpace(code2)) {
      return factorySpace(effects, start, seen ? "linePrefix" : "lineSuffix")(code2);
    }
    return ok2(code2);
  }
}
const definition$1 = {
  name: "definition",
  tokenize: tokenizeDefinition
};
const titleBefore = {
  partial: true,
  tokenize: tokenizeTitleBefore
};
function tokenizeDefinition(effects, ok2, nok) {
  const self2 = this;
  let identifier;
  return start;
  function start(code2) {
    effects.enter("definition");
    return before(code2);
  }
  function before(code2) {
    return factoryLabel.call(
      self2,
      effects,
      labelAfter,
      // Note: we don’t need to reset the way `markdown-rs` does.
      nok,
      "definitionLabel",
      "definitionLabelMarker",
      "definitionLabelString"
    )(code2);
  }
  function labelAfter(code2) {
    identifier = normalizeIdentifier(self2.sliceSerialize(self2.events[self2.events.length - 1][1]).slice(1, -1));
    if (code2 === 58) {
      effects.enter("definitionMarker");
      effects.consume(code2);
      effects.exit("definitionMarker");
      return markerAfter;
    }
    return nok(code2);
  }
  function markerAfter(code2) {
    return markdownLineEndingOrSpace(code2) ? factoryWhitespace(effects, destinationBefore)(code2) : destinationBefore(code2);
  }
  function destinationBefore(code2) {
    return factoryDestination(
      effects,
      destinationAfter,
      // Note: we don’t need to reset the way `markdown-rs` does.
      nok,
      "definitionDestination",
      "definitionDestinationLiteral",
      "definitionDestinationLiteralMarker",
      "definitionDestinationRaw",
      "definitionDestinationString"
    )(code2);
  }
  function destinationAfter(code2) {
    return effects.attempt(titleBefore, after2, after2)(code2);
  }
  function after2(code2) {
    return markdownSpace(code2) ? factorySpace(effects, afterWhitespace, "whitespace")(code2) : afterWhitespace(code2);
  }
  function afterWhitespace(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("definition");
      self2.parser.defined.push(identifier);
      return ok2(code2);
    }
    return nok(code2);
  }
}
function tokenizeTitleBefore(effects, ok2, nok) {
  return titleBefore2;
  function titleBefore2(code2) {
    return markdownLineEndingOrSpace(code2) ? factoryWhitespace(effects, beforeMarker)(code2) : nok(code2);
  }
  function beforeMarker(code2) {
    return factoryTitle(effects, titleAfter, nok, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(code2);
  }
  function titleAfter(code2) {
    return markdownSpace(code2) ? factorySpace(effects, titleAfterOptionalWhitespace, "whitespace")(code2) : titleAfterOptionalWhitespace(code2);
  }
  function titleAfterOptionalWhitespace(code2) {
    return code2 === null || markdownLineEnding(code2) ? ok2(code2) : nok(code2);
  }
}
const hardBreakEscape = {
  name: "hardBreakEscape",
  tokenize: tokenizeHardBreakEscape
};
function tokenizeHardBreakEscape(effects, ok2, nok) {
  return start;
  function start(code2) {
    effects.enter("hardBreakEscape");
    effects.consume(code2);
    return after2;
  }
  function after2(code2) {
    if (markdownLineEnding(code2)) {
      effects.exit("hardBreakEscape");
      return ok2(code2);
    }
    return nok(code2);
  }
}
const headingAtx = {
  name: "headingAtx",
  resolve: resolveHeadingAtx,
  tokenize: tokenizeHeadingAtx
};
function resolveHeadingAtx(events, context) {
  let contentEnd = events.length - 2;
  let contentStart = 3;
  let content2;
  let text2;
  if (events[contentStart][1].type === "whitespace") {
    contentStart += 2;
  }
  if (contentEnd - 2 > contentStart && events[contentEnd][1].type === "whitespace") {
    contentEnd -= 2;
  }
  if (events[contentEnd][1].type === "atxHeadingSequence" && (contentStart === contentEnd - 1 || contentEnd - 4 > contentStart && events[contentEnd - 2][1].type === "whitespace")) {
    contentEnd -= contentStart + 1 === contentEnd ? 2 : 4;
  }
  if (contentEnd > contentStart) {
    content2 = {
      type: "atxHeadingText",
      start: events[contentStart][1].start,
      end: events[contentEnd][1].end
    };
    text2 = {
      type: "chunkText",
      start: events[contentStart][1].start,
      end: events[contentEnd][1].end,
      contentType: "text"
    };
    splice$2(events, contentStart, contentEnd - contentStart + 1, [["enter", content2, context], ["enter", text2, context], ["exit", text2, context], ["exit", content2, context]]);
  }
  return events;
}
function tokenizeHeadingAtx(effects, ok2, nok) {
  let size2 = 0;
  return start;
  function start(code2) {
    effects.enter("atxHeading");
    return before(code2);
  }
  function before(code2) {
    effects.enter("atxHeadingSequence");
    return sequenceOpen(code2);
  }
  function sequenceOpen(code2) {
    if (code2 === 35 && size2++ < 6) {
      effects.consume(code2);
      return sequenceOpen;
    }
    if (code2 === null || markdownLineEndingOrSpace(code2)) {
      effects.exit("atxHeadingSequence");
      return atBreak(code2);
    }
    return nok(code2);
  }
  function atBreak(code2) {
    if (code2 === 35) {
      effects.enter("atxHeadingSequence");
      return sequenceFurther(code2);
    }
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("atxHeading");
      return ok2(code2);
    }
    if (markdownSpace(code2)) {
      return factorySpace(effects, atBreak, "whitespace")(code2);
    }
    effects.enter("atxHeadingText");
    return data(code2);
  }
  function sequenceFurther(code2) {
    if (code2 === 35) {
      effects.consume(code2);
      return sequenceFurther;
    }
    effects.exit("atxHeadingSequence");
    return atBreak(code2);
  }
  function data(code2) {
    if (code2 === null || code2 === 35 || markdownLineEndingOrSpace(code2)) {
      effects.exit("atxHeadingText");
      return atBreak(code2);
    }
    effects.consume(code2);
    return data;
  }
}
const htmlBlockNames = [
  "address",
  "article",
  "aside",
  "base",
  "basefont",
  "blockquote",
  "body",
  "caption",
  "center",
  "col",
  "colgroup",
  "dd",
  "details",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "fieldset",
  "figcaption",
  "figure",
  "footer",
  "form",
  "frame",
  "frameset",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hr",
  "html",
  "iframe",
  "legend",
  "li",
  "link",
  "main",
  "menu",
  "menuitem",
  "nav",
  "noframes",
  "ol",
  "optgroup",
  "option",
  "p",
  "param",
  "search",
  "section",
  "summary",
  "table",
  "tbody",
  "td",
  "tfoot",
  "th",
  "thead",
  "title",
  "tr",
  "track",
  "ul"
];
const htmlRawNames = ["pre", "script", "style", "textarea"];
const htmlFlow = {
  concrete: true,
  name: "htmlFlow",
  resolveTo: resolveToHtmlFlow,
  tokenize: tokenizeHtmlFlow
};
const blankLineBefore = {
  partial: true,
  tokenize: tokenizeBlankLineBefore
};
const nonLazyContinuationStart = {
  partial: true,
  tokenize: tokenizeNonLazyContinuationStart
};
function resolveToHtmlFlow(events) {
  let index2 = events.length;
  while (index2--) {
    if (events[index2][0] === "enter" && events[index2][1].type === "htmlFlow") {
      break;
    }
  }
  if (index2 > 1 && events[index2 - 2][1].type === "linePrefix") {
    events[index2][1].start = events[index2 - 2][1].start;
    events[index2 + 1][1].start = events[index2 - 2][1].start;
    events.splice(index2 - 2, 2);
  }
  return events;
}
function tokenizeHtmlFlow(effects, ok2, nok) {
  const self2 = this;
  let marker;
  let closingTag;
  let buffer;
  let index2;
  let markerB;
  return start;
  function start(code2) {
    return before(code2);
  }
  function before(code2) {
    effects.enter("htmlFlow");
    effects.enter("htmlFlowData");
    effects.consume(code2);
    return open;
  }
  function open(code2) {
    if (code2 === 33) {
      effects.consume(code2);
      return declarationOpen;
    }
    if (code2 === 47) {
      effects.consume(code2);
      closingTag = true;
      return tagCloseStart;
    }
    if (code2 === 63) {
      effects.consume(code2);
      marker = 3;
      return self2.interrupt ? ok2 : continuationDeclarationInside;
    }
    if (asciiAlpha(code2)) {
      effects.consume(code2);
      buffer = String.fromCharCode(code2);
      return tagName;
    }
    return nok(code2);
  }
  function declarationOpen(code2) {
    if (code2 === 45) {
      effects.consume(code2);
      marker = 2;
      return commentOpenInside;
    }
    if (code2 === 91) {
      effects.consume(code2);
      marker = 5;
      index2 = 0;
      return cdataOpenInside;
    }
    if (asciiAlpha(code2)) {
      effects.consume(code2);
      marker = 4;
      return self2.interrupt ? ok2 : continuationDeclarationInside;
    }
    return nok(code2);
  }
  function commentOpenInside(code2) {
    if (code2 === 45) {
      effects.consume(code2);
      return self2.interrupt ? ok2 : continuationDeclarationInside;
    }
    return nok(code2);
  }
  function cdataOpenInside(code2) {
    const value = "CDATA[";
    if (code2 === value.charCodeAt(index2++)) {
      effects.consume(code2);
      if (index2 === value.length) {
        return self2.interrupt ? ok2 : continuation;
      }
      return cdataOpenInside;
    }
    return nok(code2);
  }
  function tagCloseStart(code2) {
    if (asciiAlpha(code2)) {
      effects.consume(code2);
      buffer = String.fromCharCode(code2);
      return tagName;
    }
    return nok(code2);
  }
  function tagName(code2) {
    if (code2 === null || code2 === 47 || code2 === 62 || markdownLineEndingOrSpace(code2)) {
      const slash = code2 === 47;
      const name2 = buffer.toLowerCase();
      if (!slash && !closingTag && htmlRawNames.includes(name2)) {
        marker = 1;
        return self2.interrupt ? ok2(code2) : continuation(code2);
      }
      if (htmlBlockNames.includes(buffer.toLowerCase())) {
        marker = 6;
        if (slash) {
          effects.consume(code2);
          return basicSelfClosing;
        }
        return self2.interrupt ? ok2(code2) : continuation(code2);
      }
      marker = 7;
      return self2.interrupt && !self2.parser.lazy[self2.now().line] ? nok(code2) : closingTag ? completeClosingTagAfter(code2) : completeAttributeNameBefore(code2);
    }
    if (code2 === 45 || asciiAlphanumeric(code2)) {
      effects.consume(code2);
      buffer += String.fromCharCode(code2);
      return tagName;
    }
    return nok(code2);
  }
  function basicSelfClosing(code2) {
    if (code2 === 62) {
      effects.consume(code2);
      return self2.interrupt ? ok2 : continuation;
    }
    return nok(code2);
  }
  function completeClosingTagAfter(code2) {
    if (markdownSpace(code2)) {
      effects.consume(code2);
      return completeClosingTagAfter;
    }
    return completeEnd(code2);
  }
  function completeAttributeNameBefore(code2) {
    if (code2 === 47) {
      effects.consume(code2);
      return completeEnd;
    }
    if (code2 === 58 || code2 === 95 || asciiAlpha(code2)) {
      effects.consume(code2);
      return completeAttributeName;
    }
    if (markdownSpace(code2)) {
      effects.consume(code2);
      return completeAttributeNameBefore;
    }
    return completeEnd(code2);
  }
  function completeAttributeName(code2) {
    if (code2 === 45 || code2 === 46 || code2 === 58 || code2 === 95 || asciiAlphanumeric(code2)) {
      effects.consume(code2);
      return completeAttributeName;
    }
    return completeAttributeNameAfter(code2);
  }
  function completeAttributeNameAfter(code2) {
    if (code2 === 61) {
      effects.consume(code2);
      return completeAttributeValueBefore;
    }
    if (markdownSpace(code2)) {
      effects.consume(code2);
      return completeAttributeNameAfter;
    }
    return completeAttributeNameBefore(code2);
  }
  function completeAttributeValueBefore(code2) {
    if (code2 === null || code2 === 60 || code2 === 61 || code2 === 62 || code2 === 96) {
      return nok(code2);
    }
    if (code2 === 34 || code2 === 39) {
      effects.consume(code2);
      markerB = code2;
      return completeAttributeValueQuoted;
    }
    if (markdownSpace(code2)) {
      effects.consume(code2);
      return completeAttributeValueBefore;
    }
    return completeAttributeValueUnquoted(code2);
  }
  function completeAttributeValueQuoted(code2) {
    if (code2 === markerB) {
      effects.consume(code2);
      markerB = null;
      return completeAttributeValueQuotedAfter;
    }
    if (code2 === null || markdownLineEnding(code2)) {
      return nok(code2);
    }
    effects.consume(code2);
    return completeAttributeValueQuoted;
  }
  function completeAttributeValueUnquoted(code2) {
    if (code2 === null || code2 === 34 || code2 === 39 || code2 === 47 || code2 === 60 || code2 === 61 || code2 === 62 || code2 === 96 || markdownLineEndingOrSpace(code2)) {
      return completeAttributeNameAfter(code2);
    }
    effects.consume(code2);
    return completeAttributeValueUnquoted;
  }
  function completeAttributeValueQuotedAfter(code2) {
    if (code2 === 47 || code2 === 62 || markdownSpace(code2)) {
      return completeAttributeNameBefore(code2);
    }
    return nok(code2);
  }
  function completeEnd(code2) {
    if (code2 === 62) {
      effects.consume(code2);
      return completeAfter;
    }
    return nok(code2);
  }
  function completeAfter(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      return continuation(code2);
    }
    if (markdownSpace(code2)) {
      effects.consume(code2);
      return completeAfter;
    }
    return nok(code2);
  }
  function continuation(code2) {
    if (code2 === 45 && marker === 2) {
      effects.consume(code2);
      return continuationCommentInside;
    }
    if (code2 === 60 && marker === 1) {
      effects.consume(code2);
      return continuationRawTagOpen;
    }
    if (code2 === 62 && marker === 4) {
      effects.consume(code2);
      return continuationClose;
    }
    if (code2 === 63 && marker === 3) {
      effects.consume(code2);
      return continuationDeclarationInside;
    }
    if (code2 === 93 && marker === 5) {
      effects.consume(code2);
      return continuationCdataInside;
    }
    if (markdownLineEnding(code2) && (marker === 6 || marker === 7)) {
      effects.exit("htmlFlowData");
      return effects.check(blankLineBefore, continuationAfter, continuationStart)(code2);
    }
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("htmlFlowData");
      return continuationStart(code2);
    }
    effects.consume(code2);
    return continuation;
  }
  function continuationStart(code2) {
    return effects.check(nonLazyContinuationStart, continuationStartNonLazy, continuationAfter)(code2);
  }
  function continuationStartNonLazy(code2) {
    effects.enter("lineEnding");
    effects.consume(code2);
    effects.exit("lineEnding");
    return continuationBefore;
  }
  function continuationBefore(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      return continuationStart(code2);
    }
    effects.enter("htmlFlowData");
    return continuation(code2);
  }
  function continuationCommentInside(code2) {
    if (code2 === 45) {
      effects.consume(code2);
      return continuationDeclarationInside;
    }
    return continuation(code2);
  }
  function continuationRawTagOpen(code2) {
    if (code2 === 47) {
      effects.consume(code2);
      buffer = "";
      return continuationRawEndTag;
    }
    return continuation(code2);
  }
  function continuationRawEndTag(code2) {
    if (code2 === 62) {
      const name2 = buffer.toLowerCase();
      if (htmlRawNames.includes(name2)) {
        effects.consume(code2);
        return continuationClose;
      }
      return continuation(code2);
    }
    if (asciiAlpha(code2) && buffer.length < 8) {
      effects.consume(code2);
      buffer += String.fromCharCode(code2);
      return continuationRawEndTag;
    }
    return continuation(code2);
  }
  function continuationCdataInside(code2) {
    if (code2 === 93) {
      effects.consume(code2);
      return continuationDeclarationInside;
    }
    return continuation(code2);
  }
  function continuationDeclarationInside(code2) {
    if (code2 === 62) {
      effects.consume(code2);
      return continuationClose;
    }
    if (code2 === 45 && marker === 2) {
      effects.consume(code2);
      return continuationDeclarationInside;
    }
    return continuation(code2);
  }
  function continuationClose(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("htmlFlowData");
      return continuationAfter(code2);
    }
    effects.consume(code2);
    return continuationClose;
  }
  function continuationAfter(code2) {
    effects.exit("htmlFlow");
    return ok2(code2);
  }
}
function tokenizeNonLazyContinuationStart(effects, ok2, nok) {
  const self2 = this;
  return start;
  function start(code2) {
    if (markdownLineEnding(code2)) {
      effects.enter("lineEnding");
      effects.consume(code2);
      effects.exit("lineEnding");
      return after2;
    }
    return nok(code2);
  }
  function after2(code2) {
    return self2.parser.lazy[self2.now().line] ? nok(code2) : ok2(code2);
  }
}
function tokenizeBlankLineBefore(effects, ok2, nok) {
  return start;
  function start(code2) {
    effects.enter("lineEnding");
    effects.consume(code2);
    effects.exit("lineEnding");
    return effects.attempt(blankLine, ok2, nok);
  }
}
const htmlText = {
  name: "htmlText",
  tokenize: tokenizeHtmlText
};
function tokenizeHtmlText(effects, ok2, nok) {
  const self2 = this;
  let marker;
  let index2;
  let returnState;
  return start;
  function start(code2) {
    effects.enter("htmlText");
    effects.enter("htmlTextData");
    effects.consume(code2);
    return open;
  }
  function open(code2) {
    if (code2 === 33) {
      effects.consume(code2);
      return declarationOpen;
    }
    if (code2 === 47) {
      effects.consume(code2);
      return tagCloseStart;
    }
    if (code2 === 63) {
      effects.consume(code2);
      return instruction;
    }
    if (asciiAlpha(code2)) {
      effects.consume(code2);
      return tagOpen;
    }
    return nok(code2);
  }
  function declarationOpen(code2) {
    if (code2 === 45) {
      effects.consume(code2);
      return commentOpenInside;
    }
    if (code2 === 91) {
      effects.consume(code2);
      index2 = 0;
      return cdataOpenInside;
    }
    if (asciiAlpha(code2)) {
      effects.consume(code2);
      return declaration;
    }
    return nok(code2);
  }
  function commentOpenInside(code2) {
    if (code2 === 45) {
      effects.consume(code2);
      return commentEnd;
    }
    return nok(code2);
  }
  function comment(code2) {
    if (code2 === null) {
      return nok(code2);
    }
    if (code2 === 45) {
      effects.consume(code2);
      return commentClose;
    }
    if (markdownLineEnding(code2)) {
      returnState = comment;
      return lineEndingBefore(code2);
    }
    effects.consume(code2);
    return comment;
  }
  function commentClose(code2) {
    if (code2 === 45) {
      effects.consume(code2);
      return commentEnd;
    }
    return comment(code2);
  }
  function commentEnd(code2) {
    return code2 === 62 ? end(code2) : code2 === 45 ? commentClose(code2) : comment(code2);
  }
  function cdataOpenInside(code2) {
    const value = "CDATA[";
    if (code2 === value.charCodeAt(index2++)) {
      effects.consume(code2);
      return index2 === value.length ? cdata : cdataOpenInside;
    }
    return nok(code2);
  }
  function cdata(code2) {
    if (code2 === null) {
      return nok(code2);
    }
    if (code2 === 93) {
      effects.consume(code2);
      return cdataClose;
    }
    if (markdownLineEnding(code2)) {
      returnState = cdata;
      return lineEndingBefore(code2);
    }
    effects.consume(code2);
    return cdata;
  }
  function cdataClose(code2) {
    if (code2 === 93) {
      effects.consume(code2);
      return cdataEnd;
    }
    return cdata(code2);
  }
  function cdataEnd(code2) {
    if (code2 === 62) {
      return end(code2);
    }
    if (code2 === 93) {
      effects.consume(code2);
      return cdataEnd;
    }
    return cdata(code2);
  }
  function declaration(code2) {
    if (code2 === null || code2 === 62) {
      return end(code2);
    }
    if (markdownLineEnding(code2)) {
      returnState = declaration;
      return lineEndingBefore(code2);
    }
    effects.consume(code2);
    return declaration;
  }
  function instruction(code2) {
    if (code2 === null) {
      return nok(code2);
    }
    if (code2 === 63) {
      effects.consume(code2);
      return instructionClose;
    }
    if (markdownLineEnding(code2)) {
      returnState = instruction;
      return lineEndingBefore(code2);
    }
    effects.consume(code2);
    return instruction;
  }
  function instructionClose(code2) {
    return code2 === 62 ? end(code2) : instruction(code2);
  }
  function tagCloseStart(code2) {
    if (asciiAlpha(code2)) {
      effects.consume(code2);
      return tagClose;
    }
    return nok(code2);
  }
  function tagClose(code2) {
    if (code2 === 45 || asciiAlphanumeric(code2)) {
      effects.consume(code2);
      return tagClose;
    }
    return tagCloseBetween(code2);
  }
  function tagCloseBetween(code2) {
    if (markdownLineEnding(code2)) {
      returnState = tagCloseBetween;
      return lineEndingBefore(code2);
    }
    if (markdownSpace(code2)) {
      effects.consume(code2);
      return tagCloseBetween;
    }
    return end(code2);
  }
  function tagOpen(code2) {
    if (code2 === 45 || asciiAlphanumeric(code2)) {
      effects.consume(code2);
      return tagOpen;
    }
    if (code2 === 47 || code2 === 62 || markdownLineEndingOrSpace(code2)) {
      return tagOpenBetween(code2);
    }
    return nok(code2);
  }
  function tagOpenBetween(code2) {
    if (code2 === 47) {
      effects.consume(code2);
      return end;
    }
    if (code2 === 58 || code2 === 95 || asciiAlpha(code2)) {
      effects.consume(code2);
      return tagOpenAttributeName;
    }
    if (markdownLineEnding(code2)) {
      returnState = tagOpenBetween;
      return lineEndingBefore(code2);
    }
    if (markdownSpace(code2)) {
      effects.consume(code2);
      return tagOpenBetween;
    }
    return end(code2);
  }
  function tagOpenAttributeName(code2) {
    if (code2 === 45 || code2 === 46 || code2 === 58 || code2 === 95 || asciiAlphanumeric(code2)) {
      effects.consume(code2);
      return tagOpenAttributeName;
    }
    return tagOpenAttributeNameAfter(code2);
  }
  function tagOpenAttributeNameAfter(code2) {
    if (code2 === 61) {
      effects.consume(code2);
      return tagOpenAttributeValueBefore;
    }
    if (markdownLineEnding(code2)) {
      returnState = tagOpenAttributeNameAfter;
      return lineEndingBefore(code2);
    }
    if (markdownSpace(code2)) {
      effects.consume(code2);
      return tagOpenAttributeNameAfter;
    }
    return tagOpenBetween(code2);
  }
  function tagOpenAttributeValueBefore(code2) {
    if (code2 === null || code2 === 60 || code2 === 61 || code2 === 62 || code2 === 96) {
      return nok(code2);
    }
    if (code2 === 34 || code2 === 39) {
      effects.consume(code2);
      marker = code2;
      return tagOpenAttributeValueQuoted;
    }
    if (markdownLineEnding(code2)) {
      returnState = tagOpenAttributeValueBefore;
      return lineEndingBefore(code2);
    }
    if (markdownSpace(code2)) {
      effects.consume(code2);
      return tagOpenAttributeValueBefore;
    }
    effects.consume(code2);
    return tagOpenAttributeValueUnquoted;
  }
  function tagOpenAttributeValueQuoted(code2) {
    if (code2 === marker) {
      effects.consume(code2);
      marker = void 0;
      return tagOpenAttributeValueQuotedAfter;
    }
    if (code2 === null) {
      return nok(code2);
    }
    if (markdownLineEnding(code2)) {
      returnState = tagOpenAttributeValueQuoted;
      return lineEndingBefore(code2);
    }
    effects.consume(code2);
    return tagOpenAttributeValueQuoted;
  }
  function tagOpenAttributeValueUnquoted(code2) {
    if (code2 === null || code2 === 34 || code2 === 39 || code2 === 60 || code2 === 61 || code2 === 96) {
      return nok(code2);
    }
    if (code2 === 47 || code2 === 62 || markdownLineEndingOrSpace(code2)) {
      return tagOpenBetween(code2);
    }
    effects.consume(code2);
    return tagOpenAttributeValueUnquoted;
  }
  function tagOpenAttributeValueQuotedAfter(code2) {
    if (code2 === 47 || code2 === 62 || markdownLineEndingOrSpace(code2)) {
      return tagOpenBetween(code2);
    }
    return nok(code2);
  }
  function end(code2) {
    if (code2 === 62) {
      effects.consume(code2);
      effects.exit("htmlTextData");
      effects.exit("htmlText");
      return ok2;
    }
    return nok(code2);
  }
  function lineEndingBefore(code2) {
    effects.exit("htmlTextData");
    effects.enter("lineEnding");
    effects.consume(code2);
    effects.exit("lineEnding");
    return lineEndingAfter;
  }
  function lineEndingAfter(code2) {
    return markdownSpace(code2) ? factorySpace(effects, lineEndingAfterPrefix, "linePrefix", self2.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(code2) : lineEndingAfterPrefix(code2);
  }
  function lineEndingAfterPrefix(code2) {
    effects.enter("htmlTextData");
    return returnState(code2);
  }
}
const labelEnd = {
  name: "labelEnd",
  resolveAll: resolveAllLabelEnd,
  resolveTo: resolveToLabelEnd,
  tokenize: tokenizeLabelEnd
};
const resourceConstruct = {
  tokenize: tokenizeResource
};
const referenceFullConstruct = {
  tokenize: tokenizeReferenceFull
};
const referenceCollapsedConstruct = {
  tokenize: tokenizeReferenceCollapsed
};
function resolveAllLabelEnd(events) {
  let index2 = -1;
  const newEvents = [];
  while (++index2 < events.length) {
    const token = events[index2][1];
    newEvents.push(events[index2]);
    if (token.type === "labelImage" || token.type === "labelLink" || token.type === "labelEnd") {
      const offset = token.type === "labelImage" ? 4 : 2;
      token.type = "data";
      index2 += offset;
    }
  }
  if (events.length !== newEvents.length) {
    splice$2(events, 0, events.length, newEvents);
  }
  return events;
}
function resolveToLabelEnd(events, context) {
  let index2 = events.length;
  let offset = 0;
  let token;
  let open;
  let close;
  let media;
  while (index2--) {
    token = events[index2][1];
    if (open) {
      if (token.type === "link" || token.type === "labelLink" && token._inactive) {
        break;
      }
      if (events[index2][0] === "enter" && token.type === "labelLink") {
        token._inactive = true;
      }
    } else if (close) {
      if (events[index2][0] === "enter" && (token.type === "labelImage" || token.type === "labelLink") && !token._balanced) {
        open = index2;
        if (token.type !== "labelLink") {
          offset = 2;
          break;
        }
      }
    } else if (token.type === "labelEnd") {
      close = index2;
    }
  }
  const group = {
    type: events[open][1].type === "labelLink" ? "link" : "image",
    start: {
      ...events[open][1].start
    },
    end: {
      ...events[events.length - 1][1].end
    }
  };
  const label = {
    type: "label",
    start: {
      ...events[open][1].start
    },
    end: {
      ...events[close][1].end
    }
  };
  const text2 = {
    type: "labelText",
    start: {
      ...events[open + offset + 2][1].end
    },
    end: {
      ...events[close - 2][1].start
    }
  };
  media = [["enter", group, context], ["enter", label, context]];
  media = push(media, events.slice(open + 1, open + offset + 3));
  media = push(media, [["enter", text2, context]]);
  media = push(media, resolveAll(context.parser.constructs.insideSpan.null, events.slice(open + offset + 4, close - 3), context));
  media = push(media, [["exit", text2, context], events[close - 2], events[close - 1], ["exit", label, context]]);
  media = push(media, events.slice(close + 1));
  media = push(media, [["exit", group, context]]);
  splice$2(events, open, events.length, media);
  return events;
}
function tokenizeLabelEnd(effects, ok2, nok) {
  const self2 = this;
  let index2 = self2.events.length;
  let labelStart;
  let defined;
  while (index2--) {
    if ((self2.events[index2][1].type === "labelImage" || self2.events[index2][1].type === "labelLink") && !self2.events[index2][1]._balanced) {
      labelStart = self2.events[index2][1];
      break;
    }
  }
  return start;
  function start(code2) {
    if (!labelStart) {
      return nok(code2);
    }
    if (labelStart._inactive) {
      return labelEndNok(code2);
    }
    defined = self2.parser.defined.includes(normalizeIdentifier(self2.sliceSerialize({
      start: labelStart.end,
      end: self2.now()
    })));
    effects.enter("labelEnd");
    effects.enter("labelMarker");
    effects.consume(code2);
    effects.exit("labelMarker");
    effects.exit("labelEnd");
    return after2;
  }
  function after2(code2) {
    if (code2 === 40) {
      return effects.attempt(resourceConstruct, labelEndOk, defined ? labelEndOk : labelEndNok)(code2);
    }
    if (code2 === 91) {
      return effects.attempt(referenceFullConstruct, labelEndOk, defined ? referenceNotFull : labelEndNok)(code2);
    }
    return defined ? labelEndOk(code2) : labelEndNok(code2);
  }
  function referenceNotFull(code2) {
    return effects.attempt(referenceCollapsedConstruct, labelEndOk, labelEndNok)(code2);
  }
  function labelEndOk(code2) {
    return ok2(code2);
  }
  function labelEndNok(code2) {
    labelStart._balanced = true;
    return nok(code2);
  }
}
function tokenizeResource(effects, ok2, nok) {
  return resourceStart;
  function resourceStart(code2) {
    effects.enter("resource");
    effects.enter("resourceMarker");
    effects.consume(code2);
    effects.exit("resourceMarker");
    return resourceBefore;
  }
  function resourceBefore(code2) {
    return markdownLineEndingOrSpace(code2) ? factoryWhitespace(effects, resourceOpen)(code2) : resourceOpen(code2);
  }
  function resourceOpen(code2) {
    if (code2 === 41) {
      return resourceEnd(code2);
    }
    return factoryDestination(effects, resourceDestinationAfter, resourceDestinationMissing, "resourceDestination", "resourceDestinationLiteral", "resourceDestinationLiteralMarker", "resourceDestinationRaw", "resourceDestinationString", 32)(code2);
  }
  function resourceDestinationAfter(code2) {
    return markdownLineEndingOrSpace(code2) ? factoryWhitespace(effects, resourceBetween)(code2) : resourceEnd(code2);
  }
  function resourceDestinationMissing(code2) {
    return nok(code2);
  }
  function resourceBetween(code2) {
    if (code2 === 34 || code2 === 39 || code2 === 40) {
      return factoryTitle(effects, resourceTitleAfter, nok, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(code2);
    }
    return resourceEnd(code2);
  }
  function resourceTitleAfter(code2) {
    return markdownLineEndingOrSpace(code2) ? factoryWhitespace(effects, resourceEnd)(code2) : resourceEnd(code2);
  }
  function resourceEnd(code2) {
    if (code2 === 41) {
      effects.enter("resourceMarker");
      effects.consume(code2);
      effects.exit("resourceMarker");
      effects.exit("resource");
      return ok2;
    }
    return nok(code2);
  }
}
function tokenizeReferenceFull(effects, ok2, nok) {
  const self2 = this;
  return referenceFull;
  function referenceFull(code2) {
    return factoryLabel.call(self2, effects, referenceFullAfter, referenceFullMissing, "reference", "referenceMarker", "referenceString")(code2);
  }
  function referenceFullAfter(code2) {
    return self2.parser.defined.includes(normalizeIdentifier(self2.sliceSerialize(self2.events[self2.events.length - 1][1]).slice(1, -1))) ? ok2(code2) : nok(code2);
  }
  function referenceFullMissing(code2) {
    return nok(code2);
  }
}
function tokenizeReferenceCollapsed(effects, ok2, nok) {
  return referenceCollapsedStart;
  function referenceCollapsedStart(code2) {
    effects.enter("reference");
    effects.enter("referenceMarker");
    effects.consume(code2);
    effects.exit("referenceMarker");
    return referenceCollapsedOpen;
  }
  function referenceCollapsedOpen(code2) {
    if (code2 === 93) {
      effects.enter("referenceMarker");
      effects.consume(code2);
      effects.exit("referenceMarker");
      effects.exit("reference");
      return ok2;
    }
    return nok(code2);
  }
}
const labelStartImage = {
  name: "labelStartImage",
  resolveAll: labelEnd.resolveAll,
  tokenize: tokenizeLabelStartImage
};
function tokenizeLabelStartImage(effects, ok2, nok) {
  const self2 = this;
  return start;
  function start(code2) {
    effects.enter("labelImage");
    effects.enter("labelImageMarker");
    effects.consume(code2);
    effects.exit("labelImageMarker");
    return open;
  }
  function open(code2) {
    if (code2 === 91) {
      effects.enter("labelMarker");
      effects.consume(code2);
      effects.exit("labelMarker");
      effects.exit("labelImage");
      return after2;
    }
    return nok(code2);
  }
  function after2(code2) {
    return code2 === 94 && "_hiddenFootnoteSupport" in self2.parser.constructs ? nok(code2) : ok2(code2);
  }
}
const labelStartLink = {
  name: "labelStartLink",
  resolveAll: labelEnd.resolveAll,
  tokenize: tokenizeLabelStartLink
};
function tokenizeLabelStartLink(effects, ok2, nok) {
  const self2 = this;
  return start;
  function start(code2) {
    effects.enter("labelLink");
    effects.enter("labelMarker");
    effects.consume(code2);
    effects.exit("labelMarker");
    effects.exit("labelLink");
    return after2;
  }
  function after2(code2) {
    return code2 === 94 && "_hiddenFootnoteSupport" in self2.parser.constructs ? nok(code2) : ok2(code2);
  }
}
const lineEnding = {
  name: "lineEnding",
  tokenize: tokenizeLineEnding
};
function tokenizeLineEnding(effects, ok2) {
  return start;
  function start(code2) {
    effects.enter("lineEnding");
    effects.consume(code2);
    effects.exit("lineEnding");
    return factorySpace(effects, ok2, "linePrefix");
  }
}
const thematicBreak$2 = {
  name: "thematicBreak",
  tokenize: tokenizeThematicBreak
};
function tokenizeThematicBreak(effects, ok2, nok) {
  let size2 = 0;
  let marker;
  return start;
  function start(code2) {
    effects.enter("thematicBreak");
    return before(code2);
  }
  function before(code2) {
    marker = code2;
    return atBreak(code2);
  }
  function atBreak(code2) {
    if (code2 === marker) {
      effects.enter("thematicBreakSequence");
      return sequence(code2);
    }
    if (size2 >= 3 && (code2 === null || markdownLineEnding(code2))) {
      effects.exit("thematicBreak");
      return ok2(code2);
    }
    return nok(code2);
  }
  function sequence(code2) {
    if (code2 === marker) {
      effects.consume(code2);
      size2++;
      return sequence;
    }
    effects.exit("thematicBreakSequence");
    return markdownSpace(code2) ? factorySpace(effects, atBreak, "whitespace")(code2) : atBreak(code2);
  }
}
const list$2 = {
  continuation: {
    tokenize: tokenizeListContinuation
  },
  exit: tokenizeListEnd,
  name: "list",
  tokenize: tokenizeListStart
};
const listItemPrefixWhitespaceConstruct = {
  partial: true,
  tokenize: tokenizeListItemPrefixWhitespace
};
const indentConstruct = {
  partial: true,
  tokenize: tokenizeIndent$1
};
function tokenizeListStart(effects, ok2, nok) {
  const self2 = this;
  const tail3 = self2.events[self2.events.length - 1];
  let initialSize = tail3 && tail3[1].type === "linePrefix" ? tail3[2].sliceSerialize(tail3[1], true).length : 0;
  let size2 = 0;
  return start;
  function start(code2) {
    const kind = self2.containerState.type || (code2 === 42 || code2 === 43 || code2 === 45 ? "listUnordered" : "listOrdered");
    if (kind === "listUnordered" ? !self2.containerState.marker || code2 === self2.containerState.marker : asciiDigit(code2)) {
      if (!self2.containerState.type) {
        self2.containerState.type = kind;
        effects.enter(kind, {
          _container: true
        });
      }
      if (kind === "listUnordered") {
        effects.enter("listItemPrefix");
        return code2 === 42 || code2 === 45 ? effects.check(thematicBreak$2, nok, atMarker)(code2) : atMarker(code2);
      }
      if (!self2.interrupt || code2 === 49) {
        effects.enter("listItemPrefix");
        effects.enter("listItemValue");
        return inside(code2);
      }
    }
    return nok(code2);
  }
  function inside(code2) {
    if (asciiDigit(code2) && ++size2 < 10) {
      effects.consume(code2);
      return inside;
    }
    if ((!self2.interrupt || size2 < 2) && (self2.containerState.marker ? code2 === self2.containerState.marker : code2 === 41 || code2 === 46)) {
      effects.exit("listItemValue");
      return atMarker(code2);
    }
    return nok(code2);
  }
  function atMarker(code2) {
    effects.enter("listItemMarker");
    effects.consume(code2);
    effects.exit("listItemMarker");
    self2.containerState.marker = self2.containerState.marker || code2;
    return effects.check(
      blankLine,
      // Can’t be empty when interrupting.
      self2.interrupt ? nok : onBlank,
      effects.attempt(listItemPrefixWhitespaceConstruct, endOfPrefix, otherPrefix)
    );
  }
  function onBlank(code2) {
    self2.containerState.initialBlankLine = true;
    initialSize++;
    return endOfPrefix(code2);
  }
  function otherPrefix(code2) {
    if (markdownSpace(code2)) {
      effects.enter("listItemPrefixWhitespace");
      effects.consume(code2);
      effects.exit("listItemPrefixWhitespace");
      return endOfPrefix;
    }
    return nok(code2);
  }
  function endOfPrefix(code2) {
    self2.containerState.size = initialSize + self2.sliceSerialize(effects.exit("listItemPrefix"), true).length;
    return ok2(code2);
  }
}
function tokenizeListContinuation(effects, ok2, nok) {
  const self2 = this;
  self2.containerState._closeFlow = void 0;
  return effects.check(blankLine, onBlank, notBlank);
  function onBlank(code2) {
    self2.containerState.furtherBlankLines = self2.containerState.furtherBlankLines || self2.containerState.initialBlankLine;
    return factorySpace(effects, ok2, "listItemIndent", self2.containerState.size + 1)(code2);
  }
  function notBlank(code2) {
    if (self2.containerState.furtherBlankLines || !markdownSpace(code2)) {
      self2.containerState.furtherBlankLines = void 0;
      self2.containerState.initialBlankLine = void 0;
      return notInCurrentItem(code2);
    }
    self2.containerState.furtherBlankLines = void 0;
    self2.containerState.initialBlankLine = void 0;
    return effects.attempt(indentConstruct, ok2, notInCurrentItem)(code2);
  }
  function notInCurrentItem(code2) {
    self2.containerState._closeFlow = true;
    self2.interrupt = void 0;
    return factorySpace(effects, effects.attempt(list$2, ok2, nok), "linePrefix", self2.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(code2);
  }
}
function tokenizeIndent$1(effects, ok2, nok) {
  const self2 = this;
  return factorySpace(effects, afterPrefix, "listItemIndent", self2.containerState.size + 1);
  function afterPrefix(code2) {
    const tail3 = self2.events[self2.events.length - 1];
    return tail3 && tail3[1].type === "listItemIndent" && tail3[2].sliceSerialize(tail3[1], true).length === self2.containerState.size ? ok2(code2) : nok(code2);
  }
}
function tokenizeListEnd(effects) {
  effects.exit(this.containerState.type);
}
function tokenizeListItemPrefixWhitespace(effects, ok2, nok) {
  const self2 = this;
  return factorySpace(effects, afterPrefix, "listItemPrefixWhitespace", self2.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4 + 1);
  function afterPrefix(code2) {
    const tail3 = self2.events[self2.events.length - 1];
    return !markdownSpace(code2) && tail3 && tail3[1].type === "listItemPrefixWhitespace" ? ok2(code2) : nok(code2);
  }
}
const setextUnderline = {
  name: "setextUnderline",
  resolveTo: resolveToSetextUnderline,
  tokenize: tokenizeSetextUnderline
};
function resolveToSetextUnderline(events, context) {
  let index2 = events.length;
  let content2;
  let text2;
  let definition2;
  while (index2--) {
    if (events[index2][0] === "enter") {
      if (events[index2][1].type === "content") {
        content2 = index2;
        break;
      }
      if (events[index2][1].type === "paragraph") {
        text2 = index2;
      }
    } else {
      if (events[index2][1].type === "content") {
        events.splice(index2, 1);
      }
      if (!definition2 && events[index2][1].type === "definition") {
        definition2 = index2;
      }
    }
  }
  const heading2 = {
    type: "setextHeading",
    start: {
      ...events[content2][1].start
    },
    end: {
      ...events[events.length - 1][1].end
    }
  };
  events[text2][1].type = "setextHeadingText";
  if (definition2) {
    events.splice(text2, 0, ["enter", heading2, context]);
    events.splice(definition2 + 1, 0, ["exit", events[content2][1], context]);
    events[content2][1].end = {
      ...events[definition2][1].end
    };
  } else {
    events[content2][1] = heading2;
  }
  events.push(["exit", heading2, context]);
  return events;
}
function tokenizeSetextUnderline(effects, ok2, nok) {
  const self2 = this;
  let marker;
  return start;
  function start(code2) {
    let index2 = self2.events.length;
    let paragraph2;
    while (index2--) {
      if (self2.events[index2][1].type !== "lineEnding" && self2.events[index2][1].type !== "linePrefix" && self2.events[index2][1].type !== "content") {
        paragraph2 = self2.events[index2][1].type === "paragraph";
        break;
      }
    }
    if (!self2.parser.lazy[self2.now().line] && (self2.interrupt || paragraph2)) {
      effects.enter("setextHeadingLine");
      marker = code2;
      return before(code2);
    }
    return nok(code2);
  }
  function before(code2) {
    effects.enter("setextHeadingLineSequence");
    return inside(code2);
  }
  function inside(code2) {
    if (code2 === marker) {
      effects.consume(code2);
      return inside;
    }
    effects.exit("setextHeadingLineSequence");
    return markdownSpace(code2) ? factorySpace(effects, after2, "lineSuffix")(code2) : after2(code2);
  }
  function after2(code2) {
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("setextHeadingLine");
      return ok2(code2);
    }
    return nok(code2);
  }
}
const flow$1 = {
  tokenize: initializeFlow
};
function initializeFlow(effects) {
  const self2 = this;
  const initial = effects.attempt(
    // Try to parse a blank line.
    blankLine,
    atBlankEnding,
    // Try to parse initial flow (essentially, only code).
    effects.attempt(this.parser.constructs.flowInitial, afterConstruct, factorySpace(effects, effects.attempt(this.parser.constructs.flow, afterConstruct, effects.attempt(content, afterConstruct)), "linePrefix"))
  );
  return initial;
  function atBlankEnding(code2) {
    if (code2 === null) {
      effects.consume(code2);
      return;
    }
    effects.enter("lineEndingBlank");
    effects.consume(code2);
    effects.exit("lineEndingBlank");
    self2.currentConstruct = void 0;
    return initial;
  }
  function afterConstruct(code2) {
    if (code2 === null) {
      effects.consume(code2);
      return;
    }
    effects.enter("lineEnding");
    effects.consume(code2);
    effects.exit("lineEnding");
    self2.currentConstruct = void 0;
    return initial;
  }
}
const resolver = {
  resolveAll: createResolver()
};
const string$2 = initializeFactory("string");
const text$5 = initializeFactory("text");
function initializeFactory(field) {
  return {
    resolveAll: createResolver(field === "text" ? resolveAllLineSuffixes : void 0),
    tokenize: initializeText
  };
  function initializeText(effects) {
    const self2 = this;
    const constructs2 = this.parser.constructs[field];
    const text2 = effects.attempt(constructs2, start, notText);
    return start;
    function start(code2) {
      return atBreak(code2) ? text2(code2) : notText(code2);
    }
    function notText(code2) {
      if (code2 === null) {
        effects.consume(code2);
        return;
      }
      effects.enter("data");
      effects.consume(code2);
      return data;
    }
    function data(code2) {
      if (atBreak(code2)) {
        effects.exit("data");
        return text2(code2);
      }
      effects.consume(code2);
      return data;
    }
    function atBreak(code2) {
      if (code2 === null) {
        return true;
      }
      const list2 = constructs2[code2];
      let index2 = -1;
      if (list2) {
        while (++index2 < list2.length) {
          const item = list2[index2];
          if (!item.previous || item.previous.call(self2, self2.previous)) {
            return true;
          }
        }
      }
      return false;
    }
  }
}
function createResolver(extraResolver) {
  return resolveAllText;
  function resolveAllText(events, context) {
    let index2 = -1;
    let enter;
    while (++index2 <= events.length) {
      if (enter === void 0) {
        if (events[index2] && events[index2][1].type === "data") {
          enter = index2;
          index2++;
        }
      } else if (!events[index2] || events[index2][1].type !== "data") {
        if (index2 !== enter + 2) {
          events[enter][1].end = events[index2 - 1][1].end;
          events.splice(enter + 2, index2 - enter - 2);
          index2 = enter + 2;
        }
        enter = void 0;
      }
    }
    return extraResolver ? extraResolver(events, context) : events;
  }
}
function resolveAllLineSuffixes(events, context) {
  let eventIndex = 0;
  while (++eventIndex <= events.length) {
    if ((eventIndex === events.length || events[eventIndex][1].type === "lineEnding") && events[eventIndex - 1][1].type === "data") {
      const data = events[eventIndex - 1][1];
      const chunks = context.sliceStream(data);
      let index2 = chunks.length;
      let bufferIndex = -1;
      let size2 = 0;
      let tabs;
      while (index2--) {
        const chunk = chunks[index2];
        if (typeof chunk === "string") {
          bufferIndex = chunk.length;
          while (chunk.charCodeAt(bufferIndex - 1) === 32) {
            size2++;
            bufferIndex--;
          }
          if (bufferIndex) break;
          bufferIndex = -1;
        } else if (chunk === -2) {
          tabs = true;
          size2++;
        } else if (chunk === -1) ;
        else {
          index2++;
          break;
        }
      }
      if (context._contentTypeTextTrailing && eventIndex === events.length) {
        size2 = 0;
      }
      if (size2) {
        const token = {
          type: eventIndex === events.length || tabs || size2 < 2 ? "lineSuffix" : "hardBreakTrailing",
          start: {
            _bufferIndex: index2 ? bufferIndex : data.start._bufferIndex + bufferIndex,
            _index: data.start._index + index2,
            line: data.end.line,
            column: data.end.column - size2,
            offset: data.end.offset - size2
          },
          end: {
            ...data.end
          }
        };
        data.end = {
          ...token.start
        };
        if (data.start.offset === data.end.offset) {
          Object.assign(data, token);
        } else {
          events.splice(eventIndex, 0, ["enter", token, context], ["exit", token, context]);
          eventIndex += 2;
        }
      }
      eventIndex++;
    }
  }
  return events;
}
const document$1 = {
  [42]: list$2,
  [43]: list$2,
  [45]: list$2,
  [48]: list$2,
  [49]: list$2,
  [50]: list$2,
  [51]: list$2,
  [52]: list$2,
  [53]: list$2,
  [54]: list$2,
  [55]: list$2,
  [56]: list$2,
  [57]: list$2,
  [62]: blockQuote
};
const contentInitial = {
  [91]: definition$1
};
const flowInitial = {
  [-2]: codeIndented,
  [-1]: codeIndented,
  [32]: codeIndented
};
const flow = {
  [35]: headingAtx,
  [42]: thematicBreak$2,
  [45]: [setextUnderline, thematicBreak$2],
  [60]: htmlFlow,
  [61]: setextUnderline,
  [95]: thematicBreak$2,
  [96]: codeFenced,
  [126]: codeFenced
};
const string$1 = {
  [38]: characterReference,
  [92]: characterEscape
};
const text$4 = {
  [-5]: lineEnding,
  [-4]: lineEnding,
  [-3]: lineEnding,
  [33]: labelStartImage,
  [38]: characterReference,
  [42]: attention,
  [60]: [autolink, htmlText],
  [91]: labelStartLink,
  [92]: [hardBreakEscape, characterEscape],
  [93]: labelEnd,
  [95]: attention,
  [96]: codeText
};
const insideSpan = {
  null: [attention, resolver]
};
const attentionMarkers = {
  null: [42, 95]
};
const disable = {
  null: []
};
const defaultConstructs = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  attentionMarkers,
  contentInitial,
  disable,
  document: document$1,
  flow,
  flowInitial,
  insideSpan,
  string: string$1,
  text: text$4
}, Symbol.toStringTag, { value: "Module" }));
function createTokenizer(parser2, initialize2, from) {
  let point2 = {
    _bufferIndex: -1,
    _index: 0,
    line: from && from.line || 1,
    column: from && from.column || 1,
    offset: from && from.offset || 0
  };
  const columnStart = {};
  const resolveAllConstructs = [];
  let chunks = [];
  let stack = [];
  const effects = {
    attempt: constructFactory(onsuccessfulconstruct),
    check: constructFactory(onsuccessfulcheck),
    consume,
    enter,
    exit: exit2,
    interrupt: constructFactory(onsuccessfulcheck, {
      interrupt: true
    })
  };
  const context = {
    code: null,
    containerState: {},
    defineSkip,
    events: [],
    now,
    parser: parser2,
    previous: null,
    sliceSerialize,
    sliceStream,
    write
  };
  let state = initialize2.tokenize.call(context, effects);
  if (initialize2.resolveAll) {
    resolveAllConstructs.push(initialize2);
  }
  return context;
  function write(slice) {
    chunks = push(chunks, slice);
    main();
    if (chunks[chunks.length - 1] !== null) {
      return [];
    }
    addResult(initialize2, 0);
    context.events = resolveAll(resolveAllConstructs, context.events, context);
    return context.events;
  }
  function sliceSerialize(token, expandTabs) {
    return serializeChunks(sliceStream(token), expandTabs);
  }
  function sliceStream(token) {
    return sliceChunks(chunks, token);
  }
  function now() {
    const {
      _bufferIndex,
      _index,
      line,
      column,
      offset
    } = point2;
    return {
      _bufferIndex,
      _index,
      line,
      column,
      offset
    };
  }
  function defineSkip(value) {
    columnStart[value.line] = value.column;
    accountForPotentialSkip();
  }
  function main() {
    let chunkIndex;
    while (point2._index < chunks.length) {
      const chunk = chunks[point2._index];
      if (typeof chunk === "string") {
        chunkIndex = point2._index;
        if (point2._bufferIndex < 0) {
          point2._bufferIndex = 0;
        }
        while (point2._index === chunkIndex && point2._bufferIndex < chunk.length) {
          go(chunk.charCodeAt(point2._bufferIndex));
        }
      } else {
        go(chunk);
      }
    }
  }
  function go(code2) {
    state = state(code2);
  }
  function consume(code2) {
    if (markdownLineEnding(code2)) {
      point2.line++;
      point2.column = 1;
      point2.offset += code2 === -3 ? 2 : 1;
      accountForPotentialSkip();
    } else if (code2 !== -1) {
      point2.column++;
      point2.offset++;
    }
    if (point2._bufferIndex < 0) {
      point2._index++;
    } else {
      point2._bufferIndex++;
      if (point2._bufferIndex === // Points w/ non-negative `_bufferIndex` reference
      // strings.
      /** @type {string} */
      chunks[point2._index].length) {
        point2._bufferIndex = -1;
        point2._index++;
      }
    }
    context.previous = code2;
  }
  function enter(type, fields) {
    const token = fields || {};
    token.type = type;
    token.start = now();
    context.events.push(["enter", token, context]);
    stack.push(token);
    return token;
  }
  function exit2(type) {
    const token = stack.pop();
    token.end = now();
    context.events.push(["exit", token, context]);
    return token;
  }
  function onsuccessfulconstruct(construct2, info) {
    addResult(construct2, info.from);
  }
  function onsuccessfulcheck(_2, info) {
    info.restore();
  }
  function constructFactory(onreturn, fields) {
    return hook;
    function hook(constructs2, returnState, bogusState) {
      let listOfConstructs;
      let constructIndex;
      let currentConstruct;
      let info;
      return Array.isArray(constructs2) ? (
        /* c8 ignore next 1 */
        handleListOfConstructs(constructs2)
      ) : "tokenize" in constructs2 ? (
        // Looks like a construct.
        handleListOfConstructs([
          /** @type {Construct} */
          constructs2
        ])
      ) : handleMapOfConstructs(constructs2);
      function handleMapOfConstructs(map2) {
        return start;
        function start(code2) {
          const left = code2 !== null && map2[code2];
          const all2 = code2 !== null && map2.null;
          const list2 = [
            // To do: add more extension tests.
            /* c8 ignore next 2 */
            ...Array.isArray(left) ? left : left ? [left] : [],
            ...Array.isArray(all2) ? all2 : all2 ? [all2] : []
          ];
          return handleListOfConstructs(list2)(code2);
        }
      }
      function handleListOfConstructs(list2) {
        listOfConstructs = list2;
        constructIndex = 0;
        if (list2.length === 0) {
          return bogusState;
        }
        return handleConstruct(list2[constructIndex]);
      }
      function handleConstruct(construct2) {
        return start;
        function start(code2) {
          info = store();
          currentConstruct = construct2;
          if (!construct2.partial) {
            context.currentConstruct = construct2;
          }
          if (construct2.name && context.parser.constructs.disable.null.includes(construct2.name)) {
            return nok();
          }
          return construct2.tokenize.call(
            // If we do have fields, create an object w/ `context` as its
            // prototype.
            // This allows a “live binding”, which is needed for `interrupt`.
            fields ? Object.assign(Object.create(context), fields) : context,
            effects,
            ok2,
            nok
          )(code2);
        }
      }
      function ok2(code2) {
        onreturn(currentConstruct, info);
        return returnState;
      }
      function nok(code2) {
        info.restore();
        if (++constructIndex < listOfConstructs.length) {
          return handleConstruct(listOfConstructs[constructIndex]);
        }
        return bogusState;
      }
    }
  }
  function addResult(construct2, from2) {
    if (construct2.resolveAll && !resolveAllConstructs.includes(construct2)) {
      resolveAllConstructs.push(construct2);
    }
    if (construct2.resolve) {
      splice$2(context.events, from2, context.events.length - from2, construct2.resolve(context.events.slice(from2), context));
    }
    if (construct2.resolveTo) {
      context.events = construct2.resolveTo(context.events, context);
    }
  }
  function store() {
    const startPoint = now();
    const startPrevious = context.previous;
    const startCurrentConstruct = context.currentConstruct;
    const startEventsIndex = context.events.length;
    const startStack = Array.from(stack);
    return {
      from: startEventsIndex,
      restore
    };
    function restore() {
      point2 = startPoint;
      context.previous = startPrevious;
      context.currentConstruct = startCurrentConstruct;
      context.events.length = startEventsIndex;
      stack = startStack;
      accountForPotentialSkip();
    }
  }
  function accountForPotentialSkip() {
    if (point2.line in columnStart && point2.column < 2) {
      point2.column = columnStart[point2.line];
      point2.offset += columnStart[point2.line] - 1;
    }
  }
}
function sliceChunks(chunks, token) {
  const startIndex = token.start._index;
  const startBufferIndex = token.start._bufferIndex;
  const endIndex = token.end._index;
  const endBufferIndex = token.end._bufferIndex;
  let view;
  if (startIndex === endIndex) {
    view = [chunks[startIndex].slice(startBufferIndex, endBufferIndex)];
  } else {
    view = chunks.slice(startIndex, endIndex);
    if (startBufferIndex > -1) {
      const head = view[0];
      if (typeof head === "string") {
        view[0] = head.slice(startBufferIndex);
      } else {
        view.shift();
      }
    }
    if (endBufferIndex > 0) {
      view.push(chunks[endIndex].slice(0, endBufferIndex));
    }
  }
  return view;
}
function serializeChunks(chunks, expandTabs) {
  let index2 = -1;
  const result = [];
  let atTab;
  while (++index2 < chunks.length) {
    const chunk = chunks[index2];
    let value;
    if (typeof chunk === "string") {
      value = chunk;
    } else switch (chunk) {
      case -5: {
        value = "\r";
        break;
      }
      case -4: {
        value = "\n";
        break;
      }
      case -3: {
        value = "\r\n";
        break;
      }
      case -2: {
        value = expandTabs ? " " : "	";
        break;
      }
      case -1: {
        if (!expandTabs && atTab) continue;
        value = " ";
        break;
      }
      default: {
        value = String.fromCharCode(chunk);
      }
    }
    atTab = chunk === -2;
    result.push(value);
  }
  return result.join("");
}
function parse$3(options) {
  const settings = options || {};
  const constructs2 = (
    /** @type {FullNormalizedExtension} */
    combineExtensions([defaultConstructs, ...settings.extensions || []])
  );
  const parser2 = {
    constructs: constructs2,
    content: create2(content$1),
    defined: [],
    document: create2(document$2),
    flow: create2(flow$1),
    lazy: {},
    string: create2(string$2),
    text: create2(text$5)
  };
  return parser2;
  function create2(initial) {
    return creator;
    function creator(from) {
      return createTokenizer(parser2, initial, from);
    }
  }
}
function postprocess(events) {
  while (!subtokenize(events)) {
  }
  return events;
}
const search$1 = /[\0\t\n\r]/g;
function preprocess() {
  let column = 1;
  let buffer = "";
  let start = true;
  let atCarriageReturn;
  return preprocessor;
  function preprocessor(value, encoding, end) {
    const chunks = [];
    let match2;
    let next;
    let startPosition;
    let endPosition;
    let code2;
    value = buffer + (typeof value === "string" ? value.toString() : new TextDecoder(encoding || void 0).decode(value));
    startPosition = 0;
    buffer = "";
    if (start) {
      if (value.charCodeAt(0) === 65279) {
        startPosition++;
      }
      start = void 0;
    }
    while (startPosition < value.length) {
      search$1.lastIndex = startPosition;
      match2 = search$1.exec(value);
      endPosition = match2 && match2.index !== void 0 ? match2.index : value.length;
      code2 = value.charCodeAt(endPosition);
      if (!match2) {
        buffer = value.slice(startPosition);
        break;
      }
      if (code2 === 10 && startPosition === endPosition && atCarriageReturn) {
        chunks.push(-3);
        atCarriageReturn = void 0;
      } else {
        if (atCarriageReturn) {
          chunks.push(-5);
          atCarriageReturn = void 0;
        }
        if (startPosition < endPosition) {
          chunks.push(value.slice(startPosition, endPosition));
          column += endPosition - startPosition;
        }
        switch (code2) {
          case 0: {
            chunks.push(65533);
            column++;
            break;
          }
          case 9: {
            next = Math.ceil(column / 4) * 4;
            chunks.push(-2);
            while (column++ < next) chunks.push(-1);
            break;
          }
          case 10: {
            chunks.push(-4);
            column = 1;
            break;
          }
          default: {
            atCarriageReturn = true;
            column = 1;
          }
        }
      }
      startPosition = endPosition + 1;
    }
    if (end) {
      if (atCarriageReturn) chunks.push(-5);
      if (buffer) chunks.push(buffer);
      chunks.push(null);
    }
    return chunks;
  }
}
const characterEscapeOrReference = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
function decodeString(value) {
  return value.replace(characterEscapeOrReference, decode);
}
function decode($0, $1, $2) {
  if ($1) {
    return $1;
  }
  const head = $2.charCodeAt(0);
  if (head === 35) {
    const head2 = $2.charCodeAt(1);
    const hex = head2 === 120 || head2 === 88;
    return decodeNumericCharacterReference($2.slice(hex ? 2 : 1), hex ? 16 : 10);
  }
  return decodeNamedCharacterReference($2) || $0;
}
const own$2 = {}.hasOwnProperty;
function fromMarkdown(value, encoding, options) {
  if (encoding && typeof encoding === "object") {
    options = encoding;
    encoding = void 0;
  }
  return compiler(options)(postprocess(parse$3(options).document().write(preprocess()(value, encoding, true))));
}
function compiler(options) {
  const config2 = {
    transforms: [],
    canContainEols: ["emphasis", "fragment", "heading", "paragraph", "strong"],
    enter: {
      autolink: opener(link2),
      autolinkProtocol: onenterdata,
      autolinkEmail: onenterdata,
      atxHeading: opener(heading2),
      blockQuote: opener(blockQuote2),
      characterEscape: onenterdata,
      characterReference: onenterdata,
      codeFenced: opener(codeFlow),
      codeFencedFenceInfo: buffer,
      codeFencedFenceMeta: buffer,
      codeIndented: opener(codeFlow, buffer),
      codeText: opener(codeText2, buffer),
      codeTextData: onenterdata,
      data: onenterdata,
      codeFlowValue: onenterdata,
      definition: opener(definition2),
      definitionDestinationString: buffer,
      definitionLabelString: buffer,
      definitionTitleString: buffer,
      emphasis: opener(emphasis2),
      hardBreakEscape: opener(hardBreak2),
      hardBreakTrailing: opener(hardBreak2),
      htmlFlow: opener(html2, buffer),
      htmlFlowData: onenterdata,
      htmlText: opener(html2, buffer),
      htmlTextData: onenterdata,
      image: opener(image2),
      label: buffer,
      link: opener(link2),
      listItem: opener(listItem2),
      listItemValue: onenterlistitemvalue,
      listOrdered: opener(list2, onenterlistordered),
      listUnordered: opener(list2),
      paragraph: opener(paragraph2),
      reference: onenterreference,
      referenceString: buffer,
      resourceDestinationString: buffer,
      resourceTitleString: buffer,
      setextHeading: opener(heading2),
      strong: opener(strong2),
      thematicBreak: opener(thematicBreak2)
    },
    exit: {
      atxHeading: closer(),
      atxHeadingSequence: onexitatxheadingsequence,
      autolink: closer(),
      autolinkEmail: onexitautolinkemail,
      autolinkProtocol: onexitautolinkprotocol,
      blockQuote: closer(),
      characterEscapeValue: onexitdata,
      characterReferenceMarkerHexadecimal: onexitcharacterreferencemarker,
      characterReferenceMarkerNumeric: onexitcharacterreferencemarker,
      characterReferenceValue: onexitcharacterreferencevalue,
      characterReference: onexitcharacterreference,
      codeFenced: closer(onexitcodefenced),
      codeFencedFence: onexitcodefencedfence,
      codeFencedFenceInfo: onexitcodefencedfenceinfo,
      codeFencedFenceMeta: onexitcodefencedfencemeta,
      codeFlowValue: onexitdata,
      codeIndented: closer(onexitcodeindented),
      codeText: closer(onexitcodetext),
      codeTextData: onexitdata,
      data: onexitdata,
      definition: closer(),
      definitionDestinationString: onexitdefinitiondestinationstring,
      definitionLabelString: onexitdefinitionlabelstring,
      definitionTitleString: onexitdefinitiontitlestring,
      emphasis: closer(),
      hardBreakEscape: closer(onexithardbreak),
      hardBreakTrailing: closer(onexithardbreak),
      htmlFlow: closer(onexithtmlflow),
      htmlFlowData: onexitdata,
      htmlText: closer(onexithtmltext),
      htmlTextData: onexitdata,
      image: closer(onexitimage),
      label: onexitlabel,
      labelText: onexitlabeltext,
      lineEnding: onexitlineending,
      link: closer(onexitlink),
      listItem: closer(),
      listOrdered: closer(),
      listUnordered: closer(),
      paragraph: closer(),
      referenceString: onexitreferencestring,
      resourceDestinationString: onexitresourcedestinationstring,
      resourceTitleString: onexitresourcetitlestring,
      resource: onexitresource,
      setextHeading: closer(onexitsetextheading),
      setextHeadingLineSequence: onexitsetextheadinglinesequence,
      setextHeadingText: onexitsetextheadingtext,
      strong: closer(),
      thematicBreak: closer()
    }
  };
  configure(config2, (options || {}).mdastExtensions || []);
  const data = {};
  return compile2;
  function compile2(events) {
    let tree = {
      type: "root",
      children: []
    };
    const context = {
      stack: [tree],
      tokenStack: [],
      config: config2,
      enter,
      exit: exit2,
      buffer,
      resume,
      data
    };
    const listStack = [];
    let index2 = -1;
    while (++index2 < events.length) {
      if (events[index2][1].type === "listOrdered" || events[index2][1].type === "listUnordered") {
        if (events[index2][0] === "enter") {
          listStack.push(index2);
        } else {
          const tail3 = listStack.pop();
          index2 = prepareList(events, tail3, index2);
        }
      }
    }
    index2 = -1;
    while (++index2 < events.length) {
      const handler = config2[events[index2][0]];
      if (own$2.call(handler, events[index2][1].type)) {
        handler[events[index2][1].type].call(Object.assign({
          sliceSerialize: events[index2][2].sliceSerialize
        }, context), events[index2][1]);
      }
    }
    if (context.tokenStack.length > 0) {
      const tail3 = context.tokenStack[context.tokenStack.length - 1];
      const handler = tail3[1] || defaultOnError;
      handler.call(context, void 0, tail3[0]);
    }
    tree.position = {
      start: point(events.length > 0 ? events[0][1].start : {
        line: 1,
        column: 1,
        offset: 0
      }),
      end: point(events.length > 0 ? events[events.length - 2][1].end : {
        line: 1,
        column: 1,
        offset: 0
      })
    };
    index2 = -1;
    while (++index2 < config2.transforms.length) {
      tree = config2.transforms[index2](tree) || tree;
    }
    return tree;
  }
  function prepareList(events, start, length) {
    let index2 = start - 1;
    let containerBalance = -1;
    let listSpread = false;
    let listItem3;
    let lineIndex;
    let firstBlankLineIndex;
    let atMarker;
    while (++index2 <= length) {
      const event = events[index2];
      switch (event[1].type) {
        case "listUnordered":
        case "listOrdered":
        case "blockQuote": {
          if (event[0] === "enter") {
            containerBalance++;
          } else {
            containerBalance--;
          }
          atMarker = void 0;
          break;
        }
        case "lineEndingBlank": {
          if (event[0] === "enter") {
            if (listItem3 && !atMarker && !containerBalance && !firstBlankLineIndex) {
              firstBlankLineIndex = index2;
            }
            atMarker = void 0;
          }
          break;
        }
        case "linePrefix":
        case "listItemValue":
        case "listItemMarker":
        case "listItemPrefix":
        case "listItemPrefixWhitespace": {
          break;
        }
        default: {
          atMarker = void 0;
        }
      }
      if (!containerBalance && event[0] === "enter" && event[1].type === "listItemPrefix" || containerBalance === -1 && event[0] === "exit" && (event[1].type === "listUnordered" || event[1].type === "listOrdered")) {
        if (listItem3) {
          let tailIndex = index2;
          lineIndex = void 0;
          while (tailIndex--) {
            const tailEvent = events[tailIndex];
            if (tailEvent[1].type === "lineEnding" || tailEvent[1].type === "lineEndingBlank") {
              if (tailEvent[0] === "exit") continue;
              if (lineIndex) {
                events[lineIndex][1].type = "lineEndingBlank";
                listSpread = true;
              }
              tailEvent[1].type = "lineEnding";
              lineIndex = tailIndex;
            } else if (tailEvent[1].type === "linePrefix" || tailEvent[1].type === "blockQuotePrefix" || tailEvent[1].type === "blockQuotePrefixWhitespace" || tailEvent[1].type === "blockQuoteMarker" || tailEvent[1].type === "listItemIndent") ;
            else {
              break;
            }
          }
          if (firstBlankLineIndex && (!lineIndex || firstBlankLineIndex < lineIndex)) {
            listItem3._spread = true;
          }
          listItem3.end = Object.assign({}, lineIndex ? events[lineIndex][1].start : event[1].end);
          events.splice(lineIndex || index2, 0, ["exit", listItem3, event[2]]);
          index2++;
          length++;
        }
        if (event[1].type === "listItemPrefix") {
          const item = {
            type: "listItem",
            _spread: false,
            start: Object.assign({}, event[1].start),
            // @ts-expect-error: we’ll add `end` in a second.
            end: void 0
          };
          listItem3 = item;
          events.splice(index2, 0, ["enter", item, event[2]]);
          index2++;
          length++;
          firstBlankLineIndex = void 0;
          atMarker = true;
        }
      }
    }
    events[start][1]._spread = listSpread;
    return length;
  }
  function opener(create2, and) {
    return open;
    function open(token) {
      enter.call(this, create2(token), token);
      if (and) and.call(this, token);
    }
  }
  function buffer() {
    this.stack.push({
      type: "fragment",
      children: []
    });
  }
  function enter(node2, token, errorHandler2) {
    const parent = this.stack[this.stack.length - 1];
    const siblings = parent.children;
    siblings.push(node2);
    this.stack.push(node2);
    this.tokenStack.push([token, errorHandler2 || void 0]);
    node2.position = {
      start: point(token.start),
      // @ts-expect-error: `end` will be patched later.
      end: void 0
    };
  }
  function closer(and) {
    return close;
    function close(token) {
      if (and) and.call(this, token);
      exit2.call(this, token);
    }
  }
  function exit2(token, onExitError) {
    const node2 = this.stack.pop();
    const open = this.tokenStack.pop();
    if (!open) {
      throw new Error("Cannot close `" + token.type + "` (" + stringifyPosition({
        start: token.start,
        end: token.end
      }) + "): it’s not open");
    } else if (open[0].type !== token.type) {
      if (onExitError) {
        onExitError.call(this, token, open[0]);
      } else {
        const handler = open[1] || defaultOnError;
        handler.call(this, token, open[0]);
      }
    }
    node2.position.end = point(token.end);
  }
  function resume() {
    return toString$1(this.stack.pop());
  }
  function onenterlistordered() {
    this.data.expectingFirstListItemValue = true;
  }
  function onenterlistitemvalue(token) {
    if (this.data.expectingFirstListItemValue) {
      const ancestor = this.stack[this.stack.length - 2];
      ancestor.start = Number.parseInt(this.sliceSerialize(token), 10);
      this.data.expectingFirstListItemValue = void 0;
    }
  }
  function onexitcodefencedfenceinfo() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.lang = data2;
  }
  function onexitcodefencedfencemeta() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.meta = data2;
  }
  function onexitcodefencedfence() {
    if (this.data.flowCodeInside) return;
    this.buffer();
    this.data.flowCodeInside = true;
  }
  function onexitcodefenced() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.value = data2.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, "");
    this.data.flowCodeInside = void 0;
  }
  function onexitcodeindented() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.value = data2.replace(/(\r?\n|\r)$/g, "");
  }
  function onexitdefinitionlabelstring(token) {
    const label = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.label = label;
    node2.identifier = normalizeIdentifier(this.sliceSerialize(token)).toLowerCase();
  }
  function onexitdefinitiontitlestring() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.title = data2;
  }
  function onexitdefinitiondestinationstring() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.url = data2;
  }
  function onexitatxheadingsequence(token) {
    const node2 = this.stack[this.stack.length - 1];
    if (!node2.depth) {
      const depth = this.sliceSerialize(token).length;
      node2.depth = depth;
    }
  }
  function onexitsetextheadingtext() {
    this.data.setextHeadingSlurpLineEnding = true;
  }
  function onexitsetextheadinglinesequence(token) {
    const node2 = this.stack[this.stack.length - 1];
    node2.depth = this.sliceSerialize(token).codePointAt(0) === 61 ? 1 : 2;
  }
  function onexitsetextheading() {
    this.data.setextHeadingSlurpLineEnding = void 0;
  }
  function onenterdata(token) {
    const node2 = this.stack[this.stack.length - 1];
    const siblings = node2.children;
    let tail3 = siblings[siblings.length - 1];
    if (!tail3 || tail3.type !== "text") {
      tail3 = text2();
      tail3.position = {
        start: point(token.start),
        // @ts-expect-error: we’ll add `end` later.
        end: void 0
      };
      siblings.push(tail3);
    }
    this.stack.push(tail3);
  }
  function onexitdata(token) {
    const tail3 = this.stack.pop();
    tail3.value += this.sliceSerialize(token);
    tail3.position.end = point(token.end);
  }
  function onexitlineending(token) {
    const context = this.stack[this.stack.length - 1];
    if (this.data.atHardBreak) {
      const tail3 = context.children[context.children.length - 1];
      tail3.position.end = point(token.end);
      this.data.atHardBreak = void 0;
      return;
    }
    if (!this.data.setextHeadingSlurpLineEnding && config2.canContainEols.includes(context.type)) {
      onenterdata.call(this, token);
      onexitdata.call(this, token);
    }
  }
  function onexithardbreak() {
    this.data.atHardBreak = true;
  }
  function onexithtmlflow() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.value = data2;
  }
  function onexithtmltext() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.value = data2;
  }
  function onexitcodetext() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.value = data2;
  }
  function onexitlink() {
    const node2 = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const referenceType = this.data.referenceType || "shortcut";
      node2.type += "Reference";
      node2.referenceType = referenceType;
      delete node2.url;
      delete node2.title;
    } else {
      delete node2.identifier;
      delete node2.label;
    }
    this.data.referenceType = void 0;
  }
  function onexitimage() {
    const node2 = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const referenceType = this.data.referenceType || "shortcut";
      node2.type += "Reference";
      node2.referenceType = referenceType;
      delete node2.url;
      delete node2.title;
    } else {
      delete node2.identifier;
      delete node2.label;
    }
    this.data.referenceType = void 0;
  }
  function onexitlabeltext(token) {
    const string2 = this.sliceSerialize(token);
    const ancestor = this.stack[this.stack.length - 2];
    ancestor.label = decodeString(string2);
    ancestor.identifier = normalizeIdentifier(string2).toLowerCase();
  }
  function onexitlabel() {
    const fragment = this.stack[this.stack.length - 1];
    const value = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    this.data.inReference = true;
    if (node2.type === "link") {
      const children = fragment.children;
      node2.children = children;
    } else {
      node2.alt = value;
    }
  }
  function onexitresourcedestinationstring() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.url = data2;
  }
  function onexitresourcetitlestring() {
    const data2 = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.title = data2;
  }
  function onexitresource() {
    this.data.inReference = void 0;
  }
  function onenterreference() {
    this.data.referenceType = "collapsed";
  }
  function onexitreferencestring(token) {
    const label = this.resume();
    const node2 = this.stack[this.stack.length - 1];
    node2.label = label;
    node2.identifier = normalizeIdentifier(this.sliceSerialize(token)).toLowerCase();
    this.data.referenceType = "full";
  }
  function onexitcharacterreferencemarker(token) {
    this.data.characterReferenceType = token.type;
  }
  function onexitcharacterreferencevalue(token) {
    const data2 = this.sliceSerialize(token);
    const type = this.data.characterReferenceType;
    let value;
    if (type) {
      value = decodeNumericCharacterReference(data2, type === "characterReferenceMarkerNumeric" ? 10 : 16);
      this.data.characterReferenceType = void 0;
    } else {
      const result = decodeNamedCharacterReference(data2);
      value = result;
    }
    const tail3 = this.stack[this.stack.length - 1];
    tail3.value += value;
  }
  function onexitcharacterreference(token) {
    const tail3 = this.stack.pop();
    tail3.position.end = point(token.end);
  }
  function onexitautolinkprotocol(token) {
    onexitdata.call(this, token);
    const node2 = this.stack[this.stack.length - 1];
    node2.url = this.sliceSerialize(token);
  }
  function onexitautolinkemail(token) {
    onexitdata.call(this, token);
    const node2 = this.stack[this.stack.length - 1];
    node2.url = "mailto:" + this.sliceSerialize(token);
  }
  function blockQuote2() {
    return {
      type: "blockquote",
      children: []
    };
  }
  function codeFlow() {
    return {
      type: "code",
      lang: null,
      meta: null,
      value: ""
    };
  }
  function codeText2() {
    return {
      type: "inlineCode",
      value: ""
    };
  }
  function definition2() {
    return {
      type: "definition",
      identifier: "",
      label: null,
      title: null,
      url: ""
    };
  }
  function emphasis2() {
    return {
      type: "emphasis",
      children: []
    };
  }
  function heading2() {
    return {
      type: "heading",
      // @ts-expect-error `depth` will be set later.
      depth: 0,
      children: []
    };
  }
  function hardBreak2() {
    return {
      type: "break"
    };
  }
  function html2() {
    return {
      type: "html",
      value: ""
    };
  }
  function image2() {
    return {
      type: "image",
      title: null,
      url: "",
      alt: null
    };
  }
  function link2() {
    return {
      type: "link",
      title: null,
      url: "",
      children: []
    };
  }
  function list2(token) {
    return {
      type: "list",
      ordered: token.type === "listOrdered",
      start: null,
      spread: token._spread,
      children: []
    };
  }
  function listItem2(token) {
    return {
      type: "listItem",
      spread: token._spread,
      checked: null,
      children: []
    };
  }
  function paragraph2() {
    return {
      type: "paragraph",
      children: []
    };
  }
  function strong2() {
    return {
      type: "strong",
      children: []
    };
  }
  function text2() {
    return {
      type: "text",
      value: ""
    };
  }
  function thematicBreak2() {
    return {
      type: "thematicBreak"
    };
  }
}
function point(d) {
  return {
    line: d.line,
    column: d.column,
    offset: d.offset
  };
}
function configure(combined, extensions) {
  let index2 = -1;
  while (++index2 < extensions.length) {
    const value = extensions[index2];
    if (Array.isArray(value)) {
      configure(combined, value);
    } else {
      extension(combined, value);
    }
  }
}
function extension(combined, extension2) {
  let key;
  for (key in extension2) {
    if (own$2.call(extension2, key)) {
      switch (key) {
        case "canContainEols": {
          const right = extension2[key];
          if (right) {
            combined[key].push(...right);
          }
          break;
        }
        case "transforms": {
          const right = extension2[key];
          if (right) {
            combined[key].push(...right);
          }
          break;
        }
        case "enter":
        case "exit": {
          const right = extension2[key];
          if (right) {
            Object.assign(combined[key], right);
          }
          break;
        }
      }
    }
  }
}
function defaultOnError(left, right) {
  if (left) {
    throw new Error("Cannot close `" + left.type + "` (" + stringifyPosition({
      start: left.start,
      end: left.end
    }) + "): a different token (`" + right.type + "`, " + stringifyPosition({
      start: right.start,
      end: right.end
    }) + ") is open");
  } else {
    throw new Error("Cannot close document, a token (`" + right.type + "`, " + stringifyPosition({
      start: right.start,
      end: right.end
    }) + ") is still open");
  }
}
function remarkParse(options) {
  const self2 = this;
  self2.parser = parser2;
  function parser2(doc) {
    return fromMarkdown(doc, {
      ...self2.data("settings"),
      ...options,
      // Note: these options are not in the readme.
      // The goal is for them to be set by plugins on `data` instead of being
      // passed by users.
      extensions: self2.data("micromarkExtensions") || [],
      mdastExtensions: self2.data("fromMarkdownExtensions") || []
    });
  }
}
function blockquote$1(state, node2) {
  const result = {
    type: "element",
    tagName: "blockquote",
    properties: {},
    children: state.wrap(state.all(node2), true)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function hardBreak$1(state, node2) {
  const result = { type: "element", tagName: "br", properties: {}, children: [] };
  state.patch(node2, result);
  return [state.applyData(node2, result), { type: "text", value: "\n" }];
}
function code$3(state, node2) {
  const value = node2.value ? node2.value + "\n" : "";
  const properties = {};
  const language2 = node2.lang ? node2.lang.split(/\s+/) : [];
  if (language2.length > 0) {
    properties.className = ["language-" + language2[0]];
  }
  let result = {
    type: "element",
    tagName: "code",
    properties,
    children: [{ type: "text", value }]
  };
  if (node2.meta) {
    result.data = { meta: node2.meta };
  }
  state.patch(node2, result);
  result = state.applyData(node2, result);
  result = { type: "element", tagName: "pre", properties: {}, children: [result] };
  state.patch(node2, result);
  return result;
}
function strikethrough(state, node2) {
  const result = {
    type: "element",
    tagName: "del",
    properties: {},
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function emphasis$1(state, node2) {
  const result = {
    type: "element",
    tagName: "em",
    properties: {},
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function footnoteReference$1(state, node2) {
  const clobberPrefix = typeof state.options.clobberPrefix === "string" ? state.options.clobberPrefix : "user-content-";
  const id = String(node2.identifier).toUpperCase();
  const safeId = normalizeUri(id.toLowerCase());
  const index2 = state.footnoteOrder.indexOf(id);
  let counter;
  let reuseCounter = state.footnoteCounts.get(id);
  if (reuseCounter === void 0) {
    reuseCounter = 0;
    state.footnoteOrder.push(id);
    counter = state.footnoteOrder.length;
  } else {
    counter = index2 + 1;
  }
  reuseCounter += 1;
  state.footnoteCounts.set(id, reuseCounter);
  const link2 = {
    type: "element",
    tagName: "a",
    properties: {
      href: "#" + clobberPrefix + "fn-" + safeId,
      id: clobberPrefix + "fnref-" + safeId + (reuseCounter > 1 ? "-" + reuseCounter : ""),
      dataFootnoteRef: true,
      ariaDescribedBy: ["footnote-label"]
    },
    children: [{ type: "text", value: String(counter) }]
  };
  state.patch(node2, link2);
  const sup = {
    type: "element",
    tagName: "sup",
    properties: {},
    children: [link2]
  };
  state.patch(node2, sup);
  return state.applyData(node2, sup);
}
function heading$1(state, node2) {
  const result = {
    type: "element",
    tagName: "h" + node2.depth,
    properties: {},
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function html$3(state, node2) {
  if (state.options.allowDangerousHtml) {
    const result = { type: "raw", value: node2.value };
    state.patch(node2, result);
    return state.applyData(node2, result);
  }
  return void 0;
}
function revert(state, node2) {
  const subtype = node2.referenceType;
  let suffix = "]";
  if (subtype === "collapsed") {
    suffix += "[]";
  } else if (subtype === "full") {
    suffix += "[" + (node2.label || node2.identifier) + "]";
  }
  if (node2.type === "imageReference") {
    return [{ type: "text", value: "![" + node2.alt + suffix }];
  }
  const contents = state.all(node2);
  const head = contents[0];
  if (head && head.type === "text") {
    head.value = "[" + head.value;
  } else {
    contents.unshift({ type: "text", value: "[" });
  }
  const tail3 = contents[contents.length - 1];
  if (tail3 && tail3.type === "text") {
    tail3.value += suffix;
  } else {
    contents.push({ type: "text", value: suffix });
  }
  return contents;
}
function imageReference$1(state, node2) {
  const id = String(node2.identifier).toUpperCase();
  const definition2 = state.definitionById.get(id);
  if (!definition2) {
    return revert(state, node2);
  }
  const properties = { src: normalizeUri(definition2.url || ""), alt: node2.alt };
  if (definition2.title !== null && definition2.title !== void 0) {
    properties.title = definition2.title;
  }
  const result = { type: "element", tagName: "img", properties, children: [] };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function image$1(state, node2) {
  const properties = { src: normalizeUri(node2.url) };
  if (node2.alt !== null && node2.alt !== void 0) {
    properties.alt = node2.alt;
  }
  if (node2.title !== null && node2.title !== void 0) {
    properties.title = node2.title;
  }
  const result = { type: "element", tagName: "img", properties, children: [] };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function inlineCode$1(state, node2) {
  const text2 = { type: "text", value: node2.value.replace(/\r?\n|\r/g, " ") };
  state.patch(node2, text2);
  const result = {
    type: "element",
    tagName: "code",
    properties: {},
    children: [text2]
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function linkReference$1(state, node2) {
  const id = String(node2.identifier).toUpperCase();
  const definition2 = state.definitionById.get(id);
  if (!definition2) {
    return revert(state, node2);
  }
  const properties = { href: normalizeUri(definition2.url || "") };
  if (definition2.title !== null && definition2.title !== void 0) {
    properties.title = definition2.title;
  }
  const result = {
    type: "element",
    tagName: "a",
    properties,
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function link$1(state, node2) {
  const properties = { href: normalizeUri(node2.url) };
  if (node2.title !== null && node2.title !== void 0) {
    properties.title = node2.title;
  }
  const result = {
    type: "element",
    tagName: "a",
    properties,
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function listItem$1(state, node2, parent) {
  const results = state.all(node2);
  const loose = parent ? listLoose(parent) : listItemLoose(node2);
  const properties = {};
  const children = [];
  if (typeof node2.checked === "boolean") {
    const head = results[0];
    let paragraph2;
    if (head && head.type === "element" && head.tagName === "p") {
      paragraph2 = head;
    } else {
      paragraph2 = { type: "element", tagName: "p", properties: {}, children: [] };
      results.unshift(paragraph2);
    }
    if (paragraph2.children.length > 0) {
      paragraph2.children.unshift({ type: "text", value: " " });
    }
    paragraph2.children.unshift({
      type: "element",
      tagName: "input",
      properties: { type: "checkbox", checked: node2.checked, disabled: true },
      children: []
    });
    properties.className = ["task-list-item"];
  }
  let index2 = -1;
  while (++index2 < results.length) {
    const child = results[index2];
    if (loose || index2 !== 0 || child.type !== "element" || child.tagName !== "p") {
      children.push({ type: "text", value: "\n" });
    }
    if (child.type === "element" && child.tagName === "p" && !loose) {
      children.push(...child.children);
    } else {
      children.push(child);
    }
  }
  const tail3 = results[results.length - 1];
  if (tail3 && (loose || tail3.type !== "element" || tail3.tagName !== "p")) {
    children.push({ type: "text", value: "\n" });
  }
  const result = { type: "element", tagName: "li", properties, children };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function listLoose(node2) {
  let loose = false;
  if (node2.type === "list") {
    loose = node2.spread || false;
    const children = node2.children;
    let index2 = -1;
    while (!loose && ++index2 < children.length) {
      loose = listItemLoose(children[index2]);
    }
  }
  return loose;
}
function listItemLoose(node2) {
  const spread = node2.spread;
  return spread === null || spread === void 0 ? node2.children.length > 1 : spread;
}
function list$1(state, node2) {
  const properties = {};
  const results = state.all(node2);
  let index2 = -1;
  if (typeof node2.start === "number" && node2.start !== 1) {
    properties.start = node2.start;
  }
  while (++index2 < results.length) {
    const child = results[index2];
    if (child.type === "element" && child.tagName === "li" && child.properties && Array.isArray(child.properties.className) && child.properties.className.includes("task-list-item")) {
      properties.className = ["contains-task-list"];
      break;
    }
  }
  const result = {
    type: "element",
    tagName: node2.ordered ? "ol" : "ul",
    properties,
    children: state.wrap(results, true)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function paragraph$1(state, node2) {
  const result = {
    type: "element",
    tagName: "p",
    properties: {},
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function root$1(state, node2) {
  const result = { type: "root", children: state.wrap(state.all(node2)) };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function strong$1(state, node2) {
  const result = {
    type: "element",
    tagName: "strong",
    properties: {},
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function table(state, node2) {
  const rows = state.all(node2);
  const firstRow = rows.shift();
  const tableContent = [];
  if (firstRow) {
    const head = {
      type: "element",
      tagName: "thead",
      properties: {},
      children: state.wrap([firstRow], true)
    };
    state.patch(node2.children[0], head);
    tableContent.push(head);
  }
  if (rows.length > 0) {
    const body = {
      type: "element",
      tagName: "tbody",
      properties: {},
      children: state.wrap(rows, true)
    };
    const start = pointStart(node2.children[1]);
    const end = pointEnd(node2.children[node2.children.length - 1]);
    if (start && end) body.position = { start, end };
    tableContent.push(body);
  }
  const result = {
    type: "element",
    tagName: "table",
    properties: {},
    children: state.wrap(tableContent, true)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function tableRow(state, node2, parent) {
  const siblings = parent ? parent.children : void 0;
  const rowIndex = siblings ? siblings.indexOf(node2) : 1;
  const tagName = rowIndex === 0 ? "th" : "td";
  const align = parent && parent.type === "table" ? parent.align : void 0;
  const length = align ? align.length : node2.children.length;
  let cellIndex = -1;
  const cells = [];
  while (++cellIndex < length) {
    const cell = node2.children[cellIndex];
    const properties = {};
    const alignValue = align ? align[cellIndex] : void 0;
    if (alignValue) {
      properties.align = alignValue;
    }
    let result2 = { type: "element", tagName, properties, children: [] };
    if (cell) {
      result2.children = state.all(cell);
      state.patch(cell, result2);
      result2 = state.applyData(cell, result2);
    }
    cells.push(result2);
  }
  const result = {
    type: "element",
    tagName: "tr",
    properties: {},
    children: state.wrap(cells, true)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function tableCell(state, node2) {
  const result = {
    type: "element",
    tagName: "td",
    // Assume body cell.
    properties: {},
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
const tab = 9;
const space = 32;
function trimLines(value) {
  const source = String(value);
  const search2 = /\r?\n|\r/g;
  let match2 = search2.exec(source);
  let last2 = 0;
  const lines = [];
  while (match2) {
    lines.push(
      trimLine(source.slice(last2, match2.index), last2 > 0, true),
      match2[0]
    );
    last2 = match2.index + match2[0].length;
    match2 = search2.exec(source);
  }
  lines.push(trimLine(source.slice(last2), last2 > 0, false));
  return lines.join("");
}
function trimLine(value, start, end) {
  let startIndex = 0;
  let endIndex = value.length;
  if (start) {
    let code2 = value.codePointAt(startIndex);
    while (code2 === tab || code2 === space) {
      startIndex++;
      code2 = value.codePointAt(startIndex);
    }
  }
  if (end) {
    let code2 = value.codePointAt(endIndex - 1);
    while (code2 === tab || code2 === space) {
      endIndex--;
      code2 = value.codePointAt(endIndex - 1);
    }
  }
  return endIndex > startIndex ? value.slice(startIndex, endIndex) : "";
}
function text$3(state, node2) {
  const result = { type: "text", value: trimLines(String(node2.value)) };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function thematicBreak$1(state, node2) {
  const result = {
    type: "element",
    tagName: "hr",
    properties: {},
    children: []
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
const handlers = {
  blockquote: blockquote$1,
  break: hardBreak$1,
  code: code$3,
  delete: strikethrough,
  emphasis: emphasis$1,
  footnoteReference: footnoteReference$1,
  heading: heading$1,
  html: html$3,
  imageReference: imageReference$1,
  image: image$1,
  inlineCode: inlineCode$1,
  linkReference: linkReference$1,
  link: link$1,
  listItem: listItem$1,
  list: list$1,
  paragraph: paragraph$1,
  // @ts-expect-error: root is different, but hard to type.
  root: root$1,
  strong: strong$1,
  table,
  tableCell,
  tableRow,
  text: text$3,
  thematicBreak: thematicBreak$1,
  toml: ignore,
  yaml: ignore,
  definition: ignore,
  footnoteDefinition: ignore
};
function ignore() {
  return void 0;
}
const VOID = -1;
const PRIMITIVE = 0;
const ARRAY = 1;
const OBJECT = 2;
const DATE = 3;
const REGEXP = 4;
const MAP = 5;
const SET = 6;
const ERROR = 7;
const BIGINT = 8;
const env$1 = typeof self === "object" ? self : globalThis;
const guard = (name2, init2) => {
  switch (name2) {
    case "Function":
    case "SharedWorker":
    case "Worker":
    case "eval":
    case "setInterval":
    case "setTimeout":
      throw new TypeError("unable to deserialize " + name2);
  }
  return new env$1[name2](init2);
};
const deserializer = ($2, _2) => {
  const as = (out, index2) => {
    $2.set(index2, out);
    return out;
  };
  const unpair = (index2) => {
    if ($2.has(index2))
      return $2.get(index2);
    const [type, value] = _2[index2];
    switch (type) {
      case PRIMITIVE:
      case VOID:
        return as(value, index2);
      case ARRAY: {
        const arr = as([], index2);
        for (const index3 of value)
          arr.push(unpair(index3));
        return arr;
      }
      case OBJECT: {
        const object = as({}, index2);
        for (const [key, index3] of value)
          object[unpair(key)] = unpair(index3);
        return object;
      }
      case DATE:
        return as(new Date(value), index2);
      case REGEXP: {
        const { source, flags } = value;
        return as(new RegExp(source, flags), index2);
      }
      case MAP: {
        const map2 = as(/* @__PURE__ */ new Map(), index2);
        for (const [key, index3] of value)
          map2.set(unpair(key), unpair(index3));
        return map2;
      }
      case SET: {
        const set = as(/* @__PURE__ */ new Set(), index2);
        for (const index3 of value)
          set.add(unpair(index3));
        return set;
      }
      case ERROR: {
        const { name: name2, message } = value;
        return as(
          typeof env$1[name2] === "function" ? guard(name2, message) : new Error(message),
          index2
        );
      }
      case BIGINT:
        return as(BigInt(value), index2);
      case "BigInt":
        return as(Object(BigInt(value)), index2);
      case "ArrayBuffer":
        return as(new Uint8Array(value).buffer, value);
      case "DataView": {
        const { buffer } = new Uint8Array(value);
        return as(new DataView(buffer), value);
      }
    }
    return as(guard(type, value), index2);
  };
  return unpair;
};
const deserialize = (serialized) => deserializer(/* @__PURE__ */ new Map(), serialized)(0);
const EMPTY = "";
const { toString } = {};
const { keys } = Object;
const typeOf = (value) => {
  const type = typeof value;
  if (type !== "object" || !value)
    return [PRIMITIVE, type];
  const asString = toString.call(value).slice(8, -1);
  switch (asString) {
    case "Array":
      return [ARRAY, EMPTY];
    case "Object":
      return [OBJECT, EMPTY];
    case "Date":
      return [DATE, EMPTY];
    case "RegExp":
      return [REGEXP, EMPTY];
    case "Map":
      return [MAP, EMPTY];
    case "Set":
      return [SET, EMPTY];
    case "DataView":
      return [ARRAY, asString];
  }
  if (asString.includes("Array"))
    return [ARRAY, asString];
  if (value instanceof Error)
    return [ERROR, value.name || "Error"];
  return [OBJECT, asString];
};
const shouldSkip = ([TYPE, type]) => TYPE === PRIMITIVE && (type === "function" || type === "symbol");
const serializer = (strict, json, $2, _2) => {
  const as = (out, value) => {
    const index2 = _2.push(out) - 1;
    $2.set(value, index2);
    return index2;
  };
  const pair = (value) => {
    if ($2.has(value))
      return $2.get(value);
    let [TYPE, type] = typeOf(value);
    switch (TYPE) {
      case PRIMITIVE: {
        let entry = value;
        switch (type) {
          case "bigint":
            TYPE = BIGINT;
            entry = value.toString();
            break;
          case "function":
          case "symbol":
            if (strict)
              throw new TypeError("unable to serialize " + type);
            entry = null;
            break;
          case "undefined":
            return as([VOID], value);
        }
        return as([TYPE, entry], value);
      }
      case ARRAY: {
        if (type) {
          let spread = value;
          if (type === "DataView") {
            spread = new Uint8Array(value.buffer);
          } else if (type === "ArrayBuffer") {
            spread = new Uint8Array(value);
          }
          return as([type, [...spread]], value);
        }
        const arr = [];
        const index2 = as([TYPE, arr], value);
        for (const entry of value)
          arr.push(pair(entry));
        return index2;
      }
      case OBJECT: {
        if (type) {
          switch (type) {
            case "BigInt":
              return as([type, value.toString()], value);
            case "Boolean":
            case "Number":
            case "String":
              return as([type, value.valueOf()], value);
          }
        }
        if (json && "toJSON" in value)
          return pair(value.toJSON());
        const entries2 = [];
        const index2 = as([TYPE, entries2], value);
        for (const key of keys(value)) {
          if (strict || !shouldSkip(typeOf(value[key])))
            entries2.push([pair(key), pair(value[key])]);
        }
        return index2;
      }
      case DATE:
        return as([TYPE, isNaN(value.getTime()) ? EMPTY : value.toISOString()], value);
      case REGEXP: {
        const { source, flags } = value;
        return as([TYPE, { source, flags }], value);
      }
      case MAP: {
        const entries2 = [];
        const index2 = as([TYPE, entries2], value);
        for (const [key, entry] of value) {
          if (strict || !(shouldSkip(typeOf(key)) || shouldSkip(typeOf(entry))))
            entries2.push([pair(key), pair(entry)]);
        }
        return index2;
      }
      case SET: {
        const entries2 = [];
        const index2 = as([TYPE, entries2], value);
        for (const entry of value) {
          if (strict || !shouldSkip(typeOf(entry)))
            entries2.push(pair(entry));
        }
        return index2;
      }
    }
    const { message } = value;
    return as([TYPE, { name: type, message }], value);
  };
  return pair;
};
const serialize$1 = (value, { json, lossy } = {}) => {
  const _2 = [];
  return serializer(!(json || lossy), !!json, /* @__PURE__ */ new Map(), _2)(value), _2;
};
const structuredClone$1 = typeof structuredClone === "function" ? (
  /* c8 ignore start */
  (any, options) => options && ("json" in options || "lossy" in options) ? deserialize(serialize$1(any, options)) : structuredClone(any)
) : (any, options) => deserialize(serialize$1(any, options));
function defaultFootnoteBackContent(_2, rereferenceIndex) {
  const result = [{ type: "text", value: "↩" }];
  if (rereferenceIndex > 1) {
    result.push({
      type: "element",
      tagName: "sup",
      properties: {},
      children: [{ type: "text", value: String(rereferenceIndex) }]
    });
  }
  return result;
}
function defaultFootnoteBackLabel(referenceIndex, rereferenceIndex) {
  return "Back to reference " + (referenceIndex + 1) + (rereferenceIndex > 1 ? "-" + rereferenceIndex : "");
}
function footer(state) {
  const clobberPrefix = typeof state.options.clobberPrefix === "string" ? state.options.clobberPrefix : "user-content-";
  const footnoteBackContent = state.options.footnoteBackContent || defaultFootnoteBackContent;
  const footnoteBackLabel = state.options.footnoteBackLabel || defaultFootnoteBackLabel;
  const footnoteLabel = state.options.footnoteLabel || "Footnotes";
  const footnoteLabelTagName = state.options.footnoteLabelTagName || "h2";
  const footnoteLabelProperties = state.options.footnoteLabelProperties || {
    className: ["sr-only"]
  };
  const listItems = [];
  let referenceIndex = -1;
  while (++referenceIndex < state.footnoteOrder.length) {
    const definition2 = state.footnoteById.get(
      state.footnoteOrder[referenceIndex]
    );
    if (!definition2) {
      continue;
    }
    const content2 = state.all(definition2);
    const id = String(definition2.identifier).toUpperCase();
    const safeId = normalizeUri(id.toLowerCase());
    let rereferenceIndex = 0;
    const backReferences = [];
    const counts = state.footnoteCounts.get(id);
    while (counts !== void 0 && ++rereferenceIndex <= counts) {
      if (backReferences.length > 0) {
        backReferences.push({ type: "text", value: " " });
      }
      let children = typeof footnoteBackContent === "string" ? footnoteBackContent : footnoteBackContent(referenceIndex, rereferenceIndex);
      if (typeof children === "string") {
        children = { type: "text", value: children };
      }
      backReferences.push({
        type: "element",
        tagName: "a",
        properties: {
          href: "#" + clobberPrefix + "fnref-" + safeId + (rereferenceIndex > 1 ? "-" + rereferenceIndex : ""),
          dataFootnoteBackref: "",
          ariaLabel: typeof footnoteBackLabel === "string" ? footnoteBackLabel : footnoteBackLabel(referenceIndex, rereferenceIndex),
          className: ["data-footnote-backref"]
        },
        children: Array.isArray(children) ? children : [children]
      });
    }
    const tail3 = content2[content2.length - 1];
    if (tail3 && tail3.type === "element" && tail3.tagName === "p") {
      const tailTail = tail3.children[tail3.children.length - 1];
      if (tailTail && tailTail.type === "text") {
        tailTail.value += " ";
      } else {
        tail3.children.push({ type: "text", value: " " });
      }
      tail3.children.push(...backReferences);
    } else {
      content2.push(...backReferences);
    }
    const listItem2 = {
      type: "element",
      tagName: "li",
      properties: { id: clobberPrefix + "fn-" + safeId },
      children: state.wrap(content2, true)
    };
    state.patch(definition2, listItem2);
    listItems.push(listItem2);
  }
  if (listItems.length === 0) {
    return;
  }
  return {
    type: "element",
    tagName: "section",
    properties: { dataFootnotes: true, className: ["footnotes"] },
    children: [
      {
        type: "element",
        tagName: footnoteLabelTagName,
        properties: {
          ...structuredClone$1(footnoteLabelProperties),
          id: "footnote-label"
        },
        children: [{ type: "text", value: footnoteLabel }]
      },
      { type: "text", value: "\n" },
      {
        type: "element",
        tagName: "ol",
        properties: {},
        children: state.wrap(listItems, true)
      },
      { type: "text", value: "\n" }
    ]
  };
}
const convert = (
  // Note: overloads in JSDoc can’t yet use different `@template`s.
  /**
   * @type {(
   *   (<Condition extends string>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & {type: Condition}) &
   *   (<Condition extends Props>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & Condition) &
   *   (<Condition extends TestFunction>(test: Condition) => (node: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node & Predicate<Condition, Node>) &
   *   ((test?: null | undefined) => (node?: unknown, index?: number | null | undefined, parent?: Parent | null | undefined, context?: unknown) => node is Node) &
   *   ((test?: Test) => Check)
   * )}
   */
  /**
   * @param {Test} [test]
   * @returns {Check}
   */
  function(test) {
    if (test === null || test === void 0) {
      return ok$1;
    }
    if (typeof test === "function") {
      return castFactory(test);
    }
    if (typeof test === "object") {
      return Array.isArray(test) ? anyFactory(test) : (
        // Cast because `ReadonlyArray` goes into the above but `isArray`
        // narrows to `Array`.
        propertiesFactory(
          /** @type {Props} */
          test
        )
      );
    }
    if (typeof test === "string") {
      return typeFactory(test);
    }
    throw new Error("Expected function, string, or object as test");
  }
);
function anyFactory(tests) {
  const checks2 = [];
  let index2 = -1;
  while (++index2 < tests.length) {
    checks2[index2] = convert(tests[index2]);
  }
  return castFactory(any);
  function any(...parameters) {
    let index3 = -1;
    while (++index3 < checks2.length) {
      if (checks2[index3].apply(this, parameters)) return true;
    }
    return false;
  }
}
function propertiesFactory(check) {
  const checkAsRecord = (
    /** @type {Record<string, unknown>} */
    check
  );
  return castFactory(all2);
  function all2(node2) {
    const nodeAsRecord = (
      /** @type {Record<string, unknown>} */
      /** @type {unknown} */
      node2
    );
    let key;
    for (key in check) {
      if (nodeAsRecord[key] !== checkAsRecord[key]) return false;
    }
    return true;
  }
}
function typeFactory(check) {
  return castFactory(type);
  function type(node2) {
    return node2 && node2.type === check;
  }
}
function castFactory(testFunction) {
  return check;
  function check(value, index2, parent) {
    return Boolean(
      looksLikeANode(value) && testFunction.call(
        this,
        value,
        typeof index2 === "number" ? index2 : void 0,
        parent || void 0
      )
    );
  }
}
function ok$1() {
  return true;
}
function looksLikeANode(value) {
  return value !== null && typeof value === "object" && "type" in value;
}
function color(d) {
  return d;
}
const empty$1 = [];
const CONTINUE = true;
const EXIT = false;
const SKIP$1 = "skip";
function visitParents(tree, test, visitor, reverse) {
  let check;
  if (typeof test === "function" && typeof visitor !== "function") {
    reverse = visitor;
    visitor = test;
  } else {
    check = test;
  }
  const is = convert(check);
  const step = reverse ? -1 : 1;
  factory(tree, void 0, [])();
  function factory(node2, index2, parents) {
    const value = (
      /** @type {Record<string, unknown>} */
      node2 && typeof node2 === "object" ? node2 : {}
    );
    if (typeof value.type === "string") {
      const name2 = (
        // `hast`
        typeof value.tagName === "string" ? value.tagName : (
          // `xast`
          typeof value.name === "string" ? value.name : void 0
        )
      );
      Object.defineProperty(visit2, "name", {
        value: "node (" + color(node2.type + (name2 ? "<" + name2 + ">" : "")) + ")"
      });
    }
    return visit2;
    function visit2() {
      let result = empty$1;
      let subresult;
      let offset;
      let grandparents;
      if (!test || is(node2, index2, parents[parents.length - 1] || void 0)) {
        result = toResult(visitor(node2, parents));
        if (result[0] === EXIT) {
          return result;
        }
      }
      if ("children" in node2 && node2.children) {
        const nodeAsParent = (
          /** @type {UnistParent} */
          node2
        );
        if (nodeAsParent.children && result[0] !== SKIP$1) {
          offset = (reverse ? nodeAsParent.children.length : -1) + step;
          grandparents = parents.concat(nodeAsParent);
          while (offset > -1 && offset < nodeAsParent.children.length) {
            const child = nodeAsParent.children[offset];
            subresult = factory(child, offset, grandparents)();
            if (subresult[0] === EXIT) {
              return subresult;
            }
            offset = typeof subresult[1] === "number" ? subresult[1] : offset + step;
          }
        }
      }
      return result;
    }
  }
}
function toResult(value) {
  if (Array.isArray(value)) {
    return value;
  }
  if (typeof value === "number") {
    return [CONTINUE, value];
  }
  return value === null || value === void 0 ? empty$1 : [value];
}
function visit(tree, testOrVisitor, visitorOrReverse, maybeReverse) {
  let reverse;
  let test;
  let visitor;
  if (typeof testOrVisitor === "function" && typeof visitorOrReverse !== "function") {
    test = void 0;
    visitor = testOrVisitor;
    reverse = visitorOrReverse;
  } else {
    test = testOrVisitor;
    visitor = visitorOrReverse;
    reverse = maybeReverse;
  }
  visitParents(tree, test, overload, reverse);
  function overload(node2, parents) {
    const parent = parents[parents.length - 1];
    const index2 = parent ? parent.children.indexOf(node2) : void 0;
    return visitor(node2, index2, parent);
  }
}
const own$1 = {}.hasOwnProperty;
const emptyOptions$1 = {};
function createState(tree, options) {
  const settings = options || emptyOptions$1;
  const definitionById = /* @__PURE__ */ new Map();
  const footnoteById = /* @__PURE__ */ new Map();
  const footnoteCounts = /* @__PURE__ */ new Map();
  const handlers$1 = { ...handlers, ...settings.handlers };
  const state = {
    all: all2,
    applyData,
    definitionById,
    footnoteById,
    footnoteCounts,
    footnoteOrder: [],
    handlers: handlers$1,
    one: one2,
    options: settings,
    patch,
    wrap: wrap$1
  };
  visit(tree, function(node2) {
    if (node2.type === "definition" || node2.type === "footnoteDefinition") {
      const map2 = node2.type === "definition" ? definitionById : footnoteById;
      const id = String(node2.identifier).toUpperCase();
      if (!map2.has(id)) {
        map2.set(id, node2);
      }
    }
  });
  return state;
  function one2(node2, parent) {
    const type = node2.type;
    const handle2 = state.handlers[type];
    if (own$1.call(state.handlers, type) && handle2) {
      return handle2(state, node2, parent);
    }
    if (state.options.passThrough && state.options.passThrough.includes(type)) {
      if ("children" in node2) {
        const { children, ...shallow } = node2;
        const result = structuredClone$1(shallow);
        result.children = state.all(node2);
        return result;
      }
      return structuredClone$1(node2);
    }
    const unknown = state.options.unknownHandler || defaultUnknownHandler;
    return unknown(state, node2, parent);
  }
  function all2(parent) {
    const values = [];
    if ("children" in parent) {
      const nodes = parent.children;
      let index2 = -1;
      while (++index2 < nodes.length) {
        const result = state.one(nodes[index2], parent);
        if (result) {
          if (index2 && nodes[index2 - 1].type === "break") {
            if (!Array.isArray(result) && result.type === "text") {
              result.value = trimMarkdownSpaceStart(result.value);
            }
            if (!Array.isArray(result) && result.type === "element") {
              const head = result.children[0];
              if (head && head.type === "text") {
                head.value = trimMarkdownSpaceStart(head.value);
              }
            }
          }
          if (Array.isArray(result)) {
            values.push(...result);
          } else {
            values.push(result);
          }
        }
      }
    }
    return values;
  }
}
function patch(from, to) {
  if (from.position) to.position = position$1(from);
}
function applyData(from, to) {
  let result = to;
  if (from && from.data) {
    const hName = from.data.hName;
    const hChildren = from.data.hChildren;
    const hProperties = from.data.hProperties;
    if (typeof hName === "string") {
      if (result.type === "element") {
        result.tagName = hName;
      } else {
        const children = "children" in result ? result.children : [result];
        result = { type: "element", tagName: hName, properties: {}, children };
      }
    }
    if (result.type === "element" && hProperties) {
      Object.assign(result.properties, structuredClone$1(hProperties));
    }
    if ("children" in result && result.children && hChildren !== null && hChildren !== void 0) {
      result.children = hChildren;
    }
  }
  return result;
}
function defaultUnknownHandler(state, node2) {
  const data = node2.data || {};
  const result = "value" in node2 && !(own$1.call(data, "hProperties") || own$1.call(data, "hChildren")) ? { type: "text", value: node2.value } : {
    type: "element",
    tagName: "div",
    properties: {},
    children: state.all(node2)
  };
  state.patch(node2, result);
  return state.applyData(node2, result);
}
function wrap$1(nodes, loose) {
  const result = [];
  let index2 = -1;
  if (loose) {
    result.push({ type: "text", value: "\n" });
  }
  while (++index2 < nodes.length) {
    if (index2) result.push({ type: "text", value: "\n" });
    result.push(nodes[index2]);
  }
  if (loose && nodes.length > 0) {
    result.push({ type: "text", value: "\n" });
  }
  return result;
}
function trimMarkdownSpaceStart(value) {
  let index2 = 0;
  let code2 = value.charCodeAt(index2);
  while (code2 === 9 || code2 === 32) {
    index2++;
    code2 = value.charCodeAt(index2);
  }
  return value.slice(index2);
}
function toHast(tree, options) {
  const state = createState(tree, options);
  const node2 = state.one(tree, void 0);
  const foot = footer(state);
  const result = Array.isArray(node2) ? { type: "root", children: node2 } : node2 || { type: "root", children: [] };
  if (foot) {
    result.children.push({ type: "text", value: "\n" }, foot);
  }
  return result;
}
function remarkRehype(destination, options) {
  if (destination && "run" in destination) {
    return async function(tree, file) {
      const hastTree = (
        /** @type {HastRoot} */
        toHast(tree, { file, ...options })
      );
      await destination.run(hastTree, file);
    };
  }
  return function(tree, file) {
    return (
      /** @type {HastRoot} */
      toHast(tree, { file, ...destination || options })
    );
  };
}
function bail(error) {
  if (error) {
    throw error;
  }
}
var hasOwn = Object.prototype.hasOwnProperty;
var toStr = Object.prototype.toString;
var defineProperty = Object.defineProperty;
var gOPD = Object.getOwnPropertyDescriptor;
var isArray = function isArray2(arr) {
  if (typeof Array.isArray === "function") {
    return Array.isArray(arr);
  }
  return toStr.call(arr) === "[object Array]";
};
var isPlainObject$1 = function isPlainObject(obj) {
  if (!obj || toStr.call(obj) !== "[object Object]") {
    return false;
  }
  var hasOwnConstructor = hasOwn.call(obj, "constructor");
  var hasIsPrototypeOf = obj.constructor && obj.constructor.prototype && hasOwn.call(obj.constructor.prototype, "isPrototypeOf");
  if (obj.constructor && !hasOwnConstructor && !hasIsPrototypeOf) {
    return false;
  }
  var key;
  for (key in obj) {
  }
  return typeof key === "undefined" || hasOwn.call(obj, key);
};
var setProperty = function setProperty2(target, options) {
  if (defineProperty && options.name === "__proto__") {
    defineProperty(target, options.name, {
      enumerable: true,
      configurable: true,
      value: options.newValue,
      writable: true
    });
  } else {
    target[options.name] = options.newValue;
  }
};
var getProperty = function getProperty2(obj, name2) {
  if (name2 === "__proto__") {
    if (!hasOwn.call(obj, name2)) {
      return void 0;
    } else if (gOPD) {
      return gOPD(obj, name2).value;
    }
  }
  return obj[name2];
};
var extend = function extend2() {
  var options, name2, src, copy, copyIsArray, clone2;
  var target = arguments[0];
  var i = 1;
  var length = arguments.length;
  var deep = false;
  if (typeof target === "boolean") {
    deep = target;
    target = arguments[1] || {};
    i = 2;
  }
  if (target == null || typeof target !== "object" && typeof target !== "function") {
    target = {};
  }
  for (; i < length; ++i) {
    options = arguments[i];
    if (options != null) {
      for (name2 in options) {
        src = getProperty(target, name2);
        copy = getProperty(options, name2);
        if (target !== copy) {
          if (deep && copy && (isPlainObject$1(copy) || (copyIsArray = isArray(copy)))) {
            if (copyIsArray) {
              copyIsArray = false;
              clone2 = src && isArray(src) ? src : [];
            } else {
              clone2 = src && isPlainObject$1(src) ? src : {};
            }
            setProperty(target, { name: name2, newValue: extend2(deep, clone2, copy) });
          } else if (typeof copy !== "undefined") {
            setProperty(target, { name: name2, newValue: copy });
          }
        }
      }
    }
  }
  return target;
};
const extend$1 = /* @__PURE__ */ getDefaultExportFromCjs(extend);
function isPlainObject2(value) {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  return (prototype === null || prototype === Object.prototype || Object.getPrototypeOf(prototype) === null) && !(Symbol.toStringTag in value) && !(Symbol.iterator in value);
}
function trough() {
  const fns = [];
  const pipeline = { run, use };
  return pipeline;
  function run(...values) {
    let middlewareIndex = -1;
    const callback = values.pop();
    if (typeof callback !== "function") {
      throw new TypeError("Expected function as last argument, not " + callback);
    }
    next(null, ...values);
    function next(error, ...output) {
      const fn = fns[++middlewareIndex];
      let index2 = -1;
      if (error) {
        callback(error);
        return;
      }
      while (++index2 < values.length) {
        if (output[index2] === null || output[index2] === void 0) {
          output[index2] = values[index2];
        }
      }
      values = output;
      if (fn) {
        wrap(fn, next)(...output);
      } else {
        callback(null, ...output);
      }
    }
  }
  function use(middelware) {
    if (typeof middelware !== "function") {
      throw new TypeError(
        "Expected `middelware` to be a function, not " + middelware
      );
    }
    fns.push(middelware);
    return pipeline;
  }
}
function wrap(middleware, callback) {
  let called;
  return wrapped;
  function wrapped(...parameters) {
    const fnExpectsCallback = middleware.length > parameters.length;
    let result;
    if (fnExpectsCallback) {
      parameters.push(done);
    }
    try {
      result = middleware.apply(this, parameters);
    } catch (error) {
      const exception = (
        /** @type {Error} */
        error
      );
      if (fnExpectsCallback && called) {
        throw exception;
      }
      return done(exception);
    }
    if (!fnExpectsCallback) {
      if (result && result.then && typeof result.then === "function") {
        result.then(then, done);
      } else if (result instanceof Error) {
        done(result);
      } else {
        then(result);
      }
    }
  }
  function done(error, ...output) {
    if (!called) {
      called = true;
      callback(error, ...output);
    }
  }
  function then(value) {
    done(null, value);
  }
}
const minpath = { basename: basename$3, dirname: dirname$2, extname: extname$2, join: join$2, sep: "/" };
function basename$3(path2, extname2) {
  if (extname2 !== void 0 && typeof extname2 !== "string") {
    throw new TypeError('"ext" argument must be a string');
  }
  assertPath$1(path2);
  let start = 0;
  let end = -1;
  let index2 = path2.length;
  let seenNonSlash;
  if (extname2 === void 0 || extname2.length === 0 || extname2.length > path2.length) {
    while (index2--) {
      if (path2.codePointAt(index2) === 47) {
        if (seenNonSlash) {
          start = index2 + 1;
          break;
        }
      } else if (end < 0) {
        seenNonSlash = true;
        end = index2 + 1;
      }
    }
    return end < 0 ? "" : path2.slice(start, end);
  }
  if (extname2 === path2) {
    return "";
  }
  let firstNonSlashEnd = -1;
  let extnameIndex = extname2.length - 1;
  while (index2--) {
    if (path2.codePointAt(index2) === 47) {
      if (seenNonSlash) {
        start = index2 + 1;
        break;
      }
    } else {
      if (firstNonSlashEnd < 0) {
        seenNonSlash = true;
        firstNonSlashEnd = index2 + 1;
      }
      if (extnameIndex > -1) {
        if (path2.codePointAt(index2) === extname2.codePointAt(extnameIndex--)) {
          if (extnameIndex < 0) {
            end = index2;
          }
        } else {
          extnameIndex = -1;
          end = firstNonSlashEnd;
        }
      }
    }
  }
  if (start === end) {
    end = firstNonSlashEnd;
  } else if (end < 0) {
    end = path2.length;
  }
  return path2.slice(start, end);
}
function dirname$2(path2) {
  assertPath$1(path2);
  if (path2.length === 0) {
    return ".";
  }
  let end = -1;
  let index2 = path2.length;
  let unmatchedSlash;
  while (--index2) {
    if (path2.codePointAt(index2) === 47) {
      if (unmatchedSlash) {
        end = index2;
        break;
      }
    } else if (!unmatchedSlash) {
      unmatchedSlash = true;
    }
  }
  return end < 0 ? path2.codePointAt(0) === 47 ? "/" : "." : end === 1 && path2.codePointAt(0) === 47 ? "//" : path2.slice(0, end);
}
function extname$2(path2) {
  assertPath$1(path2);
  let index2 = path2.length;
  let end = -1;
  let startPart = 0;
  let startDot = -1;
  let preDotState = 0;
  let unmatchedSlash;
  while (index2--) {
    const code2 = path2.codePointAt(index2);
    if (code2 === 47) {
      if (unmatchedSlash) {
        startPart = index2 + 1;
        break;
      }
      continue;
    }
    if (end < 0) {
      unmatchedSlash = true;
      end = index2 + 1;
    }
    if (code2 === 46) {
      if (startDot < 0) {
        startDot = index2;
      } else if (preDotState !== 1) {
        preDotState = 1;
      }
    } else if (startDot > -1) {
      preDotState = -1;
    }
  }
  if (startDot < 0 || end < 0 || // We saw a non-dot character immediately before the dot.
  preDotState === 0 || // The (right-most) trimmed path component is exactly `..`.
  preDotState === 1 && startDot === end - 1 && startDot === startPart + 1) {
    return "";
  }
  return path2.slice(startDot, end);
}
function join$2(...segments) {
  let index2 = -1;
  let joined;
  while (++index2 < segments.length) {
    assertPath$1(segments[index2]);
    if (segments[index2]) {
      joined = joined === void 0 ? segments[index2] : joined + "/" + segments[index2];
    }
  }
  return joined === void 0 ? "." : normalize$1(joined);
}
function normalize$1(path2) {
  assertPath$1(path2);
  const absolute = path2.codePointAt(0) === 47;
  let value = normalizeString$1(path2, !absolute);
  if (value.length === 0 && !absolute) {
    value = ".";
  }
  if (value.length > 0 && path2.codePointAt(path2.length - 1) === 47) {
    value += "/";
  }
  return absolute ? "/" + value : value;
}
function normalizeString$1(path2, allowAboveRoot) {
  let result = "";
  let lastSegmentLength = 0;
  let lastSlash = -1;
  let dots = 0;
  let index2 = -1;
  let code2;
  let lastSlashIndex;
  while (++index2 <= path2.length) {
    if (index2 < path2.length) {
      code2 = path2.codePointAt(index2);
    } else if (code2 === 47) {
      break;
    } else {
      code2 = 47;
    }
    if (code2 === 47) {
      if (lastSlash === index2 - 1 || dots === 1) ;
      else if (lastSlash !== index2 - 1 && dots === 2) {
        if (result.length < 2 || lastSegmentLength !== 2 || result.codePointAt(result.length - 1) !== 46 || result.codePointAt(result.length - 2) !== 46) {
          if (result.length > 2) {
            lastSlashIndex = result.lastIndexOf("/");
            if (lastSlashIndex !== result.length - 1) {
              if (lastSlashIndex < 0) {
                result = "";
                lastSegmentLength = 0;
              } else {
                result = result.slice(0, lastSlashIndex);
                lastSegmentLength = result.length - 1 - result.lastIndexOf("/");
              }
              lastSlash = index2;
              dots = 0;
              continue;
            }
          } else if (result.length > 0) {
            result = "";
            lastSegmentLength = 0;
            lastSlash = index2;
            dots = 0;
            continue;
          }
        }
        if (allowAboveRoot) {
          result = result.length > 0 ? result + "/.." : "..";
          lastSegmentLength = 2;
        }
      } else {
        if (result.length > 0) {
          result += "/" + path2.slice(lastSlash + 1, index2);
        } else {
          result = path2.slice(lastSlash + 1, index2);
        }
        lastSegmentLength = index2 - lastSlash - 1;
      }
      lastSlash = index2;
      dots = 0;
    } else if (code2 === 46 && dots > -1) {
      dots++;
    } else {
      dots = -1;
    }
  }
  return result;
}
function assertPath$1(path2) {
  if (typeof path2 !== "string") {
    throw new TypeError(
      "Path must be a string. Received " + JSON.stringify(path2)
    );
  }
}
const minproc = { cwd: cwd$1 };
function cwd$1() {
  return "/";
}
function isUrl(fileUrlOrPath) {
  return Boolean(
    fileUrlOrPath !== null && typeof fileUrlOrPath === "object" && "href" in fileUrlOrPath && fileUrlOrPath.href && "protocol" in fileUrlOrPath && fileUrlOrPath.protocol && // @ts-expect-error: indexing is fine.
    fileUrlOrPath.auth === void 0
  );
}
function urlToPath(path2) {
  if (typeof path2 === "string") {
    path2 = new URL(path2);
  } else if (!isUrl(path2)) {
    const error = new TypeError(
      'The "path" argument must be of type string or an instance of URL. Received `' + path2 + "`"
    );
    error.code = "ERR_INVALID_ARG_TYPE";
    throw error;
  }
  if (path2.protocol !== "file:") {
    const error = new TypeError("The URL must be of scheme file");
    error.code = "ERR_INVALID_URL_SCHEME";
    throw error;
  }
  return getPathFromURLPosix(path2);
}
function getPathFromURLPosix(url) {
  if (url.hostname !== "") {
    const error = new TypeError(
      'File URL host must be "localhost" or empty on darwin'
    );
    error.code = "ERR_INVALID_FILE_URL_HOST";
    throw error;
  }
  const pathname = url.pathname;
  let index2 = -1;
  while (++index2 < pathname.length) {
    if (pathname.codePointAt(index2) === 37 && pathname.codePointAt(index2 + 1) === 50) {
      const third = pathname.codePointAt(index2 + 2);
      if (third === 70 || third === 102) {
        const error = new TypeError(
          "File URL path must not include encoded / characters"
        );
        error.code = "ERR_INVALID_FILE_URL_PATH";
        throw error;
      }
    }
  }
  return decodeURIComponent(pathname);
}
const order = (
  /** @type {const} */
  [
    "history",
    "path",
    "basename",
    "stem",
    "extname",
    "dirname"
  ]
);
class VFile {
  /**
   * Create a new virtual file.
   *
   * `options` is treated as:
   *
   * *   `string` or `Uint8Array` — `{value: options}`
   * *   `URL` — `{path: options}`
   * *   `VFile` — shallow copies its data over to the new file
   * *   `object` — all fields are shallow copied over to the new file
   *
   * Path related fields are set in the following order (least specific to
   * most specific): `history`, `path`, `basename`, `stem`, `extname`,
   * `dirname`.
   *
   * You cannot set `dirname` or `extname` without setting either `history`,
   * `path`, `basename`, or `stem` too.
   *
   * @param {Compatible | null | undefined} [value]
   *   File value.
   * @returns
   *   New instance.
   */
  constructor(value) {
    let options;
    if (!value) {
      options = {};
    } else if (isUrl(value)) {
      options = { path: value };
    } else if (typeof value === "string" || isUint8Array$1(value)) {
      options = { value };
    } else {
      options = value;
    }
    this.cwd = "cwd" in options ? "" : minproc.cwd();
    this.data = {};
    this.history = [];
    this.messages = [];
    this.value;
    this.map;
    this.result;
    this.stored;
    let index2 = -1;
    while (++index2 < order.length) {
      const field2 = order[index2];
      if (field2 in options && options[field2] !== void 0 && options[field2] !== null) {
        this[field2] = field2 === "history" ? [...options[field2]] : options[field2];
      }
    }
    let field;
    for (field in options) {
      if (!order.includes(field)) {
        this[field] = options[field];
      }
    }
  }
  /**
   * Get the basename (including extname) (example: `'index.min.js'`).
   *
   * @returns {string | undefined}
   *   Basename.
   */
  get basename() {
    return typeof this.path === "string" ? minpath.basename(this.path) : void 0;
  }
  /**
   * Set basename (including extname) (`'index.min.js'`).
   *
   * Cannot contain path separators (`'/'` on unix, macOS, and browsers, `'\'`
   * on windows).
   * Cannot be nullified (use `file.path = file.dirname` instead).
   *
   * @param {string} basename
   *   Basename.
   * @returns {undefined}
   *   Nothing.
   */
  set basename(basename2) {
    assertNonEmpty(basename2, "basename");
    assertPart(basename2, "basename");
    this.path = minpath.join(this.dirname || "", basename2);
  }
  /**
   * Get the parent path (example: `'~'`).
   *
   * @returns {string | undefined}
   *   Dirname.
   */
  get dirname() {
    return typeof this.path === "string" ? minpath.dirname(this.path) : void 0;
  }
  /**
   * Set the parent path (example: `'~'`).
   *
   * Cannot be set if there’s no `path` yet.
   *
   * @param {string | undefined} dirname
   *   Dirname.
   * @returns {undefined}
   *   Nothing.
   */
  set dirname(dirname2) {
    assertPath(this.basename, "dirname");
    this.path = minpath.join(dirname2 || "", this.basename);
  }
  /**
   * Get the extname (including dot) (example: `'.js'`).
   *
   * @returns {string | undefined}
   *   Extname.
   */
  get extname() {
    return typeof this.path === "string" ? minpath.extname(this.path) : void 0;
  }
  /**
   * Set the extname (including dot) (example: `'.js'`).
   *
   * Cannot contain path separators (`'/'` on unix, macOS, and browsers, `'\'`
   * on windows).
   * Cannot be set if there’s no `path` yet.
   *
   * @param {string | undefined} extname
   *   Extname.
   * @returns {undefined}
   *   Nothing.
   */
  set extname(extname2) {
    assertPart(extname2, "extname");
    assertPath(this.dirname, "extname");
    if (extname2) {
      if (extname2.codePointAt(0) !== 46) {
        throw new Error("`extname` must start with `.`");
      }
      if (extname2.includes(".", 1)) {
        throw new Error("`extname` cannot contain multiple dots");
      }
    }
    this.path = minpath.join(this.dirname, this.stem + (extname2 || ""));
  }
  /**
   * Get the full path (example: `'~/index.min.js'`).
   *
   * @returns {string}
   *   Path.
   */
  get path() {
    return this.history[this.history.length - 1];
  }
  /**
   * Set the full path (example: `'~/index.min.js'`).
   *
   * Cannot be nullified.
   * You can set a file URL (a `URL` object with a `file:` protocol) which will
   * be turned into a path with `url.fileURLToPath`.
   *
   * @param {URL | string} path
   *   Path.
   * @returns {undefined}
   *   Nothing.
   */
  set path(path2) {
    if (isUrl(path2)) {
      path2 = urlToPath(path2);
    }
    assertNonEmpty(path2, "path");
    if (this.path !== path2) {
      this.history.push(path2);
    }
  }
  /**
   * Get the stem (basename w/o extname) (example: `'index.min'`).
   *
   * @returns {string | undefined}
   *   Stem.
   */
  get stem() {
    return typeof this.path === "string" ? minpath.basename(this.path, this.extname) : void 0;
  }
  /**
   * Set the stem (basename w/o extname) (example: `'index.min'`).
   *
   * Cannot contain path separators (`'/'` on unix, macOS, and browsers, `'\'`
   * on windows).
   * Cannot be nullified (use `file.path = file.dirname` instead).
   *
   * @param {string} stem
   *   Stem.
   * @returns {undefined}
   *   Nothing.
   */
  set stem(stem) {
    assertNonEmpty(stem, "stem");
    assertPart(stem, "stem");
    this.path = minpath.join(this.dirname || "", stem + (this.extname || ""));
  }
  // Normal prototypal methods.
  /**
   * Create a fatal message for `reason` associated with the file.
   *
   * The `fatal` field of the message is set to `true` (error; file not usable)
   * and the `file` field is set to the current file path.
   * The message is added to the `messages` field on `file`.
   *
   * > 🪦 **Note**: also has obsolete signatures.
   *
   * @overload
   * @param {string} reason
   * @param {MessageOptions | null | undefined} [options]
   * @returns {never}
   *
   * @overload
   * @param {string} reason
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {never}
   *
   * @overload
   * @param {string} reason
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {never}
   *
   * @overload
   * @param {string} reason
   * @param {string | null | undefined} [origin]
   * @returns {never}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {never}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {never}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {string | null | undefined} [origin]
   * @returns {never}
   *
   * @param {Error | VFileMessage | string} causeOrReason
   *   Reason for message, should use markdown.
   * @param {Node | NodeLike | MessageOptions | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
   *   Configuration (optional).
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (example:
   *   `'my-package:my-rule'` or `'my-rule'`).
   * @returns {never}
   *   Never.
   * @throws {VFileMessage}
   *   Message.
   */
  fail(causeOrReason, optionsOrParentOrPlace, origin) {
    const message = this.message(causeOrReason, optionsOrParentOrPlace, origin);
    message.fatal = true;
    throw message;
  }
  /**
   * Create an info message for `reason` associated with the file.
   *
   * The `fatal` field of the message is set to `undefined` (info; change
   * likely not needed) and the `file` field is set to the current file path.
   * The message is added to the `messages` field on `file`.
   *
   * > 🪦 **Note**: also has obsolete signatures.
   *
   * @overload
   * @param {string} reason
   * @param {MessageOptions | null | undefined} [options]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {string} reason
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {string} reason
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {string} reason
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @param {Error | VFileMessage | string} causeOrReason
   *   Reason for message, should use markdown.
   * @param {Node | NodeLike | MessageOptions | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
   *   Configuration (optional).
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (example:
   *   `'my-package:my-rule'` or `'my-rule'`).
   * @returns {VFileMessage}
   *   Message.
   */
  info(causeOrReason, optionsOrParentOrPlace, origin) {
    const message = this.message(causeOrReason, optionsOrParentOrPlace, origin);
    message.fatal = void 0;
    return message;
  }
  /**
   * Create a message for `reason` associated with the file.
   *
   * The `fatal` field of the message is set to `false` (warning; change may be
   * needed) and the `file` field is set to the current file path.
   * The message is added to the `messages` field on `file`.
   *
   * > 🪦 **Note**: also has obsolete signatures.
   *
   * @overload
   * @param {string} reason
   * @param {MessageOptions | null | undefined} [options]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {string} reason
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {string} reason
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {string} reason
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Node | NodeLike | null | undefined} parent
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {Point | Position | null | undefined} place
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @overload
   * @param {Error | VFileMessage} cause
   * @param {string | null | undefined} [origin]
   * @returns {VFileMessage}
   *
   * @param {Error | VFileMessage | string} causeOrReason
   *   Reason for message, should use markdown.
   * @param {Node | NodeLike | MessageOptions | Point | Position | string | null | undefined} [optionsOrParentOrPlace]
   *   Configuration (optional).
   * @param {string | null | undefined} [origin]
   *   Place in code where the message originates (example:
   *   `'my-package:my-rule'` or `'my-rule'`).
   * @returns {VFileMessage}
   *   Message.
   */
  message(causeOrReason, optionsOrParentOrPlace, origin) {
    const message = new VFileMessage(
      // @ts-expect-error: the overloads are fine.
      causeOrReason,
      optionsOrParentOrPlace,
      origin
    );
    if (this.path) {
      message.name = this.path + ":" + message.name;
      message.file = this.path;
    }
    message.fatal = false;
    this.messages.push(message);
    return message;
  }
  /**
   * Serialize the file.
   *
   * > **Note**: which encodings are supported depends on the engine.
   * > For info on Node.js, see:
   * > <https://nodejs.org/api/util.html#whatwg-supported-encodings>.
   *
   * @param {string | null | undefined} [encoding='utf8']
   *   Character encoding to understand `value` as when it’s a `Uint8Array`
   *   (default: `'utf-8'`).
   * @returns {string}
   *   Serialized file.
   */
  toString(encoding) {
    if (this.value === void 0) {
      return "";
    }
    if (typeof this.value === "string") {
      return this.value;
    }
    const decoder = new TextDecoder(encoding || void 0);
    return decoder.decode(this.value);
  }
}
function assertPart(part, name2) {
  if (part && part.includes(minpath.sep)) {
    throw new Error(
      "`" + name2 + "` cannot be a path: did not expect `" + minpath.sep + "`"
    );
  }
}
function assertNonEmpty(part, name2) {
  if (!part) {
    throw new Error("`" + name2 + "` cannot be empty");
  }
}
function assertPath(path2, name2) {
  if (!path2) {
    throw new Error("Setting `" + name2 + "` requires `path` to be set too");
  }
}
function isUint8Array$1(value) {
  return Boolean(
    value && typeof value === "object" && "byteLength" in value && "byteOffset" in value
  );
}
const CallableInstance = (
  /**
   * @type {new <Parameters extends Array<unknown>, Result>(property: string | symbol) => (...parameters: Parameters) => Result}
   */
  /** @type {unknown} */
  /**
   * @this {Function}
   * @param {string | symbol} property
   * @returns {(...parameters: Array<unknown>) => unknown}
   */
  function(property) {
    const self2 = this;
    const constr = self2.constructor;
    const proto = (
      /** @type {Record<string | symbol, Function>} */
      // Prototypes do exist.
      // type-coverage:ignore-next-line
      constr.prototype
    );
    const value = proto[property];
    const apply2 = function() {
      return value.apply(apply2, arguments);
    };
    Object.setPrototypeOf(apply2, proto);
    return apply2;
  }
);
const own = {}.hasOwnProperty;
class Processor extends CallableInstance {
  /**
   * Create a processor.
   */
  constructor() {
    super("copy");
    this.Compiler = void 0;
    this.Parser = void 0;
    this.attachers = [];
    this.compiler = void 0;
    this.freezeIndex = -1;
    this.frozen = void 0;
    this.namespace = {};
    this.parser = void 0;
    this.transformers = trough();
  }
  /**
   * Copy a processor.
   *
   * @deprecated
   *   This is a private internal method and should not be used.
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *   New *unfrozen* processor ({@linkcode Processor}) that is
   *   configured to work the same as its ancestor.
   *   When the descendant processor is configured in the future it does not
   *   affect the ancestral processor.
   */
  copy() {
    const destination = (
      /** @type {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>} */
      new Processor()
    );
    let index2 = -1;
    while (++index2 < this.attachers.length) {
      const attacher = this.attachers[index2];
      destination.use(...attacher);
    }
    destination.data(extend$1(true, {}, this.namespace));
    return destination;
  }
  /**
   * Configure the processor with info available to all plugins.
   * Information is stored in an object.
   *
   * Typically, options can be given to a specific plugin, but sometimes it
   * makes sense to have information shared with several plugins.
   * For example, a list of HTML elements that are self-closing, which is
   * needed during all phases.
   *
   * > **Note**: setting information cannot occur on *frozen* processors.
   * > Call the processor first to create a new unfrozen processor.
   *
   * > **Note**: to register custom data in TypeScript, augment the
   * > {@linkcode Data} interface.
   *
   * @example
   *   This example show how to get and set info:
   *
   *   ```js
   *   import {unified} from 'unified'
   *
   *   const processor = unified().data('alpha', 'bravo')
   *
   *   processor.data('alpha') // => 'bravo'
   *
   *   processor.data() // => {alpha: 'bravo'}
   *
   *   processor.data({charlie: 'delta'})
   *
   *   processor.data() // => {charlie: 'delta'}
   *   ```
   *
   * @template {keyof Data} Key
   *
   * @overload
   * @returns {Data}
   *
   * @overload
   * @param {Data} dataset
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *
   * @overload
   * @param {Key} key
   * @returns {Data[Key]}
   *
   * @overload
   * @param {Key} key
   * @param {Data[Key]} value
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *
   * @param {Data | Key} [key]
   *   Key to get or set, or entire dataset to set, or nothing to get the
   *   entire dataset (optional).
   * @param {Data[Key]} [value]
   *   Value to set (optional).
   * @returns {unknown}
   *   The current processor when setting, the value at `key` when getting, or
   *   the entire dataset when getting without key.
   */
  data(key, value) {
    if (typeof key === "string") {
      if (arguments.length === 2) {
        assertUnfrozen("data", this.frozen);
        this.namespace[key] = value;
        return this;
      }
      return own.call(this.namespace, key) && this.namespace[key] || void 0;
    }
    if (key) {
      assertUnfrozen("data", this.frozen);
      this.namespace = key;
      return this;
    }
    return this.namespace;
  }
  /**
   * Freeze a processor.
   *
   * Frozen processors are meant to be extended and not to be configured
   * directly.
   *
   * When a processor is frozen it cannot be unfrozen.
   * New processors working the same way can be created by calling the
   * processor.
   *
   * It’s possible to freeze processors explicitly by calling `.freeze()`.
   * Processors freeze automatically when `.parse()`, `.run()`, `.runSync()`,
   * `.stringify()`, `.process()`, or `.processSync()` are called.
   *
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *   The current processor.
   */
  freeze() {
    if (this.frozen) {
      return this;
    }
    const self2 = (
      /** @type {Processor} */
      /** @type {unknown} */
      this
    );
    while (++this.freezeIndex < this.attachers.length) {
      const [attacher, ...options] = this.attachers[this.freezeIndex];
      if (options[0] === false) {
        continue;
      }
      if (options[0] === true) {
        options[0] = void 0;
      }
      const transformer = attacher.call(self2, ...options);
      if (typeof transformer === "function") {
        this.transformers.use(transformer);
      }
    }
    this.frozen = true;
    this.freezeIndex = Number.POSITIVE_INFINITY;
    return this;
  }
  /**
   * Parse text to a syntax tree.
   *
   * > **Note**: `parse` freezes the processor if not already *frozen*.
   *
   * > **Note**: `parse` performs the parse phase, not the run phase or other
   * > phases.
   *
   * @param {Compatible | undefined} [file]
   *   file to parse (optional); typically `string` or `VFile`; any value
   *   accepted as `x` in `new VFile(x)`.
   * @returns {ParseTree extends undefined ? Node : ParseTree}
   *   Syntax tree representing `file`.
   */
  parse(file) {
    this.freeze();
    const realFile = vfile(file);
    const parser2 = this.parser || this.Parser;
    assertParser("parse", parser2);
    return parser2(String(realFile), realFile);
  }
  /**
   * Process the given file as configured on the processor.
   *
   * > **Note**: `process` freezes the processor if not already *frozen*.
   *
   * > **Note**: `process` performs the parse, run, and stringify phases.
   *
   * @overload
   * @param {Compatible | undefined} file
   * @param {ProcessCallback<VFileWithOutput<CompileResult>>} done
   * @returns {undefined}
   *
   * @overload
   * @param {Compatible | undefined} [file]
   * @returns {Promise<VFileWithOutput<CompileResult>>}
   *
   * @param {Compatible | undefined} [file]
   *   File (optional); typically `string` or `VFile`]; any value accepted as
   *   `x` in `new VFile(x)`.
   * @param {ProcessCallback<VFileWithOutput<CompileResult>> | undefined} [done]
   *   Callback (optional).
   * @returns {Promise<VFile> | undefined}
   *   Nothing if `done` is given.
   *   Otherwise a promise, rejected with a fatal error or resolved with the
   *   processed file.
   *
   *   The parsed, transformed, and compiled value is available at
   *   `file.value` (see note).
   *
   *   > **Note**: unified typically compiles by serializing: most
   *   > compilers return `string` (or `Uint8Array`).
   *   > Some compilers, such as the one configured with
   *   > [`rehype-react`][rehype-react], return other values (in this case, a
   *   > React tree).
   *   > If you’re using a compiler that doesn’t serialize, expect different
   *   > result values.
   *   >
   *   > To register custom results in TypeScript, add them to
   *   > {@linkcode CompileResultMap}.
   *
   *   [rehype-react]: https://github.com/rehypejs/rehype-react
   */
  process(file, done) {
    const self2 = this;
    this.freeze();
    assertParser("process", this.parser || this.Parser);
    assertCompiler("process", this.compiler || this.Compiler);
    return done ? executor(void 0, done) : new Promise(executor);
    function executor(resolve2, reject) {
      const realFile = vfile(file);
      const parseTree = (
        /** @type {HeadTree extends undefined ? Node : HeadTree} */
        /** @type {unknown} */
        self2.parse(realFile)
      );
      self2.run(parseTree, realFile, function(error, tree, file2) {
        if (error || !tree || !file2) {
          return realDone(error);
        }
        const compileTree = (
          /** @type {CompileTree extends undefined ? Node : CompileTree} */
          /** @type {unknown} */
          tree
        );
        const compileResult = self2.stringify(compileTree, file2);
        if (looksLikeAValue(compileResult)) {
          file2.value = compileResult;
        } else {
          file2.result = compileResult;
        }
        realDone(
          error,
          /** @type {VFileWithOutput<CompileResult>} */
          file2
        );
      });
      function realDone(error, file2) {
        if (error || !file2) {
          reject(error);
        } else if (resolve2) {
          resolve2(file2);
        } else {
          done(void 0, file2);
        }
      }
    }
  }
  /**
   * Process the given file as configured on the processor.
   *
   * An error is thrown if asynchronous transforms are configured.
   *
   * > **Note**: `processSync` freezes the processor if not already *frozen*.
   *
   * > **Note**: `processSync` performs the parse, run, and stringify phases.
   *
   * @param {Compatible | undefined} [file]
   *   File (optional); typically `string` or `VFile`; any value accepted as
   *   `x` in `new VFile(x)`.
   * @returns {VFileWithOutput<CompileResult>}
   *   The processed file.
   *
   *   The parsed, transformed, and compiled value is available at
   *   `file.value` (see note).
   *
   *   > **Note**: unified typically compiles by serializing: most
   *   > compilers return `string` (or `Uint8Array`).
   *   > Some compilers, such as the one configured with
   *   > [`rehype-react`][rehype-react], return other values (in this case, a
   *   > React tree).
   *   > If you’re using a compiler that doesn’t serialize, expect different
   *   > result values.
   *   >
   *   > To register custom results in TypeScript, add them to
   *   > {@linkcode CompileResultMap}.
   *
   *   [rehype-react]: https://github.com/rehypejs/rehype-react
   */
  processSync(file) {
    let complete = false;
    let result;
    this.freeze();
    assertParser("processSync", this.parser || this.Parser);
    assertCompiler("processSync", this.compiler || this.Compiler);
    this.process(file, realDone);
    assertDone("processSync", "process", complete);
    return result;
    function realDone(error, file2) {
      complete = true;
      bail(error);
      result = file2;
    }
  }
  /**
   * Run *transformers* on a syntax tree.
   *
   * > **Note**: `run` freezes the processor if not already *frozen*.
   *
   * > **Note**: `run` performs the run phase, not other phases.
   *
   * @overload
   * @param {HeadTree extends undefined ? Node : HeadTree} tree
   * @param {RunCallback<TailTree extends undefined ? Node : TailTree>} done
   * @returns {undefined}
   *
   * @overload
   * @param {HeadTree extends undefined ? Node : HeadTree} tree
   * @param {Compatible | undefined} file
   * @param {RunCallback<TailTree extends undefined ? Node : TailTree>} done
   * @returns {undefined}
   *
   * @overload
   * @param {HeadTree extends undefined ? Node : HeadTree} tree
   * @param {Compatible | undefined} [file]
   * @returns {Promise<TailTree extends undefined ? Node : TailTree>}
   *
   * @param {HeadTree extends undefined ? Node : HeadTree} tree
   *   Tree to transform and inspect.
   * @param {(
   *   RunCallback<TailTree extends undefined ? Node : TailTree> |
   *   Compatible
   * )} [file]
   *   File associated with `node` (optional); any value accepted as `x` in
   *   `new VFile(x)`.
   * @param {RunCallback<TailTree extends undefined ? Node : TailTree>} [done]
   *   Callback (optional).
   * @returns {Promise<TailTree extends undefined ? Node : TailTree> | undefined}
   *   Nothing if `done` is given.
   *   Otherwise, a promise rejected with a fatal error or resolved with the
   *   transformed tree.
   */
  run(tree, file, done) {
    assertNode(tree);
    this.freeze();
    const transformers = this.transformers;
    if (!done && typeof file === "function") {
      done = file;
      file = void 0;
    }
    return done ? executor(void 0, done) : new Promise(executor);
    function executor(resolve2, reject) {
      const realFile = vfile(file);
      transformers.run(tree, realFile, realDone);
      function realDone(error, outputTree, file2) {
        const resultingTree = (
          /** @type {TailTree extends undefined ? Node : TailTree} */
          outputTree || tree
        );
        if (error) {
          reject(error);
        } else if (resolve2) {
          resolve2(resultingTree);
        } else {
          done(void 0, resultingTree, file2);
        }
      }
    }
  }
  /**
   * Run *transformers* on a syntax tree.
   *
   * An error is thrown if asynchronous transforms are configured.
   *
   * > **Note**: `runSync` freezes the processor if not already *frozen*.
   *
   * > **Note**: `runSync` performs the run phase, not other phases.
   *
   * @param {HeadTree extends undefined ? Node : HeadTree} tree
   *   Tree to transform and inspect.
   * @param {Compatible | undefined} [file]
   *   File associated with `node` (optional); any value accepted as `x` in
   *   `new VFile(x)`.
   * @returns {TailTree extends undefined ? Node : TailTree}
   *   Transformed tree.
   */
  runSync(tree, file) {
    let complete = false;
    let result;
    this.run(tree, file, realDone);
    assertDone("runSync", "run", complete);
    return result;
    function realDone(error, tree2) {
      bail(error);
      result = tree2;
      complete = true;
    }
  }
  /**
   * Compile a syntax tree.
   *
   * > **Note**: `stringify` freezes the processor if not already *frozen*.
   *
   * > **Note**: `stringify` performs the stringify phase, not the run phase
   * > or other phases.
   *
   * @param {CompileTree extends undefined ? Node : CompileTree} tree
   *   Tree to compile.
   * @param {Compatible | undefined} [file]
   *   File associated with `node` (optional); any value accepted as `x` in
   *   `new VFile(x)`.
   * @returns {CompileResult extends undefined ? Value : CompileResult}
   *   Textual representation of the tree (see note).
   *
   *   > **Note**: unified typically compiles by serializing: most compilers
   *   > return `string` (or `Uint8Array`).
   *   > Some compilers, such as the one configured with
   *   > [`rehype-react`][rehype-react], return other values (in this case, a
   *   > React tree).
   *   > If you’re using a compiler that doesn’t serialize, expect different
   *   > result values.
   *   >
   *   > To register custom results in TypeScript, add them to
   *   > {@linkcode CompileResultMap}.
   *
   *   [rehype-react]: https://github.com/rehypejs/rehype-react
   */
  stringify(tree, file) {
    this.freeze();
    const realFile = vfile(file);
    const compiler2 = this.compiler || this.Compiler;
    assertCompiler("stringify", compiler2);
    assertNode(tree);
    return compiler2(tree, realFile);
  }
  /**
   * Configure the processor to use a plugin, a list of usable values, or a
   * preset.
   *
   * If the processor is already using a plugin, the previous plugin
   * configuration is changed based on the options that are passed in.
   * In other words, the plugin is not added a second time.
   *
   * > **Note**: `use` cannot be called on *frozen* processors.
   * > Call the processor first to create a new unfrozen processor.
   *
   * @example
   *   There are many ways to pass plugins to `.use()`.
   *   This example gives an overview:
   *
   *   ```js
   *   import {unified} from 'unified'
   *
   *   unified()
   *     // Plugin with options:
   *     .use(pluginA, {x: true, y: true})
   *     // Passing the same plugin again merges configuration (to `{x: true, y: false, z: true}`):
   *     .use(pluginA, {y: false, z: true})
   *     // Plugins:
   *     .use([pluginB, pluginC])
   *     // Two plugins, the second with options:
   *     .use([pluginD, [pluginE, {}]])
   *     // Preset with plugins and settings:
   *     .use({plugins: [pluginF, [pluginG, {}]], settings: {position: false}})
   *     // Settings only:
   *     .use({settings: {position: false}})
   *   ```
   *
   * @template {Array<unknown>} [Parameters=[]]
   * @template {Node | string | undefined} [Input=undefined]
   * @template [Output=Input]
   *
   * @overload
   * @param {Preset | null | undefined} [preset]
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *
   * @overload
   * @param {PluggableList} list
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *
   * @overload
   * @param {Plugin<Parameters, Input, Output>} plugin
   * @param {...(Parameters | [boolean])} parameters
   * @returns {UsePlugin<ParseTree, HeadTree, TailTree, CompileTree, CompileResult, Input, Output>}
   *
   * @param {PluggableList | Plugin | Preset | null | undefined} value
   *   Usable value.
   * @param {...unknown} parameters
   *   Parameters, when a plugin is given as a usable value.
   * @returns {Processor<ParseTree, HeadTree, TailTree, CompileTree, CompileResult>}
   *   Current processor.
   */
  use(value, ...parameters) {
    const attachers = this.attachers;
    const namespace = this.namespace;
    assertUnfrozen("use", this.frozen);
    if (value === null || value === void 0) ;
    else if (typeof value === "function") {
      addPlugin(value, parameters);
    } else if (typeof value === "object") {
      if (Array.isArray(value)) {
        addList(value);
      } else {
        addPreset(value);
      }
    } else {
      throw new TypeError("Expected usable value, not `" + value + "`");
    }
    return this;
    function add(value2) {
      if (typeof value2 === "function") {
        addPlugin(value2, []);
      } else if (typeof value2 === "object") {
        if (Array.isArray(value2)) {
          const [plugin, ...parameters2] = (
            /** @type {PluginTuple<Array<unknown>>} */
            value2
          );
          addPlugin(plugin, parameters2);
        } else {
          addPreset(value2);
        }
      } else {
        throw new TypeError("Expected usable value, not `" + value2 + "`");
      }
    }
    function addPreset(result) {
      if (!("plugins" in result) && !("settings" in result)) {
        throw new Error(
          "Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither"
        );
      }
      addList(result.plugins);
      if (result.settings) {
        namespace.settings = extend$1(true, namespace.settings, result.settings);
      }
    }
    function addList(plugins) {
      let index2 = -1;
      if (plugins === null || plugins === void 0) ;
      else if (Array.isArray(plugins)) {
        while (++index2 < plugins.length) {
          const thing = plugins[index2];
          add(thing);
        }
      } else {
        throw new TypeError("Expected a list of plugins, not `" + plugins + "`");
      }
    }
    function addPlugin(plugin, parameters2) {
      let index2 = -1;
      let entryIndex = -1;
      while (++index2 < attachers.length) {
        if (attachers[index2][0] === plugin) {
          entryIndex = index2;
          break;
        }
      }
      if (entryIndex === -1) {
        attachers.push([plugin, ...parameters2]);
      } else if (parameters2.length > 0) {
        let [primary, ...rest] = parameters2;
        const currentPrimary = attachers[entryIndex][1];
        if (isPlainObject2(currentPrimary) && isPlainObject2(primary)) {
          primary = extend$1(true, currentPrimary, primary);
        }
        attachers[entryIndex] = [plugin, primary, ...rest];
      }
    }
  }
}
const unified = new Processor().freeze();
function assertParser(name2, value) {
  if (typeof value !== "function") {
    throw new TypeError("Cannot `" + name2 + "` without `parser`");
  }
}
function assertCompiler(name2, value) {
  if (typeof value !== "function") {
    throw new TypeError("Cannot `" + name2 + "` without `compiler`");
  }
}
function assertUnfrozen(name2, frozen) {
  if (frozen) {
    throw new Error(
      "Cannot call `" + name2 + "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`."
    );
  }
}
function assertNode(node2) {
  if (!isPlainObject2(node2) || typeof node2.type !== "string") {
    throw new TypeError("Expected node, got `" + node2 + "`");
  }
}
function assertDone(name2, asyncName, complete) {
  if (!complete) {
    throw new Error(
      "`" + name2 + "` finished async. Use `" + asyncName + "` instead"
    );
  }
}
function vfile(value) {
  return looksLikeAVFile(value) ? value : new VFile(value);
}
function looksLikeAVFile(value) {
  return Boolean(
    value && typeof value === "object" && "message" in value && "messages" in value
  );
}
function looksLikeAValue(value) {
  return typeof value === "string" || isUint8Array(value);
}
function isUint8Array(value) {
  return Boolean(
    value && typeof value === "object" && "byteLength" in value && "byteOffset" in value
  );
}
const changelog = "https://github.com/remarkjs/react-markdown/blob/main/changelog.md";
const emptyPlugins = [];
const emptyRemarkRehypeOptions = { allowDangerousHtml: true };
const safeProtocol = /^(https?|ircs?|mailto|xmpp)$/i;
const deprecations = [
  { from: "astPlugins", id: "remove-buggy-html-in-markdown-parser" },
  { from: "allowDangerousHtml", id: "remove-buggy-html-in-markdown-parser" },
  {
    from: "allowNode",
    id: "replace-allownode-allowedtypes-and-disallowedtypes",
    to: "allowElement"
  },
  {
    from: "allowedTypes",
    id: "replace-allownode-allowedtypes-and-disallowedtypes",
    to: "allowedElements"
  },
  { from: "className", id: "remove-classname" },
  {
    from: "disallowedTypes",
    id: "replace-allownode-allowedtypes-and-disallowedtypes",
    to: "disallowedElements"
  },
  { from: "escapeHtml", id: "remove-buggy-html-in-markdown-parser" },
  { from: "includeElementIndex", id: "#remove-includeelementindex" },
  {
    from: "includeNodeIndex",
    id: "change-includenodeindex-to-includeelementindex"
  },
  { from: "linkTarget", id: "remove-linktarget" },
  { from: "plugins", id: "change-plugins-to-remarkplugins", to: "remarkPlugins" },
  { from: "rawSourcePos", id: "#remove-rawsourcepos" },
  { from: "renderers", id: "change-renderers-to-components", to: "components" },
  { from: "source", id: "change-source-to-children", to: "children" },
  { from: "sourcePos", id: "#remove-sourcepos" },
  { from: "transformImageUri", id: "#add-urltransform", to: "urlTransform" },
  { from: "transformLinkUri", id: "#add-urltransform", to: "urlTransform" }
];
function Markdown(options) {
  const processor = createProcessor(options);
  const file = createFile(options);
  return post(processor.runSync(processor.parse(file), file), options);
}
function createProcessor(options) {
  const rehypePlugins = options.rehypePlugins || emptyPlugins;
  const remarkPlugins = options.remarkPlugins || emptyPlugins;
  const remarkRehypeOptions = options.remarkRehypeOptions ? { ...options.remarkRehypeOptions, ...emptyRemarkRehypeOptions } : emptyRemarkRehypeOptions;
  const processor = unified().use(remarkParse).use(remarkPlugins).use(remarkRehype, remarkRehypeOptions).use(rehypePlugins);
  return processor;
}
function createFile(options) {
  const children = options.children || "";
  const file = new VFile();
  if (typeof children === "string") {
    file.value = children;
  }
  return file;
}
function post(tree, options) {
  const allowedElements = options.allowedElements;
  const allowElement = options.allowElement;
  const components = options.components;
  const disallowedElements = options.disallowedElements;
  const skipHtml = options.skipHtml;
  const unwrapDisallowed = options.unwrapDisallowed;
  const urlTransform = options.urlTransform || defaultUrlTransform;
  for (const deprecation of deprecations) {
    if (Object.hasOwn(options, deprecation.from)) {
      unreachable(
        "Unexpected `" + deprecation.from + "` prop, " + (deprecation.to ? "use `" + deprecation.to + "` instead" : "remove it") + " (see <" + changelog + "#" + deprecation.id + "> for more info)"
      );
    }
  }
  visit(tree, transform);
  return toJsxRuntime(tree, {
    Fragment: jsxRuntimeExports.Fragment,
    components,
    ignoreInvalidStyle: true,
    jsx: jsxRuntimeExports.jsx,
    jsxs: jsxRuntimeExports.jsxs,
    passKeys: true,
    passNode: true
  });
  function transform(node2, index2, parent) {
    if (node2.type === "raw" && parent && typeof index2 === "number") {
      if (skipHtml) {
        parent.children.splice(index2, 1);
      } else {
        parent.children[index2] = { type: "text", value: node2.value };
      }
      return index2;
    }
    if (node2.type === "element") {
      let key;
      for (key in urlAttributes) {
        if (Object.hasOwn(urlAttributes, key) && Object.hasOwn(node2.properties, key)) {
          const value = node2.properties[key];
          const test = urlAttributes[key];
          if (test === null || test.includes(node2.tagName)) {
            node2.properties[key] = urlTransform(String(value || ""), key, node2);
          }
        }
      }
    }
    if (node2.type === "element") {
      let remove = allowedElements ? !allowedElements.includes(node2.tagName) : disallowedElements ? disallowedElements.includes(node2.tagName) : false;
      if (!remove && allowElement && typeof index2 === "number") {
        remove = !allowElement(node2, index2, parent);
      }
      if (remove && parent && typeof index2 === "number") {
        if (unwrapDisallowed && node2.children) {
          parent.children.splice(index2, 1, ...node2.children);
        } else {
          parent.children.splice(index2, 1);
        }
        return index2;
      }
    }
  }
}
function defaultUrlTransform(value) {
  const colon = value.indexOf(":");
  const questionMark = value.indexOf("?");
  const numberSign = value.indexOf("#");
  const slash = value.indexOf("/");
  if (
    // If there is no protocol, it’s relative.
    colon === -1 || // If the first colon is after a `?`, `#`, or `/`, it’s not a protocol.
    slash !== -1 && colon > slash || questionMark !== -1 && colon > questionMark || numberSign !== -1 && colon > numberSign || // It is a protocol, it should be allowed.
    safeProtocol.test(value.slice(0, colon))
  ) {
    return value;
  }
  return "";
}
function ccount(value, character) {
  const source = String(value);
  if (typeof character !== "string") {
    throw new TypeError("Expected character");
  }
  let count = 0;
  let index2 = source.indexOf(character);
  while (index2 !== -1) {
    count++;
    index2 = source.indexOf(character, index2 + character.length);
  }
  return count;
}
function escapeStringRegexp(string2) {
  if (typeof string2 !== "string") {
    throw new TypeError("Expected a string");
  }
  return string2.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
}
function findAndReplace(tree, list2, options) {
  const settings = options || {};
  const ignored = convert(settings.ignore || []);
  const pairs = toPairs(list2);
  let pairIndex = -1;
  while (++pairIndex < pairs.length) {
    visitParents(tree, "text", visitor);
  }
  function visitor(node2, parents) {
    let index2 = -1;
    let grandparent;
    while (++index2 < parents.length) {
      const parent = parents[index2];
      const siblings = grandparent ? grandparent.children : void 0;
      if (ignored(
        parent,
        siblings ? siblings.indexOf(parent) : void 0,
        grandparent
      )) {
        return;
      }
      grandparent = parent;
    }
    if (grandparent) {
      return handler(node2, parents);
    }
  }
  function handler(node2, parents) {
    const parent = parents[parents.length - 1];
    const find2 = pairs[pairIndex][0];
    const replace2 = pairs[pairIndex][1];
    let start = 0;
    const siblings = parent.children;
    const index2 = siblings.indexOf(node2);
    let change = false;
    let nodes = [];
    find2.lastIndex = 0;
    let match2 = find2.exec(node2.value);
    while (match2) {
      const position2 = match2.index;
      const matchObject = {
        index: match2.index,
        input: match2.input,
        stack: [...parents, node2]
      };
      let value = replace2(...match2, matchObject);
      if (typeof value === "string") {
        value = value.length > 0 ? { type: "text", value } : void 0;
      }
      if (value === false) {
        find2.lastIndex = position2 + 1;
      } else {
        if (start !== position2) {
          nodes.push({
            type: "text",
            value: node2.value.slice(start, position2)
          });
        }
        if (Array.isArray(value)) {
          nodes.push(...value);
        } else if (value) {
          nodes.push(value);
        }
        start = position2 + match2[0].length;
        change = true;
      }
      if (!find2.global) {
        break;
      }
      match2 = find2.exec(node2.value);
    }
    if (change) {
      if (start < node2.value.length) {
        nodes.push({ type: "text", value: node2.value.slice(start) });
      }
      parent.children.splice(index2, 1, ...nodes);
    } else {
      nodes = [node2];
    }
    return index2 + nodes.length;
  }
}
function toPairs(tupleOrList) {
  const result = [];
  if (!Array.isArray(tupleOrList)) {
    throw new TypeError("Expected find and replace tuple or list of tuples");
  }
  const list2 = !tupleOrList[0] || Array.isArray(tupleOrList[0]) ? tupleOrList : [tupleOrList];
  let index2 = -1;
  while (++index2 < list2.length) {
    const tuple = list2[index2];
    result.push([toExpression(tuple[0]), toFunction(tuple[1])]);
  }
  return result;
}
function toExpression(find2) {
  return typeof find2 === "string" ? new RegExp(escapeStringRegexp(find2), "g") : find2;
}
function toFunction(replace2) {
  return typeof replace2 === "function" ? replace2 : function() {
    return replace2;
  };
}
const inConstruct = "phrasing";
const notInConstruct = ["autolink", "link", "image", "label"];
function gfmAutolinkLiteralFromMarkdown() {
  return {
    transforms: [transformGfmAutolinkLiterals],
    enter: {
      literalAutolink: enterLiteralAutolink,
      literalAutolinkEmail: enterLiteralAutolinkValue,
      literalAutolinkHttp: enterLiteralAutolinkValue,
      literalAutolinkWww: enterLiteralAutolinkValue
    },
    exit: {
      literalAutolink: exitLiteralAutolink,
      literalAutolinkEmail: exitLiteralAutolinkEmail,
      literalAutolinkHttp: exitLiteralAutolinkHttp,
      literalAutolinkWww: exitLiteralAutolinkWww
    }
  };
}
function gfmAutolinkLiteralToMarkdown() {
  return {
    unsafe: [
      {
        character: "@",
        before: "[+\\-.\\w]",
        after: "[\\-.\\w]",
        inConstruct,
        notInConstruct
      },
      {
        character: ".",
        before: "[Ww]",
        after: "[\\-.\\w]",
        inConstruct,
        notInConstruct
      },
      {
        character: ":",
        before: "[ps]",
        after: "\\/",
        inConstruct,
        notInConstruct
      }
    ]
  };
}
function enterLiteralAutolink(token) {
  this.enter({ type: "link", title: null, url: "", children: [] }, token);
}
function enterLiteralAutolinkValue(token) {
  this.config.enter.autolinkProtocol.call(this, token);
}
function exitLiteralAutolinkHttp(token) {
  this.config.exit.autolinkProtocol.call(this, token);
}
function exitLiteralAutolinkWww(token) {
  this.config.exit.data.call(this, token);
  const node2 = this.stack[this.stack.length - 1];
  ok$2(node2.type === "link");
  node2.url = "http://" + this.sliceSerialize(token);
}
function exitLiteralAutolinkEmail(token) {
  this.config.exit.autolinkEmail.call(this, token);
}
function exitLiteralAutolink(token) {
  this.exit(token);
}
function transformGfmAutolinkLiterals(tree) {
  findAndReplace(
    tree,
    [
      [/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi, findUrl],
      [new RegExp("(?<=^|\\s|\\p{P}|\\p{S})([-.\\w+]+)@([-\\w]+(?:\\.[-\\w]+)+)", "gu"), findEmail]
    ],
    { ignore: ["link", "linkReference"] }
  );
}
function findUrl(_2, protocol, domain2, path2, match2) {
  let prefix = "";
  if (!previous(match2)) {
    return false;
  }
  if (/^w/i.test(protocol)) {
    domain2 = protocol + domain2;
    protocol = "";
    prefix = "http://";
  }
  if (!isCorrectDomain(domain2)) {
    return false;
  }
  const parts = splitUrl(domain2 + path2);
  if (!parts[0]) return false;
  const result = {
    type: "link",
    title: null,
    url: prefix + protocol + parts[0],
    children: [{ type: "text", value: protocol + parts[0] }]
  };
  if (parts[1]) {
    return [result, { type: "text", value: parts[1] }];
  }
  return result;
}
function findEmail(_2, atext, label, match2) {
  if (
    // Not an expected previous character.
    !previous(match2, true) || // Label ends in not allowed character.
    /[-\d_]$/.test(label)
  ) {
    return false;
  }
  return {
    type: "link",
    title: null,
    url: "mailto:" + atext + "@" + label,
    children: [{ type: "text", value: atext + "@" + label }]
  };
}
function isCorrectDomain(domain2) {
  const parts = domain2.split(".");
  if (parts.length < 2 || parts[parts.length - 1] && (/_/.test(parts[parts.length - 1]) || !/[a-zA-Z\d]/.test(parts[parts.length - 1])) || parts[parts.length - 2] && (/_/.test(parts[parts.length - 2]) || !/[a-zA-Z\d]/.test(parts[parts.length - 2]))) {
    return false;
  }
  return true;
}
function splitUrl(url) {
  const trailExec = /[!"&'),.:;<>?\]}]+$/.exec(url);
  if (!trailExec) {
    return [url, void 0];
  }
  url = url.slice(0, trailExec.index);
  let trail2 = trailExec[0];
  let closingParenIndex = trail2.indexOf(")");
  const openingParens = ccount(url, "(");
  let closingParens = ccount(url, ")");
  while (closingParenIndex !== -1 && openingParens > closingParens) {
    url += trail2.slice(0, closingParenIndex + 1);
    trail2 = trail2.slice(closingParenIndex + 1);
    closingParenIndex = trail2.indexOf(")");
    closingParens++;
  }
  return [url, trail2];
}
function previous(match2, email) {
  const code2 = match2.input.charCodeAt(match2.index - 1);
  return (match2.index === 0 || unicodeWhitespace(code2) || unicodePunctuation(code2)) && // If it’s an email, the previous character should not be a slash.
  (!email || code2 !== 47);
}
footnoteReference.peek = footnoteReferencePeek;
function enterFootnoteCallString() {
  this.buffer();
}
function enterFootnoteCall(token) {
  this.enter({ type: "footnoteReference", identifier: "", label: "" }, token);
}
function enterFootnoteDefinitionLabelString() {
  this.buffer();
}
function enterFootnoteDefinition(token) {
  this.enter(
    { type: "footnoteDefinition", identifier: "", label: "", children: [] },
    token
  );
}
function exitFootnoteCallString(token) {
  const label = this.resume();
  const node2 = this.stack[this.stack.length - 1];
  ok$2(node2.type === "footnoteReference");
  node2.identifier = normalizeIdentifier(
    this.sliceSerialize(token)
  ).toLowerCase();
  node2.label = label;
}
function exitFootnoteCall(token) {
  this.exit(token);
}
function exitFootnoteDefinitionLabelString(token) {
  const label = this.resume();
  const node2 = this.stack[this.stack.length - 1];
  ok$2(node2.type === "footnoteDefinition");
  node2.identifier = normalizeIdentifier(
    this.sliceSerialize(token)
  ).toLowerCase();
  node2.label = label;
}
function exitFootnoteDefinition(token) {
  this.exit(token);
}
function footnoteReferencePeek() {
  return "[";
}
function footnoteReference(node2, _2, state, info) {
  const tracker = state.createTracker(info);
  let value = tracker.move("[^");
  const exit2 = state.enter("footnoteReference");
  const subexit = state.enter("reference");
  value += tracker.move(
    state.safe(state.associationId(node2), { after: "]", before: value })
  );
  subexit();
  exit2();
  value += tracker.move("]");
  return value;
}
function gfmFootnoteFromMarkdown() {
  return {
    enter: {
      gfmFootnoteCallString: enterFootnoteCallString,
      gfmFootnoteCall: enterFootnoteCall,
      gfmFootnoteDefinitionLabelString: enterFootnoteDefinitionLabelString,
      gfmFootnoteDefinition: enterFootnoteDefinition
    },
    exit: {
      gfmFootnoteCallString: exitFootnoteCallString,
      gfmFootnoteCall: exitFootnoteCall,
      gfmFootnoteDefinitionLabelString: exitFootnoteDefinitionLabelString,
      gfmFootnoteDefinition: exitFootnoteDefinition
    }
  };
}
function gfmFootnoteToMarkdown(options) {
  let firstLineBlank = false;
  if (options && options.firstLineBlank) {
    firstLineBlank = true;
  }
  return {
    handlers: { footnoteDefinition, footnoteReference },
    // This is on by default already.
    unsafe: [{ character: "[", inConstruct: ["label", "phrasing", "reference"] }]
  };
  function footnoteDefinition(node2, _2, state, info) {
    const tracker = state.createTracker(info);
    let value = tracker.move("[^");
    const exit2 = state.enter("footnoteDefinition");
    const subexit = state.enter("label");
    value += tracker.move(
      state.safe(state.associationId(node2), { before: value, after: "]" })
    );
    subexit();
    value += tracker.move("]:");
    if (node2.children && node2.children.length > 0) {
      tracker.shift(4);
      value += tracker.move(
        (firstLineBlank ? "\n" : " ") + state.indentLines(
          state.containerFlow(node2, tracker.current()),
          firstLineBlank ? mapAll : mapExceptFirst
        )
      );
    }
    exit2();
    return value;
  }
}
function mapExceptFirst(line, index2, blank) {
  return index2 === 0 ? line : mapAll(line, index2, blank);
}
function mapAll(line, index2, blank) {
  return (blank ? "" : "    ") + line;
}
const constructsWithoutStrikethrough = [
  "autolink",
  "destinationLiteral",
  "destinationRaw",
  "reference",
  "titleQuote",
  "titleApostrophe"
];
handleDelete.peek = peekDelete;
function gfmStrikethroughFromMarkdown() {
  return {
    canContainEols: ["delete"],
    enter: { strikethrough: enterStrikethrough },
    exit: { strikethrough: exitStrikethrough }
  };
}
function gfmStrikethroughToMarkdown() {
  return {
    unsafe: [
      {
        character: "~",
        inConstruct: "phrasing",
        notInConstruct: constructsWithoutStrikethrough
      }
    ],
    handlers: { delete: handleDelete }
  };
}
function enterStrikethrough(token) {
  this.enter({ type: "delete", children: [] }, token);
}
function exitStrikethrough(token) {
  this.exit(token);
}
function handleDelete(node2, _2, state, info) {
  const tracker = state.createTracker(info);
  const exit2 = state.enter("strikethrough");
  let value = tracker.move("~~");
  value += state.containerPhrasing(node2, {
    ...tracker.current(),
    before: value,
    after: "~"
  });
  value += tracker.move("~~");
  exit2();
  return value;
}
function peekDelete() {
  return "~";
}
function defaultStringLength(value) {
  return value.length;
}
function markdownTable(table2, options) {
  const settings = options || {};
  const align = (settings.align || []).concat();
  const stringLength = settings.stringLength || defaultStringLength;
  const alignments = [];
  const cellMatrix = [];
  const sizeMatrix = [];
  const longestCellByColumn = [];
  let mostCellsPerRow = 0;
  let rowIndex = -1;
  while (++rowIndex < table2.length) {
    const row2 = [];
    const sizes2 = [];
    let columnIndex2 = -1;
    if (table2[rowIndex].length > mostCellsPerRow) {
      mostCellsPerRow = table2[rowIndex].length;
    }
    while (++columnIndex2 < table2[rowIndex].length) {
      const cell = serialize(table2[rowIndex][columnIndex2]);
      if (settings.alignDelimiters !== false) {
        const size2 = stringLength(cell);
        sizes2[columnIndex2] = size2;
        if (longestCellByColumn[columnIndex2] === void 0 || size2 > longestCellByColumn[columnIndex2]) {
          longestCellByColumn[columnIndex2] = size2;
        }
      }
      row2.push(cell);
    }
    cellMatrix[rowIndex] = row2;
    sizeMatrix[rowIndex] = sizes2;
  }
  let columnIndex = -1;
  if (typeof align === "object" && "length" in align) {
    while (++columnIndex < mostCellsPerRow) {
      alignments[columnIndex] = toAlignment(align[columnIndex]);
    }
  } else {
    const code2 = toAlignment(align);
    while (++columnIndex < mostCellsPerRow) {
      alignments[columnIndex] = code2;
    }
  }
  columnIndex = -1;
  const row = [];
  const sizes = [];
  while (++columnIndex < mostCellsPerRow) {
    const code2 = alignments[columnIndex];
    let before = "";
    let after2 = "";
    if (code2 === 99) {
      before = ":";
      after2 = ":";
    } else if (code2 === 108) {
      before = ":";
    } else if (code2 === 114) {
      after2 = ":";
    }
    let size2 = settings.alignDelimiters === false ? 1 : Math.max(
      1,
      longestCellByColumn[columnIndex] - before.length - after2.length
    );
    const cell = before + "-".repeat(size2) + after2;
    if (settings.alignDelimiters !== false) {
      size2 = before.length + size2 + after2.length;
      if (size2 > longestCellByColumn[columnIndex]) {
        longestCellByColumn[columnIndex] = size2;
      }
      sizes[columnIndex] = size2;
    }
    row[columnIndex] = cell;
  }
  cellMatrix.splice(1, 0, row);
  sizeMatrix.splice(1, 0, sizes);
  rowIndex = -1;
  const lines = [];
  while (++rowIndex < cellMatrix.length) {
    const row2 = cellMatrix[rowIndex];
    const sizes2 = sizeMatrix[rowIndex];
    columnIndex = -1;
    const line = [];
    while (++columnIndex < mostCellsPerRow) {
      const cell = row2[columnIndex] || "";
      let before = "";
      let after2 = "";
      if (settings.alignDelimiters !== false) {
        const size2 = longestCellByColumn[columnIndex] - (sizes2[columnIndex] || 0);
        const code2 = alignments[columnIndex];
        if (code2 === 114) {
          before = " ".repeat(size2);
        } else if (code2 === 99) {
          if (size2 % 2) {
            before = " ".repeat(size2 / 2 + 0.5);
            after2 = " ".repeat(size2 / 2 - 0.5);
          } else {
            before = " ".repeat(size2 / 2);
            after2 = before;
          }
        } else {
          after2 = " ".repeat(size2);
        }
      }
      if (settings.delimiterStart !== false && !columnIndex) {
        line.push("|");
      }
      if (settings.padding !== false && // Don’t add the opening space if we’re not aligning and the cell is
      // empty: there will be a closing space.
      !(settings.alignDelimiters === false && cell === "") && (settings.delimiterStart !== false || columnIndex)) {
        line.push(" ");
      }
      if (settings.alignDelimiters !== false) {
        line.push(before);
      }
      line.push(cell);
      if (settings.alignDelimiters !== false) {
        line.push(after2);
      }
      if (settings.padding !== false) {
        line.push(" ");
      }
      if (settings.delimiterEnd !== false || columnIndex !== mostCellsPerRow - 1) {
        line.push("|");
      }
    }
    lines.push(
      settings.delimiterEnd === false ? line.join("").replace(/ +$/, "") : line.join("")
    );
  }
  return lines.join("\n");
}
function serialize(value) {
  return value === null || value === void 0 ? "" : String(value);
}
function toAlignment(value) {
  const code2 = typeof value === "string" ? value.codePointAt(0) : 0;
  return code2 === 67 || code2 === 99 ? 99 : code2 === 76 || code2 === 108 ? 108 : code2 === 82 || code2 === 114 ? 114 : 0;
}
function blockquote(node2, _2, state, info) {
  const exit2 = state.enter("blockquote");
  const tracker = state.createTracker(info);
  tracker.move("> ");
  tracker.shift(2);
  const value = state.indentLines(
    state.containerFlow(node2, tracker.current()),
    map$1
  );
  exit2();
  return value;
}
function map$1(line, _2, blank) {
  return ">" + (blank ? "" : " ") + line;
}
function patternInScope(stack, pattern) {
  return listInScope(stack, pattern.inConstruct, true) && !listInScope(stack, pattern.notInConstruct, false);
}
function listInScope(stack, list2, none) {
  if (typeof list2 === "string") {
    list2 = [list2];
  }
  if (!list2 || list2.length === 0) {
    return none;
  }
  let index2 = -1;
  while (++index2 < list2.length) {
    if (stack.includes(list2[index2])) {
      return true;
    }
  }
  return false;
}
function hardBreak(_2, _1, state, info) {
  let index2 = -1;
  while (++index2 < state.unsafe.length) {
    if (state.unsafe[index2].character === "\n" && patternInScope(state.stack, state.unsafe[index2])) {
      return /[ \t]/.test(info.before) ? "" : " ";
    }
  }
  return "\\\n";
}
function longestStreak(value, substring) {
  const source = String(value);
  let index2 = source.indexOf(substring);
  let expected = index2;
  let count = 0;
  let max = 0;
  if (typeof substring !== "string") {
    throw new TypeError("Expected substring");
  }
  while (index2 !== -1) {
    if (index2 === expected) {
      if (++count > max) {
        max = count;
      }
    } else {
      count = 1;
    }
    expected = index2 + substring.length;
    index2 = source.indexOf(substring, expected);
  }
  return max;
}
function formatCodeAsIndented(node2, state) {
  return Boolean(
    state.options.fences === false && node2.value && // If there’s no info…
    !node2.lang && // And there’s a non-whitespace character…
    /[^ \r\n]/.test(node2.value) && // And the value doesn’t start or end in a blank…
    !/^[\t ]*(?:[\r\n]|$)|(?:^|[\r\n])[\t ]*$/.test(node2.value)
  );
}
function checkFence(state) {
  const marker = state.options.fence || "`";
  if (marker !== "`" && marker !== "~") {
    throw new Error(
      "Cannot serialize code with `" + marker + "` for `options.fence`, expected `` ` `` or `~`"
    );
  }
  return marker;
}
function code$2(node2, _2, state, info) {
  const marker = checkFence(state);
  const raw = node2.value || "";
  const suffix = marker === "`" ? "GraveAccent" : "Tilde";
  if (formatCodeAsIndented(node2, state)) {
    const exit3 = state.enter("codeIndented");
    const value2 = state.indentLines(raw, map);
    exit3();
    return value2;
  }
  const tracker = state.createTracker(info);
  const sequence = marker.repeat(Math.max(longestStreak(raw, marker) + 1, 3));
  const exit2 = state.enter("codeFenced");
  let value = tracker.move(sequence);
  if (node2.lang) {
    const subexit = state.enter(`codeFencedLang${suffix}`);
    value += tracker.move(
      state.safe(node2.lang, {
        before: value,
        after: " ",
        encode: ["`"],
        ...tracker.current()
      })
    );
    subexit();
  }
  if (node2.lang && node2.meta) {
    const subexit = state.enter(`codeFencedMeta${suffix}`);
    value += tracker.move(" ");
    value += tracker.move(
      state.safe(node2.meta, {
        before: value,
        after: "\n",
        encode: ["`"],
        ...tracker.current()
      })
    );
    subexit();
  }
  value += tracker.move("\n");
  if (raw) {
    value += tracker.move(raw + "\n");
  }
  value += tracker.move(sequence);
  exit2();
  return value;
}
function map(line, _2, blank) {
  return (blank ? "" : "    ") + line;
}
function checkQuote(state) {
  const marker = state.options.quote || '"';
  if (marker !== '"' && marker !== "'") {
    throw new Error(
      "Cannot serialize title with `" + marker + "` for `options.quote`, expected `\"`, or `'`"
    );
  }
  return marker;
}
function definition(node2, _2, state, info) {
  const quote = checkQuote(state);
  const suffix = quote === '"' ? "Quote" : "Apostrophe";
  const exit2 = state.enter("definition");
  let subexit = state.enter("label");
  const tracker = state.createTracker(info);
  let value = tracker.move("[");
  value += tracker.move(
    state.safe(state.associationId(node2), {
      before: value,
      after: "]",
      ...tracker.current()
    })
  );
  value += tracker.move("]: ");
  subexit();
  if (
    // If there’s no url, or…
    !node2.url || // If there are control characters or whitespace.
    /[\0- \u007F]/.test(node2.url)
  ) {
    subexit = state.enter("destinationLiteral");
    value += tracker.move("<");
    value += tracker.move(
      state.safe(node2.url, { before: value, after: ">", ...tracker.current() })
    );
    value += tracker.move(">");
  } else {
    subexit = state.enter("destinationRaw");
    value += tracker.move(
      state.safe(node2.url, {
        before: value,
        after: node2.title ? " " : "\n",
        ...tracker.current()
      })
    );
  }
  subexit();
  if (node2.title) {
    subexit = state.enter(`title${suffix}`);
    value += tracker.move(" " + quote);
    value += tracker.move(
      state.safe(node2.title, {
        before: value,
        after: quote,
        ...tracker.current()
      })
    );
    value += tracker.move(quote);
    subexit();
  }
  exit2();
  return value;
}
function checkEmphasis(state) {
  const marker = state.options.emphasis || "*";
  if (marker !== "*" && marker !== "_") {
    throw new Error(
      "Cannot serialize emphasis with `" + marker + "` for `options.emphasis`, expected `*`, or `_`"
    );
  }
  return marker;
}
function encodeCharacterReference(code2) {
  return "&#x" + code2.toString(16).toUpperCase() + ";";
}
function encodeInfo(outside, inside, marker) {
  const outsideKind = classifyCharacter(outside);
  const insideKind = classifyCharacter(inside);
  if (outsideKind === void 0) {
    return insideKind === void 0 ? (
      // Letter inside:
      // we have to encode *both* letters for `_` as it is looser.
      // it already forms for `*` (and GFMs `~`).
      marker === "_" ? { inside: true, outside: true } : { inside: false, outside: false }
    ) : insideKind === 1 ? (
      // Whitespace inside: encode both (letter, whitespace).
      { inside: true, outside: true }
    ) : (
      // Punctuation inside: encode outer (letter)
      { inside: false, outside: true }
    );
  }
  if (outsideKind === 1) {
    return insideKind === void 0 ? (
      // Letter inside: already forms.
      { inside: false, outside: false }
    ) : insideKind === 1 ? (
      // Whitespace inside: encode both (whitespace).
      { inside: true, outside: true }
    ) : (
      // Punctuation inside: already forms.
      { inside: false, outside: false }
    );
  }
  return insideKind === void 0 ? (
    // Letter inside: already forms.
    { inside: false, outside: false }
  ) : insideKind === 1 ? (
    // Whitespace inside: encode inner (whitespace).
    { inside: true, outside: false }
  ) : (
    // Punctuation inside: already forms.
    { inside: false, outside: false }
  );
}
emphasis.peek = emphasisPeek;
function emphasis(node2, _2, state, info) {
  const marker = checkEmphasis(state);
  const exit2 = state.enter("emphasis");
  const tracker = state.createTracker(info);
  const before = tracker.move(marker);
  let between = tracker.move(
    state.containerPhrasing(node2, {
      after: marker,
      before,
      ...tracker.current()
    })
  );
  const betweenHead = between.charCodeAt(0);
  const open = encodeInfo(
    info.before.charCodeAt(info.before.length - 1),
    betweenHead,
    marker
  );
  if (open.inside) {
    between = encodeCharacterReference(betweenHead) + between.slice(1);
  }
  const betweenTail = between.charCodeAt(between.length - 1);
  const close = encodeInfo(info.after.charCodeAt(0), betweenTail, marker);
  if (close.inside) {
    between = between.slice(0, -1) + encodeCharacterReference(betweenTail);
  }
  const after2 = tracker.move(marker);
  exit2();
  state.attentionEncodeSurroundingInfo = {
    after: close.outside,
    before: open.outside
  };
  return before + between + after2;
}
function emphasisPeek(_2, _1, state) {
  return state.options.emphasis || "*";
}
function formatHeadingAsSetext(node2, state) {
  let literalWithBreak = false;
  visit(node2, function(node3) {
    if ("value" in node3 && /\r?\n|\r/.test(node3.value) || node3.type === "break") {
      literalWithBreak = true;
      return EXIT;
    }
  });
  return Boolean(
    (!node2.depth || node2.depth < 3) && toString$1(node2) && (state.options.setext || literalWithBreak)
  );
}
function heading(node2, _2, state, info) {
  const rank = Math.max(Math.min(6, node2.depth || 1), 1);
  const tracker = state.createTracker(info);
  if (formatHeadingAsSetext(node2, state)) {
    const exit3 = state.enter("headingSetext");
    const subexit2 = state.enter("phrasing");
    const value2 = state.containerPhrasing(node2, {
      ...tracker.current(),
      before: "\n",
      after: "\n"
    });
    subexit2();
    exit3();
    return value2 + "\n" + (rank === 1 ? "=" : "-").repeat(
      // The whole size…
      value2.length - // Minus the position of the character after the last EOL (or
      // 0 if there is none)…
      (Math.max(value2.lastIndexOf("\r"), value2.lastIndexOf("\n")) + 1)
    );
  }
  const sequence = "#".repeat(rank);
  const exit2 = state.enter("headingAtx");
  const subexit = state.enter("phrasing");
  tracker.move(sequence + " ");
  let value = state.containerPhrasing(node2, {
    before: "# ",
    after: "\n",
    ...tracker.current()
  });
  if (/^[\t ]/.test(value)) {
    value = encodeCharacterReference(value.charCodeAt(0)) + value.slice(1);
  }
  value = value ? sequence + " " + value : sequence;
  if (state.options.closeAtx) {
    value += " " + sequence;
  }
  subexit();
  exit2();
  return value;
}
html$2.peek = htmlPeek;
function html$2(node2) {
  return node2.value || "";
}
function htmlPeek() {
  return "<";
}
image.peek = imagePeek;
function image(node2, _2, state, info) {
  const quote = checkQuote(state);
  const suffix = quote === '"' ? "Quote" : "Apostrophe";
  const exit2 = state.enter("image");
  let subexit = state.enter("label");
  const tracker = state.createTracker(info);
  let value = tracker.move("![");
  value += tracker.move(
    state.safe(node2.alt, { before: value, after: "]", ...tracker.current() })
  );
  value += tracker.move("](");
  subexit();
  if (
    // If there’s no url but there is a title…
    !node2.url && node2.title || // If there are control characters or whitespace.
    /[\0- \u007F]/.test(node2.url)
  ) {
    subexit = state.enter("destinationLiteral");
    value += tracker.move("<");
    value += tracker.move(
      state.safe(node2.url, { before: value, after: ">", ...tracker.current() })
    );
    value += tracker.move(">");
  } else {
    subexit = state.enter("destinationRaw");
    value += tracker.move(
      state.safe(node2.url, {
        before: value,
        after: node2.title ? " " : ")",
        ...tracker.current()
      })
    );
  }
  subexit();
  if (node2.title) {
    subexit = state.enter(`title${suffix}`);
    value += tracker.move(" " + quote);
    value += tracker.move(
      state.safe(node2.title, {
        before: value,
        after: quote,
        ...tracker.current()
      })
    );
    value += tracker.move(quote);
    subexit();
  }
  value += tracker.move(")");
  exit2();
  return value;
}
function imagePeek() {
  return "!";
}
imageReference.peek = imageReferencePeek;
function imageReference(node2, _2, state, info) {
  const type = node2.referenceType;
  const exit2 = state.enter("imageReference");
  let subexit = state.enter("label");
  const tracker = state.createTracker(info);
  let value = tracker.move("![");
  const alt = state.safe(node2.alt, {
    before: value,
    after: "]",
    ...tracker.current()
  });
  value += tracker.move(alt + "][");
  subexit();
  const stack = state.stack;
  state.stack = [];
  subexit = state.enter("reference");
  const reference = state.safe(state.associationId(node2), {
    before: value,
    after: "]",
    ...tracker.current()
  });
  subexit();
  state.stack = stack;
  exit2();
  if (type === "full" || !alt || alt !== reference) {
    value += tracker.move(reference + "]");
  } else if (type === "shortcut") {
    value = value.slice(0, -1);
  } else {
    value += tracker.move("]");
  }
  return value;
}
function imageReferencePeek() {
  return "!";
}
inlineCode.peek = inlineCodePeek;
function inlineCode(node2, _2, state) {
  let value = node2.value || "";
  let sequence = "`";
  let index2 = -1;
  while (new RegExp("(^|[^`])" + sequence + "([^`]|$)").test(value)) {
    sequence += "`";
  }
  if (/[^ \r\n]/.test(value) && (/^[ \r\n]/.test(value) && /[ \r\n]$/.test(value) || /^`|`$/.test(value))) {
    value = " " + value + " ";
  }
  while (++index2 < state.unsafe.length) {
    const pattern = state.unsafe[index2];
    const expression = state.compilePattern(pattern);
    let match2;
    if (!pattern.atBreak) continue;
    while (match2 = expression.exec(value)) {
      let position2 = match2.index;
      if (value.charCodeAt(position2) === 10 && value.charCodeAt(position2 - 1) === 13) {
        position2--;
      }
      value = value.slice(0, position2) + " " + value.slice(match2.index + 1);
    }
  }
  return sequence + value + sequence;
}
function inlineCodePeek() {
  return "`";
}
function formatLinkAsAutolink(node2, state) {
  const raw = toString$1(node2);
  return Boolean(
    !state.options.resourceLink && // If there’s a url…
    node2.url && // And there’s a no title…
    !node2.title && // And the content of `node` is a single text node…
    node2.children && node2.children.length === 1 && node2.children[0].type === "text" && // And if the url is the same as the content…
    (raw === node2.url || "mailto:" + raw === node2.url) && // And that starts w/ a protocol…
    /^[a-z][a-z+.-]+:/i.test(node2.url) && // And that doesn’t contain ASCII control codes (character escapes and
    // references don’t work), space, or angle brackets…
    !/[\0- <>\u007F]/.test(node2.url)
  );
}
link.peek = linkPeek;
function link(node2, _2, state, info) {
  const quote = checkQuote(state);
  const suffix = quote === '"' ? "Quote" : "Apostrophe";
  const tracker = state.createTracker(info);
  let exit2;
  let subexit;
  if (formatLinkAsAutolink(node2, state)) {
    const stack = state.stack;
    state.stack = [];
    exit2 = state.enter("autolink");
    let value2 = tracker.move("<");
    value2 += tracker.move(
      state.containerPhrasing(node2, {
        before: value2,
        after: ">",
        ...tracker.current()
      })
    );
    value2 += tracker.move(">");
    exit2();
    state.stack = stack;
    return value2;
  }
  exit2 = state.enter("link");
  subexit = state.enter("label");
  let value = tracker.move("[");
  value += tracker.move(
    state.containerPhrasing(node2, {
      before: value,
      after: "](",
      ...tracker.current()
    })
  );
  value += tracker.move("](");
  subexit();
  if (
    // If there’s no url but there is a title…
    !node2.url && node2.title || // If there are control characters or whitespace.
    /[\0- \u007F]/.test(node2.url)
  ) {
    subexit = state.enter("destinationLiteral");
    value += tracker.move("<");
    value += tracker.move(
      state.safe(node2.url, { before: value, after: ">", ...tracker.current() })
    );
    value += tracker.move(">");
  } else {
    subexit = state.enter("destinationRaw");
    value += tracker.move(
      state.safe(node2.url, {
        before: value,
        after: node2.title ? " " : ")",
        ...tracker.current()
      })
    );
  }
  subexit();
  if (node2.title) {
    subexit = state.enter(`title${suffix}`);
    value += tracker.move(" " + quote);
    value += tracker.move(
      state.safe(node2.title, {
        before: value,
        after: quote,
        ...tracker.current()
      })
    );
    value += tracker.move(quote);
    subexit();
  }
  value += tracker.move(")");
  exit2();
  return value;
}
function linkPeek(node2, _2, state) {
  return formatLinkAsAutolink(node2, state) ? "<" : "[";
}
linkReference.peek = linkReferencePeek;
function linkReference(node2, _2, state, info) {
  const type = node2.referenceType;
  const exit2 = state.enter("linkReference");
  let subexit = state.enter("label");
  const tracker = state.createTracker(info);
  let value = tracker.move("[");
  const text2 = state.containerPhrasing(node2, {
    before: value,
    after: "]",
    ...tracker.current()
  });
  value += tracker.move(text2 + "][");
  subexit();
  const stack = state.stack;
  state.stack = [];
  subexit = state.enter("reference");
  const reference = state.safe(state.associationId(node2), {
    before: value,
    after: "]",
    ...tracker.current()
  });
  subexit();
  state.stack = stack;
  exit2();
  if (type === "full" || !text2 || text2 !== reference) {
    value += tracker.move(reference + "]");
  } else if (type === "shortcut") {
    value = value.slice(0, -1);
  } else {
    value += tracker.move("]");
  }
  return value;
}
function linkReferencePeek() {
  return "[";
}
function checkBullet(state) {
  const marker = state.options.bullet || "*";
  if (marker !== "*" && marker !== "+" && marker !== "-") {
    throw new Error(
      "Cannot serialize items with `" + marker + "` for `options.bullet`, expected `*`, `+`, or `-`"
    );
  }
  return marker;
}
function checkBulletOther(state) {
  const bullet = checkBullet(state);
  const bulletOther = state.options.bulletOther;
  if (!bulletOther) {
    return bullet === "*" ? "-" : "*";
  }
  if (bulletOther !== "*" && bulletOther !== "+" && bulletOther !== "-") {
    throw new Error(
      "Cannot serialize items with `" + bulletOther + "` for `options.bulletOther`, expected `*`, `+`, or `-`"
    );
  }
  if (bulletOther === bullet) {
    throw new Error(
      "Expected `bullet` (`" + bullet + "`) and `bulletOther` (`" + bulletOther + "`) to be different"
    );
  }
  return bulletOther;
}
function checkBulletOrdered(state) {
  const marker = state.options.bulletOrdered || ".";
  if (marker !== "." && marker !== ")") {
    throw new Error(
      "Cannot serialize items with `" + marker + "` for `options.bulletOrdered`, expected `.` or `)`"
    );
  }
  return marker;
}
function checkRule(state) {
  const marker = state.options.rule || "*";
  if (marker !== "*" && marker !== "-" && marker !== "_") {
    throw new Error(
      "Cannot serialize rules with `" + marker + "` for `options.rule`, expected `*`, `-`, or `_`"
    );
  }
  return marker;
}
function list(node2, parent, state, info) {
  const exit2 = state.enter("list");
  const bulletCurrent = state.bulletCurrent;
  let bullet = node2.ordered ? checkBulletOrdered(state) : checkBullet(state);
  const bulletOther = node2.ordered ? bullet === "." ? ")" : "." : checkBulletOther(state);
  let useDifferentMarker = parent && state.bulletLastUsed ? bullet === state.bulletLastUsed : false;
  if (!node2.ordered) {
    const firstListItem = node2.children ? node2.children[0] : void 0;
    if (
      // Bullet could be used as a thematic break marker:
      (bullet === "*" || bullet === "-") && // Empty first list item:
      firstListItem && (!firstListItem.children || !firstListItem.children[0]) && // Directly in two other list items:
      state.stack[state.stack.length - 1] === "list" && state.stack[state.stack.length - 2] === "listItem" && state.stack[state.stack.length - 3] === "list" && state.stack[state.stack.length - 4] === "listItem" && // That are each the first child.
      state.indexStack[state.indexStack.length - 1] === 0 && state.indexStack[state.indexStack.length - 2] === 0 && state.indexStack[state.indexStack.length - 3] === 0
    ) {
      useDifferentMarker = true;
    }
    if (checkRule(state) === bullet && firstListItem) {
      let index2 = -1;
      while (++index2 < node2.children.length) {
        const item = node2.children[index2];
        if (item && item.type === "listItem" && item.children && item.children[0] && item.children[0].type === "thematicBreak") {
          useDifferentMarker = true;
          break;
        }
      }
    }
  }
  if (useDifferentMarker) {
    bullet = bulletOther;
  }
  state.bulletCurrent = bullet;
  const value = state.containerFlow(node2, info);
  state.bulletLastUsed = bullet;
  state.bulletCurrent = bulletCurrent;
  exit2();
  return value;
}
function checkListItemIndent(state) {
  const style = state.options.listItemIndent || "one";
  if (style !== "tab" && style !== "one" && style !== "mixed") {
    throw new Error(
      "Cannot serialize items with `" + style + "` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`"
    );
  }
  return style;
}
function listItem(node2, parent, state, info) {
  const listItemIndent = checkListItemIndent(state);
  let bullet = state.bulletCurrent || checkBullet(state);
  if (parent && parent.type === "list" && parent.ordered) {
    bullet = (typeof parent.start === "number" && parent.start > -1 ? parent.start : 1) + (state.options.incrementListMarker === false ? 0 : parent.children.indexOf(node2)) + bullet;
  }
  let size2 = bullet.length + 1;
  if (listItemIndent === "tab" || listItemIndent === "mixed" && (parent && parent.type === "list" && parent.spread || node2.spread)) {
    size2 = Math.ceil(size2 / 4) * 4;
  }
  const tracker = state.createTracker(info);
  tracker.move(bullet + " ".repeat(size2 - bullet.length));
  tracker.shift(size2);
  const exit2 = state.enter("listItem");
  const value = state.indentLines(
    state.containerFlow(node2, tracker.current()),
    map2
  );
  exit2();
  return value;
  function map2(line, index2, blank) {
    if (index2) {
      return (blank ? "" : " ".repeat(size2)) + line;
    }
    return (blank ? bullet : bullet + " ".repeat(size2 - bullet.length)) + line;
  }
}
function paragraph(node2, _2, state, info) {
  const exit2 = state.enter("paragraph");
  const subexit = state.enter("phrasing");
  const value = state.containerPhrasing(node2, info);
  subexit();
  exit2();
  return value;
}
const phrasing = (
  /** @type {(node?: unknown) => node is Exclude<PhrasingContent, Html>} */
  convert([
    "break",
    "delete",
    "emphasis",
    // To do: next major: removed since footnotes were added to GFM.
    "footnote",
    "footnoteReference",
    "image",
    "imageReference",
    "inlineCode",
    // Enabled by `mdast-util-math`:
    "inlineMath",
    "link",
    "linkReference",
    // Enabled by `mdast-util-mdx`:
    "mdxJsxTextElement",
    // Enabled by `mdast-util-mdx`:
    "mdxTextExpression",
    "strong",
    "text",
    // Enabled by `mdast-util-directive`:
    "textDirective"
  ])
);
function root(node2, _2, state, info) {
  const hasPhrasing = node2.children.some(function(d) {
    return phrasing(d);
  });
  const container = hasPhrasing ? state.containerPhrasing : state.containerFlow;
  return container.call(state, node2, info);
}
function checkStrong(state) {
  const marker = state.options.strong || "*";
  if (marker !== "*" && marker !== "_") {
    throw new Error(
      "Cannot serialize strong with `" + marker + "` for `options.strong`, expected `*`, or `_`"
    );
  }
  return marker;
}
strong.peek = strongPeek;
function strong(node2, _2, state, info) {
  const marker = checkStrong(state);
  const exit2 = state.enter("strong");
  const tracker = state.createTracker(info);
  const before = tracker.move(marker + marker);
  let between = tracker.move(
    state.containerPhrasing(node2, {
      after: marker,
      before,
      ...tracker.current()
    })
  );
  const betweenHead = between.charCodeAt(0);
  const open = encodeInfo(
    info.before.charCodeAt(info.before.length - 1),
    betweenHead,
    marker
  );
  if (open.inside) {
    between = encodeCharacterReference(betweenHead) + between.slice(1);
  }
  const betweenTail = between.charCodeAt(between.length - 1);
  const close = encodeInfo(info.after.charCodeAt(0), betweenTail, marker);
  if (close.inside) {
    between = between.slice(0, -1) + encodeCharacterReference(betweenTail);
  }
  const after2 = tracker.move(marker + marker);
  exit2();
  state.attentionEncodeSurroundingInfo = {
    after: close.outside,
    before: open.outside
  };
  return before + between + after2;
}
function strongPeek(_2, _1, state) {
  return state.options.strong || "*";
}
function text$2(node2, _2, state, info) {
  return state.safe(node2.value, info);
}
function checkRuleRepetition(state) {
  const repetition = state.options.ruleRepetition || 3;
  if (repetition < 3) {
    throw new Error(
      "Cannot serialize rules with repetition `" + repetition + "` for `options.ruleRepetition`, expected `3` or more"
    );
  }
  return repetition;
}
function thematicBreak(_2, _1, state) {
  const value = (checkRule(state) + (state.options.ruleSpaces ? " " : "")).repeat(checkRuleRepetition(state));
  return state.options.ruleSpaces ? value.slice(0, -1) : value;
}
const handle = {
  blockquote,
  break: hardBreak,
  code: code$2,
  definition,
  emphasis,
  hardBreak,
  heading,
  html: html$2,
  image,
  imageReference,
  inlineCode,
  link,
  linkReference,
  list,
  listItem,
  paragraph,
  root,
  strong,
  text: text$2,
  thematicBreak
};
function gfmTableFromMarkdown() {
  return {
    enter: {
      table: enterTable,
      tableData: enterCell,
      tableHeader: enterCell,
      tableRow: enterRow
    },
    exit: {
      codeText: exitCodeText,
      table: exitTable,
      tableData: exit,
      tableHeader: exit,
      tableRow: exit
    }
  };
}
function enterTable(token) {
  const align = token._align;
  this.enter(
    {
      type: "table",
      align: align.map(function(d) {
        return d === "none" ? null : d;
      }),
      children: []
    },
    token
  );
  this.data.inTable = true;
}
function exitTable(token) {
  this.exit(token);
  this.data.inTable = void 0;
}
function enterRow(token) {
  this.enter({ type: "tableRow", children: [] }, token);
}
function exit(token) {
  this.exit(token);
}
function enterCell(token) {
  this.enter({ type: "tableCell", children: [] }, token);
}
function exitCodeText(token) {
  let value = this.resume();
  if (this.data.inTable) {
    value = value.replace(/\\([\\|])/g, replace);
  }
  const node2 = this.stack[this.stack.length - 1];
  ok$2(node2.type === "inlineCode");
  node2.value = value;
  this.exit(token);
}
function replace($0, $1) {
  return $1 === "|" ? $1 : $0;
}
function gfmTableToMarkdown(options) {
  const settings = options || {};
  const padding = settings.tableCellPadding;
  const alignDelimiters = settings.tablePipeAlign;
  const stringLength = settings.stringLength;
  const around = padding ? " " : "|";
  return {
    unsafe: [
      { character: "\r", inConstruct: "tableCell" },
      { character: "\n", inConstruct: "tableCell" },
      // A pipe, when followed by a tab or space (padding), or a dash or colon
      // (unpadded delimiter row), could result in a table.
      { atBreak: true, character: "|", after: "[	 :-]" },
      // A pipe in a cell must be encoded.
      { character: "|", inConstruct: "tableCell" },
      // A colon must be followed by a dash, in which case it could start a
      // delimiter row.
      { atBreak: true, character: ":", after: "-" },
      // A delimiter row can also start with a dash, when followed by more
      // dashes, a colon, or a pipe.
      // This is a stricter version than the built in check for lists, thematic
      // breaks, and setex heading underlines though:
      // <https://github.com/syntax-tree/mdast-util-to-markdown/blob/51a2038/lib/unsafe.js#L57>
      { atBreak: true, character: "-", after: "[:|-]" }
    ],
    handlers: {
      inlineCode: inlineCodeWithTable,
      table: handleTable,
      tableCell: handleTableCell,
      tableRow: handleTableRow
    }
  };
  function handleTable(node2, _2, state, info) {
    return serializeData(handleTableAsData(node2, state, info), node2.align);
  }
  function handleTableRow(node2, _2, state, info) {
    const row = handleTableRowAsData(node2, state, info);
    const value = serializeData([row]);
    return value.slice(0, value.indexOf("\n"));
  }
  function handleTableCell(node2, _2, state, info) {
    const exit2 = state.enter("tableCell");
    const subexit = state.enter("phrasing");
    const value = state.containerPhrasing(node2, {
      ...info,
      before: around,
      after: around
    });
    subexit();
    exit2();
    return value;
  }
  function serializeData(matrix, align) {
    return markdownTable(matrix, {
      align,
      // @ts-expect-error: `markdown-table` types should support `null`.
      alignDelimiters,
      // @ts-expect-error: `markdown-table` types should support `null`.
      padding,
      // @ts-expect-error: `markdown-table` types should support `null`.
      stringLength
    });
  }
  function handleTableAsData(node2, state, info) {
    const children = node2.children;
    let index2 = -1;
    const result = [];
    const subexit = state.enter("table");
    while (++index2 < children.length) {
      result[index2] = handleTableRowAsData(children[index2], state, info);
    }
    subexit();
    return result;
  }
  function handleTableRowAsData(node2, state, info) {
    const children = node2.children;
    let index2 = -1;
    const result = [];
    const subexit = state.enter("tableRow");
    while (++index2 < children.length) {
      result[index2] = handleTableCell(children[index2], node2, state, info);
    }
    subexit();
    return result;
  }
  function inlineCodeWithTable(node2, parent, state) {
    let value = handle.inlineCode(node2, parent, state);
    if (state.stack.includes("tableCell")) {
      value = value.replace(/\|/g, "\\$&");
    }
    return value;
  }
}
function gfmTaskListItemFromMarkdown() {
  return {
    exit: {
      taskListCheckValueChecked: exitCheck,
      taskListCheckValueUnchecked: exitCheck,
      paragraph: exitParagraphWithTaskListItem
    }
  };
}
function gfmTaskListItemToMarkdown() {
  return {
    unsafe: [{ atBreak: true, character: "-", after: "[:|-]" }],
    handlers: { listItem: listItemWithTaskListItem }
  };
}
function exitCheck(token) {
  const node2 = this.stack[this.stack.length - 2];
  ok$2(node2.type === "listItem");
  node2.checked = token.type === "taskListCheckValueChecked";
}
function exitParagraphWithTaskListItem(token) {
  const parent = this.stack[this.stack.length - 2];
  if (parent && parent.type === "listItem" && typeof parent.checked === "boolean") {
    const node2 = this.stack[this.stack.length - 1];
    ok$2(node2.type === "paragraph");
    const head = node2.children[0];
    if (head && head.type === "text") {
      const siblings = parent.children;
      let index2 = -1;
      let firstParaghraph;
      while (++index2 < siblings.length) {
        const sibling = siblings[index2];
        if (sibling.type === "paragraph") {
          firstParaghraph = sibling;
          break;
        }
      }
      if (firstParaghraph === node2) {
        head.value = head.value.slice(1);
        if (head.value.length === 0) {
          node2.children.shift();
        } else if (node2.position && head.position && typeof head.position.start.offset === "number") {
          head.position.start.column++;
          head.position.start.offset++;
          node2.position.start = Object.assign({}, head.position.start);
        }
      }
    }
  }
  this.exit(token);
}
function listItemWithTaskListItem(node2, parent, state, info) {
  const head = node2.children[0];
  const checkable = typeof node2.checked === "boolean" && head && head.type === "paragraph";
  const checkbox = "[" + (node2.checked ? "x" : " ") + "] ";
  const tracker = state.createTracker(info);
  if (checkable) {
    tracker.move(checkbox);
  }
  let value = handle.listItem(node2, parent, state, {
    ...info,
    ...tracker.current()
  });
  if (checkable) {
    value = value.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/, check);
  }
  return value;
  function check($0) {
    return $0 + checkbox;
  }
}
function gfmFromMarkdown() {
  return [
    gfmAutolinkLiteralFromMarkdown(),
    gfmFootnoteFromMarkdown(),
    gfmStrikethroughFromMarkdown(),
    gfmTableFromMarkdown(),
    gfmTaskListItemFromMarkdown()
  ];
}
function gfmToMarkdown(options) {
  return {
    extensions: [
      gfmAutolinkLiteralToMarkdown(),
      gfmFootnoteToMarkdown(options),
      gfmStrikethroughToMarkdown(),
      gfmTableToMarkdown(options),
      gfmTaskListItemToMarkdown()
    ]
  };
}
const wwwPrefix = {
  tokenize: tokenizeWwwPrefix,
  partial: true
};
const domain = {
  tokenize: tokenizeDomain,
  partial: true
};
const path = {
  tokenize: tokenizePath,
  partial: true
};
const trail = {
  tokenize: tokenizeTrail,
  partial: true
};
const emailDomainDotTrail = {
  tokenize: tokenizeEmailDomainDotTrail,
  partial: true
};
const wwwAutolink = {
  name: "wwwAutolink",
  tokenize: tokenizeWwwAutolink,
  previous: previousWww
};
const protocolAutolink = {
  name: "protocolAutolink",
  tokenize: tokenizeProtocolAutolink,
  previous: previousProtocol
};
const emailAutolink = {
  name: "emailAutolink",
  tokenize: tokenizeEmailAutolink,
  previous: previousEmail
};
const text$1 = {};
function gfmAutolinkLiteral() {
  return {
    text: text$1
  };
}
let code$1 = 48;
while (code$1 < 123) {
  text$1[code$1] = emailAutolink;
  code$1++;
  if (code$1 === 58) code$1 = 65;
  else if (code$1 === 91) code$1 = 97;
}
text$1[43] = emailAutolink;
text$1[45] = emailAutolink;
text$1[46] = emailAutolink;
text$1[95] = emailAutolink;
text$1[72] = [emailAutolink, protocolAutolink];
text$1[104] = [emailAutolink, protocolAutolink];
text$1[87] = [emailAutolink, wwwAutolink];
text$1[119] = [emailAutolink, wwwAutolink];
function tokenizeEmailAutolink(effects, ok2, nok) {
  const self2 = this;
  let dot;
  let data;
  return start;
  function start(code2) {
    if (!gfmAtext(code2) || !previousEmail.call(self2, self2.previous) || previousUnbalanced(self2.events)) {
      return nok(code2);
    }
    effects.enter("literalAutolink");
    effects.enter("literalAutolinkEmail");
    return atext(code2);
  }
  function atext(code2) {
    if (gfmAtext(code2)) {
      effects.consume(code2);
      return atext;
    }
    if (code2 === 64) {
      effects.consume(code2);
      return emailDomain;
    }
    return nok(code2);
  }
  function emailDomain(code2) {
    if (code2 === 46) {
      return effects.check(emailDomainDotTrail, emailDomainAfter, emailDomainDot)(code2);
    }
    if (code2 === 45 || code2 === 95 || asciiAlphanumeric(code2)) {
      data = true;
      effects.consume(code2);
      return emailDomain;
    }
    return emailDomainAfter(code2);
  }
  function emailDomainDot(code2) {
    effects.consume(code2);
    dot = true;
    return emailDomain;
  }
  function emailDomainAfter(code2) {
    if (data && dot && asciiAlpha(self2.previous)) {
      effects.exit("literalAutolinkEmail");
      effects.exit("literalAutolink");
      return ok2(code2);
    }
    return nok(code2);
  }
}
function tokenizeWwwAutolink(effects, ok2, nok) {
  const self2 = this;
  return wwwStart;
  function wwwStart(code2) {
    if (code2 !== 87 && code2 !== 119 || !previousWww.call(self2, self2.previous) || previousUnbalanced(self2.events)) {
      return nok(code2);
    }
    effects.enter("literalAutolink");
    effects.enter("literalAutolinkWww");
    return effects.check(wwwPrefix, effects.attempt(domain, effects.attempt(path, wwwAfter), nok), nok)(code2);
  }
  function wwwAfter(code2) {
    effects.exit("literalAutolinkWww");
    effects.exit("literalAutolink");
    return ok2(code2);
  }
}
function tokenizeProtocolAutolink(effects, ok2, nok) {
  const self2 = this;
  let buffer = "";
  let seen = false;
  return protocolStart;
  function protocolStart(code2) {
    if ((code2 === 72 || code2 === 104) && previousProtocol.call(self2, self2.previous) && !previousUnbalanced(self2.events)) {
      effects.enter("literalAutolink");
      effects.enter("literalAutolinkHttp");
      buffer += String.fromCodePoint(code2);
      effects.consume(code2);
      return protocolPrefixInside;
    }
    return nok(code2);
  }
  function protocolPrefixInside(code2) {
    if (asciiAlpha(code2) && buffer.length < 5) {
      buffer += String.fromCodePoint(code2);
      effects.consume(code2);
      return protocolPrefixInside;
    }
    if (code2 === 58) {
      const protocol = buffer.toLowerCase();
      if (protocol === "http" || protocol === "https") {
        effects.consume(code2);
        return protocolSlashesInside;
      }
    }
    return nok(code2);
  }
  function protocolSlashesInside(code2) {
    if (code2 === 47) {
      effects.consume(code2);
      if (seen) {
        return afterProtocol;
      }
      seen = true;
      return protocolSlashesInside;
    }
    return nok(code2);
  }
  function afterProtocol(code2) {
    return code2 === null || asciiControl(code2) || markdownLineEndingOrSpace(code2) || unicodeWhitespace(code2) || unicodePunctuation(code2) ? nok(code2) : effects.attempt(domain, effects.attempt(path, protocolAfter), nok)(code2);
  }
  function protocolAfter(code2) {
    effects.exit("literalAutolinkHttp");
    effects.exit("literalAutolink");
    return ok2(code2);
  }
}
function tokenizeWwwPrefix(effects, ok2, nok) {
  let size2 = 0;
  return wwwPrefixInside;
  function wwwPrefixInside(code2) {
    if ((code2 === 87 || code2 === 119) && size2 < 3) {
      size2++;
      effects.consume(code2);
      return wwwPrefixInside;
    }
    if (code2 === 46 && size2 === 3) {
      effects.consume(code2);
      return wwwPrefixAfter;
    }
    return nok(code2);
  }
  function wwwPrefixAfter(code2) {
    return code2 === null ? nok(code2) : ok2(code2);
  }
}
function tokenizeDomain(effects, ok2, nok) {
  let underscoreInLastSegment;
  let underscoreInLastLastSegment;
  let seen;
  return domainInside;
  function domainInside(code2) {
    if (code2 === 46 || code2 === 95) {
      return effects.check(trail, domainAfter, domainAtPunctuation)(code2);
    }
    if (code2 === null || markdownLineEndingOrSpace(code2) || unicodeWhitespace(code2) || code2 !== 45 && unicodePunctuation(code2)) {
      return domainAfter(code2);
    }
    seen = true;
    effects.consume(code2);
    return domainInside;
  }
  function domainAtPunctuation(code2) {
    if (code2 === 95) {
      underscoreInLastSegment = true;
    } else {
      underscoreInLastLastSegment = underscoreInLastSegment;
      underscoreInLastSegment = void 0;
    }
    effects.consume(code2);
    return domainInside;
  }
  function domainAfter(code2) {
    if (underscoreInLastLastSegment || underscoreInLastSegment || !seen) {
      return nok(code2);
    }
    return ok2(code2);
  }
}
function tokenizePath(effects, ok2) {
  let sizeOpen = 0;
  let sizeClose = 0;
  return pathInside;
  function pathInside(code2) {
    if (code2 === 40) {
      sizeOpen++;
      effects.consume(code2);
      return pathInside;
    }
    if (code2 === 41 && sizeClose < sizeOpen) {
      return pathAtPunctuation(code2);
    }
    if (code2 === 33 || code2 === 34 || code2 === 38 || code2 === 39 || code2 === 41 || code2 === 42 || code2 === 44 || code2 === 46 || code2 === 58 || code2 === 59 || code2 === 60 || code2 === 63 || code2 === 93 || code2 === 95 || code2 === 126) {
      return effects.check(trail, ok2, pathAtPunctuation)(code2);
    }
    if (code2 === null || markdownLineEndingOrSpace(code2) || unicodeWhitespace(code2)) {
      return ok2(code2);
    }
    effects.consume(code2);
    return pathInside;
  }
  function pathAtPunctuation(code2) {
    if (code2 === 41) {
      sizeClose++;
    }
    effects.consume(code2);
    return pathInside;
  }
}
function tokenizeTrail(effects, ok2, nok) {
  return trail2;
  function trail2(code2) {
    if (code2 === 33 || code2 === 34 || code2 === 39 || code2 === 41 || code2 === 42 || code2 === 44 || code2 === 46 || code2 === 58 || code2 === 59 || code2 === 63 || code2 === 95 || code2 === 126) {
      effects.consume(code2);
      return trail2;
    }
    if (code2 === 38) {
      effects.consume(code2);
      return trailCharacterReferenceStart;
    }
    if (code2 === 93) {
      effects.consume(code2);
      return trailBracketAfter;
    }
    if (
      // `<` is an end.
      code2 === 60 || // So is whitespace.
      code2 === null || markdownLineEndingOrSpace(code2) || unicodeWhitespace(code2)
    ) {
      return ok2(code2);
    }
    return nok(code2);
  }
  function trailBracketAfter(code2) {
    if (code2 === null || code2 === 40 || code2 === 91 || markdownLineEndingOrSpace(code2) || unicodeWhitespace(code2)) {
      return ok2(code2);
    }
    return trail2(code2);
  }
  function trailCharacterReferenceStart(code2) {
    return asciiAlpha(code2) ? trailCharacterReferenceInside(code2) : nok(code2);
  }
  function trailCharacterReferenceInside(code2) {
    if (code2 === 59) {
      effects.consume(code2);
      return trail2;
    }
    if (asciiAlpha(code2)) {
      effects.consume(code2);
      return trailCharacterReferenceInside;
    }
    return nok(code2);
  }
}
function tokenizeEmailDomainDotTrail(effects, ok2, nok) {
  return start;
  function start(code2) {
    effects.consume(code2);
    return after2;
  }
  function after2(code2) {
    return asciiAlphanumeric(code2) ? nok(code2) : ok2(code2);
  }
}
function previousWww(code2) {
  return code2 === null || code2 === 40 || code2 === 42 || code2 === 95 || code2 === 91 || code2 === 93 || code2 === 126 || markdownLineEndingOrSpace(code2);
}
function previousProtocol(code2) {
  return !asciiAlpha(code2);
}
function previousEmail(code2) {
  return !(code2 === 47 || gfmAtext(code2));
}
function gfmAtext(code2) {
  return code2 === 43 || code2 === 45 || code2 === 46 || code2 === 95 || asciiAlphanumeric(code2);
}
function previousUnbalanced(events) {
  let index2 = events.length;
  let result = false;
  while (index2--) {
    const token = events[index2][1];
    if ((token.type === "labelLink" || token.type === "labelImage") && !token._balanced) {
      result = true;
      break;
    }
    if (token._gfmAutolinkLiteralWalkedInto) {
      result = false;
      break;
    }
  }
  if (events.length > 0 && !result) {
    events[events.length - 1][1]._gfmAutolinkLiteralWalkedInto = true;
  }
  return result;
}
const indent = {
  tokenize: tokenizeIndent,
  partial: true
};
function gfmFootnote() {
  return {
    document: {
      [91]: {
        name: "gfmFootnoteDefinition",
        tokenize: tokenizeDefinitionStart,
        continuation: {
          tokenize: tokenizeDefinitionContinuation
        },
        exit: gfmFootnoteDefinitionEnd
      }
    },
    text: {
      [91]: {
        name: "gfmFootnoteCall",
        tokenize: tokenizeGfmFootnoteCall
      },
      [93]: {
        name: "gfmPotentialFootnoteCall",
        add: "after",
        tokenize: tokenizePotentialGfmFootnoteCall,
        resolveTo: resolveToPotentialGfmFootnoteCall
      }
    }
  };
}
function tokenizePotentialGfmFootnoteCall(effects, ok2, nok) {
  const self2 = this;
  let index2 = self2.events.length;
  const defined = self2.parser.gfmFootnotes || (self2.parser.gfmFootnotes = []);
  let labelStart;
  while (index2--) {
    const token = self2.events[index2][1];
    if (token.type === "labelImage") {
      labelStart = token;
      break;
    }
    if (token.type === "gfmFootnoteCall" || token.type === "labelLink" || token.type === "label" || token.type === "image" || token.type === "link") {
      break;
    }
  }
  return start;
  function start(code2) {
    if (!labelStart || !labelStart._balanced) {
      return nok(code2);
    }
    const id = normalizeIdentifier(self2.sliceSerialize({
      start: labelStart.end,
      end: self2.now()
    }));
    if (id.codePointAt(0) !== 94 || !defined.includes(id.slice(1))) {
      return nok(code2);
    }
    effects.enter("gfmFootnoteCallLabelMarker");
    effects.consume(code2);
    effects.exit("gfmFootnoteCallLabelMarker");
    return ok2(code2);
  }
}
function resolveToPotentialGfmFootnoteCall(events, context) {
  let index2 = events.length;
  while (index2--) {
    if (events[index2][1].type === "labelImage" && events[index2][0] === "enter") {
      events[index2][1];
      break;
    }
  }
  events[index2 + 1][1].type = "data";
  events[index2 + 3][1].type = "gfmFootnoteCallLabelMarker";
  const call = {
    type: "gfmFootnoteCall",
    start: Object.assign({}, events[index2 + 3][1].start),
    end: Object.assign({}, events[events.length - 1][1].end)
  };
  const marker = {
    type: "gfmFootnoteCallMarker",
    start: Object.assign({}, events[index2 + 3][1].end),
    end: Object.assign({}, events[index2 + 3][1].end)
  };
  marker.end.column++;
  marker.end.offset++;
  marker.end._bufferIndex++;
  const string2 = {
    type: "gfmFootnoteCallString",
    start: Object.assign({}, marker.end),
    end: Object.assign({}, events[events.length - 1][1].start)
  };
  const chunk = {
    type: "chunkString",
    contentType: "string",
    start: Object.assign({}, string2.start),
    end: Object.assign({}, string2.end)
  };
  const replacement = [
    // Take the `labelImageMarker` (now `data`, the `!`)
    events[index2 + 1],
    events[index2 + 2],
    ["enter", call, context],
    // The `[`
    events[index2 + 3],
    events[index2 + 4],
    // The `^`.
    ["enter", marker, context],
    ["exit", marker, context],
    // Everything in between.
    ["enter", string2, context],
    ["enter", chunk, context],
    ["exit", chunk, context],
    ["exit", string2, context],
    // The ending (`]`, properly parsed and labelled).
    events[events.length - 2],
    events[events.length - 1],
    ["exit", call, context]
  ];
  events.splice(index2, events.length - index2 + 1, ...replacement);
  return events;
}
function tokenizeGfmFootnoteCall(effects, ok2, nok) {
  const self2 = this;
  const defined = self2.parser.gfmFootnotes || (self2.parser.gfmFootnotes = []);
  let size2 = 0;
  let data;
  return start;
  function start(code2) {
    effects.enter("gfmFootnoteCall");
    effects.enter("gfmFootnoteCallLabelMarker");
    effects.consume(code2);
    effects.exit("gfmFootnoteCallLabelMarker");
    return callStart;
  }
  function callStart(code2) {
    if (code2 !== 94) return nok(code2);
    effects.enter("gfmFootnoteCallMarker");
    effects.consume(code2);
    effects.exit("gfmFootnoteCallMarker");
    effects.enter("gfmFootnoteCallString");
    effects.enter("chunkString").contentType = "string";
    return callData;
  }
  function callData(code2) {
    if (
      // Too long.
      size2 > 999 || // Closing brace with nothing.
      code2 === 93 && !data || // Space or tab is not supported by GFM for some reason.
      // `\n` and `[` not being supported makes sense.
      code2 === null || code2 === 91 || markdownLineEndingOrSpace(code2)
    ) {
      return nok(code2);
    }
    if (code2 === 93) {
      effects.exit("chunkString");
      const token = effects.exit("gfmFootnoteCallString");
      if (!defined.includes(normalizeIdentifier(self2.sliceSerialize(token)))) {
        return nok(code2);
      }
      effects.enter("gfmFootnoteCallLabelMarker");
      effects.consume(code2);
      effects.exit("gfmFootnoteCallLabelMarker");
      effects.exit("gfmFootnoteCall");
      return ok2;
    }
    if (!markdownLineEndingOrSpace(code2)) {
      data = true;
    }
    size2++;
    effects.consume(code2);
    return code2 === 92 ? callEscape : callData;
  }
  function callEscape(code2) {
    if (code2 === 91 || code2 === 92 || code2 === 93) {
      effects.consume(code2);
      size2++;
      return callData;
    }
    return callData(code2);
  }
}
function tokenizeDefinitionStart(effects, ok2, nok) {
  const self2 = this;
  const defined = self2.parser.gfmFootnotes || (self2.parser.gfmFootnotes = []);
  let identifier;
  let size2 = 0;
  let data;
  return start;
  function start(code2) {
    effects.enter("gfmFootnoteDefinition")._container = true;
    effects.enter("gfmFootnoteDefinitionLabel");
    effects.enter("gfmFootnoteDefinitionLabelMarker");
    effects.consume(code2);
    effects.exit("gfmFootnoteDefinitionLabelMarker");
    return labelAtMarker;
  }
  function labelAtMarker(code2) {
    if (code2 === 94) {
      effects.enter("gfmFootnoteDefinitionMarker");
      effects.consume(code2);
      effects.exit("gfmFootnoteDefinitionMarker");
      effects.enter("gfmFootnoteDefinitionLabelString");
      effects.enter("chunkString").contentType = "string";
      return labelInside;
    }
    return nok(code2);
  }
  function labelInside(code2) {
    if (
      // Too long.
      size2 > 999 || // Closing brace with nothing.
      code2 === 93 && !data || // Space or tab is not supported by GFM for some reason.
      // `\n` and `[` not being supported makes sense.
      code2 === null || code2 === 91 || markdownLineEndingOrSpace(code2)
    ) {
      return nok(code2);
    }
    if (code2 === 93) {
      effects.exit("chunkString");
      const token = effects.exit("gfmFootnoteDefinitionLabelString");
      identifier = normalizeIdentifier(self2.sliceSerialize(token));
      effects.enter("gfmFootnoteDefinitionLabelMarker");
      effects.consume(code2);
      effects.exit("gfmFootnoteDefinitionLabelMarker");
      effects.exit("gfmFootnoteDefinitionLabel");
      return labelAfter;
    }
    if (!markdownLineEndingOrSpace(code2)) {
      data = true;
    }
    size2++;
    effects.consume(code2);
    return code2 === 92 ? labelEscape : labelInside;
  }
  function labelEscape(code2) {
    if (code2 === 91 || code2 === 92 || code2 === 93) {
      effects.consume(code2);
      size2++;
      return labelInside;
    }
    return labelInside(code2);
  }
  function labelAfter(code2) {
    if (code2 === 58) {
      effects.enter("definitionMarker");
      effects.consume(code2);
      effects.exit("definitionMarker");
      if (!defined.includes(identifier)) {
        defined.push(identifier);
      }
      return factorySpace(effects, whitespaceAfter, "gfmFootnoteDefinitionWhitespace");
    }
    return nok(code2);
  }
  function whitespaceAfter(code2) {
    return ok2(code2);
  }
}
function tokenizeDefinitionContinuation(effects, ok2, nok) {
  return effects.check(blankLine, ok2, effects.attempt(indent, ok2, nok));
}
function gfmFootnoteDefinitionEnd(effects) {
  effects.exit("gfmFootnoteDefinition");
}
function tokenizeIndent(effects, ok2, nok) {
  const self2 = this;
  return factorySpace(effects, afterPrefix, "gfmFootnoteDefinitionIndent", 4 + 1);
  function afterPrefix(code2) {
    const tail3 = self2.events[self2.events.length - 1];
    return tail3 && tail3[1].type === "gfmFootnoteDefinitionIndent" && tail3[2].sliceSerialize(tail3[1], true).length === 4 ? ok2(code2) : nok(code2);
  }
}
function gfmStrikethrough(options) {
  const options_ = options || {};
  let single = options_.singleTilde;
  const tokenizer = {
    name: "strikethrough",
    tokenize: tokenizeStrikethrough,
    resolveAll: resolveAllStrikethrough
  };
  if (single === null || single === void 0) {
    single = true;
  }
  return {
    text: {
      [126]: tokenizer
    },
    insideSpan: {
      null: [tokenizer]
    },
    attentionMarkers: {
      null: [126]
    }
  };
  function resolveAllStrikethrough(events, context) {
    let index2 = -1;
    while (++index2 < events.length) {
      if (events[index2][0] === "enter" && events[index2][1].type === "strikethroughSequenceTemporary" && events[index2][1]._close) {
        let open = index2;
        while (open--) {
          if (events[open][0] === "exit" && events[open][1].type === "strikethroughSequenceTemporary" && events[open][1]._open && // If the sizes are the same:
          events[index2][1].end.offset - events[index2][1].start.offset === events[open][1].end.offset - events[open][1].start.offset) {
            events[index2][1].type = "strikethroughSequence";
            events[open][1].type = "strikethroughSequence";
            const strikethrough2 = {
              type: "strikethrough",
              start: Object.assign({}, events[open][1].start),
              end: Object.assign({}, events[index2][1].end)
            };
            const text2 = {
              type: "strikethroughText",
              start: Object.assign({}, events[open][1].end),
              end: Object.assign({}, events[index2][1].start)
            };
            const nextEvents = [["enter", strikethrough2, context], ["enter", events[open][1], context], ["exit", events[open][1], context], ["enter", text2, context]];
            const insideSpan2 = context.parser.constructs.insideSpan.null;
            if (insideSpan2) {
              splice$2(nextEvents, nextEvents.length, 0, resolveAll(insideSpan2, events.slice(open + 1, index2), context));
            }
            splice$2(nextEvents, nextEvents.length, 0, [["exit", text2, context], ["enter", events[index2][1], context], ["exit", events[index2][1], context], ["exit", strikethrough2, context]]);
            splice$2(events, open - 1, index2 - open + 3, nextEvents);
            index2 = open + nextEvents.length - 2;
            break;
          }
        }
      }
    }
    index2 = -1;
    while (++index2 < events.length) {
      if (events[index2][1].type === "strikethroughSequenceTemporary") {
        events[index2][1].type = "data";
      }
    }
    return events;
  }
  function tokenizeStrikethrough(effects, ok2, nok) {
    const previous2 = this.previous;
    const events = this.events;
    let size2 = 0;
    return start;
    function start(code2) {
      if (previous2 === 126 && events[events.length - 1][1].type !== "characterEscape") {
        return nok(code2);
      }
      effects.enter("strikethroughSequenceTemporary");
      return more(code2);
    }
    function more(code2) {
      const before = classifyCharacter(previous2);
      if (code2 === 126) {
        if (size2 > 1) return nok(code2);
        effects.consume(code2);
        size2++;
        return more;
      }
      if (size2 < 2 && !single) return nok(code2);
      const token = effects.exit("strikethroughSequenceTemporary");
      const after2 = classifyCharacter(code2);
      token._open = !after2 || after2 === 2 && Boolean(before);
      token._close = !before || before === 2 && Boolean(after2);
      return ok2(code2);
    }
  }
}
class EditMap {
  /**
   * Create a new edit map.
   */
  constructor() {
    this.map = [];
  }
  /**
   * Create an edit: a remove and/or add at a certain place.
   *
   * @param {number} index
   * @param {number} remove
   * @param {Array<Event>} add
   * @returns {undefined}
   */
  add(index2, remove, add) {
    addImplementation(this, index2, remove, add);
  }
  // To do: add this when moving to `micromark`.
  // /**
  //  * Create an edit: but insert `add` before existing additions.
  //  *
  //  * @param {number} index
  //  * @param {number} remove
  //  * @param {Array<Event>} add
  //  * @returns {undefined}
  //  */
  // addBefore(index, remove, add) {
  //   addImplementation(this, index, remove, add, true)
  // }
  /**
   * Done, change the events.
   *
   * @param {Array<Event>} events
   * @returns {undefined}
   */
  consume(events) {
    this.map.sort(function(a, b) {
      return a[0] - b[0];
    });
    if (this.map.length === 0) {
      return;
    }
    let index2 = this.map.length;
    const vecs = [];
    while (index2 > 0) {
      index2 -= 1;
      vecs.push(events.slice(this.map[index2][0] + this.map[index2][1]), this.map[index2][2]);
      events.length = this.map[index2][0];
    }
    vecs.push(events.slice());
    events.length = 0;
    let slice = vecs.pop();
    while (slice) {
      for (const element2 of slice) {
        events.push(element2);
      }
      slice = vecs.pop();
    }
    this.map.length = 0;
  }
}
function addImplementation(editMap, at, remove, add) {
  let index2 = 0;
  if (remove === 0 && add.length === 0) {
    return;
  }
  while (index2 < editMap.map.length) {
    if (editMap.map[index2][0] === at) {
      editMap.map[index2][1] += remove;
      editMap.map[index2][2].push(...add);
      return;
    }
    index2 += 1;
  }
  editMap.map.push([at, remove, add]);
}
function gfmTableAlign(events, index2) {
  let inDelimiterRow = false;
  const align = [];
  while (index2 < events.length) {
    const event = events[index2];
    if (inDelimiterRow) {
      if (event[0] === "enter") {
        if (event[1].type === "tableContent") {
          align.push(events[index2 + 1][1].type === "tableDelimiterMarker" ? "left" : "none");
        }
      } else if (event[1].type === "tableContent") {
        if (events[index2 - 1][1].type === "tableDelimiterMarker") {
          const alignIndex = align.length - 1;
          align[alignIndex] = align[alignIndex] === "left" ? "center" : "right";
        }
      } else if (event[1].type === "tableDelimiterRow") {
        break;
      }
    } else if (event[0] === "enter" && event[1].type === "tableDelimiterRow") {
      inDelimiterRow = true;
    }
    index2 += 1;
  }
  return align;
}
function gfmTable() {
  return {
    flow: {
      null: {
        name: "table",
        tokenize: tokenizeTable,
        resolveAll: resolveTable
      }
    }
  };
}
function tokenizeTable(effects, ok2, nok) {
  const self2 = this;
  let size2 = 0;
  let sizeB = 0;
  let seen;
  return start;
  function start(code2) {
    let index2 = self2.events.length - 1;
    while (index2 > -1) {
      const type = self2.events[index2][1].type;
      if (type === "lineEnding" || // Note: markdown-rs uses `whitespace` instead of `linePrefix`
      type === "linePrefix") index2--;
      else break;
    }
    const tail3 = index2 > -1 ? self2.events[index2][1].type : null;
    const next = tail3 === "tableHead" || tail3 === "tableRow" ? bodyRowStart : headRowBefore;
    if (next === bodyRowStart && self2.parser.lazy[self2.now().line]) {
      return nok(code2);
    }
    return next(code2);
  }
  function headRowBefore(code2) {
    effects.enter("tableHead");
    effects.enter("tableRow");
    return headRowStart(code2);
  }
  function headRowStart(code2) {
    if (code2 === 124) {
      return headRowBreak(code2);
    }
    seen = true;
    sizeB += 1;
    return headRowBreak(code2);
  }
  function headRowBreak(code2) {
    if (code2 === null) {
      return nok(code2);
    }
    if (markdownLineEnding(code2)) {
      if (sizeB > 1) {
        sizeB = 0;
        self2.interrupt = true;
        effects.exit("tableRow");
        effects.enter("lineEnding");
        effects.consume(code2);
        effects.exit("lineEnding");
        return headDelimiterStart;
      }
      return nok(code2);
    }
    if (markdownSpace(code2)) {
      return factorySpace(effects, headRowBreak, "whitespace")(code2);
    }
    sizeB += 1;
    if (seen) {
      seen = false;
      size2 += 1;
    }
    if (code2 === 124) {
      effects.enter("tableCellDivider");
      effects.consume(code2);
      effects.exit("tableCellDivider");
      seen = true;
      return headRowBreak;
    }
    effects.enter("data");
    return headRowData(code2);
  }
  function headRowData(code2) {
    if (code2 === null || code2 === 124 || markdownLineEndingOrSpace(code2)) {
      effects.exit("data");
      return headRowBreak(code2);
    }
    effects.consume(code2);
    return code2 === 92 ? headRowEscape : headRowData;
  }
  function headRowEscape(code2) {
    if (code2 === 92 || code2 === 124) {
      effects.consume(code2);
      return headRowData;
    }
    return headRowData(code2);
  }
  function headDelimiterStart(code2) {
    self2.interrupt = false;
    if (self2.parser.lazy[self2.now().line]) {
      return nok(code2);
    }
    effects.enter("tableDelimiterRow");
    seen = false;
    if (markdownSpace(code2)) {
      return factorySpace(effects, headDelimiterBefore, "linePrefix", self2.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(code2);
    }
    return headDelimiterBefore(code2);
  }
  function headDelimiterBefore(code2) {
    if (code2 === 45 || code2 === 58) {
      return headDelimiterValueBefore(code2);
    }
    if (code2 === 124) {
      seen = true;
      effects.enter("tableCellDivider");
      effects.consume(code2);
      effects.exit("tableCellDivider");
      return headDelimiterCellBefore;
    }
    return headDelimiterNok(code2);
  }
  function headDelimiterCellBefore(code2) {
    if (markdownSpace(code2)) {
      return factorySpace(effects, headDelimiterValueBefore, "whitespace")(code2);
    }
    return headDelimiterValueBefore(code2);
  }
  function headDelimiterValueBefore(code2) {
    if (code2 === 58) {
      sizeB += 1;
      seen = true;
      effects.enter("tableDelimiterMarker");
      effects.consume(code2);
      effects.exit("tableDelimiterMarker");
      return headDelimiterLeftAlignmentAfter;
    }
    if (code2 === 45) {
      sizeB += 1;
      return headDelimiterLeftAlignmentAfter(code2);
    }
    if (code2 === null || markdownLineEnding(code2)) {
      return headDelimiterCellAfter(code2);
    }
    return headDelimiterNok(code2);
  }
  function headDelimiterLeftAlignmentAfter(code2) {
    if (code2 === 45) {
      effects.enter("tableDelimiterFiller");
      return headDelimiterFiller(code2);
    }
    return headDelimiterNok(code2);
  }
  function headDelimiterFiller(code2) {
    if (code2 === 45) {
      effects.consume(code2);
      return headDelimiterFiller;
    }
    if (code2 === 58) {
      seen = true;
      effects.exit("tableDelimiterFiller");
      effects.enter("tableDelimiterMarker");
      effects.consume(code2);
      effects.exit("tableDelimiterMarker");
      return headDelimiterRightAlignmentAfter;
    }
    effects.exit("tableDelimiterFiller");
    return headDelimiterRightAlignmentAfter(code2);
  }
  function headDelimiterRightAlignmentAfter(code2) {
    if (markdownSpace(code2)) {
      return factorySpace(effects, headDelimiterCellAfter, "whitespace")(code2);
    }
    return headDelimiterCellAfter(code2);
  }
  function headDelimiterCellAfter(code2) {
    if (code2 === 124) {
      return headDelimiterBefore(code2);
    }
    if (code2 === null || markdownLineEnding(code2)) {
      if (!seen || size2 !== sizeB) {
        return headDelimiterNok(code2);
      }
      effects.exit("tableDelimiterRow");
      effects.exit("tableHead");
      return ok2(code2);
    }
    return headDelimiterNok(code2);
  }
  function headDelimiterNok(code2) {
    return nok(code2);
  }
  function bodyRowStart(code2) {
    effects.enter("tableRow");
    return bodyRowBreak(code2);
  }
  function bodyRowBreak(code2) {
    if (code2 === 124) {
      effects.enter("tableCellDivider");
      effects.consume(code2);
      effects.exit("tableCellDivider");
      return bodyRowBreak;
    }
    if (code2 === null || markdownLineEnding(code2)) {
      effects.exit("tableRow");
      return ok2(code2);
    }
    if (markdownSpace(code2)) {
      return factorySpace(effects, bodyRowBreak, "whitespace")(code2);
    }
    effects.enter("data");
    return bodyRowData(code2);
  }
  function bodyRowData(code2) {
    if (code2 === null || code2 === 124 || markdownLineEndingOrSpace(code2)) {
      effects.exit("data");
      return bodyRowBreak(code2);
    }
    effects.consume(code2);
    return code2 === 92 ? bodyRowEscape : bodyRowData;
  }
  function bodyRowEscape(code2) {
    if (code2 === 92 || code2 === 124) {
      effects.consume(code2);
      return bodyRowData;
    }
    return bodyRowData(code2);
  }
}
function resolveTable(events, context) {
  let index2 = -1;
  let inFirstCellAwaitingPipe = true;
  let rowKind = 0;
  let lastCell = [0, 0, 0, 0];
  let cell = [0, 0, 0, 0];
  let afterHeadAwaitingFirstBodyRow = false;
  let lastTableEnd = 0;
  let currentTable;
  let currentBody;
  let currentCell;
  const map2 = new EditMap();
  while (++index2 < events.length) {
    const event = events[index2];
    const token = event[1];
    if (event[0] === "enter") {
      if (token.type === "tableHead") {
        afterHeadAwaitingFirstBodyRow = false;
        if (lastTableEnd !== 0) {
          flushTableEnd(map2, context, lastTableEnd, currentTable, currentBody);
          currentBody = void 0;
          lastTableEnd = 0;
        }
        currentTable = {
          type: "table",
          start: Object.assign({}, token.start),
          // Note: correct end is set later.
          end: Object.assign({}, token.end)
        };
        map2.add(index2, 0, [["enter", currentTable, context]]);
      } else if (token.type === "tableRow" || token.type === "tableDelimiterRow") {
        inFirstCellAwaitingPipe = true;
        currentCell = void 0;
        lastCell = [0, 0, 0, 0];
        cell = [0, index2 + 1, 0, 0];
        if (afterHeadAwaitingFirstBodyRow) {
          afterHeadAwaitingFirstBodyRow = false;
          currentBody = {
            type: "tableBody",
            start: Object.assign({}, token.start),
            // Note: correct end is set later.
            end: Object.assign({}, token.end)
          };
          map2.add(index2, 0, [["enter", currentBody, context]]);
        }
        rowKind = token.type === "tableDelimiterRow" ? 2 : currentBody ? 3 : 1;
      } else if (rowKind && (token.type === "data" || token.type === "tableDelimiterMarker" || token.type === "tableDelimiterFiller")) {
        inFirstCellAwaitingPipe = false;
        if (cell[2] === 0) {
          if (lastCell[1] !== 0) {
            cell[0] = cell[1];
            currentCell = flushCell(map2, context, lastCell, rowKind, void 0, currentCell);
            lastCell = [0, 0, 0, 0];
          }
          cell[2] = index2;
        }
      } else if (token.type === "tableCellDivider") {
        if (inFirstCellAwaitingPipe) {
          inFirstCellAwaitingPipe = false;
        } else {
          if (lastCell[1] !== 0) {
            cell[0] = cell[1];
            currentCell = flushCell(map2, context, lastCell, rowKind, void 0, currentCell);
          }
          lastCell = cell;
          cell = [lastCell[1], index2, 0, 0];
        }
      }
    } else if (token.type === "tableHead") {
      afterHeadAwaitingFirstBodyRow = true;
      lastTableEnd = index2;
    } else if (token.type === "tableRow" || token.type === "tableDelimiterRow") {
      lastTableEnd = index2;
      if (lastCell[1] !== 0) {
        cell[0] = cell[1];
        currentCell = flushCell(map2, context, lastCell, rowKind, index2, currentCell);
      } else if (cell[1] !== 0) {
        currentCell = flushCell(map2, context, cell, rowKind, index2, currentCell);
      }
      rowKind = 0;
    } else if (rowKind && (token.type === "data" || token.type === "tableDelimiterMarker" || token.type === "tableDelimiterFiller")) {
      cell[3] = index2;
    }
  }
  if (lastTableEnd !== 0) {
    flushTableEnd(map2, context, lastTableEnd, currentTable, currentBody);
  }
  map2.consume(context.events);
  index2 = -1;
  while (++index2 < context.events.length) {
    const event = context.events[index2];
    if (event[0] === "enter" && event[1].type === "table") {
      event[1]._align = gfmTableAlign(context.events, index2);
    }
  }
  return events;
}
function flushCell(map2, context, range2, rowKind, rowEnd, previousCell) {
  const groupName = rowKind === 1 ? "tableHeader" : rowKind === 2 ? "tableDelimiter" : "tableData";
  const valueName = "tableContent";
  if (range2[0] !== 0) {
    previousCell.end = Object.assign({}, getPoint(context.events, range2[0]));
    map2.add(range2[0], 0, [["exit", previousCell, context]]);
  }
  const now = getPoint(context.events, range2[1]);
  previousCell = {
    type: groupName,
    start: Object.assign({}, now),
    // Note: correct end is set later.
    end: Object.assign({}, now)
  };
  map2.add(range2[1], 0, [["enter", previousCell, context]]);
  if (range2[2] !== 0) {
    const relatedStart = getPoint(context.events, range2[2]);
    const relatedEnd = getPoint(context.events, range2[3]);
    const valueToken = {
      type: valueName,
      start: Object.assign({}, relatedStart),
      end: Object.assign({}, relatedEnd)
    };
    map2.add(range2[2], 0, [["enter", valueToken, context]]);
    if (rowKind !== 2) {
      const start = context.events[range2[2]];
      const end = context.events[range2[3]];
      start[1].end = Object.assign({}, end[1].end);
      start[1].type = "chunkText";
      start[1].contentType = "text";
      if (range2[3] > range2[2] + 1) {
        const a = range2[2] + 1;
        const b = range2[3] - range2[2] - 1;
        map2.add(a, b, []);
      }
    }
    map2.add(range2[3] + 1, 0, [["exit", valueToken, context]]);
  }
  if (rowEnd !== void 0) {
    previousCell.end = Object.assign({}, getPoint(context.events, rowEnd));
    map2.add(rowEnd, 0, [["exit", previousCell, context]]);
    previousCell = void 0;
  }
  return previousCell;
}
function flushTableEnd(map2, context, index2, table2, tableBody) {
  const exits = [];
  const related = getPoint(context.events, index2);
  if (tableBody) {
    tableBody.end = Object.assign({}, related);
    exits.push(["exit", tableBody, context]);
  }
  table2.end = Object.assign({}, related);
  exits.push(["exit", table2, context]);
  map2.add(index2 + 1, 0, exits);
}
function getPoint(events, index2) {
  const event = events[index2];
  const side = event[0] === "enter" ? "start" : "end";
  return event[1][side];
}
const tasklistCheck = {
  name: "tasklistCheck",
  tokenize: tokenizeTasklistCheck
};
function gfmTaskListItem() {
  return {
    text: {
      [91]: tasklistCheck
    }
  };
}
function tokenizeTasklistCheck(effects, ok2, nok) {
  const self2 = this;
  return open;
  function open(code2) {
    if (
      // Exit if there’s stuff before.
      self2.previous !== null || // Exit if not in the first content that is the first child of a list
      // item.
      !self2._gfmTasklistFirstContentOfListItem
    ) {
      return nok(code2);
    }
    effects.enter("taskListCheck");
    effects.enter("taskListCheckMarker");
    effects.consume(code2);
    effects.exit("taskListCheckMarker");
    return inside;
  }
  function inside(code2) {
    if (markdownLineEndingOrSpace(code2)) {
      effects.enter("taskListCheckValueUnchecked");
      effects.consume(code2);
      effects.exit("taskListCheckValueUnchecked");
      return close;
    }
    if (code2 === 88 || code2 === 120) {
      effects.enter("taskListCheckValueChecked");
      effects.consume(code2);
      effects.exit("taskListCheckValueChecked");
      return close;
    }
    return nok(code2);
  }
  function close(code2) {
    if (code2 === 93) {
      effects.enter("taskListCheckMarker");
      effects.consume(code2);
      effects.exit("taskListCheckMarker");
      effects.exit("taskListCheck");
      return after2;
    }
    return nok(code2);
  }
  function after2(code2) {
    if (markdownLineEnding(code2)) {
      return ok2(code2);
    }
    if (markdownSpace(code2)) {
      return effects.check({
        tokenize: spaceThenNonSpace
      }, ok2, nok)(code2);
    }
    return nok(code2);
  }
}
function spaceThenNonSpace(effects, ok2, nok) {
  return factorySpace(effects, after2, "whitespace");
  function after2(code2) {
    return code2 === null ? nok(code2) : ok2(code2);
  }
}
function gfm(options) {
  return combineExtensions([
    gfmAutolinkLiteral(),
    gfmFootnote(),
    gfmStrikethrough(options),
    gfmTable(),
    gfmTaskListItem()
  ]);
}
const emptyOptions = {};
function remarkGfm(options) {
  const self2 = (
    /** @type {Processor<Root>} */
    this
  );
  const settings = options || emptyOptions;
  const data = self2.data();
  const micromarkExtensions = data.micromarkExtensions || (data.micromarkExtensions = []);
  const fromMarkdownExtensions = data.fromMarkdownExtensions || (data.fromMarkdownExtensions = []);
  const toMarkdownExtensions = data.toMarkdownExtensions || (data.toMarkdownExtensions = []);
  micromarkExtensions.push(gfm(settings));
  fromMarkdownExtensions.push(gfmFromMarkdown());
  toMarkdownExtensions.push(gfmToMarkdown(settings));
}
function useWorkspaceImage(root2, rel) {
  const [state, setState2] = reactExports.useState({ status: "loading" });
  reactExports.useEffect(() => {
    if (!root2 || !rel) {
      setState2({ status: "error", error: "no file" });
      return;
    }
    let alive = true;
    let created = null;
    setState2({ status: "loading" });
    void window.cth.readBinary(root2, rel).then((res) => {
      if (!alive) return;
      if (!res.ok) {
        setState2({ status: "error", error: res.error });
        return;
      }
      created = URL.createObjectURL(new Blob([res.bytes], { type: res.mime }));
      setState2({ status: "ready", url: created, mime: res.mime, size: res.size });
    }).catch((e) => {
      if (alive) setState2({ status: "error", error: e instanceof Error ? e.message : String(e) });
    });
    return () => {
      alive = false;
      if (created) URL.revokeObjectURL(created);
    };
  }, [root2, rel]);
  return state;
}
function resolveRel(baseRel, href) {
  const baseDir = (baseRel ?? "").split("/").slice(0, -1);
  const parts = [...baseDir];
  for (const seg of href.split("/")) {
    if (seg === "" || seg === ".") continue;
    if (seg === "..") {
      parts.pop();
      continue;
    }
    parts.push(seg);
  }
  return parts.join("/");
}
function isExternal(href) {
  return /^(https?:|mailto:)/i.test(href);
}
function hasScheme(href) {
  return /^[a-z][a-z0-9+.-]*:/i.test(href);
}
function isRelativeMd(href) {
  return !hasScheme(href) && /\.(md|markdown)(#.*)?$/i.test(href);
}
function resolveLocalImageRel(baseRel, src) {
  if (typeof src !== "string") return null;
  const raw = src.trim();
  if (!raw) return null;
  if (hasScheme(raw)) return null;
  if (!isImagePath(raw)) return null;
  const clean = raw.split("#")[0].split("?")[0];
  const rooted = clean.startsWith("/");
  const rel = resolveRel(rooted ? void 0 : baseRel, clean);
  return rel || null;
}
function walk$1(node2) {
  const children = node2.children;
  if (!children) return;
  const out = [];
  for (const child of children) {
    if (child.type === "text" && typeof child.value === "string" && child.value.includes("\n")) {
      const parts = child.value.split("\n");
      for (let i = 0; i < parts.length; i++) {
        if (i > 0) out.push({ type: "break" });
        if (parts[i]) out.push({ type: "text", value: parts[i] });
      }
      continue;
    }
    walk$1(child);
    out.push(child);
  }
  node2.children = out;
}
function remarkSoftBreaks() {
  return (tree) => {
    walk$1(tree);
  };
}
const AUTO_DIR = /* @__PURE__ */ new Set([
  "p",
  "li",
  "blockquote",
  "td",
  "th",
  "dd",
  "dt",
  "figcaption",
  "summary",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  // The list CONTAINER too, not just its items: `dir` on a `ul` resolves from
  // the first strong character in its subtree, which is the first item's text.
  // Without it the container stays LTR and an Arabic item reads right-to-left
  // with its bullet stranded on the left, over the container's left padding.
  // `table` is left out on purpose — there `dir` would reverse COLUMN order,
  // which is a bigger claim than "this text is Arabic"; the per-cell `td`/`th`
  // entries above already give each cell the right alignment.
  "ul",
  "ol"
]);
const SKIP = /* @__PURE__ */ new Set(["pre", "code"]);
function rehypeAutoDir() {
  return (tree) => {
    const walk2 = (node2) => {
      for (const child of node2.children) {
        if (child.type !== "element") continue;
        if (SKIP.has(child.tagName)) continue;
        if (AUTO_DIR.has(child.tagName)) {
          child.properties = { ...child.properties, dir: "auto" };
        }
        walk2(child);
      }
    };
    walk2(tree);
  };
}
const DOC_PLUGINS = [remarkGfm];
const CARD_PLUGINS = [remarkGfm, remarkSoftBreaks];
const AUTO_DIR_PLUGINS = [rehypeAutoDir];
const NO_PLUGINS = [];
const MarkdownPreview = reactExports.memo(function MarkdownPreview2({
  source,
  baseRel,
  root: root2,
  onOpenMarkdownLink,
  variant = "document"
}) {
  const card = variant === "card";
  const rtl = useRtl();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: card ? "cth-md-preview cth-md-card" : "cth-md-preview", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    Markdown,
    {
      remarkPlugins: card ? CARD_PLUGINS : DOC_PLUGINS,
      rehypePlugins: rtl ? AUTO_DIR_PLUGINS : NO_PLUGINS,
      components: {
        a: ({ href, children }) => {
          const h2 = href ?? "";
          const onClick = (e) => {
            e.preventDefault();
            if (isExternal(h2)) {
              void window.cth.openExternal?.(h2);
              return;
            }
            if (isRelativeMd(h2) && onOpenMarkdownLink) {
              onOpenMarkdownLink(resolveRel(baseRel, h2.replace(/#.*$/, "")));
            }
          };
          const clickable = isExternal(h2) || isRelativeMd(h2) && !!onOpenMarkdownLink;
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: h2 || void 0,
              onClick,
              title: h2,
              style: clickable ? void 0 : { cursor: "default", textDecoration: "underline dotted" },
              children
            }
          );
        },
        // Images. LOCAL ones render for real (bytes via the root-confined fs
        // IPC → blob URL); remote ones stay a placeholder chip. Until now
        // every image was a chip, which meant an agent's report saying "see
        // the screenshot below" showed a pill reading "🖼 screenshot" and the
        // evidence was unviewable anywhere in the app.
        img: ({ alt, src }) => {
          const s = typeof src === "string" ? src : void 0;
          const rel = root2 ? resolveLocalImageRel(baseRel, s) : null;
          if (!root2 || !rel) return /* @__PURE__ */ jsxRuntimeExports.jsx(ImageChip, { alt, src: s });
          return /* @__PURE__ */ jsxRuntimeExports.jsx(MdImage, { root: root2, rel, alt, src: s });
        }
      },
      children: source
    }
  ) });
});
function ImageChip({ alt, src, note }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "cth-md-img", title: src, children: [
    "🖼 ",
    alt || "image",
    note ? ` — ${note}` : ""
  ] });
}
function MdImage({ root: root2, rel, alt, src }) {
  const img = useWorkspaceImage(root2, rel);
  const [decodeFailed, setDecodeFailed] = reactExports.useState(false);
  if (img.status === "loading") return /* @__PURE__ */ jsxRuntimeExports.jsx(ImageChip, { alt, src, note: "loading" });
  if (img.status === "error") return /* @__PURE__ */ jsxRuntimeExports.jsx(ImageChip, { alt, src, note: img.error });
  if (decodeFailed) return /* @__PURE__ */ jsxRuntimeExports.jsx(ImageChip, { alt, src, note: "could not decode" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "img",
    {
      className: "cth-md-image",
      src: img.url,
      alt: alt || rel,
      title: src,
      onError: () => setDecodeFailed(true)
    }
  );
}
function officeNameKey(kind) {
  return kind === "sandbox" ? "pro.office.sandbox" : kind === "cloud" ? "pro.cloud.title" : null;
}
const OWN_FRAME = typeof window !== "undefined" && !!window.cth && window.cth.platform !== "darwin";
function toHex(css) {
  const m = /^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/.exec(css.trim());
  if (!m) return null;
  if (m[4] !== void 0 && parseFloat(m[4]) === 0) return null;
  return "#" + [m[1], m[2], m[3]].map((n) => Math.min(255, Number(n)).toString(16).padStart(2, "0")).join("");
}
function colorBehind(bar, x) {
  for (const el of document.elementsFromPoint(x, 1)) {
    if (el === bar || bar.contains(el)) continue;
    for (let at = el; at; at = at.parentElement) {
      const hex = toHex(getComputedStyle(at).backgroundColor);
      if (hex) return hex;
    }
  }
  return toHex(getComputedStyle(document.body).backgroundColor);
}
function resolveColor(value) {
  const probe = document.createElement("span");
  probe.style.display = "none";
  probe.style.color = value;
  document.body.appendChild(probe);
  const out = toHex(getComputedStyle(probe).color);
  probe.remove();
  return out;
}
let last = "";
let queued = false;
function pickBar(x) {
  const bars2 = Array.from(document.querySelectorAll(".cth-window-bar")).filter((b) => {
    const r = b.getBoundingClientRect();
    return r.top <= 1 && r.bottom > 1 && r.width > 0 && r.height > 0;
  });
  if (!bars2.length) return null;
  for (const el of document.elementsFromPoint(x, 1)) {
    const hit = bars2.find((b) => b === el || b.contains(el));
    if (hit) return hit;
  }
  return bars2[bars2.length - 1];
}
function syncNow() {
  queued = false;
  const x = Math.max(1, Math.floor(window.innerWidth / 3));
  const bar = pickBar(x);
  if (!bar) return;
  const named = bar.dataset.windowBarColor;
  const color2 = named === "behind" ? colorBehind(bar, x) : named ? resolveColor(named) : toHex(getComputedStyle(bar).backgroundColor);
  const symbolColor = resolveColor("var(--cth-ink-700)");
  const height = Math.round(bar.getBoundingClientRect().height);
  if (!color2 || !symbolColor || height < 24 || height > 64) return;
  const key = `${color2}${symbolColor}${height}`;
  if (key === last) return;
  last = key;
  void window.cth.windowChrome.setControls({ color: color2, symbolColor, height }).catch(() => {
    last = "";
  });
}
function syncWindowControls() {
  if (!OWN_FRAME || queued) return;
  queued = true;
  requestAnimationFrame(() => requestAnimationFrame(syncNow));
}
function startWindowControls() {
  if (!OWN_FRAME) return;
  document.documentElement.classList.add("cth-own-frame");
  new MutationObserver(syncWindowControls).observe(document.documentElement, { attributes: true, attributeFilter: ["data-cth-theme", "data-cth-skin", "data-cth-season"] });
  window.addEventListener("resize", syncWindowControls);
  syncWindowControls();
}
let behind = null;
function windowBandRef(el) {
  behind?.disconnect();
  behind = null;
  if (!el) return;
  behind = new MutationObserver(syncWindowControls);
  behind.observe(document.body, { childList: true, subtree: true });
  syncWindowControls();
}
let bars = 0;
const barListeners = /* @__PURE__ */ new Set();
function windowBarRef(el) {
  bars = Math.max(0, bars + (el ? 1 : -1));
  for (const l2 of barListeners) l2();
  syncWindowControls();
}
function windowBarsMounted() {
  return bars;
}
function onWindowBars(listener) {
  barListeners.add(listener);
  return () => {
    barListeners.delete(listener);
  };
}
let asked = 0;
function applyOfficeFloorTheme(c) {
  if (!OFFICE_WINDOW.inOffice) return false;
  const mine = ++asked;
  void window.cth.hiveTheme().then((v2) => {
    if (mine !== asked) return;
    useStore.getState().setOfficeTheme(officeThemeCounts(v2.theme) ? v2.theme : "office");
  }, () => {
  });
  return true;
}
let unsaved = 0;
const told = /* @__PURE__ */ new Set();
function setIdeUnsaved(n) {
  const next = Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
  if (next === unsaved) return;
  unsaved = next;
  for (const fn of [...told]) fn();
}
function ideUnsaved() {
  return unsaved;
}
function subscribeIdeUnsaved(fn) {
  told.add(fn);
  return () => {
    told.delete(fn);
  };
}
const IDE_YELLOW = "var(--cth-accent-text, var(--cth-lemon))";
const PATHS = {
  file: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6",
  fileCode: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M10 13l-2 2 2 2M14 13l2 2-2 2",
  fileBraces: "M8 4c-2 0-3 1-3 3v3c0 1-1 2-2 2 1 0 2 1 2 2v3c0 2 1 3 3 3M16 4c2 0 3 1 3 3v3c0 1 1 2 2 2-1 0-2 1-2 2v3c0 2-1 3-3 3",
  fileMd: "M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM7 15V9l2.5 3L12 9v6M16 9v6m0 0-2-2m2 2 2-2",
  fileImage: "M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM8.5 11.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5-9 9",
  fileText: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5",
  folder: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  folderOpen: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v1H6l-3 8zM3 18V7",
  chevron: "m9 6 6 6-6 6",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm9 16-3.5-3.5",
  git: "M6 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zm0 12a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zm12-9a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM6 8.5v7M18 11.5a6 6 0 0 1-6 6H8.5",
  diff: "M12 3v18M5 8h5M5 16h5M14 8h5M14 16h5",
  home: "m3 11 9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",
  keys: "M5 6h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM7 10h.01M11 10h.01M15 10h.01M7 14h10",
  list: "M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",
  refresh: "M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5",
  collapse: "M4 7h16M4 12h16M4 17h16",
  newFile: "M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M12 12v6M9 15h6",
  newFolder: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM12 10v6M9 13h6",
  x: "M6 6l12 12M18 6 6 18",
  plus: "M12 5v14M5 12h14",
  clock: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zm0 4v4l3 2",
  compare: "M16 3h5v5M21 3l-7 7M8 21H3v-5M3 21l7-7",
  copy: "M9 9h11v11H9zM5 15V5a2 2 0 0 1 2-2h10",
  arrowRight: "M5 12h14m-6-6 6 6-6 6",
  eye: "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  code: "m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14",
  columns: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM12 4v16",
  more: "M5 12h.01M12 12h.01M19 12h.01",
  // Track D: out to a window of its own, and back in.
  detach: "M14 4h6v6M20 4l-8 8M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4",
  attach: "M20 4l-8 8M12 6v6h6M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4",
  share: "M12 15V4M8 8l4-4 4 4M5 14v5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5",
  link: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
};
function IdeIcon({ name: name2, size: size2 = 15, style, title }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "svg",
    {
      width: size2,
      height: size2,
      viewBox: "0 0 24 24",
      role: title ? "img" : void 0,
      "aria-hidden": title ? void 0 : true,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.7,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      style: { display: "block", flexShrink: 0, ...style },
      children: [
        title ? /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: title }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: PATHS[name2] })
      ]
    }
  );
}
function fileIconName(rel) {
  const ext = rel.split(".").pop()?.toLowerCase() ?? "";
  if (["ts", "tsx", "js", "jsx", "mjs", "cjs", "py", "rb", "go", "rs", "java", "kt", "swift", "c", "h", "cpp", "cs", "sh", "zsh", "css", "scss", "html", "htm", "vue", "svelte", "sql"].includes(ext)) return "fileCode";
  if (["json", "yml", "yaml", "toml", "plist", "xml", "lock"].includes(ext)) return "fileBraces";
  if (["md", "markdown", "mdx"].includes(ext)) return "fileMd";
  if (["png", "jpg", "jpeg", "gif", "webp", "svg", "bmp", "ico", "avif"].includes(ext)) return "fileImage";
  if (["txt", "log", "csv", "env"].includes(ext)) return "fileText";
  return "file";
}
function FileIcon({ rel, size: size2 = 15, style }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: fileIconName(rel), size: size2, style: { color: IDE_YELLOW, ...style } });
}
function gitCodeColor(code2) {
  if (code2 === "A") return IDE_YELLOW;
  if (code2 === "M") return "var(--cth-lemon)";
  if (code2 === "D") return "var(--cth-coral)";
  if (code2 === "R" || code2 === "C") return "var(--cth-lilac)";
  return "var(--cth-ink-500)";
}
const IDE_ROW_CLASS = "cth-ide-row";
const IDE_PANE_CLASS = "cth-ide-pane";
const PANE_HEADER_CLASS = "cth-ide-pane-h";
const PANE_ACTIONS_CLASS = "cth-ide-pane-acts";
const ICON_BTN_CLASS = "cth-ide-ib";
const SIDE_TAB_CLASS = "cth-ide-sidetab";
const HOVER_BG = "var(--cth-surface-active, var(--cth-cream-200))";
function ensureIdeSidebarStyle() {
  if (typeof document === "undefined" || document.getElementById("cth-ide-sidebar-style")) return;
  const style = document.createElement("style");
  style.id = "cth-ide-sidebar-style";
  style.textContent = [
    `.${IDE_ROW_CLASS}:hover{background:${HOVER_BG};color:var(--cth-ink-900)}`,
    `.${ICON_BTN_CLASS}:hover{background:${HOVER_BG};color:var(--cth-ink-900)}`,
    `.${SIDE_TAB_CLASS}:hover{background:${HOVER_BG};color:var(--cth-ink-900)}`,
    `.${PANE_ACTIONS_CLASS}{opacity:0;transition:opacity 100ms}`,
    `.${IDE_PANE_CLASS}:hover .${PANE_ACTIONS_CLASS},.${PANE_HEADER_CLASS}:hover .${PANE_ACTIONS_CLASS},.${PANE_ACTIONS_CLASS}:focus-within{opacity:1}`
  ].join("\n");
  document.head.appendChild(style);
}
const TAB_ICON = { explorer: "folder", search: "search", git: "git" };
const TAB_ORDER = ["explorer", "search", "git"];
function SidebarTabs({ current, changedCount, onChange }) {
  const { t } = useTranslation();
  ensureIdeSidebarStyle();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "tablist", style: { display: "flex", gap: 2, padding: "6px 6px 0", borderBottom: "1px solid var(--cth-ink-300)", flexShrink: 0 }, children: TAB_ORDER.map((k2) => {
    const on = k2 === current;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": on,
        "data-side": k2,
        className: SIDE_TAB_CLASS,
        title: t(`ide.side.${k2}Title`),
        onClick: () => onChange(k2),
        style: {
          position: "relative",
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          height: 30,
          padding: 0,
          border: "none",
          background: "transparent",
          cursor: "pointer",
          borderRadius: "7px 7px 0 0",
          font: "inherit",
          fontFamily: "var(--cth-font-ui)",
          fontSize: 12,
          fontWeight: 500,
          color: on ? "var(--cth-ink-900)" : "var(--cth-ink-500)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: TAB_ICON[k2], size: 13 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t(`ide.side.${k2}`) }),
          k2 === "git" && changedCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-changed-count": true, style: {
            fontSize: 10,
            lineHeight: "15px",
            padding: "0 5px",
            borderRadius: 8,
            fontWeight: 600,
            fontFamily: "var(--cth-font-mono)",
            background: "var(--cth-accent, var(--cth-lemon))",
            color: "var(--cth-accent-ink, var(--cth-ink-900))"
          }, children: changedCount }),
          on && /* @__PURE__ */ jsxRuntimeExports.jsx("i", { "aria-hidden": true, style: { position: "absolute", left: 8, right: 8, bottom: -1, height: 2, borderRadius: 2, background: "var(--cth-accent, var(--cth-lemon))" } })
        ]
      },
      k2
    );
  }) });
}
function PaneHeader({ title, actions }) {
  ensureIdeSidebarStyle();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: PANE_HEADER_CLASS, style: {
    display: "flex",
    alignItems: "center",
    gap: 4,
    height: 30,
    padding: "0 6px 0 12px",
    flexShrink: 0,
    fontFamily: "var(--cth-font-ui)",
    fontSize: 10.5,
    letterSpacing: "0.07em",
    textTransform: "uppercase",
    fontWeight: 600,
    color: "var(--cth-ink-500)"
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1, minWidth: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: title }),
    actions && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: PANE_ACTIONS_CLASS, style: { display: "inline-flex", alignItems: "center", gap: 2 }, children: actions })
  ] });
}
function SideIconButton({ name: name2, title, onClick, active, size: size2 = 20, style }) {
  ensureIdeSidebarStyle();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      className: ICON_BTN_CLASS,
      title,
      "aria-label": title,
      "aria-pressed": active,
      onClick,
      style: {
        width: size2,
        height: size2,
        borderRadius: 5,
        padding: 0,
        border: "none",
        cursor: "pointer",
        display: "inline-grid",
        placeItems: "center",
        font: "inherit",
        background: active ? HOVER_BG : "transparent",
        color: active ? "var(--cth-ink-900)" : "var(--cth-ink-500)",
        ...style
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: name2, size: Math.round(size2 * 0.65) })
    }
  );
}
const MENU_MARGIN = 8;
function placeMenu(at, size2, view, margin = MENU_MARGIN) {
  const axis = (p, len, room) => {
    if (p + len <= room - margin) return p;
    const flipped = p - len;
    return Math.max(margin, Math.min(flipped, room - margin - len));
  };
  return { left: axis(at.x, size2.w, view.w), top: axis(at.y, size2.h, view.h) };
}
function fmtWhen(ms) {
  const d = new Date(ms);
  const now = /* @__PURE__ */ new Date();
  return d.toDateString() === now.toDateString() ? d.toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit" }) : d.toLocaleDateString(void 0, { day: "numeric", month: "short", ...d.getFullYear() === now.getFullYear() ? {} : { year: "numeric" } });
}
const HIDE_PATTERNS = [/^\.git$/, /^node_modules$/];
const parentOf = (rel) => {
  const i = rel.lastIndexOf("/");
  return i === -1 ? "" : rel.slice(0, i);
};
const collapseAll = (node2) => ({
  ...node2,
  expanded: node2.rel === "" ? node2.expanded : false,
  children: node2.children?.map(collapseAll)
});
function FileTree({ root: root2, activeRel, onOpenFile, onCopyPath, ops, dense, badges, collapseNonce, refreshNonce, showTimes }) {
  const { t } = useTranslation();
  const [tree, setTree] = reactExports.useState({
    rel: "",
    name: "root",
    isDir: true,
    expanded: true
  });
  const [menu, setMenu] = reactExports.useState(null);
  const menuRef = reactExports.useRef(null);
  const [menuAt, setMenuAt] = reactExports.useState(null);
  reactExports.useLayoutEffect(() => {
    const el = menuRef.current;
    if (!menu || !el) {
      setMenuAt(null);
      return;
    }
    const r = el.getBoundingClientRect();
    setMenuAt(placeMenu({ x: menu.x, y: menu.y }, { w: r.width, h: r.height }, { w: window.innerWidth, h: window.innerHeight }));
  }, [menu]);
  const [editing, setEditing] = reactExports.useState(null);
  const [opError, setOpError] = reactExports.useState(null);
  if (dense) ensureIdeSidebarStyle();
  const changedDirs = reactExports.useMemo(() => {
    const s = /* @__PURE__ */ new Set();
    for (const rel of Object.keys(badges ?? {})) {
      let i = rel.lastIndexOf("/");
      while (i > 0) {
        s.add(rel.slice(0, i));
        i = rel.lastIndexOf("/", i - 1);
      }
    }
    return s;
  }, [badges]);
  const loadDir = reactExports.useCallback(async (rel) => {
    const res = await window.cth.listDir(root2, rel);
    if (!res.ok) return { error: res.error };
    const filtered = res.entries.filter((e) => !HIDE_PATTERNS.some((re2) => re2.test(e.name)));
    return { children: filtered.map((e) => ({
      rel: rel ? `${rel}/${e.name}` : e.name,
      name: e.name,
      isDir: e.isDir,
      mtime: e.mtime,
      expanded: false
    })) };
  }, [root2]);
  reactExports.useEffect(() => {
    let cancelled = false;
    (async () => {
      const res = await loadDir("");
      if (cancelled) return;
      setTree((prev) => ({ ...prev, ...res }));
    })();
    return () => {
      cancelled = true;
    };
  }, [loadDir]);
  const updateNode = reactExports.useCallback((rel, patch2) => {
    setTree((prev) => {
      const apply2 = (node2) => {
        if (node2.rel === rel) {
          const p = typeof patch2 === "function" ? patch2(node2) : patch2;
          return { ...node2, ...p };
        }
        if (!node2.children) return node2;
        return { ...node2, children: node2.children.map(apply2) };
      };
      return apply2(prev);
    });
  }, []);
  const reloadDir = reactExports.useCallback(async (rel) => {
    const res = await loadDir(rel);
    if ("error" in res && res.error) {
      updateNode(rel, { error: res.error });
      return;
    }
    setTree((prev) => {
      const apply2 = (node2) => {
        if (node2.rel === rel) {
          const before = new Map((node2.children ?? []).map((c) => [c.rel, c]));
          const children = (res.children ?? []).map((c) => {
            const old = before.get(c.rel);
            return old ? { ...c, expanded: old.expanded, children: old.children } : c;
          });
          return { ...node2, children, error: void 0, expanded: true };
        }
        if (!node2.children) return node2;
        return { ...node2, children: node2.children.map(apply2) };
      };
      return apply2(prev);
    });
  }, [loadDir, updateNode]);
  reactExports.useEffect(() => {
    if (collapseNonce) setTree(collapseAll);
  }, [collapseNonce]);
  reactExports.useEffect(() => {
    if (refreshNonce) void reloadDir("");
  }, [refreshNonce, reloadDir]);
  const toggle = reactExports.useCallback(async (node2) => {
    if (!node2.isDir) {
      onOpenFile(node2.rel);
      return;
    }
    if (node2.expanded) {
      updateNode(node2.rel, { expanded: false });
      return;
    }
    if (!node2.children) {
      updateNode(node2.rel, { expanded: true, loading: true });
      const res = await loadDir(node2.rel);
      if ("error" in res && res.error) {
        updateNode(node2.rel, { loading: false, error: res.error });
        return;
      }
      updateNode(node2.rel, { loading: false, error: void 0, children: res.children });
    } else {
      updateNode(node2.rel, { expanded: true });
    }
  }, [loadDir, onOpenFile, updateNode]);
  reactExports.useEffect(() => {
    if (!menu) return;
    const close = () => setMenu(null);
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("mousedown", close);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("mousedown", close);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", close);
    };
  }, [menu]);
  const commit = reactExports.useCallback(async (value) => {
    if (!ops || !editing) return;
    const name2 = value.trim();
    setEditing(null);
    setOpError(null);
    if (!name2) return;
    if (editing.kind === "rename") {
      if (name2 === editing.initial) return;
      const err2 = await ops.rename(editing.rel, name2);
      if (err2) {
        setOpError({ rel: editing.rel, message: err2 });
        return;
      }
      await reloadDir(parentOf(editing.rel));
      return;
    }
    const err = editing.kind === "new-file" ? await ops.newFile(editing.parentRel, name2) : await ops.newFolder(editing.parentRel, name2);
    if (err) {
      setOpError({ rel: editing.parentRel, message: err });
      return;
    }
    await reloadDir(editing.parentRel);
    if (editing.kind === "new-file") {
      onOpenFile(editing.parentRel ? `${editing.parentRel}/${name2}` : name2);
    }
  }, [ops, editing, reloadDir, onOpenFile]);
  const remove = reactExports.useCallback(async (node2) => {
    if (!ops) return;
    setMenu(null);
    const err = await ops.remove(node2.rel, node2.isDir);
    if (err) {
      setOpError({ rel: node2.rel, message: err });
      return;
    }
    await reloadDir(parentOf(node2.rel));
  }, [ops, reloadDir]);
  const newParent = (node2) => node2.isDir ? node2.rel : parentOf(node2.rel);
  const startNew = async (node2, kind) => {
    setMenu(null);
    const parent = newParent(node2);
    if (node2.isDir && !node2.expanded) await toggle(node2);
    setEditing({ kind, parentRel: parent });
  };
  const nameInput = (initial, key) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    NameInput,
    {
      initial,
      onCancel: () => setEditing(null),
      onCommit: (v2) => {
        void commit(v2);
      },
      placeholder: t("fileTree.namePlaceholder")
    },
    key
  );
  const indent2 = (depth) => (dense ? 8 : 6) + depth * 14;
  const noteStyle2 = (depth) => dense ? { padding: "2px 8px", paddingLeft: indent2(depth) + 20, fontFamily: "var(--cth-font-ui)", fontSize: 11.5, color: "var(--cth-ink-500)" } : { padding: "2px 6px", paddingLeft: 24 + depth * 14, fontSize: 12, color: "var(--cth-ink-500)" };
  const errStyle = (depth) => ({ ...noteStyle2(depth), color: "var(--cth-coral)", fontSize: dense ? 11 : 12 });
  const renderNode = (node2, depth) => {
    if (node2.rel === "" && depth === 0) {
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        editing && editing.kind !== "rename" && editing.parentRel === "" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { paddingLeft: dense ? indent2(0) + 14 : 20 }, children: nameInput("", "new-root") }),
        node2.children?.map((c) => renderNode(c, 0)),
        node2.loading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { padding: 8, fontSize: 12, color: "var(--cth-ink-500)" }, children: t("fileTree.loading") }),
        node2.error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { padding: 8, fontSize: 12, color: "var(--cth-coral)" }, children: node2.error }),
        opError?.rel === "" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { padding: 8, fontSize: 12, color: "var(--cth-coral)" }, children: opError.message })
      ] });
    }
    const isActive = activeRel === node2.rel;
    const renamingThis = editing?.kind === "rename" && editing.rel === node2.rel;
    const badge = !node2.isDir ? badges?.[node2.rel] : void 0;
    const holdsChanges = node2.isDir && !node2.expanded && changedDirs.has(node2.rel);
    const onContextMenu = ops ? (e) => {
      e.preventDefault();
      e.stopPropagation();
      setMenu({ x: e.clientX, y: e.clientY, node: node2 });
    } : void 0;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      renamingThis ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { paddingLeft: dense ? indent2(depth) + 14 : 20 + depth * 14 }, children: nameInput(node2.name, `rename-${node2.rel}`) }) : dense ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: IDE_ROW_CLASS,
          "data-tree-row": node2.rel,
          "data-active": isActive || void 0,
          onClick: () => toggle(node2),
          onContextMenu,
          title: node2.rel,
          style: {
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: 5,
            height: 24,
            paddingRight: 8,
            paddingLeft: indent2(depth),
            background: isActive ? "var(--cth-accent-soft, var(--cth-lemon-light))" : "transparent",
            color: isActive ? "var(--cth-ink-900)" : "var(--cth-ink-700)",
            cursor: "pointer",
            fontFamily: "var(--cth-font-ui)",
            fontSize: 12,
            userSelect: "none",
            whiteSpace: "nowrap"
          },
          children: [
            isActive && /* @__PURE__ */ jsxRuntimeExports.jsx("i", { "aria-hidden": true, style: { position: "absolute", left: 0, top: 4, bottom: 4, width: 2, borderRadius: 2, background: IDE_YELLOW } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, style: { width: 14, height: 14, display: "grid", placeItems: "center", flexShrink: 0, color: "var(--cth-ink-500)" }, children: node2.isDir && /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "chevron", size: 12, style: { transform: node2.expanded ? "rotate(90deg)" : "none", transition: "transform 100ms" } }) }),
            node2.isDir ? /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: node2.expanded ? "folderOpen" : "folder", size: 15, style: { color: "var(--cth-ink-500)" } }) : /* @__PURE__ */ jsxRuntimeExports.jsx(FileIcon, { rel: node2.rel, size: 15 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }, children: node2.name }),
            badge && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-badge": badge, style: { flexShrink: 0, fontFamily: "var(--cth-font-mono)", fontSize: 10, fontWeight: 600, color: gitCodeColor(badge) }, children: badge }),
            holdsChanges && /* @__PURE__ */ jsxRuntimeExports.jsx("i", { "aria-hidden": true, style: { width: 5, height: 5, borderRadius: "50%", background: "var(--cth-ink-500)", flexShrink: 0 } }),
            showTimes && !badge && !node2.isDir && node2.mtime ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-mtime": true, style: { flexShrink: 0, fontSize: 10.5, color: "var(--cth-ink-500)", fontVariantNumeric: "tabular-nums" }, children: fmtWhen(node2.mtime) }) : null
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          onClick: () => toggle(node2),
          onContextMenu,
          style: {
            display: "flex",
            alignItems: "center",
            gap: 4,
            padding: "2px 6px",
            paddingLeft: 6 + depth * 14,
            background: isActive ? "var(--cth-lemon-light)" : "transparent",
            cursor: "pointer",
            fontFamily: "var(--cth-font-ui)",
            fontSize: 12,
            color: "var(--cth-ink-900)",
            userSelect: "none"
          },
          children: [
            node2.isDir ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
              width: 10,
              display: "inline-block",
              textAlign: "center",
              fontFamily: "var(--cth-font-mono)",
              color: "var(--cth-ink-700)"
            }, children: node2.expanded ? "▾" : "▸" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { width: 10, display: "inline-block" } }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { name: node2.isDir ? "folder" : "code" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
              flex: 1,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap"
            }, children: node2.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                onClick: (e) => {
                  e.stopPropagation();
                  onCopyPath(node2.rel);
                },
                title: t("fileTree.copyPathTitle"),
                style: {
                  padding: "0 4px",
                  fontSize: 10,
                  fontFamily: "var(--cth-font-ui)",
                  color: "var(--cth-ink-500)",
                  background: "transparent",
                  border: "none",
                  cursor: "pointer"
                },
                children: t("common.copy")
              }
            )
          ]
        }
      ),
      opError?.rel === node2.rel && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: errStyle(depth), children: opError.message }),
      node2.isDir && node2.expanded && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        editing && editing.kind !== "rename" && editing.parentRel === node2.rel && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { paddingLeft: dense ? indent2(depth + 1) + 14 : 20 + (depth + 1) * 14 }, children: nameInput("", `new-${node2.rel}`) }),
        node2.loading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: noteStyle2(depth), children: t("fileTree.loading") }),
        node2.error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: errStyle(depth), children: node2.error }),
        node2.children?.map((c) => renderNode(c, depth + 1))
      ] })
    ] }, node2.rel);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-file-tree": dense ? "dense" : void 0,
      style: {
        overflow: "auto",
        height: "100%",
        background: "var(--cth-cream-50)",
        paddingTop: 4,
        paddingBottom: dense ? 12 : 0
      },
      onContextMenu: ops ? (e) => {
        if (e.target !== e.currentTarget) return;
        e.preventDefault();
        setMenu({ x: e.clientX, y: e.clientY, node: tree });
      } : void 0,
      children: [
        renderNode(tree, 0),
        menu && ops && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            ref: menuRef,
            role: "menu",
            onMouseDown: (e) => e.stopPropagation(),
            style: {
              position: "fixed",
              left: menuAt?.left ?? menu.x,
              top: menuAt?.top ?? menu.y,
              zIndex: 400,
              minWidth: 190,
              padding: 5,
              background: "var(--cth-cream-50)",
              color: "var(--cth-ink-900)",
              border: "1px solid var(--cth-ink-300)",
              borderRadius: 9,
              boxShadow: "var(--cth-shadow-hard)",
              display: "flex",
              flexDirection: "column"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { onClick: () => {
                void startNew(menu.node, "new-file");
              }, children: t("fileTree.newFile") }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { onClick: () => {
                void startNew(menu.node, "new-folder");
              }, children: t("fileTree.newFolder") }),
              menu.node.rel !== "" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 1, background: "var(--cth-ink-300)", margin: "4px 0" } }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { onClick: () => {
                  setEditing({ kind: "rename", rel: menu.node.rel, initial: menu.node.name });
                  setMenu(null);
                }, children: t("fileTree.rename") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { onClick: () => {
                  onCopyPath(menu.node.rel);
                  setMenu(null);
                }, children: t("fileTree.copyPath") }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(MenuItem, { danger: true, onClick: () => {
                  void remove(menu.node);
                }, children: t("fileTree.moveToBin") })
              ] })
            ]
          }
        )
      ]
    }
  );
}
function MenuItem({ children, onClick, danger }) {
  const [hover, setHover] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      role: "menuitem",
      onClick,
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => setHover(false),
      style: {
        padding: "6px 9px",
        border: "none",
        borderRadius: 6,
        textAlign: "start",
        font: "inherit",
        fontFamily: "var(--cth-font-ui)",
        fontSize: 12,
        cursor: "pointer",
        background: hover ? "var(--cth-surface-active, var(--cth-cream-200))" : "transparent",
        color: danger ? "var(--cth-status-blocked)" : "var(--cth-ink-900)"
      },
      children
    }
  );
}
function NameInput({ initial, onCommit, onCancel, placeholder }) {
  const [value, setValue] = reactExports.useState(initial);
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.focus();
    const dot = initial.lastIndexOf(".");
    if (dot > 0) el.setSelectionRange(0, dot);
    else el.select();
  }, [initial]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "input",
    {
      ref,
      value,
      placeholder,
      spellCheck: false,
      onChange: (e) => setValue(e.target.value),
      onBlur: () => onCancel(),
      onKeyDown: (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          onCommit(value);
        } else if (e.key === "Escape") {
          e.preventDefault();
          onCancel();
        }
      },
      style: {
        width: "calc(100% - 28px)",
        height: 20,
        margin: "2px 0",
        padding: "0 5px",
        font: "inherit",
        fontFamily: "var(--cth-font-ui)",
        fontSize: 12,
        border: "1px solid var(--cth-accent, var(--cth-lemon))",
        borderRadius: 4,
        outline: "none",
        background: "var(--cth-cream-50)",
        color: "var(--cth-ink-900)"
      }
    }
  );
}
function detectLineEnding(content2) {
  const s = typeof content2 === "string" ? content2 : "";
  const total = (s.match(/\n/g) ?? []).length;
  if (total === 0) return "none";
  const crlf = (s.match(/\r\n/g) ?? []).length;
  if (crlf === 0) return "LF";
  if (crlf === total) return "CRLF";
  return "mixed";
}
function countLines(content2) {
  const s = typeof content2 === "string" ? content2 : "";
  return s.split("\n").length;
}
function utf8Bytes(content2) {
  const s = typeof content2 === "string" ? content2 : "";
  let n = 0;
  for (const ch of s) {
    const c = ch.codePointAt(0);
    n += c < 128 ? 1 : c < 2048 ? 2 : c < 65536 ? 3 : 4;
  }
  return n;
}
const LANGUAGE_LABELS = {
  typescript: "TypeScript",
  javascript: "JavaScript",
  json: "JSON",
  markdown: "Markdown",
  python: "Python",
  ruby: "Ruby",
  go: "Go",
  rust: "Rust",
  java: "Java",
  c: "C",
  cpp: "C++",
  csharp: "C#",
  php: "PHP",
  shell: "Shell",
  html: "HTML",
  css: "CSS",
  scss: "SCSS",
  less: "Less",
  yaml: "YAML",
  ini: "INI",
  xml: "XML",
  sql: "SQL",
  dockerfile: "Dockerfile",
  plaintext: "Plain text"
};
function languageLabel(languageId) {
  return LANGUAGE_LABELS[languageId] ?? languageId;
}
function breadcrumb(root2, rel) {
  const rootName = (root2 ?? "").replace(/[/\\]+$/, "").split(/[/\\]/).pop() || (root2 ?? "");
  const parts = (rel ?? "").split("/").filter(Boolean);
  const crumbs = [{ label: rootName, rel: "" }];
  for (let i = 0; i < parts.length - 1; i++) {
    crumbs.push({ label: parts[i], rel: parts.slice(0, i + 1).join("/") });
  }
  if (parts.length) crumbs.push({ label: parts[parts.length - 1], rel: null });
  return crumbs;
}
const IS_MAC = typeof navigator !== "undefined" && /mac/i.test(navigator.userAgent);
const ACCENT$1 = "var(--cth-accent, var(--cth-lemon))";
const ACCENT_INK = "var(--cth-accent-ink, var(--cth-ink-900))";
const HOVER$2 = "var(--cth-surface-active, var(--cth-cream-200))";
function Breadcrumb({ root: root2, rel, onPickFolder }) {
  const { t } = useTranslation();
  const crumbs = breadcrumb(root2, rel);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "nav",
    {
      "aria-label": t("ide.status.pathLabel"),
      style: {
        display: "flex",
        alignItems: "center",
        gap: 2,
        minWidth: 0,
        flex: 1,
        overflow: "hidden",
        whiteSpace: "nowrap",
        fontFamily: "var(--cth-font-ui)",
        fontSize: 12
      },
      children: crumbs.map((c, i) => {
        const last2 = i === crumbs.length - 1;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", alignItems: "center", minWidth: 0 }, children: [
          i > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": true, style: { padding: "0 2px", color: "var(--cth-ink-300)" }, children: "/" }),
          last2 || !onPickFolder ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              title: last2 ? `${root2}/${rel}` : c.label,
              style: {
                padding: "2px 4px",
                borderRadius: 4,
                color: last2 ? "var(--cth-ink-900)" : "var(--cth-ink-500)",
                fontWeight: last2 ? 500 : 400,
                overflow: "hidden",
                textOverflow: "ellipsis"
              },
              children: c.label
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              className: "ide-crumb",
              onClick: () => onPickFolder(c.rel ?? ""),
              title: t("ide.create.aimHere"),
              style: {
                padding: "2px 4px",
                borderRadius: 4,
                border: "none",
                background: "transparent",
                cursor: "pointer",
                font: "inherit",
                color: "var(--cth-ink-500)",
                maxWidth: 160,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap"
              },
              children: c.label
            }
          )
        ] }, `${c.rel ?? "file"}-${i}`);
      })
    }
  );
}
function SaveChip({ dirty, saveState, error, onSave }) {
  const { t } = useTranslation();
  const chip2 = {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    flexShrink: 0,
    padding: "0 6px",
    height: 18,
    borderRadius: 5,
    fontFamily: "var(--cth-font-ui)",
    fontSize: 10.5,
    fontWeight: 500,
    lineHeight: "18px",
    whiteSpace: "nowrap"
  };
  if (saveState === "saving") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { ...chip2, background: "var(--cth-sky-light)", color: "var(--cth-ink-900)" }, children: t("ide.status.saving") });
  }
  if (saveState === "error") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { title: error, style: { ...chip2, background: "var(--cth-coral-light)", color: "var(--cth-ink-900)" }, children: t("ide.status.saveFailed") });
  }
  if (saveState === "saved") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { ...chip2, background: "var(--cth-cream-200)", color: "var(--cth-ink-700)" }, children: t("idePanel.saved") });
  }
  if (dirty && onSave) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: onSave,
        title: t("ide.status.unsaved"),
        "aria-label": `${t("ide.status.save")}: ${t("ide.status.unsaved")}`,
        style: {
          ...chip2,
          height: 22,
          padding: "0 8px",
          border: "none",
          cursor: "pointer",
          fontSize: 11.5,
          background: ACCENT$1,
          color: ACCENT_INK,
          borderRadius: 6
        },
        children: [
          t("ide.status.save"),
          /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { style: { font: "inherit", fontFamily: "var(--cth-font-mono)", fontSize: 10, opacity: 0.75 }, children: IS_MAC ? "⌘S" : "Ctrl+S" })
        ]
      }
    );
  }
  if (dirty) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { ...chip2, background: "var(--cth-lemon-light)", color: "var(--cth-ink-900)" }, children: t("ide.status.unsaved") });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { title: t("ide.status.onDisk"), style: { ...chip2, background: "var(--cth-cream-200)", color: "var(--cth-ink-500)" }, children: t("idePanel.saved") });
}
function EditorStatusBar({ content: content2, caret, languageId, dirty, saveState, error, onShowKeys, branch, onSave }) {
  const { t } = useTranslation();
  const lines = countLines(content2);
  const eol = detectLineEnding(content2);
  const bytes = utf8Bytes(content2);
  const cell = {
    fontFamily: "var(--cth-font-mono)",
    fontSize: 11,
    color: "var(--cth-ink-500)",
    whiteSpace: "nowrap",
    flexShrink: 0,
    fontVariantNumeric: "tabular-nums"
  };
  const word = { ...cell, fontFamily: "var(--cth-font-ui)" };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: {
    height: 24,
    display: "flex",
    alignItems: "center",
    gap: 14,
    padding: "0 6px 0 12px",
    flexShrink: 0,
    background: "var(--cth-cream-100)",
    borderTop: "1px solid var(--cth-ink-300)"
  }, children: [
    branch && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { ...word, display: "inline-flex", alignItems: "center", gap: 5 }, title: t("ide.status.branch"), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "git", size: 13 }),
      branch
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: cell, children: t("ide.status.position", { line: caret?.line ?? 1, col: caret?.column ?? 1 }) }),
    caret && caret.selected > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: cell, children: t("ide.status.selected", { n: caret.selected }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: cell, children: t("ide.status.lines", { n: lines }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: cell, title: t("ide.status.bytesTitle"), children: formatBytes(bytes) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: cell, title: eol === "mixed" ? t("ide.status.eolMixedTitle") : void 0, children: eol === "none" ? t("ide.status.eolNone") : eol === "mixed" ? t("ide.status.eolMixed") : eol }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: word, children: languageId === "plaintext" ? t("ide.status.plainText") : languageLabel(languageId) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1 } }),
    saveState !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(SaveChip, { dirty: !!dirty, saveState, error, onSave }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        className: "ide-keys-btn",
        onClick: onShowKeys,
        title: t("ide.keys.title"),
        "aria-label": t("ide.keys.title"),
        style: {
          width: 22,
          height: 22,
          borderRadius: 6,
          border: "none",
          padding: 0,
          background: "transparent",
          display: "grid",
          placeItems: "center",
          color: "var(--cth-ink-500)",
          cursor: "pointer",
          flexShrink: 0
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "keys", size: 14 })
      }
    )
  ] });
}
function shortcutRows(t) {
  const mod = IS_MAC ? "⌘" : "Ctrl+";
  const shift2 = IS_MAC ? "⇧" : "Shift+";
  const alt = IS_MAC ? "⌥" : "Alt+";
  const ctrl = IS_MAC ? "⌃" : "Ctrl+";
  return [
    [`${mod}S`, t("ide.keys.save")],
    [`${mod}N`, t("ide.keys.newFile")],
    [`${mod}P`, t("ide.keys.findFile")],
    [`${shift2}${mod}F`, t("ide.keys.findText")],
    ["Esc", t("ide.keys.closeIde")],
    [`${mod}F`, t("ide.keys.findInFile")],
    [IS_MAC ? `${alt}${mod}F` : "Ctrl+H", t("ide.keys.replace")],
    ["F1", t("ide.keys.palette")],
    [`${ctrl}G`, t("ide.keys.goToLine")],
    [`${shift2}${mod}O`, t("ide.keys.goToSymbol")]
  ];
}
function ShortcutSheet({ onClose }) {
  const { t } = useTranslation();
  const ref = reactExports.useRef(null);
  reactExports.useEffect(() => {
    ref.current?.focus();
  }, []);
  const rows = shortcutRows((k2) => t(k2));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { onClick: onClose, style: { position: "fixed", inset: 0, zIndex: 419 } }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        ref,
        role: "dialog",
        "aria-label": t("ide.keys.title"),
        tabIndex: -1,
        onKeyDown: (e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            onClose();
          }
        },
        style: {
          position: "absolute",
          insetInlineEnd: 12,
          bottom: 32,
          zIndex: 420,
          width: 300,
          padding: "10px 12px",
          background: "var(--cth-cream-100)",
          border: "1px solid var(--cth-ink-300)",
          borderRadius: 10,
          boxShadow: "var(--cth-shadow-hard)",
          outline: "none"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
            fontFamily: "var(--cth-font-ui)",
            fontSize: 12,
            fontWeight: 600,
            color: "var(--cth-ink-900)",
            marginBottom: 6
          }, children: t("ide.keys.title") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "grid", gridTemplateColumns: "1fr auto", gap: "3px 10px", alignItems: "baseline" }, children: rows.map(([keys2, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx(ShortcutRow, { keys: keys2, label }, label)) })
        ]
      }
    )
  ] });
}
function ShortcutRow({ keys: keys2, label }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontFamily: "var(--cth-font-ui)", fontSize: 12, color: "var(--cth-ink-700)" }, children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
      fontFamily: "var(--cth-font-mono)",
      fontSize: 10.5,
      color: "var(--cth-ink-500)",
      background: "var(--cth-cream-200)",
      border: "1px solid var(--cth-ink-300)",
      padding: "0 4px",
      borderRadius: 4,
      lineHeight: "15px",
      justifySelf: "end",
      whiteSpace: "nowrap"
    }, children: keys2 })
  ] });
}
const CHROME_CSS = [
  `.ide-crumb:hover{background:${HOVER$2};color:var(--cth-ink-900)}`,
  `.ide-keys-btn:hover{background:${HOVER$2};color:var(--cth-ink-900)}`
].join("");
if (typeof document !== "undefined" && !document.getElementById("ide-chrome-style")) {
  const style = document.createElement("style");
  style.id = "ide-chrome-style";
  style.textContent = CHROME_CSS;
  document.head.appendChild(style);
}
const INDEX_SKIP_DIRS = /* @__PURE__ */ new Set([
  ".git",
  "node_modules",
  "dist",
  "out",
  "build",
  "coverage",
  ".next",
  ".nuxt",
  ".cache",
  ".turbo",
  ".parcel-cache",
  "__pycache__",
  ".venv",
  "venv",
  ".mypy_cache",
  ".pytest_cache",
  "target",
  "vendor",
  "Pods",
  ".gradle",
  ".dart_tool"
]);
const DEFAULT_MAX_FILES = 2e4;
const DEFAULT_MAX_DIRS = 4e3;
async function collectFiles(list2, limits = {}) {
  const maxFiles = Math.max(1, limits.maxFiles ?? DEFAULT_MAX_FILES);
  const maxDirs = Math.max(1, limits.maxDirs ?? DEFAULT_MAX_DIRS);
  const entries2 = [];
  const queue = [""];
  const seen = /* @__PURE__ */ new Set([""]);
  let dirsScanned = 0;
  let truncated = false;
  while (queue.length) {
    if (dirsScanned >= maxDirs) {
      truncated = true;
      break;
    }
    const dir = queue.shift();
    const res = await list2(dir);
    dirsScanned++;
    if (!res.ok) continue;
    for (const e of res.entries) {
      const rel = dir ? `${dir}/${e.name}` : e.name;
      if (e.isDir) {
        if (INDEX_SKIP_DIRS.has(e.name)) continue;
        if (seen.has(rel)) continue;
        seen.add(rel);
        queue.push(rel);
        continue;
      }
      if (entries2.length >= maxFiles) {
        truncated = true;
        return { entries: entries2, truncated, dirsScanned };
      }
      entries2.push({ rel, name: e.name, dir });
    }
  }
  return { entries: entries2, truncated, dirsScanned };
}
const DEFAULT_NAME_LIMIT = 60;
function matchNames(entries2, query, limit = DEFAULT_NAME_LIMIT) {
  const terms = (typeof query === "string" ? query : "").trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return { matches: [], total: 0, truncated: false };
  const scored = [];
  for (const e of entries2) {
    const lowerRel = e.rel.toLowerCase();
    if (!terms.every((term) => lowerRel.includes(term))) continue;
    const head = terms[0];
    const lowerName = e.name.toLowerCase();
    const inName = lowerName.includes(head);
    const at = inName ? lowerName.indexOf(head) : e.dir.toLowerCase().indexOf(head);
    const rank = !inName ? 3 : lowerName === head ? 0 : at === 0 ? 1 : 2;
    scored.push({
      // `at` can be -1 when the head term straddles the slash between folder
      // and name ("ide/panel"): the path contains it, neither piece does. The
      // row then draws no highlight rather than an invented one.
      m: { rel: e.rel, name: e.name, dir: e.dir, inName, start: at, length: at < 0 ? 0 : head.length },
      rank,
      at
    });
  }
  scored.sort((a, b) => a.rank - b.rank || a.m.rel.length - b.m.rel.length || a.m.rel.localeCompare(b.m.rel));
  const cap2 = Math.max(1, limit);
  return {
    matches: scored.slice(0, cap2).map((s) => s.m),
    total: scored.length,
    truncated: scored.length > cap2
  };
}
const NAME_DEBOUNCE_MS = 120;
const TEXT_DEBOUNCE_MS = 250;
const NO_OPTIONS = { caseSensitive: false, wholeWord: false, regex: false };
function useWorkspaceSearch(root2, query, opts = NO_OPTIONS, run = 0, nameLimit = DEFAULT_NAME_LIMIT, indexNonce = 0) {
  const [index2, setIndex] = reactExports.useState({ kind: "building" });
  const [applied, setApplied] = reactExports.useState("");
  const [text2, setText] = reactExports.useState({ kind: "idle" });
  const [rebuild, setRebuild] = reactExports.useState(0);
  const runId = reactExports.useRef(0);
  const lastRun = reactExports.useRef(run);
  const indexedRoot = reactExports.useRef(null);
  reactExports.useEffect(() => {
    let alive = true;
    if (indexedRoot.current !== root2) setIndex({ kind: "building" });
    indexedRoot.current = root2;
    void collectFiles(async (rel) => {
      const res = await window.cth.listDir(root2, rel);
      return res.ok ? { ok: true, entries: res.entries } : { ok: false, error: res.error };
    }).then((ix) => {
      if (alive) setIndex({ kind: "ready", index: ix });
    });
    return () => {
      alive = false;
    };
  }, [root2, rebuild, indexNonce]);
  const reindex = reactExports.useCallback(() => setRebuild((n) => n + 1), []);
  reactExports.useEffect(() => {
    const id = window.setTimeout(() => setApplied(query), NAME_DEBOUNCE_MS);
    return () => window.clearTimeout(id);
  }, [query]);
  const nameResults = reactExports.useMemo(
    () => matchNames(index2.kind === "ready" ? index2.index.entries : [], applied, nameLimit),
    [index2, applied, nameLimit]
  );
  const { caseSensitive, wholeWord, regex } = opts;
  reactExports.useEffect(() => {
    const q = query.trim();
    const pressed = run !== lastRun.current;
    lastRun.current = run;
    if (!q) {
      runId.current++;
      setText({ kind: "idle" });
      return;
    }
    const delay = pressed ? 0 : TEXT_DEBOUNCE_MS;
    const id = window.setTimeout(() => {
      const mine = ++runId.current;
      setText({ kind: "searching" });
      void window.cth.searchFiles(root2, q, { caseSensitive, wholeWord, regex }).then((res) => {
        if (mine !== runId.current) return;
        if (!res.ok) {
          setText({ kind: "error", message: res.error });
          return;
        }
        setText({ kind: "done", hits: res.hits, truncated: res.truncated, filesScanned: res.filesScanned });
      });
    }, delay);
    return () => window.clearTimeout(id);
  }, [root2, query, caseSensitive, wholeWord, regex, run]);
  return reactExports.useMemo(() => {
    const hits = text2.kind === "done" ? text2.hits : [];
    const hasQuery = query.trim().length > 0;
    const status2 = !hasQuery ? "idle" : text2.kind === "error" ? "error" : index2.kind === "building" ? "indexing" : text2.kind === "done" ? "ready" : "searching";
    return {
      names: nameResults.matches,
      namesTotal: nameResults.total,
      namesTruncated: nameResults.truncated,
      indexTruncated: index2.kind === "ready" ? index2.index.truncated : false,
      indexed: index2.kind === "ready" ? index2.index.entries.length : null,
      hits,
      hitFiles: new Set(hits.map((h2) => h2.rel)).size,
      hitsTruncated: text2.kind === "done" ? text2.truncated : false,
      filesScanned: text2.kind === "done" ? text2.filesScanned : 0,
      status: status2,
      error: text2.kind === "error" ? text2.message : void 0,
      reindex
    };
  }, [nameResults, index2, text2, query, reindex]);
}
const QUICK_CAP = 5;
function quickRows(search2, cap2, commands) {
  const rows = [];
  for (const hit of search2.names.slice(0, cap2)) rows.push({ id: `f:${hit.rel}`, kind: "file", hit });
  for (const hit of search2.hits.slice(0, cap2)) rows.push({ id: `h:${hit.rel}:${hit.line}:${hit.col}`, kind: "hit", hit });
  if (search2.hits.length > cap2 || search2.hitsTruncated || search2.namesTruncated) {
    rows.push({ id: "more", kind: "more", total: search2.hits.length });
  }
  if (commands) rows.push({ id: "c:newFile", kind: "command", command: "newFile" });
  return rows;
}
function QuickOpen({ root: root2, indexNonce, focusNonce, onOpen, onOpenHit, onNewFile, onShowAll }) {
  const { t } = useTranslation();
  const [query, setQuery] = reactExports.useState("");
  const [open, setOpen] = reactExports.useState(false);
  const [active, setActive] = reactExports.useState(0);
  const inputRef = reactExports.useRef(null);
  const wrapRef = reactExports.useRef(null);
  const search2 = useWorkspaceSearch(root2, query, void 0, void 0, void 0, indexNonce);
  const rows = reactExports.useMemo(() => quickRows(search2, QUICK_CAP, true), [search2]);
  const showing = open && query.trim().length > 0;
  const kit = useKitOn();
  reactExports.useEffect(() => {
    if (!focusNonce) return;
    inputRef.current?.focus();
    inputRef.current?.select();
  }, [focusNonce]);
  reactExports.useEffect(() => {
    setActive(0);
  }, [query, rows.length]);
  reactExports.useEffect(() => {
    if (!showing) return;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    window.addEventListener("mousedown", onDown);
    return () => window.removeEventListener("mousedown", onDown);
  }, [showing]);
  const pick = (row) => {
    if (!row) return;
    if (row.kind === "file") onOpen(row.hit.rel);
    else if (row.kind === "hit") onOpenHit(row.hit.rel, row.hit.line, row.hit.col, row.hit.length);
    else if (row.kind === "more") onShowAll(query);
    else onNewFile();
    setOpen(false);
    setQuery("");
    inputRef.current?.blur();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: wrapRef, style: { position: "relative", width: "min(520px, 44vw)", height: 28 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      height: 28,
      padding: "0 8px 0 10px",
      border: "1px solid var(--cth-ink-300)",
      borderRadius: "var(--cth-radius-md, 8px)",
      background: showing ? "var(--cth-cream-50)" : "var(--cth-cream-100)",
      color: "var(--cth-ink-500)",
      cursor: "text"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "search", size: 13 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          ref: inputRef,
          value: query,
          onChange: (e) => {
            setQuery(e.target.value);
            setOpen(true);
          },
          onFocus: () => setOpen(true),
          onKeyDown: (e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((i) => Math.min(rows.length - 1, i + 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((i) => Math.max(0, i - 1));
            } else if (e.key === "Enter") {
              e.preventDefault();
              pick(rows[active] ?? rows[0]);
            } else if (e.key === "Escape") {
              e.preventDefault();
              setOpen(false);
              setQuery("");
              inputRef.current?.blur();
            }
          },
          id: "cth-ide-quick-search",
          name: "ideQuickSearch",
          placeholder: t("ide.quick.placeholder"),
          "aria-label": t("ide.quick.placeholder"),
          "aria-expanded": showing,
          spellCheck: false,
          style: { flex: 1, minWidth: 0, border: "none", background: "none", outline: "none", font: "inherit", fontSize: 12.5, color: "var(--cth-ink-900)" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Kbd, { ...keycap(kit, showing), children: IS_MAC ? "⌘P" : "Ctrl+P" }, showing ? "open" : "shut")
    ] }),
    showing && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "listbox", className: settle(kit), style: {
      position: "absolute",
      left: 0,
      right: 0,
      top: 34,
      zIndex: 40,
      padding: 6,
      maxHeight: "60vh",
      overflowY: "auto",
      background: "var(--cth-cream-50)",
      border: "1px solid var(--cth-ink-300)",
      borderRadius: "var(--cth-radius-lg, 10px)",
      boxShadow: "var(--cth-shadow-hard)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(SearchResults, { search: search2, query, rows, activeId: rows[active]?.id, onPick: pick }) })
  ] });
}
function SearchResults({ search: search2, query, rows, activeId, onPick }) {
  const { t } = useTranslation();
  const files = rows.filter((r) => r.kind === "file");
  const hits = rows.filter((r) => r.kind === "hit");
  const more = rows.find((r) => r.kind === "more");
  const commands = rows.filter((r) => r.kind === "command");
  const nothing = files.length === 0 && hits.length === 0 && search2.status === "ready";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    files.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { children: t("ide.quick.files") }),
    files.map((r) => r.kind === "file" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Row$1, { on: r.id === activeId, onClick: () => onPick(r), title: r.hit.rel, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FileIcon, { rel: r.hit.rel, size: 14 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontWeight: 500, whiteSpace: "nowrap" }, children: r.hit.inName && r.hit.start >= 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Marked, { text: r.hit.name, start: r.hit.start, length: r.hit.length }) : r.hit.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Path, { children: r.hit.dir })
    ] }, r.id)),
    hits.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Section, { children: [
      t("ide.quick.inFiles"),
      " · ",
      t("ide.search.count", { hits: search2.hits.length, files: search2.hitFiles })
    ] }),
    hits.map((r) => r.kind === "hit" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Row$1, { on: r.id === activeId, onClick: () => onPick(r), title: `${r.hit.rel}:${r.hit.line}:${r.hit.col}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FileIcon, { rel: r.hit.rel, size: 14 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { whiteSpace: "nowrap" }, children: r.hit.rel.split("/").pop() }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "var(--cth-ink-500)", fontSize: 11, flexShrink: 0 }, children: [
        ":",
        r.hit.line
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "pre", fontFamily: "var(--cth-font-mono)", fontSize: 11.5, color: "var(--cth-ink-700)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Marked, { text: r.hit.text.trimStart(), start: r.hit.col - 1 - (r.hit.text.length - r.hit.text.trimStart().length), length: r.hit.length }) })
    ] }, r.id)),
    more && more.kind === "more" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Row$1, { on: more.id === activeId, onClick: () => onPick(more), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Path, { children: t("ide.quick.showAll", { n: more.total }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1 } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Kbd, { children: IS_MAC ? "⇧⌘F" : "Ctrl+Shift+F" })
    ] }, more.id),
    search2.status === "indexing" && /* @__PURE__ */ jsxRuntimeExports.jsx(Note, { children: t("ide.find.indexing") }),
    search2.status === "searching" && /* @__PURE__ */ jsxRuntimeExports.jsx(Note, { children: t("ide.search.working") }),
    search2.status === "error" && /* @__PURE__ */ jsxRuntimeExports.jsx(Note, { tone: "error", children: search2.error }),
    nothing && /* @__PURE__ */ jsxRuntimeExports.jsx(Note, { children: t("ide.quick.none", { query: query.trim() }) }),
    commands.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Section, { children: t("ide.quick.commands") }),
    commands.map((r) => r.kind === "command" && /* @__PURE__ */ jsxRuntimeExports.jsxs(Row$1, { on: r.id === activeId, onClick: () => onPick(r), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "newFile", size: 14, style: { color: "var(--cth-ink-500)" } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontWeight: 500 }, children: t("ide.create.title") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1 } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Kbd, { children: IS_MAC ? "⌘N" : "Ctrl+N" })
    ] }, r.id))
  ] });
}
function Marked({ text: text2, start, length }) {
  if (start < 0 || length <= 0) return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: text2 });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    text2.slice(0, start),
    /* @__PURE__ */ jsxRuntimeExports.jsx("mark", { style: { background: "var(--cth-accent-soft, var(--cth-lemon-light))", color: "inherit", borderRadius: 2, padding: "0 1px" }, children: text2.slice(start, start + length) }),
    text2.slice(start + length)
  ] });
}
function Section({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 10.5, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--cth-ink-500)", fontWeight: 600, padding: "6px 8px 3px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children });
}
function Row$1({ on, onClick, title, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      role: "option",
      "aria-selected": on,
      title,
      onMouseDown: (e) => e.preventDefault(),
      onClick,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        width: "100%",
        minWidth: 0,
        padding: "5px 8px",
        border: "none",
        borderRadius: "var(--cth-radius-sm, 6px)",
        textAlign: "start",
        font: "inherit",
        fontSize: 12.5,
        cursor: "pointer",
        color: "var(--cth-ink-900)",
        background: on ? "var(--cth-surface-active, var(--cth-cream-200))" : "transparent"
      },
      onMouseEnter: (e) => {
        if (!on) e.currentTarget.style.background = "var(--cth-surface-active, var(--cth-cream-200))";
      },
      onMouseLeave: (e) => {
        if (!on) e.currentTarget.style.background = "transparent";
      },
      children
    }
  );
}
function Path({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--cth-ink-500)", fontSize: 11, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0 }, children });
}
function Note({ children, tone }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { padding: "6px 8px", fontSize: 12, color: tone === "error" ? "var(--cth-coral)" : "var(--cth-ink-500)" }, children });
}
const kbdStyle = {
  fontFamily: "var(--cth-font-mono)",
  fontSize: 10,
  color: "var(--cth-ink-500)",
  background: "var(--cth-cream-200)",
  border: "1px solid var(--cth-ink-300)",
  borderRadius: 4,
  padding: "0 4px",
  lineHeight: "15px",
  whiteSpace: "nowrap",
  flexShrink: 0
};
function Kbd({ children, ...rest }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("kbd", { style: kbdStyle, ...rest, children });
}
function SearchPane({ root: root2, indexNonce, focusNonce, query: handed, onOpen, onOpenHit }) {
  const { t } = useTranslation();
  const [query, setQuery] = reactExports.useState(handed ?? "");
  const [opts, setOpts] = reactExports.useState({ caseSensitive: false, wholeWord: false, regex: false });
  const [run, setRun] = reactExports.useState(0);
  const [collapsed2, setCollapsed] = reactExports.useState({});
  const inputRef = reactExports.useRef(null);
  const search2 = useWorkspaceSearch(root2, query, opts, run, void 0, indexNonce);
  reactExports.useEffect(() => {
    if (handed !== void 0) setQuery(handed);
  }, [handed]);
  reactExports.useEffect(() => {
    if (!focusNonce) return;
    inputRef.current?.focus();
    inputRef.current?.select();
  }, [focusNonce]);
  const groups = reactExports.useMemo(() => {
    const by = /* @__PURE__ */ new Map();
    for (const h2 of search2.hits) {
      const list2 = by.get(h2.rel);
      if (list2) list2.push(h2);
      else by.set(h2.rel, [h2]);
    }
    return [...by.entries()].map(([rel, hits]) => ({ rel, hits }));
  }, [search2.hits]);
  const hasQuery = query.trim().length > 0;
  const toggle = (key) => setOpts((o) => ({ ...o, [key]: !o[key] }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", minHeight: 0, height: "100%", fontFamily: "var(--cth-font-ui)", color: "var(--cth-ink-900)" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: {
      margin: "8px 8px 6px",
      display: "flex",
      alignItems: "center",
      gap: 6,
      height: 30,
      padding: "0 6px 0 9px",
      flexShrink: 0,
      border: "1px solid var(--cth-ink-300)",
      borderRadius: "var(--cth-radius-md, 8px)",
      background: "var(--cth-cream-50)",
      cursor: "text"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "search", size: 13, style: { color: "var(--cth-ink-500)" } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          ref: inputRef,
          value: query,
          onChange: (e) => setQuery(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              setRun((n) => n + 1);
            }
          },
          id: "cth-ide-find-search",
          name: "ideFindSearch",
          placeholder: t("ide.search.placeholder"),
          "aria-label": t("ide.search.placeholder"),
          spellCheck: false,
          style: { flex: 1, minWidth: 0, border: "none", background: "none", outline: "none", font: "inherit", fontSize: 12.5, color: "var(--cth-ink-900)" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Opt, { on: opts.caseSensitive, title: t("ide.search.caseTitle"), onClick: () => toggle("caseSensitive"), children: "Aa" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Opt, { on: opts.wholeWord, title: t("ide.search.wordTitle"), onClick: () => toggle("wholeWord"), children: "ab" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Opt, { on: opts.regex, title: t("ide.search.regexTitle"), onClick: () => toggle("regex"), children: ".*" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { padding: "2px 12px 6px", fontSize: 11.5, lineHeight: 1.45, color: "var(--cth-ink-500)", flexShrink: 0 }, children: [
      !hasQuery && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("ide.search.hint") }),
      hasQuery && search2.status === "indexing" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("ide.find.indexing") }),
      hasQuery && search2.status === "searching" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("ide.search.working") }),
      hasQuery && search2.status === "error" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { color: "var(--cth-coral)" }, children: search2.error }),
      hasQuery && search2.status === "ready" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        search2.hits.length === 0 ? t("ide.search.none") : t("ide.search.count", { hits: search2.hits.length, files: search2.hitFiles }),
        " · ",
        search2.namesTotal === 0 ? t("ide.find.none") : t("ide.search.nameCount", { n: search2.namesTotal })
      ] }),
      search2.indexTruncated && search2.indexed !== null && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("ide.find.indexTruncated", { n: search2.indexed }) }),
      search2.namesTruncated && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("ide.find.listTruncated", { shown: search2.names.length, total: search2.namesTotal }) }),
      search2.hitsTruncated && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("ide.search.truncated") })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minHeight: 0, overflowY: "auto", paddingBottom: 12 }, children: [
      search2.names.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { children: t("ide.search.sectionNames") }),
        search2.names.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Row, { onClick: () => onOpen(m.rel), title: m.rel, indent: 12, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileIcon, { rel: m.rel, size: 14 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: m.inName && m.start >= 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Marked, { text: m.name, start: m.start, length: m.length }) : m.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--cth-ink-500)", fontSize: 11, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0, marginLeft: "auto", maxWidth: 110 }, children: m.dir })
        ] }, m.rel))
      ] }),
      groups.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(SectionLabel, { children: t("ide.search.sectionText") }),
      groups.map((g) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Row, { onClick: () => setCollapsed((p) => ({ ...p, [g.rel]: !p[g.rel] })), title: g.rel, indent: 10, strong: true, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { width: 14, display: "grid", placeItems: "center", color: "var(--cth-ink-500)", flexShrink: 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "chevron", size: 13, style: { transform: collapsed2[g.rel] ? "none" : "rotate(90deg)", transition: "transform 100ms" } }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileIcon, { rel: g.rel, size: 14 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { whiteSpace: "nowrap" }, children: g.rel.split("/").pop() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--cth-ink-500)", fontSize: 11, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0, flex: 1, fontWeight: 400 }, children: g.rel.includes("/") ? g.rel.slice(0, g.rel.lastIndexOf("/")) : "" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 10.5, color: "var(--cth-ink-500)", background: "var(--cth-cream-200)", borderRadius: 8, padding: "0 6px", lineHeight: "16px", fontFamily: "var(--cth-font-mono)", flexShrink: 0 }, children: g.hits.length })
        ] }),
        !collapsed2[g.rel] && g.hits.map((h2, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => onOpenHit(h2.rel, h2.line, h2.col, h2.length),
            title: `${h2.rel}:${h2.line}:${h2.col}`,
            style: {
              display: "flex",
              gap: 8,
              width: "100%",
              alignItems: "baseline",
              minWidth: 0,
              padding: "2px 10px 2px 30px",
              border: "none",
              background: "transparent",
              font: "inherit",
              fontSize: 11.5,
              color: "var(--cth-ink-700)",
              cursor: "pointer",
              textAlign: "start"
            },
            onMouseEnter: (e) => {
              e.currentTarget.style.background = "var(--cth-surface-active, var(--cth-cream-200))";
            },
            onMouseLeave: (e) => {
              e.currentTarget.style.background = "transparent";
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--cth-ink-500)", fontFamily: "var(--cth-font-mono)", fontSize: 10.5, flexShrink: 0, width: 26, textAlign: "end", fontVariantNumeric: "tabular-nums" }, children: h2.line }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "pre", fontFamily: "var(--cth-font-mono)", fontSize: 11 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Marked, { text: h2.text, start: h2.col - 1, length: h2.length }) })
            ]
          },
          `${h2.line}:${h2.col}:${i}`
        ))
      ] }, g.rel))
    ] })
  ] });
}
function Opt({ on, title, onClick, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      title,
      "aria-pressed": on,
      onClick,
      style: {
        width: 20,
        height: 20,
        borderRadius: 4,
        border: "none",
        cursor: "pointer",
        flexShrink: 0,
        fontFamily: "var(--cth-font-mono)",
        fontSize: 10.5,
        fontWeight: 600,
        display: "grid",
        placeItems: "center",
        background: on ? "var(--cth-accent-soft, var(--cth-lemon-light))" : "transparent",
        color: on ? "var(--cth-accent-text, var(--cth-lemon))" : "var(--cth-ink-500)"
      },
      children
    }
  );
}
function SectionLabel({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 24, display: "flex", alignItems: "center", padding: "0 12px", fontSize: 10.5, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--cth-ink-500)", fontWeight: 600 }, children });
}
function Row({ onClick, title, indent: indent2, strong: strong2, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick,
      title,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        width: "100%",
        minWidth: 0,
        height: 24,
        paddingLeft: indent2,
        paddingRight: 8,
        border: "none",
        background: "transparent",
        font: "inherit",
        fontSize: 12,
        fontWeight: strong2 ? 500 : 400,
        color: "var(--cth-ink-900)",
        cursor: "pointer",
        textAlign: "start",
        whiteSpace: "nowrap"
      },
      onMouseEnter: (e) => {
        e.currentTarget.style.background = "var(--cth-surface-active, var(--cth-cream-200))";
      },
      onMouseLeave: (e) => {
        e.currentTarget.style.background = "transparent";
      },
      children
    }
  );
}
const HOME_CAP = 6;
function HomeTab({ root: root2, indexNonce, title, subtitle, recent, changed, focusNonce, onOpen, onOpenHit, onOpenDiff, onNewFile, onQuickOpen, onFindInFiles }) {
  const { t } = useTranslation();
  const [query, setQuery] = reactExports.useState("");
  const inputRef = reactExports.useRef(null);
  const search2 = useWorkspaceSearch(root2, query, void 0, void 0, void 0, indexNonce);
  const rows = reactExports.useMemo(() => quickRows(search2, HOME_CAP, false), [search2]);
  const showing = query.trim().length > 0;
  const mod = IS_MAC ? "⌘" : "Ctrl+";
  reactExports.useEffect(() => {
    if (!focusNonce) return;
    inputRef.current?.focus();
  }, [focusNonce]);
  const pick = (row) => {
    if (!row) return;
    if (row.kind === "file") onOpen(row.hit.rel);
    else if (row.kind === "hit") onOpenHit(row.hit.rel, row.hit.line, row.hit.col, row.hit.length);
    else if (row.kind === "more") onFindInFiles(query);
    else onNewFile();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: "100%", overflowY: "auto", display: "flex", justifyContent: "center", padding: "52px 24px 24px", fontFamily: "var(--cth-font-ui)", color: "var(--cth-ink-900)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { width: "min(680px, 100%)" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { style: { margin: 0, fontSize: 20, fontWeight: 600, letterSpacing: "-0.01em" }, children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { color: "var(--cth-ink-500)", margin: "4px 0 18px", fontSize: 12.5 }, children: subtitle }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      height: 44,
      padding: "0 10px 0 14px",
      border: "1px solid var(--cth-ink-300)",
      borderRadius: "var(--cth-radius-lg, 12px)",
      background: "var(--cth-cream-50)",
      boxShadow: showing ? "0 0 0 3px var(--cth-accent-soft, var(--cth-lemon-light))" : "none",
      cursor: "text"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "search", size: 16, style: { color: "var(--cth-ink-500)" } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          ref: inputRef,
          value: query,
          onChange: (e) => setQuery(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              pick(rows[0]);
            } else if (e.key === "Escape") {
              e.preventDefault();
              setQuery("");
            }
          },
          id: "cth-ide-home-search",
          name: "ideHomeSearch",
          placeholder: t("ide.quick.placeholder"),
          "aria-label": t("ide.quick.placeholder"),
          spellCheck: false,
          style: { flex: 1, minWidth: 0, border: "none", background: "none", outline: "none", font: "inherit", fontSize: 14, color: "var(--cth-ink-900)" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Kbd, { children: [
        mod,
        "P"
      ] })
    ] }),
    showing && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-home-results": true, style: { marginTop: 8, padding: 6, background: "var(--cth-cream-50)", border: "1px solid var(--cth-ink-300)", borderRadius: "var(--cth-radius-lg, 12px)", boxShadow: "var(--cth-shadow-hard)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(SearchResults, { search: search2, query, rows, onPick: pick }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10, margin: "12px 0 26px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Door, { icon: "newFile", label: t("ide.create.title"), hint: t("ide.home.newFileHint"), keys: `${mod}N`, onClick: onNewFile }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Door, { icon: "folder", label: t("ide.home.openFile"), hint: t("ide.home.openFileHint"), keys: `${mod}P`, onClick: onQuickOpen }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Door, { icon: "search", label: t("ide.home.findInFiles"), hint: t("ide.home.findInFilesHint"), keys: IS_MAC ? "⇧⌘F" : "Ctrl+Shift+F", onClick: () => onFindInFiles() })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 22 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { minWidth: 0 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ListHeading, { count: recent.length, children: t("ide.home.recent") }),
        recent.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Empty, { children: t("ide.home.recentEmpty") }),
        recent.map((rel) => /* @__PURE__ */ jsxRuntimeExports.jsxs(ListRow, { onClick: () => onOpen(rel), title: rel, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FileIcon, { rel, size: 14 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0 }, children: rel.split("/").pop() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Dir, { rel })
        ] }, rel))
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { minWidth: 0 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ListHeading, { count: changed.length, children: t("ide.home.changed") }),
        changed.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Empty, { children: t("gitTab.clean") }),
        changed.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(ListRow, { onClick: () => onOpenDiff(c.path), title: c.path, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
            width: 20,
            height: 18,
            borderRadius: 5,
            display: "inline-grid",
            placeItems: "center",
            flexShrink: 0,
            fontFamily: "var(--cth-font-mono)",
            fontSize: 10.5,
            fontWeight: 600,
            background: "var(--cth-cream-200)",
            color: gitCodeColor(c.code)
          }, children: c.code === " " ? "·" : c.code }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0 }, children: c.path.split("/").pop() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Dir, { rel: c.path })
        ] }, c.path))
      ] })
    ] })
  ] }) });
}
function Door({ icon, label, hint, keys: keys2, onClick }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 12px",
        minWidth: 0,
        textAlign: "start",
        border: "1px solid var(--cth-ink-300)",
        borderRadius: "var(--cth-radius-md, 10px)",
        background: "var(--cth-cream-50)",
        font: "inherit",
        color: "var(--cth-ink-900)",
        cursor: "pointer"
      },
      onMouseEnter: (e) => {
        e.currentTarget.style.background = "var(--cth-surface-active, var(--cth-cream-200))";
      },
      onMouseLeave: (e) => {
        e.currentTarget.style.background = "var(--cth-cream-50)";
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
          width: 30,
          height: 30,
          borderRadius: 8,
          display: "grid",
          placeItems: "center",
          flexShrink: 0,
          background: "var(--cth-accent-soft, var(--cth-lemon-light))",
          color: "var(--cth-accent-text, var(--cth-lemon))"
        }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: icon, size: 16 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { minWidth: 0, flex: 1 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { display: "block", fontWeight: 500, fontSize: 12.5 }, children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { display: "block", color: "var(--cth-ink-500)", fontSize: 11, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: hint })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Kbd, { children: keys2 })
      ]
    }
  );
}
function ListHeading({ count, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { style: { margin: "0 0 6px", fontSize: 10.5, letterSpacing: "0.07em", textTransform: "uppercase", color: "var(--cth-ink-500)", fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }, children: [
    children,
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontWeight: 500, letterSpacing: 0, textTransform: "none", fontFamily: "var(--cth-font-mono)" }, children: count })
  ] });
}
function ListRow({ onClick, title, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      onClick,
      title,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        width: "100%",
        minWidth: 0,
        padding: "5px 8px",
        border: "none",
        borderRadius: "var(--cth-radius-sm, 6px)",
        background: "transparent",
        textAlign: "start",
        font: "inherit",
        fontSize: 12.5,
        color: "var(--cth-ink-900)",
        cursor: "pointer"
      },
      onMouseEnter: (e) => {
        e.currentTarget.style.background = "var(--cth-surface-active, var(--cth-cream-200))";
      },
      onMouseLeave: (e) => {
        e.currentTarget.style.background = "transparent";
      },
      children
    }
  );
}
function Dir({ rel }) {
  const i = rel.lastIndexOf("/");
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--cth-ink-500)", fontSize: 11, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0 }, children: i === -1 ? "" : rel.slice(0, i) });
}
function Empty({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { color: "var(--cth-ink-500)", fontSize: 12, padding: "6px 8px" }, children });
}
function tabMenuItems(kind, dirty = false) {
  const rows = ["close", "closeOthers", "closeRight", null];
  if (dirty) rows.push("discard", null);
  rows.push("duplicate");
  if (kind !== "home") rows.push("copyPath", "reveal");
  return rows;
}
const ACCENT = "var(--cth-accent, var(--cth-lemon))";
const HOVER$1 = "var(--cth-surface-active, var(--cth-cream-200))";
function kindChip(tab2, t) {
  if (tab2.kind === "diff") return { text: t("idePanel.diff"), bg: "var(--cth-sky-light)" };
  if (tab2.kind === "revdiff") return { text: tab2.revLabel ?? t("idePanel.rev"), bg: "var(--cth-lilac-light)" };
  if (tab2.kind === "image") return { text: t("idePanel.img"), bg: "var(--cth-peach-light)" };
  return null;
}
function TabStrip({
  tabs,
  activeKey,
  onSelect,
  onClose,
  onCloseOthers,
  onCloseRight,
  onDiscard,
  onDuplicate,
  onCopyPath,
  onReveal,
  onNewHome
}) {
  const { t } = useTranslation();
  const [menu, setMenu] = reactExports.useState(null);
  const menuRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!menu) return;
    const onDown = (e) => {
      if (!menuRef.current?.contains(e.target)) setMenu(null);
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setMenu(null);
      }
    };
    const close = () => setMenu(null);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey, true);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey, true);
      window.removeEventListener("resize", close);
    };
  }, [menu]);
  const openMenu = (e, tab2) => {
    e.preventDefault();
    e.stopPropagation();
    setMenu({ x: e.clientX, y: e.clientY, key: tab2.key, kind: tab2.kind, dirty: tab2.dirty });
  };
  const run = (id) => {
    if (!menu) return;
    const key = menu.key;
    setMenu(null);
    if (id === "close") onClose(key);
    else if (id === "closeOthers") onCloseOthers(key);
    else if (id === "closeRight") onCloseRight(key);
    else if (id === "discard") onDiscard(key);
    else if (id === "duplicate") onDuplicate(key);
    else if (id === "copyPath") onCopyPath(key);
    else if (id === "reveal") onReveal(key);
  };
  const menuLabel = (id) => ({
    close: t("idePanel.closeTab"),
    closeOthers: t("ide.tabs.closeOthers"),
    closeRight: t("ide.tabs.closeRight"),
    discard: t("idePanel.discardChanges"),
    duplicate: t("ide.tabs.duplicate"),
    copyPath: t("fileTree.copyPath"),
    reveal: t("ide.tabs.reveal")
  })[id];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      role: "tablist",
      className: "ide-tabs",
      style: {
        height: 34,
        flexShrink: 0,
        display: "flex",
        alignItems: "stretch",
        background: "var(--cth-paper-100)",
        borderBottom: "1px solid var(--cth-ink-300)",
        overflowX: "auto",
        overflowY: "hidden",
        fontFamily: "var(--cth-font-ui)",
        fontSize: 12,
        userSelect: "none"
      },
      children: [
        tabs.map((tab2) => {
          const on = tab2.key === activeKey;
          const chip2 = kindChip(tab2, t);
          const cls = `ide-tab${on ? " on" : ""}${tab2.dirty ? " dirty" : ""}`;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              role: "tab",
              tabIndex: 0,
              "aria-selected": on,
              "data-tab": tab2.key,
              "data-kind": tab2.kind,
              className: cls,
              title: tab2.kind === "home" ? tab2.label : tab2.rel,
              onClick: () => onSelect(tab2.key),
              onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(tab2.key);
                }
              },
              onAuxClick: (e) => {
                if (e.button === 1) {
                  e.preventDefault();
                  onClose(tab2.key);
                }
              },
              onContextMenu: (e) => openMenu(e, tab2),
              style: {
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "0 6px 0 10px",
                maxWidth: 200,
                flexShrink: 0,
                borderRight: "1px solid var(--cth-ink-300)",
                position: "relative",
                cursor: "default",
                color: on ? "var(--cth-ink-900)" : "var(--cth-ink-500)",
                fontWeight: on ? 500 : 400,
                background: on ? "var(--cth-cream-100)" : "transparent",
                boxShadow: on ? `inset 0 2px 0 ${ACCENT}` : void 0,
                whiteSpace: "nowrap",
                outline: "none"
              },
              children: [
                tab2.kind === "home" ? /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "home", size: 14, style: { color: "var(--cth-ink-500)" } }) : /* @__PURE__ */ jsxRuntimeExports.jsx(FileIcon, { rel: tab2.rel, size: 14 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { overflow: "hidden", textOverflow: "ellipsis", minWidth: 0 }, children: tab2.label }),
                chip2 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
                  fontSize: 9.5,
                  letterSpacing: "0.05em",
                  fontWeight: 600,
                  padding: "0 4px",
                  borderRadius: 4,
                  lineHeight: "14px",
                  background: chip2.bg,
                  color: "var(--cth-ink-900)",
                  flexShrink: 0
                }, children: chip2.text }),
                tab2.dirty && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "ide-tab-dot",
                    title: t("ide.status.unsaved"),
                    "aria-label": t("ide.status.unsaved"),
                    style: { width: 7, height: 7, borderRadius: "50%", background: IDE_YELLOW, flexShrink: 0, margin: "0 5px" }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    className: "ide-tab-x",
                    title: tab2.closeBlocked ? t("idePanel.tabDirtyClose") : t("idePanel.closeTab"),
                    "aria-label": tab2.closeBlocked ? t("idePanel.tabDirtyClose") : t("idePanel.closeTab"),
                    onClick: (e) => {
                      e.stopPropagation();
                      onClose(tab2.key);
                    },
                    onMouseDown: (e) => e.stopPropagation(),
                    style: {
                      width: 18,
                      height: 18,
                      borderRadius: 4,
                      border: "none",
                      padding: 0,
                      background: "transparent",
                      display: "grid",
                      placeItems: "center",
                      color: "var(--cth-ink-500)",
                      cursor: "pointer",
                      flexShrink: 0
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "x", size: 12 })
                  }
                )
              ]
            },
            tab2.key
          );
        }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "ide-tab-add",
            "data-new-home": true,
            title: t("ide.tabs.newHome"),
            "aria-label": t("ide.tabs.newHome"),
            onClick: onNewHome,
            style: {
              width: 32,
              flexShrink: 0,
              border: "none",
              padding: 0,
              background: "transparent",
              display: "grid",
              placeItems: "center",
              color: "var(--cth-ink-500)",
              cursor: "pointer"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "plus", size: 14 })
          }
        ),
        menu && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            ref: menuRef,
            role: "menu",
            "aria-label": t("ide.tabs.menu"),
            "data-tab-menu": true,
            onMouseDown: (e) => e.stopPropagation(),
            style: {
              position: "fixed",
              zIndex: 400,
              minWidth: 190,
              padding: 5,
              left: Math.min(menu.x, window.innerWidth - 210),
              top: Math.min(menu.y, window.innerHeight - 220),
              background: "var(--cth-cream-100)",
              color: "var(--cth-ink-900)",
              border: "1px solid var(--cth-ink-300)",
              borderRadius: 9,
              boxShadow: "var(--cth-shadow-hard)",
              display: "flex",
              flexDirection: "column"
            },
            children: tabMenuItems(menu.kind, menu.dirty).map((id, i) => id === null ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { height: 1, background: "var(--cth-ink-300)", margin: "4px 0" } }, `sep-${i}`) : /* @__PURE__ */ jsxRuntimeExports.jsx(MenuRow, { label: menuLabel(id), onClick: () => run(id) }, id))
          }
        )
      ]
    }
  );
}
function MenuRow({ label, onClick }) {
  const [hover, setHover] = reactExports.useState(false);
  const style = {
    display: "flex",
    alignItems: "center",
    gap: 8,
    width: "100%",
    padding: "6px 9px",
    borderRadius: 6,
    border: "none",
    textAlign: "start",
    font: "inherit",
    fontFamily: "var(--cth-font-ui)",
    fontSize: 12,
    cursor: "pointer",
    color: "var(--cth-ink-900)",
    background: hover ? HOVER$1 : "transparent"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", role: "menuitem", onClick, onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false), style, children: label });
}
const TAB_CSS = [
  ".ide-tabs::-webkit-scrollbar{height:0}",
  `.ide-tab:hover{background:${HOVER$1};color:var(--cth-ink-900)}`,
  ".ide-tab .ide-tab-x{opacity:0}",
  ".ide-tab:hover .ide-tab-x,.ide-tab.on .ide-tab-x,.ide-tab .ide-tab-x:focus-visible{opacity:1}",
  `.ide-tab .ide-tab-x:hover{background:${HOVER$1};color:var(--cth-ink-900)}`,
  ".ide-tab.dirty .ide-tab-x{display:none}",
  ".ide-tab.dirty:hover .ide-tab-x{display:grid}",
  ".ide-tab.dirty:hover .ide-tab-dot{display:none}",
  `.ide-tab-add:hover{background:${HOVER$1};color:var(--cth-ink-900)}`,
  `.ide-tab:focus-visible{box-shadow:inset 0 0 0 2px ${ACCENT}}`
].join("");
if (typeof document !== "undefined" && !document.getElementById("ide-tabs-style")) {
  const style = document.createElement("style");
  style.id = "ide-tabs-style";
  style.textContent = TAB_CSS;
  document.head.appendChild(style);
}
function isDirty(buf) {
  return !!buf && buf.status === "ready" && buf.content !== buf.original;
}
function canCloseTab(tab2, buffers, tabs = []) {
  if (tab2.mode !== "edit" || !isDirty(buffers[tab2.rel])) return true;
  return tabs.some((tb) => tb.key !== tab2.key && tb.mode === "edit" && tb.rel === tab2.rel);
}
function tabsAfterCloseOthers(tabs, key, buffers) {
  return tabs.filter((tb) => tb.key === key || !canCloseTab(tb, buffers, tabs.filter((x) => x.key === key)));
}
function tabsAfterCloseRight(tabs, key, buffers) {
  const at = tabs.findIndex((tb) => tb.key === key);
  if (at === -1) return [...tabs];
  return tabs.filter((tb, i) => i <= at || !canCloseTab(tb, buffers, tabs.slice(0, at + 1)));
}
function discardChanges(buffers, rel) {
  const buf = buffers[rel];
  if (!buf || !isDirty(buf)) return buffers;
  return { ...buffers, [rel]: { ...buf, content: buf.original } };
}
function buffersAfterTrash(buffers, rel) {
  const out = {};
  for (const [k2, v2] of Object.entries(buffers)) if (k2 !== rel && !k2.startsWith(`${rel}/`)) out[k2] = v2;
  return out;
}
function orphanDirtyRels(tabs, buffers) {
  const shown = new Set(tabs.filter((tb) => tb.mode === "edit").map((tb) => tb.rel));
  return Object.keys(buffers).filter((rel) => isDirty(buffers[rel]) && !shown.has(rel));
}
function dirtyCount(buffers) {
  return Object.values(buffers).filter(isDirty).length;
}
function readStillWanted(askedUnder, currentRoot) {
  return !!currentRoot && askedUnder === currentRoot;
}
const IDE_SESSION_KEY = "cth.ide.session::";
const IDE_SESSION_MAX_TABS = 20;
const REL_MAX = 1024;
const MODES = ["edit", "diff", "image"];
const SIDE_TABS = ["explorer", "search", "git"];
const MD_VIEWS = ["code", "split", "preview"];
const EMPTY_IDE_SESSION = { tabs: [], active: -1, sideTab: "explorer", mdViews: {} };
function isSafeRel(rel) {
  if (typeof rel !== "string" || rel.length === 0 || rel.length > REL_MAX) return false;
  if (rel.startsWith("/") || rel.startsWith("\\") || /^[a-zA-Z]:/.test(rel) || rel.includes("\0")) return false;
  return !rel.split(/[\\/]/).some((part) => part === "..");
}
function toIdeSession(input) {
  const first2 = /* @__PURE__ */ new Map();
  const unique2 = input.tabs.filter((tb) => {
    if (!MODES.includes(tb.mode) || !isSafeRel(tb.rel)) return false;
    const id = `${tb.mode}::${tb.rel}`;
    if (first2.has(id)) return false;
    first2.set(id, tb.key);
    return true;
  });
  const activeTab = input.tabs.find((tb) => tb.key === input.activeKey);
  const activeKey = activeTab ? first2.get(`${activeTab.mode}::${activeTab.rel}`) ?? null : null;
  let kept = unique2;
  if (unique2.length > IDE_SESSION_MAX_TABS) {
    const tail3 = unique2.slice(unique2.length - IDE_SESSION_MAX_TABS);
    const active = unique2.find((tb) => tb.key === activeKey);
    kept = !active || tail3.includes(active) ? tail3 : [active, ...tail3.slice(1)];
  }
  const tabs = kept.map((tb) => ({ mode: tb.mode, rel: tb.rel }));
  const open = new Set(tabs.map((tb) => tb.rel));
  const mdViews = {};
  for (const [rel, v2] of Object.entries(input.mdViews)) {
    if (open.has(rel) && MD_VIEWS.includes(v2)) mdViews[rel] = v2;
  }
  return {
    tabs,
    active: kept.findIndex((tb) => tb.key === activeKey),
    sideTab: SIDE_TABS.includes(input.sideTab) ? input.sideTab : "explorer",
    mdViews
  };
}
function parseIdeSession(raw) {
  if (!raw) return EMPTY_IDE_SESSION;
  let v2;
  try {
    v2 = JSON.parse(raw);
  } catch {
    return EMPTY_IDE_SESSION;
  }
  if (!v2 || typeof v2 !== "object") return EMPTY_IDE_SESSION;
  const o = v2;
  const seen = /* @__PURE__ */ new Set();
  const tabs = [];
  const landed = [];
  for (const tb of Array.isArray(o.tabs) ? o.tabs : []) {
    const t = tb ?? {};
    const key = `${String(t.mode)}::${String(t.rel)}`;
    const ok2 = typeof t.mode === "string" && MODES.includes(t.mode) && isSafeRel(t.rel) && !seen.has(key) && tabs.length < IDE_SESSION_MAX_TABS;
    landed.push(ok2 ? tabs.length : -1);
    if (!ok2) continue;
    seen.add(key);
    tabs.push({ mode: t.mode, rel: t.rel });
  }
  const want = typeof o.active === "number" && Number.isInteger(o.active) ? o.active : -1;
  const open = new Set(tabs.map((tb) => tb.rel));
  const mdViews = {};
  if (o.mdViews && typeof o.mdViews === "object") {
    for (const [rel, view] of Object.entries(o.mdViews)) {
      if (open.has(rel) && typeof view === "string" && MD_VIEWS.includes(view)) mdViews[rel] = view;
    }
  }
  return {
    tabs,
    active: want >= 0 && want < landed.length ? landed[want] : -1,
    sideTab: typeof o.sideTab === "string" && SIDE_TABS.includes(o.sideTab) ? o.sideTab : "explorer",
    mdViews
  };
}
const browserStore = () => {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
};
function useIdeSession(root2, live, onRestore, store = browserStore()) {
  const restoredFor = reactExports.useRef(null);
  const onRestoreRef = reactExports.useRef(onRestore);
  onRestoreRef.current = onRestore;
  const adopting = reactExports.useRef(null);
  const tabsRef = reactExports.useRef(live.tabs);
  tabsRef.current = live.tabs;
  const { tabs, activeKey, sideTab, mdViews } = live;
  reactExports.useEffect(() => {
    if (!root2 || restoredFor.current !== root2) return;
    if (adopting.current === tabs) return;
    adopting.current = null;
    try {
      store?.setItem(IDE_SESSION_KEY + root2, JSON.stringify(toIdeSession({ tabs, activeKey, sideTab, mdViews })));
    } catch {
    }
  }, [root2, tabs, activeKey, sideTab, mdViews, store]);
  reactExports.useEffect(() => {
    if (!root2 || restoredFor.current === root2) return;
    let session = parseIdeSession(null);
    try {
      session = parseIdeSession(store?.getItem(IDE_SESSION_KEY + root2));
    } catch {
      return;
    }
    restoredFor.current = root2;
    if (session.tabs.length > 0) {
      adopting.current = tabsRef.current;
      onRestoreRef.current(session);
    }
  }, [root2, store]);
}
const noteStyle$1 = {
  padding: "4px 12px 6px",
  fontFamily: "var(--cth-font-ui)",
  fontSize: 11.5,
  lineHeight: 1.45,
  color: "var(--cth-ink-500)"
};
const smallBtn$1 = {
  height: 24,
  padding: "0 8px",
  borderRadius: 6,
  border: "1px solid var(--cth-ink-300)",
  background: "var(--cth-cream-50)",
  color: "var(--cth-ink-900)",
  cursor: "pointer",
  font: "inherit",
  fontFamily: "var(--cth-font-ui)",
  fontSize: 11.5,
  fontWeight: 500,
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
  flexShrink: 0,
  whiteSpace: "nowrap"
};
const splitPath$1 = (p) => {
  const i = p.lastIndexOf("/");
  return i === -1 ? { name: p, folder: "" } : { name: p.slice(i + 1), folder: p.slice(0, i) };
};
function FileRow({ f, onClick }) {
  const { name: name2, folder } = splitPath$1(f.path);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      className: IDE_ROW_CLASS,
      onClick,
      title: f.oldPath ? `${f.oldPath} → ${f.path}` : f.path,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        width: "100%",
        height: 24,
        padding: "0 8px 0 12px",
        border: "none",
        background: "transparent",
        cursor: "pointer",
        textAlign: "start",
        font: "inherit",
        fontFamily: "var(--cth-font-ui)",
        fontSize: 12,
        color: "var(--cth-ink-700)",
        whiteSpace: "nowrap"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
          width: 14,
          textAlign: "center",
          flexShrink: 0,
          fontFamily: "var(--cth-font-mono)",
          fontSize: 10,
          fontWeight: 600,
          color: gitCodeColor(f.status)
        }, children: f.status }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(FileIcon, { rel: f.path, size: 14 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }, children: name2 }),
        folder && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { minWidth: 0, maxWidth: 120, overflow: "hidden", textOverflow: "ellipsis", fontSize: 11, color: "var(--cth-ink-500)", marginLeft: "auto" }, children: folder })
      ]
    }
  );
}
function HistoryPane({ gitRoot, onOpenRevDiff }) {
  const { t } = useTranslation();
  ensureIdeSidebarStyle();
  const [commits, setCommits] = reactExports.useState([]);
  const [branch, setBranch] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(true);
  const [selected, setSelected] = reactExports.useState(null);
  const [files, setFiles] = reactExports.useState(null);
  const [note, setNote] = reactExports.useState("");
  const [page, setPage] = reactExports.useState(1);
  const load2 = reactExports.useCallback(async (pages) => {
    setLoading(true);
    const [log2, br] = await Promise.all([
      window.cth.gitLogGraph(gitRoot, pages * 200),
      window.cth.gitBranch(gitRoot)
    ]);
    if (Array.isArray(log2)) setCommits(log2);
    if (!("error" in br)) setBranch(br.current);
    setLoading(false);
  }, [gitRoot]);
  reactExports.useEffect(() => {
    void load2(page);
  }, [load2, page]);
  const pick = reactExports.useCallback(async (sha) => {
    const c = commits.find((x) => x.sha === sha) ?? null;
    setSelected(c);
    setFiles(null);
    setNote("");
    if (!c) return;
    const res = await window.cth.gitCommitFiles(gitRoot, sha);
    if (Array.isArray(res)) setFiles(res);
    else setNote(res.error);
  }, [commits, gitRoot]);
  const jump = async (c) => {
    if (!window.confirm(t("gitPanes.jumpConfirm", { sha: c.shortSha, subject: c.subject.slice(0, 60) }))) return;
    const res = await window.cth.gitCheckout(gitRoot, c.sha, true);
    setNote(res.ok ? t("gitPanes.nowAt", { sha: c.shortSha }) : res.error);
    if (res.ok) void load2(page);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", minHeight: 0, flex: 1 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minHeight: 0, overflow: "auto" }, children: [
      loading && commits.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: noteStyle$1, children: t("gitPanes.loadingHistory") }),
      !loading && commits.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: noteStyle$1, children: t("gitTab.noCommits") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CommitGraph, { commits, currentBranch: branch, onCommitClick: (sha) => {
        void pick(sha);
      } }),
      commits.length >= page * 200 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { padding: "6px 12px" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("button", { style: smallBtn$1, onClick: () => setPage((p) => p + 1), children: t("gitPanes.loadOlder") }) })
    ] }),
    selected && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: {
      flexShrink: 0,
      maxHeight: "45%",
      display: "flex",
      flexDirection: "column",
      minHeight: 0,
      borderTop: "1px solid var(--cth-ink-300)",
      background: "var(--cth-cream-50)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        padding: "6px 8px 4px 12px",
        fontFamily: "var(--cth-font-ui)",
        fontSize: 12,
        color: "var(--cth-ink-700)"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontFamily: "var(--cth-font-mono)", fontSize: 11, color: "var(--cth-ink-900)" }, children: selected.shortSha }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
          flex: 1,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis"
        }, title: selected.subject, children: selected.subject }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { style: smallBtn$1, onClick: () => void jump(selected), title: t("gitPanes.checkoutTitle"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "arrowRight", size: 13 }),
          " ",
          t("gitPanes.jumpHere")
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { style: { ...smallBtn$1, width: 24, padding: 0, justifyContent: "center" }, onClick: () => setSelected(null), title: t("common.close"), "aria-label": t("common.close"), children: /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "x", size: 13 }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, overflow: "auto", minHeight: 0 }, children: [
        !files && !note && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: noteStyle$1, children: t("gitPanes.loadingFiles") }),
        note && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { ...noteStyle$1, color: "var(--cth-ink-700)" }, children: note }),
        files && files.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: noteStyle$1, children: t("gitPanes.noFileChanges") }),
        files?.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          FileRow,
          {
            f,
            onClick: () => onOpenRevDiff(`${selected.sha}^`, selected.sha, f.path, selected.shortSha)
          },
          f.path
        ))
      ] })
    ] })
  ] });
}
function ComparePane({ gitRoot, onOpenRevDiff }) {
  const { t } = useTranslation();
  ensureIdeSidebarStyle();
  const [branches, setBranches] = reactExports.useState([]);
  const [base, setBase] = reactExports.useState("");
  const [head, setHead] = reactExports.useState("");
  const [mode, setMode] = reactExports.useState("three");
  const [result, setResult] = reactExports.useState(null);
  const [note, setNote] = reactExports.useState("");
  reactExports.useEffect(() => {
    void window.cth.gitBranches(gitRoot).then((res) => {
      if ("error" in res) {
        setNote(res.error);
        return;
      }
      const all2 = [...res.local, ...res.remote];
      setBranches(all2);
      if (res.current) setHead((h2) => h2 || res.current);
      const guess = res.local.find((b) => b === "main" || b === "master") ?? res.local[0];
      if (guess) setBase((b) => b || guess);
    });
  }, [gitRoot]);
  reactExports.useEffect(() => {
    if (!base || !head) {
      setResult(null);
      return;
    }
    let alive = true;
    setNote(t("gitPanes.comparing"));
    void window.cth.gitCompareRefs(gitRoot, base, head, mode).then((res) => {
      if (!alive) return;
      if ("error" in res) {
        setNote(res.error);
        setResult(null);
        return;
      }
      setNote("");
      setResult(res);
    });
    return () => {
      alive = false;
    };
  }, [gitRoot, base, head, mode, t]);
  const switchTo = async () => {
    if (!head) return;
    if (!window.confirm(t("gitPanes.switchConfirm", { head }))) return;
    const res = await window.cth.gitCheckout(gitRoot, head.replace(/^origin\//, ""), false);
    setNote(res.ok ? t("gitPanes.switchedTo", { head }) : res.error);
  };
  const sel = {
    flex: 1,
    minWidth: 0,
    height: 24,
    borderRadius: 6,
    padding: "0 6px",
    outline: "none",
    font: "inherit",
    fontFamily: "var(--cth-font-mono)",
    fontSize: 11,
    background: "var(--cth-cream-50)",
    color: "var(--cth-ink-900)",
    border: "1px solid var(--cth-ink-300)"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", minHeight: 0, flex: 1 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 6, padding: "6px 12px 8px", flexShrink: 0 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 4, alignItems: "center" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: base, onChange: (e) => setBase(e.target.value), style: sel, title: t("gitPanes.baseTitle"), children: branches.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: b, children: b }, b)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            style: { ...smallBtn$1, width: 24, padding: 0, justifyContent: "center" },
            title: t("gitPanes.swapTitle"),
            "aria-label": t("gitPanes.swapTitle"),
            onClick: () => {
              setBase(head);
              setHead(base);
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "compare", size: 13 })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: head, onChange: (e) => setHead(e.target.value), style: sel, title: t("gitPanes.compareTitle"), children: branches.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: b, children: b }, b)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6, alignItems: "center", fontFamily: "var(--cth-font-ui)", fontSize: 11, color: "var(--cth-ink-500)" }, children: [
        result && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontFamily: "var(--cth-font-mono)" }, title: t("gitPanes.aheadBehind", { head, ahead: result.ahead, behind: result.behind, base }), children: [
          "↑",
          result.ahead,
          " ↓",
          result.behind
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            style: { ...smallBtn$1, background: mode === "three" ? "var(--cth-accent-soft, var(--cth-lemon-light))" : "var(--cth-cream-50)" },
            onClick: () => setMode((m) => m === "three" ? "two" : "three"),
            title: mode === "three" ? t("gitPanes.modeThreeTitle") : t("gitPanes.modeTwoTitle"),
            children: mode === "three" ? t("gitPanes.sinceCommonAncestor") : t("gitPanes.literalDifference")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1 } }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { style: smallBtn$1, onClick: () => void switchTo(), title: t("gitPanes.switchToTitle", { head }), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "arrowRight", size: 13 }),
          " ",
          t("gitPanes.switchTo", { branch: head.split("/").pop() })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minHeight: 0, overflow: "auto", borderTop: "1px solid var(--cth-ink-300)", paddingTop: 4 }, children: [
      note && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: noteStyle$1, children: note }),
      result && result.files.length === 0 && !note && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: noteStyle$1, children: t("gitPanes.noDifferences") }),
      result?.files.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        FileRow,
        {
          f,
          onClick: () => onOpenRevDiff(
            mode === "three" ? result.mergeBase ?? base : base,
            head,
            f.path,
            `${base}…${head}`
          )
        },
        f.path
      ))
    ] })
  ] });
}
const splitPath = (p) => {
  const i = p.lastIndexOf("/");
  return i === -1 ? { name: p, folder: "" } : { name: p.slice(i + 1), folder: p.slice(0, i) };
};
function SourceControlPane({ root: root2, gitRoot, isRepo, changed, activeRel, onOpenDiff, onRefresh, onOpenRevDiff }) {
  const { t } = useTranslation();
  const [view, setView] = reactExports.useState("changes");
  ensureIdeSidebarStyle();
  const repo = gitRoot ?? root2;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-source-control": true, style: { display: "flex", flexDirection: "column", minHeight: 0, flex: 1 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { padding: "8px 8px 4px", flexShrink: 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Seg,
      {
        value: view,
        ariaLabel: t("ide.side.gitTitle"),
        onChange: setView,
        options: [
          { value: "changes", label: t("ide.git.changes") },
          { value: "history", label: t("ide.git.history") },
          { value: "compare", label: t("ide.git.compare") }
        ]
      }
    ) }),
    view === "changes" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", minHeight: 0, flex: 1 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        PaneHeader,
        {
          title: `${t("ide.git.changes")} · ${changed.length}`,
          actions: /* @__PURE__ */ jsxRuntimeExports.jsx(SideIconButton, { name: "refresh", title: t("idePanel.refresh"), onClick: onRefresh })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minHeight: 0, overflow: "auto", paddingBottom: 12 }, children: [
        isRepo === false && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: noteStyle, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: t("gitTab.notARepo") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { marginTop: 2 }, children: t("gitTab.notARepoHint") })
        ] }),
        isRepo && changed.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: noteStyle, children: t("gitTab.clean") }),
        changed.map((f) => {
          const { name: name2, folder } = splitPath(f.path);
          const active = activeRel === f.path;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: IDE_ROW_CLASS,
              "data-changed": f.path,
              onClick: () => onOpenDiff(f.path),
              title: f.path,
              style: {
                display: "flex",
                alignItems: "center",
                gap: 6,
                width: "100%",
                height: 24,
                padding: "0 8px 0 12px",
                border: "none",
                cursor: "pointer",
                textAlign: "start",
                font: "inherit",
                fontFamily: "var(--cth-font-ui)",
                fontSize: 12,
                background: active ? "var(--cth-accent-soft, var(--cth-lemon-light))" : "transparent",
                color: active ? "var(--cth-ink-900)" : "var(--cth-ink-700)",
                whiteSpace: "nowrap"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
                  width: 14,
                  textAlign: "center",
                  flexShrink: 0,
                  fontFamily: "var(--cth-font-mono)",
                  fontSize: 10,
                  fontWeight: 600,
                  color: gitCodeColor(f.code)
                }, children: f.code === " " ? "·" : f.code }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FileIcon, { rel: f.path, size: 14 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }, children: name2 }),
                folder && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { minWidth: 0, maxWidth: 120, overflow: "hidden", textOverflow: "ellipsis", fontSize: 11, color: "var(--cth-ink-500)", marginLeft: "auto" }, children: folder })
              ]
            },
            f.path
          );
        }),
        isRepo && changed.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { ...noteStyle, paddingTop: 10 }, children: t("ide.git.changesHint") })
      ] })
    ] }),
    view === "history" && (isRepo === false ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: noteStyle, children: t("gitTab.notARepo") }) : /* @__PURE__ */ jsxRuntimeExports.jsx(HistoryPane, { gitRoot: repo, onOpenRevDiff }, repo)),
    view === "compare" && (isRepo === false ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: noteStyle, children: t("gitTab.notARepo") }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ComparePane, { gitRoot: repo, onOpenRevDiff }, repo))
  ] });
}
const noteStyle = {
  padding: "4px 12px 6px",
  fontFamily: "var(--cth-font-ui)",
  fontSize: 11.5,
  lineHeight: 1.45,
  color: "var(--cth-ink-500)"
};
function languageForPath(path2) {
  const name2 = path2.split(/[\\/]/).pop() ?? path2;
  const ext = name2.includes(".") ? name2.split(".").pop().toLowerCase() : "";
  switch (ext) {
    case "ts":
      return "typescript";
    case "tsx":
      return "typescript";
    case "js":
    case "jsx":
    case "mjs":
    case "cjs":
      return "javascript";
    case "json":
      return "json";
    case "md":
    case "markdown":
      return "markdown";
    case "py":
      return "python";
    case "rb":
      return "ruby";
    case "go":
      return "go";
    case "rs":
      return "rust";
    case "java":
      return "java";
    case "c":
    case "h":
      return "c";
    case "cpp":
    case "cc":
    case "hpp":
      return "cpp";
    case "cs":
      return "csharp";
    case "php":
      return "php";
    case "sh":
    case "bash":
    case "zsh":
      return "shell";
    case "html":
    case "htm":
      return "html";
    case "css":
      return "css";
    case "scss":
      return "scss";
    case "less":
      return "less";
    case "yml":
    case "yaml":
      return "yaml";
    case "toml":
      return "ini";
    case "xml":
      return "xml";
    case "sql":
      return "sql";
    case "dockerfile":
      return "dockerfile";
    default:
      if (name2.toLowerCase() === "dockerfile") return "dockerfile";
      return "plaintext";
  }
}
const LazyMonacoEditor = reactExports.lazy(() => import("./office-monaco.js").then((module) => ({ default: module.MonacoEditor })));
const LazyMonacoDiff = reactExports.lazy(() => import("./office-monaco.js").then((module) => ({ default: module.MonacoDiff })));
function MonacoEditor(props) {
  return jsxRuntimeExports.jsx(reactExports.Suspense, {
    fallback: jsxRuntimeExports.jsx("div", { role: "status", children: "Loading editor…" }),
    children: jsxRuntimeExports.jsx(LazyMonacoEditor, props),
  });
}
function MonacoDiff(props) {
  return jsxRuntimeExports.jsx(reactExports.Suspense, {
    fallback: jsxRuntimeExports.jsx("div", { role: "status", children: "Loading diff…" }),
    children: jsxRuntimeExports.jsx(LazyMonacoDiff, props),
  });
}
const ideBarStyle = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  height: 30,
  padding: "0 8px 0 12px",
  flexShrink: 0,
  background: "var(--cth-paper-100)",
  borderBottom: "1px solid var(--cth-ink-300)",
  fontFamily: "var(--cth-font-ui)",
  fontSize: 12,
  color: "var(--cth-ink-500)"
};
const ideIconBtn = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 0,
  width: 26,
  height: 26,
  borderRadius: 6,
  background: "transparent",
  border: "none",
  cursor: "pointer",
  color: "var(--cth-ink-500)",
  flexShrink: 0
};
const ideTextBtn = {
  padding: "0 9px",
  height: 26,
  fontFamily: "var(--cth-font-ui)",
  fontSize: 12,
  fontWeight: 500,
  color: "var(--cth-ink-900)",
  background: "var(--cth-cream-50)",
  border: "1px solid var(--cth-ink-300)",
  borderRadius: "var(--cth-radius-md, 7px)",
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  whiteSpace: "nowrap"
};
function ImagePreview({ root: root2, rel, onCopyPath, onViewSource }) {
  const { t } = useTranslation();
  const img = useWorkspaceImage(root2, rel);
  const [fit, setFit] = reactExports.useState(true);
  const [dims, setDims] = reactExports.useState(null);
  const [decodeFailed, setDecodeFailed] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { height: "100%", display: "flex", flexDirection: "column" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: ideBarStyle, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FileIcon, { rel, size: 14 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "span",
        {
          style: { flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontFamily: "var(--cth-font-mono)", color: "var(--cth-ink-900)" },
          title: rel,
          children: rel
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontFamily: "var(--cth-font-mono)", fontSize: 11, color: "var(--cth-ink-500)", whiteSpace: "nowrap" }, children: [
        dims ? `${dims.w}×${dims.h}` : "—",
        img.status === "ready" ? ` · ${formatBytes(img.size)}` : ""
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { role: "radiogroup", style: { display: "inline-flex", padding: 2, gap: 1, background: "var(--cth-cream-100)", border: "1px solid var(--cth-ink-300)", borderRadius: "var(--cth-radius-md, 7px)" }, children: [true, false].map((v2) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          role: "radio",
          "aria-checked": fit === v2,
          onClick: () => setFit(v2),
          title: v2 ? t("imagePreview.fitTitle") : t("imagePreview.oneToOneTitle"),
          style: {
            height: 20,
            padding: "0 8px",
            border: "none",
            borderRadius: 5,
            font: "inherit",
            fontSize: 11.5,
            cursor: "pointer",
            background: fit === v2 ? "var(--cth-cream-50)" : "transparent",
            color: fit === v2 ? "var(--cth-ink-900)" : "var(--cth-ink-500)",
            fontWeight: fit === v2 ? 500 : 400,
            boxShadow: fit === v2 ? "0 1px 2px rgba(0,0,0,0.08)" : void 0
          },
          children: v2 ? t("imagePreview.fit") : "1:1"
        },
        String(v2)
      )) }),
      onViewSource && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: onViewSource, title: t("imagePreview.viewSourceTitle"), style: { ...ideTextBtn, border: "1px solid transparent", background: "transparent", color: "var(--cth-ink-500)" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "code", size: 13 }),
        t("imagePreview.viewSource")
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onCopyPath, title: t("idePanel.copyPath"), "aria-label": t("idePanel.copyPath"), style: ideIconBtn, children: /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "copy", size: 14 }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: {
      flex: 1,
      minHeight: 0,
      overflow: "auto",
      display: "flex",
      alignItems: fit ? "center" : "flex-start",
      justifyContent: fit ? "center" : "flex-start",
      padding: 16,
      // A checkerboard, not a flat fill: transparent PNGs are everywhere in
      // agent output (icons, cropped screenshots) and on a plain background a
      // transparent region is indistinguishable from a white or black one.
      // Both tones are tokens, so the board inverts with the theme instead of
      // glowing white in dark mode.
      backgroundColor: "var(--cth-paper-100)",
      backgroundImage: `
          linear-gradient(45deg, var(--cth-cream-200) 25%, transparent 25%),
          linear-gradient(-45deg, var(--cth-cream-200) 25%, transparent 25%),
          linear-gradient(45deg, transparent 75%, var(--cth-cream-200) 75%),
          linear-gradient(-45deg, transparent 75%, var(--cth-cream-200) 75%)`,
      backgroundSize: "16px 16px",
      backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0px"
    }, children: [
      img.status === "loading" && /* @__PURE__ */ jsxRuntimeExports.jsx(Centered$1, { children: t("imagePreview.loading") }),
      img.status === "error" && /* @__PURE__ */ jsxRuntimeExports.jsx(Centered$1, { tone: "error", children: img.error }),
      img.status === "ready" && decodeFailed && /* @__PURE__ */ jsxRuntimeExports.jsx(Centered$1, { tone: "error", children: t("imagePreview.decodeFailed") }),
      img.status === "ready" && !decodeFailed && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: img.url,
          alt: rel,
          onLoad: (e) => setDims({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight }),
          onError: () => setDecodeFailed(true),
          style: fit ? { maxWidth: "100%", maxHeight: "100%", objectFit: "contain" } : { flexShrink: 0 }
        }
      )
    ] })
  ] });
}
function Centered$1({ children, tone }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
    margin: "auto",
    padding: 16,
    textAlign: "center",
    fontFamily: "var(--cth-font-ui)",
    fontSize: 13,
    color: tone === "error" ? "var(--cth-coral)" : "var(--cth-ink-500)"
  }, children });
}
const MAX_SEGMENT = 255;
const MAX_REL = 1024;
function joinRel(parentRel, rel) {
  const a = parentRel.replace(/^\/+|\/+$/g, "");
  const b = rel.replace(/^\/+/, "");
  return a ? `${a}/${b}` : b;
}
function parentOfRel(rel) {
  const i = rel.lastIndexOf("/");
  return i === -1 ? "" : rel.slice(0, i);
}
function checkNewFileName(parentRel, input) {
  const raw = typeof input === "string" ? input.trim() : "";
  if (!raw) return { ok: false, problem: "empty" };
  if (raw.includes("\0")) return { ok: false, problem: "nullByte" };
  if (/^[/\\]/.test(raw) || /^[A-Za-z]:[/\\]/.test(raw)) return { ok: false, problem: "absolute" };
  if (/[/\\]\s*$/.test(raw)) return { ok: false, problem: "folderNotFile" };
  const parts = raw.split(/[/\\]/);
  if (parts.some((p) => p === "")) return { ok: false, problem: "folderNotFile" };
  for (const p of parts) {
    if (p === "." || p === "..") return { ok: false, problem: "traversal" };
    if (p.trim() !== p) return { ok: false, problem: "spacePadded" };
    if (p.length > MAX_SEGMENT) return { ok: false, problem: "tooLong" };
  }
  const name2 = parts[parts.length - 1];
  const typedDirs = parts.slice(0, -1);
  const rel = joinRel(parentRel, parts.join("/"));
  if (rel.length > MAX_REL) return { ok: false, problem: "tooLong" };
  const newDirs = [];
  for (let i = 0; i < typedDirs.length; i++) {
    newDirs.push(joinRel(parentRel, typedDirs.slice(0, i + 1).join("/")));
  }
  const notes = [];
  if (typedDirs.length) notes.push("nested");
  if (name2.startsWith(".")) notes.push("hidden");
  const dot = name2.lastIndexOf(".");
  if (dot <= 0 || dot === name2.length - 1) notes.push("noExtension");
  return { ok: true, rel, parentRel: parentOfRel(rel), name: name2, newDirs, notes };
}
function explainCreateError(raw) {
  const s = typeof raw === "string" ? raw : "";
  if (/EACCES|EPERM|permission denied|operation not permitted/i.test(s)) return "permission";
  if (/EROFS|read-only file system/i.test(s)) return "readOnly";
  if (/ENOSPC|no space left/i.test(s)) return "noSpace";
  if (/already exists|EEXIST/i.test(s)) return "exists";
  if (/the folder above it does not exist|ENOENT|ENOTDIR/i.test(s)) return "noParent";
  if (/path escapes root/i.test(s)) return "outsideRoot";
  if (/^name /i.test(s) || /ENAMETOOLONG/i.test(s)) return "nameRefused";
  return "unknown";
}
const CREATE_ERROR_KEYS = {
  exists: "ide.create.errExists",
  noParent: "ide.create.errNoParent",
  permission: "ide.create.errPermission",
  readOnly: "ide.create.errReadOnly",
  outsideRoot: "ide.create.errOutsideRoot",
  nameRefused: "ide.create.errNameRefused",
  noSpace: "ide.create.errNoSpace"
};
const NAME_PROBLEM_KEYS = {
  empty: "ide.create.badEmpty",
  absolute: "ide.create.badAbsolute",
  traversal: "ide.create.badTraversal",
  folderNotFile: "ide.create.badFolderNotFile",
  nullByte: "ide.create.badNullByte",
  tooLong: "ide.create.badTooLong",
  spacePadded: "ide.create.badSpacePadded"
};
const NAME_NOTE_KEYS = {
  noExtension: "ide.create.noteNoExtension",
  nested: "ide.create.noteNested",
  hidden: "ide.create.noteHidden"
};
function NewFileDialog({ root: root2, folderRel, onCreated, onClose }) {
  const { t } = useTranslation();
  const [value, setValue] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState({ kind: "idle" });
  const [siblings, setSiblings] = reactExports.useState(null);
  const inputRef = reactExports.useRef(null);
  const check = reactExports.useMemo(() => checkNewFileName(folderRel, value), [folderRel, value]);
  const targetFolder = check.ok ? check.parentRel : folderRel;
  reactExports.useEffect(() => {
    inputRef.current?.focus();
  }, []);
  reactExports.useEffect(() => {
    let alive = true;
    setSiblings(null);
    void window.cth.listDir(root2, targetFolder).then((res) => {
      if (!alive) return;
      setSiblings(res.ok ? new Set(res.entries.map((e) => e.name)) : /* @__PURE__ */ new Set());
    });
    return () => {
      alive = false;
    };
  }, [root2, targetFolder]);
  const taken = check.ok && siblings !== null && siblings.has(check.name);
  const create2 = async () => {
    if (!check.ok || busy.kind === "creating") return;
    setBusy({ kind: "creating" });
    for (const dir of check.newDirs) {
      const made = await window.cth.makeDir(root2, dir);
      if (!made.ok && explainCreateError(made.error) !== "exists") {
        setBusy({ kind: "failed", message: message(made.error) });
        return;
      }
    }
    const res = await window.cth.createFile(root2, check.rel);
    if (!res.ok) {
      setBusy({ kind: "failed", message: message(res.error) });
      return;
    }
    onCreated(check.rel);
  };
  const message = (raw) => {
    const code2 = explainCreateError(raw);
    if (code2 === "unknown") return raw;
    return t(CREATE_ERROR_KEYS[code2], { folder: targetFolder || t("ide.create.theWorkspace") });
  };
  const problem = !check.ok && value.trim() ? t(NAME_PROBLEM_KEYS[check.problem]) : null;
  const notes = check.ok ? check.notes : [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { onClick: onClose, style: { position: "fixed", inset: 0, zIndex: 429, background: "rgba(0,0,0,0.16)" } }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": t("ide.create.title"),
        onKeyDown: (e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            e.preventDefault();
            onClose();
          }
        },
        style: {
          position: "fixed",
          top: "18vh",
          insetInlineStart: "50%",
          transform: "translateX(-50%)",
          zIndex: 430,
          width: 460,
          maxWidth: "92vw",
          padding: 14,
          display: "flex",
          flexDirection: "column",
          gap: 8,
          background: "var(--cth-cream-50)",
          color: "var(--cth-ink-900)",
          border: "1px solid var(--cth-ink-300)",
          borderRadius: 8,
          boxShadow: "var(--cth-shadow-hard)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
            fontFamily: "var(--cth-font-display)",
            fontSize: 8,
            textTransform: "uppercase",
            letterSpacing: 1,
            color: "var(--cth-ink-700)"
          }, children: t("ide.create.title") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("label", { style: { fontFamily: "var(--cth-font-ui)", fontSize: 12, color: "var(--cth-ink-700)" }, children: t("ide.create.inFolder", { folder: folderRel || t("ide.create.theWorkspace") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              ref: inputRef,
              value,
              spellCheck: false,
              placeholder: t("ide.create.placeholder"),
              "aria-label": t("ide.create.placeholder"),
              onChange: (e) => {
                setValue(e.target.value);
                setBusy({ kind: "idle" });
              },
              onKeyDown: (e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  void create2();
                }
              },
              style: {
                height: 30,
                padding: "0 8px",
                font: "inherit",
                fontFamily: "var(--cth-font-mono)",
                fontSize: 13,
                border: "1px solid var(--cth-ink-300)",
                borderRadius: 6,
                background: "var(--cth-paper-100)",
                color: "var(--cth-ink-900)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
            fontFamily: "var(--cth-font-mono)",
            fontSize: 11.5,
            color: "var(--cth-ink-500)",
            wordBreak: "break-all",
            minHeight: 16
          }, children: check.ok ? t("ide.create.willCreate", { path: check.rel }) : "" }),
          problem && /* @__PURE__ */ jsxRuntimeExports.jsx(Line, { tone: "bad", children: problem }),
          taken && /* @__PURE__ */ jsxRuntimeExports.jsx(Line, { tone: "bad", children: t("ide.create.errExists", { folder: targetFolder || t("ide.create.theWorkspace") }) }),
          check.ok && check.newDirs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Line, { tone: "note", children: t("ide.create.willMakeFolders", { folders: check.newDirs.join(", ") }) }),
          notes.filter((n) => n !== "nested").map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Line, { tone: "note", children: t(NAME_NOTE_KEYS[n]) }, n)),
          busy.kind === "failed" && /* @__PURE__ */ jsxRuntimeExports.jsx(Line, { tone: "bad", children: busy.message }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", gap: 6, marginTop: 2 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onClose, style: ideTextBtn, children: t("common.cancel") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => {
                  void create2();
                },
                disabled: !check.ok || taken || busy.kind === "creating",
                style: {
                  ...ideTextBtn,
                  background: check.ok && !taken ? "var(--cth-accent)" : "var(--cth-cream-100)",
                  color: check.ok && !taken ? "var(--cth-accent-ink)" : "var(--cth-ink-500)",
                  opacity: check.ok && !taken && busy.kind !== "creating" ? 1 : 0.6
                },
                children: busy.kind === "creating" ? t("ide.create.creating") : t("ide.create.confirm")
              }
            )
          ] })
        ]
      }
    )
  ] });
}
function Line({ children, tone }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
    fontFamily: "var(--cth-font-ui)",
    fontSize: 12,
    lineHeight: 1.4,
    color: tone === "bad" ? "var(--cth-coral)" : "var(--cth-ink-500)"
  }, children });
}
function UnsavedDialog({ scope, files, saving, failed, onSave, onDiscard, onCancel }) {
  const { t } = useTranslation();
  const saveRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    saveRef.current?.focus();
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { onClick: saving ? void 0 : onCancel, style: { position: "fixed", inset: 0, zIndex: 429, background: "rgba(0,0,0,0.16)" } }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        role: "alertdialog",
        "aria-modal": "true",
        "aria-label": t("idePanel.unsaved.title"),
        "data-ide-unsaved": scope,
        onKeyDown: (e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            e.preventDefault();
            if (!saving) onCancel();
          }
        },
        style: {
          position: "fixed",
          top: "18vh",
          insetInlineStart: "50%",
          transform: "translateX(-50%)",
          zIndex: 430,
          width: 460,
          maxWidth: "92vw",
          padding: 16,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          background: "var(--cth-cream-50)",
          color: "var(--cth-ink-900)",
          border: "1px solid var(--cth-ink-300)",
          borderRadius: 8,
          boxShadow: "var(--cth-shadow-hard)",
          fontFamily: "var(--cth-font-ui)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 14, fontWeight: 600 }, children: t("idePanel.unsaved.title") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 12.5, lineHeight: 1.5, color: "var(--cth-ink-700)" }, children: scope === "tab" ? t("idePanel.unsaved.tabBody", { file: files[0] ?? "" }) : t("idePanel.unsaved.ideBody") }),
          scope === "ide" && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { "data-ide-unsaved-files": true, style: { margin: 0, padding: "6px 10px", listStyle: "none", maxHeight: 180, overflowY: "auto", border: "1px solid var(--cth-ink-300)", borderRadius: 6, background: "var(--cth-paper-100)" }, children: files.map((rel) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { style: { fontFamily: "var(--cth-font-mono)", fontSize: 12, lineHeight: "20px", overflowWrap: "anywhere", color: failed.includes(rel) ? "var(--cth-coral)" : "var(--cth-ink-900)" }, children: rel }, rel)) }),
          failed.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "alert", style: { fontSize: 12, lineHeight: 1.4, color: "var(--cth-coral)" }, children: t("idePanel.unsaved.failed", { files: failed.join(", ") }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", justifyContent: "flex-end", flexWrap: "wrap", gap: 6, marginTop: 2 }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: onCancel, disabled: saving, style: ideTextBtn, children: t("idePanel.unsaved.cancel") }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ide-unsaved-discard": true,
                onClick: onDiscard,
                disabled: saving,
                style: { ...ideTextBtn, color: "var(--cth-coral)" },
                children: scope === "tab" ? t("idePanel.unsaved.closeWithout") : t("idePanel.unsaved.discardAll")
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                ref: saveRef,
                "data-ide-unsaved-save": true,
                onClick: onSave,
                disabled: saving,
                style: { ...ideTextBtn, background: "var(--cth-accent)", color: "var(--cth-accent-ink)", opacity: saving ? 0.6 : 1 },
                children: saving ? t("idePanel.unsaved.saving") : scope === "tab" ? t("idePanel.unsaved.saveAndClose") : t("idePanel.unsaved.saveAll")
              }
            )
          ] })
        ]
      }
    )
  ] });
}
function stripInlineMarkdown(input) {
  let s = input;
  s = s.replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1");
  s = s.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1");
  s = s.replace(/\[([^\]]*)\]\[[^\]]*\]/g, "$1");
  s = s.replace(/`+([^`]*)`+/g, "$1");
  s = s.replace(/(\*\*\*|___)(.*?)\1/g, "$2");
  s = s.replace(/(\*\*|__)(.*?)\1/g, "$2");
  s = s.replace(/(\*|_)(.*?)\1/g, "$2");
  s = s.replace(/~~(.*?)~~/g, "$1");
  s = s.replace(/<[^>]*>/g, "");
  return s.replace(/\s+/g, " ").trim();
}
function slugify(text2, used) {
  const base = text2.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-") || "section";
  const n = used.get(base) ?? 0;
  used.set(base, n + 1);
  return n === 0 ? base : `${base}-${n}`;
}
const FENCE = /^ {0,3}(`{3,}|~{3,})/;
const ATX = /^ {0,3}(#{1,6})(?:[ \t]+(.*?))?[ \t]*$/;
const SETEXT = /^ {0,3}(=+|-+)[ \t]*$/;
const NOT_PARAGRAPH = /^ {0,3}(?:[-*+][ \t]|\d+[.)][ \t]|>|#{1,6}[ \t]|={2,}[ \t]*$|-{2,}[ \t]*$|\|)/;
function markdownOutline(source) {
  const text2 = typeof source === "string" ? source : "";
  const lines = text2.split("\n");
  const out = [];
  const used = /* @__PURE__ */ new Map();
  let i = 0;
  if (/^---[ \t]*$/.test(lines[0] ?? "")) {
    let end = -1;
    for (let j = 1; j < lines.length; j++) {
      if (/^(---|\.\.\.)[ \t]*$/.test(lines[j])) {
        end = j;
        break;
      }
    }
    if (end > 0) i = end + 1;
  }
  let fence = null;
  for (; i < lines.length; i++) {
    const line = lines[i];
    const f = FENCE.exec(line);
    if (f) {
      if (fence === null) fence = f[1][0];
      else if (f[1][0] === fence) fence = null;
      continue;
    }
    if (fence !== null) continue;
    const unquoted = line.replace(/^ {0,3}(?:>[ \t]?)+/, "");
    const atx = ATX.exec(unquoted);
    if (atx) {
      const body = (atx[2] ?? "").replace(/[ \t]+#+[ \t]*$/, "");
      const clean = stripInlineMarkdown(body);
      out.push({ level: atx[1].length, text: clean, line: i + 1, index: out.length, id: slugify(clean, used) });
      continue;
    }
    const st = SETEXT.exec(line);
    if (st && i > 0) {
      const prev = lines[i - 1];
      if (prev.trim() && !NOT_PARAGRAPH.test(prev) && !FENCE.test(prev)) {
        const clean = stripInlineMarkdown(prev.trim());
        out.push({
          level: st[1][0] === "=" ? 1 : 2,
          text: clean,
          // The heading is the TEXT line, not the underline: that is where a
          // person editing it wants the caret.
          line: i,
          index: out.length,
          id: slugify(clean, used)
        });
      }
    }
  }
  return out;
}
const WORDS_PER_MINUTE = 220;
function markdownReview(source) {
  const text2 = typeof source === "string" ? source : "";
  const lines = text2.split("\n");
  let fence = null;
  let codeBlocks = 0;
  let tasksDone = 0;
  let tasksTotal = 0;
  const prose = [];
  for (const line of lines) {
    const f = FENCE.exec(line);
    if (f) {
      if (fence === null) {
        fence = f[1][0];
        codeBlocks++;
      } else if (f[1][0] === fence) fence = null;
      continue;
    }
    if (fence !== null) continue;
    const task = /^ {0,8}[-*+][ \t]+\[([ xX])\][ \t]/.exec(line);
    if (task) {
      tasksTotal++;
      if (task[1] !== " ") tasksDone++;
    }
    prose.push(line);
  }
  const cleaned = prose.map((l2) => l2.replace(/^ {0,3}#{1,6}[ \t]*/, "").replace(/^ {0,8}[-*+][ \t]+(?:\[[ xX]\][ \t]+)?/, "").replace(/^ {0,8}\d+[.)][ \t]+/, "")).join(" ");
  const words = stripInlineMarkdown(cleaned).split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  return {
    words,
    headings: markdownOutline(text2).length,
    codeBlocks,
    tasksDone,
    tasksTotal,
    readingMinutes: words === 0 ? 0 : Math.max(1, Math.round(words / WORDS_PER_MINUTE))
  };
}
function OutlinePane({ entries: entries2, source, activeIndex, onJump }) {
  const { t } = useTranslation();
  const review = reactExports.useMemo(() => markdownReview(source), [source]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: {
    width: 208,
    flexShrink: 0,
    minHeight: 0,
    display: "flex",
    flexDirection: "column",
    background: "var(--cth-cream-50)",
    borderInlineEnd: "1px solid var(--cth-ink-100)"
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
      display: "flex",
      alignItems: "center",
      gap: 6,
      padding: "6px 10px 4px",
      flexShrink: 0,
      fontFamily: "var(--cth-font-display)",
      fontSize: 8,
      lineHeight: "12px",
      textTransform: "uppercase",
      color: "var(--cth-ink-700)",
      borderBottom: "1px solid var(--cth-ink-100)"
    }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1 }, children: t("ide.md.outline") }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1, minHeight: 0, overflowY: "auto", padding: "4px 0" }, children: entries2.length === 0 ? (
      // An empty outline is a real answer about the document, so it says
      // which document fact produced it rather than showing a blank rail.
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { padding: "6px 10px", fontFamily: "var(--cth-font-ui)", fontSize: 11.5, lineHeight: 1.45, color: "var(--cth-ink-500)" }, children: t("ide.md.noHeadings") })
    ) : entries2.map((e) => {
      const active = e.index === activeIndex;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => onJump(e),
          title: e.text,
          "aria-current": active ? "true" : void 0,
          style: {
            display: "block",
            width: "100%",
            border: "none",
            cursor: "pointer",
            textAlign: "start",
            padding: "2px 8px",
            paddingInlineStart: 8 + (e.level - 1) * 10,
            font: "inherit",
            fontFamily: "var(--cth-font-ui)",
            fontSize: e.level <= 2 ? 12 : 11.5,
            fontWeight: e.level === 1 ? 600 : 400,
            color: "var(--cth-ink-900)",
            background: active ? "var(--cth-lemon-light)" : "transparent",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap"
          },
          children: e.text || t("ide.md.untitledHeading")
        },
        e.id
      );
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: {
      flexShrink: 0,
      padding: "6px 10px",
      borderTop: "1px solid var(--cth-ink-100)",
      display: "flex",
      flexDirection: "column",
      gap: 2,
      fontFamily: "var(--cth-font-ui)",
      fontSize: 11,
      color: "var(--cth-ink-500)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("ide.md.words", { n: review.words }) }),
      review.readingMinutes > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("ide.md.readingTime", { n: review.readingMinutes }) }),
      review.tasksTotal > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("ide.md.tasks", { done: review.tasksDone, total: review.tasksTotal }) })
    ] })
  ] });
}
function MarkdownBody({ rel, root: root2, source, split, outline, jump, onActive, onOpenMarkdownLink }) {
  const deferred = reactExports.useDeferredValue(source);
  const scrollRef = reactExports.useRef(null);
  const outlineRef = reactExports.useRef(outline);
  outlineRef.current = outline;
  const headings = reactExports.useCallback(() => {
    const box = scrollRef.current;
    if (!box) return [];
    return Array.from(box.querySelectorAll("h1,h2,h3,h4,h5,h6"));
  }, []);
  reactExports.useEffect(() => {
    if (!jump) return;
    const els = headings();
    const list2 = outlineRef.current;
    let el = els.length === list2.length ? els[jump.index] ?? null : null;
    if (!el) {
      const want = list2[jump.index]?.text ?? "";
      el = els.find((e) => (e.textContent ?? "").trim() === want) ?? els[jump.index] ?? null;
    }
    const box = scrollRef.current;
    if (!el || !box) return;
    box.scrollTop += el.getBoundingClientRect().top - box.getBoundingClientRect().top - 6;
  }, [jump, headings]);
  const frame = reactExports.useRef(0);
  reactExports.useEffect(() => {
    const box = scrollRef.current;
    if (!box) return;
    const sample = () => {
      frame.current = 0;
      const top = box.getBoundingClientRect().top + 8;
      const els = headings();
      let at = -1;
      for (let i = 0; i < els.length; i++) {
        if (els[i].getBoundingClientRect().top <= top) at = i;
        else break;
      }
      onActive(at);
    };
    const onScroll = () => {
      if (frame.current) return;
      frame.current = window.requestAnimationFrame(sample);
    };
    box.addEventListener("scroll", onScroll, { passive: true });
    sample();
    return () => {
      box.removeEventListener("scroll", onScroll);
      if (frame.current) window.cancelAnimationFrame(frame.current);
    };
  }, [headings, onActive, deferred]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      ref: scrollRef,
      style: {
        flex: 1,
        minWidth: 0,
        minHeight: 0,
        overflow: "auto",
        background: "var(--cth-paper-100)",
        borderInlineStart: split ? "1px solid var(--cth-ink-100)" : "none"
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(MarkdownPreview, { source: deferred, baseRel: rel, root: root2, onOpenMarkdownLink })
    }
  );
}
const FIND_ACTION = {
  find: "actions.find",
  replace: "editor.action.startFindReplaceAction"
};
function findChordFor(e, mac) {
  if (e.shiftKey) return null;
  const k2 = typeof e.key === "string" ? e.key.toLowerCase() : "";
  const isF = k2 === "f" || e.code === "KeyF";
  if (mac) {
    if (!e.metaKey || e.ctrlKey) return null;
    if (isF) return e.altKey ? "replace" : "find";
    return null;
  }
  if (!e.ctrlKey || e.metaKey || e.altKey) return null;
  if (isF) return "find";
  if (k2 === "h" || e.code === "KeyH") return "replace";
  return null;
}
function routeFindKey(e, deps) {
  const chord = findChordFor(e, deps.mac);
  if (!chord || e.defaultPrevented) return false;
  if (!deps.inIde() || deps.covered()) return false;
  const ed = deps.editor();
  if (!ed || ed.hasWidgetFocus()) return false;
  ed.focus();
  ed.getAction(FIND_ACTION[chord])?.run();
  return true;
}
function normPath(p, windows) {
  let s = p.replace(/\\/g, "/");
  if (s.length > 1 && s.endsWith("/")) s = s.slice(0, -1);
  return windows ? s.toLowerCase() : s;
}
function isInside(child, parent, windows) {
  const c = normPath(child, windows);
  const p = normPath(parent, windows);
  return c === p || c.startsWith(p.endsWith("/") ? p : `${p}/`);
}
function relOf(child, parent, windows) {
  const c = child.replace(/\\/g, "/").replace(/\/$/, "");
  const p = parent.replace(/\\/g, "/").replace(/\/$/, "");
  if (normPath(c, windows) === normPath(p, windows)) return "";
  return c.slice(p.length + 1);
}
const folderName$1 = (p) => p.replace(/\\/g, "/").replace(/\/$/, "").split("/").pop() ?? p;
function projectAgentCards(opts) {
  const { root: root2, worktrees, owned, agents, windows } = opts;
  const n = (p) => normPath(p, windows);
  const cards = [];
  const seenAgents = /* @__PURE__ */ new Set();
  const rootBranch = worktrees.find((w) => n(w.path) === n(root2))?.branch ?? null;
  for (const wt of worktrees) {
    if (n(wt.path) === n(root2)) continue;
    const agent = agents.find((a) => a.worktreePath && n(a.worktreePath) === n(wt.path)) ?? agents.find((a) => a.id === folderName$1(wt.path) && !a.worktreePath);
    const row = owned.find((o) => n(o.path) === n(wt.path));
    if (!agent && !row) continue;
    const id = agent?.id ?? row?.name ?? folderName$1(wt.path);
    if (agent) seenAgents.add(agent.id);
    cards.push({
      key: n(wt.path),
      agentId: agent?.id ?? null,
      name: agent?.name ?? id,
      temp: isTempAgentId(id),
      path: wt.path,
      ownWorktree: true,
      branch: wt.branch,
      working: agent ? agent.working : !!row?.live,
      folderRel: ""
    });
  }
  for (const a of agents) {
    if (seenAgents.has(a.id) || !a.cwd || !isInside(a.cwd, root2, windows)) continue;
    cards.push({
      key: `${n(a.cwd)}#${a.id}`,
      agentId: a.id,
      name: a.name,
      temp: isTempAgentId(a.id),
      path: a.cwd,
      ownWorktree: false,
      branch: rootBranch,
      working: a.working,
      folderRel: relOf(a.cwd, root2, windows)
    });
  }
  return cards.sort((x, y) => Number(y.working) - Number(x.working) || x.name.localeCompare(y.name));
}
function onlyAgentIn(cards, absPath, windows) {
  const in_ = cards.filter((c) => isInside(absPath, c.path, windows));
  return in_.length === 1 ? in_[0].name : null;
}
function useProjectOffice(officeId) {
  const [office, setOffice] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!officeId) {
      setOffice(null);
      return;
    }
    return watchCloudOffices((s) => setOffice(s.offices.find((o) => o.officeId === officeId) ?? null));
  }, [officeId]);
  return office;
}
const LINE$2 = "1px solid var(--cth-ink-300)";
const WINDOWS = typeof navigator !== "undefined" && /Win/i.test(navigator.platform);
const chip$1 = (on) => ({
  display: "inline-flex",
  alignItems: "center",
  height: 18,
  padding: "0 7px",
  borderRadius: 999,
  fontSize: 10.5,
  fontWeight: 600,
  border: LINE$2,
  background: on ? "var(--cth-accent-soft, var(--cth-lemon-light))" : "transparent",
  color: "var(--cth-ink-700)",
  whiteSpace: "nowrap"
});
const btn$1 = {
  display: "inline-flex",
  alignItems: "center",
  gap: 5,
  height: 24,
  padding: "0 8px",
  borderRadius: 6,
  border: LINE$2,
  background: "var(--cth-cream-50)",
  color: "var(--cth-ink-900)",
  font: "inherit",
  fontSize: 11.5,
  cursor: "pointer"
};
const folderName = (p) => p.replace(/\\/g, "/").replace(/\/$/, "").split("/").pop() ?? p;
function ProjectAgentsPanel({ project, root: root2, activeFileRel, onOpenFiles, onCompareFile, onCards }) {
  const { t } = useTranslation();
  const godName = useResolvedGodName();
  const agents = useStore((s) => s.agents);
  const [isRepo, setIsRepo] = reactExports.useState(null);
  const [trees, setTrees] = reactExports.useState([]);
  const [owned, setOwned] = reactExports.useState([]);
  const [work, setWork] = reactExports.useState({});
  const [rootChanged, setRootChanged] = reactExports.useState(null);
  const [compare2, setCompare] = reactExports.useState({});
  const [asked2, setAsked] = reactExports.useState(false);
  const [nonce, setNonce] = reactExports.useState(0);
  const [shareBusy, setShareBusy] = reactExports.useState(false);
  const shareKey = JSON.stringify([root2, activeFileRel]);
  const [shareLookup, setShareLookup] = reactExports.useState(null);
  const shareState = shareLookup?.key === shareKey ? shareLookup.share : null;
  const shareChecked = shareLookup?.key === shareKey;
  const [shareError, setShareError] = reactExports.useState("");
  const [shareCopied, setShareCopied] = reactExports.useState(false);
  reactExports.useEffect(() => {
    setShareError("");
    setShareCopied(false);
    if (!root2 || !activeFileRel || !window.cth?.fileShareForPath) return;
    let active = true;
    let generation = 0;
    const refresh = () => {
      const current = ++generation;
      void window.cth.fileShareForPath(root2, activeFileRel).then((share) => {
        if (!active || current !== generation) return;
        setShareLookup({ key: shareKey, share });
        setShareError("");
      }, (error) => {
        if (!active || current !== generation) return;
        setShareError(error.message);
        setShareLookup(null);
      });
    };
    refresh();
    const off = window.cth.onShareChanged?.(refresh);
    const timer = setInterval(refresh, 30000);
    return () => { active = false; clearInterval(timer); off?.(); };
  }, [root2, activeFileRel, shareKey]);
  const shareCurrentFile = reactExports.useCallback(async () => {
    if (!root2 || !activeFileRel || !shareChecked || shareState || shareBusy || !window.cth?.fileShareFromPath) return;
    setShareBusy(true);
    setShareError("");
    setShareCopied(false);
    try {
      const res = await window.cth.fileShareFromPath(root2, activeFileRel);
      if (!res?.ok || !res.share) {
        setShareError(res?.error || "Could not share this file.");
        return;
      }
      setShareLookup({ key: shareKey, share: res.share });
    } catch (err) {
      setShareError(err instanceof Error ? err.message : "Could not share this file.");
    } finally {
      setShareBusy(false);
    }
  }, [root2, activeFileRel, shareKey, shareBusy, shareChecked, shareState]);
  const copyShareInfo = reactExports.useCallback(() => {
    if (!shareState?.url) return;
    const passLine = shareState.password
      ? `\nPassword: ${String(shareState.password).replace(/(.{4})(?=.)/g, "$1-")}`
      : "";
    void navigator.clipboard.writeText(`${shareState.url}${passLine}`).then(
      () => setShareCopied(true),
      () => setShareError("Clipboard unavailable. Select and copy manually.")
    );
  }, [shareState]);
  const cloud = looksLikeCloudPath(project);
  const officeId = cloud ? parseCloudPath(project)?.officeId ?? null : null;
  const officeRows = useProjectOffice(officeId)?.agents;
  const officeAgents = reactExports.useMemo(() => (officeRows ?? []).map((a) => ({ id: a.id, name: a.name, working: a.state === "working" })), [officeRows]);
  reactExports.useEffect(() => {
    let alive = true;
    void (async () => {
      const repo = await window.cth.gitIsRepo(project).catch(() => false);
      if (!alive) return;
      setIsRepo(repo);
      const [wt, rows] = await Promise.all([
        repo ? window.cth.gitWorktrees(project).catch(() => ({ error: "git" })) : Promise.resolve([]),
        // This computer's list of the app's folders; an office's worktrees are all its agents'.
        cloud ? Promise.resolve([]) : window.cth.listOwnedWorktrees().catch(() => [])
      ]);
      if (!alive) return;
      const list2 = Array.isArray(wt) ? wt.map((w) => ({ path: w.path, branch: w.branch })) : [];
      setTrees(list2);
      setOwned(cloud ? list2.map((w) => ({ path: w.path, name: folderName(w.path), live: false })) : rows.map((r) => ({ path: r.path, name: r.name, live: r.live })));
      if (repo) {
        const st = await window.cth.gitStatus(project).catch(() => ({ error: "git" }));
        if (alive) setRootChanged("error" in st ? null : st.staged.length + st.unstaged.length + st.untracked.length);
      }
    })();
    return () => {
      alive = false;
    };
  }, [project, nonce, cloud]);
  const cards = reactExports.useMemo(() => projectAgentCards({
    root: project,
    worktrees: trees,
    owned,
    // This window's agents are this computer's: none of them works in an office's folder. The office's own are named
    // by id and have no folder here, so they only name the office's worktrees.
    agents: cloud ? officeAgents : agents.map((a) => ({ id: a.id, name: a.name, cwd: a.cwd, worktreePath: a.worktreePath, working: WORKING_STATES.has(a.status) })),
    windows: cloud ? false : WINDOWS
  }), [project, trees, owned, agents, cloud, officeAgents]);
  reactExports.useEffect(() => {
    onCards?.(cards);
  }, [cards, onCards]);
  const cardPaths = cards.filter((c) => c.ownWorktree).map((c) => c.path).join("\n");
  reactExports.useEffect(() => {
    let alive = true;
    for (const p of cardPaths ? cardPaths.split("\n") : []) {
      void window.cth.worktreeWork(p).then((w) => {
        if (alive) setWork((m) => ({ ...m, [p]: w }));
      }, () => void 0);
    }
    return () => {
      alive = false;
    };
  }, [cardPaths, nonce]);
  const rootBranch = trees.find((w) => normPath(w.path, WINDOWS) === normPath(project, WINDOWS))?.branch ?? null;
  const runCompare = reactExports.useCallback(async (card) => {
    const base = work[card.path]?.base ?? rootBranch;
    if (compare2[card.key]?.status === "ready") {
      setCompare((m) => {
        const n = { ...m };
        delete n[card.key];
        return n;
      });
      return;
    }
    if (!base) {
      setCompare((m) => ({ ...m, [card.key]: { status: "error", base: "", rev: "", files: [], error: t("projectIde.noBase") } }));
      return;
    }
    setCompare((m) => ({ ...m, [card.key]: { status: "loading", base, rev: base, files: [] } }));
    const [cmp3, st] = await Promise.all([
      window.cth.gitCompareRefs(card.path, base, "HEAD", "three").catch(() => ({ error: "git" })),
      window.cth.gitStatus(card.path).catch(() => ({ error: "git" }))
    ]);
    if ("error" in cmp3) {
      setCompare((m) => ({ ...m, [card.key]: { status: "error", base, rev: base, files: [], error: cmp3.error } }));
      return;
    }
    const files = /* @__PURE__ */ new Map();
    for (const f of cmp3.files) files.set(f.path, true);
    if (!("error" in st)) {
      for (const e of [...st.staged, ...st.unstaged]) files.set(e.path, false);
      for (const p of st.untracked) files.set(p, false);
    }
    const rev = cmp3.mergeBase ?? base;
    setCompare((m) => ({ ...m, [card.key]: { status: "ready", base, rev, files: [...files].map(([rel, committed]) => ({ rel, committed })).sort((a, b) => a.rel.localeCompare(b.rel)) } }));
  }, [work, rootBranch, compare2, t]);
  const askForGit = reactExports.useCallback(() => {
    const s = useStore.getState();
    const god = s.agents.find((a) => a.isGod);
    if (!god) return;
    s.enqueueMessage(god.id, t("projectIde.askGitText", { path: project }), { fromHuman: true });
    setAsked(true);
  }, [project, t]);
  const atRoot = !!root2 && normPath(root2, WINDOWS) === normPath(project, WINDOWS);
  const godThere = agents.some((a) => a.isGod);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { "data-ide-project-agents": true, style: { width: 300, flexShrink: 0, minHeight: 0, overflowY: "auto", borderInlineStart: LINE$2, background: "var(--cth-cream-50)", display: "flex", flexDirection: "column" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, padding: "10px 12px 6px" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, fontWeight: 600, flex: 1 }, children: t("projectIde.title") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setNonce((n) => n + 1), title: t("projectIde.refresh"), "aria-label": t("projectIde.refresh"), style: { ...btn$1, border: "none", background: "transparent", padding: 0, width: 24, justifyContent: "center" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "refresh", size: 13 }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-project-card": "root", style: { margin: "0 10px 8px", padding: 10, border: LINE$2, borderRadius: 8, background: atRoot ? "var(--cth-surface-active, var(--cth-cream-200))" : "transparent" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "folder", size: 13, style: { color: "var(--cth-ink-500)" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontWeight: 600, fontSize: 12.5, flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: folderName(project) }),
        rootBranch ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontFamily: "var(--cth-font-mono)", fontSize: 11, color: "var(--cth-ink-500)" }, children: rootBranch }) : null
      ] }),
      isRepo && rootChanged !== null ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 11.5, color: "var(--cth-ink-700)", marginTop: 4 }, children: t("projectIde.uncommitted", { count: rootChanged }) }) : null,
      !atRoot ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "data-project-back": true, onClick: () => onOpenFiles({ agent: null, cwd: project }), style: { ...btn$1, marginTop: 8 }, children: t("projectIde.backToProject") }) : null
    ] }),
    isRepo === false ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-project-nogit": true, style: { margin: "0 10px 8px", fontSize: 11.5, color: "var(--cth-ink-700)", lineHeight: 1.45 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: "0 0 6px" }, children: t("projectIde.noGit") }),
      !IS_IDE_WINDOW && !cloud && godThere ? asked2 ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("projectIde.askedGit", { name: godName }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "data-project-ask-git": true, onClick: askForGit, style: btn$1, children: t("projectIde.askGit", { name: godName }) }) : null
    ] }) : null,
    cards.length === 0 && isRepo !== null ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: "0 12px", fontSize: 11.5, color: "var(--cth-ink-500)" }, children: t("projectIde.noAgents") }) : null,
    window.cth?.isWeb && !cloud ? /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ide-share-file": true, style: { margin: "10px 10px 8px", padding: 10, border: LINE$2, borderRadius: 8, background: "transparent", display: "flex", flexDirection: "column", gap: 6 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "share", size: 13, style: { color: "var(--cth-ink-500)" } }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontWeight: 600, fontSize: 12, color: "var(--cth-ink-900)" }, children: shareState ? "File shared" : "File sharing" })
      ] }),
      activeFileRel && root2 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { title: activeFileRel, style: { fontFamily: "var(--cth-font-mono)", fontSize: 11, color: "var(--cth-ink-700)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: folderName(activeFileRel) }),
        shareChecked && !shareState && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", "data-ide-share-btn": true, disabled: shareBusy, onClick: () => { void shareCurrentFile(); }, style: { ...btn$1, opacity: shareBusy ? 0.6 : 1 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "share", size: 12 }),
          shareBusy ? "Sharing…" : "Share this file"
        ] }) }),
        shareError ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "alert", style: { fontSize: 11, color: "var(--cth-coral)", lineHeight: 1.4, overflowWrap: "anywhere" }, children: shareError }) : null,
        shareState ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 5, paddingTop: 6, borderTop: LINE$2 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 11, color: "var(--cth-ink-500)" }, children: "Listed in Settings → File sharing" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontFamily: "var(--cth-font-mono)", fontSize: 10.5, color: "var(--cth-ink-700)", overflowWrap: "anywhere", lineHeight: 1.4 }, children: shareState.url }),
          shareState.password ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { fontFamily: "var(--cth-font-mono)", fontSize: 11, color: "var(--cth-ink-900)" }, children: [
            "Password: ",
            String(shareState.password).replace(/(.{4})(?=.)/g, "$1-")
          ] }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { display: "flex", alignItems: "center", gap: 6 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: copyShareInfo, style: btn$1, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "copy", size: 12 }),
            shareCopied ? "Copied" : shareState.password ? "Copy link & password" : "Copy link"
          ] }) })
        ] }) : null
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0, fontSize: 11.5, color: "var(--cth-ink-500)", lineHeight: 1.4 }, children: "Open a file in the editor to share it." })
    ] }) : null,
    cards.map((c) => {
      const w = c.ownWorktree ? work[c.path] : void 0;
      const agent = c.agentId ? agents.find((a) => a.id === c.agentId) ?? null : null;
      const here = !!root2 && normPath(root2, WINDOWS) === normPath(c.path, WINDOWS);
      const cmp3 = compare2[c.key];
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-project-card": c.agentId ?? c.name, style: { margin: "0 10px 8px", padding: 10, border: LINE$2, borderRadius: 8, background: here ? "var(--cth-surface-active, var(--cth-cream-200))" : "transparent" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontWeight: 600, fontSize: 12.5, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: c.name }),
          c.temp ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-chip": "temp", style: chip$1(false), children: t("projectIde.temp") }) : null,
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1 } }),
          !IS_IDE_WINDOW || cloud ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-chip": "state", style: chip$1(c.working), children: c.working ? t("projectIde.working") : t("projectIde.idle") }) : null
        ] }),
        c.branch ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontFamily: "var(--cth-font-mono)", fontSize: 11, color: "var(--cth-ink-500)", marginTop: 3 }, children: c.branch }) : null,
        isRepo === false ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 11.5, color: "var(--cth-ink-700)", marginTop: 3 }, children: c.folderRel ? t("projectIde.worksIn", { folder: c.folderRel }) : t("projectIde.wholeFolder") }) : null,
        w ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 11.5, color: "var(--cth-ink-700)", marginTop: 4, display: "grid", gap: 1 }, children: w.known ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("projectIde.uncommitted", { count: w.uncommitted }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("projectIde.unmerged", { count: w.unmerged, base: w.base ?? rootBranch ?? "" }) })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: t("projectIde.unknown") }) }) : null,
        c.ownWorktree ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6, marginTop: 8 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "data-project-open": true, onClick: () => onOpenFiles({ agent, cwd: c.path }), disabled: here, style: { ...btn$1, opacity: here ? 0.55 : 1, cursor: here ? "default" : "pointer" }, children: here ? t("projectIde.showing") : t("projectIde.openFiles") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "data-project-compare": true, "aria-expanded": !!cmp3, onClick: () => {
            void runCompare(c);
          }, style: btn$1, children: t("projectIde.compare") })
        ] }) : null,
        cmp3 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-project-compare-list": true, style: { marginTop: 8, fontSize: 11.5 }, children: [
          cmp3.status === "loading" ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--cth-ink-500)" }, children: t("projectIde.comparing") }) : null,
          cmp3.status === "error" ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--cth-coral)" }, children: cmp3.error }) : null,
          cmp3.status === "ready" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { color: "var(--cth-ink-500)", marginBottom: 4 }, children: cmp3.files.length ? t("projectIde.changedSince", { base: cmp3.base }) : t("projectIde.nothingSince", { base: cmp3.base }) }),
            cmp3.files.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-compare-file": f.rel,
                onClick: () => onCompareFile({ cwd: c.path, rev: cmp3.rev, rel: f.rel, label: t("projectIde.compareLabel", { name: c.name, base: cmp3.base }) }),
                style: { display: "flex", alignItems: "center", gap: 6, width: "100%", padding: "3px 4px", border: "none", background: "transparent", font: "inherit", fontSize: 11.5, textAlign: "start", cursor: "pointer", borderRadius: 4, color: "var(--cth-ink-900)" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontFamily: "var(--cth-font-mono)", minWidth: 0, flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: f.rel }),
                  !f.committed ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 10.5, color: "var(--cth-ink-500)", whiteSpace: "nowrap" }, children: t("projectIde.notCommitted") }) : null
                ]
              },
              f.rel
            ))
          ] }) : null
        ] }) : null
      ] }, c.key);
    })
  ] });
}
function eolOf(text2) {
  const crlf = (text2.match(/\r\n/g) ?? []).length;
  const lf = (text2.match(/\n/g) ?? []).length - crlf;
  return crlf > lf ? "\r\n" : "\n";
}
function splitLines(text2) {
  return text2.split(/\r\n|\n/);
}
function withEol(text2, eol) {
  return splitLines(text2).join(eol);
}
function sameText(a, b) {
  return a === b || withEol(a, "\n") === withEol(b, "\n");
}
const MAX_CELLS = 4e6;
function matchLines(a, b) {
  const out = new Int32Array(a.length).fill(-1);
  let pre = 0;
  while (pre < a.length && pre < b.length && a[pre] === b[pre]) {
    out[pre] = pre;
    pre++;
  }
  let suf = 0;
  while (suf < a.length - pre && suf < b.length - pre && a[a.length - 1 - suf] === b[b.length - 1 - suf]) {
    out[a.length - 1 - suf] = b.length - 1 - suf;
    suf++;
  }
  const n = a.length - pre - suf;
  const m = b.length - pre - suf;
  if (n === 0 || m === 0 || (n + 1) * (m + 1) > MAX_CELLS) return out;
  const w = m + 1;
  const dp = new Uint32Array((n + 1) * w);
  for (let i2 = n - 1; i2 >= 0; i2--) {
    for (let j2 = m - 1; j2 >= 0; j2--) {
      dp[i2 * w + j2] = a[pre + i2] === b[pre + j2] ? dp[(i2 + 1) * w + j2 + 1] + 1 : Math.max(dp[(i2 + 1) * w + j2], dp[i2 * w + j2 + 1]);
    }
  }
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[pre + i] === b[pre + j]) {
      out[pre + i] = pre + j;
      i++;
      j++;
    } else if (dp[(i + 1) * w + j] >= dp[i * w + j + 1]) i++;
    else j++;
  }
  return out;
}
const eqLines = (x, y) => x.length === y.length && x.every((v2, i) => v2 === y[i]);
function merge3(base, mine, theirs) {
  const eol = eolOf(theirs);
  const o = splitLines(base);
  const a = splitLines(mine);
  const b = splitLines(theirs);
  const A = matchLines(o, a);
  const B = matchLines(o, b);
  const parts = [];
  const same = (lines) => {
    if (!lines.length) return;
    const last2 = parts[parts.length - 1];
    if (last2 && last2.kind === "same") last2.lines.push(...lines);
    else parts.push({ kind: "same", lines: [...lines] });
  };
  let i = 0;
  let j = 0;
  let k2 = 0;
  for (; ; ) {
    let s = i;
    while (s < o.length && (A[s] < j || B[s] < k2)) s++;
    const jEnd = s < o.length ? A[s] : a.length;
    const kEnd = s < o.length ? B[s] : b.length;
    if (s > i || jEnd > j || kEnd > k2) {
      const ob = o.slice(i, s);
      const ma = a.slice(j, jEnd);
      const tb = b.slice(k2, kEnd);
      if (eqLines(ma, ob)) same(tb);
      else if (eqLines(tb, ob) || eqLines(ma, tb)) same(ma);
      else parts.push({ kind: "pick", base: ob, mine: ma, theirs: tb });
    }
    if (s >= o.length) break;
    same([o[s]]);
    i = s + 1;
    j = jEnd + 1;
    k2 = kEnd + 1;
  }
  if (parts.some((p) => p.kind === "pick")) return { ok: false, parts };
  return { ok: true, text: parts.flatMap((p) => p.kind === "same" ? p.lines : []).join(eol) };
}
function partsToPick(parts) {
  return parts.filter((p) => p.kind === "pick").length;
}
function resolveParts(parts, picks, eol) {
  const lines = [];
  let n = 0;
  for (const p of parts) {
    if (p.kind === "same") {
      lines.push(...p.lines);
      continue;
    }
    const pick = picks[n++];
    if (pick !== "mine" && pick !== "theirs") return null;
    lines.push(...pick === "mine" ? p.mine : p.theirs);
  }
  return lines.join(eol);
}
function cloudStep(opened, onScreen, office) {
  const eol = eolOf(office);
  if (sameText(office, onScreen)) return { kind: "same" };
  if (sameText(onScreen, opened)) return { kind: "take", text: office };
  if (sameText(office, opened)) return { kind: "send", text: withEol(onScreen, eol), merged: false };
  const m = merge3(opened, onScreen, office);
  return m.ok ? { kind: "send", text: m.text, merged: true } : { kind: "pick", parts: m.parts };
}
const SEND_AFTER_MS = 1e3;
const RETRY_MS = 5e3;
function isUnreachable(error) {
  return typeof error === "string" && /is asleep or out of reach|is not connected|did not answer/.test(error);
}
const UNWATCHED_DIRS = /* @__PURE__ */ new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  "out",
  ".next",
  ".nuxt",
  ".turbo",
  ".cache",
  "coverage",
  "target",
  "__pycache__",
  ".venv",
  "venv",
  ".gradle",
  ".idea",
  "vendor",
  "Pods",
  ".svelte-kit"
]);
function inUnwatchedDir(p) {
  return p.split(/[\\/]+/).some((part) => UNWATCHED_DIRS.has(part));
}
const MAX_WATCHED_FOLDERS = 24;
function foldersToWatch(root2, rels) {
  const top = root2.replace(/\/+$/, "");
  const out = [];
  for (const rel of [...rels].reverse()) {
    if (inUnwatchedDir(rel)) continue;
    const dir = rel.includes("/") ? `${top}/${rel.slice(0, rel.lastIndexOf("/"))}` : top;
    if (!out.includes(dir)) out.push(dir);
    if (out.length >= MAX_WATCHED_FOLDERS) break;
  }
  return out.reverse();
}
const BIG_FILE_BYTES = 1024 * 1024;
const OPEN_HERE_MAX_BYTES = 2 * 1024 * 1024;
const BINARY_EXT = /* @__PURE__ */ new Set([
  "png",
  "jpg",
  "jpeg",
  "gif",
  "webp",
  "bmp",
  "ico",
  "icns",
  "tiff",
  "psd",
  "pdf",
  "zip",
  "gz",
  "tgz",
  "bz2",
  "xz",
  "7z",
  "rar",
  "tar",
  "jar",
  "war",
  "class",
  "exe",
  "dll",
  "so",
  "dylib",
  "a",
  "o",
  "obj",
  "bin",
  "dat",
  "db",
  "sqlite",
  "wasm",
  "node",
  "mp3",
  "mp4",
  "mov",
  "avi",
  "mkv",
  "wav",
  "flac",
  "ogg",
  "webm",
  "m4a",
  "ttf",
  "otf",
  "woff",
  "woff2",
  "eot",
  "pyc",
  "dmg",
  "iso",
  "heic"
]);
function extOf(name2) {
  const base = name2.split(/[\\/]/).pop() ?? name2;
  const dot = base.lastIndexOf(".");
  return dot > 0 ? base.slice(dot + 1).toLowerCase() : "";
}
function holdBack(name2, size2) {
  if (BINARY_EXT.has(extOf(name2))) return "binary";
  if (typeof size2 === "number" && size2 > OPEN_HERE_MAX_BYTES) return "tooBig";
  if (typeof size2 === "number" && size2 > BIG_FILE_BYTES) return "big";
  return null;
}
function sizeWords(bytes) {
  if (bytes < 1024) return `${bytes} bytes`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
function useCloudFiles(opts) {
  const { root: root2, cloud, buffersRef, setBuffers, openRels } = opts;
  const rootRef = reactExports.useRef(root2);
  rootRef.current = root2;
  const cloudRef = reactExports.useRef(cloud);
  cloudRef.current = cloud;
  const whoRef = reactExports.useRef(opts.whoChanges);
  whoRef.current = opts.whoChanges;
  const sentRef = reactExports.useRef(opts.onSent);
  sentRef.current = opts.onSent;
  const inFlight = reactExports.useRef(/* @__PURE__ */ new Set());
  const again = reactExports.useRef(/* @__PURE__ */ new Set());
  const timers = reactExports.useRef(/* @__PURE__ */ new Map());
  const patch2 = reactExports.useCallback((rel, f) => {
    setBuffers((p) => p[rel] ? { ...p, [rel]: f(p[rel]) } : p);
  }, [setBuffers]);
  const send = reactExports.useCallback(async (rel) => {
    const r = rootRef.current;
    if (!r || !cloudRef.current) return false;
    const first2 = buffersRef.current[rel];
    if (!first2 || first2.status !== "ready") return true;
    if (first2.parts) return false;
    if (inFlight.current.has(rel)) {
      again.current.add(rel);
      return false;
    }
    inFlight.current.add(rel);
    try {
      const now = await window.cth.readFile(r, rel);
      if (rootRef.current !== r) return false;
      if (!now.ok) {
        const away = isUnreachable(now.error);
        patch2(rel, (b) => ({ ...b, unsent: away || b.unsent, saveState: away ? "idle" : "error", error: away ? b.error : now.error }));
        return false;
      }
      const cur = buffersRef.current[rel];
      if (!cur || cur.status !== "ready" || cur.parts) return false;
      const step = cloudStep(cur.original, cur.content, now.content);
      const otherChanged = !sameText(now.content, cur.original);
      if (step.kind === "same") {
        patch2(rel, (b) => ({ ...b, original: cur.content, unsent: false, saveState: "idle", error: void 0 }));
        return true;
      }
      if (step.kind === "take") {
        patch2(rel, (b) => b.content !== cur.content ? b : { ...b, content: step.text, original: step.text, unsent: false, error: void 0 });
        return true;
      }
      if (step.kind === "pick") {
        patch2(rel, (b) => b.content !== cur.content ? b : {
          ...b,
          parts: step.parts,
          picks: Array.from({ length: partsToPick(step.parts) }, () => null),
          theirs: now.content,
          also: whoRef.current(rel) ?? "",
          unsent: false,
          saveState: "idle"
        });
        return false;
      }
      patch2(rel, (b) => ({ ...b, saveState: "saving" }));
      const w = await window.cth.writeFile(r, rel, step.text);
      if (rootRef.current !== r) return false;
      if (!w.ok) {
        const away = isUnreachable(w.error);
        patch2(rel, (b) => ({ ...b, saveState: away ? "idle" : "error", unsent: away || b.unsent, error: away ? b.error : w.error }));
        return false;
      }
      patch2(rel, (b) => {
        const typedSince = b.content !== cur.content;
        let content2 = b.content;
        let original = step.text;
        if (step.merged) {
          if (!typedSince) content2 = step.text;
          else {
            const m = merge3(cur.content, b.content, step.text);
            if (m.ok) content2 = m.text;
            else original = cur.original;
          }
        }
        if (sameText(content2, original)) original = content2;
        return {
          ...b,
          content: content2,
          original,
          saveState: "saved",
          savedAt: Date.now(),
          unsent: false,
          error: void 0,
          also: otherChanged ? whoRef.current(rel) ?? "" : null
        };
      });
      sentRef.current?.();
      return true;
    } finally {
      inFlight.current.delete(rel);
      if (again.current.delete(rel)) window.setTimeout(() => {
        void send(rel);
      }, 0);
    }
  }, [buffersRef, patch2]);
  const typed = reactExports.useCallback((rel) => {
    if (!cloudRef.current) return;
    const t = timers.current.get(rel);
    if (t) window.clearTimeout(t);
    timers.current.set(rel, window.setTimeout(() => {
      timers.current.delete(rel);
      void send(rel);
    }, SEND_AFTER_MS));
  }, [send]);
  const pick = reactExports.useCallback((rel, index2, which) => {
    patch2(rel, (b) => {
      if (!b.parts || !b.picks || b.theirs === void 0) return b;
      const picks = b.picks.map((p, i) => i === index2 ? which : p);
      const text2 = resolveParts(b.parts, picks, eolOf(b.theirs));
      if (text2 === null) return { ...b, picks };
      return { ...b, content: text2, original: b.theirs, parts: void 0, picks: void 0, theirs: void 0 };
    });
    typed(rel);
  }, [patch2, typed]);
  reactExports.useEffect(() => {
    if (!cloud) return;
    const id = window.setInterval(() => {
      for (const [rel, b] of Object.entries(buffersRef.current)) {
        if (b.status !== "ready" || b.parts || timers.current.has(rel) || inFlight.current.has(rel)) continue;
        if (b.unsent || b.content !== b.original && b.saveState !== "error" && b.saveState !== "saving") void send(rel);
      }
    }, RETRY_MS);
    return () => window.clearInterval(id);
  }, [cloud, buffersRef, send]);
  const folderKey = cloud && root2 ? foldersToWatch(root2, openRels).join("\n") : "";
  const lastAsked = reactExports.useRef("");
  reactExports.useEffect(() => {
    if (folderKey === lastAsked.current) return;
    lastAsked.current = folderKey;
    void window.cth.ideCloudWatch?.(folderKey ? folderKey.split("\n") : [])?.catch(() => void 0);
  }, [folderKey]);
  reactExports.useEffect(() => () => {
    if (lastAsked.current) void window.cth.ideCloudWatch?.([])?.catch(() => void 0);
    for (const t of timers.current.values()) window.clearTimeout(t);
  }, []);
  reactExports.useEffect(() => {
    if (!cloud || !root2) return;
    const prefix = `${root2.replace(/\/+$/, "")}/`;
    const live = /* @__PURE__ */ new Map();
    const off = window.cth.onIdeCloudChanged?.((p) => {
      if (typeof p !== "string" || !p.startsWith(prefix)) return;
      const rel = p.slice(prefix.length);
      const b = buffersRef.current[rel];
      if (!b || b.status !== "ready" || b.parts || b.content !== b.original) return;
      const t = live.get(rel);
      if (t) window.clearTimeout(t);
      live.set(rel, window.setTimeout(() => {
        live.delete(rel);
        void send(rel);
      }, 250));
    });
    return () => {
      off?.();
      for (const t of live.values()) window.clearTimeout(t);
    };
  }, [cloud, root2, buffersRef, send]);
  return { send, typed, pick };
}
const LINE$1 = "1px solid var(--cth-ink-300)";
const chip = {
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
  flexShrink: 0,
  padding: "0 6px",
  height: 18,
  borderRadius: 5,
  fontFamily: "var(--cth-font-ui)",
  fontSize: 10.5,
  fontWeight: 500,
  lineHeight: "18px",
  whiteSpace: "nowrap",
  border: LINE$1
};
const btn = {
  height: 24,
  padding: "0 9px",
  borderRadius: 6,
  border: LINE$1,
  background: "var(--cth-cream-50)",
  color: "var(--cth-ink-900)",
  font: "inherit",
  fontSize: 12,
  fontWeight: 500,
  cursor: "pointer",
  whiteSpace: "nowrap"
};
const lineBox = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  flexWrap: "wrap",
  padding: "6px 12px",
  borderBottom: LINE$1,
  fontSize: 12.5,
  color: "var(--cth-ink-900)",
  background: "var(--cth-cream-50)"
};
const hhmm = (at) => {
  const d = new Date(at);
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};
function CloudChip({ office, buf, dirty }) {
  const { t } = useTranslation();
  const n = buf.picks ? buf.picks.filter((p) => !p).length : 0;
  if (buf.parts) return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-cloud-chip": "pick", style: { ...chip, background: "var(--cth-lemon-light)" }, children: t("projectIde.cloudToPick", { count: n }) });
  if (buf.unsent) return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-cloud-chip": "unsent", style: { ...chip, background: "var(--cth-lemon-light)" }, children: t("projectIde.cloudNotSent") });
  if (buf.saveState === "saving") return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-cloud-chip": "saving", style: { ...chip, background: "var(--cth-sky-light)" }, children: t("projectIde.cloudSaving", { office }) });
  if (buf.saveState === "error") return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-cloud-chip": "error", title: buf.error, style: { ...chip, background: "var(--cth-coral-light)" }, children: t("projectIde.cloudNotSaved") });
  if (dirty) return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-cloud-chip": "dirty", style: { ...chip, background: "var(--cth-lemon-light)" }, children: t("projectIde.cloudNotSaved") });
  if (buf.savedAt) return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-cloud-chip": "saved", style: { ...chip, background: "var(--cth-cream-200)", color: "var(--cth-ink-700)" }, children: t("projectIde.cloudSaved", { office, time: hhmm(buf.savedAt) }) });
  return null;
}
function CloudLines({ office, reach, awaySince, also, unsent, waking, onWake, onRetry }) {
  const { t } = useTranslation();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    reach === "asleep" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-cloud-line": "asleep", style: lineBox, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1, minWidth: 0 }, children: t("projectIde.cloudAsleep", { office }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "data-cloud-wake": true, disabled: waking, onClick: onWake, style: btn, children: waking ? t("projectIde.cloudWaking") : t("projectIde.cloudWake") })
    ] }) : reach === "away" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-cloud-line": "away", style: { ...lineBox, color: "var(--cth-status-waiting)" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1, minWidth: 0 }, children: t("projectIde.cloudAway", { office, time: hhmm(awaySince ?? Date.now()) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "data-cloud-retry": true, onClick: onRetry, style: btn, children: t("projectIde.cloudTryAgain") })
    ] }) : null,
    unsent ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-cloud-line": "kept", style: lineBox, children: t("projectIde.cloudKept", { office }) }) : null,
    typeof also === "string" ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-cloud-line": "also", style: lineBox, children: also ? t("projectIde.cloudAlso", { name: also }) : t("projectIde.cloudAlsoSomeone") }) : null
  ] });
}
const code = {
  margin: 0,
  padding: "6px 8px",
  fontFamily: "var(--cth-font-mono)",
  fontSize: 12,
  lineHeight: 1.45,
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  border: LINE$1,
  borderRadius: 6,
  background: "var(--cth-cream-50)",
  minHeight: 22
};
function PickParts({ parts, picks, who, onPick }) {
  const { t } = useTranslation();
  let n = -1;
  const theirs = who ? t("projectIde.cloudTheirs", { name: who }) : t("projectIde.cloudTheirsSomeone");
  const useTheirs = who ? t("projectIde.cloudUseTheirs", { name: who }) : t("projectIde.cloudUseTheirsSomeone");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-cloud-pick": true, style: { flex: 1, minHeight: 0, overflow: "auto", padding: 12, display: "flex", flexDirection: "column", gap: 10 }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0, fontSize: 12.5, color: "var(--cth-ink-700)" }, children: t("projectIde.cloudPickHelp") }),
    parts.map((p, i) => {
      if (p.kind === "same") {
        return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 11.5, color: "var(--cth-ink-500)" }, children: t("projectIde.cloudSameLines", { count: p.lines.length }) }, i);
      }
      const at = ++n;
      const picked = picks[at] ?? null;
      const side = (label, lines, which, action) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minWidth: 220, display: "flex", flexDirection: "column", gap: 6, padding: 8, borderRadius: 7, border: picked === which ? "1px solid var(--cth-ink-900)" : LINE$1 }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 12, fontWeight: 600, flex: 1 }, children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "data-cloud-use": which, "aria-pressed": picked === which, onClick: () => onPick(at, which), style: btn, children: action })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { style: code, children: lines.join("\n") })
      ] });
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-cloud-part": at, style: { display: "flex", gap: 10, flexWrap: "wrap" }, children: [
        side(t("projectIde.cloudYours"), p.mine, "mine", t("projectIde.cloudUseYours")),
        side(theirs, p.theirs, "theirs", useTheirs)
      ] }, i);
    })
  ] });
}
function HeldFile({ rel, size: size2, reason, onOpen, onSaveCopy }) {
  const { t } = useTranslation();
  const name2 = rel.split("/").pop() ?? rel;
  const type = extOf(name2).toUpperCase() || t("projectIde.cloudNoType");
  const sz = size2 === null ? t("projectIde.unknown") : sizeWords(size2);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-cloud-held": reason, style: { flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, padding: 16, textAlign: "center" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 14, fontWeight: 600 }, children: name2 }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 6 }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: chip, children: sz }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: chip, children: type })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { margin: 0, maxWidth: 420, fontSize: 12.5, color: "var(--cth-ink-700)" }, children: reason === "big" ? t("projectIde.cloudHeldBig") : reason === "tooBig" ? t("projectIde.cloudHeldTooBig") : t("projectIde.cloudHeldBinary") }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", gap: 8 }, children: [
      onOpen ? /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "data-cloud-open": true, onClick: onOpen, style: btn, children: t("projectIde.cloudOpenHere") }) : null,
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "data-cloud-copy": true, onClick: onSaveCopy, style: btn, children: t("projectIde.cloudSaveCopy") })
    ] })
  ] });
}
const LS_MD_VIEW = "cth.ide.mdView";
const LS_MD_OUTLINE = "cth.ide.mdOutline";
const LS_SIDE_WIDTH = "cth.ide.sideWidth";
const LS_RECENT = "cth.ide.recent::";
const RECENT_MAX = 8;
const isMarkdown = (rel) => /\.(md|markdown)$/i.test(rel);
function defaultMdView() {
  try {
    const v2 = window.localStorage.getItem(LS_MD_VIEW);
    if (v2 === "code" || v2 === "split" || v2 === "preview") return v2;
  } catch {
  }
  return "preview";
}
function defaultOutlineOn() {
  try {
    return window.localStorage.getItem(LS_MD_OUTLINE) !== "0";
  } catch {
    return true;
  }
}
function readRecent(root2) {
  if (looksLikeCloudPath(root2)) return [];
  try {
    const raw = window.localStorage.getItem(LS_RECENT + root2);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr.filter((x) => typeof x === "string").slice(0, RECENT_MAX) : [];
  } catch {
    return [];
  }
}
function writeRecent(root2, list2) {
  if (looksLikeCloudPath(root2)) return;
  try {
    window.localStorage.setItem(LS_RECENT + root2, JSON.stringify(list2.slice(0, RECENT_MAX)));
  } catch {
  }
}
const tabKey = (mode, rel) => `${mode}::${rel}`;
const basename = (rel) => rel.split("/").pop() || rel;
let homeSerial = 0;
const newHomeTab = () => ({ key: `home::${++homeSerial}`, rel: "", mode: "home" });
const editTab = (rel) => ({ key: tabKey("edit", rel), rel, mode: "edit" });
function pickIdeTarget() {
  const s = useStore.getState();
  if (s.ideProjectRoot) return { agent: null, root: s.ideProjectRoot, inferred: false, project: s.ideProjectRoot };
  const byId = (id) => id ? s.agents.find((a) => a.id === id) ?? null : null;
  const named = byId(s.ideAgentId);
  if (named?.cwd) return { agent: named, root: named.cwd, inferred: false, project: null };
  const guess = byId(s.selectedId) ?? s.agents.find((a) => a.isGod) ?? s.agents[0] ?? null;
  if (guess?.cwd) return { agent: guess, root: guess.cwd, inferred: true, project: null };
  return { agent: null, root: null, inferred: false, project: null };
}
function targetForHandoff(h2) {
  if (!h2?.root) return null;
  const agents = useStore.getState().agents;
  const agent = agents.find((a) => a.id === h2.agentId && a.cwd === h2.root) ?? agents.find((a) => a.cwd === h2.root) ?? null;
  return { agent, root: h2.root, inferred: false, project: h2.project ?? null };
}
const HOVER = "var(--cth-surface-active, var(--cth-cream-200))";
const LINE = "1px solid var(--cth-ink-300)";
const RADIUS = "var(--cth-radius-md, 7px)";
const iconBtn = {
  width: 26,
  height: 26,
  borderRadius: 6,
  border: "none",
  background: "transparent",
  padding: 0,
  display: "inline-grid",
  placeItems: "center",
  color: "var(--cth-ink-500)",
  cursor: "pointer",
  flexShrink: 0
};
const smallBtn = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  height: 26,
  padding: "0 9px",
  borderRadius: RADIUS,
  border: LINE,
  background: "var(--cth-cream-50)",
  color: "var(--cth-ink-900)",
  font: "inherit",
  fontFamily: "var(--cth-font-ui)",
  fontSize: 12,
  fontWeight: 500,
  cursor: "pointer",
  whiteSpace: "nowrap"
};
const ghostBtn = { ...smallBtn, border: "1px solid transparent", background: "transparent", color: "var(--cth-ink-500)" };
const kbd = {
  fontFamily: "var(--cth-font-mono)",
  fontSize: 10,
  color: "var(--cth-ink-500)",
  background: "var(--cth-cream-200)",
  border: LINE,
  borderRadius: 4,
  padding: "0 4px",
  lineHeight: "15px",
  whiteSpace: "nowrap"
};
function IdePanel() {
  const { t } = useTranslation();
  const setIdeOpen = useStore((s) => s.setIdeOpen);
  const agents = useStore((s) => s.agents);
  const [handoff] = reactExports.useState(() => useStore.getState().ideHandoff);
  const handoffRef = reactExports.useRef(handoff);
  reactExports.useEffect(() => {
    if (handoff) useStore.getState().setIdeHandoff(null);
  }, [handoff]);
  const [target, setTarget] = reactExports.useState(() => targetForHandoff(handoff) ?? pickIdeTarget());
  const root2 = target.root;
  const cloud = !!root2 && looksLikeCloudPath(root2);
  const officeHome = window.cth?.harnessHomeSync?.()?.replace(/\/+$/, "");
  const brandKit = !cloud && !!officeHome && root2 === `${officeHome}/hive/projects/brandkit`;
  const cloudOffice = cloud ? parseCloudPath(root2)?.officeId ?? "" : "";
  const officeView = useProjectOffice(cloudOffice);
  const officeNameAt = officeNameKey(officeView?.input.kind);
  const officeName = officeNameAt ? t(officeNameAt) : "";
  const officeState = officeView?.input.state;
  const reach = !cloud || !officeState || officeState === "connected" ? "here" : officeState === "asleep" ? "asleep" : "away";
  const [awaySince, setAwaySince] = reactExports.useState(null);
  reactExports.useEffect(() => {
    setAwaySince(reach === "here" ? null : Date.now());
  }, [reach]);
  const [projectCards, setProjectCards] = reactExports.useState([]);
  const cardsRef = reactExports.useRef(projectCards);
  cardsRef.current = projectCards;
  const [sideTab, setSideTab] = reactExports.useState("explorer");
  const [searchFocus, setSearchFocus] = reactExports.useState(0);
  const [quickFocus, setQuickFocus] = reactExports.useState(0);
  const [homeFocus, setHomeFocus] = reactExports.useState(0);
  const [searchQuery, setSearchQuery] = reactExports.useState(void 0);
  const [reveal, setReveal] = reactExports.useState(
    () => handoff?.caret ? { rel: handoff.caret.rel, line: handoff.caret.line, col: handoff.caret.column, length: 0, nonce: 1 } : null
  );
  const [switcherOpen, setSwitcherOpen] = reactExports.useState(false);
  const [creatingIn, setCreatingIn] = reactExports.useState(null);
  const [caret, setCaret] = reactExports.useState(void 0);
  const [keysOpen, setKeysOpen] = reactExports.useState(false);
  const [outlineOn, setOutlineOn] = reactExports.useState(defaultOutlineOn);
  const [jump, setJump] = reactExports.useState(null);
  const [activeHeading, setActiveHeading] = reactExports.useState(-1);
  const [collapseNonce, setCollapseNonce] = reactExports.useState(0);
  const [refreshNonce, setRefreshNonce] = reactExports.useState(0);
  const [indexNonce, setIndexNonce] = reactExports.useState(0);
  const [tabs, setTabs] = reactExports.useState(() => tabsWithHandoff([newHomeTab()], handoff, editTab).tabs);
  const [activeKey, setActiveKey] = reactExports.useState(() => {
    const at = tabsWithHandoff([], handoff, editTab).activeRel;
    return at ? tabKey("edit", at) : null;
  });
  const [editBuffers, setEditBuffers] = reactExports.useState(() => seedBuffers(handoff));
  const [diffData, setDiffData] = reactExports.useState({});
  const [recent, setRecent] = reactExports.useState(() => root2 ? readRecent(root2) : []);
  const [isRepo, setIsRepo] = reactExports.useState(null);
  const [status2, setStatus] = reactExports.useState(null);
  const [branch, setBranch] = reactExports.useState(null);
  const [sideWidth, setSideWidth] = reactExports.useState(() => {
    try {
      const v2 = Number(window.localStorage.getItem(LS_SIDE_WIDTH));
      return v2 >= 200 && v2 <= 520 ? v2 : 260;
    } catch {
      return 260;
    }
  });
  const [gitRoot, setGitRoot] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!root2) return;
    let alive = true;
    void window.cth.gitMainRepo(root2).then((r) => {
      if (alive) setGitRoot(r ?? root2);
    });
    return () => {
      alive = false;
    };
  }, [root2]);
  const [mdViews, setMdViews] = reactExports.useState({});
  const setMdView = reactExports.useCallback((rel, v2) => {
    setMdViews((p) => ({ ...p, [rel]: v2 }));
    try {
      window.localStorage.setItem(LS_MD_VIEW, v2);
    } catch {
    }
  }, []);
  const toggleOutline = reactExports.useCallback(() => {
    setOutlineOn((v2) => {
      const next = !v2;
      try {
        window.localStorage.setItem(LS_MD_OUTLINE, next ? "1" : "0");
      } catch {
      }
      return next;
    });
  }, []);
  const tabsRef = reactExports.useRef(tabs);
  tabsRef.current = tabs;
  const activeKeyRef = reactExports.useRef(activeKey);
  activeKeyRef.current = activeKey;
  const editBuffersRef = reactExports.useRef(editBuffers);
  editBuffersRef.current = editBuffers;
  const rootRef = reactExports.useRef(root2);
  rootRef.current = root2;
  const openRels = reactExports.useMemo(() => tabs.filter((tb) => tb.mode === "edit").map((tb) => tb.rel), [tabs]);
  const cloudFiles = useCloudFiles({
    root: root2,
    cloud,
    buffersRef: editBuffersRef,
    setBuffers: setEditBuffers,
    openRels,
    // The office's paths are Linux paths, whatever this computer is.
    whoChanges: (rel) => rootRef.current ? onlyAgentIn(cardsRef.current, `${rootRef.current}/${rel}`, false) : null
  });
  const diffDataRef = reactExports.useRef(diffData);
  diffDataRef.current = diffData;
  const activeTab = reactExports.useMemo(() => tabs.find((tb) => tb.key === activeKey) ?? tabs[0] ?? null, [tabs, activeKey]);
  reactExports.useEffect(() => {
    setCaret(void 0);
    setActiveHeading(-1);
    setJump(null);
  }, [activeKey]);
  const ensureEdit = reactExports.useCallback((rel, anyway = false) => {
    if (!root2 || editBuffersRef.current[rel] && !anyway) return;
    setEditBuffers((p) => ({ ...p, [rel]: { content: "", original: "", status: "loading", saveState: "idle" } }));
    const askedUnder = root2;
    const sized = !looksLikeCloudPath(root2) || anyway ? Promise.resolve(null) : window.cth.listDir(root2, rel.includes("/") ? rel.slice(0, rel.lastIndexOf("/")) : "").then((l2) => {
      const name2 = rel.split("/").pop() ?? rel;
      const size2 = l2.ok ? l2.entries.find((e) => e.name === name2)?.size ?? null : null;
      const reason = holdBack(rel, size2);
      return reason ? { reason, size: size2 } : null;
    }, () => null);
    void sized.then((held) => {
      if (!held) return window.cth.readFile(askedUnder, rel);
      if (readStillWanted(askedUnder, rootRef.current)) setEditBuffers((p) => ({ ...p, [rel]: { content: "", original: "", status: "held", held, saveState: "idle" } }));
      return null;
    }).then((res) => {
      if (!res) return;
      if (!readStillWanted(askedUnder, rootRef.current)) return;
      setEditBuffers((p) => ({
        ...p,
        [rel]: res.ok ? { content: res.content, original: res.content, status: "ready", saveState: "idle" } : { content: "", original: "", status: "error", error: res.error, saveState: "idle" }
      }));
    });
  }, [root2]);
  const ensureDiff = reactExports.useCallback((rel, force = false) => {
    if (!root2) return;
    const cur = diffDataRef.current[rel];
    if (!force && cur && cur.status !== "error") return;
    setDiffData((p) => ({ ...p, [rel]: { status: "loading", head: "", working: "" } }));
    window.cth.gitDiff(root2, rel).then((res) => {
      if (!("ok" in res) || res.ok !== true) {
        const error = "error" in res && typeof res.error === "string" ? res.error : "diff failed";
        setDiffData((p) => ({ ...p, [rel]: { status: "error", head: "", working: "", error } }));
        return;
      }
      setDiffData((p) => ({
        ...p,
        [rel]: res.isBinary ? { status: "binary", head: "", working: "" } : { status: "ready", head: res.head, working: res.working }
      }));
    });
  }, [root2]);
  const openTab = reactExports.useCallback((mode, rel, extra) => {
    const key = extra?.key ?? tabKey(mode, rel);
    setTabs((prev) => {
      if (prev.some((tb) => tb.key === key)) return prev;
      const at = prev.findIndex((tb) => tb.key === activeKeyRef.current);
      const next = [...prev];
      next.splice(at === -1 ? prev.length : at + 1, 0, { key, rel, mode, ...extra });
      return next;
    });
    setActiveKey(key);
  }, []);
  const touchRecent = reactExports.useCallback((rel) => {
    if (!root2) return;
    setRecent((prev) => {
      const next = [rel, ...prev.filter((r) => r !== rel)].slice(0, RECENT_MAX);
      writeRecent(root2, next);
      return next;
    });
  }, [root2]);
  const openSource = reactExports.useCallback((rel) => {
    ensureEdit(rel);
    openTab("edit", rel);
    touchRecent(rel);
  }, [ensureEdit, openTab, touchRecent]);
  const openEdit = reactExports.useCallback((rel) => {
    if (isImagePath(rel)) {
      openTab("image", rel);
      touchRecent(rel);
      return;
    }
    openSource(rel);
  }, [openSource, openTab, touchRecent]);
  const openRevDiff = reactExports.useCallback((revA, revB, rel, revLabel) => {
    const repo = gitRoot ?? root2;
    if (!repo) return;
    const key = `rev::${revA}::${revB}::${rel}`;
    openTab("revdiff", rel, { key, revA, revB, revLabel });
    if (diffDataRef.current[key] && diffDataRef.current[key].status !== "error") return;
    setDiffData((p) => ({ ...p, [key]: { status: "loading", head: "", working: "" } }));
    void Promise.all([
      window.cth.gitShowFile(repo, revA, rel),
      window.cth.gitShowFile(repo, revB, rel)
    ]).then(([a, b]) => {
      if (!a.ok || !b.ok) {
        const error = !a.ok ? a.error : !b.ok ? b.error : "diff failed";
        setDiffData((p) => ({ ...p, [key]: { status: "error", head: "", working: "", error } }));
        return;
      }
      if (a.isBinary || b.isBinary) {
        setDiffData((p) => ({ ...p, [key]: { status: "binary", head: "", working: "" } }));
        return;
      }
      setDiffData((p) => ({ ...p, [key]: { status: "ready", head: a.content, working: b.content } }));
    });
  }, [gitRoot, root2, openTab]);
  const openCompare = reactExports.useCallback((o) => {
    const key = `base::${o.cwd}::${o.rev}::${o.rel}`;
    openTab("revdiff", o.rel, { key, revA: o.rev, revB: "", revLabel: o.label, cwd: o.cwd });
    if (diffDataRef.current[key] && diffDataRef.current[key].status !== "error") return;
    setDiffData((p) => ({ ...p, [key]: { status: "loading", head: "", working: "" } }));
    void Promise.all([window.cth.gitShowFile(o.cwd, o.rev, o.rel), window.cth.readFile(o.cwd, o.rel)]).then(([a, b]) => {
      if (!a.ok) {
        setDiffData((p) => ({ ...p, [key]: { status: "error", head: "", working: "", error: a.error } }));
        return;
      }
      if (a.isBinary) {
        setDiffData((p) => ({ ...p, [key]: { status: "binary", head: "", working: "" } }));
        return;
      }
      if (!b.ok && !a.exists) {
        setDiffData((p) => ({ ...p, [key]: { status: "error", head: "", working: "", error: b.error } }));
        return;
      }
      setDiffData((p) => ({ ...p, [key]: { status: "ready", head: a.exists ? a.content : "", working: b.ok ? b.content : "" } }));
    }, (e) => setDiffData((p) => ({ ...p, [key]: { status: "error", head: "", working: "", error: String(e) } })));
  }, [openTab]);
  const restoreSession = reactExports.useCallback((session) => {
    const merged = tabsWithHandoff(session.tabs.map((tb) => ({ key: tabKey(tb.mode, tb.rel), rel: tb.rel, mode: tb.mode })), handoffRef.current, editTab);
    handoffRef.current = null;
    const restored = merged.tabs;
    setTabs(restored);
    setActiveKey(merged.activeRel ? tabKey("edit", merged.activeRel) : session.active >= 0 ? restored[session.active].key : restored[0].key);
    setSideTab(session.sideTab);
    setMdViews(session.mdViews);
    for (const tb of restored) {
      if (tb.mode === "edit") ensureEdit(tb.rel);
      else if (tb.mode === "diff") ensureDiff(tb.rel);
    }
  }, [ensureEdit, ensureDiff]);
  useIdeSession(root2, { tabs, activeKey, sideTab, mdViews }, restoreSession, cloud ? null : void 0);
  reactExports.useEffect(() => {
    if (!root2) return;
    const abs2 = useStore.getState().ideInitialFile;
    const location = useStore.getState().ideInitialLocation;
    if (!abs2) return;
    useStore.getState().setIdeInitialFile(null);
    const prefix = root2.endsWith("/") ? root2 : `${root2}/`;
    if (!abs2.startsWith(prefix)) return;
    const rel = abs2.slice(prefix.length);
    openEdit(rel);
    if (location) setReveal({ rel, line: location.line, col: location.column, length: 0, nonce: Date.now() });
    if (isMarkdown(rel)) setMdViews((p) => ({ ...p, [rel]: location ? "code" : "preview" }));
  }, [root2, openEdit]);
  const openDiff = reactExports.useCallback((rel) => {
    ensureDiff(rel, true);
    openTab("diff", rel);
  }, [ensureDiff, openTab]);
  const openHome = reactExports.useCallback(() => {
    const tb = newHomeTab();
    openTab("home", "", { key: tb.key });
    setHomeFocus((n) => n + 1);
  }, [openTab]);
  const [unsavedAsk, setUnsavedAsk] = reactExports.useState(null);
  const [unsavedSaving, setUnsavedSaving] = reactExports.useState(false);
  const [unsavedFailed, setUnsavedFailed] = reactExports.useState([]);
  const dropTab = reactExports.useCallback((key) => {
    const prev = tabsRef.current;
    const at = prev.findIndex((tb) => tb.key === key);
    if (at === -1) return;
    let remaining = prev.filter((tb) => tb.key !== key);
    if (remaining.length === 0) remaining = [newHomeTab()];
    setTabs(remaining);
    setActiveKey((curr) => curr !== key ? curr : remaining[Math.min(at, remaining.length - 1)].key);
  }, []);
  const closeTab = reactExports.useCallback((key) => {
    const prev = tabsRef.current;
    const at = prev.findIndex((tb) => tb.key === key);
    if (at === -1) return;
    if (!canCloseTab(prev[at], editBuffersRef.current, prev)) {
      setUnsavedFailed([]);
      setUnsavedAsk({ scope: "tab", key, rel: prev[at].rel });
      return;
    }
    dropTab(key);
  }, [dropTab]);
  const closeOthers = reactExports.useCallback((key) => {
    const keep = tabsRef.current.find((tb) => tb.key === key);
    if (!keep) return;
    setTabs(tabsAfterCloseOthers(tabsRef.current, key, editBuffersRef.current));
    setActiveKey(key);
  }, []);
  const closeRight = reactExports.useCallback((key) => {
    const prev = tabsRef.current;
    const at = prev.findIndex((tb) => tb.key === key);
    if (at === -1) return;
    const remaining = tabsAfterCloseRight(prev, key, editBuffersRef.current);
    setTabs(remaining);
    setActiveKey((curr) => remaining.some((tb) => tb.key === curr) ? curr : key);
  }, []);
  const duplicateTab = reactExports.useCallback((key) => {
    const src = tabsRef.current.find((tb) => tb.key === key);
    if (!src) return;
    if (src.mode === "home") {
      openHome();
      return;
    }
    const n = tabsRef.current.filter((tb) => tb.rel === src.rel && tb.mode === src.mode).length + 1;
    openTab(src.mode, src.rel, { ...src, key: `${src.key}#${n}` });
  }, [openHome, openTab]);
  const onEditChange = reactExports.useCallback((rel, value) => {
    setEditBuffers((p) => p[rel] ? { ...p, [rel]: { ...p[rel], content: value, saveState: "idle" } } : p);
    cloudFiles.typed(rel);
  }, [cloudFiles.typed]);
  const refreshStatus = reactExports.useCallback(async () => {
    if (!root2) {
      setIsRepo(false);
      return;
    }
    const repo = await window.cth.gitIsRepo(root2);
    setIsRepo(repo);
    if (!repo) {
      setStatus(null);
      setBranch(null);
      return;
    }
    const [s, b] = await Promise.all([window.cth.gitStatus(root2), window.cth.gitBranch(root2)]);
    if (!("error" in s)) setStatus(s);
    if (!("error" in b)) setBranch(b.current ?? (b.detached ? t("gitTab.detachedHead") : null));
  }, [root2, t]);
  const save = reactExports.useCallback(async (rel) => {
    if (!root2) return false;
    if (looksLikeCloudPath(root2)) return cloudFiles.send(rel);
    const buf = editBuffersRef.current[rel];
    if (!buf || buf.status !== "ready" || buf.content === buf.original) return true;
    if (buf.saveState === "saving") return false;
    setEditBuffers((p) => ({ ...p, [rel]: { ...p[rel], saveState: "saving" } }));
    const res = await window.cth.writeFile(root2, rel, buf.content);
    if (res.ok) {
      setEditBuffers((p) => ({ ...p, [rel]: { ...p[rel], original: buf.content, saveState: "saved" } }));
      setTimeout(() => setEditBuffers((p) => p[rel] ? { ...p, [rel]: { ...p[rel], saveState: "idle" } } : p), 1200);
      void refreshStatus();
      return true;
    }
    setEditBuffers((p) => ({ ...p, [rel]: { ...p[rel], saveState: "error", error: res.error } }));
    return false;
  }, [root2, refreshStatus, cloudFiles.send]);
  reactExports.useEffect(() => {
    void refreshStatus();
    const id = window.setInterval(() => {
      void refreshStatus();
    }, 4e3);
    return () => window.clearInterval(id);
  }, [refreshStatus]);
  const changedFiles = reactExports.useMemo(() => {
    if (!status2) return [];
    const map2 = /* @__PURE__ */ new Map();
    for (const e of status2.unstaged) map2.set(e.path, e.worktree);
    for (const e of status2.staged) if (!map2.has(e.path)) map2.set(e.path, e.index);
    for (const p of status2.untracked) if (!map2.has(p)) map2.set(p, "?");
    return [...map2.entries()].map(([path2, code2]) => ({ path: path2, code: code2 })).sort((a, b) => a.path.localeCompare(b.path));
  }, [status2]);
  const badges = reactExports.useMemo(() => Object.fromEntries(changedFiles.map((f) => [f.path, f.code])), [changedFiles]);
  const anyDirty = reactExports.useMemo(
    () => Object.values(editBuffers).some((b) => b.status === "ready" && b.content !== b.original),
    [editBuffers]
  );
  const anyDirtyRef = reactExports.useRef(anyDirty);
  anyDirtyRef.current = anyDirty;
  const requestClose = reactExports.useCallback(() => {
    if (!anyDirtyRef.current) setIdeOpen(false);
    else {
      setUnsavedFailed([]);
      setUnsavedAsk({ scope: "ide" });
    }
  }, [setIdeOpen]);
  const unsavedFiles = reactExports.useMemo(() => {
    if (!unsavedAsk) return [];
    if (unsavedAsk.scope === "tab") return [unsavedAsk.rel];
    return Object.entries(editBuffers).filter(([, b]) => b.status === "ready" && b.content !== b.original).map(([rel]) => rel).sort();
  }, [unsavedAsk, editBuffers]);
  const unsavedSave = reactExports.useCallback(async () => {
    const ask = unsavedAsk;
    if (!ask) return;
    setUnsavedSaving(true);
    const failed = [];
    for (const rel of unsavedFiles) if (!await save(rel)) failed.push(rel);
    setUnsavedSaving(false);
    setUnsavedFailed(failed);
    if (failed.length > 0) return;
    setUnsavedAsk(null);
    if (ask.scope === "tab") dropTab(ask.key);
    else setIdeOpen(false);
  }, [unsavedAsk, unsavedFiles, save, dropTab, setIdeOpen]);
  const unsavedDiscard = reactExports.useCallback(() => {
    const ask = unsavedAsk;
    if (!ask) return;
    setUnsavedAsk(null);
    setUnsavedFailed([]);
    if (ask.scope === "ide") {
      setIdeOpen(false);
      return;
    }
    editBuffersRef.current = discardChanges(editBuffersRef.current, ask.rel);
    setEditBuffers((p) => discardChanges(p, ask.rel));
    dropTab(ask.key);
  }, [unsavedAsk, dropTab, setIdeOpen]);
  reactExports.useEffect(() => {
    for (const rel of orphanDirtyRels(tabs, editBuffers)) openTab("edit", rel);
  }, [tabs, editBuffers, openTab]);
  const saveCloudCopy = reactExports.useCallback((rel) => {
    const c = root2 ? parseCloudPath(root2) : null;
    if (c) void window.cth.cloudOpenProjectFile(c.officeId, c.path, rel, "reveal").catch(() => void 0);
  }, [root2]);
  const discardTab = reactExports.useCallback((key) => {
    const tb = tabsRef.current.find((x) => x.key === key);
    if (tb && tb.mode === "edit") setEditBuffers((p) => discardChanges(p, tb.rel));
  }, []);
  const unsaved2 = reactExports.useMemo(() => dirtyCount(editBuffers), [editBuffers]);
  reactExports.useEffect(() => {
    window.cth.ideDirty?.(unsaved2, cloud ? officeName : null);
    setIdeUnsaved(unsaved2);
  }, [unsaved2, cloud, officeName]);
  reactExports.useEffect(() => () => {
    window.cth.ideDirty?.(0);
    setIdeUnsaved(0);
  }, []);
  const workspaces = reactExports.useMemo(() => {
    const seen = /* @__PURE__ */ new Set();
    const out = [];
    for (const a of agents) {
      if (!a.cwd || seen.has(a.cwd)) continue;
      seen.add(a.cwd);
      out.push({ agent: a, cwd: a.cwd });
    }
    return out;
  }, [agents]);
  const switchTo = reactExports.useCallback((next) => {
    setSwitcherOpen(false);
    if (anyDirtyRef.current || next.cwd === root2 && (next.project ?? null) === targetRef.current.project) return;
    handoffRef.current = null;
    setTabs([newHomeTab()]);
    setActiveKey(null);
    setEditBuffers({});
    setDiffData({});
    setStatus(null);
    setBranch(null);
    setIsRepo(null);
    setGitRoot(null);
    setReveal(null);
    setSideTab("explorer");
    setSearchQuery(void 0);
    setCreatingIn(null);
    setCaret(void 0);
    setJump(null);
    setActiveHeading(-1);
    setRecent(readRecent(next.cwd));
    setTarget({ agent: next.agent, root: next.cwd, inferred: false, project: next.project ?? null });
  }, [root2]);
  const [notice, setNotice] = reactExports.useState(null);
  const activeTabRef = reactExports.useRef(activeTab);
  activeTabRef.current = activeTab;
  const caretRef = reactExports.useRef(caret);
  caretRef.current = caret;
  const targetRef = reactExports.useRef(target);
  targetRef.current = target;
  const ideOpenNonce = useStore((s) => s.ideOpenNonce);
  const mountNonce = reactExports.useRef(ideOpenNonce);
  reactExports.useEffect(() => {
    if (ideOpenNonce === mountNonce.current) return;
    const s = useStore.getState();
    if (s.ideProjectRoot) {
      const project = s.ideProjectRoot;
      if (root2 === project && targetRef.current.project === project) {
        const plan2 = planIdeOpen({ root: root2, anyDirty: false, agents: [], req: { path: s.ideInitialFile, agentId: null } });
        const location2 = s.ideInitialLocation;
        s.setIdeInitialFile(null);
        if (plan2.kind !== "open") return;
        setNotice(null);
        openEdit(plan2.rel);
        if (location2) setReveal({ rel: plan2.rel, line: location2.line, col: location2.column, length: 0, nonce: Date.now() });
        if (isMarkdown(plan2.rel)) setMdViews((p) => ({ ...p, [plan2.rel]: location2 ? "code" : "preview" }));
        return;
      }
      if (anyDirtyRef.current) {
        s.setIdeInitialFile(null);
        setNotice(t("projectIde.openBlocked", { name: basename(project) }));
        return;
      }
      setNotice(null);
      switchTo({ agent: null, cwd: project, project });
      return;
    }
    const plan = planIdeOpen({ root: root2, anyDirty: anyDirtyRef.current, agents: s.agents, req: { path: s.ideInitialFile, agentId: s.ideAgentId } });
    if (plan.kind === "switch") {
      const agent = s.agents.find((a) => a.id === plan.agent.id);
      if (agent) {
        setNotice(null);
        switchTo({ agent, cwd: plan.cwd });
      }
      return;
    }
    const location = s.ideInitialLocation;
    s.setIdeInitialFile(null);
    if (plan.kind === "open") {
      setNotice(null);
      openEdit(plan.rel);
      if (location) setReveal({ rel: plan.rel, line: location.line, col: location.column, length: 0, nonce: Date.now() });
      if (isMarkdown(plan.rel)) setMdViews((p) => ({ ...p, [plan.rel]: location ? "code" : "preview" }));
    } else if (plan.kind === "blocked") {
      setNotice(t("idePanel.openBlocked", { name: plan.name, file: plan.file ?? "" }));
    }
  }, [ideOpenNonce]);
  const handoffNow = reactExports.useCallback(() => buildHandoff({
    agentId: targetRef.current.agent?.id ?? null,
    root: rootRef.current,
    buffers: editBuffersRef.current,
    active: activeTabRef.current ? { mode: activeTabRef.current.mode, rel: activeTabRef.current.rel } : null,
    caret: caretRef.current,
    project: targetRef.current.project
  }), []);
  reactExports.useEffect(() => {
    if (!IS_IDE_WINDOW || !window.cth.ideSaveDetachedHandoff) return;
    const remember = () => window.cth.ideSaveDetachedHandoff(handoffNow());
    window.addEventListener("pagehide", remember);
    return () => window.removeEventListener("pagehide", remember);
  }, [handoffNow]);
  const detach = reactExports.useCallback(async () => {
    setNotice(null);
    window.cth.ideAgents?.(ideAgentsOf(useStore.getState().agents).list);
    const r = await window.cth.ideDetach(handoffNow()).catch(() => ({ ok: false, reason: "ipc" }));
    if (!r.ok) {
      if (r.reason !== "already") setNotice(t("idePanel.detachFailed"));
      return;
    }
    const s = useStore.getState();
    s.setIdeDetached(true);
    s.setIdeOpen(false);
  }, [handoffNow, t]);
  const attach = reactExports.useCallback(async () => {
    setNotice(null);
    const r = await window.cth.ideAttach(handoffNow()).catch(() => ({ ok: false }));
    if (!r.ok) setNotice(t("idePanel.attachFailed"));
  }, [handoffNow, t]);
  const attachRef = reactExports.useRef(attach);
  attachRef.current = attach;
  reactExports.useEffect(() => IS_IDE_WINDOW ? window.cth.onIdeCollect(() => {
    void attachRef.current();
  }) : void 0, []);
  const openHit = reactExports.useCallback((rel, line, col, length) => {
    openEdit(rel);
    setReveal({ rel, line, col, length, nonce: Date.now() });
  }, [openEdit]);
  const showAllInSearch = reactExports.useCallback((query) => {
    setSearchQuery(query);
    setSideTab("search");
    setSearchFocus((n) => n + 1);
  }, []);
  const fileOps = reactExports.useMemo(() => {
    if (!root2) return void 0;
    const at = (parent, name2) => parent ? `${parent}/${name2}` : name2;
    const err = (r) => {
      if (!r.ok) return r.error;
      setIndexNonce((n) => n + 1);
      return null;
    };
    return {
      newFile: async (parent, name2) => err(await window.cth.createFile(root2, at(parent, name2))),
      newFolder: async (parent, name2) => err(await window.cth.makeDir(root2, at(parent, name2))),
      rename: async (rel, nextName) => {
        const i = rel.lastIndexOf("/");
        return err(await window.cth.renamePath(root2, rel, at(i === -1 ? "" : rel.slice(0, i), nextName)));
      },
      remove: async (rel) => {
        const r = await window.cth.trashPath(root2, rel);
        if (!r.ok) return r.error;
        setIndexNonce((n) => n + 1);
        editBuffersRef.current = buffersAfterTrash(editBuffersRef.current, rel);
        setEditBuffers((p) => buffersAfterTrash(p, rel));
        for (const tab2 of tabsRef.current) {
          if (tab2.mode !== "home" && (tab2.rel === rel || tab2.rel.startsWith(`${rel}/`))) closeTab(tab2.key);
        }
        return null;
      }
    };
  }, [root2, closeTab]);
  const defaultNewFolder = reactExports.useCallback(() => {
    const tb = tabsRef.current.find((x) => x.key === activeKeyRef.current);
    return tb && tb.mode !== "home" ? parentOfRel(tb.rel) : "";
  }, []);
  const startNewFile = reactExports.useCallback(() => setCreatingIn((cur) => cur === null ? defaultNewFolder() : cur), [defaultNewFolder]);
  const onCreated = reactExports.useCallback((rel) => {
    setCreatingIn(null);
    openEdit(rel);
    setReveal({ rel, line: 1, col: 1, length: 0, nonce: Date.now() });
    setRefreshNonce((n) => n + 1);
    setIndexNonce((n) => n + 1);
  }, [openEdit]);
  const copyAbs = reactExports.useCallback((rel) => {
    if (root2) navigator.clipboard.writeText(rel ? `${root2}/${rel}` : root2).catch(() => {
    });
  }, [root2]);
  const revealTab = reactExports.useCallback((key) => {
    setActiveKey(key);
    setSideTab("explorer");
  }, []);
  const panelRef = reactExports.useRef(null);
  reactExports.useEffect(() => takeFocusForPanel(panelRef.current, document), []);
  const findEditorRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    const onKey = (e) => {
      if (routeFindKey(e, {
        editor: () => {
          const ed = findEditorRef.current;
          return ed && ed.getDomNode()?.isConnected ? ed : null;
        },
        inIde: () => {
          const a = document.activeElement;
          return !a || a === document.body || !!panelRef.current?.contains(a);
        },
        covered: () => coveredAboveIde(document, window),
        mac: IS_MAC_PLATFORM
      })) {
        e.preventDefault();
        return;
      }
      const mod = e.metaKey || e.ctrlKey;
      if (mod && (e.key === "s" || e.key === "S")) {
        const tb = tabsRef.current.find((x) => x.key === activeKeyRef.current);
        if (tb && tb.mode === "edit") {
          e.preventDefault();
          void save(tb.rel);
        }
        return;
      }
      if (mod && !e.shiftKey && (e.key === "n" || e.key === "N")) {
        e.preventDefault();
        startNewFile();
        return;
      }
      if (mod && !e.shiftKey && (e.key === "p" || e.key === "P")) {
        e.preventDefault();
        setQuickFocus((n) => n + 1);
        return;
      }
      if (mod && e.shiftKey && (e.key === "f" || e.key === "F")) {
        e.preventDefault();
        setSideTab("search");
        setSearchFocus((n) => n + 1);
        return;
      }
      if (e.key === "Escape") {
        if (keysOpen) {
          setKeysOpen(false);
          return;
        }
        if (unsavedAsk) {
          if (!unsavedSaving) setUnsavedAsk(null);
          return;
        }
        if (creatingIn !== null) {
          setCreatingIn(null);
          return;
        }
        if (switcherOpen) {
          setSwitcherOpen(false);
          return;
        }
        if (IS_IDE_WINDOW) return;
        requestClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [save, requestClose, startNewFile, keysOpen, creatingIn, switcherOpen, unsavedAsk, unsavedSaving]);
  const startDrag = (e) => {
    const startX = e.clientX;
    const startW = sideWidth;
    let w = startW;
    const onMove = (ev) => {
      w = Math.min(520, Math.max(200, startW + (ev.clientX - startX)));
      setSideWidth(w);
    };
    const onUp = () => {
      document.body.style.cursor = "";
      try {
        window.localStorage.setItem(LS_SIDE_WIDTH, String(w));
      } catch {
      }
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    document.body.style.cursor = "ew-resize";
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    e.preventDefault();
  };
  const activeEditRel = activeTab && (activeTab.mode === "edit" || activeTab.mode === "image") ? activeTab.rel : void 0;
  const stripItems = reactExports.useMemo(() => tabs.map((tb) => {
    const buf = editBuffers[tb.rel];
    return {
      key: tb.key,
      kind: tb.mode,
      rel: tb.rel,
      label: tb.mode === "home" ? t("ide.frame.home") : basename(tb.rel),
      dirty: tb.mode === "edit" && !!buf && buf.status === "ready" && buf.content !== buf.original,
      closeBlocked: !canCloseTab(tb, editBuffers, tabs),
      revLabel: tb.revLabel
    };
  }), [tabs, editBuffers, t]);
  const folderName2 = root2 ? basename(root2) : "";
  const homeSubtitle = root2 ? branch ? t("ide.frame.homeSubtitle", { folder: folderName2, branch, count: changedFiles.length }) : folderName2 : "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: panelRef, tabIndex: -1, "data-ide-panel": true, style: {
    outline: "none",
    // The detached window's notices stand under the panel (ide-window/EditorOfficeNotices.tsx); nothing sets the foot elsewhere.
    position: "fixed",
    inset: "0 0 var(--ide-foot, 0px) 0",
    zIndex: IDE_Z_INDEX,
    background: "var(--cth-paper-100)",
    color: "var(--cth-ink-900)",
    display: "flex",
    flexDirection: "column",
    fontFamily: "var(--cth-font-ui)",
    fontSize: 12.5,
    paddingTop: 40
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        ref: windowBarRef,
        className: "cth-titlebar-drag cth-window-bar",
        "data-ide-top": true,
        style: {
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 40,
          background: "var(--cth-cream-50)",
          borderBottom: LINE,
          display: "flex",
          alignItems: "center",
          gap: 10,
          paddingLeft: 10,
          paddingRight: 10,
          userSelect: "none"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { position: "relative", minWidth: 0 }, className: "cth-titlebar-nodrag", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => {
                  if (workspaces.length > 1 && !anyDirty) setSwitcherOpen((v2) => !v2);
                },
                "aria-haspopup": workspaces.length > 1 ? "menu" : void 0,
                "aria-expanded": switcherOpen,
                title: target.inferred && target.agent ? t("idePanel.workspaceInferred", { name: target.agent.name }) : anyDirty && workspaces.length > 1 ? t("idePanel.switchBlocked") : workspaces.length > 1 ? t("idePanel.switchWorkspace") : root2 ?? "",
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  height: 28,
                  padding: "0 8px 0 4px",
                  borderRadius: RADIUS,
                  border: "none",
                  background: switcherOpen ? HOVER : "transparent",
                  font: "inherit",
                  color: "inherit",
                  cursor: workspaces.length > 1 && !anyDirty ? "pointer" : "default",
                  maxWidth: 320,
                  minWidth: 0,
                  textAlign: "start"
                },
                children: [
                  target.agent ? /* @__PURE__ */ jsxRuntimeExports.jsx(SpritePortrait, { character: target.agent.character, size: 22, agent: target.agent }) : /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "folder", size: 16, style: { color: "var(--cth-ink-500)" } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { minWidth: 0, display: "grid", lineHeight: 1.2 }, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: [
                      brandKit ? t("settings.nav.brandKit", "Brand Kit") : target.agent ? t("idePanel.workspace", { name: target.agent.name }) : target.project ? basename(target.project) : t("idePanel.noAgent"),
                      target.inferred ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontWeight: 400, color: "var(--cth-ink-500)" }, children: [
                        " (",
                        t("idePanel.assumed"),
                        ")"
                      ] }) : null
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontSize: 11, color: "var(--cth-ink-500)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontFamily: "var(--cth-font-mono)" }, children: root2 ? basename(root2) : t("idePanel.noWorkspace") })
                  ] }),
                  workspaces.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "chevron", size: 12, style: { color: "var(--cth-ink-500)", transform: "rotate(90deg)" } })
                ]
              }
            ),
            switcherOpen && !anyDirty && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { onClick: () => setSwitcherOpen(false), style: { position: "fixed", inset: 0, zIndex: 399 } }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { role: "menu", style: {
                position: "absolute",
                top: "100%",
                insetInlineStart: 0,
                marginTop: 4,
                zIndex: 400,
                minWidth: 280,
                maxHeight: "52vh",
                overflowY: "auto",
                padding: 6,
                background: "var(--cth-cream-50)",
                border: LINE,
                borderRadius: 10,
                boxShadow: "var(--cth-shadow-hard)",
                display: "flex",
                flexDirection: "column",
                gap: 1
              }, children: workspaces.map((w) => {
                const here = w.cwd === root2;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    role: "menuitem",
                    onClick: () => switchTo(w),
                    disabled: here,
                    title: w.cwd,
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      width: "100%",
                      padding: "5px 8px",
                      border: "none",
                      borderRadius: 6,
                      textAlign: "start",
                      font: "inherit",
                      color: "inherit",
                      cursor: here ? "default" : "pointer",
                      background: here ? HOVER : "transparent",
                      minWidth: 0
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SpritePortrait, { character: w.agent.character, size: 20, agent: w.agent }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { fontWeight: 500, whiteSpace: "nowrap" }, children: [
                        w.agent.name,
                        here ? ` · ${t("idePanel.here")}` : ""
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
                        flex: 1,
                        minWidth: 0,
                        fontSize: 11,
                        fontFamily: "var(--cth-font-mono)",
                        color: "var(--cth-ink-500)",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        direction: "rtl",
                        textAlign: "start"
                      }, children: w.cwd })
                    ]
                  },
                  w.cwd
                );
              }) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1 } }),
          root2 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "cth-titlebar-nodrag", style: { width: "min(520px, 44vw)" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            QuickOpen,
            {
              root: root2,
              indexNonce,
              focusNonce: quickFocus,
              onOpen: openEdit,
              onOpenHit: openHit,
              onNewFile: startNewFile,
              onShowAll: showAllInSearch
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1 } }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "cth-titlebar-nodrag", style: { display: "flex", alignItems: "center", gap: 2 }, children: [
            root2 && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: startNewFile, title: t("ide.keys.newFile"), style: ghostBtn, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "newFile", size: 14 }),
              t("ide.create.title")
            ] }),
            !IS_IDE_WINDOW && typeof window.cth.ideDetach === "function" && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", "data-ide-detach": true, onClick: () => {
              void detach();
            }, title: t("idePanel.detachTitle"), style: ghostBtn, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "detach", size: 14 }),
              t("idePanel.detach")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setKeysOpen((v2) => !v2), title: t("ide.keys.title"), "aria-label": t("ide.keys.title"), style: iconBtn, children: /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "keys", size: 15 }) }),
            IS_IDE_WINDOW ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", "data-ide-attach": true, onClick: () => {
              void attach();
            }, title: t("idePanel.attachTitle"), style: { ...smallBtn, height: 26 }, children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "attach", size: 14 }),
              t("idePanel.attach")
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: requestClose,
                title: t("idePanel.closeIde"),
                "aria-label": t("idePanel.closeIde"),
                style: { ...smallBtn, height: 26 },
                children: [
                  t("ide.frame.close"),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: kbd, children: "Esc" })
                ]
              }
            )
          ] })
        ]
      }
    ),
    notice && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { role: "status", "data-ide-notice": true, style: {
      position: "absolute",
      top: 48,
      left: "50%",
      transform: "translateX(-50%)",
      zIndex: 450,
      display: "flex",
      alignItems: "center",
      gap: 10,
      maxWidth: "min(640px, 90vw)",
      padding: "8px 10px 8px 14px",
      background: "var(--cth-cream-50)",
      border: LINE,
      borderRadius: RADIUS,
      boxShadow: "var(--cth-shadow-hard)",
      fontSize: 12.5,
      color: "var(--cth-ink-900)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { minWidth: 0 }, children: notice }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setNotice(null), "aria-label": t("ide.frame.close"), style: iconBtn, children: /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "x", size: 13 }) })
    ] }),
    !root2 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      padding: 24,
      textAlign: "center",
      color: "var(--cth-ink-500)"
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "folder", size: 28, style: { color: IDE_YELLOW } }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 15, fontWeight: 600, color: "var(--cth-ink-900)" }, children: t("idePanel.noWorkspace") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { fontSize: 13, maxWidth: 460, lineHeight: 1.5 }, children: t("idePanel.emptyWhy") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { style: { margin: 0, paddingInlineStart: 20, textAlign: "start", fontSize: 13, lineHeight: 1.6, color: "var(--cth-ink-700)" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("idePanel.emptyStep1") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("idePanel.emptyStep2") }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: t("idePanel.emptyStep3") })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minHeight: 0, display: "flex" }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { "data-ide-side": true, style: {
        width: sideWidth,
        flexShrink: 0,
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
        borderRight: LINE,
        background: "var(--cth-cream-50)"
      }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SidebarTabs, { current: sideTab, changedCount: changedFiles.length, onChange: (next) => {
          setSideTab(next);
          if (next === "search") setSearchFocus((n) => n + 1);
        } }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-side-pane": "explorer", className: IDE_PANE_CLASS, style: { flex: 1, minHeight: 0, display: sideTab === "explorer" ? "flex" : "none", flexDirection: "column" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            PaneHeader,
            {
              title: folderName2,
              actions: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setCreatingIn(defaultNewFolder()), title: t("ide.create.title"), "aria-label": t("ide.create.title"), style: { ...iconBtn, width: 20, height: 20 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "newFile", size: 13 }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setCollapseNonce((n) => n + 1), title: t("ide.frame.collapseAll"), "aria-label": t("ide.frame.collapseAll"), style: { ...iconBtn, width: 20, height: 20 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "collapse", size: 13 }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
                  setRefreshNonce((n) => n + 1);
                  setIndexNonce((n) => n + 1);
                }, title: t("idePanel.refresh"), "aria-label": t("idePanel.refresh"), style: { ...iconBtn, width: 20, height: 20 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "refresh", size: 13 }) })
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1, minHeight: 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            FileTree,
            {
              root: root2,
              activeRel: activeEditRel,
              onOpenFile: openEdit,
              onCopyPath: copyAbs,
              ops: fileOps,
              badges,
              collapseNonce,
              refreshNonce,
              showTimes: isRepo === false,
              dense: true
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-side-pane": "search", style: { flex: 1, minHeight: 0, display: sideTab === "search" ? "flex" : "none", flexDirection: "column" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(SearchPane, { root: root2, indexNonce, focusNonce: searchFocus, query: searchQuery, onOpen: openEdit, onOpenHit: openHit }, root2) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-side-pane": "git", className: IDE_PANE_CLASS, style: { flex: 1, minHeight: 0, display: sideTab === "git" ? "flex" : "none", flexDirection: "column" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          SourceControlPane,
          {
            root: root2,
            gitRoot,
            isRepo,
            changed: changedFiles,
            activeRel: activeTab?.mode === "diff" ? activeTab.rel : void 0,
            onOpenDiff: openDiff,
            onRefresh: () => {
              void refreshStatus();
            },
            onOpenRevDiff: openRevDiff
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { onMouseDown: startDrag, title: t("ide.frame.resize"), style: { width: 4, marginLeft: -2, cursor: "ew-resize", flexShrink: 0, zIndex: 1 } }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minWidth: 0, minHeight: 0, display: "flex", flexDirection: "column", background: "var(--cth-paper-100)" }, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          TabStrip,
          {
            tabs: stripItems,
            activeKey: activeTab?.key ?? null,
            onSelect: setActiveKey,
            onClose: closeTab,
            onCloseOthers: closeOthers,
            onCloseRight: closeRight,
            onDiscard: discardTab,
            onDuplicate: duplicateTab,
            onCopyPath: (key) => {
              const tb = tabsRef.current.find((x) => x.key === key);
              if (tb && tb.mode !== "home") copyAbs(tb.rel);
            },
            onReveal: revealTab,
            onNewHome: openHome
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minHeight: 0, position: "relative", display: "flex", flexDirection: "column" }, children: [
          activeTab?.mode === "home" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            HomeTab,
            {
              root: root2,
              indexNonce,
              title: target.agent ? t("idePanel.workspace", { name: target.agent.name }) : folderName2,
              subtitle: homeSubtitle,
              recent,
              changed: changedFiles,
              focusNonce: homeFocus,
              onOpen: openEdit,
              onOpenHit: openHit,
              onOpenDiff: openDiff,
              onNewFile: startNewFile,
              onQuickOpen: () => setQuickFocus((n) => n + 1),
              onFindInFiles: (query) => {
                if (query) setSearchQuery(query);
                setSideTab("search");
                setSearchFocus((n) => n + 1);
              }
            }
          ),
          activeTab?.mode === "image" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1, minHeight: 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            ImagePreview,
            {
              root: root2,
              rel: activeTab.rel,
              onCopyPath: () => copyAbs(activeTab.rel),
              onViewSource: isSvgPath(activeTab.rel) ? () => openSource(activeTab.rel) : void 0
            },
            activeTab.key
          ) }),
          activeTab?.mode === "edit" && (() => {
            const buf = editBuffers[activeTab.rel];
            const md = isMarkdown(activeTab.rel);
            const view = md ? mdViews[activeTab.rel] ?? defaultMdView() : "code";
            const dirty = !!buf && buf.status === "ready" && buf.content !== buf.original;
            const crumbs = /* @__PURE__ */ jsxRuntimeExports.jsx(
              CrumbBar,
              {
                root: root2,
                rel: activeTab.rel,
                onPickFolder: (folder) => setCreatingIn(folder),
                right: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  md && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { role: "radiogroup", "aria-label": t("idePanel.mdPreview"), style: { display: "inline-flex", padding: 2, gap: 1, background: "var(--cth-cream-100)", border: LINE, borderRadius: RADIUS }, children: ["code", "split", "preview"].map((v2) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        role: "radio",
                        "aria-checked": view === v2,
                        onClick: () => setMdView(activeTab.rel, v2),
                        title: v2 === "code" ? t("idePanel.mdSourceOnly") : v2 === "split" ? t("idePanel.mdSplit") : t("idePanel.mdPreview"),
                        style: {
                          height: 20,
                          padding: "0 8px",
                          border: "none",
                          borderRadius: 5,
                          font: "inherit",
                          fontSize: 11.5,
                          cursor: "pointer",
                          background: view === v2 ? "var(--cth-cream-50)" : "transparent",
                          color: view === v2 ? "var(--cth-ink-900)" : "var(--cth-ink-500)",
                          fontWeight: view === v2 ? 500 : 400,
                          boxShadow: view === v2 ? "0 1px 2px rgba(0,0,0,0.08)" : void 0
                        },
                        children: v2 === "code" ? t("idePanel.code") : v2 === "split" ? t("idePanel.split") : t("idePanel.preview")
                      },
                      v2
                    )) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: toggleOutline,
                        "aria-pressed": outlineOn,
                        title: t("ide.md.outlineToggle"),
                        "aria-label": t("ide.md.outlineToggle"),
                        style: { ...iconBtn, background: outlineOn ? HOVER : "transparent", color: outlineOn ? "var(--cth-ink-900)" : "var(--cth-ink-500)" },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "list", size: 14 })
                      }
                    )
                  ] }),
                  isImagePath(activeTab.rel) && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => openTab("image", activeTab.rel), title: t("idePanel.viewImage"), style: ghostBtn, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "fileImage", size: 13 }),
                    t("idePanel.viewImage")
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => copyAbs(activeTab.rel), title: t("idePanel.copyPath"), "aria-label": t("idePanel.copyPath"), style: iconBtn, children: /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "copy", size: 14 }) }),
                  buf && (cloud ? /* @__PURE__ */ jsxRuntimeExports.jsx(CloudChip, { office: officeName, buf, dirty }) : /* @__PURE__ */ jsxRuntimeExports.jsx(SaveChip, { dirty, saveState: buf.saveState, error: buf.error, onSave: () => void save(activeTab.rel) }))
                ] })
              }
            );
            const lines = cloud ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              CloudLines,
              {
                office: officeName,
                reach,
                awaySince,
                also: buf?.also,
                unsent: !!buf?.unsent,
                waking: officeView?.waking === true,
                onWake: () => {
                  void wakeCloudOffice(cloudOffice);
                },
                onRetry: () => {
                  void reconnectCloudOffice(cloudOffice);
                  void cloudFiles.send(activeTab.rel);
                }
              }
            ) : null;
            if (!buf || buf.status === "loading") return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              crumbs,
              lines,
              /* @__PURE__ */ jsxRuntimeExports.jsx(Centered, { children: t("ide.status.loadingFile") })
            ] });
            if (buf.status === "error") return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              crumbs,
              lines,
              /* @__PURE__ */ jsxRuntimeExports.jsx(Centered, { tone: "error", children: buf.error })
            ] });
            if (buf.status === "held" && buf.held) {
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                crumbs,
                lines,
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  HeldFile,
                  {
                    rel: activeTab.rel,
                    size: buf.held.size,
                    reason: buf.held.reason,
                    onOpen: buf.held.reason === "big" ? () => ensureEdit(activeTab.rel, true) : null,
                    onSaveCopy: () => saveCloudCopy(activeTab.rel)
                  }
                )
              ] });
            }
            if (buf.parts && buf.picks) {
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                crumbs,
                lines,
                /* @__PURE__ */ jsxRuntimeExports.jsx(PickParts, { parts: buf.parts, picks: buf.picks, who: buf.also ?? "", onPick: (i, w) => cloudFiles.pick(activeTab.rel, i, w) })
              ] });
            }
            const outline = md ? markdownOutline(buf.content) : [];
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              crumbs,
              lines,
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { flex: 1, minHeight: 0, display: "flex" }, children: [
                md && outlineOn && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  OutlinePane,
                  {
                    entries: outline,
                    source: buf.content,
                    activeIndex: view === "code" ? -1 : activeHeading,
                    onJump: (entry) => {
                      setJump({ index: entry.index, nonce: Date.now() });
                      setReveal({ rel: activeTab.rel, line: entry.line, col: 1, length: 0, nonce: Date.now() });
                    }
                  }
                ),
                view !== "preview" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1, minWidth: 0, minHeight: 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MonacoEditor,
                  {
                    path: activeTab.rel,
                    value: buf.content,
                    onChange: (v2) => onEditChange(activeTab.rel, v2),
                    onSave: () => void save(activeTab.rel),
                    onCaret: setCaret,
                    onEditor: (ed) => {
                      findEditorRef.current = ed;
                    },
                    reveal: reveal && reveal.rel === activeTab.rel ? reveal : void 0,
                    onRevealed: (nonce) => setReveal((r) => r && r.nonce === nonce ? null : r)
                  }
                ) }),
                md && view !== "code" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MarkdownBody,
                  {
                    rel: activeTab.rel,
                    root: root2,
                    source: buf.content,
                    split: view === "split",
                    outline,
                    jump,
                    onActive: setActiveHeading,
                    onOpenMarkdownLink: (link2) => {
                      openSource(link2);
                      setMdViews((p) => ({ ...p, [link2]: "preview" }));
                    }
                  }
                )
              ] })
            ] });
          })(),
          (activeTab?.mode === "diff" || activeTab?.mode === "revdiff") && (() => {
            const dataKey = activeTab.mode === "diff" ? activeTab.rel : activeTab.key;
            const d = diffData[dataKey];
            const crumbs = /* @__PURE__ */ jsxRuntimeExports.jsx(
              CrumbBar,
              {
                root: activeTab.cwd ?? root2,
                rel: activeTab.rel,
                onPickFolder: (folder) => {
                  if (!activeTab.cwd || activeTab.cwd === root2) setCreatingIn(folder);
                },
                right: /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: {
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 5,
                    height: 20,
                    padding: "0 7px",
                    borderRadius: 6,
                    fontSize: 11,
                    fontWeight: 500,
                    fontFamily: activeTab.mode === "revdiff" ? "var(--cth-font-mono)" : void 0,
                    background: activeTab.mode === "revdiff" ? "var(--cth-lilac-light)" : "var(--cth-sky-light)",
                    color: "var(--cth-ink-900)"
                  }, children: activeTab.mode === "revdiff" ? activeTab.revLabel ?? `${activeTab.revA} → ${activeTab.revB}` : `HEAD · ${t("idePanel.workingTree")}` }),
                  activeTab.mode === "diff" && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => ensureDiff(activeTab.rel, true), title: t("idePanel.refreshDiff"), "aria-label": t("idePanel.refreshDiff"), style: iconBtn, children: /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "refresh", size: 14 }) }),
                  !activeTab.cwd || activeTab.cwd === root2 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { type: "button", onClick: () => openEdit(activeTab.rel), style: ghostBtn, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "code", size: 13 }),
                    t("ide.frame.openFile")
                  ] }) : null
                ] })
              }
            );
            if (!d || d.status === "loading") return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              crumbs,
              /* @__PURE__ */ jsxRuntimeExports.jsx(Centered, { children: t("idePanel.loadingDiff") })
            ] });
            if (d.status === "error") return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              crumbs,
              /* @__PURE__ */ jsxRuntimeExports.jsx(Centered, { tone: "error", children: d.error })
            ] });
            if (d.status === "binary") return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              crumbs,
              /* @__PURE__ */ jsxRuntimeExports.jsx(Centered, { children: t("idePanel.binaryDiff") })
            ] });
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              crumbs,
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { flex: 1, minHeight: 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(MonacoDiff, { path: activeTab.rel, original: d.head, modified: d.working }) })
            ] });
          })(),
          keysOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(ShortcutSheet, { onClose: () => setKeysOpen(false) })
        ] }),
        activeTab?.mode === "edit" && editBuffers[activeTab.rel]?.status === "ready" ? (() => {
          const buf = editBuffers[activeTab.rel];
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            EditorStatusBar,
            {
              content: buf.content,
              caret,
              languageId: languageForPath(activeTab.rel),
              branch: branch ?? void 0,
              onShowKeys: () => setKeysOpen(true)
            }
          );
        })() : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ide-status": true, style: {
          height: 24,
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "0 6px 0 12px",
          borderTop: LINE,
          background: "var(--cth-cream-50)",
          fontSize: 11,
          color: "var(--cth-ink-500)",
          fontFamily: "var(--cth-font-mono)",
          fontVariantNumeric: "tabular-nums"
        }, children: [
          branch && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { display: "inline-flex", alignItems: "center", gap: 5, fontFamily: "var(--cth-font-ui)" }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "git", size: 12 }),
            branch
          ] }),
          isRepo === false && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontFamily: "var(--cth-font-ui)" }, children: t("gitTab.notARepo") }),
          changedFiles.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { fontFamily: "var(--cth-font-ui)" }, children: t("ide.frame.changedCount", { count: changedFiles.length }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { flex: 1 } }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => setKeysOpen(true), title: t("ide.keys.title"), "aria-label": t("ide.keys.title"), style: { ...iconBtn, width: 22, height: 22 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(IdeIcon, { name: "keys", size: 13 }) })
        ] })
      ] }),
      target.project && !brandKit ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        ProjectAgentsPanel,
        {
          project: target.project,
          root: root2,
          activeFileRel: activeEditRel,
          onOpenFiles: (next) => switchTo({ agent: next.agent, cwd: next.cwd, project: target.project }),
          onCompareFile: openCompare,
          onCards: setProjectCards
        }
      ) : null
    ] }),
    creatingIn !== null && root2 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      NewFileDialog,
      {
        root: root2,
        folderRel: creatingIn,
        onCreated,
        onClose: () => setCreatingIn(null)
      }
    ),
    unsavedAsk && /* @__PURE__ */ jsxRuntimeExports.jsx(
      UnsavedDialog,
      {
        scope: unsavedAsk.scope,
        files: unsavedFiles,
        saving: unsavedSaving,
        failed: unsavedFailed,
        onSave: () => {
          void unsavedSave();
        },
        onDiscard: unsavedDiscard,
        onCancel: () => {
          setUnsavedAsk(null);
          setUnsavedFailed([]);
        }
      }
    )
  ] });
}
function CrumbBar({ root: root2, rel, onPickFolder, right }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ide-crumbs": true, style: {
    height: 30,
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    gap: 2,
    padding: "0 8px 0 12px",
    borderBottom: LINE,
    background: "var(--cth-paper-100)",
    minWidth: 0
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Breadcrumb, { root: root2, rel, onPickFolder }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { marginLeft: "auto", display: "flex", alignItems: "center", gap: 4, flexShrink: 0 }, children: right })
  ] });
}
function Centered({ children, tone }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    textAlign: "center",
    fontSize: 13,
    color: tone === "error" ? "var(--cth-coral)" : "var(--cth-ink-500)"
  }, children });
}
export {
  CommitGraph as C,
  IDE_Z_INDEX as I,
  MarkdownPreview as M,
  OWN_FRAME as O,
  Icon as a,
  IdePanel as b,
  adoptAppTheme as c,
  appTheme as d,
  applyOfficeFloorTheme as e,
  coveredAboveIde as f,
  ideUnsaved as g,
  installIdeShortcut as h,
  ideChordOpens as i,
  isImagePath as j,
  onWindowBars as k,
  startWindowControls as l,
  subscribeIdeUnsaved as n,
  officeNameKey as o,
  readSurface,
  languageForPath,
  useDirectionSync as q,
  useResolvedGodName as r,
  setAppTheme as s,
  toggleAppTheme as t,
  useAppTheme as u,
  useRtl as v,
  windowBandRef as w,
  windowBarRef as x,
  windowBarsMounted as y,
  xtermTheme as z
};
