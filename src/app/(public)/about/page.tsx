import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About & Accessibility',
  description:
    'Learn about Pipkin’s inclusive design approach, WCAG 2.2 AA accessibility commitment, and clear boundaries as an educational support tool.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14 space-y-10">
      <header className="space-y-3">
        <p className="text-sm font-bold text-[var(--pipkin-forest)]">About Pipkin</p>
        <h1 className="text-3xl font-bold text-[var(--pipkin-ink)]">
          Respectful, flexible learning for children with diverse learning needs
        </h1>
        <p className="text-lg text-[var(--pipkin-muted-ink)]">
          Children differ in how they notice, understand, remember, communicate, move through a
          task, and respond to sensory input. Pipkin is designed to offer choices rather than force
          one learning method.
        </p>
      </header>

      <section aria-labelledby="intended-use" className="pipkin-card p-6 space-y-3">
        <h2 id="intended-use" className="text-xl font-bold text-[var(--pipkin-ink)]">
          Intended use
        </h2>
        <p className="text-base text-[var(--pipkin-ink)]">
          Pipkin helps children and caregivers explore foundational academic concepts, practical
          everyday routines, a customizable picture-based communication board, emotional literacy,
          and illustrated everyday stories.
        </p>
        <p className="text-base text-[var(--pipkin-muted-ink)]">
          Every child-facing flow prioritizes predictability, literal language, optional
          user-initiated audio, non-drag interaction alternatives, and the freedom to pause, repeat,
          skip, or stop at any time.
        </p>
      </section>

      <section aria-labelledby="limitations" className="pipkin-card p-6 space-y-3">
        <h2 id="limitations" className="text-xl font-bold text-[var(--pipkin-ink)]">
          Important limitations and boundaries
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-base text-[var(--pipkin-ink)]">
          <li>
            Pipkin is <strong>not</strong> a diagnostic tool, medical device, therapy replacement,
            behaviour-correction system, or mental-health assessment.
          </li>
          <li>
            The picture communication board is a customizable communication support, not a
            replacement for an individualized AAC evaluation or a speech-language professional.
          </li>
          <li>
            Everyday routines are gentle visual guides and never override a child&apos;s health
            needs, family routines, cultural practices, or caregiver guidance.
          </li>
          <li>
            Sample content in this MVP release has been authored against inclusive design
            principles, but formal review by special educators, speech-language professionals,
            occupational therapists, and people with lived experience is required prior to public
            launch.
          </li>
        </ul>
      </section>

      <section aria-labelledby="accessibility-commitment" className="pipkin-card p-6 space-y-3">
        <h2 id="accessibility-commitment" className="text-xl font-bold text-[var(--pipkin-ink)]">
          Accessibility commitment
        </h2>
        <p className="text-base text-[var(--pipkin-ink)]">
          Pipkin targets <strong>WCAG 2.2 Level AA</strong> as a technical baseline and draws on W3C
          cognitive accessibility guidance and Universal Design for Learning principles.
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[var(--pipkin-muted-ink)]">
          <li>Full keyboard navigation with visible focus indicators across all primary flows.</li>
          <li>Live learner preferences for larger text, high contrast, reduced motion, reduced clutter, and silent mode.</li>
          <li>Large touch targets (minimum 48 CSS pixels on child controls) with consistent Home, Back, and Help placement.</li>
          <li>Optional Web Speech API narration that never autoplays and degrades gracefully when unavailable.</li>
          <li>No drag-only interactions, no countdown timers, and no information communicated by color alone.</li>
        </ul>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/privacy" className="pipkin-btn pipkin-btn-secondary">
          Read privacy summary
        </Link>
        <Link href="/sign-in" className="pipkin-btn pipkin-btn-primary">
          Caregiver sign in
        </Link>
      </div>
    </div>
  );
}
