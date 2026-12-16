import test from 'node:test';
import assert from 'node:assert/strict';
import { watchBrowserStream } from '../src/browser-stream.js';

function fixture() {
  const sockets = [], timers = new Map(), states = [], frames = [];
  let count = 0;
  const stop = watchBrowserStream({
    connect() {
      const ws = {close() { ws.closed = true; }};
      sockets.push(ws);
      return ws;
    },
    setTimer(fn) { timers.set(++count, fn); return count; },
    cancelTimer(key) { timers.delete(key); },
    onState: state => states.push(state),
    onMessage: data => frames.push(data.data)
  });
  const tick = () => {
    const [key, run] = timers.entries().next().value;
    timers.delete(key);
    run();
  };
  return { stop, sockets, states, frames, timers, tick };
}
const frame = {data:JSON.stringify({type:'frame',data:'synthetic'})};

test('a live view requires a frame and ignores stale events after reconnect', () => {
  const { stop, sockets, states, frames, timers, tick } = fixture();
  const first = sockets[0];
  first.onopen?.();
  assert.equal(states.at(-1), 'connecting');
  const late = first.onmessage;
  first.onmessage(frame);
  assert.equal(states.at(-1), 'live');
  first.onerror();
  first.onclose?.();
  assert.equal(timers.size, 1);
  tick();
  late(frame);
  assert.equal(frames.length, 1);
  sockets[1].onmessage(frame);
  assert.equal(states.at(-1), 'live');
  assert.equal(sockets.length, 2);
  stop();
  assert.ok(sockets[1].closed);
  assert.equal(timers.size, 0);
});

test('a missing first frame is bounded and teardown cancels queued retries', () => {
  const a = fixture();
  for (let i=0; i<20 && a.timers.size; i++) a.tick();
  assert.equal(a.states.at(-1), 'disconnected');
  assert.ok(a.sockets.length > 1 && a.sockets.length <= 6);
  assert.equal(a.timers.size, 0);
  const b = fixture();
  b.sockets[0].onclose();
  b.stop();
  assert.equal(b.timers.size, 0);
});

test('an explicitly closed Firefox stays closed', () => {
  const f = fixture();
  f.sockets[0].onmessage({data:JSON.stringify({type:'error', code:'session_closed'})});
  assert.equal(f.states.at(-1), 'closed');
  assert.equal(f.timers.size, 0);
});
