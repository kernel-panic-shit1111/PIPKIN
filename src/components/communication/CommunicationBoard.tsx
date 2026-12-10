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
import {
  isSpeechSupported,
  speakText,
  stopSpeech,
  VOICE_PRESETS,
  warmUpSpeechVoices,
} from '@/lib/speech/speech';
import type { CommunicationCategoryId, CommunicationSymbol, VoicePreset } from '@/types';

interface MessageToken {
  uid: string;
  symbol: CommunicationSymbol;
}

export function CommunicationBoard() {
  const { learner, preferences, isSignedIn } = useLearnerContext();
  const [activeCategory, setActiveCategory] = useState<'all' | CommunicationCategoryId>('all');
  const [selectedVoicePreset, setSelectedVoicePreset] = useState<VoicePreset>(
    preferences.voicePreset ?? 'warm-storyteller',
  );
  const [speakingSymbolId, setSpeakingSymbolId] = useState<string | null>(null);
  const [lastTappedId, setLastTappedId] = useState<string | null>(null);
  const [sentenceModeOpen, setSentenceModeOpen] = useState(false);
  const [message, setMessage] = useState<MessageToken[]>([]);
  const [speakingSentence, setSpeakingSentence] = useState(false);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);
  const [speechSupported, setSpeechSupported] = useState(true);
  const loggedRef = useRef(false);
  const tokenCounterRef = useRef(0);

  useEffect(() => {
    setSpeechSupported(isSpeechSupported());
    warmUpSpeechVoices();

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

  // Merge built-in symbols (with caregiver renames) + caregiver's custom tiles
  const allMergedSymbols = useMemo<CommunicationSymbol[]>(() => {
    const overrides = preferences.communicationLabelOverrides ?? {};
    const builtIn = COMMUNICATION_SYMBOLS.filter((s) => !hiddenSet.has(s.id)).map((sym) => {
      const renamed = overrides[sym.id]?.trim();
      if (!renamed) return sym;
      return {
        ...sym,
        label: renamed,
        spokenText: renamed,
      };
    });

    const custom: CommunicationSymbol[] = (preferences.customCommunicationSymbols ?? []).map(
      (c) => ({
        id: c.id,
        label: c.label,
        spokenText: c.spokenText || c.label,
        category: c.category,
        illustration: c.illustration,
        illustrationAlt: `${c.label} picture tile`,
      }),
    );

    return [...custom, ...builtIn];
  }, [hiddenSet, preferences.communicationLabelOverrides, preferences.customCommunicationSymbols]);

  const visibleSymbols = useMemo(() => {
    if (activeCategory === 'all') return allMergedSymbols;
    return allMergedSymbols.filter((s) => s.category === activeCategory);
  }, [activeCategory, allMergedSymbols]);

  const speakSymbol = (symbol: CommunicationSymbol) => {
    setLastTappedId(symbol.id);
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
      {
        clipId: symbol.id,
        voicePreset: selectedVoicePreset,
        voiceName:
          selectedVoicePreset === preferences.voicePreset ? preferences.voiceName : undefined,
      },
    );

    if (!result.spoke) {
      setSpeakingSymbolId(null);
      if (result.reason === 'unsupported') {
        setSpeechNotice(
          'Spoken audio is not available in this browser. The tapped tile stays highlighted.',
        );
      }
    }
  };

  const handleTileTap = (symbol: CommunicationSymbol) => {
    speakSymbol(symbol);

    if (sentenceModeOpen) {
      tokenCounterRef.current += 1;
      setMessage((prev) => [
        ...prev,
        { uid: `${symbol.id}-${tokenCounterRef.current}`, symbol },
      ]);
    }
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
      {
        voicePreset: selectedVoicePreset,
        voiceName:
          selectedVoicePreset === preferences.voicePreset ? preferences.voiceName : undefined,
      },
    );

    if (!result.spoke) {
      setSpeakingSentence(false);
      if (result.reason === 'audio-off') {
        setSpeechNotice('Audio is turned off in learner preferences.');
      } else if (result.reason === 'unsupported') {
        setSpeechNotice('Speech output is not available in this browser.');
      }
    }
  };

  const isFocusedSingleScreen =
    preferences.focusedStartOnly && preferences.startScreen !== 'home';

  return (
    <div className="space-y-4">
      <h1 className="sr-only">Communication Board</h1>

      {/* Compact Top Bar: Back (if not focused), Make a sentence button up top, small caregiver tip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          {!isFocusedSingleScreen && (
            <Link href="/learn" className="pipkin-btn pipkin-btn-secondary text-sm">
              <BackIcon size={20} />
              <span>Back to Home</span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => setSentenceModeOpen((open) => !open)}
            aria-expanded={sentenceModeOpen}
            className={`pipkin-btn text-sm ${
              sentenceModeOpen ? 'pipkin-btn-primary' : 'pipkin-btn-secondary'
            }`}
          >
            <span>{sentenceModeOpen ? 'Close sentence area' : 'Make a sentence'}</span>
          </button>

          {preferences.audioPreference !== 'off' && speechSupported && (
            <label className="inline-flex items-center gap-2 rounded-[10px] border border-[var(--pipkin-border-strong)] bg-[var(--pipkin-surface)] px-3 min-h-[48px] text-sm font-bold text-[var(--pipkin-ink)]">
              <span className="text-xs text-[var(--pipkin-muted-ink)]">Voice:</span>
              <select
                aria-label="Choose voice style"
                value={selectedVoicePreset}
                onChange={(e) => {
                  const next = e.target.value as VoicePreset;
                  setSelectedVoicePreset(next);
                  speakText('Hello!', preferences.audioPreference, undefined, undefined, {
                    voicePreset: next,
                  });
                }}
                className="bg-transparent font-bold text-[var(--pipkin-ink)] cursor-pointer focus:outline-none"
              >
                {VOICE_PRESETS.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.label}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {preferences.audioPreference === 'off' && (
            <span className="inline-flex items-center gap-1.5 rounded-[10px] border border-[var(--pipkin-border)] bg-[var(--pipkin-surface)] px-3 py-1.5 text-xs font-bold text-[var(--pipkin-muted-ink)]">
              <AudioOffIcon size={16} />
              <span>Silent mode</span>
            </span>
          )}
          <p className="pipkin-optional-detail text-xs text-[var(--pipkin-muted-ink)]">
            Caregiver note: Tapping any tile speaks immediately.
          </p>
        </div>
      </div>

      {/* Optional Sentence Area at the Top — Only Visible When Needed */}
      {sentenceModeOpen && (
        <section
          aria-label="Sentence area"
          className="pipkin-card border-2 border-[var(--pipkin-forest)] p-4 sm:p-5 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[var(--pipkin-ink)]">Sentence area</h2>
            <div className="flex flex-wrap items-center gap-2">
              {preferences.audioPreference !== 'off' && (
                <button
                  type="button"
                  onClick={handleSpeakSentence}
                  disabled={message.length === 0 || !speechSupported}
                  aria-pressed={speakingSentence}
                  className="pipkin-btn pipkin-btn-primary"
                >
                  <AudioIcon size={20} />
                  <span>{speakingSentence ? 'Stop speaking' : 'Speak sentence'}</span>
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
            className="min-h-[88px] rounded-[12px] border border-[var(--pipkin-border)] bg-[var(--pipkin-page)] p-3"
          >
            {message.length === 0 ? (
              <p className="py-4 text-center text-sm text-[var(--pipkin-muted-ink)]">
                Tap tiles below to put words together here.
              </p>
            ) : (
              <div className="space-y-3">
                <p className="text-lg font-bold text-[var(--pipkin-ink)]">
                  {assembledDisplayText}
                </p>
                <ul className="flex flex-wrap gap-3">
                  {message.map((token, idx) => (
                    <li
                      key={token.uid}
                      className="flex flex-col items-center gap-1.5 rounded-[12px] border border-[var(--pipkin-border-strong)] bg-[var(--pipkin-surface)] p-2.5 min-w-[108px]"
                    >
                      <div className="w-14">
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

      {speechNotice && (
        <p role="status" className="text-sm text-[var(--pipkin-muted-ink)]">
          {speechNotice}
        </p>
      )}

      {/* Main Rock-Solid Speaking Tiles Grid */}
      {visibleSymbols.length === 0 ? (
        <div className="pipkin-card p-6 text-center space-y-2">
          <p className="font-bold text-[var(--pipkin-ink)]">No tiles shown in this category.</p>
          <p className="text-sm text-[var(--pipkin-muted-ink)]">
            Choose &ldquo;All tiles&rdquo; or add custom tiles in Learner Preferences.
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
            const isLastTapped = lastTappedId === sym.id;
            return (
              <button
                key={sym.id}
                type="button"
                onClick={() => handleTileTap(sym)}
                aria-label={`Speak: ${sym.label}`}
                aria-pressed={isSpeakingThis}
                className={`relative flex flex-col items-center justify-between gap-2.5 rounded-[16px] border-2 p-4 min-h-[156px] text-center cursor-pointer ${
                  isSpeakingThis
                    ? 'border-[var(--pipkin-forest)] bg-[var(--pipkin-sage)] ring-2 ring-[var(--pipkin-forest)]'
                    : isLastTapped
                      ? 'border-[var(--pipkin-forest)] bg-[var(--pipkin-surface)]'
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
