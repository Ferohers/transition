// Visual state lives on the existing resident and uses floor seconds.
// Never defer a task, edit a path or synthesize a success from an idle status.
export function deskSignal(desk, now, complete) {
  if (!desk || !desk.wasSeated || (!complete && now < desk.finishUntil)) return;
  if (complete) desk.finishUntil = now + .65;
  else desk.mailUntil = now + .36 + (desk.poseSeed % 9 || 0) * .02;
}

export function leaveDesk(desk) {
  desk.wasSeated = false;
  desk.finishUntil = desk.mailUntil = desk.focusStart = desk.reachUntil = undefined;
}

export function deskMotion(desk, now, activity, seed, finishing = false) {
  if (desk.wasSeated === false) desk.reachUntil = now + .38 + seed % 8 * .015;
  desk.wasSeated = true;
  if (activity === 'idle') desk.focusStart = undefined;
  else desk.focusStart ??= now;
  if (finishing || now < desk.finishUntil) return 'finish';
  if (now < desk.mailUntil) return 'mail';
  if (activity === 'idle') return '';
  if (now < desk.reachUntil) return desk.reachUntil - now > .21 ? 'settle' : 'reach';
  // One sustained change of posture, never a repeating head bob.
  const phase = (now - desk.focusStart) % (53 + seed % 31);
  const focus = 13 + seed % 17;
  return phase >= focus && phase < focus + 5 + seed % 3 ? 'focus' : '';
}

// A change of plan can reverse a seat step halfway through the slide.
export function chairContact(step) {
  const t = Math.min(1, step.t / step.ms);
  return step.start + (Number(step.sit) - step.start) * t;
}

// A blocked resident and the question board must never blink out.
export const attentionAlpha = seconds => .85 + .15 * Math.cos(seconds * 2.4);

export function seatEase(k) {
  return k * k * (3 - 2 * k);
}

// Native pixels. Only the drawn figure eases ahead (at most 1.19 px).
// Derive the feet from distance travelled so a yield can't run in place.
export const WALK_STRIDE_PX = 22;
export const BUSY_IDLE_HOLD_S = 2.2;
export const DESK_DWELL_S = 1.8;
export const BUBBLE_HOLD_S = 1.3;
const WALK_ACCEL = 150;
const WALK_DECEL = 180;
const START_SPEED_FRACTION = 0.55;

export function advanceFeet(p, distance) {
  p.stride = ((p.stride || 0) + distance) % WALK_STRIDE_PX;
  // Fractional steps can land a few ulps short of a contact frame.
  const phase = Math.floor(p.stride * 4 / WALK_STRIDE_PX + 1e-9) % 4;
  p.foot = phase === 3 ? 2 : phase & 1;
}

export function travelPose(p, dir, distance, dx, dy, nextX, nextY, last) {
  const left = Math.max(Math.abs(dx), Math.abs(dy));
  const lead = last && left < 8 ? (1 - left / 8) ** 2 : 0;
  p.leadX = lead ? dx * lead : 0;
  p.leadY = lead ? dy * lead : 0;
  if (last && left < 2) p.stride = p.foot = 0;
  else advanceFeet(p, distance);
  if (!last && left <= 2) {
    if ((dir === 'up' || dir === 'down') && nextX && !nextY) return nextX > 0 ? 'right' : 'left';
    if ((dir === 'left' || dir === 'right') && nextY && !nextX) return nextY > 0 ? 'down' : 'up';
  }
  return dir;
}

// Smooth scalar speed envelope: brisk start-up from rest, gentle corner ease
// (never freezing a mid-stride frame), and soft arrival deceleration. Zero allocations.
export function stepSpeed(p, baseSpeed, dt, distToTarget, turnKind, isFinal) {
  let desired = baseSpeed;
  if (isFinal && distToTarget < 8) {
    desired *= 0.72 + 0.28 * (distToTarget / 8);
  } else if (turnKind === 1 && distToTarget < 6) {
    // Subtle 90-degree corner ease without sluggish leg holds
    desired *= 0.82 + 0.18 * (distToTarget / 6);
  } else if (turnKind === 2 && distToTarget < 8) {
    // 180-degree reversal ease
    desired *= 0.65 + 0.35 * (distToTarget / 8);
  }
  const cur = p.curSpeed > 0 ? p.curSpeed : baseSpeed * START_SPEED_FRACTION;
  const rate = desired >= cur ? WALK_ACCEL : WALK_DECEL;
  const delta = rate * dt;
  const next = desired >= cur ? Math.min(desired, cur + delta) : Math.max(desired, cur - delta);
  p.curSpeed = next;
  return next * dt;
}

