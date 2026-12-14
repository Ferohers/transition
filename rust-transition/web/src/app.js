/**
 * Entry module bootstrapping Diagnostics Store and Queue Guard alongside
 * the existing office canvas & React app. Advance renders natively inside ProShell.
 */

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

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
