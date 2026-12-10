import {
  getSkills,
  getMcpBuiltins,
  getMcpEvidence,
  getOfficeConnections,
  getConfig,
} from "./api-client.js";
import { roleConnectionStatus, roleConnections } from "./agent-capabilities.js";

const sections = [
  ["skills", "Skills"],
  ["mcpServers", "MCP servers"],
];
export const officeEngines = [
  { value: "opencode", label: "OpenCode" },
  { value: "antigravity", label: "Agy" },
];

export async function skillInventory() {
  return (await getSkills())
    .filter((s) => s.installed || s.bundledPath)
    .map((s) => ({
      ...s,
      path: s.path || s.bundledPath,
      scope: s.installed ? "user" : "bundled",
      provider: "shared",
      foundIn: [],
    }));
}

export function editCapabilities(file, changes) {
  const edited = {
    ...file,
    profiles: undefined,
    parts: [
      ...new Set([
        ...(file.parts?.length
          ? file.parts
          : [
              "configs",
              "mcpServers",
              "skills",
              "memories",
              "automations",
              "permissions",
              "cardNotes",
              "catalog",
            ].filter((key) => file[key] != null)),
        ...changes.map((c) => c.section),
      ]),
    ],
    roleDefaultsOff: { ...file.roleDefaultsOff },
  };
  for (const { section, dependency, enabled } of changes) {
    const field = edited[section] || {};
    const catalog = new Set(field.catalog);
    const off = new Set(edited.roleDefaultsOff[section]);
    if (enabled) {
      catalog.add(dependency);
      off.delete(dependency);
    } else {
      catalog.delete(dependency);
      off.add(dependency);
    }
    edited[section] = {
      ...field,
      catalog: [...catalog],
      custom: field.custom || [],
    };
    edited.roleDefaultsOff[section] = [...off];
  }
  return edited;
}

export function agentAssignments(config, id) {
  return {
    overrides: config?.agentCapabilityOverrides?.[id],
    skills: config?.agentSkills?.[id] || [],
    mcpServers: Object.entries(config?.agentMcp?.[id] || {})
      .filter(([, flag]) => flag === true || flag?.enabled)
      .map(([name]) => name),
  };
}

export function selectedCapabilities(file, assigned, section) {
  const selected = new Set([
    ...(assigned[section] || []),
    ...(file[section]?.catalog || []),
  ]);
  for (const id of file.roleDefaultsOff?.[section] || []) selected.delete(id);
  for (const [id, enabled] of Object.entries(
    assigned.overrides?.[section] || {},
  )) {
    if (enabled) selected.add(id);
    else selected.delete(id);
  }
  return selected;
}

