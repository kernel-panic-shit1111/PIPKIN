import type { CommunicationCategoryId, CommunicationSymbol } from '@/types';

export interface CommunicationCategoryMeta {
  id: CommunicationCategoryId;
  label: string;
  surfaceBg: string;
}

export const COMMUNICATION_CATEGORIES: CommunicationCategoryMeta[] = [
  { id: 'boundaries', label: 'Help & Boundaries', surfaceBg: '#F9ECEA' },
  { id: 'core', label: 'Core Words', surfaceBg: '#E6EEE7' },
  { id: 'food-drink', label: 'Food & Drink', surfaceBg: '#F0E3C8' },
  { id: 'feelings', label: 'Feelings', surfaceBg: '#EAD9D2' },
  { id: 'places', label: 'Activities & Places', surfaceBg: '#DFE9ED' },
  { id: 'people', label: 'People', surfaceBg: '#E9E6EE' },
];

export const COMMUNICATION_SYMBOLS: CommunicationSymbol[] = [
  // Help & Boundaries
  {
    id: 'sym-help',
    label: 'Help',
    spokenText: 'Help',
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
    label: 'Break',
    spokenText: 'Break',
    category: 'boundaries',
    illustration: 'sym-break',
    illustrationAlt: 'Pause bars symbol for break',
  },
  {
    id: 'sym-pain',
    label: 'Pain',
    spokenText: 'Pain',
    category: 'boundaries',
    illustration: 'sym-pain',
    illustrationAlt: 'Bandage symbol indicating pain or discomfort',
  },
  {
    id: 'sym-toilet',
    label: 'Toilet',
    spokenText: 'Toilet',
    category: 'boundaries',
    illustration: 'sym-toilet',
    illustrationAlt: 'Toilet symbol',
  },
  {
    id: 'sym-notsure',
    label: 'Not sure',
    spokenText: 'Not sure',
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

  // Core Words
  {
    id: 'sym-want',
    label: 'Want',
    spokenText: 'Want',
    category: 'core',
    illustration: 'sym-want',
    illustrationAlt: 'Reaching forward symbol for Want',
  },
  {
    id: 'sym-need',
    label: 'Need',
    spokenText: 'Need',
    category: 'core',
    illustration: 'sym-need',
    illustrationAlt: 'Important mark symbol for Need',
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
    spokenText: 'All done',
    category: 'core',
    illustration: 'sym-finished',
    illustrationAlt: 'Done checkmark symbol',
  },
  {
    id: 'sym-quiet',
    label: 'Quiet',
    spokenText: 'Quiet',
    category: 'core',
    illustration: 'sym-quiet',
    illustrationAlt: 'Ear defenders symbol for quiet',
  },

  // Food & Drink
  {
    id: 'sym-water',
    label: 'Water',
    spokenText: 'Water',
    category: 'food-drink',
    illustration: 'sym-water',
    illustrationAlt: 'Glass of clean water',
  },
  {
    id: 'sym-snack',
    label: 'Snack',
    spokenText: 'Snack',
    category: 'food-drink',
    illustration: 'sym-snack',
    illustrationAlt: 'An apple representing a snack',
  },
  {
    id: 'sym-meal',
    label: 'Food',
    spokenText: 'Food',
    category: 'food-drink',
    illustration: 'sym-meal',
    illustrationAlt: 'Plate and utensils representing food',
  },

  // Feelings
  {
    id: 'sym-happy',
    label: 'Happy',
    spokenText: 'Happy',
    category: 'feelings',
    illustration: 'feel-happy',
    illustrationAlt: 'Warm smiling face representing happy',
  },
  {
    id: 'sym-tired',
    label: 'Tired',
    spokenText: 'Tired',
    category: 'feelings',
    illustration: 'feel-tired',
    illustrationAlt: 'Sleepy face representing tired',
  },
  {
    id: 'sym-worried',
    label: 'Worried',
    spokenText: 'Worried',
    category: 'feelings',
    illustration: 'feel-worried',
    illustrationAlt: 'Concerned face representing worried',
  },
  {
    id: 'sym-sad',
    label: 'Sad',
    spokenText: 'Sad',
    category: 'feelings',
    illustration: 'feel-sad',
    illustrationAlt: 'Sad face representing sad',
  },

  // Activities & Places
  {
    id: 'sym-play',
    label: 'Play',
    spokenText: 'Play',
    category: 'places',
    illustration: 'sym-play',
    illustrationAlt: 'Wooden blocks representing play',
  },
  {
    id: 'sym-book',
    label: 'Book',
    spokenText: 'Book',
    category: 'places',
    illustration: 'sym-book',
    illustrationAlt: 'Closed book symbol',
  },
  {
    id: 'sym-music',
    label: 'Music',
    spokenText: 'Music',
    category: 'places',
    illustration: 'sym-music',
    illustrationAlt: 'Musical notes symbol',
  },
  {
    id: 'sym-outside',
    label: 'Outside',
    spokenText: 'Outside',
    category: 'places',
    illustration: 'sym-outside',
    illustrationAlt: 'Sun and green hill representing outside',
  },
  {
    id: 'sym-home',
    label: 'Home',
    spokenText: 'Home',
    category: 'places',
    illustration: 'sym-home',
    illustrationAlt: 'House symbol representing home',
  },

  // People
  {
    id: 'sym-caregiver',
    label: 'Family',
    spokenText: 'Family',
    category: 'people',
    illustration: 'sym-caregiver',
    illustrationAlt: 'Adult and child together representing family',
  },
  {
    id: 'sym-teacher',
    label: 'Teacher',
    spokenText: 'Teacher',
    category: 'people',
    illustration: 'sym-teacher',
    illustrationAlt: 'Adult with a book representing teacher',
  },
  {
    id: 'sym-friend',
    label: 'Friend',
    spokenText: 'Friend',
    category: 'people',
    illustration: 'sym-friend',
    illustrationAlt: 'Two children side by side representing friend',
  },
  {
    id: 'sym-space',
    label: 'Space',
    spokenText: 'Space',
    category: 'people',
    illustration: 'sym-space',
    illustrationAlt: 'Person inside a calm dotted circle representing personal space',
  },
];
