export type LearningArea =
  | 'academic'
  | 'life-skills'
  | 'communication'
  | 'feelings'
  | 'stories'
  | 'play';

export type StartScreenPreference = 'home' | LearningArea;

export type TextSizePreference = 'standard' | 'large' | 'extra-large';
export type AudioPreference = 'user-controlled' | 'on' | 'off';
export type VoicePreset = 'warm-storyteller' | 'bright-friend' | 'calm-gentle' | 'deep-steady';
export type MotionPreference = 'standard' | 'reduced';
export type VisualPresentation = 'standard' | 'reduced-clutter' | 'high-contrast';
export type InputPreference = 'tap' | 'keyboard' | 'switch';

export type AvatarKey =
  | 'sprout'
  | 'fox'
  | 'owl'
  | 'boat'
  | 'sunflower'
  | 'turtle'
  | 'cloud'
  | 'robin';

export interface CustomCommunicationSymbol {
  id: string;
  label: string;
  spokenText: string;
  category: CommunicationCategoryId;
  illustration: string;
}

export interface LearnerPreferences {
  textSize: TextSizePreference;
  audioPreference: AudioPreference;
  voicePreset: VoicePreset;
  voiceName?: string;
  motionPreference: MotionPreference;
  visualPresentation: VisualPresentation;
  inputPreference: InputPreference;
  startScreen: StartScreenPreference;
  focusedStartOnly: boolean;
  enabledAreas: LearningArea[];
  hiddenCommunicationSymbols: string[];
  communicationLabelOverrides: Record<string, string>;
  customCommunicationSymbols: CustomCommunicationSymbol[];
}

export interface CaregiverAccount {
  id: string;
  email: string;
  createdAt: string;
}

export interface LearnerProfile {
  id: string;
  caregiverId: string;
  displayName: string;
  avatarKey: AvatarKey;
  language: 'en';
  preferences: LearnerPreferences;
  createdAt: string;
  updatedAt: string;
}

export type ProgressStatus = 'started' | 'explored' | 'completed' | 'paused';

export interface ActivityProgressRecord {
  id: string;
  learnerId: string;
  activityId: string;
  learningArea: LearningArea;
  status: ProgressStatus;
  startedAt: string;
  lastActivityAt: string;
  completedAt: string | null;
}

export interface CaregiverNote {
  id: string;
  learnerId: string;
  caregiverId: string;
  noteText: string;
  createdAt: string;
}

export type ReviewStatus = 'draft' | 'reviewed' | 'approved';

export type ActivityKind =
  | 'choice'
  | 'routine'
  | 'story'
  | 'match'
  | 'sort'
  | 'sequence'
  | 'count';

export interface ChoiceOption {
  id: string;
  label: string;
  illustration?: string;
  illustrationAlt?: string;
  isCorrect: boolean;
  feedback: string;
}

export interface ActivityStepChoice {
  kind: 'choice';
  id: string;
  instruction: string;
  audioText: string;
  illustration: string;
  illustrationAlt: string;
  hint: string;
  options: ChoiceOption[];
}

export interface ActivityStepRoutine {
  kind: 'routine';
  id: string;
  stepTitle: string;
  instruction: string;
  supportNote?: string;
  audioText: string;
  illustration: string;
  illustrationAlt: string;
}

export interface ActivityStepStory {
  kind: 'story';
  id: string;
  text: string;
  choiceNote?: string;
  audioText: string;
  illustration: string;
  illustrationAlt: string;
}

export interface MatchPair {
  id: string;
  promptLabel: string;
  promptIllustration: string;
  promptAlt: string;
  matchLabel: string;
  matchIllustration: string;
  matchAlt: string;
  feedback: string;
}

export interface ActivityStepMatch {
  kind: 'match';
  id: string;
  instruction: string;
  audioText: string;
  hint: string;
  pairs: MatchPair[];
}

export interface SortBucket {
  id: string;
  label: string;
  illustration: string;
  illustrationAlt: string;
}

export interface SortItem {
  id: string;
  label: string;
  illustration: string;
  illustrationAlt: string;
  bucketId: string;
  feedback: string;
}

export interface ActivityStepSort {
  kind: 'sort';
  id: string;
  instruction: string;
  audioText: string;
  hint: string;
  buckets: SortBucket[];
  items: SortItem[];
}

export interface SequenceItem {
  id: string;
  label: string;
  illustration: string;
  illustrationAlt: string;
  orderIndex: number;
}

export interface ActivityStepSequence {
  kind: 'sequence';
  id: string;
  instruction: string;
  audioText: string;
  hint: string;
  items: SequenceItem[];
  completionFeedback: string;
}

export type ActivityStep =
  | ActivityStepChoice
  | ActivityStepRoutine
  | ActivityStepStory
  | ActivityStepMatch
  | ActivityStepSort
  | ActivityStepSequence;

export interface ActivityContent {
  id: string;
  title: string;
  learningArea: LearningArea;
  activityKind: ActivityKind;
  objective: string;
  instruction: string;
  language: 'en';
  illustration: string;
  illustrationAlt: string;
  audioText: string;
  materials?: string[];
  steps: ActivityStep[];
  responseOptions: string[];
  hint?: string;
  feedback: {
    completeTitle: string;
    completeBody: string;
  };
  reviewStatus: ReviewStatus;
  contentVersion: string;
}

export type CommunicationCategoryId =
  | 'core'
  | 'boundaries'
  | 'food-drink'
  | 'feelings'
  | 'places'
  | 'people';

export interface CommunicationSymbol {
  id: string;
  label: string;
  spokenText: string;
  category: CommunicationCategoryId;
  illustration: string;
  illustrationAlt: string;
}

export interface FeelingOption {
  id: string;
  label: string;
  spokenText: string;
  description: string;
  illustration: string;
  illustrationAlt: string;
  isOptOut?: boolean;
  exampleStory?: {
    situation: string;
    detail: string;
  };
}

export interface FeelingSupportOption {
  id: string;
  label: string;
  spokenText: string;
  illustration: string;
}

export const ALL_LEARNING_AREAS: LearningArea[] = [
  'academic',
  'life-skills',
  'communication',
  'feelings',
  'stories',
  'play',
];

export const DEFAULT_LEARNER_PREFERENCES: LearnerPreferences = {
  textSize: 'standard',
  audioPreference: 'user-controlled',
  voicePreset: 'warm-storyteller',
  motionPreference: 'standard',
  visualPresentation: 'standard',
  inputPreference: 'tap',
  startScreen: 'home',
  focusedStartOnly: false,
  enabledAreas: [...ALL_LEARNING_AREAS],
  hiddenCommunicationSymbols: [],
  communicationLabelOverrides: {},
  customCommunicationSymbols: [],
};
