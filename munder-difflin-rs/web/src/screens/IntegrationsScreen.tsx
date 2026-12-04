import { useCallback, useEffect, useState } from 'react';
import {
  mdApi,
  type IntegrationRecord,
  type ProviderInfo,
  type WebhookSummary,
} from '../api/client';
import { MuseIcon } from '../ui/MuseIcon';
import { ProIcon } from '../ui/ProIcon';
import { Bar, Btn, Chip, SearchBox, SectionH, Seg } from '../ui/primitives';
import { showToast, type ToastOptions } from '../ui/ToastHost';
import { MuseAskMePane } from './MuseAskMePane';

export interface IntegrationsScreenProps {
  onToast?: (message: string, opts?: ToastOptions) => void;
}

type IntegrationsTab = 'apps' | 'providers' | 'keys';
type SelectedItem =
  | 'muse-askme'
  | `webhook:${string}`
  | `integration:${string}`
  | `preset:${string}`;

interface PresetDef {
  id: string;
  name: string;
  desc: string;
  kind: 'both' | 'agent';
  docs: string;
}

const PRESETS: readonly PresetDef[] = [
  { id: 'github', name: 'GitHub', desc: 'Brings work in, agents can use', kind: 'both', docs: 'Issues, PRs, and repository events.' },
  { id: 'linear', name: 'Linear', desc: 'Brings work in, agents can use', kind: 'both', docs: 'Cycles, issues, and status webhooks.' },
  { id: 'jira', name: 'Jira', desc: 'Brings work in, agents can use', kind: 'both', docs: 'Project tickets and sprint updates.' },
  { id: 'monday', name: 'monday.com', desc: 'Brings work in, agents can use', kind: 'both', docs: 'Board items and column updates.' },
  { id: 'notion', name: 'Notion', desc: 'Agents can use', kind: 'agent', docs: 'Read and write workspace docs & databases.' },
  { id: 'confluence', name: 'Confluence', desc: 'Agents can use', kind: 'agent', docs: 'Wiki pages and architecture docs.' },
  { id: 'stripe', name: 'Stripe', desc: 'Brings work in, agents can use', kind: 'both', docs: 'Payments, subscriptions, and webhook events.' },
  { id: 'sentry', name: 'Sentry', desc: 'Brings work in, agents can use', kind: 'both', docs: 'Error alerts and stack traces.' },
  { id: 'hubspot', name: 'HubSpot', desc: 'Agents can use', kind: 'agent', docs: 'CRM contacts, deals, and tickets.' },
  { id: 'razorpay', name: 'Razorpay', desc: 'Agents can use', kind: 'agent', docs: 'Payment links and invoices.' },
];

const ACTIVE_ENGINES = new Set(['opencode', 'antigravity']);

