'use client';

import type { AudioPreference } from '@/types';

export interface SpeechResult {
  spoke: boolean;
  reason?: 'audio-off' | 'unsupported' | 'empty';
}

// Preferred natural/warm English voice names across macOS, iOS, Chrome, Edge, and Android
const PREFERRED_VOICE_PATTERNS = [
  /samantha.*enhanced/i,
  /samantha.*premium/i,
  /karen.*enhanced/i,
  /moira.*enhanced/i,
  /google us english/i,
  /google uk english female/i,
  /microsoft aria.*natural/i,
  /microsoft jenny.*natural/i,
  /samantha/i,
  /ava/i,
  /allison/i,
  /karen/i,
  /moira/i,
  /daniel/i,
  /natural/i,
  /enhanced/i,
];

let cachedVoice: SpeechSynthesisVoice | null = null;
let activeUtteranceId = 0;
let activeAudioElement: HTMLAudioElement | null = null;

// Add symbol IDs here once custom recorded clips are placed in /public/audio/en/<id>.mp3
const RECORDED_AUDIO_IDS = new Set<string>();

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.speechSynthesis !== 'undefined' &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

function selectBestVoice(): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  const englishVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  const pool = englishVoices.length > 0 ? englishVoices : voices;

  for (const pattern of PREFERRED_VOICE_PATTERNS) {
    const match = pool.find((v) => pattern.test(v.name));
    if (match) return match;
  }

  // Prefer local service voices over slow remote fallbacks for instant tap-to-speak latency
  const localEnglish = pool.find((v) => v.localService);
  return localEnglish ?? pool[0] ?? null;
}

export function warmUpSpeechVoices(): void {
  if (!isSpeechSupported()) return;
  cachedVoice = selectBestVoice();
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoice = selectBestVoice();
  };
}

export function stopSpeech(): void {
  activeUtteranceId += 1;
  if (activeAudioElement) {
    try {
      activeAudioElement.pause();
      activeAudioElement.currentTime = 0;
    } catch {
      // ignore
    }
    activeAudioElement = null;
  }
  if (isSpeechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

export function speakText(
  text: string,
  audioPreference: AudioPreference,
  onStart?: () => void,
  onEnd?: () => void,
  options?: { clipId?: string; rate?: number },
): SpeechResult {
  if (audioPreference === 'off') {
    return { spoke: false, reason: 'audio-off' };
  }

  const trimmed = text.trim();
  if (!trimmed) {
    return { spoke: false, reason: 'empty' };
  }

  stopSpeech();
  const currentId = activeUtteranceId;

  // Use zero-latency local recorded audio clip if available for this tile
  if (options?.clipId && RECORDED_AUDIO_IDS.has(options.clipId) && typeof Audio !== 'undefined') {
    try {
      const audio = new Audio(`/audio/en/${options.clipId}.mp3`);
      activeAudioElement = audio;
      audio.onplay = () => {
        if (currentId === activeUtteranceId) onStart?.();
      };
      audio.onended = () => {
        if (currentId === activeUtteranceId) onEnd?.();
      };
      audio.onerror = () => {
        if (currentId === activeUtteranceId) onEnd?.();
      };
      void audio.play();
      return { spoke: true };
    } catch {
      // Fall through to Web Speech API
    }
  }

  if (!isSpeechSupported()) {
    return { spoke: false, reason: 'unsupported' };
  }

  try {
    // Unstick paused speech engines (common in Chrome/Safari after idle time)
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }

    const utterance = new window.SpeechSynthesisUtterance(trimmed);
    const bestVoice = cachedVoice ?? selectBestVoice();
    if (bestVoice) {
      cachedVoice = bestVoice;
      utterance.voice = bestVoice;
      utterance.lang = bestVoice.lang;
    } else {
      utterance.lang = 'en-US';
    }

    utterance.rate = options?.rate ?? 0.92;
    utterance.pitch = 1.02;
    utterance.volume = 1.0;

    utterance.onstart = () => {
      if (currentId === activeUtteranceId) onStart?.();
    };
    utterance.onend = () => {
      if (currentId === activeUtteranceId) onEnd?.();
    };
    utterance.onerror = () => {
      if (currentId === activeUtteranceId) onEnd?.();
    };

    window.speechSynthesis.speak(utterance);
    return { spoke: true };
  } catch {
    if (currentId === activeUtteranceId) onEnd?.();
    return { spoke: false, reason: 'unsupported' };
  }
}
