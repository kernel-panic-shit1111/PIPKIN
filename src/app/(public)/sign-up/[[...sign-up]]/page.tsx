import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { SignUp } from '@clerk/nextjs';
import { getCurrentCaregiver } from '@/lib/auth/session';
import { isClerkConfigured, PIPKIN_CLERK_APPEARANCE } from '@/lib/auth/clerk-config';

export const metadata: Metadata = {
  title: 'Create Caregiver Account',
  description:
    'Create a private Pipkin caregiver account to set up a calm, personalized learning and communication space for your child.',
  alternates: { canonical: '/sign-up' },
};

export default async function SignUpPage() {
  const caregiver = await getCurrentCaregiver();
  if (caregiver) {
    redirect('/caregiver');
  }

  const clerkEnabled = isClerkConfigured();

  return (
    <div className="mx-auto max-w-md px-5 py-10 sm:py-14 space-y-6">
      <header className="space-y-2 text-center sm:text-left">
        <h1 className="text-3xl font-bold text-[var(--pipkin-ink)]">Create caregiver account</h1>
        <p className="text-base text-[var(--pipkin-muted-ink)]">
          Set up your private caregiver account, then choose your child&apos;s name and activities.
        </p>
      </header>

      {clerkEnabled ? (
        <div className="flex justify-center">
          <Suspense fallback={<p className="text-sm text-[var(--pipkin-muted-ink)]">Loading sign up...</p>}>
            <SignUp
              path="/sign-up"
              routing="path"
              signInUrl="/sign-in"
              fallbackRedirectUrl="/caregiver/learners/new"
              appearance={PIPKIN_CLERK_APPEARANCE}
            />
          </Suspense>
        </div>
      ) : (
        <div className="pipkin-card p-6 space-y-4">
          <p className="text-sm text-[var(--pipkin-ink)]">
            Clerk keys are not set in <code>.env.local</code> yet. You can create a local caregiver
            account on the sign-in page, or add your Clerk keys to activate Clerk sign-up.
          </p>
          <Link href="/sign-in" className="pipkin-btn pipkin-btn-primary">
            Go to sign in
          </Link>
        </div>
      )}
    </div>
  );
}
