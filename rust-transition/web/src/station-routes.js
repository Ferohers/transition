// Station layouts allow diagonals, but both adjoining edges must be clear.
// Keep the original order so equal-cost routes still choose the same aisle.
const dx = [1, -1, 0, 0, 1, 1, -1, -1];
const dy = [0, 0, 1, -1, 1, -1, 1, -1];

function inGrid(grid, point) {
  return point && Number.isInteger(point[0]) && Number.isInteger(point[1]) &&
    point[0] >= 0 && point[0] < grid.W && point[1] >= 0 && point[1] < grid.H;
}

function neighbours({ W, H, open }, x, y, out) {
  let count = 0;
  for (let i = 0; i < 8; i++) {
    const a = x + dx[i], b = y + dy[i];
    if (a < 0 || b < 0 || a >= W || b >= H || !open[b * W + a]) continue;
    if (i >= 4 && (!open[y * W + a] || !open[b * W + x])) continue;
    out[count++] = b * W + a;
  }
  return count;
}

export function stationReach(grid, start) {
  const { W, H } = grid;
  const reach = new Uint8Array(W * H);
  if (!inGrid(grid, start)) return reach;
  const queue = new Int32Array(reach.length), near = new Int32Array(8);
  queue[0] = start[1] * W + start[0];
  reach[queue[0]] = 1;
  let tail = 1;
  for (let head = 0; head < tail; head++) {
    const k = queue[head];
    const count = neighbours(grid, k % W, Math.floor(k / W), near);
    for (let i = 0; i < count; i++) {
      const next = near[i];
      if (reach[next]) continue;
      reach[next] = 1;
      queue[tail++] = next;
    }
  }
  return reach;
}

// One synchronous search at a time per floor. Only the returned path escapes
// the search. No agent, endpoints or completed routes are cached.
const searches = new WeakMap();
function makeSearch(grid) {
  const { W, H } = grid;
  const cost = new Float64Array(W * H), parent = new Int32Array(W * H);
  const near = new Int32Array(8);
  // Parallel arrays retain space for the widest frontier seen on this grid.
  const cells = [], scores = [];
  let size = 0;
  function push(k, score) {
    let i = size++;
    while (i > 0) {
      const above = (i - 1) >> 1;
      if (scores[above] <= score) break;
      cells[i] = cells[above];
      scores[i] = scores[above];
      i = above;
    }
    cells[i] = k;
    scores[i] = score;
  }
  function removeFirst() {
    const k = cells[--size], score = scores[size];
    let i = 0;
    while (2 * i + 1 < size) {
      let child = 2 * i + 1;
      if (child + 1 < size && scores[child + 1] < scores[child]) child++;
      if (score <= scores[child]) break;
      cells[i] = cells[child];
      scores[i] = scores[child];
      i = child;
    }
    cells[i] = k;
    scores[i] = score;
  }
  return (start, goal) => {
    const first = start[1] * W + start[0], tx = goal[0], ty = goal[1];
    size = 0;
    cost.fill(Infinity);
    cost[first] = 0;
    parent[first] = -1;
    push(first, Math.hypot(start[0] - tx, start[1] - ty));
    while (size) {
      const k = cells[0], score = scores[0], x = k % W, y = Math.floor(k / W);
      removeFirst();
      if (score > cost[k] + Math.hypot(x - tx, y - ty) + 1e-9) continue;
      if (x === tx && y === ty) {
        const path = [];
        for (let p = k; p >= 0; p = parent[p]) path.push([p % W, Math.floor(p / W)]);
        return path.reverse();
      }
      const count = neighbours(grid, x, y, near);
      for (let i = 0; i < count; i++) {
        const next = near[i], a = next % W, b = Math.floor(next / W);
        const distance = cost[k] + (a === x || b === y ? 1 : Math.SQRT2);
        if (distance >= cost[next]) continue;
        cost[next] = distance;
        parent[next] = k;
        push(next, distance + Math.hypot(a - tx, b - ty));
      }
    }
    return null;
  };
}

export function stationPath(grid, start, goal) {
  if (!inGrid(grid, start) || !inGrid(grid, goal)) return null;
  let search = searches.get(grid);
  if (!search) {
    search = makeSearch(grid);
    searches.set(grid, search);
  }
  return search(start, goal);
}
