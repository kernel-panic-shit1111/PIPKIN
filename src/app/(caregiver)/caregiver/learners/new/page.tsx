import type { Metadata } from 'next';
import Link from 'next/link';
import { BackIcon } from '@/components/illustrations/BrandIcons';
import { LearnerProfileForm } from '@/components/forms/LearnerProfileForm';

export const metadata: Metadata = {
  title: 'Create Learner Profile',
};

export default function NewLearnerPage() {
  return (
    <div className="space-y-6">
      <div>
        <Link href="/caregiver/learners" className="pipkin-btn pipkin-btn-secondary text-sm">
          <BackIcon size={18} />
          <span>Back to learners</span>
        </Link>
      </div>

      <header className="space-y-1">
        <h1 className="text-3xl font-bold text-[var(--pipkin-ink)]">Set up a learner profile</h1>
        <p className="text-base text-[var(--pipkin-muted-ink)]">
          Start with your child&apos;s name, then pick only the activities and starting screen that
          fit them.
        </p>
      </header>

      <LearnerProfileForm mode="create" />
    </div>
  );
}
