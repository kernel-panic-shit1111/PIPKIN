import { activityContentSchema } from '@/lib/validation/schemas';
import type { ActivityContent, LearningArea, StartScreenPreference } from '@/types';
import { ACADEMIC_ACTIVITIES } from './en/academic';
import { LIFE_SKILLS_ROUTINES } from './en/life-skills';
import { EVERYDAY_STORIES } from './en/stories';
import { PLAY_ACTIVITIES } from './en/play';

export interface LearningAreaInfo {
  id: LearningArea;
  title: string;
  shortTitle: string;
  description: string;
  href: string;
  illustration: string;
  illustrationAlt: string;
  surfaceBg: string;
}

export const LEARNING_AREAS: LearningAreaInfo[] = [
  {
    id: 'academic',
    title: 'Learn',
    shortTitle: 'Learn',
    description: 'Letters, everyday words, counting, shapes, and patterns at your own pace.',
    href: '/learn/academic',
    illustration: 'area-academic',
    illustrationAlt: 'Wooden letter and number blocks with simple colored shapes',
    surfaceBg: '#E6EEE7',
  },
  {
    id: 'life-skills',
    title: 'Everyday Skills',
    shortTitle: 'Everyday Skills',
    description: 'Calm step-by-step routines like washing hands, brushing teeth, and packing a bag.',
    href: '/learn/life-skills',
    illustration: 'area-life-skills',
    illustrationAlt: 'A green backpack beside a visual checklist',
    surfaceBg: '#F0E3C8',
  },
  {
    id: 'communication',
    title: 'Communication',
    shortTitle: 'Communication',
    description: 'Tap labelled pictures to build a message silently or with optional spoken output.',
    href: '/learn/communication',
    illustration: 'area-communication',
    illustrationAlt: 'A picture symbol board with a message bar',
    surfaceBg: '#DFE9ED',
  },
  {
    id: 'feelings',
    title: 'Feelings',
    shortTitle: 'Feelings',
    description: 'Explore feeling words, opt out anytime, and share what might help.',
    href: '/learn/feelings',
    illustration: 'area-feelings',
    illustrationAlt: 'Three warm illustrated feeling medallions',
    surfaceBg: '#EAD9D2',
  },
  {
    id: 'stories',
    title: 'Everyday Stories',
    shortTitle: 'Stories',
    description: 'Short illustrated stories about school, clinic visits, taking turns, and boundaries.',
    href: '/learn/stories',
    illustration: 'area-stories',
    illustrationAlt: 'An open illustrated storybook',
    surfaceBg: '#E8EDE0',
  },
  {
    id: 'play',
    title: 'Play',
    shortTitle: 'Play',
    description: 'Low-pressure matching, sorting, sequencing, and counting games with no timers.',
    href: '/learn/play',
    illustration: 'area-play',
    illustrationAlt: 'Calm wooden puzzle shapes and matching tiles',
    surfaceBg: '#E9E6EE',
  },
];

const RAW_ACTIVITIES: ActivityContent[] = [
  ...ACADEMIC_ACTIVITIES,
  ...LIFE_SKILLS_ROUTINES,
  ...EVERYDAY_STORIES,
  ...PLAY_ACTIVITIES,
];

// Validate every activity against the Zod schema and filter out drafts
const VALIDATED_PUBLISHED_ACTIVITIES: ActivityContent[] = RAW_ACTIVITIES.map((item) =>
  activityContentSchema.parse(item),
).filter((item) => item.reviewStatus !== 'draft');

export function getAllPublishedActivities(): ActivityContent[] {
  return VALIDATED_PUBLISHED_ACTIVITIES;
}

export function getActivitiesByArea(area: LearningArea): ActivityContent[] {
  return VALIDATED_PUBLISHED_ACTIVITIES.filter((a) => a.learningArea === area);
}

export function getActivityById(id: string): ActivityContent | null {
  return VALIDATED_PUBLISHED_ACTIVITIES.find((a) => a.id === id) ?? null;
}

export function getLearningAreaInfo(area: LearningArea): LearningAreaInfo {
  return LEARNING_AREAS.find((item) => item.id === area) ?? LEARNING_AREAS[0];
}

export const START_SCREEN_OPTIONS: {
  value: StartScreenPreference;
  label: string;
  href: string;
}[] = [
  { value: 'home', label: 'Child Home (all enabled areas)', href: '/learn' },
  {
    value: 'communication',
    label: 'Communication Board (speaking tiles)',
    href: '/learn/communication',
  },
  { value: 'feelings', label: 'Feelings Board', href: '/learn/feelings' },
  { value: 'academic', label: 'Learn (foundational concepts)', href: '/learn/academic' },
  { value: 'life-skills', label: 'Everyday Skills (routines)', href: '/learn/life-skills' },
  { value: 'stories', label: 'Everyday Stories', href: '/learn/stories' },
  { value: 'play', label: 'Play (practice games)', href: '/learn/play' },
];

export function getStartScreenHref(startScreen: StartScreenPreference): string {
  return START_SCREEN_OPTIONS.find((opt) => opt.value === startScreen)?.href ?? '/learn';
}

export function getStartScreenLabel(startScreen: StartScreenPreference): string {
  return (
    START_SCREEN_OPTIONS.find((opt) => opt.value === startScreen)?.label ??
    'Child Home (all enabled areas)'
  );
}
