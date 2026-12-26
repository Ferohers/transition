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

export function seatEase(k) {
  return k * k * (3 - 2 * k);
}

// Native pixels. Only the drawn figure eases ahead (at most 1.19 px).
// Derive the feet from distance travelled so a yield can't run in place.
export const WALK_STRIDE_PX = 28;
export const BUSY_IDLE_HOLD_S = 2.2;
export const DESK_DWELL_S = 1.8;
export const BUBBLE_HOLD_S = 1.3;
const WALK_ACCEL = 180;
const WALK_DECEL = 240;
const CORNER_FILLET_PX = 6;

export function travelPose(p, dir, distance, dx, dy, nextX, nextY, last) {
  const left = Math.max(Math.abs(dx), Math.abs(dy));
  const lead = last && left < 8 ? (1 - left / 8) ** 2 : 0;
  p.leadX = lead ? dx * lead : 0;
  p.leadY = lead ? dy * lead : 0;
  p.stride = last && left < 2 ? 0 : ((p.stride || 0) + distance) % WALK_STRIDE_PX;
  const q = WALK_STRIDE_PX / 4;
  p.foot = p.stride < q || p.stride >= q * 2 && p.stride < q * 3 ? 0 : p.stride < q * 2 ? 1 : 2;
  p.bobY = last && left < 2 ? 0 : (p.foot ? -0.6 : 0);
  if (!last && left <= 2) {
    if ((dir === 'up' || dir === 'down') && nextX && !nextY) return nextX > 0 ? 'right' : 'left';
    if ((dir === 'left' || dir === 'right') && nextY && !nextX) return nextY > 0 ? 'down' : 'up';
  }
  return dir;
}

// Smooth scalar speed envelope: gentle start ramp, subtle corner slowdown,
// and soft deceleration into stops. Zero allocations.
export function stepSpeed(p, baseSpeed, dt, distToTarget, turnKind, isFinal) {
  let desired = baseSpeed;
  if (isFinal && distToTarget < 12) {
    desired *= 0.45 + 0.55 * (distToTarget / 12);
  } else if (turnKind === 1 && distToTarget < 10) {
    // 90-degree corner ease
    desired *= 0.58 + 0.42 * (distToTarget / 10);
  } else if (turnKind === 2 && distToTarget < 10) {
    // 180-degree reversal ease
    desired *= 0.35 + 0.65 * (distToTarget / 10);
  }
  const cur = p.curSpeed ?? 0;
  const rate = desired >= cur ? WALK_ACCEL : WALK_DECEL;
  const delta = rate * dt;
  const next = desired >= cur ? Math.min(desired, cur + delta) : Math.max(desired, cur - delta);
  p.curSpeed = next;
  return next * dt;
}

// C1-continuous quadratic Bezier corner fillet offset around a 90-degree bend.
// Only applied when the inner diagonal tile is open so characters never clip walls.
export function cornerArc(p, distToCorner, inX, inY, outX, outY, canCut) {
  if (!canCut || !(distToCorner >= 0 && distToCorner < CORNER_FILLET_PX) ||
      (inX === outX && inY === outY) || (inX === -outX && inY === -outY)) {
    p.arcX = 0;
    p.arcY = 0;
    return;
  }
  const s = (CORNER_FILLET_PX - distToCorner) / (2 * CORNER_FILLET_PX);
  const k = s * s * CORNER_FILLET_PX;
  p.arcX = k * (outX - inX);
  p.arcY = k * (outY - inY);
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

export function smoothDeskActivity(rt, nextActivity, now, immediate = false) {
  if (immediate || !rt.deskActivity || nextActivity === rt.deskActivity ||
      rt.deskActivity === 'idle' || nextActivity === 'idle') {
    rt.deskActivityAt = now;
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
