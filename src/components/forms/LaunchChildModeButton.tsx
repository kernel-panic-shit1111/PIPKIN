'use client';

import React, { useState } from 'react';
import { getStartScreenHref } from '@/content';
import type { StartScreenPreference } from '@/types';

export function LaunchChildModeButton({
  learnerId,
  learnerName,
  variant = 'primary',
}: {
  learnerId: string;
  learnerName: string;
  variant?: 'primary' | 'secondary';
}) {
  const [loading, setLoading] = useState(false);

  const handleLaunch = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/learners/${learnerId}/select`, { method: 'POST' });
      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        const startScreen: StartScreenPreference =
          data?.activeLearner?.preferences?.startScreen ?? 'home';
        window.location.assign(getStartScreenHref(startScreen));
      } else {
        setLoading(false);
      }
    } catch {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleLaunch}
      disabled={loading}
      className={`pipkin-btn ${variant === 'primary' ? 'pipkin-btn-primary' : 'pipkin-btn-secondary'}`}
    >
      {loading ? 'Opening...' : `Enter child mode as ${learnerName}`}
    </button>
  );
}
