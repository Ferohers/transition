import { VOICE_MODE_INFO, VOICE_MODE_ORDER, requestVoiceInput, stopVoiceTracks, voiceErrorMessage } from "./voice-session.js";

/** @param {KeyboardEvent} event */
export function voiceShortcutFor(event) {
  if (event.isComposing || event.repeat || event.getModifierState?.("AltGraph")) return null;
  const key = /^(Key[A-Z]|Digit[0-9])$/.test(event.code) ? event.code.slice(-1) : event.key;
  const isFunctionKey = /^F([1-9]|1[0-2])$/.test(key);
  if (!isFunctionKey && !(/^[A-Z0-9]$/.test(key) && (event.ctrlKey || event.altKey || event.metaKey))) return null;
  return [
    event.ctrlKey && "Ctrl",
    event.altKey && "Alt",
    event.shiftKey && "Shift",
    event.metaKey && "Meta",
    key
  ].filter(Boolean).join("+");
}
export function createVoiceControls({
  reactExports, jsxRuntimeExports, Btn, SelectBox, useStore, isEditable, proChordFor, proToast, voice
}) {
  const VOICE_SHORTCUT_KEY = "cth.voiceModeShortcuts";
  function getVoiceShortcuts() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(VOICE_SHORTCUT_KEY) ?? "{}");
      return Object.fromEntries(VOICE_MODE_ORDER.flatMap((mode) =>
        typeof saved?.[mode] === "string" ? [[mode, saved[mode]]] : []
      ));
    } catch {
      return {};
    }
  }
  function notifyVoiceMode(message, tone) {
    proToast(message, { tone: tone === "bad" ? "bad" : "ok", ms: 3200 });
  }
  function VoiceModeShortcuts() {
    reactExports.useEffect(() => {
      const onKey = (event) => {
        if (event.defaultPrevented || isEditable(event.target) || proChordFor(event)) return;
        const chord = voiceShortcutFor(event);
        if (!chord) return;
        const bindings = getVoiceShortcuts();
        const mode = VOICE_MODE_ORDER.find((candidate) => bindings[candidate] === chord);
        if (!mode || (mode !== "off" && !useStore.getState().hasOpenAiKey)) return;
        event.preventDefault();
        void voice.selectVoiceMode(mode, notifyVoiceMode);
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, []);
    return null;
  }
  function VoiceInputSettings({ panel, heading }) {
    const rt = useRealtimeMichael();
    const [inputId, setInputId] = reactExports.useState(voice.getVoiceInputId);
    const [devices, setDevices] = reactExports.useState([]);
    const [hasLabels, setHasLabels] = reactExports.useState(false);
    const [checking, setChecking] = reactExports.useState(false);
    const [note, setNote] = reactExports.useState("");
    const media = navigator.mediaDevices;
    const readInputs = async () => (await media?.enumerateDevices() ?? []).filter((device) => device.kind === "audioinput");
    const showInputs = (inputs) => {
      setDevices(inputs.filter((device) => device.deviceId && device.deviceId !== "default" && device.deviceId !== "communications"));
      setHasLabels(inputs.some((device) => device.label));
    };
    reactExports.useEffect(() => {
      let disposed = false;
      const refresh = async () => {
        try {
          const inputs = await readInputs();
          if (!disposed) showInputs(inputs);
        } catch (error) {
          if (!disposed) setNote(voiceErrorMessage(error));
        }
      };
      void refresh();
      media?.addEventListener("devicechange", refresh);
      return () => {
        disposed = true;
        media?.removeEventListener("devicechange", refresh);
      };
    }, [media, rt.inputLabel]);
    const enableSelection = async () => {
      setNote("");
      setChecking(true);
      try {
        const stream = await requestVoiceInput("");
        try {
          showInputs(await readInputs());
        } finally {
          stopVoiceTracks(stream);
        }
      } catch (error) {
        setNote(voiceErrorMessage(error));
      } finally {
        setChecking(false);
      }
    };
    const options = [{ value: "", label: "System default" }, ...devices.map((device, index) => ({
      value: device.deviceId,
      label: device.label || `Microphone ${index + 1}`
    }))];
    if (inputId && !options.some((option) => option.value === inputId)) {
      options.push({ value: inputId, label: "Saved microphone (unavailable)" });
    }
    return jsxRuntimeExports.jsxs("div", { style: panel, "data-voice-input-settings": true, children: [
      jsxRuntimeExports.jsx("span", { style: heading, children: "Microphone input" }),
      jsxRuntimeExports.jsx(SelectBox, {
        ariaLabel: "Microphone input", id: "settings-voice-input", name: "voiceInput",
        options, value: inputId, onChange: (next) => {
          try {
            rt.setDeviceId(next);
            setInputId(next);
            setNote("");
          } catch {
            setNote("Could not save the microphone for this browser.");
          }
        }
      }),
      !hasLabels && jsxRuntimeExports.jsx(Btn, {
        size: "sm", disabled: checking, onClick: enableSelection,
        style: { alignSelf: "flex-start" },
        children: checking ? "Waiting for microphone…" : "Allow access to list microphones"
      }),
      jsxRuntimeExports.jsx("span", { style: voiceSettingsHint, children: rt.inputLabel
        ? `Current input: ${rt.inputLabel}${rt.muted ? " (muted)" : ""}`
        : "Saved in this browser. Changing the input reconnects active voice." }),
      rt.provider && jsxRuntimeExports.jsx("span", { style: voiceSettingsHint, children: `Active session: ${rt.provider} · ${rt.model} · ${rt.voice}` }),
      (note || rt.error) && jsxRuntimeExports.jsx("span", { role: "status", style: voiceSettingsHint, children: note || rt.error })
    ] });
  }
  const voiceSettingsHint = { fontSize: 12, lineHeight: "16px", color: "var(--cth-ink-500)" };
  const voiceSettingsRow = { display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 };
  function VoiceShortcutSettings({ panel, heading }) {
    const [bindings, setBindings] = reactExports.useState(getVoiceShortcuts);
    const [recording, setRecording] = reactExports.useState(null);
    const [note, setNote] = reactExports.useState("");
    const save = (mode, chord) => {
      const next = { ...bindings, [mode]: chord };
      if (!chord) delete next[mode];
      try {
        window.localStorage.setItem(VOICE_SHORTCUT_KEY, JSON.stringify(next));
        setBindings(next);
        setNote("");
      } catch {
        setNote("Could not save the shortcut for this browser.");
      }
      setRecording(null);
    };
    const recordKey = (event) => {
      if (!recording) return;
      if (event.key === "Tab") {
        setRecording(null);
        return;
      }
      event.stopPropagation();
      event.preventDefault();
      if (event.key === "Escape") {
        setRecording(null);
        setNote("");
        return;
      }
      if (["Control", "Alt", "Shift", "Meta"].includes(event.key) || event.isComposing || event.repeat) return;
      const chord = voiceShortcutFor(event);
      if (!chord) {
        setNote("Use a function key or Ctrl, Alt, or Meta with a letter or number.");
        return;
      }
      if (proChordFor(event) || VOICE_MODE_ORDER.some((mode) => mode !== recording && bindings[mode] === chord)) {
        setNote("This shortcut is already assigned.");
        return;
      }
      save(recording, chord);
    };
    return jsxRuntimeExports.jsxs("div", {
      style: panel,
      onKeyDown: recordKey,
      onBlur: (event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setRecording(null);
      },
      "data-voice-shortcut-settings": true,
      children: [
        jsxRuntimeExports.jsx("span", { style: heading, children: "Voice shortcuts" }),
        jsxRuntimeExports.jsx("span", { style: voiceSettingsHint, children: "Saved in this browser. Shortcuts are paused while you type in a field." }),
        ...VOICE_MODE_ORDER.map((mode) => jsxRuntimeExports.jsxs("div", { style: voiceSettingsRow, children: [
          jsxRuntimeExports.jsx("span", { style: { fontSize: 13 }, children: VOICE_MODE_INFO[mode].label }),
          jsxRuntimeExports.jsxs("div", { style: { display: "flex", alignItems: "center", gap: 6 }, children: [
            jsxRuntimeExports.jsx(Btn, {
              size: "sm",
              dataAttrs: { "aria-label": `Set shortcut for ${VOICE_MODE_INFO[mode].label}`, "aria-pressed": recording === mode },
              onClick: () => {
                setNote("");
                setRecording(recording === mode ? null : mode);
              },
              children: recording === mode ? "Press shortcut…" : bindings[mode] || "Set shortcut"
            }),
            bindings[mode] && jsxRuntimeExports.jsx(Btn, {
              size: "sm", kind: "ghost",
              dataAttrs: { "aria-label": `Clear shortcut for ${VOICE_MODE_INFO[mode].label}` },
              onClick: () => save(mode, null), children: "Clear"
            })
          ] })
        ] }, mode)),
        note && jsxRuntimeExports.jsx("span", { role: "status", style: voiceSettingsHint, children: note })
      ]
    });
  }
  function useRealtimeMichael() {
    return {
      ...reactExports.useSyncExternalStore(voice.subscribe, voice.getSnapshot),
      ...voice
    };
  }
  function ComposerVoiceButton() {
    const hasVoiceKey = useStore((s) => s.hasOpenAiKey);
    const rt = useRealtimeMichael();
    reactExports.useEffect(() => {
      if (hasVoiceKey) voice.restore();
    }, [hasVoiceKey]);
    if (!hasVoiceKey && rt.status === "off") return null;
    const mode = rt.status === "off" ? "off" : rt.voiceMode || "full";
    const info = VOICE_MODE_INFO[mode] || VOICE_MODE_INFO.off;
    const stylesByMode = {
      off: { color: "var(--cth-ink-500)", background: "transparent", borderColor: "transparent" },
      full: { color: "var(--cth-ink-900)", background: "var(--cth-lemon-light, #fde68a)", borderColor: "var(--cth-lemon, #f59e0b)" },
      listen: { color: "var(--cth-ink-900)", background: "var(--cth-cream-200, #f3f0e8)", borderColor: "var(--cth-ink-300)" },
      speak: { color: "#1d4ed8", background: "#eff6ff", borderColor: "#93c5fd" }
    };
    const st = stylesByMode[mode] || stylesByMode.off;
    const onClick = () => {
      void rt.cycleVoiceMode(notifyVoiceMode);
    };
    const icon = mode === "off" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: 3, y1: 3, x2: 21, y2: 21 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M9 9v3a3 3 0 0 0 5.12 2.12" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M15 9.34V5a3 3 0 0 0-5.68-1.33" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 10v2a7 7 0 0 0 12 5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M19 10v2a7.12 7.12 0 0 1-.11 1.23" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: 12, y1: 19, x2: 12, y2: 22 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: 9, y1: 22, x2: 15, y2: 22 })
    ] }) : mode === "full" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: 9, y: 2, width: 6, height: 11, rx: 3 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 10v2a7 7 0 0 0 14 0v-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: 12, y1: 19, x2: 12, y2: 22 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: 9, y1: 22, x2: 15, y2: 22 })
    ] }) : mode === "listen" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("rect", { x: 9, y: 2, width: 6, height: 11, rx: 3 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M5 10v2a7 7 0 0 0 14 0v-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: 12, y1: 19, x2: 12, y2: 22 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: 18, y1: 4, x2: 22, y2: 8 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: 22, y1: 4, x2: 18, y2: 8 })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round", strokeLinejoin: "round", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M15.54 8.46a5 5 0 0 1 0 7.07" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M19.07 4.93a10 10 0 0 1 0 14.14" })
    ] });
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick,
        "data-composer-voice-mode": mode,
        "aria-label": `${info.label} (click for ${info.next})`,
        title: rt.error || `${info.label} — click to switch to ${info.next}`,
        style: {
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 28,
          height: 28,
          padding: 0,
          borderRadius: 7,
          border: `1px solid ${st.borderColor}`,
          background: st.background,
          color: st.color,
          cursor: "pointer",
          flexShrink: 0,
          transition: "background 120ms ease, color 120ms ease, border-color 120ms ease"
        },
        children: icon
      }
    );
  }
  return { ComposerVoiceButton, VoiceInputSettings, VoiceModeShortcuts, VoiceShortcutSettings, useRealtimeMichael };
}
