import { laughLift, socialFrame, toastLift } from './office-social.js';
import { deskBeat, idlePose, workMotion } from './office-gestures.js';
import { leaveDesk, settleDeskActivity } from './office-motion.js';

// Starhike has one 32px cell per facing and stance. Sample that resident's
// recolored sleeves and shoes once, keeping the chair, face and feet anchored.
// Only allocate a strip for a row that actually moves. The appearance owns it.
export const crewCells = { left: 1, right: 2, reach: 3, lean: 4, relax: 5, keys: 6, lookLeft: 7, lookRight: 8, approve: 9 };

export function crewStrip(source, row, dir, sitting) {
  const strip = document.createElement('canvas');
  const count = sitting ? 9 : 3;
  strip.width = count * 32;
  strip.height = 32;
  const ctx = strip.getContext('2d');
  const side = dir === 'left' || dir === 'right';
  const sign = dir === 'left' ? -1 : 1;
  const copy = (x,y,w,h,dx=0,dy=0) =>
    ctx.drawImage(source,x,row*32+y,w,h,x+dx,y+dy,w,h);
  for (let cell = 1; cell <= count; cell++) {
    copy(0,0,32,32);
    if (!sitting) {
      if (cell === 3) {
        // Passing in a tight aisle, briefly draw in the leading shoulder.
        const x = side ? (sign > 0 ? 18 : 10) : (dir === 'up' ? 8 : 20);
        ctx.clearRect(x,21,4,7);
        copy(x,21,4,7,x < 16 ? 1 : -1,0);
      } else if (side) {
        // The side view has one silhouette for both legs. Separate
        // the leading toe and trailing heel without splitting the hips.
        const stride = cell === 1 ? sign : -sign;
        ctx.clearRect(10,29,12,3);
        copy(10,28,12,4,stride);
        copy(10,30,12,2,-stride,-1);
      } else {
        const x = cell === 1 ? 10 : 16;
        ctx.clearRect(x,29,6,3);
        copy(x,29,6,3,0,-1);
      }
    } else if (cell === crewCells.lookLeft || cell === crewCells.lookRight) {
      // Tilt only the head. The shoulders remain anchored to the seat.
      ctx.clearRect(0,0,32,20);
      copy(0,0,32,21,cell === crewCells.lookLeft ? -1 : 1);
    } else if (cell === crewCells.approve && !side) {
      // Reuse the resident's own cuff and skin tones for a raised thumb.
      ctx.clearRect(8,24,4,4);
      copy(8,22,4,6,-2,-4);
      copy(9,25,1,2,-1,-9);
      copy(9,25,2,2,-2,-5);
    } else if (cell === crewCells.lean || cell === crewCells.relax) {
      const toward = cell === crewCells.lean ? 1 : -1;
      ctx.clearRect(0,0,32,20);
      copy(0,0,32,21,side ? sign*toward : 0,toward);
    } else if (side) {
      // Bring the near hand forward, with a separate longer mouse reach.
      const reach = cell === crewCells.reach ? 3 : 2;
      const x = 13;
      copy(x,22,6,2,0,3);
      copy(x,24,6,4,sign*reach,cell === crewCells.left ? -1 : -2);
    } else {
      for (const left of [true,false]) {
        const x = left ? 8 : 20;
        const pressed = cell === (left ? crewCells.left : crewCells.right);
        const mouse = !left && cell === crewCells.reach;
        ctx.clearRect(x,24,4,4);
        copy(x,23,4,5,mouse ? 0 : dir === 'down' ? (left ? 1 : -1) : 0,
          mouse ? -3 : pressed ? -1 : -2);
      }
    }
    ctx.translate(32,0);
  }
  return strip;
}

export function crewPose(p, now, still, passing) {
  if (p.toast) p.toast = 0;
  if (still || !p.seated) {
    p.panel = undefined;
    if (p.wasSeated !== false) leaveDesk(p);
    p.lastDeskActivity = undefined;
    if (still) p.deskPreview = null;
    if (still || !p.moving) return 0;
    if (p.cup && p.fresh && p.offDuty) p.toast = toastLift(p,now);
    return p.foot || (passing ? 3 : 0);
  }
  if (p.deskPreview && now >= p.previewUntil) p.deskPreview = null;
  settleDeskActivity(p, now);
  const activity = p.deskPreview || (p.demoWork ? 'type' : p.deskActivity || 'idle');
  if (p.reaction && p.offDuty && activity === 'idle' && !p.demoTask && !p.deskPreview &&
      !p.finishing && !(now < p.mailUntil || now < p.finishUntil)) {
    switch (socialFrame(p, now)) {
      case 'nod': case 'welcome': return crewCells.lean;
      case 'bye': case 'approve': return crewCells.approve;
      case 'present': return crewCells.reach;
      case 'mark': return crewCells.left;
      case 'lookLeft': return crewCells.lookLeft;
      case 'lookRight': return crewCells.lookRight;
      case 'laugh': return laughLift(now - p.reaction.at, p.poseSeed) ? crewCells.relax : 0;
      case 'toast':
        p.toast = toastLift(p,now);
        return crewCells.keys;
    }
  }
  if (activity === 'idle' && p.lastDeskActivity === 'idle' && !p.finishing &&
      !(now < p.mailUntil || now < p.finishUntil)) {
    p.panel = undefined;
    return p.offDuty && p.status === 'idle' && !p.reaction && !p.cup &&
      idlePose(now, p.poseSeed) === 'stretch' ? crewCells.relax : 0;
  }
  const motion = workMotion(p, now, activity);
  if (motion === 'finish') return crewCells.relax;
  if (motion === 'mail') return crewCells.lean;
  p.panel = undefined;
  if (motion === 'settle' || activity === 'idle') return 0;
  if (motion === 'reach') return crewCells.keys;
  const beat = p.beat = deskBeat(p.workAge, activity, p.poseSeed, p.beat);
  if (activity === 'type') p.panel = (beat.tick + p.poseSeed) % 5;
  if (motion === 'focus' || activity === 'think' || activity === 'review' && p.workAge < 2.4) return crewCells.lean;
  switch (beat.pose) {
    case 'typeLeft': return crewCells.left;
    case 'typeRight': return crewCells.right;
    case 'typeRest': case 'mouseReach': return crewCells.keys;
    case 'scroll': return crewCells.reach;
    default: return 0;
  }
}
