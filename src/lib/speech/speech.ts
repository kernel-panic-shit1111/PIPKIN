'use client';

import type { AudioPreference, VoicePreset } from '@/types';

export interface SpeechResult {
  spoke: boolean;
  reason?: 'audio-off' | 'unsupported' | 'empty';
}

export interface VoicePresetConfig {
  id: VoicePreset;
  label: string;
  description: string;
  rate: number;
  pitch: number;
  patterns: RegExp[];
}

export const VOICE_PRESETS: VoicePresetConfig[] = [
  {
    id: 'warm-storyteller',
    label: 'Warm & Friendly',
    description: 'Clear, expressive everyday voice with natural pacing.',
    rate: 0.94,
    pitch: 1.06,
    patterns: [
      /samantha.*enhanced/i,
      /samantha.*premium/i,
      /google us english/i,
      /microsoft aria.*natural/i,
      /microsoft jenny.*natural/i,
      /samantha/i,
      /ava/i,
      /allison/i,
      /karen/i,
      /natural/i,
    ],
  },
  {
    id: 'bright-friend',
    label: 'Cheerful & Playful',
    description: 'Livelier, brighter tone with upbeat energy for tiles and play.',
    rate: 1.02,
    pitch: 1.24,
    patterns: [
      /flo.*english/i,
      /shelley.*english/i,
      /sandy.*english/i,
      /tessa/i,
      /zoe/i,
      /victoria/i,
      /kathy/i,
      /google uk english female/i,
      /samantha/i,
      /karen/i,
    ],
  },
  {
    id: 'calm-gentle',
    label: 'Soft & Unhurried',
    description: 'Gentle, slower voice suited for quiet or sensory-sensitive moments.',
    rate: 0.84,
    pitch: 0.96,
    patterns: [
      /moira.*enhanced/i,
      /serena/i,
      /martha/i,
      /moira/i,
      /karen.*enhanced/i,
      /karen/i,
      /fiona/i,
      /kate/i,
      /google uk english female/i,
    ],
  },
  {
    id: 'deep-steady',
    label: 'Warm & Steady (Lower)',
    description: 'Clear, grounded lower-register voice.',
    rate: 0.92,
    pitch: 0.92,
    patterns: [
      /daniel.*enhanced/i,
      /rishi/i,
      /daniel/i,
      /oliver/i,
      /arthur/i,
      /alex/i,
      /aaron/i,
      /google uk english male/i,
      /microsoft guy.*natural/i,
      /reed.*english/i,
      /eddy.*english/i,
    ],
  },
];

let cachedVoices: SpeechSynthesisVoice[] = [];
let activeUtteranceId = 0;
let activeAudioElement: HTMLAudioElement | null = null;
let externalTtsEnabled: boolean | null = null;
let externalTtsProbeStarted = false;
const externalAudioCache = new Map<string, string>();

// Add symbol IDs here once custom recorded clips are placed in /public/audio/en/<id>.mp3
const RECORDED_AUDIO_IDS = new Set<string>();

function probeExternalTts(): void {
  if (typeof window === 'undefined' || externalTtsProbeStarted) return;
  externalTtsProbeStarted = true;
  void fetch('/api/tts')
    .then((r) => (r.ok ? r.json() : { enabled: false }))
    .then((data) => {
      externalTtsEnabled = Boolean(data?.enabled);
    })
    .catch(() => {
      externalTtsEnabled = false;
    });
}

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.speechSynthesis !== 'undefined' &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

function loadVoices(): SpeechSynthesisVoice[] {
  if (!isSpeechSupported()) return [];
  const voices = window.speechSynthesis.getVoices();
  if (voices && voices.length > 0) {
    cachedVoices = voices;
  }
  return cachedVoices;
}

export function getAvailableEnglishVoices(): SpeechSynthesisVoice[] {
  const voices = loadVoices();
  const english = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  // Exclude novelty/robotic macOS voices from the dropdown
  const novelty = /^(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox)/i;
  return english.filter((v) => !novelty.test(v.name));
}

