/**
 * Entry module bootstrapping Diagnostics Store and Queue Guard alongside
 * the existing office canvas & React app. Advance renders natively inside ProShell.
 */

import { officeReady } from '../cth-web.js';
import { createDiagnosticsStore } from './diagnostics-store.js';
import { attachQueueGuard } from './queue-guard.js';

function boot() {
  if (window.__mdAdvanceStoreStarted) return;
  const store = window.__mdAdvanceStore || createDiagnosticsStore();
  window.__mdAdvanceStore = store;
  window.__mdAdvanceStoreStarted = true;
  attachQueueGuard(store);
  store.start();
}

// The UI store reads the roster synchronously at module evaluation. Preload
// the bundle in parallel, but let the bridge install the snapshot first.
if (await officeReady) {
  await import('../assets/index--nBMM_aP.js');
  boot();
} else {
  const hint = document.querySelector('#cth-splash .hint');
  if (hint) {
    const retry = document.createElement('button');
    retry.textContent = 'Retry';
    retry.onclick = () => location.reload();
    hint.replaceChildren('Office could not load the agent list. ', retry);
  }
}
