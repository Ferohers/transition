export const residentNameKey = value => String(value ?? '').trim().replace(/\s+/g, ' ').toLowerCase();

// Compare before filtering, grouping or folding. Never use these labels as routing IDs.
export function residentLabels(agents) {
  const groups = new Map(), labels = new Map();
  for (const { id, name } of agents) {
    const key = residentNameKey(name);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(id);
  }
  for (const ids of groups.values()) {
    if (ids.length < 2) continue;
    const tails = ids.map(id => id.slice(-8));
    const short = new Set(tails).size === ids.length;
    ids.forEach((id, i) => labels.set(id, short ? tails[i] : id));
  }
  return labels;
}

export function residentRecipient(entries, who) {
  const key = residentNameKey(who);
  const exact = entries.find(([id]) => id === who);
  if (exact) return exact[0];
  const ids = entries.filter(([id]) => residentNameKey(id) === key);
  if (ids.length) return ids.length === 1 ? ids[0][0] : 'god';
  const names = entries.filter(([, a]) => residentNameKey(a?.name) === key);
  return key && names.length === 1 ? names[0][0] : 'god';
}

const words = {
  en: {
    title: 'A matching agent is already here',
    hint: 'To use an existing agent, cancel and open their row. Adding another creates a separate identity and history.',
    choose: 'Why add another agent?', parallel: 'Parallel work', specialty: 'Different specialty',
    isolation: 'Separate workspace', cancel: 'Cancel', add: 'Add another', id: 'Agent ID',
    source: 'Added through', at: 'Added on', reason: 'Reason', matches: 'Existing IDs',
    add_agent: 'Add Agent', hire_request: 'Orchestrator hire request', terminal: 'Terminal',
    new_resident: 'New position', unknown: 'Unrecorded', failed: 'Unable to check the roster. Try again.',
  },
  tr: {
    title: 'Eşleşen bir ajan zaten var',
    hint: 'Mevcut ajanı kullanmak için iptal edip ajanın satırını açın. Yeni ajanın ayrı bir geçmişi olur.',
    choose: 'Neden yeni bir ajan ekliyorsunuz?', parallel: 'Eş zamanlı çalışma', specialty: 'Farklı uzmanlık',
    isolation: 'Ayrı çalışma alanı', cancel: 'İptal', add: 'Bir tane daha ekle', id: 'Ajan kimliği',
    source: 'Ekleme yolu', at: 'Eklenme tarihi', reason: 'Gerekçe', matches: 'Mevcut kimlikler',
    add_agent: 'Ajan ekle', hire_request: 'Orkestratör talebi', terminal: 'Terminal',
    new_resident: 'Yeni pozisyon', unknown: 'Kayıt yok', failed: 'Ajan listesi kontrol edilemedi. Tekrar deneyin.',
  },
};

export function creationRows(id, creation, language) {
  const t = words[language?.split('-')[0]] ?? words.en;
  const rows = [{ k: t.id, v: id, mono: true }, { k: t.source, v: t[creation?.source] ?? t.unknown }];
  if (!creation) return rows;
  rows.push({ k: t.reason, v: t[creation.reason] ?? t.unknown });
  if (creation.at) rows.push({ k: t.at, v: new Date(creation.at).toLocaleString(language) });
  if (creation.matches?.length) rows.push({ k: t.matches, v: creation.matches.join(', '), mono: true });
  return rows;
}

export async function reviewAddition(name, agentFile, language) {
  const t = words[language?.split('-')[0]] ?? words.en;
  const result = await window.cth.checkResidentAddition({ name: name.trim(), agentFile });
  if (!result?.ok || !Array.isArray(result.matches)) throw new Error(t.failed);
  if (!result.matches.length) return {};

  const dialog = document.createElement('dialog');
  dialog.dataset.residentReview = '';
  dialog.setAttribute('aria-label', t.title);
  const el = (parent, tag, text) => {
    const node = document.createElement(tag);
    node.textContent = text;
    parent.append(node);
    return node;
  };
  el(dialog, 'h2', t.title);
  el(dialog, 'p', t.hint);
  const list = el(dialog, 'ul', '');
  for (const row of result.matches) {
    const item = el(list, 'li', '');
    el(item, 'strong', row.name);
    el(item, 'code', [row.id, row.model].filter(Boolean).join(' · '));
  }
  const label = el(dialog, 'label', t.choose);
  const select = el(label, 'select', '');
  for (const key of ['', 'parallel', 'specialty', 'isolation']) {
    el(select, 'option', t[key || 'choose']).value = key;
  }
  const actions = el(dialog, 'footer', '');
  const cancel = el(actions, 'button', t.cancel);
  const add = el(actions, 'button', t.add);
  cancel.type = add.type = 'button';
  cancel.autofocus = true;
  add.disabled = true;
  select.onchange = () => { add.disabled = !select.value; };
  cancel.onclick = () => dialog.close();
  add.onclick = () => dialog.close(select.value);
  // Keep Escape inside the review so the underlying sheet and its draft survive.
  dialog.onkeydown = e => { if (e.key === 'Escape') e.stopPropagation(); };
  document.body.append(dialog);
  try {
    const closed = new Promise(resolve => { dialog.onclose = resolve; });
    dialog.showModal();
    await closed;
    return dialog.returnValue ? { matches: result.matches.map(row => row.id), reason: dialog.returnValue } : null;
  } finally {
    dialog.remove();
  }
}
