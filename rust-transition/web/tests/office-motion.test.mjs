import test from 'node:test';
import assert from 'node:assert/strict';
import { crewPose, crewCells } from '../src/office-crew-poses.js';
import { deskMotion, deskSignal, travelPose, seatEase, stepSpeed, cornerArc, BUSY_IDLE_HOLD_S, DESK_DWELL_S, BUBBLE_HOLD_S, smoothFloorMode, smoothDeskActivity, smoothThought, clearThoughtHold } from '../src/office-motion.js';

test('arrival reaches the keyboard once, then reacts only to delivered events', () => {
  const desk = { wasSeated: false };
  const sample = (t, activity = 'type', done = false) => deskMotion(desk, t, activity, 37, done);
  assert.equal(sample(0), 'settle');
  assert.equal(sample(.26), 'reach');
  assert.equal(sample(.6), '');
  assert.equal(sample(.7, 'read'), '');
  deskSignal(desk, 1, false);
  assert.equal(sample(1.14), 'mail');
  assert.equal(sample(1.9), '');
  deskSignal(desk, 2, true);
  deskSignal(desk, 2.1, false);
  assert.equal(sample(2.2), 'finish');
  assert.equal(sample(3), '');
  assert.equal(sample(4, 'type', true), 'finish');
  assert.equal(sample(4.1,'idle'), '');
  assert.equal(sample(50,'idle'), '');
});

test('sustained work has one short focus lean per long interval, staggered by resident', () => {
  const a = {}, b = {};
  const track = (desk, seed) => Array.from({length: 1200}, (_, i) => deskMotion(desk,i/10,'read',seed));
  const first = track(a, 0);
  assert.notDeepEqual(first, track(b, 23));
  assert.ok(first.includes('focus'));
  assert.ok(first.filter(x => x === 'focus').length < 180);
  assert.equal(deskMotion(a,121,'idle',0),'');
});

test('walking eases within the final stride and plants both feet at the exact target', () => {
  const p = { x: 3, y: 7, dir: 'right' };
  let prev = -1;
  const steps = new Set();
  for (let d=30;d>=0;d--) {
    travelPose(p, 'right', 1, d, 0, 0, 0, true);
    const x = 30-d+p.leadX;
    assert.ok(x>=prev && x<=30 && p.leadX<1.3);
    if (d===1) assert.ok(x>29.75);
    assert.equal(p.leadY,0);
    steps.add(p.foot);
    prev=x;
  }
  assert.deepEqual([...steps].sort(), [0,1,2]);
  assert.equal(p.foot,0);
  assert.equal(p.leadX,0);
  assert.deepEqual([p.x,p.y,p.dir],[3,7,'right']);
  for(const k of [0,.5,1]) assert.equal(seatEase(k),k);
  assert.ok(seatEase(.2)<.2 && seatEase(.8)>.8);
});

test('anticipate a right-angle turn only as the corner approaches', () => {
  const p = {};
  assert.equal(travelPose(p,'up',2,0,-9,16,0,false),'up');
  assert.equal(travelPose(p,'up',2,0,-2,16,0,false),'right');
  assert.equal(travelPose(p,'up',2,0,-2,0,16,false),'up');
  assert.equal(p.leadY,0);
});

test('bridge typing, console and arrival share the same clock and stop together', () => {
  const p = { seated:true, deskActivity:'type', poseSeed:37 };
  const sample = now => crewPose(p,now,false,false);
  const poses = new Set(Array.from({length:100}, (_,i)=>sample(i/30)));
  assert.deepEqual(poses,new Set([crewCells.left,crewCells.right,crewCells.keys]));
  const beat = p.beat;
  deskSignal(p,3.4,false);
  const panel = p.panel;
  assert.equal(sample(3.5),crewCells.lean);
  assert.equal(sample(3.75),crewCells.lean);
  assert.equal(p.panel,panel);
  sample(4);
  assert.equal(p.beat,beat);
  deskSignal(p,5,true);
  assert.equal(sample(5.2),crewCells.relax);
  p.moving = true;
  p.seated = false;
  p.foot = 2;
  assert.equal(sample(5.3),2);
  assert.equal(p.panel,undefined);
  assert.equal(crewPose(p,5.4,true,false),0);
  p.moving = false;
  p.seated = true;
  assert.equal(sample(5.5),0);
  assert.equal(sample(5.85),crewCells.keys);
  assert.equal(sample(6.3),crewCells.left);
});

