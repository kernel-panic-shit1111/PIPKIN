'use client';

import React, { useMemo, useState } from 'react';
import { Illustration } from '@/components/illustrations/Illustration';
import { CheckIcon } from '@/components/illustrations/BrandIcons';
import type { ActivityStepMatch } from '@/types';

interface MatchStepViewProps {
  step: ActivityStepMatch;
  matchedIds: string[];
  onMatchChange: (nextMatched: string[]) => void;
}

export function MatchStepView({ step, matchedIds, onMatchChange }: MatchStepViewProps) {
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Stable deterministic shuffled order for right-hand word cards so pairs aren't trivially row-aligned
  const wordOrder = useMemo(() => {
    const items = [...step.pairs];
    if (items.length >= 3) {
      return [items[1], items[2], items[0], ...items.slice(3)];
    }
    return items.reverse();
  }, [step.pairs]);

  const handleSelectLeft = (id: string) => {
    if (matchedIds.includes(id)) return;
    setSelectedLeftId(id);
    setFeedback('Now choose the word that matches this picture.');
  };

  const handleSelectRight = (pairId: string) => {
    if (matchedIds.includes(pairId)) return;
    if (!selectedLeftId) {
      setFeedback('First choose a picture on the left side.');
      return;
    }

    const pair = step.pairs.find((p) => p.id === selectedLeftId);
    if (!pair) return;

    if (selectedLeftId === pairId) {
      const next = [...matchedIds, pairId];
      onMatchChange(next);
      setSelectedLeftId(null);
      setFeedback(pair.feedback);
    } else {
      setFeedback('Those two do not match. Try another word card.');
    }
  };

  const allMatched = matchedIds.length === step.pairs.length;

  return (
    <div className="space-y-5">
      <div className="grid gap-6 sm:grid-cols-2">
        {/* Pictures Column */}
        <div className="space-y-3">
          <h3 className="font-bold text-[var(--pipkin-muted-ink)]">1. Choose a picture</h3>
          <div className="space-y-3">
            {step.pairs.map((pair) => {
              const isMatched = matchedIds.includes(pair.id);
              const isSelected = selectedLeftId === pair.id;
              return (
                <button
                  key={pair.id}
                  type="button"
                  disabled={isMatched}
                  aria-pressed={isSelected}
                  onClick={() => handleSelectLeft(pair.id)}
                  className={`w-full flex items-center gap-4 rounded-[14px] border-2 p-3 text-left min-h-[76px] cursor-pointer ${
                    isMatched
                      ? 'border-[var(--pipkin-forest)] bg-[var(--pipkin-success-soft)] opacity-85 cursor-default'
                      : isSelected
                        ? 'border-[var(--pipkin-focus)] bg-[var(--pipkin-sky)]'
                        : 'border-[var(--pipkin-border-strong)] bg-[var(--pipkin-surface)] hover:border-[var(--pipkin-forest)]'
                  }`}
                >
                  <div className="w-20 shrink-0 rounded-[10px] bg-[var(--pipkin-page)] p-1">
                    <Illustration name={pair.promptIllustration} alt={pair.promptAlt} />
                  </div>
                  <div className="flex-1">
                    <span className="font-bold text-[var(--pipkin-ink)]">{pair.promptLabel}</span>
                    {isMatched && (
                      <span className="mt-1 flex items-center gap-1 text-sm font-bold text-[var(--pipkin-success)]">
                        <CheckIcon size={16} />
                        <span>Matched with {pair.matchLabel}</span>
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Words Column */}
        <div className="space-y-3">
          <h3 className="font-bold text-[var(--pipkin-muted-ink)]">2. Choose the matching word</h3>
          <div className="space-y-3">
            {wordOrder.map((pair) => {
              const isMatched = matchedIds.includes(pair.id);
              return (
                <button
                  key={pair.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleSelectRight(pair.id)}
                  className={`w-full flex items-center justify-between rounded-[14px] border-2 px-5 py-4 text-left min-h-[76px] font-bold cursor-pointer ${
                    isMatched
                      ? 'border-[var(--pipkin-forest)] bg-[var(--pipkin-success-soft)] text-[var(--pipkin-success)] cursor-default'
                      : 'border-[var(--pipkin-border-strong)] bg-[var(--pipkin-surface)] text-[var(--pipkin-ink)] hover:border-[var(--pipkin-forest)] hover:bg-[var(--pipkin-sage)]'
                  }`}
                >
                  <span className="text-xl">{pair.matchLabel}</span>
                  {isMatched && <CheckIcon size={22} />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-[12px] border p-4 font-bold ${
            allMatched
              ? 'border-[var(--pipkin-forest)] bg-[var(--pipkin-success-soft)] text-[var(--pipkin-success)]'
              : 'border-[var(--pipkin-border)] bg-[var(--pipkin-sage)] text-[var(--pipkin-ink)]'
          }`}
        >
          {feedback}
          {allMatched ? ' All pairs on this page are matched.' : ''}
        </div>
      )}
    </div>
  );
}
