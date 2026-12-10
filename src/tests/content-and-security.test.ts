import { beforeEach, describe, expect, it } from 'vitest';
import {
  getActivitiesByArea,
  getAllPublishedActivities,
  getActivityById,
} from '@/content';
import { COMMUNICATION_SYMBOLS } from '@/content/en/communication';
import { FEELING_OPTIONS } from '@/content/en/feelings';
import { resetDbForTests } from '@/lib/database/db';
import {
  createCaregiver,
  createLearnerForCaregiver,
  createNoteForLearner,
  deleteLearnerForCaregiver,
  getLearnerForCaregiver,
  listNotesForLearner,
  listProgressForLearner,
  recordProgressForLearner,
  updateLearnerForCaregiver,
  upsertCaregiverFromClerk,
} from '@/lib/database/repositories';
import { hashPassword, verifyPassword } from '@/lib/auth/session';
import { checkRateLimit, clearRateLimitsForTests } from '@/lib/auth/rate-limit';
import { DEFAULT_LEARNER_PREFERENCES } from '@/types';

describe('Pipkin MVP content catalog guarantees', () => {
  it('meets or exceeds every MVP content count and publishes zero drafts', () => {
    const all = getAllPublishedActivities();
    expect(all.every((a) => a.reviewStatus !== 'draft')).toBe(true);

    expect(getActivitiesByArea('academic').length).toBeGreaterThanOrEqual(6);
    expect(getActivitiesByArea('life-skills').length).toBeGreaterThanOrEqual(3);
    expect(getActivitiesByArea('stories').length).toBeGreaterThanOrEqual(3);
    expect(getActivitiesByArea('play').length).toBeGreaterThanOrEqual(3);
  });

  it('provides at least 20 communication symbols including boundaries and opt-outs', () => {
    expect(COMMUNICATION_SYMBOLS.length).toBeGreaterThanOrEqual(20);
    const labels = COMMUNICATION_SYMBOLS.map((s) => s.label.toLowerCase());
    expect(labels.some((l) => l.includes('no'))).toBe(true);
    expect(labels.some((l) => l.includes('stop'))).toBe(true);
    expect(labels.some((l) => l.includes('help'))).toBe(true);
    expect(labels.some((l) => l.includes('break'))).toBe(true);
    expect(labels.some((l) => l.includes('not sure'))).toBe(true);
    expect(labels.some((l) => l.includes('something else'))).toBe(true);
  });

  it('provides at least 8 feelings choices including opt-out choices', () => {
    expect(FEELING_OPTIONS.length).toBeGreaterThanOrEqual(8);
    expect(FEELING_OPTIONS.some((f) => f.id === 'not-sure' && f.isOptOut)).toBe(true);
    expect(FEELING_OPTIONS.some((f) => f.id === 'no-choice' && f.isOptOut)).toBe(true);
  });

  it('resolves activities by stable id', () => {
    const activity = getActivityById('routine-washing-hands');
    expect(activity?.title).toBe('Washing Hands');
    expect(activity?.steps.length).toBe(4);
  });
});

