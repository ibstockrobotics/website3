import SectionHeader from '@/components/SectionHeader';

const PILLARS = [
  {
    num: '01',
    title: 'Engineering, not assembly',
    body:
      'We design every part with a reason. CAD first, machined or printed second, fitted third. No mystery bolts.',
  },
  {
    num: '02',
    title: 'Document or it did not happen',
    body:
      'Every iteration goes into the engineering portfolio. Failures are written up as carefully as wins — they teach more.',
  },
  {
    num: '03',
    title: 'A first season, taken seriously',
    body:
      'Ibstock Robotics is a new team. We are competing this year to learn the game; next year we are competing to win it.',
  },
  {
    num: '04',
    title: 'Outreach in the open',
    body:
      'School-wide visibility this season, with primary-school demos planned. The team grows when more people see it.',
  },
];

export default function AboutSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-24">
      <SectionHeader
        coord="SYS · 04 / OPERATING PRINCIPLES"
        title="How we work"
        sub="A short list. Stuck to the wall in the build space. Reviewed at the end of every term."
      />
      <div className="grid md:grid-cols-2 gap-6">
        {PILLARS.map((p) => (
          <div key={p.num} className="card p-7 relative tick-corners">
            <span className="mono text-[60px] leading-none text-[var(--border-strong)] absolute top-4 right-5 select-none">
              {p.num}
            </span>
            <h3 className="text-titanium text-xl font-semibold mb-3 max-w-[78%]">
              {p.title}
            </h3>
            <p className="text-steel text-sm leading-relaxed">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
