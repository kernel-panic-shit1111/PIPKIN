'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { UserButton } from '@clerk/nextjs';
import { PipkinMark } from '@/components/illustrations/BrandIcons';

export function CaregiverHeader({
  email,
  childStartHref = '/learn',
  clerkEnabled = false,
}: {
  email: string;
  childStartHref?: string;
  clerkEnabled?: boolean;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    setSigningOut(true);
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  };

  const navLinkClass = (active: boolean) =>
    `rounded-[10px] px-3 py-2 text-sm font-bold no-underline ${
      active
        ? 'bg-[var(--pipkin-sage)] text-[var(--pipkin-forest)] border border-[var(--pipkin-border)]'
        : 'text-[var(--pipkin-ink)] hover:bg-[var(--pipkin-sage)]'
    }`;

  return (
    <header className="border-b border-[var(--pipkin-border)] bg-[var(--pipkin-surface)]">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <div className="flex items-center gap-3">
          <Link href="/caregiver" className="inline-flex items-center gap-2.5 text-[var(--pipkin-ink)] no-underline">
            <PipkinMark size={34} />
            <span className="text-lg font-bold">Pipkin</span>
          </Link>
          <span className="rounded-[8px] bg-[var(--pipkin-ochre)] px-2.5 py-1 text-xs font-bold text-[var(--pipkin-ink)]">
            Caregiver area
          </span>
        </div>

        <nav aria-label="Caregiver navigation" className="flex flex-wrap items-center gap-2.5">
          <Link href="/caregiver" className={navLinkClass(pathname === '/caregiver')}>
            Dashboard
          </Link>
          <Link
            href="/caregiver/learners"
            className={navLinkClass(pathname.startsWith('/caregiver/learners'))}
          >
            Learners
          </Link>
          <Link href={childStartHref} className="pipkin-btn pipkin-btn-primary text-sm min-h-[42px] py-2">
            Open child mode
          </Link>
          {clerkEnabled ? (
            <div className="flex items-center pl-1">
              <UserButton />
            </div>
          ) : (
            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className="pipkin-btn pipkin-btn-secondary text-sm min-h-[42px] py-2"
              aria-label={`Sign out ${email}`}
            >
              {signingOut ? 'Signing out...' : 'Sign out'}
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
