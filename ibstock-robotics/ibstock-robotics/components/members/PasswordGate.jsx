'use client';

import { useState } from 'react';
import { MEMBERS_PASSWORD } from '@/lib/membersConfig';

export default function PasswordGate({ onUnlock }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (value === MEMBERS_PASSWORD) {
      try {
        sessionStorage.setItem('ibr-members-auth', '1');
      } catch (_) {}
      onUnlock();
    } else {
      setError(true);
      setShake(true);
      setTimeout(() => setShake(false), 400);
    }
  };

  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center px-6 py-16">
      <div
        className={`w-full max-w-md ${shake ? 'animate-[shake_0.4s]' : ''}`}
        style={{
          animationName: shake ? 'shake' : undefined,
        }}
      >
        <style>{`
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-6px); }
            50% { transform: translateX(6px); }
            75% { transform: translateX(-4px); }
          }
        `}</style>

        <div className="card p-8 relative">
          <div className="absolute top-0 left-0 right-0 h-1 bg-[var(--accent)]" />
          <div className="flex items-center justify-between mb-6">
            <span className="coord">SEC · LOCKED ZONE</span>
            <span className="mono text-[10px] uppercase tracking-[0.18em] text-graphite">
              members only
            </span>
          </div>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">🔒</span>
            <h1 className="text-titanium text-2xl font-semibold">
              Members Portal
            </h1>
          </div>
          <p className="text-steel text-sm leading-relaxed mb-6">
            This area is restricted to current Ibstock Robotics team members.
            Please enter the team passcode.
          </p>

          <form onSubmit={submit}>
            <label className="coord block mb-2">Passcode</label>
            <input
              type="password"
              value={value}
              autoFocus
              onChange={(e) => {
                setValue(e.target.value);
                setError(false);
              }}
              placeholder="••••••••"
              className="w-full bg-[var(--bg)] border border-[var(--border-strong)] focus:border-[var(--accent)] outline-none text-titanium mono text-base px-4 py-3 transition-colors"
            />
            {error && (
              <div className="mono text-[11px] uppercase tracking-[0.18em] text-[var(--danger)] mt-3">
                ✕ Incorrect passcode · access denied
              </div>
            )}
            <button type="submit" className="btn-primary w-full mt-5 justify-center">
              Authenticate →
            </button>
          </form>

          {/* Notice block */}
          <div className="mt-6 border border-[var(--warn)]/40 bg-[var(--warn)]/5 p-4">
            <div className="mono text-[9px] uppercase tracking-[0.22em] text-[var(--warn)] mb-2">
              /// NOTICE
            </div>
            <p className="mono text-[11px] leading-[1.6] text-steel">
              Unauthorised access attempts from rival robotics teams are
              prohibited. If you somehow bypass the password anyway, please at
              least leave documentation, commit messages, and a bug report
              before we patch it.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
