import { seatEase } from './office-motion.js';
import { paintSheet } from './office-task-notes.js';

// Reactions borrow the floor clock (seconds). They never move a resident,
// reserve a seat, start a conversation or publish a completion.
export const laughDelay = i => .15 + (i * 17 % 53) * .01;
// A short shoulder lift, sometimes followed by a quieter second chuckle.
export function laughLift(age, seed = 0) {
  const second = .32 + (seed % 4) * .065;
  return age >= 0 && (age < .21 || (seed % 3 !== 0 && age >= second && age < second + .14));
}
const xOf = p => p.character?.sprite.container.x ?? p.x;
const free = p => p.character
  ? !p.conversation && !p.review && !p.run && !p.err && !p.paper && !p.report &&
    !p.retireAt && !p.fading && !p.character.glowOn && p.character.isVisible &&
    !p.character.isCarryingCup?.() && !p.character.hasCupOnDesk?.()
  : !p.coffee && !p.cup && !p.mug && !p.errand && !p.demoTask && !p.deskPreview;

export function bridgeRoom(p) {
  if (!p.offDuty || !p.seated || p.orchestrator || p.step) return '';
  const name = p.seat?.name;
  if (!name) return '';
  if (name === 'Helm' || name === 'Nav' || name === 'Chair4' || name === 'Chair6') return 'bridge';
  if (name === 'Eng1' || name === 'Eng2') return 'engineering';
  if (name === 'Sci1' || name === 'Sci2') return 'science';
  if (name.startsWith('Mess')) return 'mess' + Math.floor((Number(name.slice(4)) - 1) / 4);
  return name.startsWith('Lounge') ? 'lounge' : '';
}

function officeRoom(p) {
  if ((p.mode !== 'idle' && p.mode !== 'sleeping') || p.brk?.phase !== 'lingering' ||
      p.character.chairSteps.length || !p.character.isSitting()) return '';
  return p.brk.place === 'meeting' || p.brk.place === 'cafe' ? p.brk.place : '';
}

export function cue(p, kind, at, duration) {
  p.reaction = { kind, at, end:at + duration };
}

export function toastPair(a, b, at) {
  // Use the inside hands; when seated directly across the table, raise on the same side so neither cup sticks out into the aisle.
  const sameColumn = Math.abs(xOf(a) - xOf(b)) < 4;
  const side = xOf(a) <= xOf(b) ? 1 : -1;
  cue(a,'toast',at,2.3);
  cue(b,'toast',at+.26,2.2);
  a.reaction.side = side;
  b.reaction.side = sameColumn ? side : -side;
}

export function followSpeaker(p, x, now) {
  const dx = (x - xOf(p)) * (p.character?.direction === 'left' ? -1 : 1);
  const seed = p.poseSeed ?? 0;
  const delay = .18 + Math.min(.24, Math.abs(dx) / 400) + (seed % 7) * .055;
  const hold = Math.abs(dx) < 4 ? .25 : .85 + ((seed >>> 3) % 5) * .2;
  cue(p, Math.abs(dx)<4 ? 'nod' : dx<0 ? 'lookLeft' : 'lookRight', now + delay, hold);
}

export function socialFrame(p, now) {
  const r = p.reaction;
  if (!r || now < r.at) return '';
  if (now >= r.end) {
    p.reaction = null;
    return '';
  }
  if (!r.shown) r.shown = true;
  return r.kind;
}

export function toastLift(p, now) {
  const r = p.reaction;
  if (r?.kind !== 'toast') return 0;
  return seatEase(Math.max(0, Math.min(1, (now-r.at)/.5, (r.end-now)/.6)));
}

// One neighbour responds, even when a whole row arrives together. Never
// announce the starting arrangement or the guests added by the crowd button.
function acknowledge(people, guest, room, now, joining, roomOf) {
  let best, gap = Infinity;
  for (const p of people.values()) {
    if (p === guest || p.socialRoom !== room || roomOf(p) !== room ||
        !free(p) || now < p.greetAfter || now < p.reaction?.end) continue;
    const distance = Math.abs(xOf(guest)-xOf(p));
    if (distance < gap) { best = p; gap = distance; }
  }
  if (!best) return false;
  cue(best, joining ? 'welcome' : 'bye', now+.14, joining ? .32 : .55);
  best.greetAfter = now + 10;
  return true;
}

