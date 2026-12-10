import type { CommunicationCategoryId, CommunicationSymbol } from '@/types';

export interface CommunicationCategoryMeta {
  id: CommunicationCategoryId;
  label: string;
  surfaceBg: string;
}

export const COMMUNICATION_CATEGORIES: CommunicationCategoryMeta[] = [
  { id: 'boundaries', label: 'Help & Boundaries', surfaceBg: '#F9ECEA' },
  { id: 'core', label: 'I need / I want', surfaceBg: '#E6EEE7' },
  { id: 'food-drink', label: 'Food & Drink', surfaceBg: '#F0E3C8' },
  { id: 'feelings', label: 'Feelings', surfaceBg: '#EAD9D2' },
  { id: 'places', label: 'Activities & Places', surfaceBg: '#DFE9ED' },
  { id: 'people', label: 'People', surfaceBg: '#E9E6EE' },
];

export const COMMUNICATION_SYMBOLS: CommunicationSymbol[] = [
  // Help & Boundaries (always includes refusal, boundaries, pain, toilet, opt-out)
  {
    id: 'sym-help',
    label: 'I need help',
    spokenText: 'I need help',
    category: 'boundaries',
    illustration: 'sym-help',
    illustrationAlt: 'Two helping hands symbol',
  },
  {
    id: 'sym-stop',
    label: 'Stop',
    spokenText: 'Stop',
    category: 'boundaries',
    illustration: 'sym-stop',
    illustrationAlt: 'Stop octagon symbol',
  },
  {
    id: 'sym-no',
    label: 'No',
    spokenText: 'No',
    category: 'boundaries',
    illustration: 'sym-no',
    illustrationAlt: 'Clear cross symbol for No',
  },
  {
    id: 'sym-break',
    label: 'I want a break',
    spokenText: 'I want a break',
    category: 'boundaries',
    illustration: 'sym-break',
    illustrationAlt: 'Pause bars symbol for break',
  },
  {
    id: 'sym-pain',
    label: 'Something hurts',
    spokenText: 'Something hurts',
    category: 'boundaries',
    illustration: 'sym-pain',
    illustrationAlt: 'Bandage symbol indicating pain or discomfort',
  },
  {
    id: 'sym-toilet',
    label: 'Toilet',
    spokenText: 'I need the toilet',
    category: 'boundaries',
    illustration: 'sym-toilet',
    illustrationAlt: 'Toilet symbol',
  },
  {
    id: 'sym-notsure',
    label: 'Not sure',
    spokenText: 'I am not sure',
    category: 'boundaries',
    illustration: 'sym-notsure',
    illustrationAlt: 'Question mark symbol for not sure',
  },
  {
    id: 'sym-somethingelse',
    label: 'Something else',
    spokenText: 'Something else',
    category: 'boundaries',
    illustration: 'sym-somethingelse',
    illustrationAlt: 'Three dots symbol for something else',
  },

  // I need / I want (core)
  {
    id: 'sym-want',
    label: 'I want',
    spokenText: 'I want',
    category: 'core',
    illustration: 'sym-want',
    illustrationAlt: 'Reaching forward symbol for I want',
  },
  {
    id: 'sym-need',
    label: 'I need',
    spokenText: 'I need',
    category: 'core',
    illustration: 'sym-need',
    illustrationAlt: 'Important mark symbol for I need',
  },
  {
    id: 'sym-yes',
    label: 'Yes',
    spokenText: 'Yes',
    category: 'core',
    illustration: 'sym-yes',
    illustrationAlt: 'Checkmark symbol for Yes',
  },
  {
    id: 'sym-more',
    label: 'More',
    spokenText: 'More',
    category: 'core',
    illustration: 'sym-more',
    illustrationAlt: 'Plus symbol for More',
  },
  {
    id: 'sym-finished',
    label: 'All done',
    spokenText: 'I am all done',
    category: 'core',
    illustration: 'sym-finished',
    illustrationAlt: 'Done checkmark symbol',
  },
  {
    id: 'sym-quiet',
    label: 'Quiet please',
    spokenText: 'I want quiet',
    category: 'core',
    illustration: 'sym-quiet',
    illustrationAlt: 'Ear defenders symbol for quiet',
  },

  // Food & Drink
  {
    id: 'sym-water',
    label: 'Water',
    spokenText: 'water',
    category: 'food-drink',
    illustration: 'sym-water',
    illustrationAlt: 'Glass of clean water',
  },
  {
    id: 'sym-snack',
    label: 'Snack',
    spokenText: 'a snack',
    category: 'food-drink',
    illustration: 'sym-snack',
    illustrationAlt: 'An apple representing a snack',
  },
  {
    id: 'sym-meal',
    label: 'Food / Meal',
    spokenText: 'food',
    category: 'food-drink',
    illustration: 'sym-meal',
    illustrationAlt: 'Plate and utensils representing a meal',
  },

  // Feelings
  {
    id: 'sym-happy',
    label: 'Happy',
    spokenText: 'I feel happy',
    category: 'feelings',
    illustration: 'feel-happy',
    illustrationAlt: 'Warm smiling face representing happy',
  },
  {
    id: 'sym-tired',
    label: 'Tired',
    spokenText: 'I feel tired',
    category: 'feelings',
    illustration: 'feel-tired',
    illustrationAlt: 'Sleepy face representing tired',
  },
  {
    id: 'sym-worried',
    label: 'Worried',
    spokenText: 'I feel worried',
    category: 'feelings',
    illustration: 'feel-worried',
    illustrationAlt: 'Concerned face representing worried',
  },
  {
    id: 'sym-sad',
    label: 'Sad',
    spokenText: 'I feel sad',
    category: 'feelings',
    illustration: 'feel-sad',
    illustrationAlt: 'Sad face representing sad',
  },

  // Activities & Places
  {
    id: 'sym-play',
    label: 'Play',
    spokenText: 'to play',
    category: 'places',
    illustration: 'sym-play',
    illustrationAlt: 'Wooden blocks representing play',
  },
  {
    id: 'sym-book',
    label: 'Book',
    spokenText: 'a book',
    category: 'places',
    illustration: 'sym-book',
    illustrationAlt: 'Closed book symbol',
  },
  {
    id: 'sym-music',
    label: 'Music',
    spokenText: 'music',
    category: 'places',
    illustration: 'sym-music',
    illustrationAlt: 'Musical notes symbol',
  },
  {
    id: 'sym-outside',
    label: 'Outside',
    spokenText: 'to go outside',
    category: 'places',
    illustration: 'sym-outside',
    illustrationAlt: 'Sun and green hill representing outside',
  },
  {
    id: 'sym-home',
    label: 'Home',
    spokenText: 'to go home',
    category: 'places',
    illustration: 'sym-home',
    illustrationAlt: 'House symbol representing home',
  },

  // People
  {
    id: 'sym-caregiver',
    label: 'Caregiver / Family',
    spokenText: 'my caregiver',
    category: 'people',
    illustration: 'sym-caregiver',
    illustrationAlt: 'Adult and child together representing caregiver or family',
  },
  {
    id: 'sym-teacher',
    label: 'Teacher',
    spokenText: 'my teacher',
    category: 'people',
    illustration: 'sym-teacher',
    illustrationAlt: 'Adult with a book representing teacher',
  },
  {
    id: 'sym-friend',
    label: 'Friend',
    spokenText: 'a friend',
    category: 'people',
    illustration: 'sym-friend',
    illustrationAlt: 'Two children side by side representing friend',
  },
  {
    id: 'sym-space',
    label: 'Give me space',
    spokenText: 'Please give me space',
    category: 'people',
    illustration: 'sym-space',
    illustrationAlt: 'Person inside a calm dotted circle representing personal space',
  },
];
