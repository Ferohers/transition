import test from 'node:test';
import assert from 'node:assert/strict';
import { meetingAgenda, projectNotes, raiseVisit, deskVisits, floorSpace } from '../src/office-scenes.js';

const card = { id:'a', title:'Launch poster', status:'done', completedAt: 100, cwd:'/work/Atlas' };

test('discuss only finished work, newest first, without briefs or paths', () => {
  const notes = projectNotes([card, { ...card, id:'b', title:'Final cut', completedAt:'2026-12-20T12:00:00Z', summary:'secret' },
    { ...card, status:'doing' }, { ...card, integrationPending:true }, { ...card, stoppedAt:1 },
    { ...card, title:'Read /Users/private/client.txt' }, { ...card, officeId:'other' }]);
  assert.deepEqual(notes.map(n => n.title), ['Final cut','Launch poster']);
  assert.equal(notes[0].project, 'Atlas');
  assert.doesNotMatch(JSON.stringify(notes), /secret|work\//);
});
test('one joke per minute with real work in between, without repeating the same update', () => {
  const agenda = meetingAgenda();
  agenda.refresh([card]);
  assert.equal(agenda.next(2).kind, 'joke');
  assert.equal(agenda.next(12), null);
  assert.equal(agenda.next(32).title, 'Launch poster');
  agenda.refresh([card]);
  assert.equal(agenda.next(62).kind, 'joke');
  assert.equal(agenda.next(92), null);
  agenda.refresh([{ ...card, id:'b', title:'New one', completedAt:120 }]);
  assert.equal(agenda.next(93).title, 'New one');
  assert.equal(agenda.next(100), null);
});
test('raise odds are per eligible departure', () => {
  assert.ok(raiseVisit(() => .02999));
  assert.ok(!raiseVisit(() => .03));
});
test('extra typing room comes only from width-limited space, leaving room for zoom', () => {
  assert.deepEqual(floorSpace(800,639,800/517,true),{extra:70,top:40});
  assert.deepEqual(floorSpace(1400,550,800/517,false),{extra:0,top:0});
});

test('temp reports on arrival, waits for thanks and walks out before removal', () => {
  const lines = [], stand = { x:3,y:7 }, exit = { x:16,y:20 };
  const actor = name => ({ thoughtBubble:{ hide(){}, show(line){ lines.push([name, line]); } },
    setStatusGlyph(){}, faceDirection(){}, walkToAndThen(tile, fn){ this.goal=tile; this.arrivalCallback=fn; } });
  const person = actor('temp'), host = actor('god');
  const visits = deskVisits({stand,exit,restore:()=>lines.push('restore'),finish:()=>lines.push('finished')});
  assert.ok(visits.start(person,host,['done','thanks'],true));
  assert.equal(visits.start(actor('other'),host,['hi','bye'],false),false);
  visits.update(5);
  assert.deepEqual(lines,[]);
  assert.equal(person.goal,stand);
  person.arrivalCallback();
  visits.update(3.7);
  assert.deepEqual(lines,[['temp','done'],['god','thanks']]);
  visits.update(3.5);
  assert.equal(person.goal,exit);
  assert.equal(lines.at(-1),'restore');
  person.arrivalCallback();
  assert.equal(lines.at(-1),'restore');
  visits.update(0.1);
  assert.equal(lines.at(-1),'finished');
  assert.equal(visits.busy,false);
});

test('a new assignment can interrupt the raise conversation and restores the host exactly once', () => {
  const calls = [];
  const speaker = { thoughtBubble:{hide(){}, show(){}}, setStatusGlyph(){}, faceDirection(){},
    walkToAndThen(goal, fn) { fn(); } };
  const host = { thoughtBubble:{show(){}} };
  const visits = deskVisits({stand:{x:3,y:7},exit:{x:16,y:20},restore:()=>calls.push('restore'),
    finish:(_,temp)=>calls.push(temp ? 'removed' : 'resume')});
  visits.start(speaker,host,['raise','chair'],false);
  visits.update(4);
  assert.ok(visits.replying(host));
  visits.cancel(speaker);
  visits.update(10);
  assert.deepEqual(calls,['restore','resume']);
});

test('a meeting can invite people before the next joke or undisclosed project without consuming it', () => {
  const agenda = meetingAgenda();
  assert.equal(agenda.nextAt(), 0);
  assert.equal(agenda.next(2).kind, 'joke');
  assert.equal(agenda.nextAt(), 62);
  agenda.refresh([card]);
  assert.equal(agenda.nextAt(), 32);
  assert.equal(agenda.next(31), null);
  assert.equal(agenda.next(32).title, card.title);
  assert.equal(agenda.nextAt(), 62);
  assert.equal(agenda.next(62).kind, 'joke');
  assert.equal(agenda.nextAt(), 122);
});

test('completion captions use the visible title and skip empty task placeholders', () => {
  for (const title of ['(untitled)', '✅', '👩🏽‍💻']) {
    assert.deepEqual(projectNotes([{ ...card, title }]), []);
  }
  assert.equal(projectNotes([{ ...card, title:'✅ Launch poster' }])[0].title, 'Launch poster');
});
