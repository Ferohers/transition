import { useState } from 'react';
import { mdApi, type OfficeProvider } from '../api/client';
import { Btn, Chip, SelectBox } from '../ui/primitives';
import { showToast, type ToastOptions } from '../ui/ToastHost';

export interface AddAgentSheetProps {
  onAdded?: (agent: { id: string; name: string; provider: OfficeProvider; cwd: string }) => void;
  onClose?: () => void;
  onToast?: (message: string, opts?: ToastOptions) => void;
}

const PROVIDER_OPTIONS = [
  { value: 'opencode', label: 'OpenCode V2' },
  { value: 'antigravity', label: 'Antigravity (Agy)' },
] as const;

function slugId(name: string): string {
  const base = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);
  return base || `agent-${Date.now().toString(36)}`;
}

export function AddAgentSheet({ onAdded, onClose, onToast }: AddAgentSheetProps) {
  const notify = onToast ?? showToast;
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [provider, setProvider] = useState<OfficeProvider>('opencode');
  const [cwd, setCwd] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    const cleanName = name.trim();
    if (!cleanName) {
      notify('Enter an agent name first.', { tone: 'bad' });
      return;
    }
    const id = slugId(cleanName);
    const effCwd = cwd.trim() || '@auto';
    const command = provider === 'antigravity' ? 'agy' : 'opencode';
    setBusy(true);
    try {
      const res = await mdApi.spawnAgent({
        id: `pty-${id}`,
        cwd: effCwd,
        provider,
        command,
        args: [],
        cols: 100,
        rows: 30,
        isolate: false,
        hive: {
          id,
          name: cleanName,
          provider,
          cwd: effCwd,
          role: role.trim() || undefined,
        },
      });
      if (!res.ok) {
        notify(res.error ?? 'Could not start agent.', { tone: 'bad', wrap: true });
        return;
      }
      const resolvedCwd = res.cwd || effCwd;
      notify(`${cleanName} started in its own folder.`, { tone: 'ok' });
      onAdded?.({ id, name: cleanName, provider, cwd: resolvedCwd });
      onClose?.();
    } catch {
      notify('Could not start agent.', { tone: 'bad' });
    } finally {
      setBusy(false);
    }
  };

  const inputStyle = {
    width: '100%',
    boxSizing: 'border-box' as const,
    padding: '8px 10px',
    borderRadius: 8,
    border: '1px solid var(--cth-ink-300)',
    background: 'var(--cth-cream-50)',
    color: 'var(--cth-ink-900)',
    fontFamily: 'var(--cth-font-ui)',
    fontSize: 13,
  };

  return (
    <div
      data-add-agent-sheet="ts"
      style={{
        padding: 20,
        maxWidth: 460,
        borderRadius: 12,
        border: '1px solid var(--cth-ink-300)',
        background: 'var(--cth-cream-100)',
        color: 'var(--cth-ink-900)',
        fontFamily: 'var(--cth-font-ui)',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <h2 style={{ margin: 0, fontSize: 16, fontWeight: 600 }}>Add Agent</h2>
        <Chip tone="ok">private folder</Chip>
      </div>

      <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 }}>
        Name
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Designer" style={inputStyle} />
      </label>

      <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 }}>
        Role
        <input type="text" value={role} onChange={(e) => setRole(e.target.value)} placeholder="What this agent owns" style={inputStyle} />
      </label>

      <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 }}>
        Engine
        <SelectBox<OfficeProvider>
          ariaLabel="Office engine"
          value={provider}
          options={PROVIDER_OPTIONS}
          onChange={setProvider}
        />
      </label>

      <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12 }}>
        Folder (optional)
        <input
          type="text"
          value={cwd}
          onChange={(e) => setCwd(e.target.value)}
          placeholder="Leave empty — automatically gets its own private folder"
          style={{ ...inputStyle, fontFamily: 'var(--cth-font-mono)', fontSize: 12 }}
        />
      </label>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
        {onClose && (
          <Btn size="sm" onClick={onClose}>
            Cancel
          </Btn>
        )}
        <Btn kind="primary" size="sm" disabled={busy} onClick={() => void submit()}>
          {busy ? 'Starting…' : 'Start agent'}
        </Btn>
      </div>
    </div>
  );
}
