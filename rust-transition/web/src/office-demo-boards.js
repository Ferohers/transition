import { floorDemoEnabled } from './office-events.js';
import { openQuestion, waitsOnHuman } from './inbox-questions.js';

// Questions belong to the blocked cards. The purple board counts the same
// open questions as the live view, without creating any tasks or mail.
const blocked = [
  ['Choose the launch artwork', 'Should we use the sunrise or the night scene?'],
  ['Approve the poster size', 'Do you want A3 or A4 posters?'],
  ['Schedule the launch email', 'Should the newsletter go out on Tuesday or Thursday?'],
  ['Confirm the demo host', 'Who should introduce the new office?'],
  ['Order the team mugs', 'Which color should we order for the mugs?'],
  ['Wait for the final logo files'],
];
const todo = [
  'Write the launch announcement', 'Polish the welcome screen', 'Record a product tour',
  'Check tablet layouts', 'Prepare captions', 'Translate the invitation',
  'Proofread the FAQ', 'Print the posters', 'Pack the welcome kits',
];
const done = [
  'Sketch the office layout', 'Choose the color palette', 'Photograph the team',
  'Draft the event schedule', 'Reserve the meeting room',
];

const samples = [
  ...blocked.map(([title, q]) => ({ status: 'blocked', title, humanQA: q ? [{ q }] : [] })),
  ...todo.map(title => ({ status: 'todo', title })),
  ...done.map(title => ({ status: 'done', title })),
].map((card, i) => ({ ...card, id: 'demo-board-' + i }));

export function demoBoardCards(enabled) {
  return enabled && floorDemoEnabled() ? samples : null;
}

function openBoardDialog(host, kind, cards, { sample = false, onOpenFull = null } = {}) {
  if (!cards || host.querySelector('[data-demo-board][open]')) return;
  const questions = kind === 'questions';
  const rows = cards.filter(c => {
    if (questions) return waitsOnHuman(c);
    if (!sample && kind === 'todo') return c.status === 'todo' || c.status === 'doing';
    return c.status === kind;
  });
  if (!sample && kind === 'done') {
    const completed = card => {
      const stamp = card.doneAt ?? card.completedAt ?? card.updatedAt;
      return Number.isFinite(Number(stamp)) ? Number(stamp) : Date.parse(stamp) || 0;
    };
    rows.sort((a, b) => completed(b) - completed(a));
  }
  const heading = { blocked: 'Blocked', todo: 'To do', done: 'Completed', questions: 'Open questions' }[kind];
  const emptyText = {
    blocked: 'No blocked tasks',
    todo: 'No open tasks',
    done: 'No completed tasks yet',
    questions: 'No open questions',
  }[kind];
  const dialog = document.createElement('dialog');
  dialog.dataset.demoBoard = kind;
  dialog.setAttribute('aria-label', heading);
  const add = (parent, tag, text = '') => {
    const node = document.createElement(tag);
    node.textContent = text;
    parent.append(node);
    return node;
  };
  const header = add(dialog, 'header');
  add(header, 'strong', heading + ' · ' + rows.length);
  const actions = add(header, 'div');
  actions.className = 'board-actions';
  if (onOpenFull) {
    const openBtn = add(actions, 'button', questions ? 'Open Inbox' : 'Open Tasks');
    openBtn.type = 'button';
    openBtn.onclick = () => {
      dialog.close();
      onOpenFull();
    };
  }
  const close = add(actions, 'button', 'Close');
  close.type = 'button';
  close.onclick = () => dialog.close();
  add(dialog, 'small', sample ? 'Sample data · Read only' : 'Live board');
  if (rows.length) {
    const list = add(dialog, 'ul');
    let next = 0;
    const more = rows.length > 100 ? add(dialog, 'button', 'Show more') : null;
    const appendPage = () => {
      const end = Math.min(rows.length, next + 100);
      for (; next < end; next++) {
        const card = rows[next];
        const label = !sample && card.id && !String(card.title || '').startsWith(card.id)
          ? `${card.id} · ${card.title}`
          : card.title;
        const item = add(list, 'li', label);
        item.dir = 'auto';
        const question = questions && openQuestion(card);
        if (question) add(item, 'p', question.q).dir = 'auto';
        else if (!sample && kind === 'todo' && card.status === 'doing') add(item, 'p', 'In progress');
      }
      if (next === rows.length) more?.remove();
    };
    if (more) more.onclick = appendPage;
    appendPage();
  } else {
    const empty = add(dialog, 'p', emptyText);
    empty.className = 'board-empty';
  }
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
  dialog.onkeydown = e => { if (e.key === 'Escape') e.stopPropagation(); };
  dialog.onclose = () => dialog.remove();
  host.append(dialog);
  dialog.showModal();
}

export function inspectDemoBoard(host, kind, cards = demoBoardCards(true)) {
  if (!floorDemoEnabled()) return;
  openBoardDialog(host, kind, cards, { sample: true });
}

export function inspectLiveBoard(host, kind, cards, onOpenFull = null) {
  openBoardDialog(host, kind, cards ?? [], { sample: false, onOpenFull });
}

// Prefer free hands and a finished conversation before rotating. If the
// whole floor is busy, a demo can leave a chat but must wait for a cup.
export function pickDemoResident(ready, distance, protectMeeting = false) {
  const last = Math.max(...ready.map(rt => rt.lastDemo ?? -1));
  // Each score walks three paths. Reuse the leader's score until it changes.
  let bestDistance;
  return ready.reduce((best, rt) => {
    if (!best) return rt;
    const order = Number(!!rt.run) - Number(!!best.run) ||
      Number(!!rt.review) - Number(!!best.review) ||
      Number(!!rt.conversation) - Number(!!best.conversation) ||
      Number(rt.lastDemo === last) - Number(best.lastDemo === last) ||
      (protectMeeting && Number(rt.brk?.place === 'meeting') - Number(best.brk?.place === 'meeting')) ||
      Number(!!rt.err) - Number(!!best.err) ||
      (rt.lastDemo ?? -1) - (best.lastDemo ?? -1);
    if (order > 0) return best;
    if (order < 0) {
      bestDistance = undefined;
      return rt;
    }
    bestDistance ??= distance(best);
    const next = distance(rt);
    if (next >= bestDistance) return best;
    bestDistance = next;
    return rt;
  }, undefined);
}
