'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AudioIcon,
  AudioOffIcon,
  BackIcon,
  CloseIcon,
  TrashIcon,
} from '@/components/illustrations/BrandIcons';
import { Illustration } from '@/components/illustrations/Illustration';
import { useLearnerContext } from '@/components/accessibility/LearnerContext';
import {
  COMMUNICATION_CATEGORIES,
  COMMUNICATION_SYMBOLS,
} from '@/content/en/communication';
import { isSpeechSupported, speakText, stopSpeech } from '@/lib/speech/speech';
import type { CommunicationCategoryId, CommunicationSymbol } from '@/types';

interface MessageToken {
  uid: string;
  symbol: CommunicationSymbol;
}

export function CommunicationBoard() {
  const { learner, preferences, isSignedIn } = useLearnerContext();
  const [activeCategory, setActiveCategory] = useState<'all' | CommunicationCategoryId>('all');
  const [message, setMessage] = useState<MessageToken[]>([]);
  const [speaking, setSpeaking] = useState(false);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);
  const [speechSupported, setSpeechSupported] = useState(true);
  const loggedRef = useRef(false);
  const tokenCounterRef = useRef(0);

  useEffect(() => {
    setSpeechSupported(isSpeechSupported());
    if (!loggedRef.current && isSignedIn && learner) {
      loggedRef.current = true;
      void fetch(`/api/learners/${learner.id}/progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          activityId: 'communication-board',
          learningArea: 'communication',
          status: 'explored',
        }),
      }).catch(() => {});
    }
    return () => {
      stopSpeech();
    };
  }, [isSignedIn, learner]);

  const hiddenSet = useMemo(
    () => new Set(preferences.hiddenCommunicationSymbols),
    [preferences.hiddenCommunicationSymbols],
  );

  const visibleSymbols = useMemo(() => {
    const allowed = COMMUNICATION_SYMBOLS.filter((s) => !hiddenSet.has(s.id));
    if (activeCategory === 'all') return allowed;
    return allowed.filter((s) => s.category === activeCategory);
  }, [activeCategory, hiddenSet]);

  const addSymbol = (symbol: CommunicationSymbol) => {
    tokenCounterRef.current += 1;
    setMessage((prev) => [
      ...prev,
      { uid: `${symbol.id}-${tokenCounterRef.current}`, symbol },
    ]);
    setSpeechNotice(null);
  };

  const removeToken = (uid: string) => {
    setMessage((prev) => prev.filter((item) => item.uid !== uid));
  };

  const moveToken = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= message.length) return;
    setMessage((prev) => {
      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const clearMessage = () => {
    stopSpeech();
    setSpeaking(false);
    setMessage([]);
    setSpeechNotice(null);
  };

  const assembledSpokenText = message.map((m) => m.symbol.spokenText).join(' ');
  const assembledDisplayText = message.map((m) => m.symbol.label).join(' · ');

  const handleSpeak = () => {
    setSpeechNotice(null);
    if (message.length === 0) return;

    if (speaking) {
      stopSpeech();
      setSpeaking(false);
      return;
    }

    const result = speakText(
      assembledSpokenText,
      preferences.audioPreference,
      () => setSpeaking(true),
      () => setSpeaking(false),
    );

    if (!result.spoke) {
      setSpeaking(false);
      if (result.reason === 'audio-off') {
        setSpeechNotice('Audio is turned off in learner preferences. Your message stays visible on screen.');
      } else if (result.reason === 'unsupported') {
        setSpeechNotice('Speech output is not available in this browser. Show the message strip on screen instead.');
      }
    }
  };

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

      <header className="space-y-1">
        <h1 className="font-bold text-[var(--pipkin-ink)]">Communication Board</h1>
        <p className="pipkin-optional-detail text-[var(--pipkin-muted-ink)]">
          Tap pictures to build a message. You can show your message silently or press Speak.
        </p>
      </header>

      {/* Visible Message Builder Strip */}
      <section
        aria-label="Your message"
        className="pipkin-card border-2 border-[var(--pipkin-forest)] p-4 sm:p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-[var(--pipkin-ink)]">Message strip</h2>
          <div className="flex flex-wrap items-center gap-2">
            {preferences.audioPreference === 'off' ? (
              <span className="inline-flex items-center gap-2 rounded-[10px] border border-[var(--pipkin-border)] bg-[var(--pipkin-page)] px-3 py-2 text-sm text-[var(--pipkin-muted-ink)]">
                <AudioOffIcon size={18} />
                <span>Silent mode (audio off)</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={handleSpeak}
                disabled={message.length === 0 || !speechSupported}
                aria-pressed={speaking}
                className="pipkin-btn pipkin-btn-primary"
              >
                <AudioIcon size={20} />
                <span>{speaking ? 'Stop speaking' : 'Speak message'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={clearMessage}
              disabled={message.length === 0}
              className="pipkin-btn pipkin-btn-secondary"
            >
              <TrashIcon size={18} />
              <span>Clear</span>
            </button>
          </div>
        </div>

        <div
          aria-live="polite"
          className="min-h-[104px] rounded-[12px] border border-[var(--pipkin-border)] bg-[var(--pipkin-page)] p-3"
        >
          {message.length === 0 ? (
            <p className="py-6 text-center text-[var(--pipkin-muted-ink)]">
              Choose pictures below to build your message here.
            </p>
          ) : (
            <div className="space-y-3">
              <p className="text-lg font-bold text-[var(--pipkin-ink)]">{assembledDisplayText}</p>
              <ul className="flex flex-wrap gap-3">
                {message.map((token, idx) => (
                  <li
                    key={token.uid}
                    className="flex flex-col items-center gap-1.5 rounded-[12px] border border-[var(--pipkin-border-strong)] bg-[var(--pipkin-surface)] p-2.5 min-w-[112px]"
                  >
                    <div className="w-16">
                      <Illustration
                        name={token.symbol.illustration}
                        alt={token.symbol.illustrationAlt}
                      />
                    </div>
                    <span className="text-sm font-bold text-center text-[var(--pipkin-ink)]">
                      {token.symbol.label}
                    </span>
                    <div className="flex items-center gap-1 pt-1">
                      <button
                        type="button"
                        onClick={() => moveToken(idx, -1)}
                        disabled={idx === 0}
                        aria-label={`Move ${token.symbol.label} left`}
                        className="rounded-[6px] border border-[var(--pipkin-border-strong)] px-2 py-1 text-xs font-bold disabled:opacity-40 cursor-pointer"
                      >
                        &larr;
                      </button>
                      <button
                        type="button"
                        onClick={() => moveToken(idx, 1)}
                        disabled={idx === message.length - 1}
                        aria-label={`Move ${token.symbol.label} right`}
                        className="rounded-[6px] border border-[var(--pipkin-border-strong)] px-2 py-1 text-xs font-bold disabled:opacity-40 cursor-pointer"
                      >
                        &rarr;
                      </button>
                      <button
                        type="button"
                        onClick={() => removeToken(token.uid)}
                        aria-label={`Remove ${token.symbol.label}`}
                        className="rounded-[6px] border border-[var(--pipkin-danger)] px-2 py-1 text-xs font-bold text-[var(--pipkin-danger)] cursor-pointer"
                      >
                        <CloseIcon size={14} />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {speechNotice && (
          <p role="status" className="text-sm text-[var(--pipkin-muted-ink)]">
            {speechNotice}
          </p>
        )}
      </section>

      {/* Category Filter Tabs */}
      <nav aria-label="Symbol categories" className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveCategory('all')}
          aria-pressed={activeCategory === 'all'}
          className={`pipkin-btn min-h-[44px] px-4 text-sm ${
            activeCategory === 'all' ? 'pipkin-btn-primary' : 'pipkin-btn-secondary'
          }`}
        >
          All symbols
        </button>
        {COMMUNICATION_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setActiveCategory(cat.id)}
            aria-pressed={activeCategory === cat.id}
            className={`pipkin-btn min-h-[44px] px-4 text-sm ${
              activeCategory === cat.id ? 'pipkin-btn-primary' : 'pipkin-btn-secondary'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </nav>

      {/* Symbol Grid */}
      {visibleSymbols.length === 0 ? (
        <div className="pipkin-card p-6 text-center space-y-2">
          <p className="font-bold text-[var(--pipkin-ink)]">No symbols shown in this category.</p>
          <p className="text-sm text-[var(--pipkin-muted-ink)]">
            Choose &ldquo;All symbols&rdquo; or ask a caregiver to turn symbols on in Preferences.
          </p>
        </div>
      ) : (
        <section aria-label="Picture symbols" className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {visibleSymbols.map((sym) => {
            const catMeta = COMMUNICATION_CATEGORIES.find((c) => c.id === sym.category);
            return (
              <button
                key={sym.id}
                type="button"
                onClick={() => addSymbol(sym)}
                className="flex flex-col items-center justify-between gap-2 rounded-[14px] border-2 border-[var(--pipkin-border-strong)] bg-[var(--pipkin-surface)] p-3.5 min-h-[132px] text-center hover:border-[var(--pipkin-forest)] cursor-pointer"
              >
                <div
                  className="w-24 rounded-[10px] p-1"
                  style={{ backgroundColor: catMeta?.surfaceBg ?? '#F6F5F0' }}
                >
                  <Illustration name={sym.illustration} alt={sym.illustrationAlt} />
                </div>
                <span className="font-bold text-[var(--pipkin-ink)] leading-snug">{sym.label}</span>
              </button>
            );
          })}
        </section>
      )}

      <p className="pipkin-optional-detail text-xs text-[var(--pipkin-muted-ink)] pt-2">
        Pipkin&apos;s picture board is a customizable communication support, not a replacement for an
        individualized AAC evaluation or a speech-language professional.
      </p>
    </div>
  );
}
