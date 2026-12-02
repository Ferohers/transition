/**
 * Advance Tab interactive pipeline graph, per-request trace viewer,
 * and two-way recovery controls.
 */

const STYLE_ID = 'md-advance-flow-styles';
const LAUNCHER_ID = 'md-advance-launcher';
const DRAWER_ID = 'md-advance-drawer';
const DATALIST_ID = 'md-advance-models-list';

function ensureStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = `
    #${LAUNCHER_ID} {
      position: fixed;
      bottom: 14px;
      right: 14px;
      z-index: 20000;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 28px;
      padding: 0 9px;
      border-radius: 8px;
      border: 1px solid var(--cth-ink-300, #D6CFC2);
      background: var(--cth-paper-100, #FAF7F2);
      color: var(--cth-ink-900, #1A1916);
      font-family: var(--cth-font-ui, "Inter", -apple-system, BlinkMacSystemFont, sans-serif);
      font-size: 11.5px;
      font-weight: 600;
      letter-spacing: 0.01em;
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(26, 25, 22, 0.12);
      transition: background 0.12s ease, border-color 0.15s ease;
    }
    #${LAUNCHER_ID}[data-docked="topbar"] {
      position: static;
      bottom: auto;
      right: auto;
      z-index: auto;
      box-shadow: none;
    }
    #${LAUNCHER_ID}:hover {
      background: var(--cth-cream-200, #EFEAE0);
      border-color: var(--cth-ink-500, #8A8275);
    }
    #${LAUNCHER_ID} .dot {
      width: 7px; height: 7px; border-radius: 50%; flex: none;
      background: var(--cth-status-success, #22C55E);
    }
    #${LAUNCHER_ID}[data-level="yellow"] .dot {
      background: #D97706;
    }
    #${LAUNCHER_ID}[data-level="red"] .dot {
      background: var(--cth-status-blocked, #EF4444);
    }
    #${LAUNCHER_ID} .badge {
      padding: 1px 6px;
      border-radius: 999px;
      background: var(--cth-cream-200, #EFEAE0);
      color: var(--cth-ink-700, #4A453C);
      font-size: 10.5px;
      font-weight: 600;
    }

    #${DRAWER_ID} {
      position: fixed;
      inset: 0;
      z-index: 20100;
      display: none;
      background: rgba(20, 14, 24, 0.72);
      backdrop-filter: blur(4px);
      font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
      color: #1A1320;
    }
    #${DRAWER_ID}[data-open="true"] { display: flex; flex-direction: column; }

    .md-adv-shell {
      margin: 20px auto;
      width: min(1240px, calc(100vw - 32px));
      height: calc(100vh - 40px);
      background: #FFFDF7;
      border: 2px solid #2A1F33;
      border-radius: 12px;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .md-adv-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 18px;
      background: #1A1320;
      color: #FFF8E7;
      border-bottom: 2px solid #3A2C44;
      flex-wrap: wrap;
    }
    .md-adv-title-wrap { display: flex; align-items: center; gap: 10px; }
    .md-adv-title { font-size: 15px; font-weight: 700; margin: 0; }
    .md-adv-pill {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 3px 10px; border-radius: 999px; font-size: 11px; font-weight: 700;
      text-transform: uppercase; letter-spacing: 0.04em;
    }
    .md-adv-pill[data-level="green"] { background: #DCFCE7; color: #166534; }
    .md-adv-pill[data-level="yellow"] { background: #FEF3C7; color: #92400E; }
    .md-adv-pill[data-level="red"] { background: #FEE2E2; color: #991B1B; }

    .md-adv-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .md-adv-btn {
      padding: 6px 11px;
      border-radius: 7px;
      border: 1px solid #4E3C5C;
      background: #2A1F33;
      color: #FFF8E7;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }
    .md-adv-btn:hover { background: #3D2D49; }
    .md-adv-btn-primary { background: #6E1423; border-color: #8E1F32; color: #FFF8E7; }
    .md-adv-btn-primary:hover { background: #891A2D; }
    .md-adv-btn-light {
      background: #FFFFFF; border-color: #D6CEBE; color: #1A1320;
    }
    .md-adv-btn-light:hover { background: #F5EFE2; }

    .md-adv-body {
      flex: 1;
      overflow-y: auto;
      padding: 16px 18px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .md-adv-banner {
      padding: 9px 12px;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 500;
      background: #F3ECE0;
      border: 1px solid #D6CEBE;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }
    .md-adv-banner.error { background: #FEF2F2; border-color: #FECACA; color: #991B1B; }

    .md-adv-section-title {
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #5C4C66;
      margin: 0 0 8px 0;
    }

    .md-adv-graph {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(135px, 1fr));
      gap: 10px;
    }
    .md-adv-node {
      text-align: left;
      padding: 10px;
      border-radius: 9px;
      border: 1.5px solid #D8D0C2;
      background: #FFFFFF;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 5px;
      transition: border-color 0.12s ease, box-shadow 0.12s ease;
    }
    .md-adv-node:hover { border-color: #6E1423; }
    .md-adv-node[data-selected="true"] {
      border-color: #1A1320;
      box-shadow: 0 0 0 2px rgba(26, 19, 32, 0.15);
    }
    .md-adv-node[data-level="red"] { border-color: #DC2626; background: #FEF2F2; }
    .md-adv-node[data-level="yellow"] { border-color: #D97706; background: #FFFBEB; }
    .md-adv-node-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
    .md-adv-node-label { font-size: 12px; font-weight: 700; color: #1A1320; }
    .md-adv-node-dot { width: 9px; height: 9px; border-radius: 50%; flex: none; }
    .md-adv-node-dot[data-level="green"] { background: #16A34A; }
    .md-adv-node-dot[data-level="yellow"] { background: #D97706; }
    .md-adv-node-dot[data-level="red"] { background: #DC2626; }
    .md-adv-node-reason {
      font-size: 11px; color: #4A3D54; line-height: 1.35;
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
    }

    .md-adv-grid-2 {
      display: grid;
      grid-template-columns: 1.3fr 1fr;
      gap: 14px;
    }
    @media (max-width: 920px) {
      .md-adv-grid-2 { grid-template-columns: 1fr; }
    }

    .md-adv-card {
      background: #FFFFFF;
      border: 1px solid #DED6C8;
      border-radius: 9px;
      padding: 12px 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .md-adv-table { width: 100%; border-collapse: collapse; font-size: 12px; }
    .md-adv-table th {
      text-align: left; font-size: 11px; color: #6B5878; font-weight: 600;
      padding: 6px 8px; border-bottom: 1px solid #EAE3D5;
    }
    .md-adv-table td {
      padding: 7px 8px; border-bottom: 1px solid #F2ECE0; vertical-align: middle;
    }
    .md-adv-fsm {
      display: inline-block; padding: 2px 7px; border-radius: 5px; font-size: 11px; font-weight: 600;
      background: #EFEAE0; color: #2D2335;
    }
    .md-adv-fsm[data-fsm="quota_paused"],
    .md-adv-fsm[data-fsm="breaker_halted"],
    .md-adv-fsm[data-fsm="crashed"] { background: #FEE2E2; color: #991B1B; }
    .md-adv-fsm[data-fsm="waiting_human"],
    .md-adv-fsm[data-fsm="waiting_mcp"] { background: #FEF3C7; color: #92400E; }
    .md-adv-fsm[data-fsm="working"] { background: #DBEAFE; color: #1E40AF; }
    .md-adv-fsm[data-fsm="ready"] { background: #DCFCE7; color: #166534; }

    .md-adv-input {
      padding: 5px 10px; border: 1px solid #C8BFA8; border-radius: 6px;
      font-size: 11px; width: 150px; background: #FFFDF7;
    }
    select.md-adv-input {
      appearance: none;
      -webkit-appearance: none;
      padding-right: 26px;
      text-overflow: ellipsis;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12' fill='none' stroke='%235C4C66' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M2.5 4.5L6 8l3.5-3.5'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 8px center;
      background-size: 12px 12px;
    }

    .md-adv-hops { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
    .md-adv-hop {
      padding: 5px 8px; border-radius: 6px; border: 1px solid #DDD5C7; background: #FAF6ED;
      font-size: 11px; display: flex; flex-direction: column; gap: 2px;
    }
    .md-adv-hop[data-status="failed"] { background: #FEF2F2; border-color: #FCA5A5; color: #991B1B; }
    .md-adv-hop[data-status="waiting"] { background: #FFFBEB; border-color: #FCD34D; color: #92400E; }
    .md-adv-hop[data-status="ok"] { background: #F0FDF4; border-color: #86EFAC; color: #166534; }

    .md-adv-list { display: flex; flex-direction: column; gap: 6px; max-height: 220px; overflow-y: auto; }
    .md-adv-item {
      padding: 7px 9px; border-radius: 6px; border: 1px solid #ECE5D8; background: #FFFDF9;
      font-size: 11px; display: flex; justify-content: space-between; gap: 8px;
    }
    .md-adv-item[data-selected="true"] { border-color: #6E1423; background: #FDF4F5; }
    .md-adv-mono { font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 11px; }
    .md-adv-chip-grid { display: flex; flex-wrap: wrap; gap: 6px; max-height: 180px; overflow-y: auto; }
    .md-adv-toggle {
      display: inline-flex; align-items: center; gap: 6px; padding: 4px 9px;
      border-radius: 7px; border: 1px solid #D9CFC1; background: #FAF6ED;
      font-size: 11px; font-weight: 500; cursor: pointer; color: #1A1320;
    }
    .md-adv-toggle[data-on="true"] { border-color: #166534; background: #DCFCE7; color: #14532D; }
    .md-adv-toggle[data-on="false"] { border-color: #E5D9C8; background: #F4EFE6; color: #786A80; text-decoration: line-through; }
    .md-adv-inline-form { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
    .md-adv-inline-form .md-adv-input { width: auto; min-width: 120px; }
  `;
  document.head.appendChild(style);
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null) continue;
    if (k === 'className') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k.startsWith('on') && typeof v === 'function') {
      node.addEventListener(k.slice(2).toLowerCase(), v);
    } else {
      node.setAttribute(k, String(v));
    }
  }
  for (const ch of children) {
    if (ch === null || ch === undefined || typeof ch === 'boolean') continue;
    node.appendChild(typeof ch === 'string' || typeof ch === 'number' ? document.createTextNode(String(ch)) : ch);
  }
  return node;
}

