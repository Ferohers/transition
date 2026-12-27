import test from 'node:test';
import assert from 'node:assert/strict';
import { expression, paintPose } from '../src/office-poses.js';
import { deskActivity, deskBeat, idlePose, greeting, chatPose, updateGestures, paintMonitor } from '../src/office-gestures.js';

function resident(id, x, dir = 'down', seated = true) {
  const c = {
    agentId: id, px: x, py: 64, direction: dir, state: seated ? 'idle' : 'walk',
    chairSteps: [], isVisible: true, glowOn: false,
    isSitting: () => seated, isSittingAtDesk: () => false,
    isCarryingCup: () => false, hasCupOnDesk: () => false,
    sprite: { container: { x, y: 64 }, setPose(p, nod) { this.pose = p; this.nod = nod; }, pose: '' },
  };
  return { character: c, mode: 'idle', brk: { phase: seated ? 'lingering' : 'walking', place: 'meeting' } };
}

test('washing moves the resident’s own hand with the rim and releases the pose', () => {
  const rt = resident('rinse', 0, 'up', false);
  rt.character.state = 'idle';
  const skin = { hi: 1, base: 2, sh: 3 };
  for (const [grip, row] of [['washLift', 13], ['wash', 15], ['washDip', 16]]) {
    rt.run = {phase: 'washing', grip};
    updateGestures([rt], 1);
    const pixels = new Map();
    const px = {w: 18, set(x, y, c) { pixels.set(x + ',' + y, c); }};
    paintPose(new Uint8ClampedArray(18*32*4), px, {skin, base: 5, hi: 6, sh: 7}, rt.character.sprite.pose, true);
    assert.equal(pixels.get('16,' + row), skin.base, grip);
    for (let y = row; y <= 19; y++) assert.ok(pixels.has('16,' + y), 'disconnected cuff');
  }
  rt.run = {phase: 'toTrayBack'};
  updateGestures([rt], 2);
  assert.equal(rt.character.sprite.pose, '');
});

test('idle residents mostly rest, without unsolicited talking, yawning or head turns', () => {
  const track = seed => Array.from({ length: 12000 }, (_, i) => idlePose(i / 20, seed));
  const a = track(23);
  assert.notDeepEqual(a, track(61));
  assert.deepEqual(a, track(23));
  for (const pose of ['blink', 'shift', 'stretch']) assert.ok(a.includes(pose), pose);
  assert.ok(a.every(x => ['', 'blink', 'shift', 'stretch'].includes(x)));
  assert.ok(a.filter(x => !x).length > a.length * .95);
  assert.ok(a.filter((p, i) => p === 'stretch' && a[i-1] !== p).length <= 4);
});

test('a passing wave gets a delayed response without interrupting the walk', () => {
  const a = resident('one', 32, 'right', false), b = resident('two', 62, 'left', false);
  const pair = [a, b], open = () => true;
  updateGestures(pair, 10, open);
  assert.ok(greeting(a, 10.2).startsWith('wave'));
  assert.equal(greeting(b, 10.05), '');
  assert.ok(greeting(b, 10.54).startsWith('wave'));
  updateGestures(pair, 12, open);
  assert.ok(pair.every(rt => !rt.character.sprite.pose && rt.character.state === 'walk'));
  assert.deepEqual(pair.map(rt => rt.character.px), [32, 62]);
  updateGestures(pair, 13, open);
  assert.equal(greeting(a, 13.1), '');
});

test('close walkers exchange quick nods without stopping or starting a wave', () => {
  const a = resident('one', 32, 'right', false), b = resident('two', 50, 'left', false);
  const pair = [a, b];
  const nods = now => {
    updateGestures(pair, now, () => true);
    return pair.map(rt => rt.character.sprite.nod);
  };
  assert.deepEqual(nods(10), [true, false]);
  assert.deepEqual(nods(10.3), [false, true]);
  assert.deepEqual(nods(11), [false, false]);
  assert.ok(pair.every(rt => rt.waveAt == null && rt.character.state === 'walk'));
});

