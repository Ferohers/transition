import { n as reactExports, l as jsxRuntimeExports, t as useTranslation } from "./index-ChdtDDPz.js";
import { eb as useStore, e3 as useKitOn, ch as keycap, dD as settle, aQ as Seg, cc as isTempAgentId, ej as watchCloudOffices, ck as looksLikeCloudPath, cT as parseCloudPath, b5 as WORKING_STATES, a0 as IS_IDE_WINDOW, dQ as tabsWithHandoff, ds as seedBuffers, cY as planIdeOpen, bi as buildHandoff, bT as ideAgentsOf, aW as SpritePortrait, dg as reconnectCloudOffice, ef as wakeCloudOffice, a1 as IS_MAC_PLATFORM } from "./ui-CyUfM8WT.js";
import { C as CommitGraph, I as IDE_Z_INDEX, M as MarkdownPreview, a as Icon, f as coveredAboveIde, j as isImagePath, o as officeNameKey, r as useResolvedGodName, x as windowBarRef, formatBytes, isSvgPath, languageForPath, setIdeUnsaved, takeFocusForPanel, useWorkspaceImage } from "./global-DYy7uepk.js";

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
    `.${IDE_ROW_CLASS}[data-tree-row]:focus-visible{outline:2px solid var(--cth-accent-line,var(--cth-ink-900));outline-offset:-2px}`,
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
  const [focusedRel, setFocusedRel] = reactExports.useState(null);
  const visibleRows = reactExports.useMemo(() => {
    const rows = new Set();
    const visit = (node) => {
      if (node.rel && !(editing?.kind === "rename" && editing.rel === node.rel)) {
        rows.add(node.rel);
      }
      if (node.expanded) node.children?.forEach(visit);
    };
    if (dense) visit(tree);
    return rows;
  }, [dense, tree, editing]);
  let tabStopRel = focusedRel ?? activeRel;
  while (tabStopRel && !visibleRows.has(tabStopRel)) tabStopRel = parentOf(tabStopRel);
  tabStopRel ||= visibleRows.values().next().value;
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
  const onRowKey = (event, node) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const container = event.currentTarget.closest("[data-file-tree]");
    const rows = [...container.querySelectorAll("[data-tree-row]")];
    const index = rows.indexOf(event.currentTarget);
    let next;
    switch (event.key) {
      case "ArrowDown": next = rows[index + 1]; break;
      case "ArrowUp": next = rows[index - 1]; break;
      case "Home": next = rows[0]; break;
      case "End": next = rows.at(-1); break;
      case "ArrowRight":
        if (!node.isDir) break;
        if (!node.expanded) void toggle(node);
        else if (rows[index + 1]?.dataset.treeRow.startsWith(node.rel + "/")) next = rows[index + 1];
        break;
      case "ArrowLeft":
        if (node.isDir && node.expanded) void toggle(node);
        else next = rows.find((row) => row.dataset.treeRow === parentOf(node.rel));
        break;
    }
    next?.focus();
  };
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
        "button",
        {
          type: "button",
          className: IDE_ROW_CLASS,
          "data-tree-row": node2.rel,
          "data-active": isActive || void 0,
          "aria-current": isActive || void 0,
          "aria-expanded": node2.isDir ? node2.expanded : void 0,
          tabIndex: node2.rel === tabStopRel ? 0 : -1,
          onFocus: () => setFocusedRel(node2.rel),
          onKeyDown: (event) => onRowKey(event, node2),
          onClick: () => toggle(node2),
          onContextMenu,
          title: node2.rel,
          style: {
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: 5,
            height: 24,
            width: "100%",
            boxSizing: "border-box",
            border: 0,
            textAlign: "start",
            paddingBlock: 0,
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
        "data-ide-shortcuts": true,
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { ref: wrapRef, style: { position: "relative", width: "100%", height: 28 }, children: [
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
                      e.currentTarget.focus({ preventScroll: true });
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
  const dialogRef = reactExports.useRef(null);
  const titleId = reactExports.useId();
  const saveRef = reactExports.useRef(null);
  reactExports.useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const previous = document.activeElement;
    dialog.showModal();
    saveRef.current?.focus();
    return () => {
      dialog.close();
      if (previous?.isConnected) previous.focus({ preventScroll: true });
    };
  }, []);
  reactExports.useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (saving) dialog.focus({ preventScroll: true });
    else if (document.activeElement === dialog) saveRef.current?.focus();
  }, [saving]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "dialog",
      {
        ref: dialogRef,
        role: "alertdialog",
        "aria-modal": "true",
        "aria-labelledby": titleId,
        "data-ide-unsaved": scope,
        onCancel: (e) => {
          e.preventDefault();
          if (!saving) onCancel();
        },
        onClick: (e) => {
          if (saving || e.target !== e.currentTarget) return;
          const box = e.currentTarget.getBoundingClientRect();
          if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) onCancel();
        },
        onKeyDown: (e) => {
          if (e.key !== "Tab") return;
          e.preventDefault();
          const dialog = e.currentTarget;
          const controls = [...dialog.querySelectorAll("button:enabled")];
          const current = controls.indexOf(document.activeElement);
          const next = e.shiftKey ? (current <= 0 ? controls.length - 1 : current - 1) : (current + 1) % controls.length;
          (controls[next] ?? dialog).focus();
        },
        style: {
          width: 460,
          maxWidth: "92vw",
          maxHeight: "90dvh",
          boxSizing: "border-box",
          overflow: "auto",
          padding: 16,
          background: "var(--cth-cream-50)",
          color: "var(--cth-ink-900)",
          border: "1px solid var(--cth-ink-300)",
          borderRadius: 8,
          boxShadow: "var(--cth-shadow-hard)",
          fontFamily: "var(--cth-font-ui)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { display: "flex", flexDirection: "column", gap: 10 }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { id: titleId, style: { fontSize: 14, fontWeight: 600 }, children: t("idePanel.unsaved.title") }),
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
        ] })
      }
    );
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
export default function IdePanel() {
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
      if (unsavedAsk) return;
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
  }, [save, requestClose, startNewFile, keysOpen, creatingIn, switcherOpen, unsavedAsk]);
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
    fontSize: 12.5
  }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        ref: windowBarRef,
        className: "cth-titlebar-drag cth-window-bar",
        "data-ide-top": true,
        style: {
          position: "relative",
          minHeight: 40,
          flexShrink: 0,
          zIndex: 1,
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
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ide-workspace": true, style: { position: "relative", minWidth: 0, flex: 1 }, className: "cth-titlebar-nodrag", children: [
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
                  maxWidth: "min(320px, 100%)",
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
          root2 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ide-quick-open": true, className: "cth-titlebar-nodrag", style: { flex: "0 1 min(520px, 44vw)", minWidth: 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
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
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ide-toolbar-actions": true, className: "cth-titlebar-nodrag", style: { display: "flex", flexShrink: 0, alignItems: "center", gap: 2 }, children: [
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
                onClick: (e) => {
                  e.currentTarget.focus({ preventScroll: true });
                  requestClose();
                },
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
