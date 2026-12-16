// Office owns severity and recovery. This panel only opens existing cards.
export function monitorLevel(state) {
  const current = state.snapshot?.overall;
  if (current === 'red') return current;
  return state.flowUnavailable || !current ? 'yellow' : current;
}

export function createCoordinationMonitor({ reactExports, useTranslation, Btn, Chip }) {
  const h = reactExports.createElement;
  return function CoordinationMonitor({ sample, selected, unavailable, openTask }) {
    const { i18n } = useTranslation();
    const tr = i18n.language?.startsWith('tr');
    const text = (en, turkish) => tr ? turkish : en;
    if (!unavailable && (!sample || (!selected && sample.level === 'green'))) return null;
    const title = text('Delivery monitoring', 'Teslimat takibi');
    const issues = [];
    if (unavailable) issues.push(text('Live status unavailable. Refresh to check the latest state.', 'Canlı durum alınamadı. Güncel durum için yenileyin.'));
    if (!unavailable && sample) {
      if (!sample.ledgerAvailable) issues.push(text('Task ledger unavailable. Check storage before assigning work.', 'Görev kaydı okunamadı. Atama öncesi depolamayı kontrol edin.'));
      if (!sample.queueAvailable) issues.push(text('Delivery queue unavailable. Check Office storage.', 'Teslimat kuyruğu okunamadı. Ofis depolamasını kontrol edin.'));
      if (sample.poller === 'stalled') issues.push(text('Office checks have stalled. Check server readiness.', 'Ofis kontrolleri durdu. Sunucuyu kontrol edin.'));
      if (sample.uncertain) issues.push(text(`${sample.uncertain} unconfirmed. Check provider history before acting. Do not resend.`, `${sample.uncertain} doğrulanmadı. Sağlayıcı geçmişini kontrol edin. Tekrar göndermeyin.`));
      if (sample.stuck) issues.push(text(`${sample.stuck} stuck. Inspect the queue and agent holds.`, `${sample.stuck} takıldı. Kuyruğu ve ajan beklemelerini inceleyin.`));
      if (sample.needsReview) issues.push(text(`${sample.needsReview === 1 ? "One delivery needs review" : sample.needsReview + " deliveries need review"}. Open Task history and check the latest receipt.`, `${sample.needsReview} inceleme bekliyor. Görev geçmişinde son teslimat kaydını kontrol edin.`));
      if (sample.retrying) issues.push(text(`Office is retrying ${sample.retrying}. Wait for the result.`, `Ofis ${sample.retrying} teslimatı yeniden deniyor. Sonucu bekleyin.`));
    }
    const detail = (row, review) => h('li', { key: row.id, style: { display: 'flex', alignItems: 'center', gap: 6 } },
      h('span', { style: { flex: 1, minWidth: 0 } },
        h('strong', null, row.id),
        h('div', { style: { color: 'var(--cth-ink-700)' } },
          row.kind === 'report' ? text('Report', 'Rapor') : text('Assignment', 'Atama'), ' → ', row.recipient)),
      h(Chip, { tone: review ? 'bad' : 'warn' }, review ? text('Review', 'İncele') : text('Retrying', 'Deneniyor')),
      h(Btn, { size: 'sm', onClick: () => openTask(row.id), title: row.id }, text('Open', 'Aç')));
    const list = (rows, total, review) => !rows?.length ? null : h('div', null,
      h('ul', { style: { listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 8, maxHeight: 210, overflowY: 'auto' } },
        rows.map(row => detail(row, review))),
      total > rows.length && h('small', null, text(`Showing ${rows.length} of ${total}`, `${total} kayıttan ${rows.length} tanesi gösteriliyor`)));
    return h('section', { 'data-coordination-health': unavailable ? 'unavailable' : sample.level,
      'aria-label': title, style: { display: 'grid', gap: 8, padding: 12, borderRadius: 8, border: '1px solid var(--cth-ink-300)',
        background: 'var(--cth-cream-100)', color: 'var(--cth-ink-900)', fontSize: 12, overflowWrap: 'anywhere', lineHeight: 1.45 } },
      h('strong', { style: { fontSize: 13 } }, title),
      !unavailable && sample.ledgerAvailable && h('div', null,
        text(`Pending assignments · ${sample.pendingAssignments}  /  Reports · ${sample.pendingReports}`, `Bekleyen · ${sample.pendingAssignments} atama · ${sample.pendingReports} rapor`)),
      issues.length > 0 && h('div', { role: 'status' }, issues.map(issue => h('div', { key: issue }, issue))),
      !unavailable && list(sample.attention, sample.needsReview, true),
      !unavailable && list(sample.retries, sample.retrying, false));
  };
}
