'use client';

import React, { useState } from 'react';
import { Illustration } from '@/components/illustrations/Illustration';
import { CheckIcon } from '@/components/illustrations/BrandIcons';
import type { ActivityStepSequence } from '@/types';

interface SequenceStepViewProps {
  step: ActivityStepSequence;
  orderedIds: string[];
  onOrderChange: (nextOrder: string[]) => void;
}

export function SequenceStepView({
  step,
  orderedIds,
  onOrderChange,
}: SequenceStepViewProps) {
  const [feedback, setFeedback] = useState<{ text: string; isComplete: boolean } | null>(null);

  const itemsInOrder = orderedIds
    .map((id) => step.items.find((i) => i.id === id))
    .filter((i): i is NonNullable<typeof i> => Boolean(i));

  const moveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= orderedIds.length) return;
    const next = [...orderedIds];
    [next[index], next[target]] = [next[target], next[index]];
    onOrderChange(next);
    setFeedback(null);
  };

  const handleCheckOrder = () => {
    const isCorrect = itemsInOrder.every((item, idx) => item.orderIndex === idx);
    if (isCorrect) {
      setFeedback({ text: step.completionFeedback, isComplete: true });
    } else {
      setFeedback({
        text: 'One or more steps are out of order. Try moving the first step to position 1.',
        isComplete: false,
      });
    }
  };

  return (
    <div className="space-y-5">
      <ol className="space-y-3">
        {itemsInOrder.map((item, idx) => (
          <li
            key={item.id}
            className="flex flex-col gap-3 rounded-[14px] border-2 border-[var(--pipkin-border-strong)] bg-[var(--pipkin-surface)] p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--pipkin-ochre)] font-bold text-[var(--pipkin-ink)]">
                {idx + 1}
              </span>
              <div className="w-20 shrink-0 rounded-[10px] bg-[var(--pipkin-page)] p-1">
                <Illustration name={item.illustration} alt={item.illustrationAlt} />
              </div>
              <span className="font-bold text-[var(--pipkin-ink)]">{item.label}</span>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => moveItem(idx, -1)}
                aria-label={`Move "${item.label}" earlier to step ${idx}`}
                className="pipkin-btn pipkin-btn-secondary min-h-[48px] px-4 text-sm"
              >
                Move earlier
              </button>
              <button
                type="button"
                disabled={idx === itemsInOrder.length - 1}
                onClick={() => moveItem(idx, 1)}
                aria-label={`Move "${item.label}" later to step ${idx + 2}`}
                className="pipkin-btn pipkin-btn-secondary min-h-[48px] px-4 text-sm"
              >
                Move later
              </button>
            </div>
          </li>
        ))}
      </ol>

      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={handleCheckOrder} className="pipkin-btn pipkin-btn-primary">
          <CheckIcon size={20} />
          <span>Check order</span>
        </button>
      </div>

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className={`rounded-[12px] border p-4 font-bold ${
            feedback.isComplete
              ? 'border-[var(--pipkin-forest)] bg-[var(--pipkin-success-soft)] text-[var(--pipkin-success)]'
              : 'border-[var(--pipkin-border)] bg-[var(--pipkin-ochre)] text-[var(--pipkin-ink)]'
          }`}
        >
          {feedback.text}
        </div>
      )}
    </div>
  );
}
