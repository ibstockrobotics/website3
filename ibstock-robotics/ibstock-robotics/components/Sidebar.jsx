'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const NAV = [
  { href: '/', code: 'HOME', label: 'Command Center' },
  { href: '/portfolio', code: 'PRT', label: 'Portfolio' },
  { href: '/team', code: 'TEAM', label: 'Team' },
  { href: '/sponsors', code: 'SPN', label: 'Sponsors' },
  { href: '/news', code: 'NWS', label: 'News' },
  { href: '/members', code: 'MBR', label: 'Members', locked: true },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState('');

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const hh = String(now.getUTCHours()).padStart(2, '0');
      const mm = String(now.getUTCMinutes()).padStart(2, '0');
      const ss = String(now.getUTCSeconds()).padStart(2, '0');
      setTime(`${hh}:${mm}:${ss}Z`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      {/* Mobile toggle */}
      <button
        aria-label="Open navigation"
        onClick={() => setOpen((v) => !v)}
        className="md:hidden fixed top-4 left-4 z-50 mono text-[11px] tracking-[0.18em] uppercase px-3 py-2 bg-obsidian-elev border border-[var(--border-strong)]"
      >
        {open ? '× MENU' : '≡ MENU'}
      </button>

      <aside
        className={`fixed top-0 left-0 h-screen w-[220px] bg-obsidian-elev border-r border-[var(--border)] z-40 flex flex-col transition-transform duration-300 ${
          open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Brand */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="px-5 pt-6 pb-5 border-b border-[var(--border)] block group"
        >
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 bg-[var(--accent)] text-white grid place-items-center mono font-bold text-sm">
              IR
              <span className="absolute -top-[2px] -left-[2px] w-[5px] h-[5px] bg-titanium" />
              <span className="absolute -bottom-[2px] -right-[2px] w-[5px] h-[5px] bg-titanium" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-titanium font-semibold text-[14px] tracking-wide">
                Ibstock Robotics
              </span>
              <span className="mono text-[9px] uppercase tracking-[0.2em] text-steel mt-1">
                FTC · School
              </span>
            </div>
          </div>
        </Link>

        {/* Status line */}
        <div className="px-5 py-3 border-b border-[var(--border)] flex items-center gap-2">
          <span className="w-2 h-2 bg-[var(--success)] rounded-full animate-pulse-slow inline-block" />
          <span className="mono text-[10px] uppercase tracking-[0.18em] text-steel">
            SYSTEMS ONLINE
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-3">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-5 py-3 mono text-[12px] uppercase tracking-[0.1em] border-l-2 transition-colors ${
                  active
                    ? 'border-[var(--accent)] bg-volt-blue-soft text-titanium'
                    : 'border-transparent text-steel hover:text-titanium hover:bg-[var(--bg-card)]'
                }`}
              >
                <span className="w-9 text-[10px] text-[var(--accent-bright)]">
                  {item.locked ? '🔒' : '·'} {item.code}
                </span>
                <span className="text-[11px]">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer of sidebar */}
        <div className="px-5 py-4 border-t border-[var(--border)] mono text-[9px] uppercase tracking-[0.18em] text-graphite">
          <div className="flex justify-between">
            <span>UTC</span>
            <span className="text-steel">{time}</span>
          </div>
          <div className="flex justify-between mt-1">
            <span>BUILD</span>
            <span className="text-steel">v2025.11</span>
          </div>
        </div>
      </aside>

      {/* Backdrop on mobile */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="md:hidden fixed inset-0 z-30 bg-black/60"
        />
      )}
    </>
  );
}
