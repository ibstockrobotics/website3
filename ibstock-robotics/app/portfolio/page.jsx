'use client';

import { useState } from 'react';
import SectionHeader from '@/components/SectionHeader';

const PROJECTS = [
  {
    code: 'PRT-01',
    title: 'Mecanum Chassis · Rev. 2',
    summary:
      'Aluminium extrusion frame with mecanum wheels. Built for omnidirectional movement; tuned for sprint speed over agility.',
    features: [
      'Four 96 mm mecanum wheels',
      'NeveRest 20:1 drive motors',
      'Battery tray with quick-release',
      'Bumper plates for impact protection',
    ],
    design:
      'Chassis sketched in Shapr3D, then iterated against the field perimeter dimensions. Wheelbase chosen to balance manoeuvrability against pushing power. Mounting plates redesigned twice to clear the intake.',
    manufacturing:
      'Aluminium extrusion cut to length on the cold saw. Mounting plates 3D-printed in PETG for prototyping, with the final set machined from 3 mm aluminium.',
    testing:
      'Sprint tests across the build space. Drift measured under acceleration; corrected with a brace bar between the front rails. Strafe lag logged and used to tune the autonomous PID.',
    notes:
      'Will move to a smaller chassis next season — current footprint is conservative for a first-year team but limits intake travel.',
  },
  {
    code: 'PRT-02',
    title: 'Compliant-Wheel Intake',
    summary:
      'A two-stage intake using compliant wheels to draw game elements in without bruising them.',
    features: [
      'Polyurethane compliant rollers',
      'Belt-driven from a single motor',
      'Hood angle adjustable in 5° steps',
      'Replaceable wear surfaces',
    ],
    design:
      'Three intake geometries sketched and printed in PLA before settling on a compliant-wheel approach. CAD revision history kept in Shapr3D — every iteration kept rather than overwritten.',
    manufacturing:
      'PLA prototypes for fit-checks, PETG for the final hood. Rollers sourced as a standard part to avoid printed-part wear in the high-contact zone.',
    testing:
      'Logged jam rate against intake speed across five different speeds. Currently around one jam every 30 cycles — target is one every 100.',
    notes:
      'Pulley test still outstanding. Next iteration will move the motor inboard to reduce belt path.',
  },
  {
    code: 'PRT-03',
    title: 'Cascade Linear Slides',
    summary:
      'Two-stage cascade slides for vertical extension. String-driven, encoder-controlled with PID.',
    features: [
      'Two-stage aluminium cascade',
      'String-driven for low weight',
      'PID closed-loop position control',
      'Hard-stop at full extension',
    ],
    design:
      'String routing path planned in CAD before cutting any aluminium. Pulley positions checked against the chassis to avoid interference at any extension.',
    manufacturing:
      'Slide rails cut in-house. Tensioner bracket printed in PETG with embedded heat-set inserts.',
    testing:
      'Full extension cycled 200 times in test. String stretch measured at 0.4 % over the run — within tolerance. Encoder ticks within ±3 of setpoint.',
    notes:
      'String chosen over chain for weight. Trade-off is more frequent inspection.',
  },
  {
    code: 'PRT-04',
    title: 'Vision Pipeline · v0.3',
    summary:
      'OpenCV pipeline for sample detection. Colour-threshold then contour, with confidence filtering.',
    features: [
      'EasyOpenCV pipeline class',
      'HSV-space colour threshold',
      'Contour area filter',
      'Telemetry overlay for debugging',
    ],
    design:
      'Approach decided against ML in season one — keep it simple and explainable. Pipeline written so each stage can be turned off independently for debugging.',
    manufacturing:
      'Software only. Camera mount printed in PETG and bonded to the chassis with cable management.',
    testing:
      'Tested under build-space lighting. Venue lighting test still outstanding — top item on the next session list.',
    notes:
      'Frame rate is the bottleneck at this resolution. May drop to a smaller capture if confidence allows.',
  },
];

function ExpandIcon({ open }) {
  return (
    <span className="mono text-[var(--accent-bright)] text-lg select-none">
      {open ? '−' : '+'}
    </span>
  );
}

function ProjectCard({ p }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="card overflow-hidden">
      <div className="p-6 md:p-8">
        <div className="flex items-center justify-between mb-3">
          <span className="coord">{p.code}</span>
          <span className="mono text-[10px] uppercase tracking-[0.18em] text-graphite">
            engineering log
          </span>
        </div>
        <h3 className="text-titanium text-2xl font-semibold mb-3">{p.title}</h3>
        <p className="text-steel leading-relaxed mb-5">{p.summary}</p>

        <div className="grid sm:grid-cols-2 gap-3 mb-5">
          {p.features.map((f, i) => (
            <div
              key={i}
              className="flex items-start gap-2 mono text-[12px] text-titanium"
            >
              <span className="text-[var(--accent-bright)] mt-0.5">▸</span>
              <span>{f}</span>
            </div>
          ))}
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="mono text-[11px] uppercase tracking-[0.18em] text-titanium hover:text-[var(--accent-bright)] flex items-center gap-3 border-t border-[var(--border)] pt-4 w-full justify-between"
        >
          <span>Engineering notes</span>
          <ExpandIcon open={open} />
        </button>

        {open && (
          <div className="mt-5 grid md:grid-cols-2 gap-5 fade-up">
            {[
              ['Design process', p.design],
              ['Manufacturing', p.manufacturing],
              ['Testing & iteration', p.testing],
              ['Notes', p.notes],
            ].map(([heading, body]) => (
              <div
                key={heading}
                className="border-l-2 border-[var(--accent)] pl-4"
              >
                <div className="coord mb-2">{heading}</div>
                <p className="text-steel text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default function PortfolioPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
      <SectionHeader
        coord="PRT · ENGINEERING LOG"
        title="Portfolio"
        sub="Selected projects from the build season. Every entry includes the design, manufacturing and testing notes — exactly what a judge would ask for."
      />
      <div className="flex flex-col gap-6">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.code} p={p} />
        ))}
      </div>

      <div className="mt-12 border border-[var(--border)] bg-[var(--bg-card)] p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="coord">FULL PORTFOLIO · 2025 / 26</div>
          <h3 className="text-titanium text-lg font-semibold mt-2">
            Read the complete engineering portfolio
          </h3>
          <p className="text-steel text-sm mt-1">
            Hosted on Canva — kept current through the season.
          </p>
        </div>
        <a
          href="https://canva.link/ibstockroboticsportfolio"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          Open Portfolio →
        </a>
      </div>
    </div>
  );
}
