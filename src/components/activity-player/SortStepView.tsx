'use client';

import React, { useState } from 'react';
import { Illustration } from '@/components/illustrations/Illustration';
import { CheckIcon } from '@/components/illustrations/BrandIcons';
import type { ActivityStepSort } from '@/types';

interface SortStepViewProps {
  step: ActivityStepSort;
  sortedMap: Record<string, string>;
  onSortChange: (nextMap: Record<string, string>) => void;
}

export function SortStepView({ step, sortedMap, onSortChange }: SortStepViewProps) {
  const [feedback, setFeedback] = useState<string | null>(null);

  const remainingItems = step.items.filter((item) => !sortedMap[item.id]);
  const currentItem = remainingItems[0] ?? null;

  const handleChooseBucket = (bucketId: string) => {
    if (!currentItem) return;

    if (currentItem.bucketId === bucketId) {
      const next = { ...sortedMap, [currentItem.id]: bucketId };
      onSortChange(next);
      setFeedback(currentItem.feedback);
    } else {
      setFeedback(`Try the other group for ${currentItem.label}.`);
    }
  };

  return (
    <div className="space-y-6">
      {currentItem ? (
        <div className="rounded-[16px] border-2 border-[var(--pipkin-border-strong)] bg-[var(--pipkin-surface-subtle)] p-5 flex flex-col items-center gap-4 text-center">
          <p className="text-sm font-bold text-[var(--pipkin-muted-ink)]">
            Item {step.items.length - remainingItems.length + 1} of {step.items.length}
          </p>
          <div className="w-44 rounded-[14px] bg-[var(--pipkin-surface)] p-2 border border-[var(--pipkin-border)]">
            <Illustration name={currentItem.illustration} alt={currentItem.illustrationAlt} />
          </div>
          <p className="text-2xl font-bold text-[var(--pipkin-ink)]">{currentItem.label}</p>
          <p className="text-base text-[var(--pipkin-muted-ink)]">Choose which group this item belongs in:</p>

          <div className="grid w-full max-w-xl gap-4 sm:grid-cols-2">
            {step.buckets.map((bucket) => (
              <button
                key={bucket.id}
                type="button"
                onClick={() => handleChooseBucket(bucket.id)}
                className="pipkin-btn pipkin-btn-secondary flex-col gap-2 py-4 min-h-[112px] bg-[var(--pipkin-surface)]"
              >
                <div className="w-20">
                  <Illustration name={bucket.illustration} alt={bucket.illustrationAlt} decorative />
                </div>
                <span className="text-lg">{bucket.label}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div
          role="status"
          className="rounded-[14px] border-2 border-[var(--pipkin-forest)] bg-[var(--pipkin-success-soft)] p-5 text-center space-y-2"
        >
          <p className="inline-flex items-center gap-2 font-bold text-[var(--pipkin-success)]">
            <CheckIcon size={22} />
            <span>Every item has been sorted into its group.</span>
          </p>
        </div>
      )}

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-[12px] border border-[var(--pipkin-border)] bg-[var(--pipkin-sage)] p-4 font-bold text-[var(--pipkin-ink)]"
        >
          {feedback}
        </div>
      )}

      {/* Visual summary of sorted groups */}
      <div className="grid gap-4 sm:grid-cols-2">
        {step.buckets.map((bucket) => {
          const itemsInBucket = step.items.filter((i) => sortedMap[i.id] === bucket.id);
          return (
            <div
              key={bucket.id}
              className="rounded-[14px] border border-[var(--pipkin-border)] bg-[var(--pipkin-surface)] p-4 space-y-2"
            >
              <h3 className="font-bold text-[var(--pipkin-ink)]">{bucket.label}</h3>
              {itemsInBucket.length === 0 ? (
                <p className="text-sm text-[var(--pipkin-muted-ink)]">No items placed here yet.</p>
              ) : (
                <ul className="flex flex-wrap gap-2">
                  {itemsInBucket.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-[8px] bg-[var(--pipkin-sage)] px-3 py-1 text-sm font-bold text-[var(--pipkin-forest)]"
                    >
                      {item.label}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
