export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] mt-16">
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="mono text-[12px] uppercase tracking-[0.18em] text-titanium">
            Ibstock Robotics
          </span>
          <span className="mono text-[10px] uppercase tracking-[0.18em] text-steel">
            FTC · Ibstock Place School
          </span>
        </div>
        <div className="mono text-[10px] uppercase tracking-[0.18em] text-graphite flex items-center gap-4">
          <span>© {new Date().getFullYear()}</span>
          <span className="hidden md:inline">·</span>
          <span>Built for the season</span>
        </div>
      </div>
    </footer>
  );
}
