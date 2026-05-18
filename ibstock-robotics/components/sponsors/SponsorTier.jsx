export default function SponsorTier({ tier, code, sponsors }) {
  return (
    <section className="card p-6 md:p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <span className="coord">{code}</span>
          <h3 className="text-titanium text-xl font-semibold">{tier}</h3>
        </div>
        <span className="mono text-[10px] uppercase tracking-[0.18em] text-graphite">
          tier · {sponsors.length}
        </span>
      </div>

      {sponsors.length === 0 ? (
        <div className="mono text-[11px] uppercase tracking-[0.18em] text-graphite border border-dashed border-[var(--border-strong)] py-10 text-center">
          — Awaiting partners · contact below —
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {sponsors.map((s) => (
            <a
              key={s.name}
              href={s.url || '#'}
              target={s.url ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="border border-[var(--border)] bg-obsidian-elev p-4 flex flex-col items-center gap-3 hover:border-[var(--accent)] transition-colors"
            >
              <div
                className="w-full h-20 grid place-items-center"
                style={{ background: s.logoBg || 'transparent' }}
              >
                <span className="mono font-bold text-titanium text-sm text-center">
                  {s.display || s.name}
                </span>
              </div>
              <span className="mono text-[10px] uppercase tracking-[0.18em] text-steel">
                {s.name}
              </span>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
