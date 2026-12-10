import React from 'react';
import { getCurrentCaregiver } from '@/lib/auth/session';
import { isClerkConfigured } from '@/lib/auth/clerk-config';
import { PublicHeader } from '@/components/layout/PublicHeader';
import { PublicFooter } from '@/components/layout/PublicFooter';

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const caregiver = await getCurrentCaregiver();
  const clerkEnabled = isClerkConfigured();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--pipkin-page)]">
      <PublicHeader signedIn={Boolean(caregiver)} clerkEnabled={clerkEnabled} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <PublicFooter />
    </div>
  );
}
