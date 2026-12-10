'use client';

import React from 'react';
import Link from 'next/link';
import { BackIcon } from '@/components/illustrations/BrandIcons';
import { Illustration } from '@/components/illustrations/Illustration';
import { useLearnerContext } from '@/components/accessibility/LearnerContext';
import type { ActivityContent } from '@/types';

interface AreaActivityListProps {
  title: string;
  subtitle: string;
  surfaceBg: string;
  activities: ActivityContent[];
  actionLabel?: string;
}

export function AreaActivityList({
  title,
  subtitle,
  surfaceBg,
  activities,
  actionLabel = 'Open',
}: AreaActivityListProps) {
  const { preferences } = useLearnerContext();
  const isFocusedSingleScreen =
    preferences.focusedStartOnly && preferences.startScreen !== 'home';

  return (
    <div className="space-y-6">
      {!isFocusedSingleScreen && (
        <div>
          <Link href="/learn" className="pipkin-btn pipkin-btn-secondary text-sm">
            <BackIcon size={20} />
            <span>Back to Home</span>
          </Link>
        </div>
      )}

      <header className="space-y-1.5">
        <h1 className="font-bold text-[var(--pipkin-ink)]">{title}</h1>
        <p className="pipkin-optional-detail text-[var(--pipkin-muted-ink)] max-w-2xl">
          {subtitle}
        </p>
      </header>

      {activities.length === 0 ? (
        <section className="pipkin-card p-8 text-center space-y-3">
          <h2 className="font-bold text-[var(--pipkin-ink)]">No activities here right now</h2>
          <p className="text-[var(--pipkin-muted-ink)]">
            Go back to Home to explore another area.
          </p>
          <div>
            <Link href="/learn" className="pipkin-btn pipkin-btn-primary">
              Return Home
            </Link>
          </div>
        </section>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {activities.map((activity) => (
            <article
              key={activity.id}
              className="pipkin-card flex flex-col justify-between gap-4 p-5"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div
                  className="w-full shrink-0 rounded-[14px] p-2.5 sm:w-36"
                  style={{ backgroundColor: surfaceBg }}
                >
                  <Illustration
                    name={activity.illustration}
                    alt={activity.illustrationAlt}
                    className="mx-auto w-32 sm:w-full h-auto"
                  />
                </div>
                <div className="space-y-1.5">
                  <h2 className="font-bold text-[var(--pipkin-ink)]">{activity.title}</h2>
                  <p className="pipkin-optional-detail text-sm text-[var(--pipkin-muted-ink)]">
                    {activity.objective}
                  </p>
                  <p className="text-xs font-bold text-[var(--pipkin-forest)]">
                    {activity.steps.length}{' '}
                    {activity.activityKind === 'story' ? 'pages' : 'steps'}
                  </p>
                </div>
              </div>

              <div>
                <Link
                  href={`/activity/${activity.id}`}
                  className="pipkin-btn pipkin-btn-primary w-full sm:w-auto"
                >
                  {actionLabel}: {activity.title}
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
