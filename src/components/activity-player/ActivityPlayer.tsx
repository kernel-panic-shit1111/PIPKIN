'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  BackIcon,
  CheckIcon,
  ForwardIcon,
  HelpIcon,
  HomeIcon,
  PauseIcon,
  RepeatIcon,
} from '@/components/illustrations/BrandIcons';
import { Illustration } from '@/components/illustrations/Illustration';
import { AudioButton } from '@/components/accessibility/AudioButton';
import { useLearnerContext } from '@/components/accessibility/LearnerContext';
import { stopSpeech } from '@/lib/speech/speech';
import { MatchStepView } from './MatchStepView';
import { SortStepView } from './SortStepView';
import { SequenceStepView } from './SequenceStepView';
import type { ActivityContent, ProgressStatus } from '@/types';

interface ActivityPlayerProps {
  activity: ActivityContent;
  returnHref: string;
  returnLabel: string;
}

export function ActivityPlayer({ activity, returnHref, returnLabel }: ActivityPlayerProps) {
  const router = useRouter();
  const { learner, preferences, isSignedIn } = useLearnerContext();

  const [stepIndex, setStepIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [repeatKey, setRepeatKey] = useState(0);
  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  // Preserved per-step learner responses across Back / Next navigation
  const [choiceSelections, setChoiceSelections] = useState<Record<string, string>>({});
  const [matchStates, setMatchStates] = useState<Record<string, string[]>>({});
  const [sortStates, setSortStates] = useState<Record<string, Record<string, string>>>({});
  const [sequenceStates, setSequenceStates] = useState<Record<string, string[]>>(() => {
    const initial: Record<string, string[]> = {};
    for (const s of activity.steps) {
      if (s.kind === 'sequence') {
        initial[s.id] = s.items.map((i) => i.id);
      }
    }
    return initial;
  });

  const startedRef = useRef(false);

  const recordStatus = async (status: ProgressStatus) => {
    if (!isSignedIn || !learner) return;
    try {
      const res = await fetch(`/api/learners/${learner.id}/progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          activityId: activity.id,
          learningArea: activity.learningArea,
          status,
        }),
      });
      if (!res.ok) {
        setSaveNotice('Progress could not be saved right now, but you can keep exploring.');
      }
    } catch {
      setSaveNotice('Progress could not be saved right now, but you can keep exploring.');
    }
  };

  useEffect(() => {
    if (!startedRef.current) {
      startedRef.current = true;
      void recordStatus('started');
    }
    return () => {
      stopSpeech();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activity.id]);

  const currentStep = activity.steps[stepIndex];
  const totalSteps = activity.steps.length;

  const handleGoBack = () => {
    stopSpeech();
    setShowHint(false);
    if (isComplete) {
      setIsComplete(false);
      return;
    }
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1);
    }
  };

  const handleGoNext = () => {
    stopSpeech();
    setShowHint(false);
    if (stepIndex < totalSteps - 1) {
      setStepIndex((i) => i + 1);
    } else {
      setIsComplete(true);
      void recordStatus('completed');
    }
  };

  const handleRepeatStep = () => {
    stopSpeech();
    setShowHint(false);
    if (currentStep.kind === 'choice') {
      setChoiceSelections((prev) => {
        const next = { ...prev };
        delete next[currentStep.id];
        return next;
      });
    } else if (currentStep.kind === 'match') {
      setMatchStates((prev) => ({ ...prev, [currentStep.id]: [] }));
    } else if (currentStep.kind === 'sort') {
      setSortStates((prev) => ({ ...prev, [currentStep.id]: {} }));
    } else if (currentStep.kind === 'sequence') {
      setSequenceStates((prev) => ({
        ...prev,
        [currentStep.id]: currentStep.items.map((i) => i.id),
      }));
    }
    setRepeatKey((k) => k + 1);
  };

  const handleRestartAll = () => {
    stopSpeech();
    setStepIndex(0);
    setIsComplete(false);
    setShowHint(false);
    setChoiceSelections({});
    setMatchStates({});
    setSortStates({});
    const initialSeq: Record<string, string[]> = {};
    for (const s of activity.steps) {
      if (s.kind === 'sequence') {
        initialSeq[s.id] = s.items.map((i) => i.id);
      }
    }
    setSequenceStates(initialSeq);
  };

  const handlePauseAndExit = async () => {
    stopSpeech();
    await recordStatus('paused');
    router.push(returnHref);
  };

  // Completion View
  if (isComplete) {
    return (
      <section
        aria-labelledby="complete-heading"
        className="pipkin-card mx-auto max-w-3xl p-6 sm:p-9 space-y-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-[10px] bg-[var(--pipkin-success-soft)] px-3.5 py-1.5 text-sm font-bold text-[var(--pipkin-success)]">
            <CheckIcon size={18} />
            <span>Finished exploring</span>
          </span>
          <AudioButton
            text={`${activity.feedback.completeTitle}. ${activity.feedback.completeBody}`}
            audioPreference={preferences.audioPreference}
            label="Listen"
          />
        </div>

        <div className="mx-auto w-52 rounded-[16px] bg-[var(--pipkin-sage)] p-3">
          <Illustration name={activity.illustration} alt={activity.illustrationAlt} />
        </div>

        <div className="space-y-2 text-center">
          <h1 id="complete-heading" className="font-bold text-[var(--pipkin-ink)]">
            {activity.feedback.completeTitle}
          </h1>
          <p className="mx-auto max-w-xl text-[var(--pipkin-muted-ink)]">
            {activity.feedback.completeBody}
          </p>
        </div>

        {activity.activityKind === 'routine' && (
          <div className="rounded-[14px] border border-[var(--pipkin-border)] bg-[var(--pipkin-page)] p-4 space-y-2">
            <h2 className="text-base font-bold text-[var(--pipkin-ink)]">Steps you explored</h2>
            <ol className="list-decimal pl-5 space-y-1 text-sm text-[var(--pipkin-ink)]">
              {activity.steps.map((s) =>
                s.kind === 'routine' ? <li key={s.id}>{s.stepTitle}</li> : null,
              )}
            </ol>
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button type="button" onClick={handleRestartAll} className="pipkin-btn pipkin-btn-secondary">
            <RepeatIcon size={20} />
            <span>Explore again</span>
          </button>
          <Link href={returnHref} className="pipkin-btn pipkin-btn-primary">
            <span>More in {returnLabel}</span>
          </Link>
          {!(preferences.focusedStartOnly && preferences.startScreen !== 'home') && (
            <Link href="/learn" className="pipkin-btn pipkin-btn-secondary">
              <HomeIcon size={20} />
              <span>Home</span>
            </Link>
          )}
        </div>
      </section>
    );
  }

  const audioTextForStep =
    currentStep.kind === 'choice'
      ? currentStep.audioText
      : currentStep.kind === 'routine'
        ? currentStep.audioText
        : currentStep.kind === 'story'
          ? currentStep.audioText
          : currentStep.audioText;

  const hintForStep =
    currentStep.kind === 'choice' ||
    currentStep.kind === 'match' ||
    currentStep.kind === 'sort' ||
    currentStep.kind === 'sequence'
      ? currentStep.hint
      : null;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Top Activity Title & Calm Step Progress (No Timer!) */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-[var(--pipkin-forest)]">{returnLabel}</p>
          <h1 className="font-bold text-[var(--pipkin-ink)]">{activity.title}</h1>
        </div>
        <div
          aria-label={`Step ${stepIndex + 1} of ${totalSteps}`}
          className="flex flex-col items-end gap-1.5"
        >
          <span className="text-sm font-bold text-[var(--pipkin-muted-ink)]">
            {activity.activityKind === 'story' ? 'Page' : 'Step'} {stepIndex + 1} of {totalSteps}
          </span>
          <div className="flex gap-1.5" aria-hidden="true">
            {activity.steps.map((s, idx) => (
              <span
                key={s.id}
                className={`h-2.5 w-7 rounded-full ${
                  idx <= stepIndex ? 'bg-[var(--pipkin-forest)]' : 'bg-[var(--pipkin-border)]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Optional Materials List on Step 1 of Routines */}
      {activity.materials && activity.materials.length > 0 && stepIndex === 0 && (
        <aside
          aria-label="Helpful items for this routine"
          className="rounded-[14px] border border-[var(--pipkin-border)] bg-[var(--pipkin-ochre)] px-5 py-3.5"
        >
          <p className="text-sm font-bold text-[var(--pipkin-ink)]">
            Helpful items: {activity.materials.join(' · ')}
          </p>
        </aside>
      )}

      {saveNotice && (
        <p role="status" className="text-sm text-[var(--pipkin-muted-ink)]">
          {saveNotice}
        </p>
      )}

      {/* Main Focused Activity Panel */}
      <section
        key={`${currentStep.id}-${repeatKey}`}
        aria-label="Current step"
        className="pipkin-card p-5 sm:p-8 space-y-6"
      >
        {/* Instruction + Listen & Hint Controls */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 flex-1 min-w-[220px]">
            {currentStep.kind === 'routine' && (
              <p className="text-sm font-bold text-[var(--pipkin-forest)]">
                {currentStep.stepTitle}
              </p>
            )}
            <h2 className="font-bold text-[var(--pipkin-ink)]">
              {currentStep.kind === 'story' ? currentStep.text : currentStep.instruction}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <AudioButton
              text={audioTextForStep}
              audioPreference={preferences.audioPreference}
              label="Listen"
            />
            {hintForStep && (
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                aria-expanded={showHint}
                className="pipkin-btn pipkin-btn-secondary min-h-[48px] text-sm"
              >
                <HelpIcon size={18} />
                <span>{showHint ? 'Hide hint' : 'Hint'}</span>
              </button>
            )}
          </div>
        </div>

        {showHint && hintForStep && (
          <div
            role="note"
            className="rounded-[12px] border border-[var(--pipkin-border-strong)] bg-[var(--pipkin-ochre)] p-4 text-base text-[var(--pipkin-ink)]"
          >
            <strong>Hint:</strong> {hintForStep}
          </div>
        )}

        {/* Step Body by Kind */}
        {currentStep.kind === 'choice' && (
          <div className="space-y-6">
            <div className="mx-auto max-w-xs rounded-[16px] bg-[var(--pipkin-page)] p-3 border border-[var(--pipkin-border)]">
              <Illustration
                name={currentStep.illustration}
                alt={currentStep.illustrationAlt}
                className="w-full h-auto"
              />
            </div>

            <div
              role="group"
              aria-label="Answer choices"
              className="grid gap-4 sm:grid-cols-3"
            >
              {currentStep.options.map((opt) => {
                const isSelected = choiceSelections[currentStep.id] === opt.id;
                const isSelectedCorrect = isSelected && opt.isCorrect;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      setChoiceSelections((prev) => ({ ...prev, [currentStep.id]: opt.id }))
                    }
                    className={`flex flex-col items-center justify-center gap-3 rounded-[14px] border-2 p-4 min-h-[84px] font-bold text-center cursor-pointer ${
                      isSelectedCorrect
                        ? 'border-[var(--pipkin-forest)] bg-[var(--pipkin-success-soft)] text-[var(--pipkin-success)]'
                        : isSelected
                          ? 'border-[var(--pipkin-focus)] bg-[var(--pipkin-ochre)] text-[var(--pipkin-ink)]'
                          : 'border-[var(--pipkin-border-strong)] bg-[var(--pipkin-surface)] text-[var(--pipkin-ink)] hover:border-[var(--pipkin-forest)] hover:bg-[var(--pipkin-sage)]'
                    }`}
                  >
                    {opt.illustration && (
                      <div className="w-28 rounded-[10px] bg-[var(--pipkin-page)] p-1">
                        <Illustration
                          name={opt.illustration}
                          alt={opt.illustrationAlt ?? opt.label}
                        />
                      </div>
                    )}
                    <span className="text-lg">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {choiceSelections[currentStep.id] && (() => {
              const picked = currentStep.options.find(
                (o) => o.id === choiceSelections[currentStep.id],
              );
              if (!picked) return null;
              return (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-[12px] border p-4 font-bold ${
                    picked.isCorrect
                      ? 'border-[var(--pipkin-forest)] bg-[var(--pipkin-success-soft)] text-[var(--pipkin-success)]'
                      : 'border-[var(--pipkin-border-strong)] bg-[var(--pipkin-ochre)] text-[var(--pipkin-ink)]'
                  }`}
                >
                  {picked.feedback}
                </div>
              );
            })()}
          </div>
        )}

        {currentStep.kind === 'routine' && (
          <div className="space-y-5">
            <div className="mx-auto max-w-sm rounded-[16px] bg-[var(--pipkin-page)] p-3 border border-[var(--pipkin-border)]">
              <Illustration name={currentStep.illustration} alt={currentStep.illustrationAlt} />
            </div>
            {currentStep.supportNote && (
              <p className="rounded-[12px] bg-[var(--pipkin-sage)] p-4 text-base text-[var(--pipkin-ink)]">
                {currentStep.supportNote}
              </p>
            )}
          </div>
        )}

        {currentStep.kind === 'story' && (
          <div className="space-y-5">
            <div className="mx-auto max-w-md rounded-[16px] bg-[var(--pipkin-page)] p-3 border border-[var(--pipkin-border)]">
              <Illustration name={currentStep.illustration} alt={currentStep.illustrationAlt} />
            </div>
            {currentStep.choiceNote && (
              <p className="rounded-[12px] border border-[var(--pipkin-border)] bg-[var(--pipkin-sage)] p-4 text-base text-[var(--pipkin-ink)]">
                {currentStep.choiceNote}
              </p>
            )}
          </div>
        )}

        {currentStep.kind === 'match' && (
          <MatchStepView
            step={currentStep}
            matchedIds={matchStates[currentStep.id] ?? []}
            onMatchChange={(next) =>
              setMatchStates((prev) => ({ ...prev, [currentStep.id]: next }))
            }
          />
        )}

        {currentStep.kind === 'sort' && (
          <SortStepView
            step={currentStep}
            sortedMap={sortStates[currentStep.id] ?? {}}
            onSortChange={(next) =>
              setSortStates((prev) => ({ ...prev, [currentStep.id]: next }))
            }
          />
        )}

        {currentStep.kind === 'sequence' && (
          <SequenceStepView
            step={currentStep}
            orderedIds={
              sequenceStates[currentStep.id] ?? currentStep.items.map((item) => item.id)
            }
            onOrderChange={(next) =>
              setSequenceStates((prev) => ({ ...prev, [currentStep.id]: next }))
            }
          />
        )}
      </section>

      {/* Consistent Navigation Controls: Back, Repeat, Next/Finish, Pause & Exit */}
      <nav
        aria-label="Activity controls"
        className="flex flex-wrap items-center justify-between gap-3 pt-1"
      >
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleGoBack}
            disabled={stepIndex === 0}
            className="pipkin-btn pipkin-btn-secondary"
          >
            <BackIcon size={20} />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={handleRepeatStep}
            className="pipkin-btn pipkin-btn-secondary"
          >
            <RepeatIcon size={20} />
            <span>Repeat</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handlePauseAndExit}
            className="pipkin-btn pipkin-btn-secondary"
          >
            <PauseIcon size={20} />
            <span>Pause &amp; exit</span>
          </button>

          <button
            type="button"
            onClick={handleGoNext}
            className="pipkin-btn pipkin-btn-primary"
          >
            <span>{stepIndex === totalSteps - 1 ? 'Finish' : 'Next'}</span>
            <ForwardIcon size={20} />
          </button>
        </div>
      </nav>
    </div>
  );
}
