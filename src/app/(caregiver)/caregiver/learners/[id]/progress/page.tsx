import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCurrentCaregiver } from '@/lib/auth/session';
import {
  getLearnerForCaregiver,
  listNotesForLearner,
  listProgressForLearner,
} from '@/lib/database/repositories';
import { getActivityById, getLearningAreaInfo } from '@/content';
import { BackIcon, SettingsIcon } from '@/components/illustrations/BrandIcons';
import { LearnerAvatar } from '@/components/illustrations/Avatars';
import { CaregiverNotesPanel } from '@/components/forms/CaregiverNotesPanel';
import { DeleteLearnerButton } from '@/components/forms/DeleteLearnerButton';

export const metadata: Metadata = {
  title: 'Activities Explored',
};

export default async function LearnerProgressPage({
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

  const progress = (await listProgressForLearner(caregiver.id, learner.id)) ?? [];
  const notes = (await listNotesForLearner(caregiver.id, learner.id)) ?? [];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/caregiver" className="pipkin-btn pipkin-btn-secondary text-sm">
          <BackIcon size={18} />
          <span>Back to dashboard</span>
        </Link>
        <Link
          href={`/caregiver/learners/${learner.id}/settings`}
          className="pipkin-btn pipkin-btn-secondary text-sm"
        >
          <SettingsIcon size={18} />
          <span>Edit preferences</span>
        </Link>
      </div>

      <header className="flex items-center gap-4">
        <LearnerAvatar avatarKey={learner.avatarKey} size={60} />
        <div>
          <h1 className="text-3xl font-bold text-[var(--pipkin-ink)]">
            Activities explored by {learner.displayName}
          </h1>
          <p className="text-base text-[var(--pipkin-muted-ink)]">
            A calm log of visited activities. Pipkin does not score, rank, or grade children.
          </p>
        </div>
      </header>

      <section aria-labelledby="history-heading" className="pipkin-card p-6 space-y-4">
        <h2 id="history-heading" className="text-xl font-bold text-[var(--pipkin-ink)]">
          Activity history
        </h2>

        {progress.length === 0 ? (
          <div className="rounded-[12px] bg-[var(--pipkin-page)] p-5 space-y-2">
            <p className="font-bold text-[var(--pipkin-ink)]">No activities explored yet</p>
            <p className="text-sm text-[var(--pipkin-muted-ink)]">
              Once {learner.displayName} explores an activity, routine, story, or board in child
              mode, it will be listed here with the date.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[var(--pipkin-border)] text-xs font-bold text-[var(--pipkin-muted-ink)]">
                  <th className="py-2.5 pr-4">Activity</th>
                  <th className="py-2.5 pr-4">Learning area</th>
                  <th className="py-2.5 pr-4">Status</th>
                  <th className="py-2.5">Last explored</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--pipkin-border)] text-sm">
                {progress.map((record) => {
                  const activity = getActivityById(record.activityId);
                  const area = getLearningAreaInfo(record.learningArea);
                  const title =
                    activity?.title ??
                    (record.activityId === 'communication-board'
                      ? 'Communication Board'
                      : record.activityId === 'feelings-board'
                        ? 'Feelings Board'
                        : record.activityId);
                  return (
                    <tr key={record.id}>
                      <td className="py-3.5 pr-4 font-bold text-[var(--pipkin-ink)]">{title}</td>
                      <td className="py-3.5 pr-4 text-[var(--pipkin-muted-ink)]">{area.title}</td>
                      <td className="py-3.5 pr-4">
                        <span className="inline-block rounded-[8px] bg-[var(--pipkin-sage)] px-2.5 py-0.5 text-xs font-bold capitalize text-[var(--pipkin-forest)]">
                          {record.status}
                        </span>
                      </td>
                      <td className="py-3.5 text-[var(--pipkin-muted-ink)]">
                        {new Date(record.lastActivityAt).toLocaleDateString('en-US', {
                          dateStyle: 'medium',
                        })}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <CaregiverNotesPanel learnerId={learner.id} initialNotes={notes} />

      <section aria-labelledby="delete-from-progress" className="pipkin-card p-6 space-y-3">
        <h2 id="delete-from-progress" className="text-lg font-bold text-[var(--pipkin-ink)]">
          Delete profile and history
        </h2>
        <p className="text-sm text-[var(--pipkin-muted-ink)]">
          Removing {learner.displayName}&apos;s profile deletes all activity records and private
          notes permanently.
        </p>
        <DeleteLearnerButton learnerId={learner.id} learnerName={learner.displayName} />
      </section>
    </div>
  );
}
