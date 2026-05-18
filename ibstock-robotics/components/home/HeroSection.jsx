'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

// Days until target competition (set roughly to March 2027 as per build log)
function daysUntil(dateStr) {
  const target = new Date(dateStr).getTime();
  const now = Date.now();
  return Math.max(0, Math.ceil((target - now) / (1000 * 60 * 60 * 24)));
}

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const [days, setDays] = useState(0);

  useEffect(() => {
    setDays(daysUntil('2027-03-15'));
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="relative overflow-hidden border-b border-[var(--border)]">
      {/* Animated background grid + scan line */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 50%, rgba(29,78,216,0.18), transparent 60%)',
            transform: `translateY(${scrollY * 0.2}px)`,
          }}
        />
        <div className="scan-line" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 md:px-10 pt-24 md:pt-28 pb-20 md:pb-24">
        {/* Status badge */}
        <div className="fade-up delay-1 flex items-center gap-2 mb-8">
          <span className="w-2 h-2 bg-[var(--success)] rounded-full animate-pulse-slow inline-block" />
          <span className="mono text-[10px] uppercase tracking-[0.22em] text-steel">
            SYSTEMS_ONLINE · TELEMETRY_NOMINAL
          </span>
        </div>

        {/* Coord marker */}
        <div className="fade-up delay-1 flex items-center gap-3 mb-4">
          <span className="coord">LAT 51.46° N · LON 0.21° W</span>
          <span className="mono text-[10px] text-graphite">/</span>
          <span className="coord">IBSTOCK PLACE SCHOOL</span>
        </div>

        {/* Title */}
        <h1 className="fade-up delay-2 text-5xl md:text-7xl font-semibold tracking-tight leading-[0.95] text-titanium">
          Ibstock
          <br />
          <span className="text-[var(--accent-bright)]">Robotics</span>
        </h1>

        <p className="fade-up delay-3 mt-6 max-w-xl text-steel text-base md:text-lg leading-relaxed">
          A First Tech Challenge team building, programming and competing out of
          Ibstock Place School. CAD, manufacturing, electronics and code — one
          robot at a time.
        </p>

        {/* CTAs */}
        <div className="fade-up delay-4 mt-10 flex flex-wrap gap-4">
          <a
            href="https://canva.link/ibstockroboticsportfolio"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            View Portfolio →
          </a>
          <Link href="/team" className="btn-secondary">
            Meet the Team
          </Link>
        </div>

        {/* Live stats strip */}
        <div className="fade-up delay-5 mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--border)] border border-[var(--border)]">
          {[
            { label: 'Days to comp', value: days, sub: 'MAR 2027' },
            { label: 'Team members', value: '10', sub: 'ACTIVE' },
            { label: 'Build version', value: 'v2025.11', sub: 'STABLE' },
            { label: 'Best placing', value: '4th', sub: 'QUALIFIER' },
          ].map((s) => (
            <div key={s.label} className="bg-obsidian-elev px-5 py-5 relative">
              <span className="absolute top-0 left-0 w-[3px] h-full bg-[var(--accent)]" />
              <div className="mono text-[9px] uppercase tracking-[0.18em] text-steel">
                {s.label}
              </div>
              <div className="mono text-2xl md:text-3xl font-bold text-titanium mt-2 leading-none">
                {s.value}
              </div>
              <div className="mono text-[9px] uppercase tracking-[0.18em] text-graphite mt-2">
                {s.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll cue */}
        <div className="hidden md:flex items-center gap-3 mt-14 text-graphite">
          <span className="w-px h-10 bg-[var(--border-strong)]" />
          <span className="mono text-[10px] uppercase tracking-[0.22em]">
            scroll · subsystems below
          </span>
        </div>
      </div>
    </section>
  );
}
