'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { TrashIcon } from '@/components/illustrations/BrandIcons';

export function DeleteLearnerButton({
  learnerId,
  learnerName,
}: {
  learnerId: string;
  learnerName: string;
}) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    setDeleting(true);
    setError(null);
    try {
      const res = await fetch(`/api/learners/${learnerId}`, { method: 'DELETE' });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? 'Could not remove this profile. No data was deleted.');
        setDeleting(false);
        return;
      }
      router.push('/caregiver/learners');
      router.refresh();
    } catch {
      setError('Network error. The profile was not deleted. Please try again.');
      setDeleting(false);
    }
  };

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="pipkin-btn pipkin-btn-secondary text-[var(--pipkin-danger)] border-[var(--pipkin-danger)]"
      >
        <TrashIcon size={18} />
        <span>Remove {learnerName}&apos;s profile</span>
      </button>
    );
  }

  return (
    <div
      role="region"
      aria-label="Confirm profile removal"
      className="rounded-[14px] border-2 border-[var(--pipkin-danger)] bg-[var(--pipkin-danger-soft)] p-5 space-y-3"
    >
      <p className="text-sm font-bold text-[var(--pipkin-danger)]">
        Permanently remove {learnerName}&apos;s profile?
      </p>
      <p className="text-sm text-[var(--pipkin-ink)]">
        This deletes {learnerName}&apos;s profile, saved preferences, activity history, and private
        caregiver notes. This cannot be undone.
      </p>
      {error && (
        <p role="alert" className="text-sm font-bold text-[var(--pipkin-danger)]">
          {error}
        </p>
      )}
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleDelete}
          disabled={deleting}
          className="pipkin-btn pipkin-btn-danger"
        >
          {deleting ? 'Removing...' : 'Yes, permanently remove'}
        </button>
        <button
          type="button"
          onClick={() => {
            setConfirming(false);
            setError(null);
          }}
          disabled={deleting}
          className="pipkin-btn pipkin-btn-secondary"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
