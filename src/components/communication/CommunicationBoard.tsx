'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  AudioIcon,
  AudioOffIcon,
  BackIcon,
  CloseIcon,
  RepeatIcon,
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

type BoardMode = 'instant' | 'sentence';

export function CommunicationBoard() {
  const { learner, preferences, isSignedIn } = useLearnerContext();
  const [boardMode, setBoardMode] = useState<BoardMode>('instant');
  const [activeCategory, setActiveCategory] = useState<'all' | CommunicationCategoryId>('all');
  const [lastSpoken, setLastSpoken] = useState<CommunicationSymbol | null>(null);
  const [speakingSymbolId, setSpeakingSymbolId] = useState<string | null>(null);
  const [message, setMessage] = useState<MessageToken[]>([]);
  const [speakingSentence, setSpeakingSentence] = useState(false);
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

  const speakSymbolImmediately = (symbol: CommunicationSymbol) => {
    setLastSpoken(symbol);
    setSpeechNotice(null);

    if (preferences.audioPreference === 'off') {
      setSpeakingSymbolId(null);
      return;
    }

    const result = speakText(
      symbol.spokenText,
      preferences.audioPreference,
      () => setSpeakingSymbolId(symbol.id),
      () => setSpeakingSymbolId((current) => (current === symbol.id ? null : current)),
    );

    if (!result.spoke) {
      setSpeakingSymbolId(null);
      if (result.reason === 'unsupported') {
        setSpeechNotice(
          'Speech output is not available in this browser. The tapped picture and words are shown above.',
        );
      }
    }
  };

  const handleTilePress = (symbol: CommunicationSymbol) => {
    if (boardMode === 'instant') {
      speakSymbolImmediately(symbol);
      return;
    }

    // Sentence-building mode: append to message strip AND optionally speak the tapped word
    tokenCounterRef.current += 1;
    setMessage((prev) => [
      ...prev,
      { uid: `${symbol.id}-${tokenCounterRef.current}`, symbol },
    ]);
    speakSymbolImmediately(symbol);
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
    setSpeakingSentence(false);
    setSpeakingSymbolId(null);
    setMessage([]);
    setSpeechNotice(null);
  };

  const assembledSpokenText = message.map((m) => m.symbol.spokenText).join(' ');
  const assembledDisplayText = message.map((m) => m.symbol.label).join(' · ');

  const handleSpeakSentence = () => {
    setSpeechNotice(null);
    if (message.length === 0) return;

    if (speakingSentence) {
      stopSpeech();
      setSpeakingSentence(false);
      return;
    }

    const result = speakText(
      assembledSpokenText,
      preferences.audioPreference,
      () => setSpeakingSentence(true),
      () => setSpeakingSentence(false),
    );

    if (!result.spoke) {
      setSpeakingSentence(false);
      if (result.reason === 'audio-off') {
        setSpeechNotice(
          'Audio is turned off in learner preferences. Your message stays visible on screen.',
        );
      } else if (result.reason === 'unsupported') {
        setSpeechNotice(
          'Speech output is not available in this browser. Show the message strip on screen instead.',
        );
      }
    }
  };

  const isFocusedSingleScreen =
    preferences.focusedStartOnly && preferences.startScreen !== 'home';

  return (
    <div className="space-y-5">
      {!isFocusedSingleScreen && (
        <div>
          <Link href="/learn" className="pipkin-btn pipkin-btn-secondary text-sm">
            <BackIcon size={20} />
            <span>Back to Home</span>
          </Link>
        </div>
      )}

      {/* Calm Top Row: Title + Simple Mode Toggle */}
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <h1 className="font-bold text-[var(--pipkin-ink)]">Tap to speak</h1>
          <p className="pipkin-optional-detail text-sm text-[var(--pipkin-muted-ink)]">
            {boardMode === 'instant'
              ? 'Tap any picture tile and Pipkin speaks it right away.'
              : 'Tap pictures to combine words into a message strip.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {preferences.audioPreference === 'off' && (
            <span className="inline-flex items-center gap-1.5 rounded-[10px] border border-[var(--pipkin-border)] bg-[var(--pipkin-surface)] px-3 py-2 text-xs font-bold text-[var(--pipkin-muted-ink)]">
              <AudioOffIcon size={16} />
              <span>Silent mode</span>
            </span>
          )}

          <div
            role="group"
            aria-label="Communication board mode"
            className="inline-flex rounded-[12px] border border-[var(--pipkin-border-strong)] bg-[var(--pipkin-surface)] p-1"
          >
            <button
              type="button"
              onClick={() => {
                setBoardMode('instant');
                setSpeechNotice(null);
              }}
              aria-pressed={boardMode === 'instant'}
              className={`min-h-[40px] rounded-[9px] px-3 text-xs font-bold cursor-pointer ${
                boardMode === 'instant'
                  ? 'bg-[var(--pipkin-forest)] text-white'
                  : 'text-[var(--pipkin-ink)] hover:bg-[var(--pipkin-sage)]'
              }`}
            >
              Tap to speak
            </button>
            <button
              type="button"
              onClick={() => {
                setBoardMode('sentence');
                setSpeechNotice(null);
              }}
              aria-pressed={boardMode === 'sentence'}
              className={`min-h-[40px] rounded-[9px] px-3 text-xs font-bold cursor-pointer ${
                boardMode === 'sentence'
                  ? 'bg-[var(--pipkin-forest)] text-white'
                  : 'text-[var(--pipkin-ink)] hover:bg-[var(--pipkin-sage)]'
              }`}
            >
              Build sentence
            </button>
          </div>
        </div>
      </header>

      {/* Instant Tap-to-Speak Active Banner (compact, only appears once a tile is tapped) */}
      {boardMode === 'instant' && lastSpoken && (
        <section
          aria-live="polite"
          aria-label="Current spoken tile"
          className="pipkin-card border-2 border-[var(--pipkin-forest)] bg-[var(--pipkin-sage)] p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3.5">
            <div className="w-16 shrink-0 rounded-[10px] bg-[var(--pipkin-surface)] p-1 border border-[var(--pipkin-border)]">
              <Illustration name={lastSpoken.illustration} alt={lastSpoken.illustrationAlt} />
            </div>
            <div>
              <p className="text-xs font-bold text-[var(--pipkin-forest)]">
                {speakingSymbolId === lastSpoken.id ? 'Speaking now' : 'Selected'}
              </p>
              <p className="text-2xl font-bold text-[var(--pipkin-ink)]">{lastSpoken.label}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {preferences.audioPreference !== 'off' && speechSupported && (
              <button
                type="button"
                onClick={() => speakSymbolImmediately(lastSpoken)}
                className="pipkin-btn pipkin-btn-primary"
              >
                <RepeatIcon size={20} />
                <span>Say again</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                stopSpeech();
                setSpeakingSymbolId(null);
                setLastSpoken(null);
              }}
              className="pipkin-btn pipkin-btn-secondary"
              aria-label="Clear selected tile"
            >
              <CloseIcon size={18} />
              <span>Clear</span>
            </button>
          </div>
        </section>
      )}

      {/* Optional Sentence-Building Strip (only when user switches to Build sentence) */}
      {boardMode === 'sentence' && (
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
                  onClick={handleSpeakSentence}
                  disabled={message.length === 0 || !speechSupported}
                  aria-pressed={speakingSentence}
                  className="pipkin-btn pipkin-btn-primary"
                >
                  <AudioIcon size={20} />
                  <span>{speakingSentence ? 'Stop speaking' : 'Speak all'}</span>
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
            className="min-h-[96px] rounded-[12px] border border-[var(--pipkin-border)] bg-[var(--pipkin-page)] p-3"
          >
            {message.length === 0 ? (
              <p className="py-5 text-center text-[var(--pipkin-muted-ink)]">
                Tap pictures below to build a sentence here.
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
        </section>
      )}

      {speechNotice && (
        <p role="status" className="text-sm text-[var(--pipkin-muted-ink)]">
          {speechNotice}
        </p>
      )}

      {/* Simple Category Filter Pills */}
      <nav aria-label="Symbol categories" className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveCategory('all')}
          aria-pressed={activeCategory === 'all'}
          className={`pipkin-btn min-h-[44px] px-4 text-sm ${
            activeCategory === 'all' ? 'pipkin-btn-primary' : 'pipkin-btn-secondary'
          }`}
        >
          All tiles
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

      {/* Big, Ultra-Simple Speaking Tiles Grid */}
      {visibleSymbols.length === 0 ? (
        <div className="pipkin-card p-6 text-center space-y-2">
          <p className="font-bold text-[var(--pipkin-ink)]">No tiles shown in this category.</p>
          <p className="text-sm text-[var(--pipkin-muted-ink)]">
            Choose &ldquo;All tiles&rdquo; or ask a caregiver to turn symbols on in Preferences.
          </p>
        </div>
      ) : (
        <section
          aria-label="Speaking picture tiles"
          className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4"
        >
          {visibleSymbols.map((sym) => {
            const catMeta = COMMUNICATION_CATEGORIES.find((c) => c.id === sym.category);
            const isSpeakingThis = speakingSymbolId === sym.id;
            const isLastTapped = boardMode === 'instant' && lastSpoken?.id === sym.id;
            return (
              <button
                key={sym.id}
                type="button"
                onClick={() => handleTilePress(sym)}
                aria-label={
                  boardMode === 'instant'
                    ? `Speak: ${sym.label}`
                    : `Add ${sym.label} to sentence`
                }
                className={`flex flex-col items-center justify-between gap-2.5 rounded-[16px] border-2 p-4 min-h-[152px] text-center cursor-pointer ${
                  isSpeakingThis || isLastTapped
                    ? 'border-[var(--pipkin-forest)] bg-[var(--pipkin-sage)]'
                    : 'border-[var(--pipkin-border-strong)] bg-[var(--pipkin-surface)] hover:border-[var(--pipkin-forest)]'
                }`}
              >
                <div
                  className="w-28 rounded-[12px] p-1.5"
                  style={{ backgroundColor: catMeta?.surfaceBg ?? '#F6F5F0' }}
                >
                  <Illustration name={sym.illustration} alt={sym.illustrationAlt} />
                </div>
                <span className="text-lg font-bold text-[var(--pipkin-ink)] leading-snug">
                  {sym.label}
                </span>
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
