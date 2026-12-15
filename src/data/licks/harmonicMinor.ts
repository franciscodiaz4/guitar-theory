import type { Lick } from '../../theory/lick'

export const harmonicMinor: Lick[] = [
  {
    id: 'harmonicMinor-pedal-point-prayer',
    title: 'Pedal-point prayer', scale: 'harmonicMinor', style: 'Neoclassical', difficulty: 'Easy', tempo: 72,
    why: 'The 5 repeats under a moving melody, like an organist holding one note. This is the basic neoclassical trick, and it is easier than it sounds.',
    tab: `
      1/5:8 2/5:8 1/4:8 2/5:8 1/5:8 2/5:8 1/7:8 2/5:8 |
      1/8:8 1/7:8 1/4:4 1/5~:2`,
  },
  {
    id: 'harmonicMinor-arpeggio-steps',
    title: 'Arpeggio steps', scale: 'harmonicMinor', style: 'Neoclassical', difficulty: 'Medium', tempo: 76,
    why: 'Two chords, i and V, spelled out one note at a time. You can hear the harmony with no band at all.',
    tab: `
      3/5:8t 2/5:8t 1/5:8t 1/8:8t 1/5p:8t 2/5:8t 3/4:8t 2/5:8t 1/4:8t 1/7:8t 1/4p:8t 2/5:8t |
      3/5:8t 2/5:8t 1/5:8t 1/8:4 1/5~:2`,
  },
  {
    id: 'harmonicMinor-stradivari-run',
    title: 'Stradivari run', scale: 'harmonicMinor', style: 'Neoclassical', difficulty: 'Hard', tempo: 80,
    why: 'Violin-style scale work. The three-fret gap between ♭6 and 7 gives the run its shape.',
    tab: `
      1/8:16 1/7p:16 1/5p:16 1/4p:16 2/6:16 1/4:16 1/5:16 1/4p:16 1/5:16 1/4p:16 2/6:16 2/5p:16 2/5:16 3/7:16 3/5p:16 3/4p:16 |
      4/6:4 3/4:4 4/7~:2`,
  },
  {
    id: 'harmonicMinor-baroque-steps',
    title: 'Baroque steps', scale: 'harmonicMinor', style: 'Neoclassical', difficulty: 'Medium', tempo: 80,
    why: 'Each main note gets a neighbour beside it, a trick from classical music. The raised 7 sits a half step under the root and pulls hard towards it.',
    tab: `
      4/7:16 4/6:16 4/7:16 3/4:16 3/5:16 3/4:16 3/5:16 3/7:16 2/5:16 3/7:16 2/5:16 2/6:16 2/5:16 3/7:16 3/5:16 3/4:16 |
      4/7:8 4/6:8 3/4:8 4/6:8 4/7~:2`,
  },
  {
    id: 'harmonicMinor-diminished-ladder',
    title: 'Diminished ladder', scale: 'harmonicMinor', style: 'Neoclassical', difficulty: 'Hard', tempo: 84,
    why: 'The notes 7, 2, 4 and ♭6 form a diminished 7 chord, all equally spaced. That tension finally releases to the root.',
    tab: `
      5/8:8t 4/6:8t 3/4:8t 3/7:8t 2/6:8t 1/4:8t 1/7:8t 1/4p:8t 2/6:8t 3/7:8t 3/4p:8t 4/6:8t |
      4/7:4 3/5:4 4/7~:2`,
  },
  {
    id: 'harmonicMinor-minor-two-five',
    title: 'Minor two-five', scale: 'harmonicMinor', style: 'Other styles', difficulty: 'Medium', tempo: 100, swing: true,
    why: 'The first half outlines iiø7, the second half V7, and bar 2 arrives on i. The raised 7 is the 3 of the V chord.',
    tab: `
      3/4:8 3/7:8 2/6:8 1/5:8 1/4:8 2/6:8 2/5:8 3/7:8 |
      3/5:8 3/4:8 4/6:8 4/7:8 3/5~:2`,
  },
]
