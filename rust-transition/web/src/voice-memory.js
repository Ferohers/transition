// Only the transport supplies heard speech. Never trust a model argument as
// permission to persist a conversation or treat injected Office events as speech.
const command = /^(?:(?:hey|ok(?:ay)?|please|can you|could you|would you)[, ]+)*(?:remember|save (?:this|that) (?:as (?:a )?(?:memory|note)|to memory)|make a note of|keep in mind|(?:lütfen )?(?:bunu |şunu )?(?:hatırla|aklında tut|hafızana kaydet)|souviens-toi|retiens|recuerda|ricorda|lembre|merke dir|احفظ|تذكر|记住)(?=[\s.,:!?]|$|[\u3400-\u9fff])/iu;
const endsWithRequest = /(?:bunu (?:hatırla|aklında tut|hafızana kaydet)|覚えて(?:おいて)?|기억해(?: 줘| 주세요)?)[.。! ]*$/iu;
// Ignore sentence endings and spacing, but preserve signs, decimals and paths.
const normalized = value => value.toLowerCase().trim().replace(/[.。!]$/u, '').replace(/\s+/gu, ' ').trim();

export function rememberTool(api) {
  return {
    name: 'remember',
    description: 'Only on an explicit spoken request to remember or save a note. Use the exact fact after the command. For "remember this" summarize the preceding discussion briefly for read-back. Default to office. For an explicit project or agent specify scope and exact target. Ask which target if unclear. Use a stable short topic for a decision or preference. Never save passwords or full transcripts. Report only the receipt. If asked to confirm, read it back and wait for a new spoken turn.',
    parameters: {
      type: 'object', required: ['text'], additionalProperties: false,
      properties: {
        text: { type: 'string', description: 'One short note, without the command.' },
        category: { type: 'string', enum: ['preference', 'decision', 'lesson', 'fact'] },
        topic: { type: 'string', description: 'Subject, e.g. accent color. Omit the value.' },
        scope: { type: 'string', enum: ['office', 'project', 'agent'] },
        target: { type: 'string', description: 'Exact project name or agent name/ID. Omit for office.' },
      },
    },
    async invoke(context, raw) {
      const heard = context?.heard?.trim() || '';
      if (!command.test(heard) && !endsWithRequest.test(heard)) {
        return 'Nothing saved. Ask the operator to explicitly say “Remember this” and the fact.';
      }
      const { text, category, topic, scope, target } = JSON.parse(raw);
      if (typeof text !== 'string' || !text.trim() || text.length > 1200) return 'Nothing saved. Ask for one short fact.';
      const body = heard.replace(command, '').replace(/^[\s,:]*(?:that\b|this\s*[:,])/i, '');
      const exact = !/[?？؟]$/u.test(heard) && normalized(body) === normalized(text)
        && !/^(?:this|that|what we (?:just )?discussed)$/i.test(normalized(body));
      const result = await api.realtimeAction({
        verb: 'remember', text, category, topic, scope, target,
        review: !exact || (!!scope && scope !== 'office') || /\b(?:project|private|only|proje|sadece)\b/i.test(body),
      });
      return result?.spoken || 'Office could not verify that the note was saved.';
    },
  };
}
