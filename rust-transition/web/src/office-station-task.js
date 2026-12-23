import { floorMode } from './office-life.js';
import { pickDemoResident } from './office-demo-boards.js';
import { paintSheet, paintTaskNote, taskNoteTrips } from './office-task-notes.js';

// Starhike's empty bulkhead east of the bridge, in native map pixels.
// The first reachable row is y=422. Stand one step back so the note stays visible.
const board = { x: 518, y: 378 };
const stops = { blocked: [534, 430], todo: [566, 430], done: [594, 430] };
const colors = { blocked: 0xf39898, todo: 0xffdf84, done: 0x92e7b2 };
const tag = 'demo-note';

function drawBoard(g, counts) {
  g.clear();
  g.visible = !!counts;
  if (!counts) return;
  const rect = (x, y, w, h, color) => g.rect(board.x + x, board.y + y, w, h).fill(color);
  rect(-2, -10, 87, 28, 0x272839);
  rect(-1, -9, 85, 26, 0x848eaa);
  for (const [kind, x] of Object.entries({ blocked: 0, todo: 34 })) {
    rect(x, -8, 32, 24, 0x273148);
    rect(x + 1, -7, 30, 2, colors[kind]);
    for (let i = 0; i < Math.min(counts[kind], 12); i++) {
      const col = x + 3 + i % 4 * 7, row = Math.floor(i / 4) * 5 - 2;
      rect(col, row, 5, 4, colors[kind]);
      rect(col + 2, row, 1, 1, 0xfff6d5);
    }
  }
  rect(68, -8, 15, 24, 0x374158);
  rect(69, 6, 13, 4, 0xbdcbe2);
  for (let i = 0; i < Math.min(6, counts.done); i++) rect(70 + i % 2, 4 - i * 2, 10, 2, colors.done);
}

// Adapt the shared note sequence to Crew's pixel paths and seat transitions.
// Only the preview sprite moves. No status, task or roster writes.
export function stationTask(crew, wall, sheet, progress) {
  let samples, agents = [], carrier, counts, shown = [];
  const eligible = a => !a.isGod && ['idle', 'sleeping'].includes(floorMode(a));
  const repaint = () => {
    shown = samples ? trips.project(samples) : [];
    counts = { blocked: 0, todo: 0, done: 0 };
    for (const c of shown) if (c.status in counts) counts[c.status]++;
    drawBoard(wall, samples && counts);
  };
  const trips = taskNoteTrips({
    stops, progress, repaint, sharedSeat: undefined, finishingCoffee: undefined,
    acquire(id) {
      const p = crew.get(id);
      if (!p?.seat || p.errand || p.coffee || p.cup) return null;
      const seat = p.seat;
      p.demoTask = true;
      carrier = {
        p, seat, agentId: id,
        getDeskTile: () => seat,
        getPixelPosition() {
          if (!p.moving) return p;
          const offset = crew.traffic.offset(p);
          this.x = p.x + p.leadX + (offset?.x ?? 0);
          this.y = p.y + p.leadY + (offset?.y ?? 0) - Number(!!p.foot);
          return this;
        },
        get foot() { return p.moving ? p.foot : 0; },
        carryOffset: () => ({ x: (p.moving ? p.drawFacing : p.dir) === 'left' ? -1 : 1, y: -14 }),
        faceDirection: dir => { p.dir = dir; },
        sitAtDesk: () => { p.demoWork = true; },
        walkToAndThen(to, arrive) {
          p.arrived = p.demoWork = false;
          if (to === seat) {
            crew.recall(id, tag);
            p.resting = true;
          } else {
            crew.send(id, { tag, to, facing: 'up', ms: 0, stay: true });
          }
          this.destination = to;
          this.arrivalCallback = arrive;
        }
      };
      return carrier;
    },
    release({ p }) {
      crew.recall(p.id, tag);
      p.resting = p.demoTask = p.demoWork = false;
      carrier = null;
    },
    draw(person, trip) {
      person.p.finishing = trip?.finishing;
      if (!trip) return sheet.clear();
      if (trip.phase === 'working') {
        const seat = person.seat;
        const [x, y] = crew.SM.mugSpots.get(seat) ?? [seat.x + 13, seat.y];
        sheet.clear();
        paintSheet(sheet, x, y - 4, colors.todo);
      } else paintTaskNote(sheet, person, trip, board, counts, colors);
    }
  });
  function clear() {
    trips.clear();
    repaint();
  }
  return {
    clear, cards: () => shown,
    setCards(cards) { samples = cards; clear(); },
    sync(next) {
      agents = next;
      if (carrier && !next.some(a => a.id === carrier.agentId && eligible(a))) clear();
    },
    run() {
      if (!samples || trips.hasDemo()) return;
      const card = samples.findLast(c => c.status === 'todo');
      const ready = agents.filter(eligible).map(a => crew.get(a.id)).filter(p =>
        p?.seat && !p.step && !p.coffee && !p.cup && !p.errand && !(p.talk > crew.t));
      const distance = p => Math.hypot(p.x - stops.todo[0], p.y - stops.todo[1]) +
        2 * Math.hypot(p.seat.x - stops.todo[0], p.seat.y - stops.todo[1]);
      const p = pickDemoResident(ready, distance);
      if (!card || !p) return;
      if (trips.start({id: card.id, actor: p.id, from: 'todo', done: false}, true)) {
        p.lastDemo = crew.t;
        trips.update(0);
      }
    },
    update(dt) {
      if (!carrier) return;
      const { p, seat, destination, arrivalCallback } = carrier;
      if (crew.get(p.id) !== p || p.seat !== seat) return clear();
      if (arrivalCallback && (destination === seat ? p.seated : p.errand?.tag === tag && p.errand.there)) {
        carrier.arrivalCallback = null;
        arrivalCallback();
      }
      trips.update(dt);
    }
  };
}
