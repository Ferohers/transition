import assert from 'node:assert/strict';
import test from 'node:test';
import { registrationMode, oauthChanges, oauthDraft, isLeonardoUrl, leonardoPreset, leonardoRegistration } from '../src/mcp-oauth.js';

const url = 'https://mcp.leonardo.ai/v2/mcp';

test('Leonardo preset uses the existing global alias without duplicating the endpoint', () => {
  assert.deepEqual(leonardoPreset([]), { name: 'leonardo-ai', url, registered: false });
  const servers = [
    { scope: 'agent:designer', name: 'private', target: url },
    { scope: 'global', name: 'leonardo', target: url + '/', registeredClient: true },
  ];
  assert.deepEqual(leonardoPreset(servers), { name: 'leonardo', url: url + '/', registered: true });
  for (const other of [url + '?x=1', url + '.test', 'https://mcp.leonardo.ai/v1/mcp', 'https://example.org/' + url]) {
    assert.equal(isLeonardoUrl(other), false);
  }
});

test('Leonardo registration uses public OpenCode V2 fields only', () => {
  assert.deepEqual(leonardoRegistration(' example '), {
    client_id: 'example', callback_port: 8787, redirect_uri: 'http://localhost:8787/callback',
    scope: 'mcp.generate mcp.assets mcp.agent offline_access',
  });
});

test('registration is optional per server and only resets on an explicit switch', () => {
  const draft = oauthDraft('https://example.org/mcp');
  assert.deepEqual(oauthChanges(draft, false, false), {});
  assert.deepEqual(oauthChanges(draft, true, true), {});
  assert.deepEqual(oauthChanges({ ...draft, enabled: false }, false, true), { resetOAuth: true });
  assert.throws(() => oauthChanges({ ...draft, edited: true }, true, true), /public client ID/);
  assert.throws(() => oauthChanges(draft, true, false), /public client ID/);
  draft.id = 'office-test';
  assert.deepEqual(oauthChanges(draft, true, false), { oauth: { client_id: 'office-test' } });
  assert.deepEqual(oauthChanges({ ...oauthDraft(url), id: draft.id }, true, false),
    { oauth: leonardoRegistration(draft.id) });
});

test('custom callbacks use their own loopback port and scopes', () => {
  const draft = { ...oauthDraft(), id: 'office', redirect: 'http://127.0.0.1:6423/auth', scope: ' read  write ' };
  assert.deepEqual(oauthChanges(draft, true, false), { oauth: {
    client_id: 'office', callback_port: 6423, redirect_uri: draft.redirect, scope: 'read write',
  } });
  for (const redirect of ['https://example.org', 'http://localhost', 'http://localhost:0/',
    'http://localhost:8787.evil.org/', 'http://foo@localhost:8888/', 'http://localhost:8888/?q=1']) {
    assert.throws(() => oauthChanges({ ...draft, redirect }, true, false), /callback URL/);
  }
});

test('reopening a saved automatic Leonardo server keeps the switch off', () => {
  const saved = { scope: 'global', name: 'leo', target: url, registeredClient: false };
  assert.deepEqual(registrationMode([saved], 'leo', url), { registered: false, enabled: false });
  assert.deepEqual(registrationMode([], 'leo', url), { registered: false, enabled: true });
  assert.deepEqual(registrationMode([{ ...saved, registeredClient: true }], 'leo', url, false),
    { registered: true, enabled: false });
});
