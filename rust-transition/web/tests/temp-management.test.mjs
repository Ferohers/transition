import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_TEMP_SHORTCUTS,
  normalizeTempShortcuts,
  slugifyShortcutId,
  toServerShortcutPayload,
  validateShortcutDraft,
} from '../src/temp-management.js';

test('default temp shortcuts are enabled by default', () => {
  assert.equal(DEFAULT_TEMP_SHORTCUTS.length, 3);
  assert.ok(DEFAULT_TEMP_SHORTCUTS.every((s) => s.enabled === true && s.builtIn === true));
  const list = normalizeTempShortcuts(undefined);
  assert.deepEqual(
    list.map((s) => s.id),
    ['integration-post', 'agy-image', 'quick-research'],
  );
});

test('normalizeTempShortcuts strips legacy providers and clamps safety caps', () => {
  const list = normalizeTempShortcuts([
    {
      id: 'My Post!',
      label: 'My Post',
      enabled: true,
      whenToUse: 'Post quickly',
      provider: 'claude',
      outputMode: 'summary',
      deliverableContract: 'Return status',
      maxToolCalls: 9999,
      tokenCap: 99999999,
    },
    {
      id: 'my-post',
      label: 'Duplicate',
      enabled: false,
      whenToUse: 'Dup',
      deliverableContract: 'Dup',
    },
  ]);
  assert.equal(list.length, 1);
  assert.equal(list[0].id, 'my-post');
  assert.equal(list[0].provider, '');
  assert.equal(list[0].maxToolCalls, 200);
  assert.equal(list[0].tokenCap, 2000000);
});

test('validateShortcutDraft rejects duplicates and builds clean server payload', () => {
  assert.equal(slugifyShortcutId('  LinkedIn Quick Post! '), 'linkedin-quick-post');
  const dup = validateShortcutDraft(
    { label: 'Integration Post', id: 'integration-post', whenToUse: 'x', deliverableContract: 'y' },
    new Set(['integration-post']),
  );
  assert.equal(dup.ok, false);

  const ok = validateShortcutDraft(
    {
      label: 'Post to LinkedIn',
      whenToUse: 'One-shot company post',
      provider: 'opencode',
      requiresIntegration: 'linkedin',
      outputMode: 'summary',
      deliverableContract: 'Return post text and HTTP status',
      maxToolCalls: '10',
      tokenCap: '50000',
    },
    new Set(['integration-post']),
  );
  assert.equal(ok.ok, true);
  const payload = toServerShortcutPayload([ok.shortcut]);
  assert.equal(payload[0].id, 'post-to-linkedin');
  assert.equal(payload[0].requiresIntegration, 'linkedin');
  assert.equal(payload[0].maxToolCalls, 10);
  assert.equal(payload[0].tokenCap, 50000);
  assert.equal(payload[0].acceptResultAsFinal, true);

  const manualCheck = normalizeTempShortcuts([
    { id: 'check-me', label: 'Check me', whenToUse: 'x', deliverableContract: 'y', acceptResultAsFinal: false },
  ]);
  assert.equal(manualCheck[0].acceptResultAsFinal, false);
});
