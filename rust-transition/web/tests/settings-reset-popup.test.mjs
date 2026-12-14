import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const webDir = join(here, '..');

test('Settings Reset & Start Over renders as a flat-themed popup overlay instead of replacing the screen', () => {
  const settingsJs = readFileSync(join(webDir, 'assets', 'office-settings.js'), 'utf8');
  const indexHtml = readFileSync(join(webDir, 'index.html'), 'utf8');

  // Reset confirmation must be a centered alertdialog popup using flat Settings controls,
  // not a ternary branch replacing the entire Settings body.
  assert.match(settingsJs, /"data-settings-reset-dialog":\s*"1"/);
  assert.match(settingsJs, /role:\s*"alertdialog"/);
  assert.match(settingsJs, /const resetPopup = confirming &&/);
  assert.match(settingsJs, /const flatPopupCard = \(width\) => \(\{[\s\S]*?borderRadius:\s*0,/);
  assert.match(settingsJs, /const flatBtnStyle = \{\s*borderRadius:\s*0\s*\};/);

  // Footer & popup controls share flat border-radius: 0 while keeping [data-settings-flat] unique to the active pane.
  const flatPaneMatches = settingsJs.match(/"data-settings-flat":\s*"1"/g) || [];
  assert.equal(flatPaneMatches.length, 1, 'data-settings-flat must stay unique on the active Settings pane');
  assert.match(indexHtml, /\[data-settings-flat-controls\]\s+button:not\(\[role="switch"\]\)/);
});

test('Browser capability UI does not reference spoofed chromiumAvailable or Chrome for Testing', () => {
  const capsJs = readFileSync(join(webDir, 'assets', 'office-capabilities.js'), 'utf8');
  const i18nJs = readFileSync(join(webDir, 'assets', 'index-ChdtDDPz.js'), 'utf8');

  assert.equal(capsJs.includes('chromiumAvailable'), false);
  assert.equal(i18nJs.includes('Chrome for Testing'), false);
});

test('Reset suppresses WS state churn before reload and onboarding completion avoids HivePicker flash', () => {
  const cthWeb = readFileSync(join(webDir, 'cth-web.js'), 'utf8');
  const appBundle = readFileSync(join(webDir, 'assets', 'index--nBMM_aP.js'), 'utf8');

  assert.match(cthWeb, /onEventMessage:\s*\(channel,\s*payload\)\s*=>\s*\{\s*if\s*\(resettingLocally\)\s*return\s*false;/);
  assert.match(appBundle, /if\s*\(!onboardingDoneRef\.current\s*&&\s*c\?\.onboardingComplete\)\s*setHiveOpened\(true\);/);
});

test('Sleeping tab wake probes/reconnects WS and reconciles sleeping agents to avoid empty terminals', () => {
  const wsClient = readFileSync(join(webDir, 'src', 'ws-client.js'), 'utf8');
  const cthWeb = readFileSync(join(webDir, 'cth-web.js'), 'utf8');
  const appBundle = readFileSync(join(webDir, 'assets', 'index--nBMM_aP.js'), 'utf8');

  assert.match(wsClient, /function wake\(\)/);
  assert.match(wsClient, /JSON\.stringify\(\{\s*type:\s*'ping'\s*\}\)/);
  assert.match(cthWeb, /const handleTabWake = \(\) =>/);
  assert.match(cthWeb, /wsClient\.wake\(\)/);
  assert.match(appBundle, /window\.cth\.onHiveAgentSlept\?\./);
  assert.match(appBundle, /entry\.streamCursor = \{\}/);
});