export function socialFloor(people, bridge, grid = null, report = null, invite = null) {
  const roomOf = bridge ? bridgeRoom : officeRoom;
  let current = null, nextCheck = 0, nextMeeting = 9, nextDoor = 0, turn = 0;
  let paused = false;
  const present = p => people.get(p.character?.agentId ?? p.id) === p;
  let pending = null;
  const id = p => p.character?.agentId ?? p.id;
  function cancelPending(reason) {
    if (pending) report?.(reason, pending.kind);
    pending = null;
  }
  function clear(reason = 'cancelled') {
    if (!current) return;
    report?.(reason, current.kind, current.group.map(id), current.preview);
    for (const p of current.group) p.reaction = null;
    current = null;
  }
  function request(kind, now, automatic = false) {
    if (current && automatic) return false;
    if (kind !== 'toast' && kind !== 'review' && kind !== 'laugh') return false;
    const rooms = new Map();
    for (const p of people.values()) {
      const room = roomOf(p);
      if (!room || !free(p)) continue;
      // The side consoles can listen across the bridge, but paper only
      // travels between the two adjacent seats at the centre console.
      if (room === 'bridge' && p.seat.name.startsWith('Chair')) continue;
      if (!rooms.has(room)) rooms.set(room, []);
      rooms.get(room).push(p);
    }
    let chosen, score = -Infinity;
    for (const [room, group] of rooms) {
      if (group.length < 2) continue;
      const cafe = room === 'cafe' || room.startsWith('mess') || room === 'lounge';
      if (automatic && kind === 'toast' && !cafe) continue;
      if (kind === 'review' && cafe) continue;
      if (!bridge && room !== (kind === 'toast' ? 'cafe' : 'meeting')) continue;
      const rank = (kind === 'toast' && cafe ? 100 : 0) + group.length - Math.max(0, 50-(now-(group[0].lastScene ?? -60)));
      if (rank > score) { chosen = group; score = rank; }
    }
    if (!chosen) return false;
    clear();
    chosen.sort((a,b) => xOf(a)-xOf(b));
    const first = chosen[0], second = chosen.at(-1);
    const group = kind === 'laugh' ? chosen : [first,second];
    const room = roomOf(first);
    if (room === 'bridge' && kind === 'laugh') {
      for (const p of people.values()) {
        if (p !== first && p !== second && roomOf(p) === room && free(p)) group.push(p);
      }
    }
    current = { first, second, group, kind, room, start:now, stage:0, preview:!automatic };
    report?.('started', kind, group.map(id), !automatic);
    for (const p of group) {
      p.lastScene = now;
      p.greetAfter = now + 10;
      p.reaction = null;
    }
    if (kind === 'toast') {
      toastPair(first, second, now);
    } else {
      cue(first,'present',now,1.35);
      followSpeaker(second, xOf(first), now);
    }
    nextMeeting = now + 27 + (turn * 7 % 11);
    return true;
  }
  function advance(now) {
    const scene = current;
    const { first, second, kind } = scene;
    const age = now-scene.start;
    if (!present(first) || !present(second) ||
        !free(first) || !free(second) || roomOf(first) !== scene.room || roomOf(second) !== scene.room) return clear();
    if (age >= (kind === 'toast' ? 2.5 : 6.1)) return clear('completed');
    if (kind === 'toast') return;
    if (kind === 'review') {
      if (age >= 4.75 && scene.stage < 2) {
        scene.stage = 2;
        cue(second,'approve',now,.78);
        cue(first,'nod',now+.40,.31);
      } else if (age >= 1.7 && scene.stage < 1) {
        scene.stage = 1;
        cue(second,'mark',now,1.65);
        followSpeaker(first,xOf(second),now);
      }
      return;
    }
    if (age >= 3.8 && scene.stage < 2) {
      scene.stage = 2;
      scene.group.forEach((p,i) => {
        if (free(p) && roomOf(p) === scene.room) cue(p,'laugh',scene.start+3.8+laughDelay(i),.95);
      });
    } else if (age >= 1.65 && scene.stage < 1) {
      scene.stage = 1;
      cue(second,'present',scene.start+1.65,1.25);
      followSpeaker(first, xOf(second), scene.start + 1.65);
    }
  }
  // Keep a single intent, never a reference to someone who might have left.
  // Only explicit previews can invite people. Ambient scenes remain opportunistic.
  function retry(now) {
    if (now >= pending.until) return cancelPending('unavailable');
    if (request(pending.kind, now)) pending = null;
    else if (invite && now >= pending.nextInvite) {
      pending.nextInvite = now + 1;
      invite(pending.room);
    }
  }
  return {
    request,
    preview(kind, now) {
      if (!['laugh', 'toast', 'review'].includes(kind)) return;
      cancelPending('cancelled');
      clear();
      pending = { kind, room:kind === 'toast' ? 'cafe' : 'meeting', until:now+30, nextInvite:now };
      retry(now);
      if (pending) report?.('waiting', kind);
    },
    get waitingRoom() { return pending?.room; },
    holds(p) {
      return (pending && p.brk?.place === pending.room) || !!current?.group.includes(p);
    },
    reset() { cancelPending('cancelled'); clear(); },
    get current() { return current; },
    update(now, still) {
      if (still) {
        if (paused && !pending && !current) return;
        cancelPending('cancelled');
        paused = true;
        clear();
        for (const p of people.values()) {
          p.socialRoom = undefined;
          p.reaction = null;
        }
        nextMeeting = now+9;
        return;
      }
      paused = false;
      if (current) advance(now);
      if (now < nextCheck) return;
      nextCheck = now + .24;
      if (pending) retry(now);
      for (const p of people.values()) {
        const room = roomOf(p), old = p.socialRoom;
        if (old === room) continue;
        if (old && !current?.group.includes(p)) p.reaction = null;
        p.socialRoom = room;
        if (old === undefined || now < nextDoor || current) continue;
        if (acknowledge(people,p,room || old,now,!!room,roomOf)) nextDoor = now+4;
      }
      // Office already owns the agenda. Only Starhike needs a quiet exchange.
      if (bridge && grid && now >= nextDoor && passingPair(people, grid, now)) nextDoor = now+4;
      if (bridge && !pending && !current && now >= nextMeeting && now >= nextDoor) {
        const kind = ['laugh','review','toast'][turn++ % 3];
        if (!request(kind,now,true)) nextMeeting = now+6;
      }
    }
  };
}

