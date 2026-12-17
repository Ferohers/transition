import assert from 'node:assert/strict';
import test from 'node:test';
import { allowLiveRequest } from './scenario.mjs';

test('live confirmation can load Office without acknowledging operator notifications', () => {
  const office = new URL('http://127.0.0.1:13110');
  const allowed = (path, method = 'GET') => allowLiveRequest(office, method, new URL(path, office));
  for (const path of ['/', '/office-static/release/src/app.js', '/assets/logo.svg', '/api/v1/startup',
    '/api/v1/pty/list', '/api/v1/hive/ended-agents']) {
    assert.equal(allowed(path), true, path);
    assert.equal(allowed(path, 'POST'), false, path);
  }
  for (const path of [
    '/api/v1/diagnostics/blockers?markSeen=true',
    '/api/v1/catalog/models?refresh=true',
    '/api/v1/hive/tasks',
    '/api/v1/startup?refresh=true',
    '/office-static/../api/v1/hive/tasks',
    'http://127.0.0.1:3110/api/v1/startup',
    'https://other.invalid/assets/logo.svg',
  ]) {
    assert.equal(allowed(path), false, path);
    assert.equal(allowed(path, 'HEAD'), false, path);
  }
});
