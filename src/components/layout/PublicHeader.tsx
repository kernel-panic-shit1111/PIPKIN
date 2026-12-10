'use client';

import React from 'react';
import Link from 'next/link';
import { UserButton } from '@clerk/nextjs';
import { PipkinMark } from '@/components/illustrations/BrandIcons';

export function PublicHeader({
  signedIn = false,
  clerkEnabled = false,
}: {
  signedIn?: boolean;
  clerkEnabled?: boolean;
}) {
  return (
    <header className="border-b border-[var(--pipkin-border)] bg-[var(--pipkin-surface)]">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-3 text-[var(--pipkin-ink)] no-underline"
        >
          <PipkinMark size={38} />
          <span className="flex flex-col">
            <span className="text-xl font-bold leading-none tracking-tight">Pipkin</span>
            <span className="text-xs text-[var(--pipkin-muted-ink)]">
              Everyday learning, at your own pace
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-2 sm:gap-3">
          <Link
            href="/about"
            className="rounded-[10px] px-3 py-2 text-base font-bold text-[var(--pipkin-ink)] hover:bg-[var(--pipkin-sage)] no-underline"
          >
            About
          </Link>
          <Link
            href="/privacy"
            className="rounded-[10px] px-3 py-2 text-base font-bold text-[var(--pipkin-ink)] hover:bg-[var(--pipkin-sage)] no-underline"
          >
            Privacy
          </Link>
          {signedIn ? (
            <div className="flex items-center gap-3">
              <Link href="/caregiver" className="pipkin-btn pipkin-btn-primary text-sm">
                Caregiver area
              </Link>
              {clerkEnabled && <UserButton />}
            </div>
          ) : clerkEnabled ? (
            <div className="flex items-center gap-2">
              <Link href="/sign-in" className="pipkin-btn pipkin-btn-secondary text-sm">
                Sign in
              </Link>
              <Link href="/sign-up" className="pipkin-btn pipkin-btn-primary text-sm">
                Sign up
              </Link>
            </div>
          ) : (
            <Link href="/sign-in" className="pipkin-btn pipkin-btn-primary text-sm">
              Caregiver sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
