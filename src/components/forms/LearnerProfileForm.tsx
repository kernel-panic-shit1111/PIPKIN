'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AVATAR_OPTIONS, LearnerAvatar } from '@/components/illustrations/Avatars';
import { BackIcon, ForwardIcon } from '@/components/illustrations/BrandIcons';
import { CommunicationTilesEditor } from '@/components/forms/CommunicationTilesEditor';
import { VoicePicker } from '@/components/forms/VoicePicker';
import { getStartScreenHref, LEARNING_AREAS, START_SCREEN_OPTIONS } from '@/content';
import {
  ALL_LEARNING_AREAS,
  DEFAULT_LEARNER_PREFERENCES,
  type AvatarKey,
  type CustomCommunicationSymbol,
  type LearnerPreferences,
  type LearnerProfile,
  type LearningArea,
  type StartScreenPreference,
} from '@/types';

interface LearnerProfileFormProps {
  mode: 'create' | 'edit';
  initialProfile?: LearnerProfile;
}

export function LearnerProfileForm({ mode, initialProfile }: LearnerProfileFormProps) {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [displayName, setDisplayName] = useState(initialProfile?.displayName ?? '');
  const [avatarKey, setAvatarKey] = useState<AvatarKey>(initialProfile?.avatarKey ?? 'sprout');
  const [prefs, setPrefs] = useState<LearnerPreferences>(
    initialProfile?.preferences ?? {
      ...DEFAULT_LEARNER_PREFERENCES,
      // When creating a brand-new profile, let the caregiver explicitly choose activities in Step 2
      enabledAreas: mode === 'create' ? [] : DEFAULT_LEARNER_PREFERENCES.enabledAreas,
    },
  );
  const [setupChoice, setSetupChoice] = useState<'none' | 'speaking-only' | 'custom'>(
    mode === 'edit'
      ? initialProfile?.preferences.startScreen === 'communication' &&
        initialProfile?.preferences.focusedStartOnly
        ? 'speaking-only'
        : 'custom'
      : 'none',
  );
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const trimmedName = displayName.trim();

  const toggleArea = (areaId: LearningArea) => {
    setPrefs((prev) => {
      const exists = prev.enabledAreas.includes(areaId);
      const nextAreas = exists
        ? prev.enabledAreas.filter((a) => a !== areaId)
        : [...prev.enabledAreas, areaId];
      const nextStart =
        prev.startScreen !== 'home' && !nextAreas.includes(prev.startScreen)
          ? 'home'
          : prev.startScreen;
      return {
        ...prev,
        enabledAreas: nextAreas,
        startScreen: nextStart,
        focusedStartOnly: nextStart === 'home' ? false : prev.focusedStartOnly,
      };
    });
    setStatus('idle');
    setErrorMessage(null);
  };

  const toggleSymbolVisibility = (symbolId: string) => {
    setPrefs((prev) => {
      const isHidden = prev.hiddenCommunicationSymbols.includes(symbolId);
      const nextHidden = isHidden
        ? prev.hiddenCommunicationSymbols.filter((id) => id !== symbolId)
        : [...prev.hiddenCommunicationSymbols, symbolId];
      return { ...prev, hiddenCommunicationSymbols: nextHidden };
    });
    setStatus('idle');
  };

  const handleRenameSymbol = (symbolId: string, nextLabel: string) => {
    setPrefs((prev) => {
      const nextOverrides = { ...prev.communicationLabelOverrides };
      if (!nextLabel.trim()) {
        delete nextOverrides[symbolId];
      } else {
        nextOverrides[symbolId] = nextLabel;
      }
      return { ...prev, communicationLabelOverrides: nextOverrides };
    });
    setStatus('idle');
  };

  const handleAddCustomSymbol = (symbol: CustomCommunicationSymbol) => {
    setPrefs((prev) => ({
      ...prev,
      customCommunicationSymbols: [...prev.customCommunicationSymbols, symbol],
    }));
    setStatus('idle');
  };

  const handleRemoveCustomSymbol = (symbolId: string) => {
    setPrefs((prev) => ({
      ...prev,
      customCommunicationSymbols: prev.customCommunicationSymbols.filter(
        (item) => item.id !== symbolId,
      ),
    }));
    setStatus('idle');
  };

  const handleStartScreenChange = (nextStart: StartScreenPreference) => {
    setPrefs((prev) => {
      const nextAreas =
        nextStart !== 'home' && !prev.enabledAreas.includes(nextStart)
          ? [...prev.enabledAreas, nextStart]
          : prev.enabledAreas;
      return {
        ...prev,
        startScreen: nextStart,
        focusedStartOnly: nextStart === 'home' ? false : prev.focusedStartOnly,
        enabledAreas: nextAreas,
      };
    });
    setStatus('idle');
  };

  const applyCommunicationOnlyPreset = () => {
    setSetupChoice('speaking-only');
    setPrefs((prev) => ({
      ...prev,
      startScreen: 'communication',
      focusedStartOnly: true,
      enabledAreas: ['communication'],
    }));
    setStatus('idle');
    setErrorMessage(null);
  };

  const applyCustomSelectionMode = () => {
    setSetupChoice('custom');
    setPrefs((prev) => ({
      ...prev,
      startScreen: prev.startScreen === 'communication' && prev.focusedStartOnly ? 'home' : prev.startScreen,
      focusedStartOnly: false,
    }));
    setStatus('idle');
    setErrorMessage(null);
  };

  const applyFullHomePreset = () => {
    setSetupChoice('custom');
    setPrefs((prev) => ({
      ...prev,
      startScreen: 'home',
      focusedStartOnly: false,
      enabledAreas: [...ALL_LEARNING_AREAS],
    }));
    setStatus('idle');
    setErrorMessage(null);
  };

  const handleContinueToActivities = () => {
    setErrorMessage(null);
    if (!trimmedName) {
      setErrorMessage('Please enter a nickname or first name first.');
      setStatus('error');
      return;
    }
    setStatus('idle');
    setStep(2);
  };

  const saveProfile = async (destination: 'dashboard' | 'child') => {
    setErrorMessage(null);

    if (!trimmedName) {
      setErrorMessage('Please enter a nickname or first name.');
      setStatus('error');
      setStep(1);
      return;
    }

    if (mode === 'create' && prefs.enabledAreas.length === 0) {
      setErrorMessage(
        `Please choose either Speaking tiles only or at least one activity area for ${trimmedName}.`,
      );
      setStatus('error');
      return;
    }

    setStatus('saving');

    try {
      const url = mode === 'create' ? '/api/learners' : `/api/learners/${initialProfile?.id}`;
      const method = mode === 'create' ? 'POST' : 'PATCH';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          displayName: trimmedName,
          avatarKey,
          language: 'en',
          preferences: prefs,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMessage(data.error ?? 'Could not save changes. Please try again.');
        setStatus('error');
        return;
      }

      setStatus('saved');
      router.refresh();
      if (mode === 'create' && data.learner?.id) {
        if (destination === 'child') {
          router.push(getStartScreenHref(prefs.startScreen));
        } else {
          router.push('/caregiver');
        }
      }
    } catch {
      setErrorMessage('Could not reach the server. Changes were not saved. Please try again.');
      setStatus('error');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'create' && step === 1) {
      handleContinueToActivities();
      return;
    }
    await saveProfile(mode === 'create' ? 'child' : 'dashboard');
  };

  const showStep1 = mode === 'edit' || step === 1;
  const showStep2 = mode === 'edit' || step === 2;

  return (
    <form onSubmit={handleSubmit} className="space-y-8" noValidate>
      {/* Guided Step Indicator in Create Mode */}
      {mode === 'create' && (
        <div
          aria-label={`Setup step ${step} of 2`}
          className="flex items-center gap-3 text-sm font-bold text-[var(--pipkin-muted-ink)]"
        >
          <span
            className={`rounded-full px-3 py-1 ${
              step === 1
                ? 'bg-[var(--pipkin-forest)] text-white'
                : 'bg-[var(--pipkin-sage)] text-[var(--pipkin-forest)]'
            }`}
          >
            1. Child&apos;s name
          </span>
          <span aria-hidden="true">&rarr;</span>
          <span
            className={`rounded-full px-3 py-1 ${
              step === 2
                ? 'bg-[var(--pipkin-forest)] text-white'
                : 'bg-[var(--pipkin-surface)] border border-[var(--pipkin-border)] text-[var(--pipkin-muted-ink)]'
            }`}
          >
            2. Choose activities
          </span>
        </div>
      )}

      {/* STEP 1: Child Identity — Name & Avatar First */}
      {showStep1 && (
        <section aria-labelledby="identity-heading" className="pipkin-card p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <h2 id="identity-heading" className="text-xl font-bold text-[var(--pipkin-ink)]">
              {mode === 'create'
                ? "First, what is your child's name or nickname?"
                : 'Profile details'}
            </h2>
            <p className="text-sm text-[var(--pipkin-muted-ink)]">
              Only a nickname or first name is needed. Pipkin never asks for a diagnosis, birthdate,
              school name, or child photo.
            </p>
          </div>

          <div className="max-w-md space-y-1.5">
            <label htmlFor="learner-name" className="block text-sm font-bold text-[var(--pipkin-ink)]">
              Display name or nickname
            </label>
            <input
              id="learner-name"
              type="text"
              required
              maxLength={40}
              value={displayName}
              onChange={(e) => {
                setDisplayName(e.target.value);
                setStatus('idle');
                setErrorMessage(null);
              }}
              placeholder="Enter first name or nickname"
              className="pipkin-input"
            />
          </div>

          <fieldset className="space-y-2.5">
            <legend className="text-sm font-bold text-[var(--pipkin-ink)]">Choose an avatar</legend>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {AVATAR_OPTIONS.map((option) => {
                const selected = avatarKey === option.key;
                return (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => {
                      setAvatarKey(option.key);
                      setStatus('idle');
                    }}
                    aria-pressed={selected}
                    className={`flex flex-col items-center gap-2 rounded-[14px] border-2 p-3 text-sm font-bold cursor-pointer ${
                      selected
                        ? 'border-[var(--pipkin-forest)] bg-[var(--pipkin-sage)] text-[var(--pipkin-ink)]'
                        : 'border-[var(--pipkin-border)] bg-[var(--pipkin-surface)] text-[var(--pipkin-ink)] hover:border-[var(--pipkin-forest)]'
                    }`}
                  >
                    <LearnerAvatar avatarKey={option.key} size={52} />
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {mode === 'edit' && (
            <div className="max-w-md space-y-1.5">
              <label htmlFor="learner-language" className="block text-sm font-bold text-[var(--pipkin-ink)]">
                Interface language
              </label>
              <select id="learner-language" value="en" disabled className="pipkin-input">
                <option value="en">English (available now)</option>
              </select>
              <p className="text-xs text-[var(--pipkin-muted-ink)]">
                Hindi and additional languages will be added only after fluent human review.
              </p>
            </div>
          )}

          {mode === 'create' && (
            <div className="space-y-3 pt-2">
              {status === 'error' && errorMessage && (
                <p
                  role="alert"
                  className="rounded-[10px] bg-[var(--pipkin-danger-soft)] px-4 py-2.5 text-sm font-bold text-[var(--pipkin-danger)]"
                >
                  {errorMessage}
                </p>
              )}
              <button
                type="button"
                onClick={handleContinueToActivities}
                className="pipkin-btn pipkin-btn-primary"
              >
                <span>Next: Choose activities</span>
                <ForwardIcon size={20} />
              </button>
            </div>
          )}
        </section>
      )}

      {/* STEP 2: Activities, Starting Screen, and Preferences Tailored to the Child */}
      {showStep2 && (
        <>
          <section aria-labelledby="start-screen-heading" className="pipkin-card p-6 sm:p-8 space-y-5">
            <div className="space-y-1">
              <h2 id="start-screen-heading" className="text-xl font-bold text-[var(--pipkin-ink)]">
                {mode === 'create'
                  ? `Choose how ${trimmedName} will use Pipkin`
                  : 'Starting screen in child mode'}
              </h2>
              <p className="text-sm text-[var(--pipkin-muted-ink)]">
                Pick a dedicated speaking-tiles screen or choose the exact activities{' '}
                {trimmedName || 'the learner'} needs. Nothing is added unless you select it.
              </p>
            </div>

            {/* Two Clear Primary Setup Options */}
            <div className="grid gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={applyCommunicationOnlyPreset}
                aria-pressed={setupChoice === 'speaking-only'}
                className={`flex flex-col items-start gap-2 rounded-[14px] border-2 p-5 text-left cursor-pointer ${
                  setupChoice === 'speaking-only'
                    ? 'border-[var(--pipkin-forest)] bg-[var(--pipkin-sky)]'
                    : 'border-[var(--pipkin-border-strong)] bg-[var(--pipkin-surface)] hover:border-[var(--pipkin-forest)]'
                }`}
              >
                <span className="text-base font-bold text-[var(--pipkin-ink)]">
                  Speaking tiles only (Communication Board)
                </span>
                <span className="text-sm text-[var(--pipkin-muted-ink)]">
                  Opens straight to the picture communication tiles and hides the Home grid so the
                  board is always ready for {trimmedName || 'your child'}.
                </span>
              </button>

              <button
                type="button"
                onClick={applyCustomSelectionMode}
                aria-pressed={setupChoice === 'custom'}
                className={`flex flex-col items-start gap-2 rounded-[14px] border-2 p-5 text-left cursor-pointer ${
                  setupChoice === 'custom'
                    ? 'border-[var(--pipkin-forest)] bg-[var(--pipkin-sage)]'
                    : 'border-[var(--pipkin-border-strong)] bg-[var(--pipkin-surface)] hover:border-[var(--pipkin-forest)]'
                }`}
              >
                <span className="text-base font-bold text-[var(--pipkin-ink)]">
                  Choose specific activities &amp; areas
                </span>
                <span className="text-sm text-[var(--pipkin-muted-ink)]">
                  Pick exactly which areas {trimmedName || 'your child'} should see (Learn,
                  Everyday Skills, Communication, Feelings, Stories, or Play) and choose their
                  starting screen.
                </span>
              </button>
            </div>

            {/* Activity Area Picker (shown when Custom or in Edit mode) */}
            {(setupChoice === 'custom' || mode === 'edit') && (
              <div className="space-y-5 pt-3 border-t border-[var(--pipkin-border)]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-[var(--pipkin-ink)]">
                      Select activities for {trimmedName || 'this learner'}
                    </h3>
                    <p className="text-xs text-[var(--pipkin-muted-ink)]">
                      Check only the areas you want visible.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={applyFullHomePreset}
                    className="pipkin-btn pipkin-btn-secondary min-h-[40px] py-1.5 text-xs"
                  >
                    Select all 6 areas
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {LEARNING_AREAS.map((area) => {
                    const checked = prefs.enabledAreas.includes(area.id);
                    return (
                      <label
                        key={area.id}
                        className={`flex items-start gap-3 rounded-[12px] border p-4 cursor-pointer ${
                          checked
                            ? 'border-[var(--pipkin-forest)] bg-[var(--pipkin-sage)]'
                            : 'border-[var(--pipkin-border)] bg-[var(--pipkin-surface)]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleArea(area.id)}
                          className="mt-1 h-5 w-5 accent-[var(--pipkin-forest)]"
                        />
                        <span>
                          <span className="block font-bold text-[var(--pipkin-ink)]">
                            {area.title}
                          </span>
                          <span className="block text-xs text-[var(--pipkin-muted-ink)]">
                            {area.description}
                          </span>
                        </span>
                      </label>
                    );
                  })}
                </div>

                <div className="grid gap-4 sm:grid-cols-2 sm:items-start pt-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="pref-start-screen"
                      className="block text-sm font-bold text-[var(--pipkin-ink)]"
                    >
                      Starting screen when opening child mode
                    </label>
                    <select
                      id="pref-start-screen"
                      value={prefs.startScreen}
                      onChange={(e) =>
                        handleStartScreenChange(e.target.value as StartScreenPreference)
                      }
                      className="pipkin-input"
                    >
                      {START_SCREEN_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {prefs.startScreen !== 'home' && (
                    <label className="flex items-start gap-3 rounded-[12px] border border-[var(--pipkin-border-strong)] bg-[var(--pipkin-page)] p-3.5 cursor-pointer sm:mt-6">
                      <input
                        type="checkbox"
                        checked={prefs.focusedStartOnly}
                        onChange={(e) => {
                          setPrefs((p) => ({ ...p, focusedStartOnly: e.target.checked }));
                          setStatus('idle');
                        }}
                        className="mt-1 h-5 w-5 accent-[var(--pipkin-forest)]"
                      />
                      <span>
                        <span className="block text-sm font-bold text-[var(--pipkin-ink)]">
                          Keep child mode on this screen only
                        </span>
                        <span className="block text-xs text-[var(--pipkin-muted-ink)]">
                          Hides the Home grid button so the child stays right on this tool.
                        </span>
                      </span>
                    </label>
                  )}
                </div>
              </div>
            )}
          </section>

          {/* Sensory & Accessibility Preferences */}
          <section aria-labelledby="sensory-heading" className="pipkin-card p-6 space-y-6">
            <div className="space-y-1">
              <h2 id="sensory-heading" className="text-xl font-bold text-[var(--pipkin-ink)]">
                Sensory and reading preferences
              </h2>
              <p className="text-sm text-[var(--pipkin-muted-ink)]">
                These settings adjust {trimmedName || 'the learner'}&apos;s screens right away.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label
                  htmlFor="pref-text-size"
                  className="block text-sm font-bold text-[var(--pipkin-ink)]"
                >
                  Text size in child mode
                </label>
                <select
                  id="pref-text-size"
                  value={prefs.textSize}
                  onChange={(e) => {
                    setPrefs((p) => ({
                      ...p,
                      textSize: e.target.value as LearnerPreferences['textSize'],
                    }));
                    setStatus('idle');
                  }}
                  className="pipkin-input"
                >
                  <option value="standard">Standard (comfortable default)</option>
                  <option value="large">Large text</option>
                  <option value="extra-large">Extra-large text</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="pref-audio"
                  className="block text-sm font-bold text-[var(--pipkin-ink)]"
                >
                  Spoken audio preference
                </label>
                <select
                  id="pref-audio"
                  value={prefs.audioPreference}
                  onChange={(e) => {
                    setPrefs((p) => ({
                      ...p,
                      audioPreference: e.target.value as LearnerPreferences['audioPreference'],
                    }));
                    setStatus('idle');
                  }}
                  className="pipkin-input"
                >
                  <option value="user-controlled">User-controlled (optional Listen button)</option>
                  <option value="on">Highlighted Listen button (never autoplays)</option>
                  <option value="off">Audio off (silent mode)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="pref-motion"
                  className="block text-sm font-bold text-[var(--pipkin-ink)]"
                >
                  Motion preference
                </label>
                <select
                  id="pref-motion"
                  value={prefs.motionPreference}
                  onChange={(e) => {
                    setPrefs((p) => ({
                      ...p,
                      motionPreference: e.target.value as LearnerPreferences['motionPreference'],
                    }));
                    setStatus('idle');
                  }}
                  className="pipkin-input"
                >
                  <option value="standard">Standard (gentle transitions)</option>
                  <option value="reduced">Reduced motion (no transitions)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="pref-visual"
                  className="block text-sm font-bold text-[var(--pipkin-ink)]"
                >
                  Visual presentation
                </label>
                <select
                  id="pref-visual"
                  value={prefs.visualPresentation}
                  onChange={(e) => {
                    setPrefs((p) => ({
                      ...p,
                      visualPresentation: e.target
                        .value as LearnerPreferences['visualPresentation'],
                    }));
                    setStatus('idle');
                  }}
                  className="pipkin-input"
                >
                  <option value="standard">Standard (warm paper palette)</option>
                  <option value="reduced-clutter">Reduced clutter (simpler descriptions)</option>
                  <option value="high-contrast">High contrast (strong borders &amp; ink)</option>
                </select>
              </div>

              <div className="space-y-1.5 sm:col-span-2 max-w-md">
                <label
                  htmlFor="pref-input"
                  className="block text-sm font-bold text-[var(--pipkin-ink)]"
                >
                  Input focus style
                </label>
                <select
                  id="pref-input"
                  value={prefs.inputPreference}
                  onChange={(e) => {
                    setPrefs((p) => ({
                      ...p,
                      inputPreference: e.target.value as LearnerPreferences['inputPreference'],
                    }));
                    setStatus('idle');
                  }}
                  className="pipkin-input"
                >
                  <option value="tap">Tap or click</option>
                  <option value="keyboard">Keyboard (enhanced focus ring)</option>
                  <option value="switch">Switch-compatible focus order</option>
                </select>
              </div>
            </div>

            {prefs.audioPreference !== 'off' && (
              <VoicePicker
                voicePreset={prefs.voicePreset}
                voiceName={prefs.voiceName}
                onChangePreset={(voicePreset) => {
                  setPrefs((p) => ({ ...p, voicePreset }));
                  setStatus('idle');
                }}
                onChangeVoiceName={(voiceName) => {
                  setPrefs((p) => ({ ...p, voiceName }));
                  setStatus('idle');
                }}
              />
            )}
          </section>

          {/* Communication Board Tiles Customization (Edit mode or when Communication is enabled in Create mode) */}
          {(mode === 'edit' || prefs.enabledAreas.includes('communication')) && (
            <CommunicationTilesEditor
              hiddenSymbols={prefs.hiddenCommunicationSymbols}
              labelOverrides={prefs.communicationLabelOverrides}
              customSymbols={prefs.customCommunicationSymbols}
              onToggleSymbolVisibility={toggleSymbolVisibility}
              onRenameSymbol={handleRenameSymbol}
              onAddCustomSymbol={handleAddCustomSymbol}
              onRemoveCustomSymbol={handleRemoveCustomSymbol}
            />
          )}

          {/* Explicit Saving / Saved / Error Feedback */}
          <div className="flex flex-wrap items-center gap-3">
            {mode === 'create' && (
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setErrorMessage(null);
                }}
                className="pipkin-btn pipkin-btn-secondary"
              >
                <BackIcon size={18} />
                <span>Back to name</span>
              </button>
            )}

            <button
              type="submit"
              disabled={status === 'saving'}
              className="pipkin-btn pipkin-btn-primary"
            >
              {status === 'saving'
                ? 'Saving...'
                : mode === 'create'
                  ? `Create & open ${trimmedName}'s space`
                  : 'Save preferences'}
            </button>

            {mode === 'create' && (
              <button
                type="button"
                disabled={status === 'saving'}
                onClick={() => void saveProfile('dashboard')}
                className="pipkin-btn pipkin-btn-secondary"
              >
                Save &amp; stay in caregiver area
              </button>
            )}

            {status === 'saved' && (
              <p
                role="status"
                className="rounded-[10px] bg-[var(--pipkin-success-soft)] px-4 py-2 text-sm font-bold text-[var(--pipkin-success)]"
              >
                Preferences saved to learner profile.
              </p>
            )}

            {status === 'error' && errorMessage && (
              <p
                role="alert"
                className="rounded-[10px] bg-[var(--pipkin-danger-soft)] px-4 py-2 text-sm font-bold text-[var(--pipkin-danger)]"
              >
                {errorMessage}
              </p>
            )}
          </div>
        </>
      )}
    </form>
  );
}
