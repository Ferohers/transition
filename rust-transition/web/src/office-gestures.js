// All timing comes from the floor clock. Poses never own an agent's route or job.
export function idlePose(t, seed) {
  // Stagger posture and blink rhythms independently. Looking at someone is
  // reserved for a real conversation, never a repeating idle head turn.
  const cycle = 165 + seed % 77;
  const phase = (t + (seed >>> 8) % cycle) % cycle;
  if (phase < .65 || (phase > cycle * .62 && phase < cycle * .62 + .75)) return 'shift';
  if (phase >= 41 && phase < 42.6) return phase < 41.2 || phase >= 42.4 ? 'shift' : 'stretch';
  const blink = (t + seed % 23) % (15 + seed % 8);
  return blink < .13 || (blink >= 6 && blink < 6.13) || (blink >= 11 && blink < 11.12) ? 'blink' : '';
}

// One result per resident. Desk state is evaluated on every floor tick.
export function deskBeat(t, working, seed, beat = { mode: '', pose: '' }) {
  if (!working) {
    beat.mode = (t + seed % 31) % (32 + seed % 17) < 6 ? 'read' : 'idle';
    beat.pose = idlePose(t, seed);
    return beat;
  }
  const phase = t % 8;
  if (phase < 1.7 || (phase >= 3.6 && phase < 6.4)) {
    beat.mode = 'type';
    beat.pose = Math.floor(t * 6) % 2 ? 'typeRight' : 'typeLeft';
  } else if (phase >= 2.65 && phase < 3.6) {
    beat.mode = beat.pose = 'think';
  } else {
    beat.mode = 'read';
    beat.pose = phase > 7.4 ? 'shift' : '';
  }
  return beat;
}

export function chatPose(rt, chat, now) {
  const age = now - chat.start;
  if (chat.joke && age >= 4.35) return ''; // the existing group laugh takes over
  const other = rt === chat.first ? chat.second : chat.first;
  const c = rt.character;
  const dx = (other.character.sprite.container.x - c.sprite.container.x) * (c.direction === 'left' ? -1 : 1);
  const side = dx < -3 ? 'Left' : dx > 3 ? 'Right' : '';
  const speaking = rt === (chat.answer ? chat.first : chat.second);
  const turn = rt === chat.first ? age : now - chat.repliedAt;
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

function freeHands(rt) {
  const c = rt.character;
  return !rt.paper && (!rt.run || rt.run.phase === 'toTray') && (!rt.err || rt.err.phase === 'walking') &&
    !rt.report && !rt.conversation &&
    !c.glowOn && !c.isCarryingCup() && !c.hasCupOnDesk();
}

function available(rt, now) {
  const c = rt.character;
  return (rt.mode === 'idle' || rt.mode === 'sleeping') && c.isVisible && !c.chairSteps.length &&
    (rt.greetAfter == null || now >= rt.greetAfter) && freeHands(rt) &&
    (c.state === 'walk' || c.isSitting());
}

function greet(people, now, canSee) {
  for (const a of people.values()) {
    const c = a.character;
    if (c.state !== 'walk' || !available(a, now)) continue;
    for (const b of people.values()) {
      if (a === b || !available(b, now)) continue;
      const other = b.character;
      const dx = other.sprite.container.x - c.sprite.container.x;
      const dy = other.sprite.container.y - c.sprite.container.y;
      const d2 = dx * dx + dy * dy;
      if (d2 < 144 || d2 > 1296 || !facing(c, dx, dy) || !canSee(c, other)) continue;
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

const monitorRate = { idle: 0, type: 6, read: 2, think: 3 };

export function updateGestures(people, now, canSee, still = false) {
  // Pair at most five times a second. The renderer supplies a reusable Map.
  if (!still && canSee) greet(people, now, canSee);
  for (const rt of people.values()) {
    const c = rt.character;
    const desk = c.isSittingAtDesk();
    rt.screen?.setOn(desk);
    const visible = !still && c.isVisible && rt.mode !== 'quiet' && rt.mode !== 'attention';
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
    if (!desk || !c.glowOn || !active) rt.workStart = undefined;
    let pose = '', mode = '', tick = 0;
    if (active) {
      rt.poseSeed ??= offset(c.agentId);
      if (desk) {
        if (c.glowOn) rt.workStart ??= now;
        const t = now - (rt.workStart ?? 0);
        const beat = rt.beat = deskBeat(t, c.glowOn, rt.poseSeed, rt.beat);
        mode = beat.mode;
        tick = Math.floor(t * monitorRate[mode]);
        if (c.glowOn || free) pose = greeting(rt, now) || beat.pose;
      } else if (rt.conversation) pose = chatPose(rt, rt.conversation, now);
      else if (free) pose = greeting(rt, now) || (c.isSitting() ? idlePose(now, rt.poseSeed) : '');
    }
    // Closed eyes are invisible from behind.
    c.sprite.setPose(pose === 'blink' && c.direction === 'up' ? '' : pose, now < rt.nodUntil);
    rt.screen?.update(mode, tick);
  }
}

// Eleven by six native pixels inside the existing powered-on monitor tile.
export function paintMonitor(draw, mode, tick) {
  if (mode === 'read') {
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
  } else if (mode === 'think') {
    draw(3, 11, 11, 6, 0x343452);
    draw(4, 15, 2, 2, 0xf2b36c);
    draw(7, 14, 2, 3, 0x83c3e5);
    const h = 4 + tick % 3;
    draw(10, 17 - h, 2, h, 0x89dbb7);
  }
}
