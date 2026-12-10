import Link from 'next/link';
import { PipkinMark } from '@/components/illustrations/BrandIcons';

export function PublicFooter() {
  return (
    <footer className="mt-16 border-t border-[var(--pipkin-border)] bg-[var(--pipkin-surface)]">
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-md space-y-2">
            <div className="flex items-center gap-2.5">
              <PipkinMark size={28} />
              <span className="text-base font-bold text-[var(--pipkin-ink)]">Pipkin</span>
            </div>
            <p className="text-sm text-[var(--pipkin-muted-ink)]">
              An inclusive learning and everyday-skills resource for children and caregivers. Pipkin
              is an educational support tool, not a diagnostic, medical, or therapy service.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold">
            <Link href="/about" className="text-[var(--pipkin-ink)] underline-offset-4 hover:underline">
              About & boundaries
            </Link>
            <Link href="/privacy" className="text-[var(--pipkin-ink)] underline-offset-4 hover:underline">
              Privacy summary
            </Link>
            <Link href="/sign-in" className="text-[var(--pipkin-ink)] underline-offset-4 hover:underline">
              Caregiver sign in
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
