'use client';

import { useEffect, useState } from 'react';
import PasswordGate from '@/components/members/PasswordGate';
import TaskBoard from '@/components/members/TaskBoard';
import InternalNotes from '@/components/members/InternalNotes';
import BuildChecklist from '@/components/members/BuildChecklist';
import QuickLinks from '@/components/members/QuickLinks';
import TeamContacts from '@/components/members/TeamContacts';
import SectionHeader from '@/components/SectionHeader';

const TABS = [
  { id: 'tasks', label: 'Task Board', code: 'T-01' },
  { id: 'notes', label: 'Notes & Checklist', code: 'T-02' },
  { id: 'links', label: 'Quick Links', code: 'T-03' },
  { id: 'contacts', label: 'Contacts', code: 'T-04' },
];

export default function MembersPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [tab, setTab] = useState('tasks');
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem('ibr-members-auth') === '1') setUnlocked(true);
    } catch (_) {}
    setChecked(true);
  }, []);

  if (!checked) return null;
  if (!unlocked) return <PasswordGate onUnlock={() => setUnlocked(true)} />;

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-12 md:py-16">
      <div className="flex items-center justify-between mb-3 flex-wrap gap-3">
        <SectionHeader
          coord="MBR · AUTHENTICATED ZONE"
          title="Members Portal"
        />
        <button
          onClick={() => {
            try {
              sessionStorage.removeItem('ibr-members-auth');
            } catch (_) {}
            setUnlocked(false);
          }}
          className="mono text-[10px] uppercase tracking-[0.18em] text-graphite hover:text-[var(--danger)] -mt-4"
        >
          🔒 Lock portal
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1 mb-8 bg-obsidian-elev border border-[var(--border)] p-1 w-fit">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`mono text-[11px] uppercase tracking-[0.12em] px-4 py-2.5 flex items-center gap-2 transition-colors ${
              tab === t.id
                ? 'bg-[var(--accent)] text-white'
                : 'text-steel hover:text-titanium'
            }`}
          >
            <span className="opacity-60">{t.code}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {tab === 'tasks' && <TaskBoard />}
      {tab === 'notes' && (
        <div className="grid lg:grid-cols-2 gap-6">
          <InternalNotes />
          <BuildChecklist />
        </div>
      )}
      {tab === 'links' && <QuickLinks />}
      {tab === 'contacts' && <TeamContacts />}
    </div>
  );
}
