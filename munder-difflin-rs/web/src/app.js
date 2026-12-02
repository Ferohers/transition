/**
 * Entry module bootstrapping Diagnostics Store and Queue Guard alongside
 * the existing office canvas & React app. Advance renders natively inside ProShell.
 */

import { createDiagnosticsStore } from './diagnostics-store.js';
import { attachQueueGuard } from './queue-guard.js';

function boot() {
  const store = createDiagnosticsStore();
  attachQueueGuard(store);
  store.start();
  window.__mdAdvanceStore = store;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