function formatAgeMs(ms) {
  if (!ms || ms <= 0) return '—';
  const sec = Math.max(0, Math.round((Date.now() - ms) / 1000));
  if (sec < 60) return `${sec}s ago`;
  return `${Math.floor(sec / 60)}m ${sec % 60}s ago`;
}

function mcpEffectiveEnabled(id, defaultOn, floorMap, agentMap) {
  const readFlag = (v) => (typeof v === 'boolean' ? v : (v && typeof v.enabled === 'boolean' ? v.enabled : null));
  const own = agentMap ? readFlag(agentMap[id]) : null;
  if (own !== null) return { on: own, source: 'agent' };
  const floor = floorMap ? readFlag(floorMap[id]) : null;
  if (floor !== null) return { on: floor, source: 'floor' };
  return { on: !!defaultOn, source: 'default' };
}

function renderSkillsAndMcpCard(st, store) {
  const roster = Array.isArray(st.rosterAgents) ? st.rosterAgents : [];
  const cfg = st.config || {};
  const target = roster.find((a) => a.id === st.selectedConfigAgentId) || roster[0] || null;
  if (!target) {
    return el('div', { className: 'md-adv-card' }, [
      el('h3', { className: 'md-adv-section-title', text: 'Agent Capabilities · Skills & MCP Connections' }),
      el('div', { className: 'md-adv-mono', text: 'No active agents on roster yet.' }),
    ]);
  }

  const floorMcp = cfg.mcpDefaults || {};
  const agentMcp = (cfg.agentMcp && cfg.agentMcp[target.id]) || {};
  const customList = Array.isArray(cfg.agentCustomMcp?.[target.id]) ? cfg.agentCustomMcp[target.id] : [];
  const skillsOff = new Set(Array.isArray(cfg.agentSkillsOff?.[target.id]) ? cfg.agentSkillsOff[target.id] : []);
  const filterQ = (st.skillFilter || '').trim().toLowerCase();
  const visibleSkills = (Array.isArray(st.skills) ? st.skills : []).filter(
    (s) => !filterQ || s.toLowerCase().includes(filterQ),
  );

  const nameIn = el('input', { className: 'md-adv-input', placeholder: 'mcp name (e.g. canva-work)' });
  const targetIn = el('input', {
    className: 'md-adv-input',
    style: 'min-width:210px;',
    placeholder: 'https://... URL or cmd + args',
  });

  const agentSelect = el(
    'select',
    {
      className: 'md-adv-input',
      style: 'width:auto;min-width:240px;',
      onChange: (e) => store.selectConfigAgent(e.target.value),
    },
    roster.map((a) => {
      const opt = el('option', {
        value: a.id,
        text: `${a.name || a.id} (${a.provider || 'unknown'})`,
      });
      if (a.id === target.id) opt.selected = true;
      return opt;
    }),
  );

  const searchInput = el('input', {
    id: 'md-adv-skill-filter',
    className: 'md-adv-input',
    value: st.skillFilter || '',
    placeholder: 'Filter skills (e.g. brand, hallmark, playwright)…',
    style: 'width:260px;',
    onInput: (e) => store.setSkillFilter(e.target.value),
  });

  const roleList = Array.isArray(st.roleTemplates) ? st.roleTemplates : [];
  const selectedRoleId =
    st.selectedRoleTemplateId || (roleList[0] ? roleList[0].id : '');
  const selectedRole = roleList.find((tpl) => tpl.id === selectedRoleId) || roleList[0] || null;
  const roleSelect = el(
    'select',
    {
      className: 'md-adv-input',
      style: 'width:auto;min-width:240px;',
      onChange: (e) => store.selectRoleTemplate(e.target.value),
    },
    roleList.map((tpl) => {
      const opt = el('option', {
        value: tpl.id,
        text: tpl.name || tpl.id,
      });
      if (tpl.id === selectedRoleId) opt.selected = true;
      return opt;
    }),
  );

  return el('div', { className: 'md-adv-card', 'data-agent-capabilities': target.id }, [
    el('div', { className: 'md-adv-node-head', style: 'flex-wrap:wrap;gap:8px;' }, [
      el('h3', {
        className: 'md-adv-section-title',
        text: `Agent Skills & MCP Connections (${target.provider || 'unknown'})`,
      }),
      el('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;' }, [
        agentSelect,
        el('button', {
          type: 'button',
          className: 'md-adv-btn md-adv-btn-primary',
          text: 'Restart Agent to Apply',
          onClick: () => store.restartConfiguredAgent(target),
        }),
      ]),
    ]),

    roleList.length > 0 && el('div', { style: 'display:flex;flex-direction:column;gap:4px;margin:2px 0 6px;' }, [
      el('div', { className: 'md-adv-inline-form' }, [
        el('span', { style: 'font-size:11.5px;color:#52445C;font-weight:600;', text: 'Predefined Role Profile:' }),
        roleSelect,
        el('button', {
          type: 'button',
          className: 'md-adv-btn md-adv-btn-light',
          text: 'Apply Role Profile',
          onClick: () => store.applyRoleToAgent(target, roleSelect.value),
        }),
      ]),
      selectedRole && el('div', {
        className: 'md-adv-mono',
        style: 'color:#5C4C66;',
        text: [
          selectedRole.description || '',
          Array.isArray(selectedRole.profileEngines) && selectedRole.profileEngines.length
            ? `[profiles: ${selectedRole.profileEngines.join(', ')}]`
            : '',
        ].filter(Boolean).join(' · '),
      }),
    ]),

    el('div', { style: 'font-size:11.5px;color:#52445C;font-weight:600;', text: 'Built-in & Remote MCP Servers (click to toggle per-agent)' }),
    el(
      'div',
      { className: 'md-adv-chip-grid' },
      (st.mcpBuiltins || []).map((entry) => {
        const eff = mcpEffectiveEnabled(entry.id, entry.defaultOn, floorMcp, agentMcp);
        return el('button', {
          type: 'button',
          className: 'md-adv-toggle',
          'data-on': eff.on ? 'true' : 'false',
          title: entry.url ? `Remote HTTP: ${entry.url} (${eff.source})` : `Local stdio (${eff.source})`,
          onClick: () =>
            store.updateAgentSetting(
              { agentId: target.id, kind: 'mcp', key: entry.id, value: !eff.on },
              `MCP '${entry.id}' ${!eff.on ? 'enabled' : 'disabled'} for ${target.name || target.id}. Restart agent to apply.`,
            ),
        }, [
          el('span', { text: `${eff.on ? '✓' : '✕'} ${entry.id}` }),
          entry.url && el('span', { className: 'md-adv-mono', text: 'http' }),
        ]);
      }),
    ),

    customList.length > 0 && el(
      'div',
      { className: 'md-adv-chip-grid' },
      customList.map((c) => {
        const cname = c.name || c.id;
        return el('button', {
          type: 'button',
          className: 'md-adv-toggle',
          'data-on': c.enabled !== false ? 'true' : 'false',
          title: c.url ? `Custom URL: ${c.url}` : `Custom cmd: ${c.command || ''} ${(c.args || []).join(' ')}`,
          onClick: () =>
            store.updateAgentSetting(
              { agentId: target.id, kind: 'customMcp', key: cname, value: null },
              `Removed custom MCP '${cname}' from ${target.name || target.id}.`,
            ),
        }, [
          el('span', { text: `Custom: ${cname} ✕` }),
        ]);
      }),
    ),

    el('div', { className: 'md-adv-inline-form' }, [
      nameIn,
      targetIn,
      el('button', {
        type: 'button',
        className: 'md-adv-btn md-adv-btn-light',
        text: '+ Add Custom MCP',
        onClick: () => {
          const name = nameIn.value.trim();
          const raw = targetIn.value.trim();
          if (!name || !raw) return;
          const isUrl = raw.startsWith('http://') || raw.startsWith('https://');
          const parts = raw.split(/\s+/).filter(Boolean);
          const value = isUrl
            ? { name, url: raw, enabled: true }
            : { name, command: parts[0], args: parts.slice(1), enabled: true };
          store.updateAgentSetting(
            { agentId: target.id, kind: 'customMcp', key: name, value },
            `Added custom MCP '${name}' for ${target.name || target.id}. Restart agent to apply.`,
          );
        },
      }),
    ]),

    el('div', { className: 'md-adv-node-head', style: 'margin-top:4px;flex-wrap:wrap;gap:8px;' }, [
      el('div', {
        style: 'font-size:11.5px;color:#52445C;font-weight:600;',
        text: `Skills Synced to ${target.provider || 'agent'} (${(st.skills || []).length - skillsOff.size}/${(st.skills || []).length} active)`,
      }),
      searchInput,
    ]),
    el(
      'div',
      { className: 'md-adv-chip-grid' },
      visibleSkills.map((skillName) => {
        const active = !skillsOff.has(skillName);
        return el('button', {
          type: 'button',
          className: 'md-adv-toggle',
          'data-on': active ? 'true' : 'false',
          onClick: () =>
            store.updateAgentSetting(
              { agentId: target.id, kind: 'skillOff', key: skillName, value: active },
              `Skill '${skillName}' ${active ? 'disabled' : 'enabled'} for ${target.name || target.id}. Restart agent to sync.`,
            ),
        }, [
          el('span', { text: `${active ? '✓' : '✕'} ${skillName}` }),
        ]);
      }),
    ),
  ]);
}

