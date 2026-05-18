'use client';

import { useEffect, useRef, useState } from 'react';
import SectionHeader from '@/components/SectionHeader';

const SUBSYSTEMS = [
  { label: 'Mechanical', value: 72, sub: 'Chassis, intake, slides' },
  { label: 'Electronics', value: 65, sub: 'Hubs, wiring, sensors' },
  { label: 'Programming', value: 48, sub: 'Tele-op, autonomous, vision' },
];

const OVERALL = Math.round(
  SUBSYSTEMS.reduce((acc, s) => acc + s.value, 0) / SUBSYSTEMS.length,
);

function Bar({ value, animate }) {
  return (
    <div className="relative h-2 bg-[var(--bg-card)] border border-[var(--border)] overflow-hidden">
      <div
        className="absolute inset-y-0 left-0 bg-[var(--accent)]"
        style={{
          width: animate ? `${value}%` : '0%',
          transition: 'width 1.2s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />
      <div
        className="absolute inset-y-0 w-px bg-[var(--accent-bright)] shadow-[0_0_12px_var(--accent-glow)]"
        style={{
          left: animate ? `${value}%` : '0%',
          transition: 'left 1.2s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />
    </div>
  );
}

export default function BuildStatusSection() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setVisible(true)),
      { threshold: 0.2 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-24">
      <SectionHeader
        coord="SYS · 03 / BUILD STATUS"
        title="Where the robot is, right now"
        sub="A weekly self-assessment. Numbers are honest, not aspirational."
      />

      <div className="grid lg:grid-cols-3 gap-px bg-[var(--border)] border border-[var(--border)]">
        {/* Overall */}
        <div className="bg-obsidian-elev p-8 lg:col-span-1 flex flex-col justify-between">
          <div>
            <span className="coord">OVERALL · ROBOT</span>
            <div className="mono text-6xl md:text-7xl font-bold text-titanium leading-none mt-4">
              {visible ? OVERALL : 0}
              <span className="text-3xl text-steel">%</span>
            </div>
            <p className="text-steel text-sm mt-4 leading-relaxed">
              Weighted across mechanical, electronics and programming. Updated at
              the end of each build session.
            </p>
          </div>
          <div className="mt-6">
            <Bar value={OVERALL} animate={visible} />
          </div>
        </div>

        {/* Subsystem breakdown */}
        <div className="bg-[var(--bg-card)] p-8 lg:col-span-2">
          <span className="coord">SUBSYSTEMS</span>
          <div className="mt-5 flex flex-col gap-6">
            {SUBSYSTEMS.map((s) => (
              <div key={s.label}>
                <div className="flex items-baseline justify-between mb-2">
                  <div>
                    <div className="text-titanium font-semibold">{s.label}</div>
                    <div className="mono text-[10px] uppercase tracking-[0.18em] text-graphite mt-1">
                      {s.sub}
                    </div>
                  </div>
                  <div className="mono text-2xl font-bold text-titanium">
                    {visible ? s.value : 0}
                    <span className="text-base text-steel">%</span>
                  </div>
                </div>
                <Bar value={s.value} animate={visible} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
