import test from 'node:test';
import assert from 'node:assert/strict';
import { GeminiLiveSession } from '../src/gemini-live.js';
import { rememberTool } from '../src/voice-memory.js';
import { voiceAction } from '../src/voice-actions.js';

function fixture(save) {
  const written = [];
  const responses = [];
  const proposals = [];
  const api = {
    async saveVoiceNote(note) {
      written.push(note);
      return save ? save(note) : { ok: true, note: { ...note, id: 'note' } };
    },
    realtimeAction(input) {
      return voiceAction(input, {
        api,
        resolveAgent: async id => ({ id: id.toLowerCase(), name: 'Editor' }),
        check(result) { if (!result?.ok) throw new Error('Storage unavailable'); },
        queueConfirm(spoken, run) { proposals.push(run); return { spoken }; },
      });
    },
  };
  const session = new GeminiLiveSession({ tools: [rememberTool(api)], platform: { WebSocket: { OPEN: 1 } } });
  session.ws = { readyState: 1, send(message) { responses.push(JSON.parse(message).toolResponse.functionResponses[0].response); } };
  const speak = async (heard, args) => {
    session.heard = heard;
    session.memoryRequested = false;
    await session.handleToolCalls([{ name: 'remember', args }]);
    return responses.at(-1);
  };
  return { speak, session, proposals, written, responses };
}

test('remember uses only spoken intent and persists the fact once, without storing the conversation', async () => {
  const { speak, written, session } = fixture();
  const args = { text: 'I like indigo', heard: 'Remember that I like indigo', review: false };
  for (const heard of ['', 'What do you remember?', 'Do not remember that I like indigo', 'I like indigo']) {
    assert.match((await speak(heard, args)).output, /Nothing saved/);
  }
  assert.equal(written.length, 0);
  assert.match((await speak('Please remember that I like indigo.', args)).output, /Saved to Memory/);
  await session.handleToolCalls([{ name: 'remember', args }]);
  assert.deepEqual(written, [{ scope: 'office', target: undefined, text: args.text, category: 'fact', topic: '' }]);
});

test('an ambiguous summary or targeted note requires read-back even with fabricated review flags', async () => {
  const { speak, written, proposals } = fixture();
  for (const [heard, args] of [
    ['Remember this.', { text: 'Use pale blue' }],
    ['Bunu hatırla.', { text: 'Lacivert olsun' }],
    ['Remember that use pale blue', { text: 'Use bright red' }],
    ['Remember that use pale blue', { text: 'Use pale blue', scope: 'agent', target: 'Editor' }],
    ['Remember that use pale blue', { text: 'Use pale blue', scope: 'project', target: 'Website' }],
  ]) {
    const result = await speak(heard, { ...args, review: false });
    assert.ok(result.output.includes(args.text));
  }
  assert.equal(written.length, 0);
  assert.equal(proposals.length, 5);
  await proposals[3]();
  assert.equal(written[0].target, 'editor');
  await proposals[4]();
  assert.equal(written[1].scope, 'project');
});

test('changes to a sign, punctuation or an ambiguous question require read-back', async () => {
  const { speak, written, proposals } = fixture();
  for (const [heard, text] of [
    ['Remember that the margin is -5%.', 'The margin is 5%'],
    ['Remember that the folder is team/docs.', 'The folder is team docs'],
    ['Remember that the ratio is 1.5.', 'The ratio is 1 5'],
    ['Can you remember the launch date?', 'The launch date'],
    ['Remember this.', 'Remember this'],
  ]) {
    const result = await speak(heard, { text });
    assert.ok(result.output.includes(text), heard);
  }
  assert.equal(written.length, 0);
  assert.equal(proposals.length, 5);
  await speak('Remember that the margin is -5%.', { text: 'The margin is -5%' });
  assert.equal(written[0].text, 'The margin is -5%');
});

test('obvious credentials never reach storage or a spoken read-back', async () => {
  const { speak, written, proposals } = fixture();
  for (const text of ['My password is synthetic', 'API key: test', 'My access token is synthetic']) {
    const response = await speak('Remember this.', { text });
    assert.match(response.error || response.output, /credential/i);
    assert.ok(!JSON.stringify(response).includes(text));
  }
  assert.deepEqual(written, []);
  assert.deepEqual(proposals, []);
});

test('voice rejects missing receipts, write failures and invalid targets', async () => {
  for (const response of [null, { ok: false }, { ok: true }, { ok: true, note: { id: '1', text: 'wrong', scope: 'office' } }]) {
    const { speak } = fixture(() => response);
    const result = await speak('Remember that I like indigo', { text: 'I like indigo' });
    assert.ok(result.error);
  }
  const { speak, written } = fixture();
  assert.ok((await speak('Remember this', { text: 'A fact', scope: 'agent' })).error);
  assert.equal(written.length, 0);
});
