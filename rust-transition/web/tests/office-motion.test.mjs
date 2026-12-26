import test from 'node:test';
import assert from 'node:assert/strict';
import { crewPose, crewCells } from '../src/office-crew-poses.js';
import { deskMotion, deskSignal, travelPose, seatEase, stepSpeed, segmentDirection, BUSY_IDLE_HOLD_S, DESK_DWELL_S, BUBBLE_HOLD_S, smoothFloorMode, smoothDeskActivity, smoothThought, clearThoughtHold } from '../src/office-motion.js';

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

test('stepSpeed ramps smoothly from rest, slows gently into corners and arrival, and never stalls', () => {
  const p = {};
  const s1 = stepSpeed(p, 36, 0.05, 40, 0, false);
  const s2 = stepSpeed(p, 36, 0.05, 40, 0, false);
  assert.ok(s1 > 0 && s2 > s1, 'accelerates smoothly from brisk start');
  for (let i = 0; i < 10; i++) stepSpeed(p, 36, 0.05, 40, 0, false);
  assert.equal(p.curSpeed, 36);
  stepSpeed(p, 36, 0.05, 2, 1, false);
  assert.ok(p.curSpeed < 36 && p.curSpeed >= 36 * 0.8, 'gentle 90-degree corner ease');
  const cornerSpeed = p.curSpeed;
  stepSpeed(p, 36, 0.05, 2, 2, false);
  assert.ok(p.curSpeed < cornerSpeed && p.curSpeed >= 36 * 0.65, 'gentle 180-degree reversal ease');
  p.curSpeed = 36;
  stepSpeed(p, 36, 0.05, 2, 0, true);
  assert.ok(p.curSpeed < 36 && p.curSpeed >= 36 * 0.72, 'gentle arrival ease');
});

test('segmentDirection + travelPose never double-flip facing across a 90-degree corner', () => {
  const ts = 16;
  const path = [{ x: 2, y: 1 }, { x: 2, y: 2 }, { x: 2, y: 3 }];
  let px = 1.5 * ts, py = 2 * ts, dir = 'right';
  const p = {};
  const facings = [];
  for (let frame = 0; frame < 60 && path.length; frame++) {
    const fromX = px, fromY = py;
    let rem = stepSpeed(p, 36, 1 / 30, Math.hypot((path[0].x + .5) * ts - px, (path[0].y + 1) * ts - py), path[1] ? 1 : 0, !path[1]);
    while (path.length && rem > 0) {
      const tx = (path[0].x + .5) * ts, ty = (path[0].y + 1) * ts;
      const d = Math.hypot(tx - px, ty - py);
      if (d <= rem) { px = tx; py = ty; rem -= d; path.shift(); }
      else { px += (tx - px) / d * rem; py += (ty - py) / d * rem; rem = 0; }
    }
    const target = path[0], next = path[1];
    const remX = target ? (target.x + .5) * ts - px : 0;
    const remY = target ? (target.y + 1) * ts - py : 0;
    dir = segmentDirection(dir, remX, remY, px - fromX, py - fromY);
    const facing = travelPose(p, dir, Math.abs(px - fromX) + Math.abs(py - fromY),
      remX, remY, next ? next.x - target.x : 0, next ? next.y - target.y : 0, !next);
    if (!facings.length || facings.at(-1) !== facing) facings.push(facing);
  }
  assert.deepEqual(facings, ['right', 'down']);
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
