import React from 'react';
import type { Metadata } from 'next';
import { getActiveLearnerForCurrentCaregiver } from '@/lib/auth/session';
import { LearnerProvider } from '@/components/accessibility/LearnerContext';
import { ChildHeader } from '@/components/layout/ChildHeader';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function ChildLayout({ children }: { children: React.ReactNode }) {
  const { caregiver, learner } = await getActiveLearnerForCurrentCaregiver();

  return (
    <LearnerProvider learner={learner} isSignedIn={Boolean(caregiver)}>
      <ChildHeader />
      <main id="main-content" className="flex-1 mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-8">
        {children}
      </main>
    </LearnerProvider>
  );
}
