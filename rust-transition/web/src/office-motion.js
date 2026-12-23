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
export function travelPose(p, dir, distance, dx, dy, nextX, nextY, last) {
  const left = Math.max(Math.abs(dx), Math.abs(dy));
  const lead = last && left < 8 ? (1 - left / 8) ** 2 : 0;
  p.leadX = lead ? dx * lead : 0;
  p.leadY = lead ? dy * lead : 0;
  p.stride = last && left < 2 ? 0 : ((p.stride || 0) + distance) % 20;
  p.foot = p.stride < 5 || p.stride >= 10 && p.stride < 15 ? 0 : p.stride < 10 ? 1 : 2;
  if (!last && left <= 3) {
    if ((dir === 'up' || dir === 'down') && nextX && !nextY) return nextX > 0 ? 'right' : 'left';
    if ((dir === 'left' || dir === 'right') && nextY && !nextX) return nextY > 0 ? 'down' : 'up';
  }
  return dir;
}
