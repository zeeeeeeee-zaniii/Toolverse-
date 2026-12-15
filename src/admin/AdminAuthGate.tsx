import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, KeyRound, Lock, Moon, ShieldCheck, Sun } from 'lucide-react';
import type { AuthStatusResponse } from './types';
import { AdminRequestError, bootstrapPasscode, loginWithPasscode } from './apiClient';
import type { ThemeMode } from '../data/benchData';

interface AdminAuthGateProps {
  authStatus: AuthStatusResponse;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onAuthenticated: () => void;
}

export const AdminAuthGate: React.FC<AdminAuthGateProps> = ({
  authStatus,
  theme,
  onToggleTheme,
  onAuthenticated,
}) => {
  const isFirstRunSetup = authStatus.mode === 'first-run-open';
  const [passcode, setPasscode] = useState('');
  const [confirmCode, setConfirmCode] = useState('');
  const [showSecret, setShowSecret] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (isFirstRunSetup) {
      if (passcode.trim().length < authStatus.minimumSetupLength) {
        setError(
          `Use at least ${authStatus.minimumSetupLength} characters for your personal sign-in code.`,
        );
        return;
      }
      if (passcode !== confirmCode) {
        setError('Both sign-in code entries must match exactly.');
        return;
      }
    } else if (!passcode.trim()) {
      setError('Enter your sign-in code to unlock the workbench.');
      return;
    }

    setSubmitting(true);
    try {
      if (isFirstRunSetup) {
        await bootstrapPasscode(passcode);
      } else {
        await loginWithPasscode(passcode);
      }
      setPasscode('');
      setConfirmCode('');
      onAuthenticated();
    } catch (err) {
      if (err instanceof AdminRequestError) {
        setError(err.message);
      } else {
        setError('Sign-in could not be completed. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col justify-between px-4 py-6 sm:px-8"
      style={{ backgroundColor: 'var(--tv-ground)', color: 'var(--tv-ink)' }}
    >
      <header className="max-w-3xl w-full mx-auto flex items-center justify-between gap-3">
        <a
          href="/"
          className="tv-control inline-flex items-center gap-2 min-h-[44px] px-3.5 border text-xs font-medium"
          style={{
            backgroundColor: 'var(--tv-surface)',
            borderColor: 'var(--tv-hairline)',
            color: 'var(--tv-ink)',
          }}
        >
          <ArrowLeft className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} strokeWidth={1.5} />
          <span>Public ToolKoraHub</span>
        </a>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'light' ? 'Switch to After Hours dark palette' : 'Switch to Daylight Gallery light palette'}
          className="tv-control inline-flex items-center gap-2 min-h-[44px] px-3.5 border text-xs font-medium"
          style={{
            backgroundColor: 'var(--tv-surface)',
            borderColor: 'var(--tv-hairline)',
            color: 'var(--tv-ink)',
          }}
        >
          {theme === 'light' ? (
            <Moon className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} strokeWidth={1.5} />
          ) : (
            <Sun className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} strokeWidth={1.5} />
          )}
          <span>{theme === 'light' ? 'After Hours' : 'Daylight'}</span>
        </button>
      </header>

      <main className="max-w-lg w-full mx-auto my-8">
        <div className="tv-stage p-6 sm:p-10">
          <div className="flex items-center gap-2 mb-3">
            <ShieldCheck className="w-4 h-4" style={{ color: 'var(--tv-sage-ink)' }} strokeWidth={1.5} />
            <p className="tv-smallcaps text-xs m-0" style={{ color: 'var(--tv-gold-ink)' }}>
              ToolKoraHub Private Workbench · Zainab Fatima Only
            </p>
          </div>

          <h1 className="tv-display text-2xl sm:text-3xl mb-3" style={{ color: 'var(--tv-ink)' }}>
            {isFirstRunSetup ? 'Set your personal sign-in code' : 'Unlock the editorial workbench'}
          </h1>

          <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--tv-ink-muted)' }}>
            {isFirstRunSetup
              ? `No sign-in code is configured in your environment yet. Choose a private passphrase (at least ${authStatus.minimumSetupLength} characters) for this session—nothing is pre-set or stored on the public site.`
              : 'Enter the personal sign-in code you set for this workspace. Failed attempts are rate-limited automatically.'}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="owner-passcode"
                className="block text-xs font-medium mb-1.5"
                style={{ color: 'var(--tv-ink)' }}
              >
                {isFirstRunSetup ? 'New personal sign-in code' : 'Personal sign-in code'}
              </label>
              <div className="relative flex items-center">
                <span
                  className="absolute start-3.5 pointer-events-none"
                  style={{ color: 'var(--tv-gold-ink)' }}
                >
                  <KeyRound className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <input
                  id="owner-passcode"
                  name="passcode"
                  type={showSecret ? 'text' : 'password'}
                  autoComplete={isFirstRunSetup ? 'new-password' : 'current-password'}
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder={isFirstRunSetup ? 'Create your private passphrase' : 'Enter your sign-in code'}
                  className="tv-control w-full min-h-[46px] ps-10 pe-12 border text-sm"
                  style={{
                    backgroundColor: 'var(--tv-surface-lift)',
                    borderColor: 'var(--tv-hairline-strong)',
                    color: 'var(--tv-ink)',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowSecret((prev) => !prev)}
                  aria-label={showSecret ? 'Hide sign-in code' : 'Reveal sign-in code'}
                  className="absolute end-1 inline-flex items-center justify-center min-w-[40px] min-h-[40px]"
                  style={{ color: 'var(--tv-ink-muted)' }}
                >
                  {showSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {isFirstRunSetup && (
              <div>
                <label
                  htmlFor="owner-passcode-confirm"
                  className="block text-xs font-medium mb-1.5"
                  style={{ color: 'var(--tv-ink)' }}
                >
                  Confirm sign-in code
                </label>
                <input
                  id="owner-passcode-confirm"
                  name="confirmPasscode"
                  type={showSecret ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={confirmCode}
                  onChange={(e) => setConfirmCode(e.target.value)}
                  placeholder="Re-enter your passphrase"
                  className="tv-control w-full min-h-[46px] px-3.5 border text-sm"
                  style={{
                    backgroundColor: 'var(--tv-surface-lift)',
                    borderColor: 'var(--tv-hairline-strong)',
                    color: 'var(--tv-ink)',
                  }}
                />
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="tv-control px-3.5 py-2.5 border text-xs leading-relaxed"
                style={{
                  backgroundColor: 'var(--tv-alarm-surface)',
                  borderColor: 'var(--tv-alarm)',
                  color: 'var(--tv-alarm)',
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="tv-control w-full min-h-[46px] px-5 font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
              style={{
                backgroundColor: 'var(--tv-sage)',
                color: 'var(--tv-sage-contrast)',
              }}
            >
              <Lock className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              <span>
                {submitting
                  ? 'Verifying...'
                  : isFirstRunSetup
                    ? 'Save Code & Open Workbench'
                    : 'Unlock Workbench'}
              </span>
            </button>
          </form>
        </div>
      </main>

      <footer className="max-w-3xl w-full mx-auto text-center text-xs" style={{ color: 'var(--tv-ink-faint)' }}>
        Private editorial surface · Excluded from search indexing and public caches
      </footer>
    </div>
  );
};
