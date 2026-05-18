import SectionHeader from '@/components/SectionHeader';

const ITEMS = [
  {
    code: 'NWS-04',
    date: '15 Dec 2025',
    tag: 'Competition',
    title: 'Finalist Alliance at the regional qualifier · 4th overall',
    body:
      'A strong first qualifier for the team. Selected into the Finalist Alliance and finished 4th overall, picking up recognition from the judging panel for our engineering portfolio and design process. A first-season team, learning fast.',
  },
  {
    code: 'NWS-03',
    date: 'Nov 2025',
    tag: 'Competition',
    title: "Off-season scrimmage at Gordon's School",
    body:
      "Our first competitive outing of the season. Drivers got match reps in, the autonomous routines were stress-tested in a live setting, and we left with a clear punch-list of what to refine before the qualifier.",
  },
  {
    code: 'NWS-02',
    date: 'Oct 2025',
    tag: 'Build',
    title: 'Cascade slide assembly complete',
    body:
      'Two-stage cascade linear slides assembled and dry-cycled. Encoder ticks within ±3 of setpoint at full extension. String-driven design held under load — onto programming for the lift sequencing.',
  },
  {
    code: 'NWS-01',
    date: 'Sept 2025',
    tag: 'CAD',
    title: 'CAD revision 0.40 published',
    body:
      'Chassis and intake geometry locked in Shapr3D. Mounting plates routed for the control hub and expansion hub. CAD revision history is kept rather than overwritten — each iteration teaches the next.',
  },
];

const TAG_COLOR = {
  Competition: 'border-[var(--accent)] text-[var(--accent-bright)]',
  Build: 'border-[var(--success)] text-[var(--success)]',
  CAD: 'border-[var(--warn)] text-[var(--warn)]',
};

export default function NewsPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 md:px-10 py-16 md:py-24">
      <SectionHeader
        coord="NWS · CHANGELOG"
        title="News"
        sub="A running log of the season — competitions, build milestones, and the occasional setback worth documenting."
      />
      <div className="flex flex-col">
        {ITEMS.map((n, i) => (
          <article
            key={n.code}
            className="border-l-2 border-[var(--border-strong)] hover:border-[var(--accent)] transition-colors pl-6 md:pl-8 pb-10 relative"
          >
            <span className="absolute -left-[7px] top-1 w-3 h-3 bg-[var(--bg)] border-2 border-[var(--accent)]" />
            <div className="flex items-center gap-3 mb-3 flex-wrap">
              <span className="coord">{n.code}</span>
              <span
                className={`mono text-[9px] uppercase tracking-[0.18em] px-2 py-0.5 border ${TAG_COLOR[n.tag] || 'border-[var(--border-strong)] text-steel'}`}
              >
                {n.tag}
              </span>
              <span className="mono text-[10px] uppercase tracking-[0.18em] text-graphite">
                {n.date}
              </span>
            </div>
            <h3 className="text-titanium text-xl md:text-2xl font-semibold mb-3">
              {n.title}
            </h3>
            <p className="text-steel leading-relaxed max-w-3xl">{n.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
