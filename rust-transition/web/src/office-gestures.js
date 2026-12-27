import { cue, recordPose, laughLift, socialFrame, toastLift, toastPair } from './office-social.js';
import { deskMotion, leaveDesk } from './office-motion.js';
import { stationForTool } from './hive-policy.js';

// All timing comes from the floor clock. Poses never own an agent's route or job.
export function idlePose(t, seed) {
  // Stagger posture and blink rhythms independently. Looking at someone is
  // reserved for a real conversation, never a repeating idle head turn.
  const cycle = 165 + seed % 77;
  const phase = (t + (Math.imul(seed, 0x9e3779b1) >>> 0) % cycle) % cycle;
  if (phase < .65 || (phase > cycle * .62 && phase < cycle * .62 + .75)) return 'shift';
  if (phase >= 41 && phase < 42.6) return phase < 41.2 || phase >= 42.4 ? 'shift' : 'stretch';
  const blink = (t + seed % 23) % (15 + seed % 8);
  return blink < .13 || (blink >= 6 && blink < 6.13) || (blink >= 11 && blink < 11.12) ? 'blink' : '';
}

// Repeated counts are rests. The monitor and the sleeves use the same beat,
// so the last line holds steady while the typist pauses between phrases.
const keys = [1, 2, 3, 4, 4, 4, 5, 6, 7, 8, 9, 10, 11, 11, 11, 11, 12, 13, 14, 15, 16, 17, 17, 17, 17, 17];
export function deskBeat(t, activity, seed, beat = {}) {
  beat.mode = activity;
  beat.pose = '';
  beat.tick = 0;
  if (activity === 'type') {
    const step = Math.floor(t * (4.8 + seed % 15 / 10));
    const i = step % keys.length;
    beat.tick = Math.floor(step / keys.length) * keys.at(-1) + keys[i];
    beat.pose = keys[i] === keys[i - 1] ? 'typeRest' : (beat.tick % 2 ? 'typeLeft' : 'typeRight');
  } else if (activity === 'read') {
    const interval = 3.8 + seed % 23 / 10;
    const turn = t + interval * .24;
    const phase = turn % interval;
    beat.tick = Math.floor(turn / interval);
    // Reach for the mouse just before a page moves, then relax the wrist.
    const untilScroll = interval - phase;
    if (untilScroll < .5 || (beat.tick && phase < .85)) beat.pose = 'scroll';
    else if (untilScroll < .66 || (beat.tick && phase < 1.01)) beat.pose = 'mouseReach';
    else beat.pose = 'read';
  } else if (activity === 'review') {
    beat.tick = t < 1.4 ? 0 : t < 2.4 ? 1 : 2;
    beat.pose = 'read';
  } else if (activity === 'think') {
    beat.pose = 'think';
  } else {
    beat.mode = 'idle';
    // A resting deskmate can still return a greeting without an idle stretch.
    beat.pose = '';
  }
  return beat;
}

// Use the same untranslated phase/action as the thought bubble. A previous
// tool can still be in "carrying" after a terminal phase has superseded it.
export function deskActivity({ status, action, carrying }) {
  if (status === 'thinking') return 'think';
  if (status !== 'working') return 'idle';
  const word = action?.trim().toLowerCase() ?? '';
  if (word === 'thinking') return 'think';
  if (word === 'possibly stalled') return 'idle';
  if (word === 'tool result' || /^review(ing)?\b/.test(word)) return 'review';
  if (/^(typing|writing|editing)\b/.test(word)) return 'type';
  if (word === 'executing' && ['Write', 'Edit', 'TodoWrite'].includes(carrying)) return 'type';
  if (word.startsWith('using ')) {
    const tool = word.slice(6);
    if (/\breview\b/.test(tool)) return 'review';
    const { carry } = stationForTool(action.trim().slice(6));
    if (carry === 'Write' || carry === 'Edit' || carry === 'TodoWrite') return 'type';
  }
  // Watching command output and reading files both keep hands off the keys.
  return 'read';
}

