export default function SectionHeader({ coord, title, sub }) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        <span className="coord">{coord}</span>
        <span className="flex-1 h-px bg-[var(--border)]" />
      </div>
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-titanium">
        {title}
      </h2>
      {sub && <p className="text-steel mt-2 max-w-2xl">{sub}</p>}
    </div>
  );
}
