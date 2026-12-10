import type { Metadata } from 'next';
import Link from 'next/link';
import { PipkinMark } from '@/components/illustrations/BrandIcons';

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 py-14 text-center space-y-5"
    >
      <PipkinMark size={48} />
      <h1 className="text-3xl font-bold text-[var(--pipkin-ink)]">We could not find that page</h1>
      <p className="text-base text-[var(--pipkin-muted-ink)]">
        The link may have moved or been removed. You can return to the home page safely.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className="pipkin-btn pipkin-btn-primary">
          Go to landing page
        </Link>
        <Link href="/learn" className="pipkin-btn pipkin-btn-secondary">
          Go to child home
        </Link>
      </div>
    </main>
  );
}
