import test from 'node:test';
import assert from 'node:assert/strict';
import { socialFloor, socialFrame, laughDelay, laughLift, toastLift, recordPose, followSpeaker, bridgeRoom } from '../src/office-social.js';

function fixture(names = ['Helm', 'Nav']) {
  const people = new Map(names.map((name, i) => [name, {
    id:name, seat:{name}, seated:true, x:448+i*32, y:226, offDuty:true, status:'quiet'
  }]));
  const scene = socialFloor(people, true);
  const update = (now, still=false) => scene.update(now,still);
  update(0);
  return { people, scene, update, cast:[...people.values()] };
}

test('meeting groups respect table boundaries and never start with a lone guest', () => {
  const {scene, cast:[a,b]} = fixture(['Mess4','Mess5']);
  assert.notEqual(bridgeRoom(a),bridgeRoom(b));
  assert.equal(scene.request('laugh',1),false);
  assert.equal(fixture(['Helm']).scene.request('review',1),false);
  b.seat.name='Mess3';
  b.offDuty=false;
  assert.equal(scene.request('toast',1),false);
});

test('only one neighbour answers a chair arrival or departure, with no startup wave', () => {
  const {cast:[a,b,c],update} = fixture(['Mess1','Mess2','Mess3']);
  assert.ok(!a.reaction && !b.reaction);
  c.seated=false;
  update(1);
  assert.equal([a,b].filter(x=>socialFrame(x,1.35)==='bye').length,1);
  c.seated=true;
  update(13);
  assert.equal([a,b].filter(x=>socialFrame(x,13.35)==='welcome').length,1);
  update(13.4,true);
  assert.ok(!a.reaction && !b.reaction);
});

test('a toast lifts both mugs in sequence and releases the pair on work, removal or pause', () => {
  for (const reason of ['work','remove','pause']) {
    const {people,scene,cast:[a,b],update} = fixture();
    assert.equal(scene.request('toast',1),true);
    update(1.21);
    assert.ok(toastLift(a,1.21)>toastLift(b,1.21));
    update(1.96);
    assert.ok(toastLift(a,1.96)>0 && toastLift(b,1.96)>0);
    if(reason==='work') a.demoTask=true;
    if(reason==='remove') people.delete(a.id);
    update(2,reason==='pause');
    assert.equal(socialFrame(b,2),'');
    assert.equal(toastLift(b,2),0);
  }
});

test('the draft comes back before approval and a delayed acknowledgement', () => {
  const {scene,cast:[a,b],update}=fixture();
  assert.ok(scene.request('review',1));
  update(4);
  assert.equal(socialFrame(b,4),'mark');
  update(6);
  assert.equal(socialFrame(b,6),'approve');
  update(6.45);
  assert.equal(socialFrame(a,6.45),'nod');
  update(8);
  assert.equal(socialFrame(a,8),'');
  assert.ok(!scene.current);
});

test('only the speakers exchange glances and laughter is staggered without a loop', () => {
  const {scene,cast:[a,b,c],update} = fixture(['Mess1','Mess2','Mess3']);
  assert.ok(scene.request('laugh',1));
  update(1.7);
  assert.equal(socialFrame(c,1.7),'lookLeft');
  update(3.2);
  assert.equal(socialFrame(a,3.2),'lookRight');
  assert.notEqual(laughDelay(0),laughDelay(1));
  assert.ok(laughDelay(2)>=.15 && laughDelay(2)<=.6);
  update(5.5);
  assert.equal(socialFrame(b,5.5),'laugh');
  update(8);
  assert.equal(socialFrame(b,8),'');
  followSpeaker(c,600,9);
  assert.equal(socialFrame(c,9.6),'lookRight');
});

test('side consoles can listen but a draft never crosses the whole bridge', () => {
  const {scene,cast:[a,b,c,d],update} = fixture(['Chair4','Helm','Nav','Chair6']);
  scene.request('laugh',1);
  update(1.8);
  assert.equal(socialFrame(a,1.8),'');
  assert.equal(socialFrame(d,1.8),'');
  update(5.5);
  for (const p of [a,b,c,d]) assert.equal(p.reaction.kind, 'laugh');
  scene.request('review',2);
  assert.equal(scene.current.first,b);
  assert.equal(scene.current.second,c);
  assert.equal(socialFrame(d,2),'');
  b.demoTask = true;
  update(2.1);
  assert.equal(scene.current,null);
  assert.equal(scene.request('review',2.2),false);
});

test('a passing pair nods only in an open aisle, respects cooldown, and keeps moving', async () => {
  const {passingPair} = await import('../src/office-social.js');
  const {people,cast:[a,b]}=fixture();
  Object.assign(a,{x:4,y:4,moving:true,seated:false,dir:'right'});
  Object.assign(b,{x:36,y:4,moving:true,seated:false,dir:'left'});
  const grid={W:6,g:8,open:[1,1,0,1,1,1]};
  assert.equal(passingPair(people,grid,3),false);
  grid.open[2]=1;
  assert.ok(passingPair(people,grid,3));
  assert.equal(socialFrame(a,3.1),'nod');
  assert.equal(socialFrame(b,3.1),'');
  assert.equal(socialFrame(b,3.4),'nod');
  assert.equal(passingPair(people,grid,4),false);
  assert.ok(a.moving && b.moving);
  a.cup = b.cup = a.fresh = b.fresh = true;
  assert.ok(passingPair(people,grid,44));
  assert.equal(a.reaction.side,1);
  assert.equal(b.reaction.side,-1);
});

