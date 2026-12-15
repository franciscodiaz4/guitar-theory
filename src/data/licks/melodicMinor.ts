import type { Lick } from '../../theory/lick'

export const melodicMinor: Lick[] = [
  {
    id: 'melodicMinor-moonlit-ascent',
    title: 'Moonlit ascent', scale: 'melodicMinor', style: 'Neoclassical', difficulty: 'Medium', tempo: 80,
    why: 'Baroque composers raised both the 6 and 7 when climbing in minor. It makes the path to the root smooth.',
    tab: `
      4/7:8t 3/4:8t 3/5h:8t 3/7:8t 2/5:8t 2/7h:8t 1/4:8t 1/5h:8t 1/7h:8t 1/8:4 |
      1/7:8 1/4p:8 2/7:4 1/5~:2`,
  },
  {
    id: 'melodicMinor-sleek-minor',
    title: 'Sleek minor', scale: 'melodicMinor', style: 'Shred', difficulty: 'Medium', tempo: 84,
    why: 'Descending fours with a bright top half. The ♭3 near the end reveals that it was minor all along.',
    tab: `
      1/7:16 1/5p:16 1/4p:16 2/7:16 1/5:16 1/4p:16 2/7:16 2/5p:16 1/4:16 2/7:16 2/5p:16 3/7:16 2/7:16 2/5p:16 3/7:16 3/5p:16 |
      3/4:4 4/6:4 4/7~:2`,
  },
  {
    id: 'melodicMinor-rising-six-seven',
    title: 'Rising six-seven', scale: 'melodicMinor', style: 'Other styles', difficulty: 'Easy', tempo: 84,
    why: 'Minor at the bottom, major at the top. The natural 6 and 7 make a smooth path up to the root.',
    tab: `
      4/7:8 3/4:8 3/5:8 3/7:8 2/5:8 2/7:8 1/4:4 |
      1/5:4 2/7:8 2/5:8 3/5:2`,
  },
  {
    id: 'melodicMinor-minor-major-arpeggio',
    title: 'Minor-major arpeggio', scale: 'melodicMinor', style: 'Other styles', difficulty: 'Medium', tempo: 96, swing: true,
    why: 'It spells 1, ♭3, 5, 7, 9: the mysterious minor-major 7 sound. It rests on the 2, also called the 9.',
    tab: `
      4/7:8 3/5:8 2/5:8 1/4:8 1/7:8 1/4:8 2/5:8 3/5:8 |
      3/4:8 4/6:8 4/7:8 3/5:8 3/4~:2`,
  },
  {
    id: 'melodicMinor-target-practice',
    title: 'Target practice', scale: 'melodicMinor', style: 'Other styles', difficulty: 'Hard', tempo: 100, swing: true,
    why: 'Surround a chord tone from above and below, then land on it. Jazz players call this an enclosure, and the marked note exists only to aim at the 5.',
    tab: `
      3/7:8 3/4:8 3/5:4 2/7:8 2/4x:8 2/5:4 |
      1/7:8 1/4:8 1/5:8 2/7:8 2/5~:2`,
  },
]
