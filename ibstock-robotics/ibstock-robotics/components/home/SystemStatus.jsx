'use client';

import { useState } from 'react';

const MODULES = [
  {
    id: 'drive',
    label: 'Drivetrain',
    code: 'DRV',
    status: 'OK',
    metric: '12V · 4A nominal',
    detail:
      'Mecanum chassis. Four NeveRest 20:1 motors with REV gearboxes. Encoders configured for closed-loop strafing.',
  },
  {
    id: 'intake',
    label: 'Intake',
    code: 'INT',
    status: 'TEST',
    metric: '850 RPM target',
    detail:
      'Compliant-wheel intake. Polyurethane test rollers fitted on iteration 3. Currently logging grip on game elements.',
  },
  {
    id: 'lift',
    label: 'Lift / Slides',
    code: 'LFT',
    status: 'OK',
    metric: 'PID tuned',
    detail:
      'Two-stage cascade linear slides on string. Travel verified to spec. Encoder ticks within ±3 of setpoint.',
  },
  {
    id: 'vision',
    label: 'Vision',
    code: 'VIS',
    status: 'DEV',
    metric: 'OpenCV pipeline',
    detail:
      'Colour-threshold then contour pipeline for sample detection. Lighting test still outstanding for venue conditions.',
  },
  {
    id: 'battery',
    label: 'Battery',
    code: 'BAT',
    status: 'OK',
    metric: '12.4V',
    detail:
      'Three packs in rotation. Charged, balanced and labelled. Pre-match cycle and brown-out monitoring active.',
  },
  {
    id: 'comms',
    label: 'Comms',
    code: 'COM',
    status: 'OK',
    metric: 'Wi-Fi Direct',
    detail:
      'Control Hub paired with Driver Hub. Channel selection automatic. Field-mode tested.',
  },
];

const STATUS_COLOR = {
  OK: 'text-[var(--success)] border-[var(--success)]',
  TEST: 'text-[var(--warn)] border-[var(--warn)]',
  DEV: 'text-[var(--accent-bright)] border-[var(--accent-bright)]',
  FAIL: 'text-[var(--danger)] border-[var(--danger)]',
};

export default function SystemStatus() {
  const [active, setActive] = useState(MODULES[0].id);
  const current = MODULES.find((m) => m.id === active);

  return (
    <div className="grid md:grid-cols-3 gap-px bg-[var(--border)] border border-[var(--border)]">
      {/* Module list */}
      <div className="md:col-span-2 bg-[var(--bg-card)] p-5">
        <div className="flex items-center justify-between mb-4">
          <span className="mono text-[10px] uppercase tracking-[0.2em] text-steel">
            Robot Subsystems
          </span>
          <span className="mono text-[10px] uppercase tracking-[0.2em] text-graphite">
            tap to inspect
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {MODULES.map((m) => {
            const isActive = m.id === active;
            return (
              <button
                key={m.id}
                onClick={() => setActive(m.id)}
                className={`text-left p-3 border transition-all ${
                  isActive
                    ? 'border-[var(--accent)] bg-volt-blue-soft'
                    : 'border-[var(--border)] hover:border-[var(--border-strong)] bg-obsidian-elev'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="mono text-[9px] uppercase tracking-[0.18em] text-graphite">
                    {m.code}
                  </span>
                  <span
                    className={`mono text-[9px] uppercase tracking-[0.18em] px-1.5 py-px border ${STATUS_COLOR[m.status]}`}
                  >
                    {m.status}
                  </span>
                </div>
                <div className="text-titanium text-sm font-medium">{m.label}</div>
                <div className="mono text-[10px] text-steel mt-1">{m.metric}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detail */}
      <div className="bg-[var(--bg-card)] p-5 flex flex-col">
        <span className="mono text-[10px] uppercase tracking-[0.2em] text-steel mb-3">
          Diagnostics · {current.code}
        </span>
        <div className="flex items-center gap-3 mb-3">
          <span className="text-titanium text-xl font-semibold">{current.label}</span>
          <span
            className={`mono text-[10px] uppercase tracking-[0.18em] px-2 py-0.5 border ${STATUS_COLOR[current.status]}`}
          >
            {current.status}
          </span>
        </div>
        <p className="text-steel text-sm leading-relaxed flex-1">
          {current.detail}
        </p>
        <div className="mt-4 pt-4 border-t border-[var(--border)] mono text-[10px] uppercase tracking-[0.18em] text-graphite">
          metric · <span className="text-titanium">{current.metric}</span>
        </div>
      </div>
    </div>
  );
}
