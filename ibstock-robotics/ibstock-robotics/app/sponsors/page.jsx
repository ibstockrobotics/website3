import SectionHeader from '@/components/SectionHeader';
import SponsorTier from '@/components/sponsors/SponsorTier';

const TIERS = [
  {
    code: 'TIER-01',
    tier: 'Platinum · Lead Partner',
    sponsors: [
      {
        name: 'Ibstock Place School',
        display: 'IBSTOCK PLACE SCHOOL',
        url: 'https://www.ibstockplaceschool.co.uk/',
        logoBg: '#ffffff',
      },
    ],
  },
  {
    code: 'TIER-02',
    tier: 'Gold · Build Partner',
    sponsors: [],
  },
  {
    code: 'TIER-03',
    tier: 'Silver · Component Partner',
    sponsors: [],
  },
  {
    code: 'TIER-04',
    tier: 'Bronze · Supporters',
    sponsors: [],
  },
];

export default function SponsorsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24">
      <SectionHeader
        coord="SPN · BILL OF MATERIALS"
        title="Sponsors"
        sub="Ibstock Robotics is funded by Ibstock Place School and supported by partners who back student engineering. Tiers are listed below — get in touch if you would like to support the team."
      />

      <div className="flex flex-col gap-6">
        {TIERS.map((t) => (
          <SponsorTier key={t.code} {...t} />
        ))}
      </div>

      {/* Sponsorship inquiry */}
      <div className="mt-12 border border-[var(--accent)]/40 bg-volt-blue-soft p-6 md:p-8">
        <div className="coord mb-2">CONTACT · SPONSORSHIP</div>
        <h3 className="text-titanium text-xl font-semibold mb-3">
          Interested in becoming a partner?
        </h3>
        <p className="text-steel text-sm leading-relaxed max-w-2xl mb-5">
          We are looking for sponsors across all tiers. In return, partners are
          named on the robot, in our engineering portfolio, and on team
          materials. Please get in touch via the contact details on our
          schools’ website.
        </p>
        <a
          href="https://www.ibstockplaceschool.co.uk/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          Contact via the school →
        </a>
      </div>
    </div>
  );
}
