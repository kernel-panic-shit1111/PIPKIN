'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export function QuickDemoButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleOpenDemo = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/auth/demo', { method: 'POST' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? 'Could not open preview account.');
        setLoading(false);
        return;
      }
      router.push(data.hasLearners ? '/caregiver' : '/caregiver/learners/new');
      router.refresh();
    } catch {
      setError('Network error while opening preview. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={handleOpenDemo}
        disabled={loading}
        className="pipkin-btn pipkin-btn-secondary"
      >
        {loading ? 'Opening local preview...' : 'Try local preview account'}
      </button>
      {error && (
        <p role="alert" className="text-xs font-bold text-[var(--pipkin-danger)]">
          {error}
        </p>
      )}
    </div>
  );
}
