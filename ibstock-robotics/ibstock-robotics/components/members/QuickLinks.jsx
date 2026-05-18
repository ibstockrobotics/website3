import { LINK_GROUPS } from '@/lib/membersConfig';

export default function QuickLinks() {
  return (
    <div className="flex flex-col gap-6">
      {LINK_GROUPS.map((group) => (
        <section key={group.title} className="card">
          <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3">
            <div className="flex items-center gap-3">
              <span className="coord">{group.code}</span>
              <span className="mono text-[12px] uppercase tracking-[0.18em] text-titanium font-semibold">
                {group.title}
              </span>
            </div>
            <span className="mono text-[10px] text-graphite">
              {group.links.length}
            </span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--border)]">
            {group.links.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-obsidian-elev p-4 hover:bg-[var(--bg-card)] transition-colors group"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-titanium text-sm font-medium leading-snug">
                    {l.label}
                  </span>
                  <span className="text-[var(--accent-bright)] mono text-sm opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                    →
                  </span>
                </div>
                {l.note && (
                  <div className="mono text-[10px] uppercase tracking-[0.16em] text-graphite mt-2">
                    {l.note}
                  </div>
                )}
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
