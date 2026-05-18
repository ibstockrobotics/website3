import { TEAM_CONTACTS } from '@/lib/membersConfig';

export default function TeamContacts() {
  return (
    <div className="card">
      <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3">
        <span className="mono text-[11px] uppercase tracking-[0.18em] text-titanium font-semibold">
          Team Contacts
        </span>
        <span className="mono text-[10px] uppercase tracking-[0.18em] text-graphite">
          direct lines
        </span>
      </div>
      <div className="grid sm:grid-cols-2 gap-px bg-[var(--border)]">
        {TEAM_CONTACTS.map((c) => (
          <div key={c.email} className="bg-obsidian-elev p-5">
            <div className="coord mb-2">{c.role}</div>
            <div className="text-titanium font-semibold text-lg mb-1">
              {c.name}
            </div>
            <a
              href={`mailto:${c.email}`}
              className="mono text-[12px] text-[var(--accent-bright)] hover:underline break-all"
            >
              {c.email}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
