'use client';

import React, { createContext, useContext } from 'react';
import { DEFAULT_LEARNER_PREFERENCES, type LearnerPreferences, type LearnerProfile } from '@/types';

interface LearnerContextValue {
  learner: LearnerProfile | null;
  preferences: LearnerPreferences;
  isSignedIn: boolean;
}

const LearnerContext = createContext<LearnerContextValue>({
  learner: null,
  preferences: DEFAULT_LEARNER_PREFERENCES,
  isSignedIn: false,
});

export function LearnerProvider({
  learner,
  isSignedIn,
  children,
}: {
  learner: LearnerProfile | null;
  isSignedIn: boolean;
  children: React.ReactNode;
}) {
  const preferences = learner?.preferences ?? DEFAULT_LEARNER_PREFERENCES;

  return (
    <LearnerContext.Provider value={{ learner, preferences, isSignedIn }}>
      <div
        className="pipkin-child-shell min-h-screen flex flex-col"
        data-text-size={preferences.textSize}
        data-motion={preferences.motionPreference}
        data-visual={preferences.visualPresentation}
        data-input={preferences.inputPreference}
      >
        {children}
      </div>
    </LearnerContext.Provider>
  );
}

export function useLearnerContext(): LearnerContextValue {
  return useContext(LearnerContext);
}
