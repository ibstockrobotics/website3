'use client';

import { useEffect, useMemo, useState } from 'react';
import { BUILD_CHECKLIST } from '@/lib/membersConfig';

const KEY = 'ibr-checklist-v1';

export default function BuildChecklist() {
  const [done, setDone] = useState({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      setDone(JSON.parse(localStorage.getItem(KEY) || '{}'));
    } catch (_) {
      setDone({});
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(done));
    } catch (_) {}
  }, [done, hydrated]);

  const toggle = (item) =>
    setDone((d) => ({ ...d, [item]: !d[item] }));

  const completed = useMemo(
    () => BUILD_CHECKLIST.filter((i) => done[i]).length,
    [done],
  );
  const pct = Math.round((completed / BUILD_CHECKLIST.length) * 100);

  const reset = () => {
    if (confirm('Clear all checklist items?')) setDone({});
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3">
        <span className="mono text-[11px] uppercase tracking-[0.18em] text-titanium font-semibold">
          Build Checklist
        </span>
        <div className="flex items-center gap-3">
          <span className="mono text-[10px] uppercase tracking-[0.18em] text-steel">
            {completed} / {BUILD_CHECKLIST.length} · {pct}%
          </span>
          <button
            onClick={reset}
            className="mono text-[9px] uppercase tracking-[0.18em] text-graphite hover:text-[var(--danger)]"
          >
            reset
          </button>
        </div>
      </div>
      <div className="px-5 py-4">
        <div className="h-1 bg-[var(--bg)] mb-4 relative overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-[var(--accent)]"
            style={{ width: `${pct}%`, transition: 'width 0.4s ease' }}
          />
        </div>
        <ul className="flex flex-col gap-1">
          {BUILD_CHECKLIST.map((item) => {
            const checked = !!done[item];
            return (
              <li key={item}>
                <button
                  onClick={() => toggle(item)}
                  className="w-full flex items-center gap-3 py-2 px-2 hover:bg-[var(--bg-card)] transition-colors text-left"
                >
                  <span
                    className={`w-4 h-4 grid place-items-center border flex-shrink-0 ${
                      checked
                        ? 'bg-[var(--accent)] border-[var(--accent)] text-white'
                        : 'border-[var(--border-strong)]'
                    }`}
                  >
                    {checked && (
                      <span className="text-[10px] leading-none">✓</span>
                    )}
                  </span>
                  <span
                    className={`text-sm ${
                      checked
                        ? 'text-graphite line-through'
                        : 'text-titanium'
                    }`}
                  >
                    {item}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
