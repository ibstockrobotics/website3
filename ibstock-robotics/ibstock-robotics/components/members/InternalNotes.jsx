'use client';

import { useEffect, useState } from 'react';

const KEY = 'ibr-notes-v1';

export default function InternalNotes() {
  const [value, setValue] = useState('');
  const [saved, setSaved] = useState('Loaded');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      setValue(localStorage.getItem(KEY) || '');
    } catch (_) {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    setSaved('Saving…');
    const id = setTimeout(() => {
      try {
        localStorage.setItem(KEY, value);
        const t = new Date();
        setSaved(
          `Saved ${String(t.getHours()).padStart(2, '0')}:${String(
            t.getMinutes(),
          ).padStart(2, '0')}`,
        );
      } catch (_) {
        setSaved('Save failed');
      }
    }, 600);
    return () => clearTimeout(id);
  }, [value, hydrated]);

  return (
    <div className="card">
      <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3">
        <span className="mono text-[11px] uppercase tracking-[0.18em] text-titanium font-semibold">
          Internal Notes
        </span>
        <span className="mono text-[10px] uppercase tracking-[0.18em] text-graphite">
          {saved}
        </span>
      </div>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Scratch space. Auto-saves on this device — use it for meeting notes, ideas, anything in flight…"
        className="w-full bg-transparent text-titanium mono text-sm leading-[1.6] px-5 py-4 outline-none resize-none min-h-[260px]"
      />
    </div>
  );
}