// Derive cardinal facing from the active remaining segment (when walking) so
// crossing a corner vertex never flickers back to the previous axis for 1 frame.
export function segmentDirection(fallback, segDx, segDy, moveDx, moveDy) {
  const dx = Math.abs(segDx) > 0.01 || Math.abs(segDy) > 0.01 ? segDx : moveDx;
  const dy = Math.abs(segDx) > 0.01 || Math.abs(segDy) > 0.01 ? segDy : moveDy;
  if (dx === 0 && dy === 0) return fallback;
  // On a diagonal, keep a valid incoming facing until one axis wins.
  if (Math.abs(Math.abs(dx) - Math.abs(dy)) < .01) {
    if (dx && fallback === (dx > 0 ? 'right' : 'left')) return fallback;
    if (dy && fallback === (dy > 0 ? 'down' : 'up')) return fallback;
  }
  return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
}

// Presentation-only floor hysteresis driven by the renderer clock (seconds).
// Never mutates worker status or allocates timers.
export function smoothFloorMode(rt, rawMode, now, immediate = false) {
  if (immediate || rt.mode == null) {
    rt.idlePendingAt = 0;
    return rawMode;
  }
  if (rt.mode === 'busy' && rawMode === 'idle') {
    if (!rt.idlePendingAt) rt.idlePendingAt = now || 1e-6;
    if (now - rt.idlePendingAt + 1e-9 < BUSY_IDLE_HOLD_S) return 'busy';
    rt.idlePendingAt = 0;
    return 'idle';
  }
  rt.idlePendingAt = 0;
  return rawMode;
}

export function settleDeskActivity(rt, now) {
  if (rt.pendingDeskActivity && now - rt.deskActivityAt >= DESK_DWELL_S) {
    rt.deskActivity = rt.pendingDeskActivity;
    rt.deskActivityAt = now;
    rt.pendingDeskActivity = undefined;
  }
}

export function smoothDeskActivity(rt, nextActivity, now, immediate = false) {
  if (immediate || !rt.deskActivity || nextActivity === rt.deskActivity ||
      rt.deskActivity === 'idle' || nextActivity === 'idle') {
    if (immediate || nextActivity !== rt.deskActivity) rt.deskActivityAt = now;
    rt.pendingDeskActivity = undefined;
    return nextActivity;
  }
  if (now - (rt.deskActivityAt ?? 0) + 1e-9 < DESK_DWELL_S) {
    rt.pendingDeskActivity = nextActivity;
    return rt.deskActivity;
  }
  rt.deskActivityAt = now;
  rt.pendingDeskActivity = undefined;
  return nextActivity;
}

export function smoothThought(rt, text, tool, urgent, now, immediate = false) {
  const normText = text ?? '';
  if (normText === rt.shownBubbleText && tool === rt.shownBubbleTool) {
    rt.pendingBubbleText = undefined;
    rt.pendingBubbleTool = undefined;
    return false;
  }
  if (immediate || urgent || rt.shownBubbleText === undefined ||
      now - (rt.shownBubbleAt ?? -Infinity) + 1e-9 >= BUBBLE_HOLD_S) {
    rt.shownBubbleText = normText;
    rt.shownBubbleTool = tool;
    rt.shownBubbleAt = now;
    rt.pendingBubbleText = undefined;
    rt.pendingBubbleTool = undefined;
    return true;
  }
  rt.pendingBubbleText = normText;
  rt.pendingBubbleTool = tool;
  return false;
}

export function clearThoughtHold(rt) {
  rt.shownBubbleText = undefined;
  rt.shownBubbleTool = undefined;
  rt.pendingBubbleText = undefined;
  rt.pendingBubbleTool = undefined;
}

// Both themes use the Pixi ticker's raw milliseconds. Recover a short stall
// gradually, never replay a suspension or advance on a paused redraw.
export function floorClock() {
  let pending = 0;
  return (ms, paused = false, still = false) => {
    if (paused || still || !(ms > 0 && ms <= 250)) pending = 0;
    if (paused || !(ms > 0 && ms <= 250)) return 0;
    const dt = Math.min(100, ms + Math.min(pending, 16));
    pending = still ? 0 : Math.min(100, pending + ms - dt);
    return dt;
  };
}

// Quiet scenes still need the simulation for visits, timed notes and speech.
// Borrow the existing post-render callback to check the direct-input budget.
export function floorPace(ticker, motion) {
  let hold = 600, fast = 0, cost = Infinity;
  function apply() {
    if (!ticker.started || !ticker.maxFPS) return;
    const fps = motion.matches ? 12 : fast && cost < 12 ? 60 : hold ? 30 : 15;
    if (ticker.maxFPS !== fps) ticker.maxFPS = fps;
  }
  return {
    painted(ms) {
      cost = ms;
      if (ms >= 12) fast = 0;
    },
    wake(direct = false) {
      hold = 600;
      if (direct && !motion.matches) fast = 200;
      apply();
    },
    update(ms, active) {
      hold = active ? 600 : Math.max(0, hold - ms);
      fast = Math.max(0, fast - ms);
      apply();
    },
  };
}
