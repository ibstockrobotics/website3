import SectionHeader from '@/components/SectionHeader';

const DISCIPLINES = [
  {
    code: 'D-01',
    title: 'CAD Design',
    body:
      'Robot geometry, mounting plates, brackets and gearbox layouts modelled in Shapr3D. Every part documented before it is cut.',
  },
  {
    code: 'D-02',
    title: 'Manufacturing',
    body:
      'In-house machining, 3D printing and rapid prototyping. Aluminium extrusion, PLA / PETG, and laser-cut acrylic where it earns its place.',
  },
  {
    code: 'D-03',
    title: 'Electronics',
    body:
      'REV Control Hub and Expansion Hub. Motor controllers, sensors and wiring laid out for service access and labelled at both ends.',
  },
  {
    code: 'D-04',
    title: 'Programming',
    body:
      'Java with the FTC SDK. Autonomous routines, tele-op control mappings, PID tuning, and a basic OpenCV vision pipeline.',
  },
  {
    code: 'D-05',
    title: 'Competition',
    body:
      'First Tech Challenge events. League meets, scrimmages and the regional qualifier — judged on robot performance and engineering portfolio.',
  },
  {
    code: 'D-06',
    title: 'Outreach',
    body:
      'Building a profile inside the school and with local sponsors. Social media presence and plans for primary-school demos this season.',
  },
];

export default function WhatWeDoSection() {
  return (
    <section className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-24">
      <SectionHeader
        coord="SYS · 02 / WHAT WE DO"
        title="Six disciplines, one robot"
        sub="A First Tech Challenge team is part engineering firm, part start-up. Every member rotates through the work that holds the robot together."
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--border)] border border-[var(--border)]">
        {DISCIPLINES.map((d) => (
          <div
            key={d.code}
            className="bg-obsidian-elev p-6 hover:bg-[var(--bg-card)] transition-colors group"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="coord">{d.code}</span>
              <span className="w-6 h-px bg-[var(--accent)] group-hover:w-10 transition-all" />
            </div>
            <h3 className="text-titanium text-xl font-semibold mb-2">{d.title}</h3>
            <p className="text-steel text-sm leading-relaxed">{d.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