test('a desk reviewer signals toward the visitor after returning the draft, then gets a nod', () => {
  for (const side of [-1, 1]) {
    const host = resident('host', 64, 'up'), visitor = resident('visitor', 64+side*16, 'up', false);
    host.character.isSittingAtDesk = () => true;
    const pair = [host, visitor];
    host.review = visitor.review = { host, visitor, side, age: 7.3 };
    updateGestures(pair, 10);
    assert.equal(host.character.sprite.pose, side < 0 ? 'approveLeft' : 'approveRight');
    assert.equal(visitor.character.sprite.nod, false);
    host.review.age = 7.7;
    updateGestures(pair, 10.4);
    assert.equal(visitor.character.sprite.nod, true);
    updateGestures(pair, 10.45, null, true);
    assert.ok(pair.every(rt => !rt.character.sprite.pose && !rt.character.sprite.nod));
  }
});

test('walls, occupied hands, chair transitions and reduced motion suppress greetings', () => {
  for (const reason of ['wall', 'cup', 'paper', 'chair', 'pause', 'stopped']) {
    const a = resident('one', 32, 'right', false), b = resident('two', 60, 'left', false);
    if (reason === 'cup') a.character.isCarryingCup = () => true;
    if (reason === 'paper') a.paper = {};
    if (reason === 'chair') b.character.chairSteps.push({});
    if (reason === 'stopped') a.mode = 'quiet';
    updateGestures([a,b], 12, () => reason !== 'wall');
    updateGestures([a,b], 12.5, () => reason !== 'wall', reason === 'pause');
    assert.ok(!a.character.sprite.pose && !b.character.sprite.pose, reason);
  }
});

test('the listener follows the speaker and the reply reverses the roles', () => {
  const first = resident('one', 32), second = resident('two', 60);
  const chat = { first, second, start: 4, answer: 'yes' };
  assert.equal(chatPose(second, chat, 5), 'lookLeft');
  assert.equal(chatPose(first, chat, 4.25), 'speakRight');
  chat.answer = null;
  chat.repliedAt = 7.1;
  assert.equal(chatPose(first, chat, 8), 'lookRight');
  assert.equal(chatPose(second, chat, 7.35), 'speakLeft');
});

test('desk motion uses hands only for actual work and the monitor stays inside its bezel', () => {
  const modes = new Set(), poses = new Set();
  for (let i = 0; i < 300; i++) {
    const t = i / 15;
    for (const activity of ['type', 'read', 'think', 'idle', 'review']) {
      const beat = deskBeat(t, activity, 23);
      modes.add(beat.mode);
      if (activity !== 'idle') poses.add(beat.pose);
      else assert.ok(!beat.pose.startsWith('type'));
      paintMonitor((x, y, w, h) => {
        assert.ok([x,y,w,h].every(Number.isInteger));
        assert.ok(x >= 3 && x+w <= 14 && y >= 11 && y+h <= 17 && w > 0 && h > 0);
      }, beat.mode, i);
    }
  }
  for (const mode of ['type','read','think','idle']) assert.ok(modes.has(mode), mode);
  for (const pose of ['typeLeft','typeRight','think']) assert.ok(poses.has(pose), pose);
});

test('an idle deskmate returns a wave, but picking up a cup or starting work takes priority', () => {
  const a = resident('one', 32, 'right', false), b = resident('two', 62, 'up');
  a.run = { phase: 'toTray' };
  b.character.isSittingAtDesk = () => true;
  const people = new Map([['one', a], ['two', b]]);
  updateGestures(people, 11, () => true);
  updateGestures(people, 11.4, null);
  assert.ok(b.character.sprite.pose.startsWith('wave'));
  a.character.isCarryingCup = () => true;
  b.deskActivity = 'type';
  b.character.glowOn = true;
  updateGestures(people, 11.5, null);
  assert.equal(a.character.sprite.pose, '');
  assert.equal(b.character.sprite.pose, 'typeLeft');
  updateGestures(people, 11.7, null, true);
  assert.equal(b.character.sprite.pose, '');
});