describe('Pipkin authentication, persistence, and caregiver data isolation', () => {
  beforeEach(() => {
    process.env.PIPKIN_DB_PATH = ':memory:';
    resetDbForTests();
    clearRateLimitsForTests();
  });

  it('hashes and verifies caregiver passwords securely', () => {
    const hash = hashPassword('calm-forest-2026');
    expect(hash).not.toContain('calm-forest-2026');
    expect(verifyPassword('calm-forest-2026', hash)).toBe(true);
    expect(verifyPassword('wrong-password', hash)).toBe(false);
  });

  it('prevents a second caregiver from reading, editing, or deleting another caregiver learner data', () => {
    const caregiverA = createCaregiver('caregiver-a@example.com', hashPassword('password123'));
    const caregiverB = createCaregiver('caregiver-b@example.com', hashPassword('password456'));

    const learnerA = createLearnerForCaregiver(caregiverA.id, {
      displayName: 'Maya',
      avatarKey: 'owl',
      language: 'en',
      preferences: {
        ...DEFAULT_LEARNER_PREFERENCES,
        textSize: 'large',
        audioPreference: 'off',
      },
    });

    recordProgressForLearner(caregiverA.id, learnerA.id, {
      activityId: 'academic-counting',
      learningArea: 'academic',
      status: 'completed',
    });
    createNoteForLearner(caregiverA.id, learnerA.id, 'Prefers quiet mode in the morning.');

    // Caregiver A can access their learner, progress, and notes
    expect(getLearnerForCaregiver(caregiverA.id, learnerA.id)?.displayName).toBe('Maya');
    expect(listProgressForLearner(caregiverA.id, learnerA.id)?.length).toBe(1);
    expect(listNotesForLearner(caregiverA.id, learnerA.id)?.length).toBe(1);

    // Caregiver B CANNOT read, modify, record progress, read notes, or delete Caregiver A's learner
    expect(getLearnerForCaregiver(caregiverB.id, learnerA.id)).toBeNull();
    expect(
      updateLearnerForCaregiver(caregiverB.id, learnerA.id, { displayName: 'Tampered' }),
    ).toBeNull();
    expect(listProgressForLearner(caregiverB.id, learnerA.id)).toBeNull();
    expect(
      recordProgressForLearner(caregiverB.id, learnerA.id, {
        activityId: 'academic-counting',
        learningArea: 'academic',
        status: 'started',
      }),
    ).toBeNull();
    expect(listNotesForLearner(caregiverB.id, learnerA.id)).toBeNull();
    expect(createNoteForLearner(caregiverB.id, learnerA.id, 'Unauthorized')).toBeNull();
    expect(deleteLearnerForCaregiver(caregiverB.id, learnerA.id)).toBe(false);

    // Confirm data remains intact for Caregiver A
    expect(getLearnerForCaregiver(caregiverA.id, learnerA.id)?.displayName).toBe('Maya');
  });

  it('permanently removes learner profile, progress, and notes upon deletion', () => {
    const caregiver = createCaregiver('parent@example.com', hashPassword('password123'));
    const learner = createLearnerForCaregiver(caregiver.id, {
      displayName: 'Sam',
      avatarKey: 'sprout',
      language: 'en',
    });

    recordProgressForLearner(caregiver.id, learner.id, {
      activityId: 'story-first-day-school',
      learningArea: 'stories',
      status: 'completed',
    });
    createNoteForLearner(caregiver.id, learner.id, 'Liked the ear defenders page.');

    expect(deleteLearnerForCaregiver(caregiver.id, learner.id)).toBe(true);
    expect(getLearnerForCaregiver(caregiver.id, learner.id)).toBeNull();
    expect(listProgressForLearner(caregiver.id, learner.id)).toBeNull();
    expect(listNotesForLearner(caregiver.id, learner.id)).toBeNull();
  });

  it('persists custom starting screen and focused communication-only mode on learner profile', () => {
    const caregiver = createCaregiver('comm-parent@example.com', hashPassword('password123'));
    const learner = createLearnerForCaregiver(caregiver.id, {
      displayName: 'Noor',
      avatarKey: 'cloud',
      language: 'en',
      preferences: {
        ...DEFAULT_LEARNER_PREFERENCES,
        startScreen: 'communication',
        focusedStartOnly: true,
        enabledAreas: ['communication'],
      },
    });

    const loaded = getLearnerForCaregiver(caregiver.id, learner.id);
    expect(loaded?.preferences.startScreen).toBe('communication');
    expect(loaded?.preferences.focusedStartOnly).toBe(true);
    expect(loaded?.preferences.enabledAreas).toEqual(['communication']);
  });

  it('persists custom communication tiles and renamed built-in tile labels per learner', () => {
    const caregiver = createCaregiver('tiles-parent@example.com', hashPassword('password123'));
    const learner = createLearnerForCaregiver(caregiver.id, {
      displayName: 'Riya',
      avatarKey: 'sunflower',
      language: 'en',
      preferences: {
        ...DEFAULT_LEARNER_PREFERENCES,
        communicationLabelOverrides: {
          'sym-caregiver': 'Mama',
          'sym-teacher': 'Ms. Priya',
        },
        customCommunicationSymbols: [
          {
            id: 'custom-dada',
            label: 'Dada',
            spokenText: 'Dada',
            category: 'people',
            illustration: 'sym-caregiver',
          },
          {
            id: 'custom-nani',
            label: 'Nani',
            spokenText: 'Nani',
            category: 'people',
            illustration: 'sym-caregiver',
          },
        ],
      },
    });

    const loaded = getLearnerForCaregiver(caregiver.id, learner.id);
    expect(loaded?.preferences.communicationLabelOverrides['sym-caregiver']).toBe('Mama');
    expect(loaded?.preferences.communicationLabelOverrides['sym-teacher']).toBe('Ms. Priya');
    expect(loaded?.preferences.customCommunicationSymbols.map((s) => s.label)).toEqual([
      'Dada',
      'Nani',
    ]);
  });

  it('persists selected voice style and optional device voice on learner profile', () => {
    const caregiver = createCaregiver('voice-parent@example.com', hashPassword('password123'));
    const learner = createLearnerForCaregiver(caregiver.id, {
      displayName: 'Kabir',
      avatarKey: 'fox',
      language: 'en',
      preferences: {
        ...DEFAULT_LEARNER_PREFERENCES,
        voicePreset: 'bright-friend',
        voiceName: 'Samantha',
      },
    });

    const loaded = getLearnerForCaregiver(caregiver.id, learner.id);
    expect(loaded?.preferences.voicePreset).toBe('bright-friend');
    expect(loaded?.preferences.voiceName).toBe('Samantha');
  });

  it('isolates learner profiles strictly across different Clerk caregiver user IDs', () => {
    const clerkA = upsertCaregiverFromClerk('user_clerk_a', 'a@example.com');
    const clerkB = upsertCaregiverFromClerk('user_clerk_b', 'b@example.com');

    expect(clerkA.id).toBe('user_clerk_a');
    expect(upsertCaregiverFromClerk('user_clerk_a', 'a@example.com').id).toBe('user_clerk_a');

    const learner = createLearnerForCaregiver(clerkA.id, {
      displayName: 'Aarav',
      avatarKey: 'robin',
      language: 'en',
    });

    expect(getLearnerForCaregiver(clerkA.id, learner.id)?.displayName).toBe('Aarav');
    expect(getLearnerForCaregiver(clerkB.id, learner.id)).toBeNull();
  });

  it('enforces authentication rate limiting', () => {
    for (let i = 0; i < 3; i += 1) {
      expect(checkRateLimit('test-ip', 3, 60_000).allowed).toBe(true);
    }
    const blocked = checkRateLimit('test-ip', 3, 60_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });
});
