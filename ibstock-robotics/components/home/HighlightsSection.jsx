import SectionHeader from '@/components/SectionHeader';

const HIGHLIGHTS = [
  {
    coord: 'EVT-01',
    date: 'Nov 2025',
    label: "Gordon's School Scrimmage",
    body:
      'First competitive run of the season. Off-season scrimmage at Gordon’s School — drivers got reps, software got logged.',
  },
  {
    coord: 'EVT-02',
    date: 'Dec 2025',
    label: 'Regional Qualifier · 4th',
    body:
      'Finished 4th overall as part of the Finalist Alliance. Strong showing for a first-season team and a clear list of what to fix.',
  },
  {
    coord: 'EVT-03',
    date: 'Ongoing',
    label: 'Engineering Portfolio',
    body:
      'Build season captured in CAD revisions, test logs, and weekly notes. The portfolio is judged alongside the robot itself.',
  },
];

export default function HighlightsSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-24">
      <SectionHeader
        coord="SYS · 05 / HIGHLIGHTS"
        title="The season so far"
        sub="First season, first miles on the clock. The reel below is short on purpose."
      />
      <div className="grid md:grid-cols-3 gap-6">
        {HIGHLIGHTS.map((h, i) => (
          <article
            key={h.coord}
            className="card relative overflow-hidden group"
          >
            {/* Decorative diagonal */}
            <div className="absolute -right-12 -top-12 w-32 h-32 border border-[var(--accent)]/30 rotate-45" />
            <div className="p-6 relative">
              <div className="flex items-center justify-between mb-4">
                <span className="coord">{h.coord}</span>
                <span className="mono text-[10px] uppercase tracking-[0.18em] text-graphite">
                  {h.date}
                </span>
              </div>
              <h3 className="text-titanium text-lg font-semibold mb-2">
                {h.label}
              </h3>
              <p className="text-steel text-sm leading-relaxed">{h.body}</p>
              <div className="mt-5 pt-4 border-t border-[var(--border)] mono text-[10px] uppercase tracking-[0.18em] text-graphite">
                /// log entry {String(i + 1).padStart(2, '0')}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
