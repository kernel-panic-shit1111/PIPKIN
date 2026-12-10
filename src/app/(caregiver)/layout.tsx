import React from 'react';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getActiveLearnerForCurrentCaregiver } from '@/lib/auth/session';
import { isClerkConfigured } from '@/lib/auth/clerk-config';
import { getStartScreenHref } from '@/content';
import { CaregiverHeader } from '@/components/layout/CaregiverHeader';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function CaregiverLayout({ children }: { children: React.ReactNode }) {
  const { caregiver, learner } = await getActiveLearnerForCurrentCaregiver();
  if (!caregiver) {
    redirect('/sign-in');
  }

  const childStartHref = learner ? getStartScreenHref(learner.preferences.startScreen) : '/learn';
  const clerkEnabled = isClerkConfigured();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--pipkin-page)]">
      <CaregiverHeader
        email={caregiver.email}
        childStartHref={childStartHref}
        clerkEnabled={clerkEnabled}
      />
      <main id="main-content" className="flex-1 mx-auto w-full max-w-5xl px-5 py-8 sm:px-8">
        {children}
      </main>
    </div>
  );
}
