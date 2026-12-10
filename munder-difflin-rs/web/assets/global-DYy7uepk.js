import { cP as opensIde, ap as OFFICE_WINDOW, eb as useStore, cG as officeThemeCounts, d_ as useAppSkin } from "./ui-CyUfM8WT.js";
import { n as reactExports, D as DEFAULT_GOD_NAME, o as resolveGodName, t as useTranslation, j as isRtlLanguage, d as directionFor, l as jsxRuntimeExports } from "./index-ChdtDDPz.js";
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
const LazyMarkdownPreview = reactExports.lazy(() => import("./office-markdown.js"));
function MarkdownPreview(props) {
  return jsxRuntimeExports.jsx(reactExports.Suspense, {
    fallback: jsxRuntimeExports.jsx("div", {
      className: props.variant === "card" ? "cth-md-preview cth-md-card" : "cth-md-preview",
      style: { whiteSpace: "pre-wrap" },
      children: props.source
    }),
    children: jsxRuntimeExports.jsx(LazyMarkdownPreview, props)
  });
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
const LazyIdePanel = reactExports.lazy(() => import("./office-ide-panel.js"));
function IdePanel() {
  const { t } = useTranslation();
  return jsxRuntimeExports.jsx(reactExports.Suspense, {
    fallback: jsxRuntimeExports.jsx("div", {
      role: "status",
      style: { position: "fixed", inset: 0, zIndex: IDE_Z_INDEX, display: "grid", placeItems: "center", background: "var(--cth-paper-100)" },
      children: t("ide.loading", { defaultValue: "Loading IDE…" })
    }),
    children: jsxRuntimeExports.jsx(LazyIdePanel, {})
  });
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
  formatBytes,
  isSvgPath,
  setIdeUnsaved,
  takeFocusForPanel,
  useWorkspaceImage,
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