test('the Starhike sample expires, respecting actual read and idle states', () => {
  const p = { seated:true, deskActivity:'read', poseSeed:7, deskPreview:'type', previewUntil:8 };
  assert.equal(crewPose(p,0,false,false),crewCells.left);
  const poses = Array.from({length:300}, (_,i)=>crewPose(p,8+i/30,false,false));
  assert.ok(poses.includes(crewCells.reach));
  assert.ok(!poses.includes(crewCells.left) && !poses.includes(crewCells.right));
  p.deskActivity = 'idle';
  assert.equal(crewPose(p,20,false,false),0);
});

test('stepSpeed ramps smoothly from rest, slows into corners and arrival, and never allocates', () => {
  const p = {};
  const s1 = stepSpeed(p, 32, 0.05, 40, 0, false);
  const s2 = stepSpeed(p, 32, 0.05, 40, 0, false);
  assert.ok(s1 > 0 && s2 > s1, 'accelerates smoothly from rest');
  for (let i = 0; i < 10; i++) stepSpeed(p, 32, 0.05, 40, 0, false);
  assert.equal(p.curSpeed, 32);
  stepSpeed(p, 32, 0.05, 2, 1, false);
  assert.ok(p.curSpeed < 32, 'eases down entering a 90-degree corner');
  const cornerSpeed = p.curSpeed;
  stepSpeed(p, 32, 0.05, 2, 2, false);
  assert.ok(p.curSpeed < cornerSpeed, 'slows further on a 180-degree reversal');
  p.curSpeed = 32;
  stepSpeed(p, 32, 0.05, 2, 0, true);
  assert.ok(p.curSpeed < 32, 'decelerates smoothly into arrival');
});

test('cornerArc produces a symmetric C1 fillet only when the inner diagonal tile is walkable', () => {
  const p = {};
  cornerArc(p, 6, 1, 0, 0, 1, true);
  assert.equal(p.arcX, 0);
  assert.equal(p.arcY, 0);
  cornerArc(p, 0, 1, 0, 0, 1, true);
  assert.equal(p.arcX, -1.5);
  assert.equal(p.arcY, 1.5);
  cornerArc(p, 0, 1, 0, 0, 1, false);
  assert.equal(p.arcX, 0);
  assert.equal(p.arcY, 0);
});

test('floor hysteresis absorbs brief busy-to-idle blips and throttles desk pose and bubble churn', () => {
  const rt = { mode: 'busy' };
  assert.equal(smoothFloorMode(rt, 'idle', 10), 'busy');
  assert.equal(smoothFloorMode(rt, 'idle', 10 + BUSY_IDLE_HOLD_S - 0.1), 'busy');
  assert.equal(smoothFloorMode(rt, 'busy', 11), 'busy');
  assert.equal(rt.idlePendingAt, 0);
  assert.equal(smoothFloorMode(rt, 'idle', 20), 'busy');
  assert.equal(smoothFloorMode(rt, 'idle', 20 + BUSY_IDLE_HOLD_S), 'idle');
  assert.equal(smoothFloorMode({ mode: 'busy' }, 'attention', 20), 'attention');
  assert.equal(smoothFloorMode({ mode: 'busy' }, 'idle', 20, true), 'idle');

  const d = {};
  d.deskActivity = smoothDeskActivity(d, 'type', 1);
  assert.equal(d.deskActivity, 'type');
  assert.equal(smoothDeskActivity(d, 'read', 1.5), 'type');
  assert.equal(d.pendingDeskActivity, 'read');
  assert.equal(smoothDeskActivity(d, 'read', 1 + DESK_DWELL_S), 'read');
  assert.equal(d.pendingDeskActivity, undefined);

  const b = {};
  assert.equal(smoothThought(b, 'Writing command', undefined, false, 5), true);
  assert.equal(smoothThought(b, 'Writing command', undefined, false, 5.2), false);
  assert.equal(smoothThought(b, 'Executing', undefined, false, 5.4), false);
  assert.equal(b.pendingBubbleText, 'Executing');
  assert.equal(smoothThought(b, 'Needs you', undefined, true, 5.5), true);
  assert.equal(smoothThought(b, 'Thinking', undefined, false, 5.5 + BUBBLE_HOLD_S), true);
  clearThoughtHold(b);
  assert.equal(b.shownBubbleText, undefined);
});
