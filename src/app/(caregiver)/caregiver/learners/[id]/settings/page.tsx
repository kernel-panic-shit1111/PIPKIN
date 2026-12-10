import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCurrentCaregiver } from '@/lib/auth/session';
import { getLearnerForCaregiver } from '@/lib/database/repositories';
import { BackIcon } from '@/components/illustrations/BrandIcons';
import { LearnerProfileForm } from '@/components/forms/LearnerProfileForm';
import { DeleteLearnerButton } from '@/components/forms/DeleteLearnerButton';
import { LaunchChildModeButton } from '@/components/forms/LaunchChildModeButton';

export const metadata: Metadata = {
  title: 'Learner Preferences',
};

export default async function LearnerSettingsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const caregiver = await getCurrentCaregiver();
  if (!caregiver) return null;

  const { id } = await params;
  const learner = await getLearnerForCaregiver(caregiver.id, id);
  if (!learner) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/caregiver" className="pipkin-btn pipkin-btn-secondary text-sm">
          <BackIcon size={18} />
          <span>Back to dashboard</span>
        </Link>
        <LaunchChildModeButton
          learnerId={learner.id}
          learnerName={learner.displayName}
          variant="primary"
        />
      </div>

      <header className="space-y-1">
        <h1 className="text-3xl font-bold text-[var(--pipkin-ink)]">
          Preferences for {learner.displayName}
        </h1>
        <p className="text-base text-[var(--pipkin-muted-ink)]">
          Adjust text size, audio, motion, visual contrast, enabled areas, and communication board
          symbols.
        </p>
      </header>

      <LearnerProfileForm mode="edit" initialProfile={learner} />

      <section
        aria-labelledby="remove-profile-heading"
        className="pipkin-card p-6 space-y-3 border-[var(--pipkin-border-strong)]"
      >
        <h2 id="remove-profile-heading" className="text-lg font-bold text-[var(--pipkin-ink)]">
          Remove learner profile and data
        </h2>
        <p className="text-sm text-[var(--pipkin-muted-ink)]">
          You can permanently remove {learner.displayName}&apos;s profile along with all activity
          history and private notes whenever you wish.
        </p>
        <DeleteLearnerButton learnerId={learner.id} learnerName={learner.displayName} />
      </section>
    </div>
  );
}
