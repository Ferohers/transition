import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CLEAR_ROWS,
  EXPIRE_OPTIONS,
  formatBytes,
  normalizeBrowserUrl,
} from '../src/agent-browser-settings.js';

test('formatBytes formats byte sizes cleanly', () => {
  assert.equal(formatBytes(0), '0 B');
  assert.equal(formatBytes(512), '512 B');
  assert.equal(formatBytes(2048), '2.0 KB');
  assert.equal(formatBytes(3 * 1024 * 1024), '3.0 MB');
});

test('normalizeBrowserUrl prepends https and blocks non-http schemes', () => {
  assert.equal(normalizeBrowserUrl(''), '');
  assert.equal(normalizeBrowserUrl('linkedin.com'), 'https://linkedin.com');
  assert.equal(normalizeBrowserUrl('https://x.com/home'), 'https://x.com/home');
  assert.equal(normalizeBrowserUrl('file:///etc/passwd'), null);
  assert.equal(normalizeBrowserUrl('javascript:alert(1)'), null);
});

test('clear scopes and expiry options cover cookies, storage, history, downloads, and sessions', () => {
  assert.deepEqual(
    CLEAR_ROWS.map((r) => r.scope),
    ['cookies', 'storage', 'history', 'downloads', 'agent_sessions'],
  );
  assert.ok(EXPIRE_OPTIONS.some((o) => o.value === 365));
  assert.ok(EXPIRE_OPTIONS.some((o) => o.value === 0));
});
