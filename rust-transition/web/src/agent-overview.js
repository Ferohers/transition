// Rust supplies the phase, holds, card ownership and review order. The view
// only filters a single observation and opens existing local task details.
import { turnDuration } from './terminal-visibility.js';

const labels = {
  starting: ['Starting', 'Başlıyor'],
  working: ['Working', 'Çalışıyor'],
  running: ['Running', 'Açık'],
  thinking: ['Thinking', 'Düşünüyor'],
  executing: ['Using a tool', 'Araç kullanıyor'],
  writingCommand: ['Writing a command', 'Komut yazıyor'],
  stalled: ['Possibly stalled', 'Takılmış olabilir'],
  compacting: ['Compacting context', 'Bağlamı sıkıştırıyor'],
  waiting: ['Waiting', 'Bekliyor'],
  waitingHuman: ['Waiting for input', 'Yanıt bekliyor'],
  waitingAgent: ['Waiting for another agent', 'Başka bir ajanı bekliyor'],
  idle: ['Idle', 'Boşta'],
  sleeping: ['Sleeping', 'Uykuda'],
  stopped: ['Stopped', 'Durduruldu'],
  releasing: ['Finishing up', 'Tamamlanıyor'],
  needs_recovery: ['Check recovery', 'Kurtarmayı inceleyin'],
  held: ['On hold', 'Beklemede'],
  blocked: ['Blocked', 'Engellendi'],
  halted: ['Halted by operator', 'Operatör durdurdu'],
  paused: ['Paused', 'Duraklatıldı'],
  manualWake: ['Manual wake only', 'Elle uyandırılabilir'],
  deliveryPaused: ['Automatic delivery paused', 'Otomatik teslimat duraklatıldı'],
  quota: ['Provider quota reached', 'Sağlayıcı kotası doldu'],
  signIn: ['Provider sign-in required', 'Sağlayıcıda oturum açın'],
  breaker: ['Circuit breaker stopped work', 'Devre kesici işi durdurdu'],
  crashed: ['Process crashed', 'İşlem çöktü'],
  toolApproval: ['Review tool approval', 'Araç onayını inceleyin'],
  waitingMcp: ['Waiting for an MCP tool', 'MCP aracını bekliyor'],
  assigned: ['Assigned', 'Atandı'],
  todo: ['To do', 'Yapılacak'],
  question: ['Answer a question', 'Soruyu yanıtlayın'],
  integration: ['Integration pending', 'Birleştirme bekliyor'],
  stopping: ['Stop requested', 'Durdurma istendi'],
  deferred: ['Waiting for dependency checks', 'Bağımlılık kontrolü bekliyor'],
  assignmentPending: ['Assignment delivery pending', 'Atama teslimatı bekliyor'],
  reportPending: ['Report delivery pending', 'Rapor teslimatı bekliyor'],
  assignmentRetry: ['Office is retrying the assignment', 'Ofis atamayı yeniden deniyor'],
  reportRetry: ['Office is retrying the report', 'Ofis raporu yeniden deniyor'],
  assignmentReview: ['Review assignment delivery', 'Atama teslimatını inceleyin'],
  reportReview: ['Review report delivery', 'Rapor teslimatını inceleyin'],
};