function frontDeskPose(activity, t) {
  const blink = (t + 2.7) % 6.7 < .14;
  if (activity === 'think') return blink ? 'deskThinkBlink' : 'deskThink';
  if (activity === 'type') {
    // Short, uneven phrases with both wrists resting between bursts.
    const beat = t % 4.3;
    if (beat >= 3.7 || (beat > 1.35 && beat < 1.8)) return 'deskKeys';
    return Math.floor(beat * 5) % 2 ? 'deskTypeRight' : 'deskTypeLeft';
  }
  if (activity === 'review' && t < 2.4) return 'deskReview';
  if (activity === 'read' || activity === 'review') return blink ? 'deskReadBlink' : 'deskRead';
  return blink ? 'blink' : '';
}

export function chatPose(rt, chat, now) {
  const age = now - chat.start;
  if (chat.joke && age >= 4.35) return ''; // the existing group laugh takes over
  const other = rt === chat.first ? chat.second : chat.first;
  const c = rt.character;
  const dx = (other.character.sprite.container.x - c.sprite.container.x) * (c.direction === 'left' ? -1 : 1);
  const side = dx < -3 ? 'Left' : dx > 3 ? 'Right' : '';
  const speaking = rt === (chat.answer ? chat.first : chat.second);
  const seed = rt.poseSeed ?? 0;
  const turn = (rt === chat.first ? age : now - chat.repliedAt) - (seed % 5) * .02;
  // Stagger the listener's glance-in and the initiator's glance-away so a
  // side-by-side pair never snaps heads in lockstep at chat start or end.
  if (rt === chat.second && chat.answer && age < .24 + (seed % 5) * .05) return '';
  if (rt === chat.first && !chat.answer && age >= 5.8 + (seed % 4) * .14) return '';
  if (speaking && c.direction !== 'up' &&
      ((turn >= .15 && turn < .31) || (turn >= .82 && turn < .96))) return 'speak' + side;
  return side ? 'look' + side : '';
}

export function greeting(rt, now) {
  const age = now - rt.waveAt;
  if (!(age >= 0 && age < .84)) return '';
  return Math.floor(age * 6) % 2 ? 'waveHigh' : 'waveLow';
}

function facing(c, dx, dy) {
  switch (c.direction) {
    case 'right': return dx > 0;
    case 'left': return dx < 0;
    case 'up': return dy < 0;
    default: return dy > 0;
  }
}

// The mug and steam share the same graphics layer. Only reorder on a turn.
export function layerCup(container, fx, behind) {
  if ((container.children[0] === fx) !== behind)
    container.setChildIndex(fx, behind ? 0 : container.children.length - 1);
}

function freeHands(rt) {
  const c = rt.character;
  return !rt.review && !rt.paper && (!rt.run || rt.run.phase === 'toTray') && (!rt.err || rt.err.phase === 'walking') &&
    !rt.report && !rt.conversation &&
    !c.glowOn && !c.isCarryingCup() && !c.hasCupOnDesk();
}

function available(rt, now) {
  const c = rt.character;
  return (rt.mode === 'idle' || rt.mode === 'sleeping') && c.isVisible && !c.chairSteps.length &&
    (rt.greetAfter == null || now >= rt.greetAfter) && freeHands(rt) &&
    (c.state === 'walk' || c.isSitting());
}

function carryingCoffee(rt) {
  return (rt.run?.phase === 'toSip' || rt.run?.phase === 'toDesk') &&
    rt.character.isCarryingCup() && !rt.character.chairSteps.length;
}

