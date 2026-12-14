import test from 'node:test';
import assert from 'node:assert/strict';
import { setImmediate } from 'node:timers/promises';
import { createQueueSnapshot } from '../src/queue-snapshot.js';

test('a late queue read cannot bring back a delivered Hive message', async () => {
  const queued = { god: [{ id: 'hive-wake' }] };
  const reads = [];
  const updates = [];
  const snapshot = createQueueSnapshot(
    () => new Promise(resolve => reads.push(resolve)),
    (queues, event) => updates.push({ queues, event }),
  );
  snapshot.seed(queued);
  const pending = snapshot.refresh({ agentId: 'god', item: queued.god[0] });
  snapshot.refresh({ agentId: 'god', deliveredId: 'hive-wake' });
  assert.deepEqual(updates.at(-1), {
    queues: { god: [] }, event: { agentId: 'god', deliveredId: 'hive-wake' },
  });
  reads[0](queued);
  await setImmediate();
  assert.equal(reads.length, 2);
  assert.equal(updates.length, 2);
  snapshot.seed(queued);
  reads[1]({});
  await pending;
  assert.deepEqual(updates.at(-1).queues, {});
});

test('a failed refresh preserves the last queue and retries on the next refresh', async () => {
  let next = null;
  let latest;
  const snapshot = createQueueSnapshot(async () => next, queues => { latest = queues; });
  snapshot.seed({ god: [{ id: 'still-queued' }] });
  await snapshot.refresh();
  assert.equal(latest.god[0].id, 'still-queued');
  next = {};
  await snapshot.refresh();
  assert.deepEqual(latest, {});
});
