import type { Lick } from '../../theory/lick'

export const phrygianDominant: Lick[] = [
  {
    id: 'phrygianDominant-desert-gate',
    title: 'Desert gate', scale: 'phrygianDominant', style: 'Heavy metal', difficulty: 'Easy', tempo: 80,
    why: 'The wide gap from ♭2 to 3 is the whole character of this scale. Everything here circles around it.',
    tab: `
      4/7:8 4/8:8 3/6:4 4/8:8 4/7:4. |
      3/7:8 3/6p:8 4/8:4 4/7~:2`,
  },
  {
    id: 'phrygianDominant-fifth-chord-tension',
    title: 'Fifth-chord tension', scale: 'phrygianDominant', style: 'Neoclassical', difficulty: 'Easy', tempo: 76,
    why: "Play this over the V chord of a minor key. The major 3 is that key's raised 7, waiting to resolve.",
    tab: `
      2/6:4 2/5:8 3/7:8 3/6:4 2/5:4 |
      3/7:8 3/6:8 4/8:4 4/7~:2`,
  },
  {
    id: 'phrygianDominant-pharaoh-triplets',
    title: 'Pharaoh triplets', scale: 'phrygianDominant', style: 'Neoclassical', difficulty: 'Medium', tempo: 84,
    why: 'Groups of three climbing one scale step at a time, then a plain arpeggio down to the root.',
    tab: `
      4/7:8t 4/8h:8t 3/6:8t 4/8:8t 3/6:8t 3/7h:8t 3/6:8t 3/7h:8t 2/5:8t 3/7:8t 2/5:8t 2/6h:8t |
      2/5:4 3/6:4 4/7~:2`,
  },
  {
    id: 'phrygianDominant-sandstorm',
    title: 'Sandstorm', scale: 'phrygianDominant', style: 'Shred', difficulty: 'Hard', tempo: 84,
    why: 'Descending fours. Practise each group of four alone, then join two, then all of them.',
    tab: `
      1/6:16 1/5p:16 2/8:16 2/6p:16 1/5:16 2/8:16 2/6p:16 2/5p:16 2/8:16 2/6p:16 2/5p:16 3/7:16 2/6:16 2/5p:16 3/7:16 3/6p:16 |
      4/8:4 3/6:4 4/7~:2`,
  },
]
