import type { Lick } from '../../theory/lick'

export const minor: Lick[] = [
  {
    id: 'minor-twin-guitar-thirds',
    title: 'Twin-guitar thirds', scale: 'minor', style: 'Heavy metal', difficulty: 'Medium', tempo: 92,
    why: 'The sound of two guitars in harmony, squeezed onto one. Both notes move up the scale together, a third apart.',
    tab: `
      3/5+2/5:4 3/7+2/6:4 3/9+2/8:4 3/7+2/6:4 |
      3/5+2/5:8 3/7+2/6:8 3/5+2/5:4 3/5+2/5~:2`,
  },
  {
    id: 'minor-legato-waterfall',
    title: 'Legato waterfall', scale: 'minor', style: 'Shred', difficulty: 'Hard', tempo: 84,
    why: 'Three pull-offs per string down the whole scale. Keep the triplets even when you change strings.',
    tab: `
      1/8:8t 1/7p:8t 1/5p:8t 2/8:8t 2/6p:8t 2/5p:8t 3/7:8t 3/5p:8t 3/4p:8t 4/9:8t 4/7p:8t 4/5p:8t |
      4/7:4 3/5:4 4/7~:2`,
  },
  {
    id: 'minor-night-drive',
    title: 'Night drive', scale: 'minor', style: 'Heavy metal', difficulty: 'Easy', tempo: 84,
    why: 'The ♭6 falling to the 5 is the saddest half step in the scale. The pentatonic leaves it out.',
    tab: `
      4/7:8 3/4:8 3/5:4 2/5:4 2/6:8 2/5:8 |
      3/7:8 3/5:8 3/4:4 4/7~:2`,
  },
  {
    id: 'minor-gallop-run',
    title: 'Gallop run', scale: 'minor', style: 'Heavy metal', difficulty: 'Hard', tempo: 96,
    why: 'The gallop, one long and two short, sits on the root and then the 4. After that the scale runs straight up to the high root.',
    tab: `
      6/5:8 6/5:16 6/5:16 6/7:8 6/8h:8 5/5:8 5/5:16 5/5:16 5/7:8 5/8h:8 |
      4/5:16 4/7h:16 3/4:16 3/5h:16 3/7h:16 2/5:16 2/6h:16 2/8h:16 1/5~:2`,
  },
  {
    id: 'minor-autumn-window',
    title: 'Autumn window', scale: 'minor', style: 'Other styles', difficulty: 'Medium', tempo: 80,
    why: 'A long walk down from the ♭3. Landing on strong beats with the ♭3 and ♭7 keeps it minor without a chord behind it.',
    tab: `
      1/8:4 1/7:8 1/5:8 2/8:4 2/6:8 2/5:8 |
      3/7:8 2/5:8 3/7:8 3/5:8 4/7:2`,
  },
]
