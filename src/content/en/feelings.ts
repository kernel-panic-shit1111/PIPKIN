import type { FeelingOption, FeelingSupportOption } from '@/types';

export const FEELING_OPTIONS: FeelingOption[] = [
  {
    id: 'happy',
    label: 'Happy',
    spokenText: 'I feel happy.',
    description: 'Feeling glad, pleased, or enjoying something.',
    illustration: 'feel-happy',
    illustrationAlt: 'Warm illustrated face with a gentle smile',
    exampleStory: {
      situation: 'Listening to a favourite song or finishing a puzzle',
      detail: 'People can show happiness in many ways: smiling, humming, moving their hands, or feeling warm inside.',
    },
  },
  {
    id: 'calm',
    label: 'Calm',
    spokenText: 'I feel calm.',
    description: 'Feeling settled, steady, and comfortable.',
    illustration: 'feel-calm',
    illustrationAlt: 'Relaxed illustrated face with soft closed eyes',
    exampleStory: {
      situation: 'Sitting in a quiet spot with a blanket or book',
      detail: 'Calm feels steady and unhurried.',
    },
  },
  {
    id: 'excited',
    label: 'Excited',
    spokenText: 'I feel excited.',
    description: 'Having lots of energy about something coming up.',
    illustration: 'feel-excited',
    illustrationAlt: 'Bright illustrated face with an open smile',
    exampleStory: {
      situation: 'Going to a park or starting a favourite game',
      detail: 'Excitement can feel bubbly and energetic in your body.',
    },
  },
  {
    id: 'tired',
    label: 'Tired',
    spokenText: 'I feel tired.',
    description: 'Feeling low on energy or ready to rest.',
    illustration: 'feel-tired',
    illustrationAlt: 'Sleepy illustrated face resting',
    exampleStory: {
      situation: 'After a busy morning or a long trip',
      detail: 'When your body feels tired, resting or having quiet time can help.',
    },
  },
  {
    id: 'worried',
    label: 'Worried',
    spokenText: 'I feel worried.',
    description: 'Feeling unsure or uneasy about what might happen.',
    illustration: 'feel-worried',
    illustrationAlt: 'Thoughtful illustrated face with a wavy mouth',
    exampleStory: {
      situation: 'Before visiting a new place or trying something unfamiliar',
      detail: 'It is okay to feel worried. Asking what will happen next or staying near someone you trust can help.',
    },
  },
  {
    id: 'sad',
    label: 'Sad',
    spokenText: 'I feel sad.',
    description: 'Feeling down, lonely, or disappointed.',
    illustration: 'feel-sad',
    illustrationAlt: 'Gentle sad illustrated face with a single teardrop',
    exampleStory: {
      situation: 'Missing someone or when an activity ends early',
      detail: 'Feeling sad is a normal human feeling. You do not have to hide it.',
    },
  },
  {
    id: 'frustrated',
    label: 'Frustrated',
    spokenText: 'I feel frustrated.',
    description: 'Feeling stuck when something is hard or does not work.',
    illustration: 'feel-frustrated',
    illustrationAlt: 'Illustrated face with angled brows showing frustration',
    exampleStory: {
      situation: 'When a zipper jams or a drawing tears',
      detail: 'Stepping away for a break or asking for help can make things easier.',
    },
  },
  {
    id: 'overwhelmed',
    label: 'Too much right now',
    spokenText: 'Things feel like too much right now.',
    description: 'When sounds, lights, people, or tasks feel too big or loud.',
    illustration: 'feel-overwhelmed',
    illustrationAlt: 'Illustrated face surrounded by motion lines representing sensory overload',
    exampleStory: {
      situation: 'In a noisy room or when many people talk at once',
      detail: 'Finding a quieter space, pausing, or using ear defenders can help your body feel safer.',
    },
  },
  {
    id: 'not-sure',
    label: 'I am not sure',
    spokenText: 'I am not sure how I feel right now.',
    description: 'Sometimes feelings are mixed up or hard to name. That is completely okay.',
    illustration: 'feel-notsure',
    illustrationAlt: 'Calm question mark inside a soft circle',
    isOptOut: true,
  },
  {
    id: 'no-choice',
    label: 'I do not want to choose',
    spokenText: 'I do not want to choose right now.',
    description: 'You never have to share your feelings if you do not want to.',
    illustration: 'feel-nochoice',
    illustrationAlt: 'Calm horizontal line representing opting out',
    isOptOut: true,
  },
];

export const FEELING_SUPPORT_OPTIONS: FeelingSupportOption[] = [
  {
    id: 'want-break',
    label: 'I want a break',
    spokenText: 'I want a break.',
    illustration: 'sym-break',
  },
  {
    id: 'want-help',
    label: 'I want help',
    spokenText: 'I want help.',
    illustration: 'sym-help',
  },
  {
    id: 'want-quiet',
    label: 'I want quiet',
    spokenText: 'I want quiet.',
    illustration: 'sym-quiet',
  },
  {
    id: 'want-talk',
    label: 'I want to talk',
    spokenText: 'I want to talk.',
    illustration: 'sym-talk',
  },
  {
    id: 'stay-with-me',
    label: 'Stay with me',
    spokenText: 'Please stay with me.',
    illustration: 'sym-caregiver',
  },
  {
    id: 'give-space',
    label: 'Give me space',
    spokenText: 'Please give me space.',
    illustration: 'sym-space',
  },
];
