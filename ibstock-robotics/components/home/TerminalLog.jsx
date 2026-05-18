'use client';

import { useEffect, useRef, useState } from 'react';

const LINES = [
  { type: 'sys', text: '[ boot ] ibstock-robotics OS · v2025.11' },
  { type: 'ok', text: '[ ok   ] motor controllers initialised · 4 channels' },
  { type: 'ok', text: '[ ok   ] IMU calibrated · drift compensated' },
  { type: 'ok', text: '[ ok   ] colour sensor pipeline ready' },
  { type: 'info', text: '[ info ] CAD revision 0.47 loaded from shapr3d' },
  { type: 'ok', text: '[ ok   ] battery 12.4V · cells balanced' },
  { type: 'warn', text: '[ warn ] intake pulley test pending · scheduled' },
  { type: 'ok', text: '[ ok   ] tele-op handshake established' },
  { type: 'sys', text: '[ ready ] awaiting match start...' },
];

const COLORS = {
  sys: 'text-[var(--accent-bright)]',
  ok: 'text-[var(--success)]',
  info: 'text-titanium',
  warn: 'text-[var(--warn)]',
  err: 'text-[var(--danger)]',
};

export default function TerminalLog() {
  const [shown, setShown] = useState([]);
  const [typing, setTyping] = useState('');
  const ref = useRef(null);

  useEffect(() => {
    let cancelled = false;
    let lineIdx = 0;
    let charIdx = 0;

    function step() {
      if (cancelled) return;
      if (lineIdx >= LINES.length) {
        // Loop again after a pause
        setTimeout(() => {
          if (cancelled) return;
          setShown([]);
          setTyping('');
          lineIdx = 0;
          charIdx = 0;
          step();
        }, 3500);
        return;
      }
      const line = LINES[lineIdx];
      if (charIdx < line.text.length) {
        charIdx += 1;
        setTyping(line.text.slice(0, charIdx));
        setTimeout(step, 22);
      } else {
        setShown((s) => [...s, line]);
        setTyping('');
        lineIdx += 1;
        charIdx = 0;
        setTimeout(step, 320);
      }
    }
    step();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [shown, typing]);

  return (
    <div className="border border-[var(--border)] bg-[var(--bg-card)]">
      {/* Header bar */}
      <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--danger)]" />
          <span className="w-2 h-2 rounded-full bg-[var(--warn)]" />
          <span className="w-2 h-2 rounded-full bg-[var(--success)]" />
          <span className="mono text-[10px] uppercase tracking-[0.18em] text-steel ml-3">
            /dev/ibstock/boot.log
          </span>
        </div>
        <span className="mono text-[10px] uppercase tracking-[0.18em] text-graphite">
          live
        </span>
      </div>
      <div
        ref={ref}
        className="px-4 py-4 mono text-[12px] leading-[1.6] h-[230px] overflow-y-auto"
      >
        {shown.map((l, i) => (
          <div key={i} className={COLORS[l.type]}>
            {l.text}
          </div>
        ))}
        {typing && (
          <div className={COLORS[LINES.find((l) => l.text.startsWith(typing.slice(0, 6)))?.type || 'info']}>
            {typing}
            <span className="blink">▍</span>
          </div>
        )}
      </div>
    </div>
  );
}