test('a quiet, automatic exchange cannot run when motion is reduced or on a busy console', () => {
  const {scene,cast:[a,b],update}=fixture();
  update(10,true);
  assert.equal(scene.current,null);
  b.offDuty=false;
  update(25);
  assert.equal(scene.current,null);
  b.offDuty=true;
  update(35);
  update(41);
  assert.ok(scene.current);
  update(42,true);
  assert.ok(!a.reaction && !b.reaction);
});

test('an empty café preview waits for two arrivals and records actual mug lifts only once', () => {
  const people = new Map(['a','b'].map((id,i) => [id, {
    character:{ agentId:id, chairSteps:[], isSitting:()=>true, isVisible:true, sprite:{container:{x:i*20}} },
    mode:'sleeping', brk:{phase:'lingering',place:'desk'}
  }]));
  const [a,b] = people.values(), events = [];
  const report = (phase,kind,actors) => events.push([phase,kind,actors]);
  const scene = socialFloor(people,false,null,report,room => {
    assert.equal(room,'cafe');
    for (const p of people.values()) if (p.brk.place !== room) p.brk = {phase:'walking', place:room};
  });
  scene.preview('toast', 0);
  a.brk.phase = 'lingering';
  scene.update(.25);
  assert.ok(scene.holds(a));
  b.brk.phase = 'lingering';
  b.character.isCarryingCup = () => true;
  scene.update(.6);
  assert.equal(scene.current, null);
  b.character.isCarryingCup = () => false;
  scene.update(1);
  assert.equal(scene.waitingRoom, undefined);
  assert.ok(scene.holds(b));
  socialFrame(a,1.1);
  recordPose(a,1.1,null,false,report);
  assert.equal(events.length,2);
  for (const p of [a,b]) {
    socialFrame(p,1.6);
    p.character.toast = toastLift(p,1.6);
    recordPose(p,1.6,null,false,report);
    recordPose(p,1.7,null,false,report);
  }
  scene.update(4);
  assert.deepEqual(events.map(e=>e[0]),['waiting','started','pose','pose','completed']);
  assert.deepEqual(events.slice(2,4).map(e=>e[2][0]),['a','b']);
  assert.ok(!scene.holds(a));
});

test('a bridge preview can be replaced, interrupted or expire without a late replay', () => {
  const {people,cast:[,b]} = fixture();
  b.demoTask = true;
  const events = [];
  const scene = socialFloor(people,true,null,(phase,kind)=>events.push([phase,kind]));
  scene.preview('review',1);
  scene.preview('toast',2);
  scene.update(3,true);
  scene.preview('laugh',4);
  scene.update(34.1);
  b.demoTask = false;
  scene.update(34.5);
  assert.equal(scene.current,null);
  assert.deepEqual(events,[
    ['waiting','review'], ['cancelled','review'], ['waiting','toast'], ['cancelled','toast'],
    ['waiting','laugh'], ['unavailable','laugh']
  ]);
});

test('cups leave and return to the hand gently and stay still during the toast', () => {
  const p = { reaction: { kind: 'toast', at: 1, end: 3 } };
  assert.equal(toastLift(p, .9), 0);
  assert.ok(toastLift(p, 1.05) < .05);
  assert.equal(toastLift(p, 1.25), .5);
  for (const time of [1.5, 2, 2.4]) assert.equal(toastLift(p, time), 1);
  assert.ok(toastLift(p, 2.94) < .05);
  assert.equal(toastLift(p, 3), 0);
});

test('a shared laugh leaves bystanders facing forward during both lines', () => {
  const { scene, cast:[first, near, far, second], update } = fixture(['Mess1','Mess2','Mess3','Mess4']);
  assert.ok(scene.request('laugh', 1));
  assert.equal(socialFrame(second, 1.8), 'lookLeft');
  for (const p of [near, far]) assert.equal(p.reaction, null);
  update(2.7);
  assert.equal(socialFrame(first, 3.2), 'lookRight');
  for (const p of [near, far]) assert.equal(p.reaction, null);
  update(3.3, true);
  assert.equal(socialFrame(far, 5), '');
});

test('a chuckle has one or two short lifts and settles even after a skipped frame', () => {
  assert.equal(laughLift(-.1, 1), false);
  assert.equal(laughLift(.1, 0), true);
  assert.equal(laughLift(.4, 0), false);
  assert.equal(laughLift(.4, 1), true);
  assert.equal(laughLift(.4, 2), false);
  assert.equal(laughLift(2, 1), false);
});
