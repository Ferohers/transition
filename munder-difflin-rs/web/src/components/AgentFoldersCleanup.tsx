import { useState } from 'react';
import { mdApi } from '../api/client';
import { Btn } from '../ui/primitives';

export interface AgentFoldersCleanupProps {
  onToast?: (
    message: string,
    opts?: { tone?: 'neutral' | 'ok' | 'bad'; action?: { label: string; run: () => void } },
  ) => void;
}

export function AgentFoldersCleanup({ onToast }: AgentFoldersCleanupProps) {
  const [busy, setBusy] = useState(false);

  const purgeTrash = async () => {
    try {
      const d = await mdApi.purgeWorkspaceTrash();
      if (d.ok) {
        onToast?.(`Emptied workspace trash (${d.purged ?? 0} removed).`, { tone: 'ok' });
      } else {
        onToast?.(d.error ?? 'Could not empty workspace trash.', { tone: 'bad' });
      }
    } catch {
      onToast?.('Could not empty workspace trash.', { tone: 'bad' });
    }
  };

  const cleanup = async () => {
    setBusy(true);
    try {
      const d = await mdApi.cleanupManagedWorkspaces();
      if (!d.ok) {
        onToast?.(d.error ?? 'Could not clean up agent folders.', { tone: 'bad' });
        return;
      }
      const archived = d.archived?.length ?? 0;
      const trash = d.trashCount ?? 0;
      if (archived > 0) {
        onToast?.(`Moved ${archived} unused agent folder(s) to trash.`, {
          tone: 'ok',
          action: trash > 0 ? { label: `Empty trash (${trash})`, run: () => void purgeTrash() } : undefined,
        });
      } else if (trash > 0) {
        onToast?.(`No unused agent folders. ${trash} archived folder(s) in trash.`, {
          action: { label: `Empty trash (${trash})`, run: () => void purgeTrash() },
        });
      } else {
        onToast?.('All agent folders are in use — nothing to clean up.');
      }
    } catch {
      onToast?.('Could not clean up agent folders.', { tone: 'bad' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <Btn
      size="sm"
      disabled={busy}
      onClick={() => void cleanup()}
      title="Move unused managed agent folders to recoverable trash"
    >
      {busy ? 'Cleaning…' : 'Clean up folders'}
    </Btn>
  );
}