export function IntegrationsScreen({ onToast }: IntegrationsScreenProps) {
  const notify = onToast ?? showToast;
  const [tab, setTab] = useState<IntegrationsTab>('apps');
  const [selected, setSelected] = useState<SelectedItem>('muse-askme');
  const [query, setQuery] = useState('');
  const [museEnabled, setMuseEnabled] = useState(false);
  const [webhooks, setWebhooks] = useState<WebhookSummary[]>([]);
  const [integrations, setIntegrations] = useState<IntegrationRecord[]>([]);
  const [providers, setProviders] = useState<ProviderInfo[]>([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const [wh, integ, prov] = await Promise.all([
        mdApi.listWebhooks().catch(() => ({ endpoints: [] })),
        mdApi.listIntegrations().catch(() => []),
        mdApi.getProviders().catch(() => ({ capabilities: [] })),
      ]);
      setWebhooks(wh.endpoints ?? []);
      setIntegrations(Array.isArray(integ) ? integ : integ.integrations ?? []);
      const raw: ProviderInfo[] = prov.capabilities ?? [];
      setProviders(raw.filter((p) => ACTIVE_ENGINES.has(p.id)));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const activeWebhook = selected.startsWith('webhook:')
    ? webhooks.find((w) => `webhook:${w.id}` === selected)
    : undefined;
  const activeIntegration = selected.startsWith('integration:')
    ? integrations.find((r) => `integration:${r.id}` === selected)
    : undefined;
  const activePreset = selected.startsWith('preset:')
    ? PRESETS.find((p) => `preset:${p.id}` === selected)
    : undefined;

  const q = query.trim().toLowerCase();
  const visiblePresets = q
    ? PRESETS.filter((p) => `${p.name} ${p.desc}`.toLowerCase().includes(q))
    : PRESETS;

  const rowButton = (
    key: SelectedItem,
    title: string,
    sub: string,
    badge?: string,
    on?: boolean,
  ) => {
    const active = selected === key;
    return (
      <button
        key={key}
        type="button"
        className="md-nav-row"
        onClick={() => setSelected(key)}
        style={{
          textAlign: 'left',
          padding: '9px 10px',
          borderRadius: 10,
          border: active ? '1px solid var(--cth-ink-300)' : '1px solid transparent',
          background: active ? 'var(--cth-surface-active)' : 'transparent',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          width: '100%',
        }}
      >
        <span
          style={{
            width: 30,
            height: 30,
            borderRadius: 8,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--cth-cream-100)',
            border: '1px solid var(--cth-ink-300)',
            color: 'var(--cth-ink-700)',
            fontSize: 12,
            fontWeight: 600,
            flexShrink: 0,
          }}
        >
          {key === 'muse-askme' ? (
            <MuseIcon size={17} />
          ) : key.startsWith('webhook:') ? (
            <ProIcon name="hook" size={14} />
          ) : (
            title.slice(0, 2).toUpperCase()
          )}
        </span>
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
            <strong
              style={{
                fontSize: 13.5,
                fontWeight: 500,
                color: 'var(--cth-ink-900)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {title}
            </strong>
            {badge && <Chip tone={on ? 'ok' : 'outline'}>{badge}</Chip>}
          </div>
          <span
            style={{
              fontSize: 12,
              color: 'var(--cth-ink-500)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {sub}
          </span>
        </div>
      </button>
    );
  };

  return (
    <div
      data-integrations-screen="ts"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        background: 'var(--cth-cream-50)',
        color: 'var(--cth-ink-900)',
        fontFamily: 'var(--cth-font-ui)',
      }}
    >
      <Bar
        title="Integrations"
        chip={<Chip tone="muted">{1 + webhooks.length + integrations.length}</Chip>}
        sub="Apps, AI providers, webhooks, and secrets"
      >
        <Seg
          value={tab}
          options={[
            { value: 'apps', label: 'Apps and services' },
            { value: 'providers', label: 'AI providers' },
            { value: 'keys', label: 'Keys and secrets' },
          ]}
          ariaLabel="Integrations tabs"
          onChange={setTab}
        />
        <Btn size="sm" disabled={loading} onClick={() => void refresh()}>
          {loading ? 'Refreshing…' : 'Refresh'}
        </Btn>
      </Bar>

      {tab === 'apps' && (
        <div className="md-split-pane" style={{ flex: 1, minHeight: 0 }}>
          <aside
            style={{
              borderRight: '1px solid var(--cth-ink-100)',
              overflowY: 'auto',
              padding: 12,
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              background: 'var(--cth-cream-50)',
            }}
          >
            {/* Summary cards matching original */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <div
                style={{
                  padding: '8px 10px',
                  borderRadius: 10,
                  border: '1px solid var(--cth-ink-300)',
                  background: 'var(--cth-cream-100)',
                }}
              >
                <div style={{ fontSize: 11, color: 'var(--cth-ink-500)' }}>Events coming in</div>
                <div style={{ fontFamily: 'var(--cth-font-figures)', fontSize: 16, fontWeight: 600 }}>
                  {webhooks.length + (museEnabled ? 1 : 0)}
                </div>
              </div>
              <div
                style={{
                  padding: '8px 10px',
                  borderRadius: 10,
                  border: '1px solid var(--cth-ink-300)',
                  background: 'var(--cth-cream-100)',
                }}
              >
                <div style={{ fontSize: 11, color: 'var(--cth-ink-500)' }}>Agents can use</div>
                <div style={{ fontFamily: 'var(--cth-font-figures)', fontSize: 16, fontWeight: 600 }}>
                  {integrations.filter((i) => i.enabled).length}
                </div>
              </div>
            </div>

            <SearchBox value={query} onChange={setQuery} placeholder="Filter integrations…" style={{ width: '100%' }} />

            <SectionH right={`${1 + webhooks.length}`}>Webhooks</SectionH>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {rowButton(
                'muse-askme',
                'Muse AI (Ask me)',
                'Read-only GET feed · Muse reads your Ask me box',
                museEnabled ? 'on' : 'off',
                museEnabled,
              )}
              {webhooks.map((w) =>
                rowButton(
                  `webhook:${w.id}`,
                  w.name || w.id,
                  `Inbound · ${w.mode || 'strict'}`,
                  w.enabled ? 'on' : 'off',
                  !!w.enabled,
                ),
              )}
            </div>

            {integrations.length > 0 && (
              <>
                <SectionH right={`${integrations.length}`}>Connected</SectionH>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {integrations.map((r) =>
                    rowButton(
                      `integration:${r.id}`,
                      r.name || r.id,
                      r.authType || 'api',
                      r.enabled ? 'on' : 'off',
                      !!r.enabled,
                    ),
                  )}
                </div>
              </>
            )}

            <SectionH right={`${visiblePresets.length}`}>Presets</SectionH>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {visiblePresets.map((p) => rowButton(`preset:${p.id}`, p.name, p.desc))}
            </div>
          </aside>

          <main style={{ overflowY: 'auto', background: 'var(--cth-cream-50)' }}>
            {selected === 'muse-askme' && (
              <MuseAskMePane
                onStatusChange={setMuseEnabled}
                onChanged={() => void refresh()}
                onNotify={(msg, tone) => notify(msg, { tone })}
              />
            )}
            {activeWebhook && (
              <div style={{ padding: 24, maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Chip tone="muted">Inbound webhook</Chip>
                  <Chip tone={activeWebhook.enabled ? 'ok' : 'outline'}>
                    {activeWebhook.enabled ? 'on' : 'off'}
                  </Chip>
                </div>
                <h2 style={{ margin: 0, fontSize: 18 }}>{activeWebhook.name || activeWebhook.id}</h2>
                <div style={{ fontSize: 13, color: 'var(--cth-ink-500)' }}>
                  Gate mode: <strong>{activeWebhook.mode || 'strict'}</strong> · Target:{' '}
                  <code>{activeWebhook.target || 'god'}</code>
                </div>
              </div>
            )}
            {activeIntegration && (
              <div style={{ padding: 24, maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Chip tone="muted">REST Integration</Chip>
                  <Chip tone={activeIntegration.enabled ? 'ok' : 'outline'}>
                    {activeIntegration.enabled ? 'connected' : 'off'}
                  </Chip>
                </div>
                <h2 style={{ margin: 0, fontSize: 18 }}>{activeIntegration.name || activeIntegration.id}</h2>
                <div style={{ fontSize: 13, color: 'var(--cth-ink-500)' }}>
                  Auth: <code>{activeIntegration.authType || 'none'}</code> · Secret saved:{' '}
                  <strong>{activeIntegration.hasSecret ? 'yes' : 'no'}</strong>
                </div>
              </div>
            )}
            {activePreset && (
              <div style={{ padding: 24, maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Chip tone="muted">{activePreset.kind === 'both' ? 'Events + Agent tool' : 'Agent tool'}</Chip>
                  <Chip tone="outline">preset</Chip>
                </div>
                <h2 style={{ margin: 0, fontSize: 18 }}>{activePreset.name}</h2>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--cth-ink-700)', lineHeight: 1.5 }}>
                  {activePreset.docs}
                </p>
                <div
                  style={{
                    padding: 14,
                    borderRadius: 10,
                    border: '1px solid var(--cth-ink-300)',
                    background: 'var(--cth-cream-100)',
                    fontSize: 12.5,
                    color: 'var(--cth-ink-500)',
                  }}
                >
                  Configure credentials under <strong>Keys and secrets</strong> or connect via MCP/REST to let your
                  OpenCode V2 and Antigravity agents call {activePreset.name}.
                </div>
              </div>
            )}
          </main>
        </div>
      )}

      {tab === 'providers' && (
        <div style={{ flex: 1, overflowY: 'auto', padding: 20, maxWidth: 680, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <SectionH right={`${providers.length} supported`}>AI Providers</SectionH>
          {providers.map((p) => {
            const ok = Boolean(p.installed || p.detectedVersion);
            return (
              <div
                key={p.id}
                style={{
                  padding: 14,
                  borderRadius: 10,
                  border: '1px solid var(--cth-ink-300)',
                  background: 'var(--cth-cream-100)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div>
                  <strong style={{ fontSize: 14 }}>{p.displayName || p.label || p.id}</strong>
                  <div style={{ fontSize: 12, fontFamily: 'var(--cth-font-mono)', color: 'var(--cth-ink-500)' }}>
                    {p.detectedVersion?.raw || p.version || p.binary || p.id}
                  </div>
                </div>
                <Chip tone={ok ? 'ok' : 'bad'}>{ok ? 'installed' : 'not installed'}</Chip>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'keys' && (
        <div style={{ flex: 1, overflowY: 'auto', padding: 20, maxWidth: 680, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <SectionH>Keys and secrets</SectionH>
          <div
            style={{
              padding: 16,
              borderRadius: 12,
              border: '1px solid var(--cth-ink-300)',
              background: 'var(--cth-cream-100)',
              fontSize: 13,
              color: 'var(--cth-ink-700)',
              lineHeight: 1.55,
            }}
          >
            Secrets are stored on the server outside the browser and are never echoed back in full after creation.
            Use <strong>Apps and services → Muse AI (Ask me)</strong> to generate or rotate your read-only Bearer
            token.
          </div>
        </div>
      )}
    </div>
  );
}
