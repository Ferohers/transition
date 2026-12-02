/**
 * Pro screen route parsers, cloud office screen IDs, teammate sidebar rows,
 * and navigation event dispatch extracted from legacy frontend bundle.
 */

export const PROJECT_PREFIX = 'project:';
export const TEAMMATE_PREFIX = 'teammate:';
export const TEAM_ROW = 'team';
export const PRO_HOME = 'home';
export const PRO_NAVIGATE_EVENT = 'cth:pro-navigate';

export const PRO_SCREENS = [
  'home',
  'tasks',
  'inbox',
  'automations',
  'memory',
  'capabilities',
  'integrations',
  'advance',
  'agents',
  'temps',
];
export const PRO_PAGES = ['profile', 'settings', 'updates', 'billing'];
export const PRO_FULL_SCREENS = ['workbench'];

export const projectScreen = (side, key) => `${PROJECT_PREFIX}${side}:${key}`;

export function projectOf(screen) {
  if (typeof screen !== 'string' || !screen.startsWith(PROJECT_PREFIX)) return null;
  const rest = screen.slice(PROJECT_PREFIX.length);
  const side = rest.startsWith('here:') ? 'here' : rest.startsWith('cloud:') ? 'cloud' : null;
  if (!side) return null;
  const key = rest.slice(side.length + 1);
  return key ? { side, key } : null;
}

export const hereRows = (rows) => rows.filter((r) => r.local !== null);
export const cloudRows = (rows, officeId) => rows.filter((r) => r.cloud?.officeId === officeId);

export function whenShort(ms, lang, now = Date.now()) {
  const loc = lang === 'en' ? 'en-GB' : lang;
  const d = new Date(ms);
  try {
    if (d.toDateString() === new Date(now).toDateString()) {
      return d.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' });
    }
    return d.toLocaleString(loc, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  } catch {
    return d.toISOString().slice(0, 16).replace('T', ' ');
  }
}

export function cloudPtyOf(screen) {
  return /^cloud:[^/\s]+\/[^/\s]+$/.test(screen) ? screen : null;
}

export function officeTempsScreen(officeId) {
  return `cloud:temps:${officeId}`;
}

export function officeTempsOf(screen) {
  return /^cloud:temps:[^/\s]+$/.test(screen) ? screen.slice('cloud:temps:'.length) : null;
}

export function officeAgentsScreen(officeId) {
  return `cloud:agents:${officeId}`;
}

export function officeAgentsOf(screen) {
  return /^cloud:agents:[^/\s]+$/.test(screen) ? screen.slice('cloud:agents:'.length) : null;
}

export function officeProjectsScreen(officeId) {
  return `cloud:projects:${officeId}`;
}

export function officeProjectsOf(screen) {
  return /^cloud:projects:[^/\s]+$/.test(screen) ? screen.slice('cloud:projects:'.length) : null;
}

export function teammateScreen(memberId) {
  return `${TEAMMATE_PREFIX}${memberId}`;
}

export function teammateIdOf(screen) {
  if (typeof screen !== 'string' || !screen.startsWith(TEAMMATE_PREFIX)) return null;
  return screen.slice(TEAMMATE_PREFIX.length) || null;
}

export function isProScreen(id) {
  if (typeof id !== 'string') return false;
  return (
    id.startsWith('agent:') ||
    teammateIdOf(id) !== null ||
    cloudPtyOf(id) !== null ||
    officeTempsOf(id) !== null ||
    officeAgentsOf(id) !== null ||
    officeProjectsOf(id) !== null ||
    projectOf(id) !== null ||
    PRO_SCREENS.includes(id) ||
    PRO_PAGES.includes(id) ||
    PRO_FULL_SCREENS.includes(id)
  );
}

const wholeCount = (n) => (typeof n === 'number' && Number.isFinite(n) && n > 0 ? Math.floor(n) : 0);

export function teamListRows(seamRows, mates, unread) {
  const out = [];
  const team = seamRows.find((r) => r.id === TEAM_ROW);
  if (team) {
    out.push({ kind: 'team', id: team.id, label: team.label });
    const seen = new Set();
    for (const m of mates) {
      if (!m.id || m.isSelf || seen.has(m.id)) continue;
      seen.add(m.id);
      out.push({
        kind: 'mate',
        id: teammateScreen(m.id),
        memberId: m.id,
        name: m.name,
        presence: m.presence,
        unread: wholeCount(unread[m.id]),
      });
    }
  }
  for (const r of seamRows) {
    if (r.id !== TEAM_ROW) {
      out.push({ kind: 'seam', id: r.id, label: r.label, count: wholeCount(r.count) });
    }
  }
  return out;
}

export function teamRowsUnderFold(rows) {
  return rows.filter((r) => r.kind === 'mate');
}

export function teamUnreadUnderFold(rows) {
  let total = 0;
  for (const r of rows) if (r.kind === 'mate') total += r.unread;
  return total;
}

export function teamFoldHolds(rows, current) {
  return teamRowsUnderFold(rows).some((r) => r.id === current);
}

const knownMates = new Map();

export function rememberTeammates(mates) {
  knownMates.clear();
  for (const m of mates) if (m.id && !m.isSelf) knownMates.set(m.id, m);
}

export function knownTeammate(memberId) {
  return knownMates.get(memberId) ?? null;
}

export function findTeammate(memberId, roster, known) {
  const fresh = roster.teammates.find((m) => m.id === memberId && !m.isSelf);
  if (fresh) return { state: 'ready', mate: fresh };
  if (!roster.loading && !roster.error) return { state: 'gone' };
  if (known && known.id === memberId && !known.isSelf) return { state: 'ready', mate: known };
  return roster.loading ? { state: 'waiting' } : { state: 'gone' };
}

let wantedTab = null;

export function requestTeammateTab(memberId, tab) {
  wantedTab = { memberId, tab };
}

export function takeTeammateTab(memberId) {
  if (!wantedTab || wantedTab.memberId !== memberId) return null;
  const tab = wantedTab.tab;
  wantedTab = null;
  return tab;
}

export function proNavigate(screen) {
  window.dispatchEvent(new CustomEvent(PRO_NAVIGATE_EVENT, { detail: { screen } }));
}
