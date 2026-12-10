'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export function SignInForm() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? 'Could not complete your request. Please check your details.');
        setSubmitting(false);
        return;
      }

      router.push(mode === 'register' ? '/caregiver/learners/new' : '/caregiver');
      router.refresh();
    } catch {
      setError('Could not reach the server. Your details were not sent. Please try again.');
      setSubmitting(false);
    }
  };

  const handleDemo = async () => {
    setError(null);
    setDemoLoading(true);
    try {
      const res = await fetch('/api/auth/demo', { method: 'POST' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? 'Could not open preview account.');
        setDemoLoading(false);
        return;
      }
      router.push(data.hasLearners ? '/caregiver' : '/caregiver/learners/new');
      router.refresh();
    } catch {
      setError('Network error while opening preview. Please try again.');
      setDemoLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="pipkin-card p-6 sm:p-8 space-y-6">
        <div
          role="tablist"
          aria-label="Account mode"
          className="grid grid-cols-2 gap-2 rounded-[12px] bg-[var(--pipkin-page)] p-1.5 border border-[var(--pipkin-border)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'login'}
            onClick={() => {
              setMode('login');
              setError(null);
            }}
            className={`min-h-[44px] rounded-[9px] font-bold text-sm cursor-pointer transition-colors ${
              mode === 'login'
                ? 'bg-[var(--pipkin-forest)] text-white'
                : 'text-[var(--pipkin-ink)] hover:bg-[var(--pipkin-sage)]'
            }`}
          >
            Sign in
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'register'}
            onClick={() => {
              setMode('register');
              setError(null);
            }}
            className={`min-h-[44px] rounded-[9px] font-bold text-sm cursor-pointer transition-colors ${
              mode === 'register'
                ? 'bg-[var(--pipkin-forest)] text-white'
                : 'text-[var(--pipkin-ink)] hover:bg-[var(--pipkin-sage)]'
            }`}
          >
            Create account
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="space-y-1.5">
            <label htmlFor="caregiver-email" className="block text-sm font-bold text-[var(--pipkin-ink)]">
              Caregiver email
            </label>
            <input
              id="caregiver-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="pipkin-input"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="caregiver-password" className="block text-sm font-bold text-[var(--pipkin-ink)]">
              Password
            </label>
            <input
              id="caregiver-password"
              name="password"
              type="password"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={mode === 'register' ? 'At least 8 characters' : 'Enter your password'}
              className="pipkin-input"
            />
            {mode === 'register' && (
              <p className="text-xs text-[var(--pipkin-muted-ink)]">
                Use at least 8 characters. This account is for the parent, guardian, or educator.
              </p>
            )}
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-[10px] border border-[var(--pipkin-danger)] bg-[var(--pipkin-danger-soft)] p-3.5 text-sm font-bold text-[var(--pipkin-danger)]"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="pipkin-btn pipkin-btn-primary w-full"
          >
            {submitting
              ? mode === 'login'
                ? 'Signing in...'
                : 'Creating account...'
              : mode === 'login'
                ? 'Sign in to caregiver area'
                : 'Create caregiver account'}
          </button>
        </form>
      </div>

      <div className="rounded-[16px] border border-[var(--pipkin-border)] bg-[var(--pipkin-sage)] p-5 space-y-3">
        <div className="space-y-1">
          <h2 className="text-base font-bold text-[var(--pipkin-ink)]">
            Local development preview account
          </h2>
          <p className="text-sm text-[var(--pipkin-ink)]">
            Want to explore right away? Open a local preview caregiver account and set up your
            child&apos;s name and activities yourself.
          </p>
        </div>
        <button
          type="button"
          onClick={handleDemo}
          disabled={demoLoading}
          className="pipkin-btn pipkin-btn-secondary w-full sm:w-auto"
        >
          {demoLoading ? 'Opening preview...' : 'Open local preview account'}
        </button>
      </div>
    </div>
  );
}