function greet(people, now, canSee) {
  for (const a of people.values()) {
    const c = a.character;
    if (c.state !== 'walk') continue;
    const mugs = carryingCoffee(a) && now >= (a.greetAfter ?? 0);
    if (!mugs && !available(a, now)) continue;
    for (const b of people.values()) {
      if (a === b || (mugs ? !carryingCoffee(b) || now < b.greetAfter : !available(b, now))) continue;
      const other = b.character;
      const dx = other.sprite.container.x - c.sprite.container.x;
      const dy = other.sprite.container.y - c.sprite.container.y;
      const d2 = dx * dx + dy * dy;
      if (d2 < 144 || d2 > 1296 || !facing(c, dx, dy) || !canSee(c, other)) continue;
      if (mugs) {
        toastPair(a,b,now);
        a.greetAfter = b.greetAfter = now+45;
        break;
      }
      if (other.state === 'walk' && (d2 < 24*24 || a.greetAfter != null || c.passing)) {
        cue(a,'nod',now,.24);
        cue(b,'nod',now+.24,.24);
        a.greetAfter = b.greetAfter = now+45;
        break;
      }
      a.waveAt = now;
      b.waveAt = now + .23;
      b.replyPending = true;
      a.greetAfter = b.greetAfter = now + 45;
      break;
    }
  }
}

function offset(id) {
  let hash = 0;
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return Math.imul(hash, 0x9e3779b1) >>> 0;
}

// Freeze the monitor and hands on the same beat during a short interruption.
export function workMotion(rt, now, activity) {
  if (rt.lastDeskActivity !== activity) {
    rt.lastDeskActivity = activity;
    rt.deskSince = now;
    rt.restSince = undefined;
  }
  const motion = deskMotion(rt, now, activity, rt.poseSeed, rt.finishing);
  if (motion && motion !== 'focus') {
    rt.restSince ??= now;
  } else if (rt.restSince != null) {
    rt.deskSince += now - rt.restSince;
    rt.restSince = undefined;
  }
  rt.workAge = (rt.restSince ?? now) - rt.deskSince;
  return motion;
}

