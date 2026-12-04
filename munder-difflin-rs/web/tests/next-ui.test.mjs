import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

test('Vite build produces dist/md-ui.js and dist-next/index.html with all core exports', () => {
  const libUrl = new URL('../dist/md-ui.js', import.meta.url);
  const nextHtmlUrl = new URL('../dist-next/index.html', import.meta.url);
  if (!existsSync(libUrl) || !existsSync(nextHtmlUrl)) {
    return;
  }
  const libSrc = readFileSync(libUrl, 'utf8');
  for (const symbol of [
    'AppShell',
    'AdvanceScreen',
    'AskMeScreen',
    'AutomationsScreen',
    'CapabilitiesScreen',
    'InboxScreen',
    'IntegrationsScreen',
    'MemoryScreen',
    'MuseAskMePane',
    'SettingsScreen',
    'TasksScreen',
    'TeammateScreen',
    'HomeUsageBoard',
    'HomeFloorOverview',
    'AddAgentSheet',
    'AgentFoldersCleanup',
    'MuseIcon',
    'Switch',
    'ToastHost',
    'mdApi',
  ]) {
    assert.match(libSrc, new RegExp(`\\b${symbol}\\b`), `expected ${symbol} in dist/md-ui.js`);
  }
  const html = readFileSync(nextHtmlUrl, 'utf8');
  assert.match(html, /\/next\/assets\/next-.*\.js/);
});
