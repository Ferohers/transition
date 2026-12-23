import test from 'node:test';
import assert from 'node:assert/strict';
import { crewPose, crewCells } from '../src/office-crew-poses.js';
import { deskMotion, deskSignal, travelPose, seatEase } from '../src/office-motion.js';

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