export function updateGestures(people, now, canSee, still = false, report = null) {
  // Pair at most five times a second. The renderer supplies a reusable Map.
  if (!still && canSee) greet(people, now, canSee);
  for (const rt of people.values()) {
    const c = rt.character;
    const desk = c.isSittingAtDesk();
    rt.screen?.setOn(desk);
    const visible = !still && c.isVisible &&
      (!!rt.deskPreview || (rt.mode !== 'quiet' && rt.mode !== 'attention' && !(rt.seatIndex === 0 && rt.mode === 'sleeping')));
    const active = visible && !c.chairSteps.length;
    const free = active && freeHands(rt);
    // A hand or chair transition can start during the reply delay. Keep
    // the acknowledgment independent of the route, hand props and desk pose.
    if (!visible) {
      rt.replyPending = false;
      rt.nodUntil = undefined;
    }
    if (rt.replyPending && now >= rt.waveAt) {
      rt.replyPending = false;
      if (!free) rt.nodUntil = now + .24;
    }
    if (!free && !rt.replyPending) rt.waveAt = undefined;
    if (!desk || !active || rt.review) {
      if (rt.wasSeated !== false) leaveDesk(rt);
      rt.lastDeskActivity = undefined;
    }
    let pose = '', mode = '', tick = 0, nod = false;
    if (active) {
      rt.poseSeed ??= offset(c.agentId);
      if (rt.review?.age >= 0) {
        const { host, side, age } = rt.review;
        if (host === rt) {
          mode = 'review';
          tick = age < 1 ? 0 : age < 4.6 ? 1 : age < 5.4 ? 2 : 3;
          if (age >= 2.7 && age < 4 || age >= 5.9 && age < 7.1) pose = side < 0 ? 'lookLeft' : 'lookRight';
          else if (age >= 4 && age < 5.9) pose = side > 0 ? 'pointRight' : 'pointLeft';
          else if (age >= 7.2 && age < 8.05) pose = side < 0 ? 'approveLeft' : 'approveRight';
          nod = age >= 2.2 && age < 2.45;
        } else {
          if (age >= 1.1 && age < 2.1) pose = side < 0 ? 'pointRight' : 'pointLeft';
          else if (age >= 2.7 && age < 6.8) pose = side < 0 ? 'lookRight' : 'lookLeft';
          nod = age >= 7.6 && age < 7.85;
        }
      } else if (desk) {
        const activity = rt.deskPreview || (rt.demoWork ? 'type' : c.glowOn ? rt.deskActivity ?? 'read' : 'idle');
        const motion = workMotion(rt, now, activity);
        const hold = motion && motion !== 'focus';
        const age = rt.workAge;
        nod = activity === 'review' && age >= 1.4 && age < 1.67;
        if (c.direction === 'up') {
          const beat = rt.beat = deskBeat(age, activity, rt.poseSeed, rt.beat);
          mode = beat.mode;
          tick = beat.tick;
          if (c.glowOn || free) pose = greeting(rt, now) || beat.pose;
        } else pose = frontDeskPose(activity, age);
        if (hold) {
          const rear = c.direction === 'up';
          if (motion === 'reach') pose = rear ? 'typeRest' : 'deskKeys';
          else if (motion === 'mail') pose = rear ? 'read' : 'deskRead';
          else pose = motion === 'finish' ? 'relax' : rear ? 'shift' : 'deskKeys';
          nod = rear && motion === 'mail';
        } else if (motion === 'focus' && (activity === 'type' || activity === 'read')) {
          nod = true;
        }
      } else if (rt.run?.grip) {
        pose = rt.run.grip;
        nod = pose === 'washDip';
      } else if (rt.conversation) pose = chatPose(rt, rt.conversation, now);
      else if (free) pose = greeting(rt, now) || (c.isSitting() ? idlePose(now, rt.poseSeed) : c.passing ? 'shift' : '');
    }
    if (rt.reaction) {
      const drinking = rt.reaction.kind === 'toast' && (rt.conversation || carryingCoffee(rt));
      if (!active || (!free && !drinking) || desk || rt.mode === 'busy') rt.reaction = null;
      const reaction = socialFrame(rt, now);
      if (reaction === 'welcome' || reaction === 'nod') nod = true;
      else if (reaction === 'bye') pose = 'waveLow';
      else if (reaction === 'present') pose = 'pointRight';
      else if (reaction === 'laugh') {
        pose = laughLift(now - rt.reaction.at, rt.poseSeed) ? 'relax' : '';
      } else if (reaction === 'toast') {
        c.toastSide = rt.reaction.side;
        if (c.isSitting()) pose = c.toastSide < 0 ? 'toastLeft' : 'toastRight';
      }
      else if (reaction) pose = reaction;
    }
    if (c.toast || rt.reaction?.kind === 'toast') c.toast = toastLift(rt, now);
    // Closed eyes are invisible from behind.
    c.sprite.setPose(pose === 'blink' && c.direction === 'up' ? '' : pose, nod || now < rt.nodUntil);
    if (report && active && (rt.reaction || rt.review || rt.waveAt != null)) recordPose(rt, now, pose, nod, report);
    rt.screen?.update(mode, tick);
  }
}

// Eleven by six native pixels inside the existing powered-on monitor tile.
export function paintMonitor(draw, mode, tick) {
  if (mode === 'review') {
    draw(3, 11, 11, 6, 0xfff6dc);
    const focus = tick === 0 ? 0 : tick === 3 ? 2 : 1;
    draw(3, 11 + 2 * focus, 11, 2, 0x9fe5ef);
    for (let i = 0; i < 3; i++) draw(4, 11 + i * 2, i === 1 && tick >= 2 ? 8 : 6 - i, 1,
      i === 1 && tick >= 2 ? 0xa33844 : 0x354557);
  } else if (mode === 'read') {
    draw(4, 11, 9, 6, 0xfff6dc);
    for (let i = 0; i < 3; i++) {
      const row = (i + tick) % 4;
      draw(5, 11 + i * 2, [6, 4, 5, 3][row], 1, row ? 0x657388 : 0xb86b51);
    }
    draw(12, 11 + tick % 5, 1, 2, 0x435877);
  } else if (mode === 'type') {
    draw(3, 11, 11, 6, 0x293451);
    draw(4, 12, 4, 1, 0x82dbca);
    draw(6, 14, 6, 1, 0xeeb669);
    draw(4, 16, tick % 7 + 1, 1, 0xa1cbee);
    draw(5 + tick % 7, 16, 1, 1, 0xffffff);
  }
}
