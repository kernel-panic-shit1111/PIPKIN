import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Summary',
  description:
    'Plain-language summary of what Pipkin stores, what it never collects, and how caregivers control and permanently delete learner records.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14 space-y-8">
      <header className="space-y-3">
        <p className="text-sm font-bold text-[var(--pipkin-forest)]">Privacy by design</p>
        <h1 className="text-3xl font-bold text-[var(--pipkin-ink)]">
          Plain-language privacy summary
        </h1>
        <p className="text-lg text-[var(--pipkin-muted-ink)]">
          Pipkin collects only the minimum information required to save a learner&apos;s display
          preferences and simple activity history under a caregiver&apos;s private account.
        </p>
      </header>

      <div
        role="note"
        className="rounded-[14px] border border-[var(--pipkin-border-strong)] bg-[var(--pipkin-ochre)] p-5 text-sm text-[var(--pipkin-ink)]"
      >
        <strong>Pre-launch legal review notice:</strong> This page is a plain-language privacy
        summary and policy draft for the MVP build. Before any public launch, qualified privacy
        counsel must review consent, guardian verification, data retention, and applicable
        child-data laws (such as COPPA, GDPR-K, or India&apos;s Digital Personal Data Protection
        Rules) in every launch jurisdiction.
      </div>

      <section aria-labelledby="data-table-heading" className="pipkin-card p-6 space-y-4">
        <h2 id="data-table-heading" className="text-xl font-bold text-[var(--pipkin-ink)]">
          What Pipkin stores and what it never collects
        </h2>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <h3 className="text-base font-bold text-[var(--pipkin-forest)]">Stored (caregiver-owned)</h3>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-[var(--pipkin-ink)]">
              <li>Caregiver account email and salted password hash</li>
              <li>Learner nickname or first name and chosen illustration avatar</li>
              <li>Accessibility and sensory preferences (text size, audio, motion, contrast)</li>
              <li>Simple record of activities explored (activity name, status, date)</li>
              <li>Optional private caregiver notes</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-bold text-[var(--pipkin-danger)]">Never collected</h3>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-[var(--pipkin-ink)]">
              <li>Diagnoses, medical records, or therapy notes</li>
              <li>Exact date of birth, home address, school name, or child photographs</li>
              <li>Microphone recordings, camera video, or facial analysis</li>
              <li>Third-party advertising trackers, behavioural profiling, or session replay</li>
              <li>AI API calls using child profile or progress data</li>
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="deletion-heading" className="pipkin-card p-6 space-y-3">
        <h2 id="deletion-heading" className="text-xl font-bold text-[var(--pipkin-ink)]">
          Caregiver control and deletion
        </h2>
        <p className="text-base text-[var(--pipkin-ink)]">
          Children do not hold public accounts. Only the signed-in caregiver can view, update, or
          remove their learner profiles. Deleting a learner profile from Learner Settings
          permanently removes that profile along with all associated activity history and private
          caregiver notes.
        </p>
      </section>

      <div>
        <Link href="/sign-in" className="pipkin-btn pipkin-btn-primary">
          Return to caregiver sign in
        </Link>
      </div>
    </div>
  );
}
