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

export function inspectDemoBoard(host, kind, cards = demoBoardCards(true)) {
  if (!floorDemoEnabled() || !cards || host.querySelector('[data-demo-board][open]')) return;
  const questions = kind === 'questions';
  const rows = cards.filter(c => questions ? waitsOnHuman(c) : c.status === kind);
  const heading = { blocked: 'Blocked', todo: 'To do', done: 'Completed', questions: 'Open questions' }[kind];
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
  const close = add(header, 'button', 'Close');
  close.type = 'button';
  close.onclick = () => dialog.close();
  add(dialog, 'small', 'Sample data · Read only');
  const list = add(dialog, 'ul');
  for (const card of rows) {
    const item = add(list, 'li', card.title);
    const question = openQuestion(card);
    if (questions && question) add(item, 'p', question.q);
  }
  dialog.onkeydown = e => { if (e.key === 'Escape') e.stopPropagation(); };
  dialog.onclose = () => dialog.remove();
  host.append(dialog);
  dialog.showModal();
}

// Rotate before comparing routes. If the next person is still speaking,
// the note waits for the exchange to finish.
export function pickDemoResident(ready, distance, protectMeeting = false) {
  const free = ready.filter(rt => !rt.run);
  const pool = free.some(rt => !rt.conversation && !(protectMeeting && rt.brk?.place === 'meeting'))
    ? free : ready;
  const last = Math.max(...pool.map(rt => rt.lastDemo ?? -1));
  return pool.reduce((best, rt) => {
    if (!best) return rt;
    const order = Number(rt.lastDemo === last) - Number(best.lastDemo === last) ||
      Number(!!rt.conversation) - Number(!!best.conversation) ||
      (protectMeeting && Number(rt.brk?.place === 'meeting') - Number(best.brk?.place === 'meeting')) ||
      Number(!!(rt.run || rt.err)) - Number(!!(best.run || best.err)) ||
      (rt.lastDemo ?? -1) - (best.lastDemo ?? -1) || distance(rt) - distance(best);
    return order < 0 ? rt : best;
  }, undefined);
}