export function createAgentOverview({ React, useTranslation, Btn, Chip }) {
  const h = React.createElement;
  const flex = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 };
  const muted = { color: 'var(--cth-ink-700)', fontSize: 12 };
  return function AgentOverview({ store, query, openTask }) {
    const [sample, setSample] = React.useState();
    const [reviewOnly, setReviewOnly] = React.useState(false);
    React.useEffect(() => store.watchAgents(setSample), [store]);
    const { i18n } = useTranslation();
    const tr = i18n.language?.startsWith('tr');
    const text = (en, turkish) => tr ? turkish : en;
    const label = key => labels[key]?.[tr ? 1 : 0] ?? text('Unknown', 'Bilinmiyor');
    if (!sample) return h('div', { role: 'status', style: { padding: 20 }, 'data-agent-overview': sample === null ? 'unavailable' : 'loading' },
      sample === null ? text('Agent status unavailable. Use Refresh to try again.', 'Ajan durumu alınamadı. Yenile ile tekrar deneyin.') : text('Checking agents…', 'Ajanlar kontrol ediliyor…'));

    const attention = sample.agents.filter(a => a.attention).length;
    const search = query.trim().toLocaleLowerCase(i18n.language);
    const match = value => value.toLocaleLowerCase(i18n.language).includes(search);
    const rows = sample.agents.filter(a => (!reviewOnly || a.attention) &&
      [a.id, a.name, label(a.status), a.phase ? label(a.phase) : '', ...a.holds.map(label), ...a.cards.flatMap(c => [c.id, label(c.reason)])].some(match));
    const time = new Date(sample.observedAt).toLocaleTimeString(i18n.language);
    return h('section', { 'data-agent-overview': 'ready', style: { padding: 16, overflowY: 'auto', minHeight: 0, color: 'var(--cth-ink-900)', fontSize: 13 } },
      h('div', { style: { ...flex, marginBottom: 14 } },
        h('strong', { style: { fontSize: 15 } }, text('Agent activity', 'Ajan etkinliği') + ' · ' + rows.length + ' / ' + sample.agents.length),
        h('span', { style: { ...muted, flex: 1 } }, text('Updated ', 'Güncellendi ') + time),
        h('label', { style: { ...flex, cursor: 'pointer' } },
          h('input', { type: 'checkbox', checked: reviewOnly, onChange: e => setReviewOnly(e.target.checked) }),
          text('Needs attention', 'İnceleme gerekli') + ' (' + attention + ')')),
      !sample.ledgerAvailable && h('p', { role: 'status' }, text('Task records unavailable. Card counts and alerts are incomplete.', 'Görev kayıtlarına erişilemiyor. Kart sayıları ve uyarılar eksik.')),
      !rows.length && h('p', null, sample.agents.length ? text('No matching agents.', 'Eşleşen ajan yok.') : text('No agents on this floor.', 'Bu katta ajan yok.')),
      rows.map(agent => {
        const elapsed = agent.turnStartedAt ? turnDuration(sample.observedAt - agent.turnStartedAt) : '';
        const status = ['working', 'idle', 'waiting', 'blocked'].includes(agent.status) && agent.phase || agent.status;
        return h('article', { key: agent.id, 'data-agent-observation': agent.id, style: {
          borderTop: '1px solid var(--cth-ink-300)', paddingBlock: 14, display: 'grid', gap: 8, overflowWrap: 'anywhere',
        } },
          h('div', { style: flex },
            h('strong', null, agent.name || agent.id),
            h('span', { style: muted }, '#' + agent.id),
            agent.temporary && h('span', { style: muted }, text('Temporary', 'Geçici')),
            h('span', { style: { marginInlineStart: 'auto', fontVariantNumeric: 'tabular-nums' } }, elapsed),
            agent.attention && h(Chip, { tone: 'warn' }, text('Needs attention', 'İnceleme gerekli')),
            h(Chip, { tone: agent.running ? 'think' : 'muted' }, label(status))),
          agent.holds.length > 0 && h('div', { style: { ...flex, ...muted } }, agent.holds.map(label).join(' · ')),
          status === 'stalled' && h('div', { style: muted }, text('The turn is still open. Check progress before intervening.', 'İşlem hâlâ açık. Müdahale etmeden önce ilerlemeyi kontrol edin.')),
          !agent.count && sample.ledgerAvailable && h('span', { style: muted }, text('No open cards', 'Açık kart yok')),
          agent.cards.map(card => h('div', { key: card.id + '/' + card.reason, style: flex },
            h('span', { style: { ...muted, flex: '1 1 12rem' } }, card.reason === 'blocked' ? text('Blocked · Check task history', 'Engellendi · Görev geçmişini inceleyin') : label(card.reason)),
            h('span', { style: { ...muted, fontFamily: 'var(--cth-font-mono)' } }, card.id),
            h(Btn, { size: 'sm', title: card.id, onClick: () => openTask(card.id) }, text('Open', 'Aç')))),
          agent.count > agent.cards.length && h('span', { style: muted }, text('Cards shown', 'Gösterilen kartlar') + ' · ' + agent.cards.length + ' / ' + agent.count));
      }));
  };
}
