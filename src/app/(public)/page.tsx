import Link from 'next/link';
import { Illustration } from '@/components/illustrations/Illustration';
import { getStartScreenHref, LEARNING_AREAS } from '@/content';
import { getActiveLearnerForCurrentCaregiver } from '@/lib/auth/session';
import { isClerkConfigured } from '@/lib/auth/clerk-config';
import { QuickDemoButton } from '@/components/forms/QuickDemoButton';

export default async function LandingPage() {
  const { caregiver, learner } = await getActiveLearnerForCurrentCaregiver();
  const childStartHref = learner ? getStartScreenHref(learner.preferences.startScreen) : '/learn';
  const clerkEnabled = isClerkConfigured();

  return (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14 space-y-16">
      {/* Editorial Hero */}
      <section aria-labelledby="hero-heading" className="grid gap-8 md:grid-cols-12 md:items-center">
        <div className="md:col-span-7 space-y-5">
          <p className="inline-block rounded-[8px] bg-[var(--pipkin-sage)] px-3 py-1 text-sm font-bold text-[var(--pipkin-forest)]">
            Inclusive learning &amp; everyday skills
          </p>
          <h1
            id="hero-heading"
            className="text-3xl font-bold leading-tight tracking-tight text-[var(--pipkin-ink)] sm:text-4xl"
          >
            A calm place for children to learn, communicate, and explore at their own pace.
          </h1>
          <p className="max-w-xl text-lg text-[var(--pipkin-muted-ink)]">
            Pipkin brings together foundational concepts, step-by-step everyday routines, a
            customizable picture communication board, feelings exploration, and illustrated stories
            — built for choice, predictability, and zero time pressure.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {caregiver ? (
              <>
                <Link href="/caregiver" className="pipkin-btn pipkin-btn-primary">
                  Open caregiver dashboard
                </Link>
                <Link href={childStartHref} className="pipkin-btn pipkin-btn-secondary">
                  Enter child mode
                </Link>
              </>
            ) : clerkEnabled ? (
              <>
                <Link href="/sign-up" className="pipkin-btn pipkin-btn-primary">
                  Create caregiver account
                </Link>
                <Link href="/sign-in" className="pipkin-btn pipkin-btn-secondary">
                  Caregiver sign in
                </Link>
              </>
            ) : (
              <>
                <Link href="/sign-in" className="pipkin-btn pipkin-btn-primary">
                  Get started as a caregiver
                </Link>
                <QuickDemoButton />
              </>
            )}
          </div>
          <p className="text-sm text-[var(--pipkin-muted-ink)]">
            No timers, no streaks, no leaderboards, no advertisements, and no voice or camera recording.
          </p>
        </div>

        <div className="md:col-span-5">
          <div className="pipkin-card p-4 bg-[var(--pipkin-surface)]">
            <Illustration
              name="hero-studio"
              alt="A warm learning table with an open illustrated book, framed picture cards, and a small potted plant"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      <hr className="pipkin-rule" />

      {/* Six Learning Areas — Editorial Directory */}
      <section aria-labelledby="areas-heading" className="space-y-6">
        <div className="max-w-2xl space-y-2">
          <h2 id="areas-heading" className="text-2xl font-bold text-[var(--pipkin-ink)]">
            Six calm areas designed around real choices
          </h2>
          <p className="text-base text-[var(--pipkin-muted-ink)]">
            Children can move freely among the areas a caregiver enables. Every activity offers
            visible text, clear illustrations, optional user-initiated speech, and keyboard or tap
            controls.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {LEARNING_AREAS.map((area) => (
            <article
              key={area.id}
              className="pipkin-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
            >
              <div
                className="w-full shrink-0 rounded-[12px] p-2 sm:w-36"
                style={{ backgroundColor: area.surfaceBg }}
              >
                <Illustration
                  name={area.illustration}
                  alt={area.illustrationAlt}
                  className="mx-auto w-32 sm:w-full h-auto"
                />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg font-bold text-[var(--pipkin-ink)]">{area.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--pipkin-muted-ink)]">
                  {area.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* How Pipkin Works — Adult & Child Separation */}
      <section
        aria-labelledby="how-heading"
        className="rounded-[20px] border border-[var(--pipkin-border)] bg-[var(--pipkin-surface)] p-6 sm:p-9 space-y-6"
      >
        <h2 id="how-heading" className="text-2xl font-bold text-[var(--pipkin-ink)]">
          Built for families and learners together
        </h2>
        <ol className="grid gap-6 md:grid-cols-3">
          <li className="space-y-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--pipkin-sage)] text-sm font-bold text-[var(--pipkin-forest)]">
              1
            </span>
            <h3 className="text-lg font-bold text-[var(--pipkin-ink)]">
              Set up a private learner profile
            </h3>
            <p className="text-sm text-[var(--pipkin-muted-ink)]">
              Use only a nickname or first name, choose a calm avatar, and pick text size, motion,
              contrast, and audio preferences. No diagnosis or medical details are requested.
            </p>
          </li>
          <li className="space-y-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--pipkin-ochre)] text-sm font-bold text-[var(--pipkin-ink)]">
              2
            </span>
            <h3 className="text-lg font-bold text-[var(--pipkin-ink)]">
              Explore in a calm child space
            </h3>
            <p className="text-sm text-[var(--pipkin-muted-ink)]">
              Child mode keeps navigation predictable with large touch targets, one clear
              instruction at a time, and visible Back, Repeat, Help, and Home controls.
            </p>
          </li>
          <li className="space-y-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--pipkin-sky)] text-sm font-bold text-[var(--pipkin-ink)]">
              3
            </span>
            <h3 className="text-lg font-bold text-[var(--pipkin-ink)]">
              Review calmly, without scores
            </h3>
            <p className="text-sm text-[var(--pipkin-muted-ink)]">
              Caregivers see a simple record of activities explored and can keep private notes or
              delete a profile and its records at any time.
            </p>
          </li>
        </ol>
      </section>

      {/* Honest Boundaries Note */}
      <section
        aria-labelledby="boundaries-heading"
        className="rounded-[18px] border border-[var(--pipkin-border)] bg-[var(--pipkin-sage)] p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="max-w-2xl space-y-2">
          <h2 id="boundaries-heading" className="text-xl font-bold text-[var(--pipkin-ink)]">
            Clear about what Pipkin is — and what it is not
          </h2>
          <p className="text-sm leading-relaxed text-[var(--pipkin-ink)]">
            Pipkin is an educational and communication support resource. It is not a diagnostic
            tool, medical device, therapy replacement, or substitute for qualified educators,
            speech-language professionals, or clinicians.
          </p>
        </div>
        <Link href="/about" className="pipkin-btn pipkin-btn-secondary shrink-0">
          Read about &amp; boundaries
        </Link>
      </section>
    </div>
  );
}
