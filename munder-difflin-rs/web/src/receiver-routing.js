/**
 * Pure webhook/trigger receiver resolution & house response-style formatting helpers.
 * Extracted from legacy web bundle for zero-dependency modularity & unit testing.
 */

export const ANSWER_INSTRUCTIONS_MAX = 4000;
export const TEMP_FILE_PREFIX = 'temp:file:';
export const TEMPLATE_ID = /^[A-Za-z0-9._-]{1,80}$/;
export const AGENT_OR_CLONE = /^(temp:)?[A-Za-z0-9._-]{1,80}$/;
export const TEMP_RECEIVER = 'temp';
export const MAX_TEMPS_PER_AGENT_MAX = 4;

export function tempFileValue(templateId) {
  return `${TEMP_FILE_PREFIX}${String(templateId ?? '').trim()}`;
}

export function templateOfReceiver(value) {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!trimmed.startsWith(TEMP_FILE_PREFIX)) return null;
  const id = trimmed.slice(TEMP_FILE_PREFIX.length);
  return TEMPLATE_ID.test(id) ? id : null;
}

export function isAnswerBy(value) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  return trimmed === '' || templateOfReceiver(trimmed) !== null || AGENT_OR_CLONE.test(trimmed);
}

export function normalizeAnswer(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const instructions = typeof raw.instructions === 'string'
    ? raw.instructions.trim().slice(0, ANSWER_INSTRUCTIONS_MAX)
    : '';
  const own = raw.follow === false && isAnswerBy(raw.by);
  if (!own && !instructions) return null;
  return {
    ...(own ? { follow: false, by: raw.by.trim() } : {}),
    ...(instructions ? { instructions } : {}),
  };
}

export function answeredBy(answer, officeResponder) {
  return answer && answer.follow === false && isAnswerBy(answer.by)
    ? answer.by.trim()
    : officeResponder;
}

export function isTempReceiver(value) {
  if (typeof value !== 'string') return false;
  const s = value.trim();
  return s === TEMP_RECEIVER || s.startsWith(`${TEMP_RECEIVER}:`);
}

export function resolveResponder(configured, activeIds, godId) {
  if (typeof configured !== 'string') return godId;
  const id = configured.trim();
  if (!id || isTempReceiver(id) || !activeIds.includes(id)) return godId;
  return id;
}

export function tempReceiverValue(cloneOf) {
  const id = typeof cloneOf === 'string' ? cloneOf.trim() : '';
  return id ? `${TEMP_RECEIVER}:${id}` : TEMP_RECEIVER;
}

export function resolveReceiver(configured, activeIds, cloneableIds, godId, templateIds = []) {
  if (isTempReceiver(configured)) {
    const template = templateOfReceiver(configured);
    if (template !== null && templateIds.includes(template)) {
      return { kind: 'temp', template };
    }
    const cloneOf = configured.trim().slice(TEMP_RECEIVER.length + 1).trim();
    return cloneOf && cloneableIds.includes(cloneOf)
      ? { kind: 'temp', cloneOf }
      : { kind: 'temp' };
  }
  return { kind: 'agent', id: resolveResponder(configured, activeIds, godId) };
}

export function resolveWebhookReceiver(endpointTo, webhookDefault, activeIds, cloneableIds, godId) {
  const own = typeof endpointTo === 'string' && endpointTo.trim() ? endpointTo : webhookDefault;
  return resolveReceiver(own, activeIds, cloneableIds, godId);
}

export function cloneableIdsOf(agents) {
  return agents
    .filter(
      (a) =>
        !a.archived &&
        !a.isGod &&
        !a.isAssistant &&
        a.role !== 'temp' &&
        !String(a.id || '').startsWith('worker-'),
    )
    .map((a) => a.id);
}

export const RESPONSE_STYLE_TAG = 'response_style';
export const DEFAULT_RESPONSE_STYLE = [
  'Answer in the house style, on every message:',
  'Stay on the subject you were asked about, and answer the question that was actually asked.',
  'Be factual. Say what you checked and what you found. If you do not know, say that you do not know.',
  'Be short and crisp. Lead with the answer, then add only the detail that changes it.',
  'Use plain language anyone on the team can read. Spell a term out the first time you use it.',
  'Cut filler. No preamble, no flattery, no repeating the question back.',
  'When something is genuinely long, break it into short labelled parts instead of one block.',
].join('\n');
export const RESPONSE_STYLE_MAX = 1200;

const TAG_PATTERN = new RegExp(`</?\\s*${RESPONSE_STYLE_TAG}\\s*/?>`, 'gi');

function stripControls(value) {
  let out = '';
  for (const ch of value) {
    const code = ch.codePointAt(0) ?? 0;
    if (code === 9 || code === 10 || (code >= 32 && code !== 127)) out += ch;
  }
  return out;
}

export function normalizeResponseStyle(value) {
  if (typeof value !== 'string') return DEFAULT_RESPONSE_STYLE;
  const cleaned = stripControls(value.replace(/\r\n?/g, '\n').replace(TAG_PATTERN, '')).trim();
  if (!cleaned) return DEFAULT_RESPONSE_STYLE;
  return cleaned.length > RESPONSE_STYLE_MAX
    ? cleaned.slice(0, RESPONSE_STYLE_MAX).trim()
    : cleaned;
}

export function renderResponseStyle(value) {
  return `<${RESPONSE_STYLE_TAG}>\n${normalizeResponseStyle(value)}\n</${RESPONSE_STYLE_TAG}>`;
}

export function isDefaultStyle(value) {
  return normalizeResponseStyle(value) === DEFAULT_RESPONSE_STYLE;
}
