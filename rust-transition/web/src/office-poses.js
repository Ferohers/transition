// Compose inside the existing 18×32 silhouette, before the shared outline pass.
// Keep feet, chair masks and costumes in the same coordinate space.
export function expression(r, pose) {
  if (pose === 'blink' || pose === 'stretch') return { ...r, eyes: 'squint' };
  if (pose.startsWith('speak')) return { ...r, speaking: true };
  if (pose.startsWith('wave')) return { ...r, mouth: 'smile' };
  return r;
}

export function paintPose(buf, px, c, pose, back, nod = false) {
  const { set, w } = px;
  const { base, sh, hi, skin } = c;
  if (nod) {
    // A single pixel dip. Leave the feet, hands and chair crop alone.
    buf.copyWithin(w * 4, 0, 17 * w * 4);
    buf.fill(0, 0, w * 4);
  }
  const turn = pose.startsWith('look') || pose.startsWith('speak');
  if (turn || pose === 'think') {
    const dx = pose.endsWith('Left') ? -1 : pose === 'speak' ? 0 : 1;
    // Move only the head and preserve translucent pixels at hair edges.
    if (dx) for (let y = 0; y < 18; y++) {
      const i = y * w * 4;
      buf.copyWithin(i + (dx > 0 ? 4 : 0), i + (dx < 0 ? 4 : 0), i + (dx > 0 ? w - 1 : w) * 4);
      px.clear(dx > 0 ? 0 : w - 1, y);
    }
    if (turn) return;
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
  if (pose === 'stretch') {
    raised(true, 10);
    raised(false, 10);
  } else if (pose.startsWith('wave')) {
    raised(false, pose === 'waveHigh' ? 11 : 14);
  } else if (pose === 'shift') {
    for (const x of [3, 14]) {
      set(x, 18, hi);
      set(x, 19, base);
    }
  } else if (pose.startsWith('type')) {
    for (const x of [1, 15]) {
      const y = (x === 1) === (pose === 'typeLeft') ? 16 : 18;
      for (let i = y + 2; i <= 21; i++) {
        set(x, i, base);
        set(x + 1, i, sh);
      }
      palm(x, y);
    }
  } else if (pose === 'think') {
    const x = back ? 15 : 11;
    for (let y = 17; y <= 21; y++) {
      const elbow = back ? 15 : Math.min(13, x + y - 17);
      set(elbow, y, hi);
      set(elbow + 1, y, base);
      set(elbow + 1, y + 1, sh);
    }
    palm(x, 15);
    set(x, 14, skin.base);
  }
}
