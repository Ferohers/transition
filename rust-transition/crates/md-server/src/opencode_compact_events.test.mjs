import assert from 'node:assert/strict';
import http from 'node:http';
import { pathToFileURL } from 'node:url';

const events = [];
const sink = http.createServer(async (req, res) => {
  let body = '';
  for await (const part of req) body += part;
  events.push(JSON.parse(body));
  res.end('{}');
});
await new Promise(resolve => sink.listen(0, '127.0.0.1', resolve));
try {
  const sessionID = 'ses_compact';
  process.env.MD_OPENCODE_HIVE_SESSION = sessionID;
  process.env.MD_HOOK_TOKEN = 'test';
  process.env.MD_HOOK_URL = 'http://127.0.0.1:' + sink.address().port;
  const { HiveBridge } = await import(pathToFileURL(process.argv[2]));
  const hooks = await HiveBridge({});
  const emit = (type, data) => hooks.event({ event: { type, data: { sessionID, ...data } } });
  await emit('session.inbox.enqueued', { inboxID: 'msg_c', item: { type: 'compaction', id: 'msg_c' } });
  await emit('session.inbox.delivered', { inboxID: 'msg_c' });
  await emit('session.inbox.delivered', { inboxID: 'msg_c' });
  await emit('session.compaction.started', { inputID: 'msg_c' });
  await emit('session.compaction.failed', { inputID: 'msg_c', error: { type: 'compaction.unavailable', message: 'Nothing to compact' } });
  assert.equal(events.filter(e => e.hook_event_name === 'UserPromptSubmit').length, 0);
  assert.equal(events.filter(e => e.hook_event_name === 'PreCompact').length, 1);
  assert.deepEqual(events.filter(e => e.hook_event_name === 'PostCompact').map(e => e.reason), ['compaction.unavailable']);
  await emit('session.inbox.enqueued', { inboxID: 'msg_u', item: { type: 'user', payload: { text: 'real work' } } });
  await emit('session.inbox.delivered', { inboxID: 'msg_u' });
  assert.equal(events.filter(e => e.hook_event_name === 'UserPromptSubmit').length, 1);
} finally {
  sink.close();
}
