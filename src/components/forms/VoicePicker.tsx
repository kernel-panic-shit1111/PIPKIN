'use client';

import React, { useEffect, useState } from 'react';
import { AudioIcon } from '@/components/illustrations/BrandIcons';
import {
  isSpeechSupported,
  speakText,
  stopSpeech,
  VOICE_PRESETS,
  warmUpSpeechVoices,
} from '@/lib/speech/speech';
import type { VoicePreset } from '@/types';

interface VoicePickerProps {
  voicePreset: VoicePreset;
  voiceName?: string;
  onChangePreset: (preset: VoicePreset) => void;
  onChangeVoiceName: (voiceName: string | undefined) => void;
}

export function VoicePicker({
  voicePreset,
  voiceName,
  onChangePreset,
  onChangeVoiceName,
}: VoicePickerProps) {
  const [deviceVoices, setDeviceVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [previewingId, setPreviewingId] = useState<string | null>(null);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setSupported(isSpeechSupported());
    warmUpSpeechVoices((voices) => setDeviceVoices(voices));
    return () => {
      stopSpeech();
    };
  }, []);

  const handlePreview = (presetId: VoicePreset, explicitVoice?: string) => {
    if (previewingId === presetId && !explicitVoice) {
      stopSpeech();
      setPreviewingId(null);
      return;
    }

    speakText(
      'Hello! Water, play, happy.',
      'on',
      () => setPreviewingId(presetId),
      () => setPreviewingId((cur) => (cur === presetId ? null : cur)),
      { voicePreset: presetId, voiceName: explicitVoice },
    );
  };

  return (
    <div className="space-y-4 pt-3 border-t border-[var(--pipkin-border)]">
      <div className="space-y-1">
        <h3 className="text-base font-bold text-[var(--pipkin-ink)]">Voice style</h3>
        <p className="text-sm text-[var(--pipkin-muted-ink)]">
          Pick a voice that sounds warm and comfortable. Tap Preview on any option to hear it.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Voice style">
        {VOICE_PRESETS.map((preset) => {
          const selected = voicePreset === preset.id;
          const isPreviewing = previewingId === preset.id;
          return (
            <div
              key={preset.id}
              className={`rounded-[14px] border-2 p-4 flex flex-col justify-between gap-3 ${
                selected
                  ? 'border-[var(--pipkin-forest)] bg-[var(--pipkin-sage)]'
                  : 'border-[var(--pipkin-border)] bg-[var(--pipkin-surface)]'
              }`}
            >
              <button
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => {
                  onChangePreset(preset.id);
                  onChangeVoiceName(undefined);
                }}
                className="text-left space-y-1 cursor-pointer"
              >
                <span className="block font-bold text-[var(--pipkin-ink)]">{preset.label}</span>
                <span className="block text-xs text-[var(--pipkin-muted-ink)]">
                  {preset.description}
                </span>
              </button>

              <div>
                <button
                  type="button"
                  disabled={!supported}
                  onClick={() => handlePreview(preset.id)}
                  className="pipkin-btn pipkin-btn-secondary min-h-[40px] px-3 py-1.5 text-xs"
                >
                  <AudioIcon size={16} />
                  <span>{isPreviewing ? 'Playing...' : 'Preview voice'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Optional specific device voice override when multiple voices are installed */}
      {deviceVoices.length > 1 && (
        <div className="max-w-md space-y-1.5 pt-1">
          <label
            htmlFor="pref-device-voice"
            className="block text-sm font-bold text-[var(--pipkin-ink)]"
          >
            Specific device voice (optional)
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <select
              id="pref-device-voice"
              value={voiceName ?? ''}
              onChange={(e) => {
                const next = e.target.value || undefined;
                onChangeVoiceName(next);
              }}
              className="pipkin-input flex-1 min-w-[200px]"
            >
              <option value="">Automatic for selected style</option>
              {deviceVoices.map((v) => (
                <option key={`${v.name}-${v.lang}`} value={v.name}>
                  {v.name} ({v.lang})
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => handlePreview(voicePreset, voiceName)}
              className="pipkin-btn pipkin-btn-secondary text-xs min-h-[46px]"
            >
              <AudioIcon size={16} />
              <span>Test</span>
            </button>
          </div>
          <p className="text-xs text-[var(--pipkin-muted-ink)]">
            Uses the voices installed on this browser or device.
          </p>
        </div>
      )}
    </div>
  );
}
