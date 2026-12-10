import type { Metadata } from 'next';
import Link from 'next/link';
import { getActiveLearnerForCurrentCaregiver } from '@/lib/auth/session';
import { listLearnersForCaregiver, listProgressForLearner } from '@/lib/database/repositories';
import { getActivityById, getLearningAreaInfo, getStartScreenLabel } from '@/content';
import { LearnerAvatar } from '@/components/illustrations/Avatars';
import { LaunchChildModeButton } from '@/components/forms/LaunchChildModeButton';
import { PlusIcon, SettingsIcon } from '@/components/illustrations/BrandIcons';

export const metadata: Metadata = {
  title: 'Caregiver Dashboard',
};

export default async function CaregiverDashboardPage() {
  const { caregiver, learner: activeLearner } = await getActiveLearnerForCurrentCaregiver();
  if (!caregiver) return null;

  const learners = await listLearnersForCaregiver(caregiver.id);
  const recentProgress = activeLearner
    ? ((await listProgressForLearner(caregiver.id, activeLearner.id)) ?? []).slice(0, 6)
    : [];

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-[var(--pipkin-ink)]">Caregiver dashboard</h1>
          <p className="text-base text-[var(--pipkin-muted-ink)]">
            Manage learner preferences, open child mode, and see activities explored.
          </p>
        </div>
        <Link href="/caregiver/learners/new" className="pipkin-btn pipkin-btn-secondary">
          <PlusIcon size={18} />
          <span>Add learner profile</span>
        </Link>
      </header>

      {learners.length === 0 ? (
        <section className="pipkin-card p-8 max-w-2xl space-y-4">
          <h2 className="text-2xl font-bold text-[var(--pipkin-ink)]">
            Who is learning with Pipkin today?
          </h2>
          <p className="text-base text-[var(--pipkin-muted-ink)]">
            Start by entering your child&apos;s name or nickname, then choose only the activities
            and starting screen that fit them — such as speaking tiles only or specific learning
            areas.
          </p>
          <div className="pt-1">
            <Link href="/caregiver/learners/new" className="pipkin-btn pipkin-btn-primary">
              Set up child profile
            </Link>
          </div>
        </section>
      ) : (
        <>
          {/* Learner Profile Selector */}
          <section aria-labelledby="profiles-heading" className="space-y-4">
            <h2 id="profiles-heading" className="text-xl font-bold text-[var(--pipkin-ink)]">
              Learner profiles
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {learners.map((profile) => {
                const isActive = activeLearner?.id === profile.id;
                return (
                  <article
                    key={profile.id}
                    className={`pipkin-card p-5 space-y-4 ${
                      isActive ? 'border-2 border-[var(--pipkin-forest)]' : ''
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <LearnerAvatar avatarKey={profile.avatarKey} size={60} />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-xl font-bold text-[var(--pipkin-ink)] break-words">
                            {profile.displayName}
                          </h3>
                          {isActive && (
                            <span className="rounded-[6px] bg-[var(--pipkin-sage)] px-2 py-0.5 text-xs font-bold text-[var(--pipkin-forest)]">
                              Active in child mode
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-[var(--pipkin-muted-ink)]">
                          Starts on: {getStartScreenLabel(profile.preferences.startScreen)}
                          {profile.preferences.focusedStartOnly &&
                          profile.preferences.startScreen !== 'home'
                            ? ' (focused mode)'
                            : ''}
                        </p>
                        <p className="text-xs text-[var(--pipkin-muted-ink)]">
                          Text: {profile.preferences.textSize} · Audio:{' '}
                          {profile.preferences.audioPreference} · View:{' '}
                          {profile.preferences.visualPresentation}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      <LaunchChildModeButton
                        learnerId={profile.id}
                        learnerName={profile.displayName}
                        variant="primary"
                      />
                      <Link
                        href={`/caregiver/learners/${profile.id}/settings`}
                        className="pipkin-btn pipkin-btn-secondary text-sm"
                      >
                        <SettingsIcon size={18} />
                        <span>Preferences</span>
                      </Link>
                      <Link
                        href={`/caregiver/learners/${profile.id}/progress`}
                        className="pipkin-btn pipkin-btn-secondary text-sm"
                      >
                        Activities explored
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Calm Recent Activities Explored */}
          {activeLearner && (
            <section aria-labelledby="recent-heading" className="pipkin-card p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 id="recent-heading" className="text-xl font-bold text-[var(--pipkin-ink)]">
                    Activities explored by {activeLearner.displayName}
                  </h2>
                  <p className="text-sm text-[var(--pipkin-muted-ink)]">
                    A simple record of what has been opened or visited — never a score or test.
                  </p>
                </div>
                <Link
                  href={`/caregiver/learners/${activeLearner.id}/progress`}
                  className="pipkin-btn pipkin-btn-secondary text-sm"
                >
                  View full history &amp; notes
                </Link>
              </div>

              {recentProgress.length === 0 ? (
                <div className="rounded-[12px] bg-[var(--pipkin-page)] p-5 space-y-2">
                  <p className="text-sm font-bold text-[var(--pipkin-ink)]">
                    No activities explored yet.
                  </p>
                  <p className="text-sm text-[var(--pipkin-muted-ink)]">
                    When {activeLearner.displayName} opens an activity, routine, story, or board in
                    child mode, it will appear here with the date.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[var(--pipkin-border)]">
                  {recentProgress.map((item) => {
                    const activity = getActivityById(item.activityId);
                    const area = getLearningAreaInfo(item.learningArea);
                    const title =
                      activity?.title ??
                      (item.activityId === 'communication-board'
                        ? 'Communication Board'
                        : item.activityId === 'feelings-board'
                          ? 'Feelings Board'
                          : item.activityId);
                    return (
                      <li
                        key={item.id}
                        className="flex flex-wrap items-center justify-between gap-2 py-3.5"
                      >
                        <div>
                          <p className="font-bold text-[var(--pipkin-ink)]">{title}</p>
                          <p className="text-xs text-[var(--pipkin-muted-ink)]">{area.title}</p>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <span className="rounded-[8px] bg-[var(--pipkin-sage)] px-2.5 py-1 text-xs font-bold capitalize text-[var(--pipkin-forest)]">
                            {item.status}
                          </span>
                          <time
                            dateTime={item.lastActivityAt}
                            className="text-xs text-[var(--pipkin-muted-ink)]"
                          >
                            {new Date(item.lastActivityAt).toLocaleDateString('en-US', {
                              dateStyle: 'medium',
                            })}
                          </time>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          )}
        </>
      )}
    </div>
  );
}
