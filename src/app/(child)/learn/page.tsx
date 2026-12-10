import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getActiveLearnerForCurrentCaregiver } from '@/lib/auth/session';
import { getStartScreenHref, LEARNING_AREAS } from '@/content';
import { Illustration } from '@/components/illustrations/Illustration';
import { DEFAULT_LEARNER_PREFERENCES } from '@/types';

export const metadata: Metadata = {
  title: 'Home',
};

export default async function ChildHomePage() {
  const { learner } = await getActiveLearnerForCurrentCaregiver();

  if (
    learner &&
    learner.preferences.focusedStartOnly &&
    learner.preferences.startScreen !== 'home'
  ) {
    redirect(getStartScreenHref(learner.preferences.startScreen));
  }

  const enabledAreas = learner?.preferences.enabledAreas ?? DEFAULT_LEARNER_PREFERENCES.enabledAreas;
  const visibleAreas = LEARNING_AREAS.filter((area) => enabledAreas.includes(area.id));

  return (
    <div className="space-y-7">
      <header className="space-y-1">
        <h1 className="font-bold text-[var(--pipkin-ink)]">
          {learner ? `Hello, ${learner.displayName}. Choose what to explore.` : 'Hello. Choose what to explore.'}
        </h1>
      </header>

      {visibleAreas.length === 0 ? (
        <section className="pipkin-card p-8 text-center space-y-4">
          <h2 className="font-bold text-[var(--pipkin-ink)]">No areas are turned on yet</h2>
          <p className="text-[var(--pipkin-muted-ink)]">
            Ask a caregiver to turn on learning areas in Learner Preferences.
          </p>
          <div>
            <Link href="/caregiver" className="pipkin-btn pipkin-btn-primary">
              Go to caregiver area
            </Link>
          </div>
        </section>
      ) : (
        <section aria-label="Learning areas" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleAreas.map((area) => (
            <Link
              key={area.id}
              href={area.href}
              className="pipkin-card-interactive group flex flex-col justify-between p-5 no-underline text-[var(--pipkin-ink)] min-h-[220px]"
            >
              <div
                className="mb-4 rounded-[14px] p-3"
                style={{ backgroundColor: area.surfaceBg }}
              >
                <Illustration
                  name={area.illustration}
                  alt={area.illustrationAlt}
                  className="mx-auto w-40 h-auto"
                />
              </div>
              <div className="space-y-1.5">
                <h2 className="font-bold text-[var(--pipkin-ink)]">{area.title}</h2>
                <p className="pipkin-optional-detail text-sm text-[var(--pipkin-muted-ink)]">
                  {area.description}
                </p>
              </div>
            </Link>
          ))}
        </section>
      )}
    </div>
  );
}
