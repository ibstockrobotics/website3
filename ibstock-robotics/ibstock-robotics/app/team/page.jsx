import TeamMemberCard from '@/components/team/TeamMemberCard';
import SectionHeader from '@/components/SectionHeader';

const GROUPS = [
  {
    code: 'MECH',
    label: 'Mechanical',
    body:
      'Owns the physical build. CAD, machining, 3D printing, assembly, and the fit-and-finish that keeps everything aligned through a match.',
    members: ['Alex', 'Ele', 'Reuben', 'Deniz'],
  },
  {
    code: 'PROG',
    label: 'Programming',
    body:
      'Writes the robot’s code. Tele-op control mappings, autonomous routines, sensor integration, and the vision pipeline.',
    members: ['Jensen', 'Gus', 'Ben'],
  },
  {
    code: 'OUT',
    label: 'Outreach',
    body:
      'Builds the team’s profile inside the school and in the wider community. Social media, sponsor relations, and primary-school demos planned for this term.',
    members: ['Peace'],
  },
  {
    code: 'OPS',
    label: 'Operations',
    body:
      'Coordinates build sessions, the engineering portfolio and competition logistics. Keeps the team running between meetings.',
    members: ['Miss Cartwright'],
  },
];

export default function TeamPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
      <SectionHeader
        coord="TEAM · ROSTER"
        title="The Team"
        sub="Ten students, four disciplines, one robot. We rotate across teams as the build calls for it."
      />

      <div className="flex flex-col gap-10">
        {GROUPS.map((g) => (
          <section key={g.code}>
            <div className="flex items-baseline justify-between mb-2">
              <div className="flex items-center gap-3">
                <span className="coord">{g.code}</span>
                <h2 className="text-titanium text-xl font-semibold">{g.label}</h2>
              </div>
              <span className="mono text-[10px] uppercase tracking-[0.18em] text-graphite">
                {g.members.length} {g.members.length === 1 ? 'member' : 'members'}
              </span>
            </div>
            <p className="text-steel text-sm leading-relaxed max-w-3xl mb-5">
              {g.body}
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {g.members.map((m) => (
                <TeamMemberCard key={m} name={m} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
