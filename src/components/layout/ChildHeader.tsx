'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HelpIcon, HomeIcon, CloseIcon } from '@/components/illustrations/BrandIcons';
import { LearnerAvatar } from '@/components/illustrations/Avatars';
import { useLearnerContext } from '@/components/accessibility/LearnerContext';
import { AudioButton } from '@/components/accessibility/AudioButton';
import { stopSpeech } from '@/lib/speech/speech';

export function ChildHeader() {
  const pathname = usePathname();
  const { learner, preferences, isSignedIn } = useLearnerContext();
  const [helpOpen, setHelpOpen] = useState(false);

  const isHome = pathname === '/learn';
  const isFocusedSingleScreen =
    preferences.focusedStartOnly && preferences.startScreen !== 'home';

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--pipkin-border)] bg-[var(--pipkin-surface)]">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          {!isFocusedSingleScreen && (
            <Link
              href="/learn"
              aria-current={isHome ? 'page' : undefined}
              className={`pipkin-btn min-h-[48px] px-4 ${
                isHome ? 'pipkin-btn-soft border-[var(--pipkin-forest)]' : 'pipkin-btn-secondary'
              }`}
            >
              <HomeIcon size={22} />
              <span>Home</span>
            </Link>
          )}

          {learner && (
            <div className="flex items-center gap-2.5 rounded-[12px] bg-[var(--pipkin-page)] px-3 py-1.5 border border-[var(--pipkin-border)] min-w-0">
              <LearnerAvatar avatarKey={learner.avatarKey} size={34} className="shrink-0" />
              <span className="font-bold text-[var(--pipkin-ink)] truncate max-w-[160px] sm:max-w-[260px]">
                {learner.displayName}
              </span>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setHelpOpen((prev) => !prev)}
          aria-expanded={helpOpen}
          aria-controls="child-help-panel"
          className="pipkin-btn pipkin-btn-secondary min-h-[48px] px-4"
        >
          {helpOpen ? <CloseIcon size={22} /> : <HelpIcon size={22} />}
          <span>{helpOpen ? 'Close help' : 'Help'}</span>
        </button>
      </div>

      {!isSignedIn && (
        <div
          role="note"
          className="border-t border-[var(--pipkin-border)] bg-[var(--pipkin-ochre)] px-4 py-2 text-center text-sm text-[var(--pipkin-ink)]"
        >
          Local preview mode —{' '}
          <Link href="/sign-in" className="font-bold underline">
            sign in as a caregiver
          </Link>{' '}
          to save preferences and activity history.
        </div>
      )}

      {helpOpen && (
        <div
          id="child-help-panel"
          role="region"
          aria-label="Help and calm options"
          className="border-t-2 border-[var(--pipkin-forest)] bg-[var(--pipkin-sage)] px-4 py-5 sm:px-6"
        >
          <div className="mx-auto max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-lg font-bold text-[var(--pipkin-ink)]">
                Would you like help or a break?
              </p>
              <AudioButton
                text="You are in Pipkin. You can go back to Home, open the Communication Board, or take a break anytime."
                audioPreference={preferences.audioPreference}
                label="Listen to help"
              />
            </div>

            <p className="text-base text-[var(--pipkin-ink)]">
              You can pause, repeat, or stop any activity whenever you want. There are no timers.
            </p>

            <div className="flex flex-wrap gap-3">
              {!isFocusedSingleScreen && (
                <>
                  <Link
                    href="/learn"
                    onClick={() => setHelpOpen(false)}
                    className="pipkin-btn pipkin-btn-primary"
                  >
                    <HomeIcon size={20} />
                    <span>Go to Home</span>
                  </Link>
                  <Link
                    href="/learn/communication"
                    onClick={() => setHelpOpen(false)}
                    className="pipkin-btn pipkin-btn-secondary"
                  >
                    Open Communication Board
                  </Link>
                  <Link
                    href="/learn/feelings"
                    onClick={() => setHelpOpen(false)}
                    className="pipkin-btn pipkin-btn-secondary"
                  >
                    Share a feeling
                  </Link>
                </>
              )}
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                className="pipkin-btn pipkin-btn-secondary"
              >
                Return to screen
              </button>
            </div>

            <div className="pt-3 border-t border-[var(--pipkin-border-strong)] flex flex-wrap items-center justify-between gap-3 text-sm text-[var(--pipkin-muted-ink)]">
              <span>Adult controls are kept separate from child mode.</span>
              <a
                href={isSignedIn ? '/caregiver' : '/sign-in'}
                onClick={() => stopSpeech()}
                className="pipkin-btn pipkin-btn-secondary min-h-[42px] py-2 text-sm"
              >
                {isSignedIn ? 'Go to caregiver area' : 'Caregiver sign in'}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
