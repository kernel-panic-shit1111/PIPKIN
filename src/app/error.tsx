'use client';

import React from 'react';
import Link from 'next/link';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 py-14 text-center space-y-5"
    >
      <h1 className="text-3xl font-bold text-[var(--pipkin-ink)]">Something went wrong</h1>
      <p className="text-base text-[var(--pipkin-muted-ink)]">
        We had trouble loading this page. Any changes you already saved remain safe. You can try
        again or return home.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className="pipkin-btn pipkin-btn-primary">
          Try again
        </button>
        <Link href="/" className="pipkin-btn pipkin-btn-secondary">
          Go to home page
        </Link>
      </div>
    </main>
  );
}