export function drawBridgeDraft(g, scene, now, sprites) {
  if (scene?.kind !== 'review') {
    if (g.visible) { g.clear(); g.visible = false; }
    return;
  }
  const a = sprites.get(scene.first.id)?.sprite, b = sprites.get(scene.second.id)?.sprite;
  if (!a || !b) return;
  const age = now - scene.start;
  const fraction = Math.max(0,Math.min(1,(age-.5)/1.1,(4.6-age)/1.1));
  const from = a.x + a.width*.78, to = b.x + b.width*.22;
  const x = Math.round(from+(to-from)*fraction);
  const y = Math.round(a.y+a.height*.86 - 3*Math.sin(fraction*Math.PI));
  const marked = age >= 2.5;
  if (scene.x === x && scene.y === y && scene.marked === marked) return;
  Object.assign(scene,{x,y,marked});
  g.visible = true;
  g.clear();
  paintSheet(g,x,y,0x9fe5ef);
  if (marked) g.rect(x-2,y-2,5,1).fill(0xa33844);
}

// The bridge has rooms separated by thin bulkheads. Check only close,
// approaching walkers and reject any blocked cell between them.
export function passingPair(people, grid, now) {
  for (const a of people.values()) {
    if (!a.moving || !a.offDuty || now < a.greetAfter) continue;
    const mugs = a.cup && a.fresh && !a.errand && !a.demoTask;
    if (!mugs && !free(a)) continue;
    for (const b of people.values()) {
      if (a === b || !b.moving || !b.offDuty || now < b.greetAfter) continue;
      if (mugs ? !b.cup || !b.fresh || b.errand || b.demoTask : !free(b)) continue;
      const dx = b.x-a.x, dy = b.y-a.y;
      const distance = dx*dx+dy*dy;
      if (distance < 400 || distance > 2304) continue;
      if (!(a.dir === 'right' ? dx>0 : a.dir === 'left' ? dx<0 : a.dir === 'up' ? dy<0 : dy>0)) continue;
      if (a.dir === b.dir) continue;
      const steps = Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))*2/grid.g);
      let clear = true;
      for (let i=1;i<steps;i++) {
        const x = Math.floor((a.x + dx*i/steps)/grid.g);
        const y = Math.floor((a.y + dy*i/steps)/grid.g);
        if (!grid.open[y*grid.W+x]) { clear=false; break; }
      }
      if (!clear) continue;
      if (mugs) toastPair(a,b,now);
      else {
        cue(a,'nod',now,.24);
        cue(b,'nod',now+.24,.24);
      }
      a.greetAfter = b.greetAfter = now+40;
      return true;
    }
  }
  return false;
}

// Only the local preview installs a reporter. The browser test listens for
// renderer acknowledgments without keeping a history on the floor.
export function reportAnimation(phase, kind, actors = [], preview = true) {
  window.dispatchEvent(new CustomEvent('cth:floor-animation', {
    detail: { phase, kind, actors, preview }
  }));
}

export function recordPose(p, now, pose, nod, report) {
  const r = p.reaction;
  const id = p.character?.agentId ?? p.id;
  if (r?.shown && !r.recorded && now < r.end &&
      (r.kind !== 'toast' || p.toast || p.character?.toast)) {
    r.recorded = true;
    report('pose', r.kind, [id], false);
  }
  if (pose?.startsWith('wave') && !r && p.waveAt !== p.lastWaveShown) {
    p.lastWaveShown = p.waveAt;
    report('pose', 'wave', [id], false);
  }
  if (p.review && p.review.age >= 0) {
    const host = p.review.host === p;
    if (host && pose?.startsWith('approve') && !p.review.approved) {
      p.review.approved = true;
      report('pose','approve',[id],p.review.preview);
    } else if (!host && nod && p.review.age >= 7.6 && !p.review.answered) {
      p.review.answered = true;
      report('pose','nod',[id],p.review.preview);
    }
  }
}