export function mountAdvanceFlow(store) {
  ensureStyles();

  const datalist = document.getElementById(DATALIST_ID) || el('datalist', { id: DATALIST_ID });
  if (!datalist.parentNode) document.body.appendChild(datalist);

  let launcher = document.getElementById(LAUNCHER_ID);
  if (!launcher) {
    launcher = el('button', {
      id: LAUNCHER_ID,
      type: 'button',
      'data-level': 'green',
      title: 'Open Advance Pipeline Diagnostics (Alt+A)',
      onClick: () => store.setOpen(!store.state.open),
    }, [
      el('span', { className: 'dot' }),
      el('span', { text: 'Advance' }),
      el('span', { className: 'badge', text: 'OK' }),
    ]);
  }

  function syncLauncherPlacement() {
    const topbar = document.querySelector('[data-pro-topbar]');
    if (topbar) {
      launcher.setAttribute('data-docked', 'topbar');
      const modeSwitch = topbar.querySelector('[data-pro-mode-switch]');
      if (modeSwitch && launcher.parentNode !== topbar) {
        topbar.insertBefore(launcher, modeSwitch);
      } else if (!modeSwitch && launcher.parentNode !== topbar) {
        topbar.appendChild(launcher);
      }
      return;
    }
    launcher.removeAttribute('data-docked');
    if (launcher.parentNode !== document.body) {
      document.body.appendChild(launcher);
    }
  }

  syncLauncherPlacement();
  if (typeof MutationObserver !== 'undefined') {
    let queued = false;
    const obs = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      queueMicrotask(() => {
        queued = false;
        syncLauncherPlacement();
      });
    });
    obs.observe(document.body, { childList: true, subtree: true });
  }

  let drawer = document.getElementById(DRAWER_ID);
  if (!drawer) {
    drawer = el('div', {
      id: DRAWER_ID,
      role: 'dialog',
      'aria-label': 'Advance Pipeline Diagnostics',
      onClick: (e) => {
        if (e.target === drawer) store.setOpen(false);
      },
    });
    document.body.appendChild(drawer);
  }

  window.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && store.state.open) {
      store.setOpen(false);
    } else if (ev.altKey && (ev.key === 'a' || ev.key === 'A')) {
      ev.preventDefault();
      store.setOpen(!store.state.open);
    }
  });

  function render(st) {
    const snap = st.snapshot;
    const overall = snap?.overall || 'green';
    const nodes = Array.isArray(snap?.nodes) ? snap.nodes : [];
    const issueCount = nodes.filter((n) => n.level !== 'green').length;

    launcher.setAttribute('data-level', overall);
    const badge = launcher.querySelector('.badge');
    if (badge) {
      badge.textContent = issueCount > 0 ? `${issueCount} alert${issueCount > 1 ? 's' : ''}` : 'Healthy';
    }

    drawer.setAttribute('data-open', st.open ? 'true' : 'false');
    if (!st.open) return;

    datalist.innerHTML = '';
    for (const m of st.models) {
      datalist.appendChild(el('option', { value: m }));
    }

    const provList = Array.isArray(st.providers?.capabilities)
      ? st.providers.capabilities
      : (Array.isArray(st.providers?.providers) ? st.providers.providers : []);
    const installedProviders = provList
      .filter((p) => p.detectedVersion)
      .map((p) => {
        const dv = p.detectedVersion;
        const ver = typeof dv === 'string' ? dv : `${dv.major}.${dv.minor}.${dv.patch}`;
        return `${p.displayName} v${ver}`;
      });

    const selectedNode = nodes.find((n) => n.id === st.selectedNodeId) || nodes[0] || null;
    const traces = Array.isArray(snap?.traces) ? [...snap.traces].reverse() : [];
    const selectedTrace = traces.find((t) => t.traceId === st.selectedTraceId) || traces[0] || null;
    const agents = Array.isArray(snap?.agents) ? snap.agents : [];
    const actions = Array.isArray(snap?.policyActions) ? [...snap.policyActions].reverse() : [];

    try {
      const shell = el('div', { className: 'md-adv-shell' }, [
      // Header
      el('div', { className: 'md-adv-header' }, [
        el('div', { className: 'md-adv-title-wrap' }, [
          el('h2', { className: 'md-adv-title', text: 'Advance · Flow & Supervisor Telemetry' }),
          el('span', { className: 'md-adv-pill', 'data-level': overall, text: overall.toUpperCase() }),
          snap && el('span', {
            className: 'md-adv-mono',
            text: snap.godHealthy ? 'god: healthy' : 'god: DEGRADED (dispatches paused)',
          }),
        ]),
        el('div', { className: 'md-adv-actions' }, [
          el('button', {
            type: 'button',
            className: 'md-adv-btn',
            text: st.loading ? 'Refreshing…' : 'Refresh',
            onClick: () => store.refresh(),
          }),
          el('button', {
            type: 'button',
            className: 'md-adv-btn md-adv-btn-primary',
            text: 'Prune Logs & Crashes',
            onClick: () => store.pruneLogs(),
          }),
          el('button', {
            type: 'button',
            className: 'md-adv-btn',
            text: 'Close',
            onClick: () => store.setOpen(false),
          }),
        ]),
      ]),

      // Body
      el('div', { className: 'md-adv-body' }, [
        st.error && el('div', { className: 'md-adv-banner error', text: st.error }),
        st.lastActionMsg && el('div', { className: 'md-adv-banner', text: st.lastActionMsg }),

        el('div', { className: 'md-adv-banner' }, [
          el('span', {
            text: installedProviders.length
              ? `Detected CLIs: ${installedProviders.join(' · ')}`
              : 'Probing local CLIs (/api/v1/providers)…',
          }),
          el('span', {
            className: 'md-adv-mono',
            text: snap?.generatedAtMs ? `Updated ${formatAgeMs(snap.generatedAtMs)}` : '',
          }),
        ]),

        // 8-Node Pipeline Graph
        el('div', {}, [
          el('h3', { className: 'md-adv-section-title', text: 'End-to-End Subsystem Health (click any node to inspect)' }),
          el('div', { className: 'md-adv-graph' }, nodes.map((n, idx) =>
            el('button', {
              type: 'button',
              className: 'md-adv-node',
              'data-node-id': n.id,
              'data-level': n.level,
              'data-selected': selectedNode?.id === n.id ? 'true' : 'false',
              onClick: () => store.selectNode(n.id),
            }, [
              el('div', { className: 'md-adv-node-head' }, [
                el('span', { className: 'md-adv-node-label', text: `${idx + 1}. ${n.label}` }),
                el('span', { className: 'md-adv-node-dot', 'data-level': n.level }),
              ]),
              el('div', { className: 'md-adv-node-reason', text: n.reason }),
            ]),
          )),
        ]),

        selectedNode && el('div', { className: 'md-adv-card' }, [
          el('div', { className: 'md-adv-node-head' }, [
            el('strong', { text: `Inspector · ${selectedNode.label} (${selectedNode.level.toUpperCase()})` }),
            el('span', { className: 'md-adv-mono', text: selectedNode.reason }),
          ]),
          selectedNode.metrics && el('pre', {
            className: 'md-adv-mono',
            style: 'margin:0;white-space:pre-wrap;color:#433650;',
            text: JSON.stringify(selectedNode.metrics, null, 2),
          }),
        ]),

        // Agents & Recovery + Traces
        el('div', { className: 'md-adv-grid-2' }, [
          // Left: Agent Supervisor States + One-Click Recovery
          el('div', { className: 'md-adv-card' }, [
            el('h3', { className: 'md-adv-section-title', text: `Managed Agents (${agents.length}) · Two-Way Recovery` }),
            agents.length === 0
              ? el('div', { className: 'md-adv-mono', text: 'No active agent sessions recorded yet.' })
              : el('table', { className: 'md-adv-table' }, [
                  el('thead', {}, [
                    el('tr', {}, [
                      el('th', { text: 'Agent' }),
                      el('th', { text: 'FSM State' }),
                      el('th', { text: 'Detail / Open Tool' }),
                      el('th', { text: 'Recover' }),
                    ]),
                  ]),
                  el('tbody', {}, agents.map((ag) => {
                    const modelInput = el('input', {
                      className: 'md-adv-input',
                      list: DATALIST_ID,
                      placeholder: 'optional new model…',
                    });
                    const detail = ag.quotaReason
                      || ag.breakerReason
                      || ag.crashReason
                      || (ag.activeTool ? `${ag.activeTool.toolName} (${Math.round((Date.now() - ag.activeTool.startedAtMs) / 1000)}s)` : ag.lastHookEvent || '—');
                    return el('tr', {}, [
                      el('td', {}, [
                        el('strong', { text: ag.agentId }),
                        el('div', { className: 'md-adv-mono', text: ag.provider || 'unknown' }),
                      ]),
                      el('td', {}, [
                        el('span', { className: 'md-adv-fsm', 'data-fsm': ag.fsm, text: ag.fsm }),
                      ]),
                      el('td', { className: 'md-adv-mono', text: detail }),
                      el('td', {}, [
                        el('div', { style: 'display:flex;gap:5px;align-items:center;' }, [
                          modelInput,
                          el('button', {
                            type: 'button',
                            className: 'md-adv-btn md-adv-btn-light',
                            text: 'Recover',
                            onClick: () => store.recoverAgent(ag.agentId, modelInput.value.trim() || null),
                          }),
                        ]),
                      ]),
                    ]);
                  })),
                ]),
          ]),

          // Right: Flow Traces & Policy Actions
          el('div', { className: 'md-adv-card' }, [
            el('h3', { className: 'md-adv-section-title', text: `Request Flow Traces (${traces.length})` }),
            traces.length === 0
              ? el('div', { className: 'md-adv-mono', text: 'Spawn or assign a task to inspect live hop traces.' })
              : el('div', { className: 'md-adv-list' }, traces.slice(0, 10).map((t) =>
                  el('button', {
                    type: 'button',
                    className: 'md-adv-item',
                    'data-selected': selectedTrace?.traceId === t.traceId ? 'true' : 'false',
                    onClick: () => store.selectTrace(t.traceId),
                  }, [
                    el('span', { text: `${t.agentId || 'hive'} · ${t.subject}` }),
                    el('span', { className: 'md-adv-mono', text: `${(t.hops || []).length} hops` }),
                  ]),
                )),
            selectedTrace && el('div', { className: 'md-adv-hops' }, (selectedTrace.hops || []).map((h) =>
              el('div', { className: 'md-adv-hop', 'data-status': h.status }, [
                el('strong', { text: `${h.stage} (${h.status})` }),
                el('span', { className: 'md-adv-mono', text: h.detail || (h.durationMs != null ? `${h.durationMs}ms` : 'active') }),
              ]),
            )),
            el('h3', { className: 'md-adv-section-title', style: 'margin-top:6px;', text: `Watchdog & Policy Audit (${actions.length})` }),
            actions.length === 0
              ? el('div', { className: 'md-adv-mono', text: 'No policy interventions recorded.' })
              : el('div', { className: 'md-adv-list' }, actions.slice(0, 12).map((act) =>
                  el('div', { className: 'md-adv-item' }, [
                    el('span', { text: `[${act.kind}] ${act.agentId}: ${act.detail}` }),
                    el('span', { className: 'md-adv-mono', text: formatAgeMs(act.atMs) }),
                  ]),
                )),
          ]),
        ]),

        renderSkillsAndMcpCard(st, store),
      ]),
    ]);

      const hadSkillFocus = document.activeElement?.id === 'md-adv-skill-filter';
      const selPos = hadSkillFocus ? document.activeElement.selectionStart : null;
      drawer.innerHTML = '';
      drawer.appendChild(shell);
      if (hadSkillFocus) {
        const nextFilter = document.getElementById('md-adv-skill-filter');
        if (nextFilter) {
          nextFilter.focus();
          if (typeof selPos === 'number') nextFilter.setSelectionRange(selPos, selPos);
        }
      }
    } catch (err) {
      drawer.innerHTML = '';
      drawer.appendChild(el('div', { className: 'md-adv-shell' }, [
        el('div', { className: 'md-adv-header' }, [
          el('h2', { className: 'md-adv-title', text: 'Advance · Flow & Supervisor Telemetry' }),
          el('button', {
            type: 'button',
            className: 'md-adv-btn',
            text: 'Close',
            onClick: () => store.setOpen(false),
          }),
        ]),
        el('div', { className: 'md-adv-body' }, [
          el('div', { className: 'md-adv-banner error', text: `Render error: ${err?.message || err}` }),
        ]),
      ]));
    }
  }

  return store.subscribe(render);
}
