import HeroSection from '@/components/home/HeroSection';
import WhatWeDoSection from '@/components/home/WhatWeDoSection';
import BuildStatusSection from '@/components/home/BuildStatusSection';
import AboutSection from '@/components/home/AboutSection';
import HighlightsSection from '@/components/home/HighlightsSection';
import TerminalLog from '@/components/home/TerminalLog';
import SystemStatus from '@/components/home/SystemStatus';
import SectionHeader from '@/components/SectionHeader';

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* Interactive: terminal + system status */}
      <section className="max-w-6xl mx-auto px-6 md:px-10 py-20 md:py-24">
        <SectionHeader
          coord="SYS · 01 / LIVE TELEMETRY"
          title="Mission control"
          sub="A small slice of the diagnostics we run during a build session. Click any subsystem for details."
        />
        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <TerminalLog />
          <div className="border border-[var(--border)] bg-[var(--bg-card)] p-5 flex flex-col">
            <div className="mono text-[10px] uppercase tracking-[0.2em] text-steel mb-3">
              Telemetry summary
            </div>
            <div className="grid grid-cols-2 gap-3 flex-1">
              {[
                ['Loop rate', '50 Hz'],
                ['IMU drift', '0.04°/s'],
                ['Drive temp', '34°C'],
                ['Pack voltage', '12.4 V'],
                ['CPU load', '38%'],
                ['Field link', 'STRONG'],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="border border-[var(--border)] p-3 bg-obsidian-elev"
                >
                  <div className="mono text-[9px] uppercase tracking-[0.18em] text-graphite">
                    {k}
                  </div>
                  <div className="mono text-titanium text-base mt-1">{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <SystemStatus />
      </section>

      <WhatWeDoSection />
      <BuildStatusSection />
      <AboutSection />
      <HighlightsSection />
    </>
  );
}