export function capabilityControls(
  React,
  { Btn, Chip, SelectBox, SearchBox, BarBox, Muted, Problem, providerOf, openSetup },
) {
  const h = React.createElement;
  const controls = {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 6,
  };
  const column = { display: "grid", gap: 8, minWidth: 0 };
  const panel = {
    ...column,
    padding: 12,
    background: "var(--cth-cream-100)",
    border: "1px solid var(--cth-ink-300)",
    borderRadius: 10,
  };
  const button = (label, onClick, props = {}) =>
    h(Btn, { size: "sm", onClick, ...props }, label);
  function Picker({ file, assigned = {}, changes, onChange, disabled }) {
    const [section, select] = React.useState("");
    const [query, search] = React.useState("");
    const [items, setItems] = React.useState(null);
    const [error, fail] = React.useState("");
    React.useEffect(() => {
      if (!section) return;
      let active = true;
      fail("");
      setItems(null);
      const request =
        section === "skills"
          ? skillInventory().then((rows) => rows.map((s) => s.name))
          : getMcpBuiltins().then((data) => data.entries.map((s) => s.id));
      request
        .then((rows) => {
          if (active) setItems(rows.sort());
        })
        .catch((e) => {
          if (active) fail(e.message);
        });
      return () => {
        active = false;
      };
    }, [section]);
    function toggle(key, id, enabled) {
      const base = selectedCapabilities(file, assigned, key);
      const next = changes.filter(
        (c) => !(c.section === key && c.dependency === id),
      );
      if (base.has(id) !== enabled)
        next.push({ section: key, dependency: id, enabled });
      onChange(next);
    }
    return h(
      "div",
      { style: column },
      sections.map(([key, label]) => {
        const selected = selectedCapabilities(file, assigned, key);
        for (const change of changes.filter((c) => c.section === key)) {
          if (change.enabled) selected.add(change.dependency);
          else selected.delete(change.dependency);
        }
        const matches = (items || []).filter(
          (id) =>
            !selected.has(id) &&
            id.toLowerCase().includes(query.trim().toLowerCase()),
        );
        return h(
          "div",
          { key, style: column },
          h(
            "div",
            { style: controls },
            h("strong", null, label),
            ...[...selected].map((id) =>
              button(id + " ×", () => toggle(key, id, false), {
                key: id,
                title: "Remove " + id,
                disabled,
              }),
            ),
            button(
              section === key ? "Close" : "+ Add",
              () => {
                select(section === key ? "" : key);
                search("");
              },
              { disabled, title: "Add " + label.toLowerCase() },
            ),
          ),
          section === key &&
            h(
              "div",
              { style: panel },
              h(SearchBox, {
                value: query,
                onChange: search,
                placeholder: "Search " + label.toLowerCase(),
              }),
              h(
                "div",
                { style: { ...column, maxHeight: 175, overflowY: "auto" } },
                error ||
                  (!items
                    ? "Loading…"
                    : !matches.length
                      ? "No matches"
                      : matches.map((id) =>
                          button(
                            id,
                            () => {
                              toggle(key, id, true);
                              select("");
                            },
                            {
                              key: id,
                              disabled,
                              kind: "ghost",
                              style: { justifyContent: "start" },
                            },
                          ),
                        )),
              ),
            ),
        );
      }),
    );
  }
  function RoleEditor({ id, provider, saved }) {
    const [file, setFile] = React.useState(null);
    const [changes, edit] = React.useState([]);
    const [overrides, setOverrides] = React.useState({});
    const [variant, setVariant] = React.useState(null);
    const [busy, working] = React.useState(false);
    const [error, fail] = React.useState("");
    React.useEffect(() => {
      let active = true;
      window.cth
        .roleProfile(id, provider)
        .then((r) => {
          if (!r?.ok) throw Error(r?.error || "Could not read role defaults.");
          if (active) {
            setFile(r.file);
            setOverrides(r.overrides || {});
          }
        })
        .catch((e) => {
          if (active) fail(e.message);
        });
      return () => {
        active = false;
      };
    }, [id, provider]);
    async function save(edits = changes) {
      working(true);
      fail("");
      try {
        const r = await window.cth.updateRoleProfile(id, {
          provider,
          changes: edits,
        });
        if (!r?.ok) throw Error(r?.error || "Could not save role defaults.");
        setFile(r.file);
        setOverrides(r.overrides || {});
        edit([]);
        saved();
      } catch (e) {
        fail(e.message);
      } finally {
        working(false);
      }
    }
    async function saveVariant() {
      working(true);
      fail("");
      try {
        const r = await window.cth.agentTemplateRead(id);
        if (!r?.ok) throw Error(r?.error || "Could not read the template.");
        const copy = await window.cth.agentTemplateSave({
          name: variant.trim(),
          file: r.file,
          createOnly: true,
        });
        if (!copy?.ok)
          throw Error(copy?.error || "Could not save the template.");
        setVariant(null);
        saved("Template copy saved.");
      } catch (e) {
        fail(e.message);
      } finally {
        working(false);
      }
    }
    const reset = sections.flatMap(([section]) =>
      Object.keys(overrides[section] || {}).map((dependency) => ({
        section,
        dependency,
        enabled: null,
      })),
    );
    return h(
      "div",
      { style: column },
      file && h(Picker, { file, changes, onChange: edit, disabled: busy }),
      error && h("span", { role: "alert" }, error),
      changes.length
        ? h(
            "div",
            { style: controls },
            button("Save role defaults", () => save(), {
              disabled: busy,
              kind: "primary",
            }),
            button("Cancel", () => edit([]), { disabled: busy }),
          )
        : file &&
            h(
              "div",
              { style: controls },
              reset.length > 0 &&
                button("Restore template defaults", () => save(reset), {
                  kind: "ghost",
                  disabled: busy,
                }),
              variant === null
                ? button("Save a copy", () => setVariant(""), {
                    kind: "ghost",
                    disabled: busy,
                  })
                : h(
                    React.Fragment,
                    null,
                    h("input", {
                      value: variant,
                      "aria-label": "Template name",
                      onChange: (e) => setVariant(e.target.value),
                    }),
                    button("Save copy", saveVariant, {
                      disabled: busy || !variant.trim(),
                    }),
                    button("Cancel", () => setVariant(null), {
                      disabled: busy,
                    }),
                  ),
            ),
    );
  }
  function Diagnostics({ agents, roles, onFindSkill, panelId }) {
    const options = [
      ...roles.map((r) => ({
        value: "role/" + r.id,
        label: "Role · " + r.name,
      })),
      ...agents
        .filter((a) => !a.archived)
        .map((a) => ({
          value: "agent/" + a.id,
          label: "Agent · " + (a.name || a.id),
        })),
    ];
    const [choice, choose] = React.useState("");
    const [provider, engine] = React.useState("opencode");
    const target = choice || options[0]?.value || "";
    const [type, id] = target.split("/");
    const agent = type === "agent" && agents.find((a) => a.id === id);
    const role = agent ? agent.agentFile : id;
    const [rows, finish] = React.useState(null);
    const [error, fail] = React.useState("");
    const [busy, working] = React.useState(false);
    const revision = React.useRef(0);
    React.useEffect(() => {
      finish(null);
      fail("");
      working(false);
      return () => {
        revision.current++;
      };
    }, [target, provider]);
    async function check() {
      const stamp = ++revision.current;
      working(true);
      fail("");
      finish(null);
      try {
        const [report, skills, config, records, evidence] = await Promise.all([
          role
            ? window.cth.roleProfile(
                role,
                agent ? providerOf(agent) : provider,
                true,
              )
            : null,
          skillInventory(),
          getConfig(),
          getOfficeConnections(),
          agent ? getMcpEvidence(id) : null,
        ]);
        if (report && !report.ok) throw Error(report.error);
        const file = report?.file || {};
        const assigned = agent ? agentAssignments(config, id) : {};
        const result = [];
        for (const name of new Set([
          ...(file.skills?.catalog || []),
          ...(assigned.skills || []),
        ])) {
          const installed = skills.some((s) => s.name === name);
          const disabled = agent && config.agentSkillsOff?.[id]?.includes(name);
          result.push({
            name,
            text: disabled
              ? "Disabled for agent"
              : installed
                ? "Available"
                : "Skill missing",
            tone: !installed || disabled ? "warn" : "ok",
            action: !installed && (() => onFindSkill(name)),
            label: "Find skill",
          });
        }
        const names = [
          ...(file.configs?.connections || []),
          ...(file.mcpServers?.catalog || []),
          ...(assigned.mcpServers || []),
          ...Object.keys(evidence?.observations || {}),
        ];
        for (const connection of roleConnections({
          ...file,
          configs: { connections: names },
        })) {
          if (connection.disabledInRole) continue;
          let status = roleConnectionStatus(connection, {
            records,
            evidence,
            agentName: agent?.name || (agent && id),
            signIns: report?.openCodeSignInEvidence,
          });
          if (
            agent &&
            connection.templateMcp &&
            status.text === "Unverified" &&
            Array.isArray(evidence?.configured)
          ) {
            const configured = evidence.configured.some(
              (id) =>
                roleConnections({ configs: { connections: [id] } })[0]?.id ===
                connection.id,
            );
            status = configured
              ? { ...status, text: "Configured" }
              : { ...status, text: "MCP not configured", tone: "warn" };
          }
          result.push({
            ...status,
            name: connection.name,
            action:
              status.tone === "warn" || status.text === "No Office record"
                ? () =>
                    openSetup(
                      connection,
                      status,
                      agent ? providerOf(agent) : provider,
                    )
                : null,
            label: status.providerAuth ? "Open sign-in settings" : "Open setup",
          });
        }
        if (revision.current === stamp)
          finish(
            result.sort(
              (a, b) =>
                Number(Boolean(b.action || b.tone === "warn")) -
                Number(Boolean(a.action || a.tone === "warn")),
            ),
          );
      } catch (e) {
        if (revision.current === stamp) fail(e.message);
      } finally {
        if (revision.current === stamp) working(false);
      }
    }
    return h(
      "div",
      {
        id: panelId,
        role: "tabpanel",
        "aria-labelledby": `${panelId}-tab`,
        style: { flex: 1, minHeight: 0, overflow: "auto", padding: 18 },
      },
      h(
        "section",
        { style: { ...column, gap: 12, maxWidth: 1080 } },
        h(Muted, null, "Check skill availability and MCP connections for an agent or role."),
        h(
          BarBox,
          null,
          h(
            "div",
            { style: { ...controls, gap: 10 } },
            h(SelectBox, {
              ariaLabel: "Role or agent",
              value: target,
              options,
              onChange: choose,
              disabled: !options.length,
              style: { maxWidth: "100%" },
            }),
            !agent &&
              h(SelectBox, {
                ariaLabel: "Engine",
                value: provider,
                options: officeEngines,
                onChange: engine,
              }),
            button(busy ? "Checking…" : "Run check", check, {
              disabled: busy || !id,
              kind: "primary",
            }),
          ),
        ),
        error && h(Problem, null, error),
        !rows && !busy && !error && h(Muted, null, "Unchecked"),
        rows &&
          (rows.length
            ? h(
                "div",
                { style: panel },
                rows.map((r, i) =>
                  h(
                    "div",
                    { key: i, style: { ...controls, minHeight: 32 } },
                    h(
                      "strong",
                      { style: { flex: "1 1 180px", minWidth: 0, overflowWrap: "anywhere", fontSize: 12.5 }, title: r.detail },
                      r.name,
                    ),
                    h(Chip, { tone: r.tone }, r.text),
                    r.action && button(r.label, r.action),
                  ),
                ),
              )
            : h(Muted, null, "No skill or MCP requirements.")),
      ),
    );
  }
  return { Picker, RoleEditor, Diagnostics };
}
