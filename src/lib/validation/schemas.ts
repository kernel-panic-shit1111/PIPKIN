import { z } from 'zod';

export const learningAreaSchema = z.enum([
  'academic',
  'life-skills',
  'communication',
  'feelings',
  'stories',
  'play',
]);

export const avatarKeySchema = z.enum([
  'sprout',
  'fox',
  'owl',
  'boat',
  'sunflower',
  'turtle',
  'cloud',
  'robin',
]);

export const startScreenSchema = z.enum([
  'home',
  'academic',
  'life-skills',
  'communication',
  'feelings',
  'stories',
  'play',
]);

export const communicationCategorySchema = z.enum([
  'core',
  'boundaries',
  'food-drink',
  'feelings',
  'places',
  'people',
]);

export const customCommunicationSymbolSchema = z.object({
  id: z.string().trim().min(1).max(64),
  label: z.string().trim().min(1, 'Please enter a tile name.').max(40),
  spokenText: z.string().trim().min(1).max(80),
  category: communicationCategorySchema,
  illustration: z.string().trim().min(1).max(64),
});

export const voicePresetSchema = z.enum([
  'warm-storyteller',
  'bright-friend',
  'calm-gentle',
  'deep-steady',
]);

export const learnerPreferencesSchema = z.object({
  textSize: z.enum(['standard', 'large', 'extra-large']).default('standard'),
  audioPreference: z.enum(['user-controlled', 'on', 'off']).default('user-controlled'),
  voicePreset: voicePresetSchema.default('warm-storyteller'),
  voiceName: z.string().trim().max(120).optional(),
  motionPreference: z.enum(['standard', 'reduced']).default('standard'),
  visualPresentation: z
    .enum(['standard', 'reduced-clutter', 'high-contrast'])
    .default('standard'),
  inputPreference: z.enum(['tap', 'keyboard', 'switch']).default('tap'),
  startScreen: startScreenSchema.default('home'),
  focusedStartOnly: z.boolean().default(false),
  enabledAreas: z
    .array(learningAreaSchema)
    .default(['academic', 'life-skills', 'communication', 'feelings', 'stories', 'play']),
  hiddenCommunicationSymbols: z.array(z.string().max(64)).max(100).default([]),
  communicationLabelOverrides: z
    .record(z.string().max(64), z.string().trim().max(40))
    .default({}),
  customCommunicationSymbols: z.array(customCommunicationSymbolSchema).max(40).default([]),
});

export const registerSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Please enter a valid email address.')
    .max(254, 'Email address is too long.'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters long.')
    .max(128, 'Password must be 128 characters or fewer.'),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Please enter a valid email address.'),
  password: z.string().min(1, 'Please enter your password.'),
});

export const createLearnerSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(1, 'Please enter a nickname or first name.')
    .max(40, 'Please keep the name to 40 characters or fewer.'),
  avatarKey: avatarKeySchema.default('sprout'),
  language: z.enum(['en']).default('en'),
  preferences: learnerPreferencesSchema.optional(),
});

export const updateLearnerSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(1, 'Please enter a nickname or first name.')
    .max(40, 'Please keep the name to 40 characters or fewer.')
    .optional(),
  avatarKey: avatarKeySchema.optional(),
  language: z.enum(['en']).optional(),
  preferences: learnerPreferencesSchema.optional(),
});

export const recordProgressSchema = z.object({
  activityId: z.string().trim().min(1).max(100),
  learningArea: learningAreaSchema,
  status: z.enum(['started', 'explored', 'completed', 'paused']),
});

export const caregiverNoteSchema = z.object({
  noteText: z
    .string()
    .trim()
    .min(1, 'Please write a short note before saving.')
    .max(600, 'Please keep notes to 600 characters or fewer.'),
});

export const choiceOptionSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  illustration: z.string().optional(),
  illustrationAlt: z.string().optional(),
  isCorrect: z.boolean(),
  feedback: z.string().min(1),
});

export const activityStepSchema = z.discriminatedUnion('kind', [
  z.object({
    kind: z.literal('choice'),
    id: z.string().min(1),
    instruction: z.string().min(1),
    audioText: z.string().min(1),
    illustration: z.string().min(1),
    illustrationAlt: z.string().min(1),
    hint: z.string().min(1),
    options: z.array(choiceOptionSchema).min(2),
  }),
  z.object({
    kind: z.literal('routine'),
    id: z.string().min(1),
    stepTitle: z.string().min(1),
    instruction: z.string().min(1),
    supportNote: z.string().optional(),
    audioText: z.string().min(1),
    illustration: z.string().min(1),
    illustrationAlt: z.string().min(1),
  }),
  z.object({
    kind: z.literal('story'),
    id: z.string().min(1),
    text: z.string().min(1),
    choiceNote: z.string().optional(),
    audioText: z.string().min(1),
    illustration: z.string().min(1),
    illustrationAlt: z.string().min(1),
  }),
  z.object({
    kind: z.literal('match'),
    id: z.string().min(1),
    instruction: z.string().min(1),
    audioText: z.string().min(1),
    hint: z.string().min(1),
    pairs: z
      .array(
        z.object({
          id: z.string().min(1),
          promptLabel: z.string().min(1),
          promptIllustration: z.string().min(1),
          promptAlt: z.string().min(1),
          matchLabel: z.string().min(1),
          matchIllustration: z.string().min(1),
          matchAlt: z.string().min(1),
          feedback: z.string().min(1),
        }),
      )
      .min(2),
  }),
  z.object({
    kind: z.literal('sort'),
    id: z.string().min(1),
    instruction: z.string().min(1),
    audioText: z.string().min(1),
    hint: z.string().min(1),
    buckets: z
      .array(
        z.object({
          id: z.string().min(1),
          label: z.string().min(1),
          illustration: z.string().min(1),
          illustrationAlt: z.string().min(1),
        }),
      )
      .min(2),
    items: z
      .array(
        z.object({
          id: z.string().min(1),
          label: z.string().min(1),
          illustration: z.string().min(1),
          illustrationAlt: z.string().min(1),
          bucketId: z.string().min(1),
          feedback: z.string().min(1),
        }),
      )
      .min(2),
  }),
  z.object({
    kind: z.literal('sequence'),
    id: z.string().min(1),
    instruction: z.string().min(1),
    audioText: z.string().min(1),
    hint: z.string().min(1),
    items: z
      .array(
        z.object({
          id: z.string().min(1),
          label: z.string().min(1),
          illustration: z.string().min(1),
          illustrationAlt: z.string().min(1),
          orderIndex: z.number().int().min(0),
        }),
      )
      .min(3),
    completionFeedback: z.string().min(1),
  }),
]);

export const activityContentSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  learningArea: learningAreaSchema,
  activityKind: z.enum(['choice', 'routine', 'story', 'match', 'sort', 'sequence', 'count']),
  objective: z.string().min(1),
  instruction: z.string().min(1),
  language: z.enum(['en']),
  illustration: z.string().min(1),
  illustrationAlt: z.string().min(1),
  audioText: z.string().min(1),
  materials: z.array(z.string()).optional(),
  steps: z.array(activityStepSchema).min(1),
  responseOptions: z.array(z.string()).min(1),
  hint: z.string().optional(),
  feedback: z.object({
    completeTitle: z.string().min(1),
    completeBody: z.string().min(1),
  }),
  reviewStatus: z.enum(['draft', 'reviewed', 'approved']),
  contentVersion: z.string().min(1),
});