test('a desk screen clears its animation on departure, quiet mode and reduced motion', () => {
  const rt = resident('one', 32, 'up');
  let on, mode;
  rt.screen = { setOn: x => { on = x; }, update: x => { mode = x; } };
  rt.character.isSittingAtDesk = () => true;
  rt.character.glowOn = true;
  for (const [t, expected] of [[1,'type'],[3,'read'],[4,'think']]) {
    rt.deskActivity = expected;
    updateGestures([rt], t, null);
    assert.deepEqual([on, mode], [true, expected]);
  }
  updateGestures([rt], 5, null, true);
  assert.deepEqual([on, mode], [true, '']);
  rt.mode = 'quiet';
  updateGestures([rt], 6, null);
  assert.deepEqual([on, mode], [true, '']);
  rt.character.isSittingAtDesk = () => false;
  updateGestures([rt], 7, null);
  assert.deepEqual([on, mode], [false, '']);
});

test('a receiver whose hands become occupied acknowledges once without displacing other animation', () => {
  for (const reason of ['cup','paper','chair','work','conversation']) {
    const a = resident('one', 32, 'right', false), b = resident('two', 60);
    const c = b.character;
    updateGestures([a,b], 1, () => true);
    if (reason === 'cup') c.isCarryingCup = () => true;
    if (reason === 'paper') b.paper = {};
    if (reason === 'chair') c.chairSteps.push({});
    if (reason === 'work') { c.glowOn = true; c.isSittingAtDesk = () => true; b.mode = 'busy'; b.deskActivity = 'type'; }
    if (reason === 'conversation') b.conversation = {first:a,second:b,start:1.1,answer:'ok'};
    let acknowledgments = 0, wasNodding = false;
    for (let i = 1; i <= 60; i++) {
      updateGestures([a,b], 1+i/30, () => true);
      if (c.sprite.nod && !wasNodding) acknowledgments++;
      if (c.sprite.nod) assert.ok(i >= 7 && i <= 16);
      if (reason === 'work' && i < 48) assert.match(c.sprite.pose, /^desk(Type|Keys)/);
      assert.ok(!c.sprite.pose.startsWith('wave'));
      wasNodding = c.sprite.nod;
      if (i === 12) { c.chairSteps.length = 0; b.paper = null; c.isCarryingCup = () => false; }
    }
    assert.equal(acknowledgments, 1, reason);
    assert.equal(c.px, 60);
    assert.equal(c.direction, 'down');
  }
});

test('stopping or reducing motion cancels pending acknowledgments without a delayed replay', () => {
  for (const reason of ['still','quiet','hidden','attention']) {
    const a = resident('one', 32, 'right', false), b = resident('two', 60);
    updateGestures([a,b], 2, () => true);
    if (reason === 'hidden') b.character.isVisible = false;
    if (reason === 'quiet' || reason === 'attention') b.mode = reason;
    b.paper = {};
    updateGestures([a,b], 2.1, null, reason === 'still');
    b.mode = 'idle'; b.character.isVisible = true; b.paper = null;
    updateGestures([a,b], 2.3, null);
    assert.ok(!b.character.sprite.nod && !b.character.sprite.pose.startsWith('wave'));
  }
});

test('chat uses brief speech beats only for visible speakers, with pauses for listening and laughs', () => {
  const first = resident('one', 32), second = resident('two', 60);
  const chat = { first, second, start: 0, answer: 'ok' };
  const track = rt => Array.from({ length: 90 }, (_, i) => chatPose(rt, chat, i / 30));
  const speaking = track(first).filter(p => p.startsWith('speak')).length;
  assert.ok(speaking > 0 && speaking <= 15);
  const listening = track(second);
  assert.equal(listening[0], '');
  assert.ok(listening.slice(15).every(p => p === 'lookLeft'));
  first.character.direction = 'up';
  assert.ok(track(first).every(p => !p.startsWith('speak')));
  chat.joke = true;
  assert.equal(chatPose(first, chat, 5), '');
});

