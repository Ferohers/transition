import { useEffect, useState } from 'react';
import { mdApi, type UsageLimitEngine, type UsageLimitWindow } from '../api/client';

export interface HomeUsageBoardProps {
  onWall?: boolean;
  /** Optional externally supplied snapshot (e.g. from a shared store or test). */
  engines?: UsageLimitEngine[] | null;
}

const ENGINES: readonly [id: string, label: string, code: string][] = [
  ['opencode', 'OpenCode', 'OC'],
  ['antigravity', 'Antigravity', 'AG'],
];

function fullestWindow(engine: UsageLimitEngine | undefined): UsageLimitWindow | null {
  if (!engine || engine.failed || !engine.windows?.length) return null;
  return engine.windows.reduce((best, w) => (w.usedPercent > best.usedPercent ? w : best), engine.windows[0]);
}

export function HomeUsageBoard({ onWall = true, engines: externalEngines }: HomeUsageBoardProps) {
  const [loaded, setLoaded] = useState<UsageLimitEngine[] | null>(null);

  useEffect(() => {
    if (externalEngines !== undefined) return;
    let alive = true;
    const poll = () => {
      mdApi
        .getUsageLimits()
        .then((res) => {
          if (alive) setLoaded(res.engines ?? []);
        })
        .catch(() => {
          if (alive) setLoaded([]);
        });
    };
    poll();
    const timer = setInterval(poll, 60_000);
    return () => {
      alive = false;
      clearInterval(timer);
    };
  }, [externalEngines]);

  const readings = externalEngines !== undefined ? externalEngines : loaded;

  return (
    <ul
      className="home-limit-board"
      data-floor-map={onWall ? 'true' : 'false'}
      aria-label="Provider usage limits"
    >
      {ENGINES.map(([id, label, code]) => {
        const engine = readings?.find((e) => e.engine === id);
        const win = fullestWindow(engine);
        const pct = win ? Math.round(Number(win.usedPercent) || 0) : 0;
        const reading = win ? `${pct}%` : null;
        const blankPaper = onWall && (!win || pct <= 0);
        const emptyLabel = readings === null ? 'Checking limits' : 'Limits not available';
        return (
          <li
            key={id}
            data-usage-engine={id}
            data-usage-blank={blankPaper ? 'true' : undefined}
            title={reading ? `${label} ${reading}` : label}
            aria-label={reading ? `${label} ${reading}` : `${label} ${emptyLabel}`}
          >
            {blankPaper ? null : (
              <>
                <span data-usage-code="true" aria-hidden="true">
                  {code}
                </span>{' '}
                {reading ? (
                  <span data-usage-value="true" aria-label={`${label} ${reading}`}>
                    {reading}
                  </span>
                ) : (
                  <span data-usage-value="true" role="img" aria-label={emptyLabel}>
                    —
                  </span>
                )}
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
}