function selectVoiceForPreset(
  preset: VoicePreset,
  explicitVoiceName?: string,
): { voice: SpeechSynthesisVoice | null; config: VoicePresetConfig } {
  const config = VOICE_PRESETS.find((p) => p.id === preset) ?? VOICE_PRESETS[0];
  const voices = loadVoices();
  if (voices.length === 0) return { voice: null, config };

  if (explicitVoiceName) {
    const exact = voices.find((v) => v.name === explicitVoiceName);
    if (exact) return { voice: exact, config };
  }

  const englishVoices = getAvailableEnglishVoices();
  const pool = englishVoices.length > 0 ? englishVoices : voices;

  for (const pattern of config.patterns) {
    const match = pool.find((v) => pattern.test(v.name));
    if (match) return { voice: match, config };
  }

  const localEnglish = pool.find((v) => v.localService);
  return { voice: localEnglish ?? pool[0] ?? null, config };
}

export function warmUpSpeechVoices(onVoicesReady?: (voices: SpeechSynthesisVoice[]) => void): void {
  probeExternalTts();
  if (!isSpeechSupported()) return;
  const initial = getAvailableEnglishVoices();
  if (initial.length > 0 && onVoicesReady) {
    onVoicesReady(initial);
  }
  window.speechSynthesis.onvoiceschanged = () => {
    const updated = getAvailableEnglishVoices();
    if (onVoicesReady) onVoicesReady(updated);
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
  options?: {
    clipId?: string;
    rate?: number;
    voicePreset?: VoicePreset;
    voiceName?: string;
  },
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
  const preset = options?.voicePreset ?? 'warm-storyteller';

  const playBlobOrUrl = (url: string, fallbackToBrowser: boolean) => {
    const audio = new Audio(url);
    activeAudioElement = audio;
    audio.onplay = () => {
      if (currentId === activeUtteranceId) onStart?.();
    };
    audio.onended = () => {
      if (currentId === activeUtteranceId) onEnd?.();
    };
    audio.onerror = () => {
      if (currentId !== activeUtteranceId) return;
      if (fallbackToBrowser) {
        speakWithBrowser(trimmed, preset, currentId, onStart, onEnd, options);
      } else {
        onEnd?.();
      }
    };
    void audio.play().catch(() => {
      if (currentId !== activeUtteranceId) return;
      if (fallbackToBrowser) {
        speakWithBrowser(trimmed, preset, currentId, onStart, onEnd, options);
      } else {
        onEnd?.();
      }
    });
  };

  // 1. Zero-latency local recorded audio clip if available for this tile
  if (options?.clipId && RECORDED_AUDIO_IDS.has(options.clipId) && typeof Audio !== 'undefined') {
    playBlobOrUrl(`/audio/en/${options.clipId}.mp3`, true);
    return { spoke: true };
  }

  // 2. External AI voice (/api/tts — ElevenLabs or OpenAI) with instant client-side cache
  probeExternalTts();
  if (externalTtsEnabled && typeof Audio !== 'undefined') {
    const cacheKey = `${preset}:${trimmed.toLowerCase()}`;
    const cachedUrl = externalAudioCache.get(cacheKey);
    if (cachedUrl) {
      playBlobOrUrl(cachedUrl, true);
      return { spoke: true };
    }

    onStart?.();
    void fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: trimmed, voicePreset: preset }),
    })
      .then(async (res) => {
        if (!res.ok) throw new Error('TTS failed');
        const blob = await res.blob();
        const objectUrl = URL.createObjectURL(blob);
        externalAudioCache.set(cacheKey, objectUrl);
        if (currentId === activeUtteranceId) {
          playBlobOrUrl(objectUrl, true);
        }
      })
      .catch(() => {
        if (currentId === activeUtteranceId) {
          speakWithBrowser(trimmed, preset, currentId, onStart, onEnd, options);
        }
      });
    return { spoke: true };
  }

  return speakWithBrowser(trimmed, preset, currentId, onStart, onEnd, options);
}

function speakWithBrowser(
  trimmed: string,
  preset: VoicePreset,
  currentId: number,
  onStart?: () => void,
  onEnd?: () => void,
  options?: { rate?: number; voiceName?: string },
): SpeechResult {
  if (!isSpeechSupported()) {
    onEnd?.();
    return { spoke: false, reason: 'unsupported' };
  }

  try {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }

    const { voice, config } = selectVoiceForPreset(preset, options?.voiceName);

    const utterance = new window.SpeechSynthesisUtterance(trimmed);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = 'en-US';
    }

    utterance.rate = options?.rate ?? config.rate;
    utterance.pitch = config.pitch;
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