test('acknowledgment dips the head one pixel, with no mouth, body or foot movement', () => {
  const w = 18, stride = w * 4;
  const pixels = Uint8ClampedArray.from({ length: stride * 32 }, (_, i) => i % 251);
  const original = pixels.slice();
  paintPose(pixels, { w }, {}, '', false, true);
  assert.ok(pixels.subarray(0, stride).every(x => x === 0));
  assert.deepEqual(pixels.subarray(stride, stride * 18), original.subarray(0, stride * 17));
  assert.deepEqual(pixels.subarray(stride * 18), original.subarray(stride * 18));
  const face = Object.freeze({ mouth: 'smile' });
  for (const pose of ['shift', 'blink', 'stretch', 'lookLeft', 'speakRight']) {
    assert.equal(expression(face, pose).mouth, face.mouth);
    assert.equal(!!expression(face, pose).speaking, pose === 'speakRight');
  }
});

test('a desk reuses its animation state and resets timing when work resumes', () => {
  const rt = resident('desk', 32, 'up');
  rt.character.isSittingAtDesk = () => true;
  updateGestures([rt], 1, null);
  const beat = rt.beat;
  for (const time of [12, 58]) {
    rt.character.glowOn = true;
    rt.deskActivity = 'type';
    updateGestures([rt], time, null);
    assert.equal(rt.beat, beat);
    assert.equal(beat.pose, 'typeLeft');
    rt.deskActivity = 'think';
    updateGestures([rt], time + 3, null);
    assert.equal(beat.mode, 'think');
    rt.character.glowOn = false;
    updateGestures([rt], time + 4, null);
    assert.ok(['idle', 'read'].includes(beat.mode));
  }
});

test('the front desk follows the reported activity instead of rotating through work poses', async () => {
  const { phasePatch } = await import('../src/office-agent-policy.js');
  const rt = resident('god', 32);
  const c = rt.character;
  c.isSittingAtDesk = () => true;
  c.glowOn = true;
  rt.mode = 'busy';
  const pose = (at) => { updateGestures([rt], at, null); return c.sprite.pose; };
  rt.deskActivity = deskActivity(phasePatch('thinking', true));
  for (let t = 0; t < 32; t += .1) assert.match(pose(t), /^deskThink/);
  rt.deskActivity = deskActivity(phasePatch('writingCommand', true));
  assert.equal(pose(32),'deskTypeLeft');
  assert.equal(pose(32.21),'deskTypeRight');
  rt.deskActivity = deskActivity(phasePatch('executing', true));
  assert.match(pose(32.5), /^deskRead/);
  rt.deskActivity = deskActivity({status:'working', action:'Reviewing'});
  assert.equal(pose(33), 'deskReview');
  pose(34.5);
  assert.equal(c.sprite.nod,true);
  assert.equal(pose(42.5), 'deskRead');
  assert.equal(c.sprite.nod,false);
  rt.mode = 'idle';
  c.glowOn = false;
  rt.deskActivity = deskActivity({status:'idle', action:'Thinking'});
  for (let t = 43; t < 280; t += .1) assert.ok(['','blink'].includes(pose(t)));
  rt.mode = 'quiet';
  rt.deskActivity = 'think';
  assert.equal(pose(282),'');
  rt.mode = 'busy';
  updateGestures([rt],283,null,true);
  assert.equal(c.sprite.pose,'');
});

