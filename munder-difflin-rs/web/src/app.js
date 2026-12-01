/**
 * Clean named entry module bootstrapping Diagnostics Store, Queue Guard,
 * and Advance Tab UI alongside the existing office canvas & React app.
 */

import { createDiagnosticsStore } from './diagnostics-store.js';
import { attachQueueGuard } from './queue-guard.js';
import { mountAdvanceFlow } from './advance-flow.js';

function boot() {
  const store = createDiagnosticsStore();
  attachQueueGuard(store);
  mountAdvanceFlow(store);
  store.start();
  window.__mdAdvanceStore = store;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
