import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { SignIn } from '@clerk/nextjs';
import { getCurrentCaregiver } from '@/lib/auth/session';
import { isClerkConfigured, PIPKIN_CLERK_APPEARANCE } from '@/lib/auth/clerk-config';
import { SignInForm } from '@/components/forms/SignInForm';

export const metadata: Metadata = {
  title: 'Caregiver Sign In',
  description:
    'Sign in to your Pipkin caregiver account to manage learner profiles, sensory preferences, speaking tiles, and activities.',
  alternates: { canonical: '/sign-in' },
};

export default async function SignInPage() {
  const caregiver = await getCurrentCaregiver();
  if (caregiver) {
    redirect('/caregiver');
  }

  const clerkEnabled = isClerkConfigured();

  return (
    <div className="mx-auto max-w-md px-5 py-10 sm:py-14 space-y-6">
      <header className="space-y-2 text-center sm:text-left">
        <h1 className="text-3xl font-bold text-[var(--pipkin-ink)]">Caregiver sign in</h1>
        <p className="text-base text-[var(--pipkin-muted-ink)]">
          Sign in to manage learner profiles, sensory preferences, and starting screens.
        </p>
      </header>

      {clerkEnabled ? (
        <div className="flex justify-center">
          <Suspense fallback={<p className="text-sm text-[var(--pipkin-muted-ink)]">Loading sign in...</p>}>
            <SignIn
              path="/sign-in"
              routing="path"
              signUpUrl="/sign-up"
              fallbackRedirectUrl="/caregiver"
              appearance={PIPKIN_CLERK_APPEARANCE}
            />
          </Suspense>
        </div>
      ) : (
        <div className="space-y-5">
          <div
            role="note"
            className="rounded-[14px] border border-[var(--pipkin-border-strong)] bg-[var(--pipkin-ochre)] p-4 text-sm text-[var(--pipkin-ink)] space-y-1.5"
          >
            <p className="font-bold">Clerk is wired up — add your keys to enable it</p>
            <p>
              Add <code>NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY</code> and{' '}
              <code>CLERK_SECRET_KEY</code> to <code>.env.local</code> and restart the server to
              switch from local auth to Clerk sign-in.
            </p>
          </div>
          <SignInForm />
        </div>
      )}
    </div>
  );
}
