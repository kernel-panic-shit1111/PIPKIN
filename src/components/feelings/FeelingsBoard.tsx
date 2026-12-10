'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { BackIcon, HomeIcon } from '@/components/illustrations/BrandIcons';
import { Illustration } from '@/components/illustrations/Illustration';
import { AudioButton } from '@/components/accessibility/AudioButton';
import { useLearnerContext } from '@/components/accessibility/LearnerContext';
import { FEELING_OPTIONS, FEELING_SUPPORT_OPTIONS } from '@/content/en/feelings';
import type { FeelingOption, FeelingSupportOption } from '@/types';

export function FeelingsBoard() {
  const { learner, preferences, isSignedIn } = useLearnerContext();
  const [selectedFeeling, setSelectedFeeling] = useState<FeelingOption | null>(null);
  const [selectedSupport, setSelectedSupport] = useState<FeelingSupportOption | null>(null);
  const [showExamples, setShowExamples] = useState(false);
  const loggedRef = useRef(false);

  useEffect(() => {
    if (!loggedRef.current && isSignedIn && learner) {
      loggedRef.current = true;
      void fetch(`/api/learners/${learner.id}/progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          activityId: 'feelings-board',
          learningArea: 'feelings',
          status: 'explored',
        }),
      }).catch(() => {});
    }
  }, [isSignedIn, learner]);

  const combinedMessage = selectedFeeling
    ? selectedSupport
      ? `${selectedFeeling.spokenText} ${selectedSupport.spokenText}`
      : selectedFeeling.spokenText
    : '';

  const isFocusedSingleScreen =
    preferences.focusedStartOnly && preferences.startScreen !== 'home';

  return (
    <div className="space-y-7">
      {!isFocusedSingleScreen && (
        <div>
          <Link href="/learn" className="pipkin-btn pipkin-btn-secondary text-sm">
            <BackIcon size={20} />
            <span>Back to Home</span>
          </Link>
        </div>
      )}

      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-bold text-[var(--pipkin-ink)]">Feelings</h1>
          <p className="pipkin-optional-detail text-[var(--pipkin-muted-ink)] max-w-2xl">
            Every feeling is okay. You can choose a feeling, say you are not sure, or skip choosing.
          </p>
        </div>
        <AudioButton
          text="How are you feeling right now? Every feeling is okay. You can choose one, pick I am not sure, or choose I do not want to choose."
          audioPreference={preferences.audioPreference}
          label="Listen"
        />
      </header>

      {/* Choice-based Feelings Grid (10 choices including opt-outs) */}
      <section aria-label="Feeling choices" className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5">
        {FEELING_OPTIONS.map((feeling) => {
          const isSelected = selectedFeeling?.id === feeling.id;
          return (
            <button
              key={feeling.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => {
                setSelectedFeeling(feeling);
                setSelectedSupport(null);
              }}
              className={`flex flex-col items-center justify-between gap-2.5 rounded-[16px] border-2 p-4 min-h-[146px] text-center cursor-pointer ${
                isSelected
                  ? 'border-[var(--pipkin-forest)] bg-[var(--pipkin-sage)]'
                  : feeling.isOptOut
                    ? 'border-[var(--pipkin-border-strong)] bg-[var(--pipkin-surface-subtle)] hover:border-[var(--pipkin-forest)]'
                    : 'border-[var(--pipkin-border)] bg-[var(--pipkin-surface)] hover:border-[var(--pipkin-forest)]'
              }`}
            >
              <div className="w-24">
                <Illustration name={feeling.illustration} alt={feeling.illustrationAlt} />
              </div>
              <span className="font-bold text-[var(--pipkin-ink)] leading-snug">
                {feeling.label}
              </span>
            </button>
          );
        })}
      </section>

      {/* Calm, Non-Judgmental Response & Optional Follow-up Needs */}
      {selectedFeeling && (
        <section
          aria-live="polite"
          aria-label="Your selected feeling and optional next steps"
          className="pipkin-card border-2 border-[var(--pipkin-forest)] p-6 space-y-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="font-bold text-[var(--pipkin-ink)]">
                {selectedFeeling.isOptOut
                  ? selectedFeeling.label
                  : `You chose: ${selectedFeeling.label}`}
              </h2>
              <p className="text-[var(--pipkin-muted-ink)]">{selectedFeeling.description}</p>
            </div>
            <AudioButton
              text={combinedMessage}
              audioPreference={preferences.audioPreference}
              label="Speak my choice"
            />
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-[var(--pipkin-ink)]">
              Optional: Would anything help right now?
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {FEELING_SUPPORT_OPTIONS.map((support) => {
                const picked = selectedSupport?.id === support.id;
                return (
                  <button
                    key={support.id}
                    type="button"
                    aria-pressed={picked}
                    onClick={() => setSelectedSupport(picked ? null : support)}
                    className={`flex items-center gap-3 rounded-[12px] border-2 p-3 min-h-[64px] text-left font-bold cursor-pointer ${
                      picked
                        ? 'border-[var(--pipkin-forest)] bg-[var(--pipkin-sage)] text-[var(--pipkin-ink)]'
                        : 'border-[var(--pipkin-border)] bg-[var(--pipkin-surface)] text-[var(--pipkin-ink)] hover:border-[var(--pipkin-forest)]'
                    }`}
                  >
                    <div className="w-12 shrink-0">
                      <Illustration name={support.illustration} alt="" decorative />
                    </div>
                    <span>{support.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {selectedSupport && (
            <div className="rounded-[12px] bg-[var(--pipkin-ochre)] p-4 font-bold text-[var(--pipkin-ink)]">
              Message ready to share: &ldquo;{combinedMessage}&rdquo;
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                setSelectedFeeling(null);
                setSelectedSupport(null);
              }}
              className="pipkin-btn pipkin-btn-secondary"
            >
              Clear choice
            </button>
            {!isFocusedSingleScreen && (
              <Link href="/learn" className="pipkin-btn pipkin-btn-primary">
                <HomeIcon size={20} />
                <span>Continue to Home</span>
              </Link>
            )}
          </div>
        </section>
      )}

      {/* Optional Illustrated Examples of Everyday Feelings */}
      <section aria-labelledby="examples-heading" className="space-y-4 pt-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="examples-heading" className="font-bold text-[var(--pipkin-ink)]">
            Everyday examples of feelings
          </h2>
          <button
            type="button"
            onClick={() => setShowExamples((v) => !v)}
            aria-expanded={showExamples}
            className="pipkin-btn pipkin-btn-secondary text-sm"
          >
            {showExamples ? 'Hide examples' : 'Read everyday examples'}
          </button>
        </div>

        {showExamples && (
          <div className="grid gap-4 sm:grid-cols-2">
            {FEELING_OPTIONS.filter((f) => f.exampleStory).map((feeling) => (
              <article key={feeling.id} className="pipkin-card p-5 flex items-start gap-4">
                <div className="w-20 shrink-0">
                  <Illustration name={feeling.illustration} alt={feeling.illustrationAlt} />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-[var(--pipkin-ink)]">{feeling.label}</h3>
                  <p className="text-sm font-bold text-[var(--pipkin-forest)]">
                    {feeling.exampleStory?.situation}
                  </p>
                  <p className="text-sm text-[var(--pipkin-muted-ink)]">
                    {feeling.exampleStory?.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
