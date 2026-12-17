// Closed tasks can still carry historical unanswered entries.
export function taskClosedToQuestions(task) {
  return task?.qaClosed === true || ['done', 'cancelled', 'canceled', 'archived'].includes(task?.status);
}

export function askClosed(entry) {
  return (typeof entry.a === 'string' && entry.a.trim() !== '') ||
    (typeof entry.dismissedAt === 'string' && entry.dismissedAt.trim() !== '');
}

export function isOpenAsk(entry) {
  return entry && typeof entry.q === 'string' && entry.q.trim() !== '' && !askClosed(entry);
}

function openAskEntries(task) {
  return taskClosedToQuestions(task) || !Array.isArray(task?.humanQA) ? [] : task.humanQA.filter(isOpenAsk);
}

export function openQuestion(task) {
  if (taskClosedToQuestions(task) || !Array.isArray(task?.humanQA)) return undefined;
  return task.humanQA.findLast(isOpenAsk);
}

export function waitsOnHuman(task) {
  return !!openQuestion(task);
}

function askedAtMs(entry) {
  if (!entry?.askedAt) return null;
  const ms = Date.parse(entry.askedAt);
  return Number.isNaN(ms) ? null : ms;
}

export function compareTasksByNewestAsk(a, b) {
  const left = askedAtMs(openQuestion(a));
  const right = askedAtMs(openQuestion(b));
  if (left === null) return right === null ? 0 : 1;
  return right === null ? -1 : right - left;
}

export function localInboxTasks(tasks) {
  return (tasks ?? []).filter(waitsOnHuman).sort(compareTasksByNewestAsk);
}

export function cloudInboxTasks(ledgers) {
  return ledgers.flatMap(({ tasks, officeId }) =>
    (tasks ?? []).filter(waitsOnHuman).map(task => ({ ...task, officeId }))
  ).sort(compareTasksByNewestAsk);
}

export function countInboxQuestions(local, cloud) {
  return [...local, ...cloud].reduce((total, task) => total + openAskEntries(task).length, 0);
}

export function taskDisplayId(id, askLabel) {
  return /^ask-.+-out-[a-f0-9]{16,}$/i.test(id) ? askLabel : id;
}

const MAX_OPTIONS = 8;
const MAX_RAW_OPTIONS = 64;
const MAX_LABEL = 200;
const MAX_DETAIL = 2000;

// Retain source positions so the server can match choices even when empty
// labels have been removed from the list shown to the user.
export function normalizeOptionsIndexed(raw) {
  let list = raw;
  if (!Array.isArray(list) && raw && typeof raw === 'object') {
    const flat = [];
    for (const [group, values] of Object.entries(raw)) {
      if (!Array.isArray(values)) continue;
      for (const value of values) {
        if (typeof value === 'string' && value.trim()) {
          flat.push({ label: value.trim(), detail: group });
        } else if (value && typeof value === 'object' && typeof value.label === 'string') {
          flat.push({ label: value.label, detail: typeof value.detail === 'string' && value.detail.trim() ? value.detail : group });
        }
      }
    }
    if (!flat.length) return undefined;
    list = flat;
  }
  if (!Array.isArray(list)) return undefined;
  const options = [];
  const rawIndex = [];
  for (let index = 0; index < Math.min(list.length, MAX_RAW_OPTIONS); index++) {
    const option = list[index];
    if (options.length >= MAX_OPTIONS) break;
    const label = typeof option === 'string' ? option : option?.label;
    if (typeof label !== 'string' || !label.trim()) continue;
    const detail = option?.detail;
    options.push({
      label: label.trim().slice(0, MAX_LABEL),
      ...typeof detail === 'string' && detail.trim() ? { detail: detail.trim().slice(0, MAX_DETAIL) } : {}
    });
    rawIndex.push(index);
  }
  return options.length ? { options, rawIndex } : undefined;
}
function askLabels(rawOptions) {
  return (normalizeOptionsIndexed(rawOptions)?.options ?? []).map((option) => option.label);
}

export function askRef(task, question) {
  const labels = askLabels(question.options);
  const qa = task.humanQA ?? [];
  const askedAt = typeof question.askedAt === 'string' ? question.askedAt : undefined;
  const position = qa.indexOf(question);
  const nth = position < 0 ? 0 : qa.slice(0, position).filter((entry) =>
    entry?.q === question.q && (typeof entry.askedAt === 'string' ? entry.askedAt : undefined) === askedAt
  ).length;
  return { q: question.q, askedAt, nth, labels };
}

export function dismissalItems(task, now) {
  return openAskEntries(task).map((entry) => ({ ref: askRef(task, entry), change: { dismissedAt: now } }));
}

export async function dismissAllAtOnce(tasks, patchFor, send) {
  const patches = [];
  let taskCount = 0;
  for (const task of tasks) {
    const taskPatches = patchFor(task);
    if (taskPatches.length > 0) taskCount++;
    for (const patch of taskPatches) patches.push({ id: task.id, patch });
  }
  if (patches.length === 0) return { dismissed: 0, failed: 0 };
  let reply;
  try {
    reply = await send(patches);
  } catch {
    return { dismissed: 0, failed: taskCount };
  }
  const applied = new Set(reply?.ok ? reply.applied ?? [] : []);
  const dismissed = new Set(patches.filter((p) => applied.has(p.id)).map((p) => p.id)).size;
  return { dismissed, failed: taskCount - dismissed };
}
