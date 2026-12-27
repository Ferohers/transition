// Compose inside the existing 18×32 silhouette, before the shared outline pass.
// Keep feet, chair masks and costumes in the same coordinate space.
export function expression(r, pose) {
  if (pose === 'blink' || pose === 'stretch' || pose.endsWith('Blink')) return { ...r, eyes: 'squint' };
  if (pose.startsWith('speak')) return { ...r, speaking: true };
  if (pose.startsWith('wave')) return { ...r, mouth: 'smile' };
  return r;
}

export function paintPose(buf, px, c, pose, back, nod = false) {
  const { set, w } = px;
  const { base, sh, hi, skin } = c;
  const dip = Number(nod) + Number(pose.startsWith('deskRead') || pose === 'deskReview' || pose === 'think');
  if (pose === 'relax') {
    // Lift the shoulders away from the keyboard, keeping the lap fixed.
    buf.copyWithin(0, w * 4, 21 * w * 4);
  } else if (dip) {
    // Lower the gaze toward the laptop without moving the chair or jacket.
    buf.copyWithin(w * 4 * dip, 0, (18 - dip) * w * 4);
    buf.fill(0, 0, w * 4 * dip);
  }
  const turn = pose.startsWith('look') || pose.startsWith('speak');
  if (turn) {
    const dx = pose.endsWith('Left') ? -1 : pose === 'speak' ? 0 : 1;
    // Move only the head and preserve translucent pixels at hair edges.
    if (dx) for (let y = 0; y < 18; y++) {
      const i = y * w * 4;
      buf.copyWithin(i + (dx > 0 ? 4 : 0), i + (dx < 0 ? 4 : 0), i + (dx > 0 ? w - 1 : w) * 4);
      px.clear(dx > 0 ? 0 : w - 1, y);
    }
    return;
  }

  function palm(x, y) {
    set(x, y, skin.hi);
    set(x + 1, y, skin.base);
    set(x, y + 1, skin.base);
    set(x + 1, y + 1, skin.sh);
  }
  function raised(left, top) {
    const x = left ? 1 : 16, d = left ? 1 : -1;
    for (let y = top + 2; y <= 19; y++) {
      set(x, y, y === 19 ? sh : base);
      set(x + d, y, hi);
    }
    set(x + 2 * d, 18, base);
    set(x + 2 * d, 19, base);
    set(x + 2 * d, 20, sh);
    palm(left ? 1 : 15, top);
    set(x + 2 * d, top + 1, skin.base);
  }
  if (pose.startsWith('deskThink')) {
    // Tilt the crown one pixel toward the supporting hand. Keep the jaw
    // anchored above the cuff, including on the closed-eye frame.
    for (let y = 0; y < 8; y++) {
      const i = y * w * 4;
      buf.copyWithin(i + 4, i, i + (w - 1) * 4);
      px.clear(0, y);
    }
    for (let y = 18; y <= 22; y++) {
      const x = 10 + Math.floor((y - 18) / 2);
      set(x, y, sh);
      set(x + 1, y, hi);
      set(x + 2, y, base);
    }
    set(11, 18, [255, 243, 222]);
    set(12, 18, [255, 243, 222]);
    palm(10, 16);
    set(9, 17, skin.sh);
    set(12, 15, skin.hi);
    set(12, 16, skin.base);
  } else if (pose === 'deskReview') {
    // Lean onto the left wrist while checking the result.
    set(3, 19, hi);
    set(3, 20, hi);
    set(4, 20, base);
    set(4, 21, hi);
    set(5, 21, sh);
    palm(5, 22);
    set(7, 23, skin.sh);
  } else if (pose.startsWith('deskType') || pose === 'deskKeys') {
    // Only rows 0–23 are visible above the front desk. Keep the forearms
    // angled inward with the lower hand disappearing at the laptop edge.
    for (const x of [4, 12]) {
      const pressed = pose === (x === 4 ? 'deskTypeLeft' : 'deskTypeRight');
      const y = pressed || pose === 'deskKeys' ? 22 : 21;
      const sleeve = x === 4 ? 3 : 14;
      set(sleeve, 21, hi);
      set(sleeve, 22, base);
      set(x, y - 1, sh);
      set(x + 1, y - 1, hi);
      palm(x, y);
    }
  } else if (pose === 'stretch') {
    // Subtle shoulder roll / lean-back instead of throwing both arms overhead.
    buf.copyWithin(0, w * 4, 21 * w * 4);
    for (const x of [2, 15]) {
      set(x, 18, hi);
      set(x, 19, base);
      set(x, 20, sh);
    }
  } else if (pose.startsWith('toast')) {
    const x = pose === 'toastLeft' ? 3 : 13;
    for (let y=19; y<=22; y++) {
      set(x,y,base);
      set(x+1,y,hi);
    }
    palm(x,18);
  } else if (pose.startsWith('wash')) {
    raised(false, pose === 'washLift' ? 13 : pose === 'washDip' ? 16 : 15);
    if (pose === 'washDip') set(17, 16, skin.hi);
  } else if (pose.startsWith('approve')) {
    const left = pose === 'approveLeft';
    raised(left, 15);
    const thumb = left ? 2 : 15;
    set(thumb, 13, skin.hi);
    set(thumb, 14, skin.base);
    set(left ? 0 : 17, 16, skin.sh);
  } else if (pose.startsWith('point')) {
    const left = pose === 'pointLeft';
    raised(left, 12);
    set(left ? 0 : 17, 11, skin.hi);
    set(left ? 0 : 17, 12, skin.base);
  } else if (pose.startsWith('wave')) {
    raised(false, pose === 'waveHigh' ? 11 : 14);
  } else if (pose === 'shift') {
    for (const x of [3, 14]) {
      set(x, 18, hi);
      set(x, 19, base);
    }
  } else if (back && (pose.startsWith('type') || pose === 'scroll' || pose === 'mouseReach' || pose === 'read')) {
    // The keyboard is on the far side of the head. Show the bend at each
    // elbow and let the head occlude the wrists, even with long hair.
    for (const left of [true, false]) {
      const x = left ? 2 : 15, inward = left ? 1 : -1;
      const top = pose === (left ? 'typeLeft' : 'typeRight') ? 16 : 17;
      for (let y = top; y <= 21; y++) {
        if (!px.alpha(x, y)) set(x, y, y === top ? hi : y >= 20 ? sh : base);
        if (!px.alpha(x + inward, y)) set(x + inward, y, left ? hi : base);
      }
    }
    if (pose === 'scroll' || pose === 'mouseReach') {
      const top = pose === 'scroll' ? 8 : 12;
      // Bend the sleeve in at the elbow. Keep the hair in front.
      for (let y = top + 2; y <= 19; y++) {
        if (y < 17) set(16, y, y < 13 ? base : sh);
        if (!px.alpha(15, y)) set(15, y, y < 15 ? hi : base);
        if (y >= 14 && !px.alpha(14, y)) set(14, y, hi);
      }
      palm(15, top);
    }
  }
}
