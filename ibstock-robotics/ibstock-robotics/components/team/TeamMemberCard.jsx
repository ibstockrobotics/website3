export default function TeamMemberCard({ name }) {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return (
    <div className="card p-5 flex items-center gap-4 hover:bg-[var(--bg-card)] transition-colors">
      <div className="w-12 h-12 grid place-items-center mono text-[var(--accent-bright)] font-bold text-sm border border-[var(--accent)]/40 bg-volt-blue-soft">
        {initials}
      </div>
      <div className="text-titanium font-semibold">{name}</div>
    </div>
  );
}
