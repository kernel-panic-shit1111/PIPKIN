'use client';

import type { AudioPreference } from '@/types';

export interface SpeechResult {
  spoke: boolean;
  reason?: 'audio-off' | 'unsupported' | 'empty';
}

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.speechSynthesis !== 'undefined' &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

export function stopSpeech(): void {
  if (isSpeechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore browser synthesis cancel errors
    }
  }
}

export function speakText(
  text: string,
  audioPreference: AudioPreference,
  onStart?: () => void,
  onEnd?: () => void,
): SpeechResult {
  if (audioPreference === 'off') {
    return { spoke: false, reason: 'audio-off' };
  }

  const trimmed = text.trim();
  if (!trimmed) {
    return { spoke: false, reason: 'empty' };
  }

  if (!isSpeechSupported()) {
    return { spoke: false, reason: 'unsupported' };
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(trimmed);
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    utterance.pitch = 1.0;

    if (onStart) {
      utterance.onstart = onStart;
    }
    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }

    window.speechSynthesis.speak(utterance);
    return { spoke: true };
  } catch {
    if (onEnd) onEnd();
    return { spoke: false, reason: 'unsupported' };
  }
}
