'use client';

import React, { useEffect, useState } from 'react';
import { AudioIcon, AudioOffIcon } from '@/components/illustrations/BrandIcons';
import { useLearnerContext } from '@/components/accessibility/LearnerContext';
import { isSpeechSupported, speakText, stopSpeech, warmUpSpeechVoices } from '@/lib/speech/speech';
import type { AudioPreference } from '@/types';

interface AudioButtonProps {
  text: string;
  audioPreference: AudioPreference;
  label?: string;
  className?: string;
}

export function AudioButton({
  text,
  audioPreference,
  label = 'Listen',
  className = '',
}: AudioButtonProps) {
  const { preferences } = useLearnerContext();
  const [speaking, setSpeaking] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSupported(isSpeechSupported());
    warmUpSpeechVoices();
    return () => {
      stopSpeech();
    };
  }, []);

  if (audioPreference === 'off') {
    return (
      <span
        className={`inline-flex items-center gap-2 rounded-[10px] border border-[var(--pipkin-border)] bg-[var(--pipkin-surface-subtle)] px-3 py-2 text-sm text-[var(--pipkin-muted-ink)] ${className}`}
        aria-label="Audio is turned off in learner preferences"
      >
        <AudioOffIcon size={18} />
        <span>Audio off</span>
      </span>
    );
  }

  const handleToggle = () => {
    setNotice(null);
    if (speaking) {
      stopSpeech();
      setSpeaking(false);
      return;
    }

    const result = speakText(
      text,
      audioPreference,
      () => setSpeaking(true),
      () => setSpeaking(false),
      { voicePreset: preferences.voicePreset, voiceName: preferences.voiceName },
    );

    if (!result.spoke) {
      setSpeaking(false);
      if (result.reason === 'unsupported') {
        setNotice('Spoken audio is not available in this browser. All text is shown on screen.');
      }
    }
  };

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={handleToggle}
        disabled={!supported}
        aria-pressed={speaking}
        className={`pipkin-btn ${
          audioPreference === 'on' ? 'pipkin-btn-primary' : 'pipkin-btn-secondary'
        } ${className}`}
      >
        <AudioIcon size={20} />
        <span>{speaking ? 'Stop audio' : label}</span>
      </button>
      {!supported && (
        <span className="text-xs text-[var(--pipkin-muted-ink)]">
          Browser speech unavailable; text is always visible.
        </span>
      )}
      {notice && (
        <span role="status" className="text-xs text-[var(--pipkin-muted-ink)]">
          {notice}
        </span>
      )}
    </div>
  );
}
