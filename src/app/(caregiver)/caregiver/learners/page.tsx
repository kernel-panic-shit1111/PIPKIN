import type { Metadata } from 'next';
import Link from 'next/link';
import { getCurrentCaregiver } from '@/lib/auth/session';
import { listLearnersForCaregiver } from '@/lib/database/repositories';
import { getStartScreenLabel } from '@/content';
import { LearnerAvatar } from '@/components/illustrations/Avatars';
import { LaunchChildModeButton } from '@/components/forms/LaunchChildModeButton';
import { PlusIcon, SettingsIcon } from '@/components/illustrations/BrandIcons';

export const metadata: Metadata = {
  title: 'Learner Profiles',
};

export default async function CaregiverLearnersPage() {
  const caregiver = await getCurrentCaregiver();
  if (!caregiver) return null;

  const learners = await listLearnersForCaregiver(caregiver.id);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-[var(--pipkin-ink)]">Learner profiles</h1>
          <p className="text-base text-[var(--pipkin-muted-ink)]">
            Each learner profile keeps its own sensory preferences, enabled areas, and activity
            history.
          </p>
        </div>
        <Link href="/caregiver/learners/new" className="pipkin-btn pipkin-btn-primary">
          <PlusIcon size={18} />
          <span>New learner profile</span>
        </Link>
      </header>

      {learners.length === 0 ? (
        <div className="pipkin-card p-8 text-center space-y-4">
          <p className="text-lg font-bold text-[var(--pipkin-ink)]">No learner profiles yet</p>
          <p className="text-sm text-[var(--pipkin-muted-ink)]">
            Create a profile using a nickname or first name to customize child mode.
          </p>
          <div>
            <Link href="/caregiver/learners/new" className="pipkin-btn pipkin-btn-primary">
              Create your first profile
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {learners.map((learner) => (
            <article
              key={learner.id}
              className="pipkin-card p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-4 min-w-0">
                <LearnerAvatar avatarKey={learner.avatarKey} size={56} className="shrink-0" />
                <div className="min-w-0">
                  <h2 className="text-xl font-bold text-[var(--pipkin-ink)] break-words">
                    {learner.displayName}
                  </h2>
                  <p className="text-sm text-[var(--pipkin-muted-ink)]">
                    Starts on: {getStartScreenLabel(learner.preferences.startScreen)}
                    {learner.preferences.focusedStartOnly &&
                    learner.preferences.startScreen !== 'home'
                      ? ' (focused mode)'
                      : ''}{' '}
                    · Text: {learner.preferences.textSize}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <LaunchChildModeButton
                  learnerId={learner.id}
                  learnerName={learner.displayName}
                  variant="primary"
                />
                <Link
                  href={`/caregiver/learners/${learner.id}/settings`}
                  className="pipkin-btn pipkin-btn-secondary text-sm"
                >
                  <SettingsIcon size={18} />
                  <span>Settings</span>
                </Link>
                <Link
                  href={`/caregiver/learners/${learner.id}/progress`}
                  className="pipkin-btn pipkin-btn-secondary text-sm"
                >
                  History
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