test('tool and phase labels take precedence over a previous carried tool', () => {
  for (const [carrying, expected] of [['Write', 'type'], ['Edit', 'type'], ['Bash', 'read'], [undefined, 'read']]) {
    assert.equal(deskActivity({ status: 'working', action: 'Executing', carrying }), expected);
  }
  for (const [action, expected] of [
    ['thinking','think'], ['using Read','read'], ['using WebSearch','read'],
    ['using Write','type'], ['using Edit','type'], ['using apply_patch','type'],
    ['reading inbox','read'], ['Tool result','review'], ['Possibly stalled','idle'],
    ['using Bash','read'], ['writing command','type'], ['working','read'],
  ]) assert.equal(deskActivity({ status:'working', action, carrying:'Edit' }),expected, action);
});

test('front desk typing stays below the face, and thinking keeps a hand beneath the chin', () => {
  const skin = { hi: 1, base: 2, sh: 3 };
  const paint = pose => {
    const hands = [];
    const px = {w:18, clear(){}, set(x,y,c){if (c === skin.base) hands.push([x,y]);}};
    paintPose(new Uint8ClampedArray(18*32*4),px,{skin,base:5,hi:6,sh:7},pose,false);
    return hands;
  };
  const left = paint('deskTypeLeft'), right = paint('deskTypeRight');
  assert.notDeepEqual(left,right);
  assert.ok([...left,...right].every(([x,y])=>y>=20 && y<24 && x>=3 && x<=14));
  assert.ok(paint('deskThink').some(([x,y])=>x>=8 && x<=12 && y>=16 && y<=18));
  assert.equal(expression({eyes:'normal'},'deskThinkBlink').eyes,'squint');
});

test('rear workstations follow activity continuously and let the document settle between scrolls', () => {
  const rt = resident('editor', 40, 'up');
  rt.mode = 'busy';
  rt.character.isSittingAtDesk = () => true;
  rt.character.glowOn = true;
  let screen, tick;
  rt.screen = { setOn() {}, update(m, t) { screen = m; tick = t; } };
  let frame = 0;
  for (const activity of ['read', 'think', 'type', 'review']) {
    rt.deskActivity = activity;
    let changes = 0, last, pauses = 0;
    for (let i = 0; i < 600; i++) {
      updateGestures([rt], frame++ / 30, null);
      assert.equal(screen, activity);
      const pose = rt.character.sprite.pose;
      if (activity !== 'type') assert.doesNotMatch(pose, /^type/);
      if (pose === 'typeRest') {
        pauses++;
        assert.equal(tick, last);
      }
      if (last != null && tick !== last) {
        changes++;
        if (activity === 'read') assert.equal(pose, 'scroll');
      }
      last = tick;
    }
    if (activity === 'type') assert.ok(pauses > 50 && changes > 40 && changes <= 105);
    if (activity === 'read') assert.ok(changes >= 2 && changes <= 6);
    if (activity === 'think') assert.equal(changes, 0);
  }
});

test('viewed from behind, both typing hands stay hidden and strokes move only sleeves', () => {
  for (const pose of ['typeLeft', 'typeRight', 'typeRest']) {
    const writes = [];
    const px = { w: 18, alpha: () => 0, set(x, y, color) { writes.push([x, y, color]); } };
    const skin = { hi: 1, base: 2, sh: 3 };
    paintPose(new Uint8ClampedArray(18 * 32 * 4), px, { skin, hi: 4, base: 5, sh: 6 }, pose, true);
    assert.ok(writes.length > 0);
    assert.ok(writes.every(([x, y, color]) => (x <= 3 || x >= 14) && y >= 14 && y < 25 && color >= 4));
  }
});

test('short adjacent IDs do not all stretch at once', () => {
  const seeds = Array.from({ length: 20 }, (_, i) => 97 + i);
  for (let t = 0; t < 240; t += .25) {
    const moving = seeds.filter(seed => ['shift','stretch'].includes(idlePose(t, seed)));
    assert.ok(moving.length < 6, String(t));
  }
});
