import type { Lick } from '../../theory/lick'

export const phrygian: Lick[] = [
  {
    id: 'phrygian-shadow-riff',
    title: 'Shadow riff', scale: 'phrygian', style: 'Heavy metal', difficulty: 'Easy', tempo: 92,
    why: 'Almost everything happens between the root and the ♭2, one fret apart. That half step is the whole mood.',
    tab: `
      6/5:8 6/5:8 6/6:4 6/5:8 6/5:8 6/8:4 |
      6/6:8 6/5:8 6/6:8 6/8:8 6/5:2`,
  },
  {
    id: 'phrygian-spanish-turn',
    title: 'Spanish turn', scale: 'phrygian', style: 'Neoclassical', difficulty: 'Medium', tempo: 84,
    why: 'The quick root, ♭2, root turn is a flamenco ornament. The last bar falls 4, ♭3, ♭2, 1.',
    tab: `
      4/7:8t 4/8h:8t 4/7p:8t 4/5:4 4/7:8 4/8:8 3/5:4 |
      3/7:8 3/5:8 4/8:4 4/7~:2`,
  },
  {
    id: 'phrygian-trapdoor',
    title: 'Trapdoor', scale: 'phrygian', style: 'Shred', difficulty: 'Hard', tempo: 84,
    why: 'A two-octave fall through the scale that ends with the ♭2 dropping to the lowest root.',
    tab: `
      1/5:16 1/6h:16 1/8h:16 1/6p:16 1/5p:16 2/8:16 2/6p:16 2/5p:16 3/7:16 3/5p:16 4/8:16 4/7p:16 4/5:16 5/8:16 5/7p:16 5/5p:16 |
      6/8:8 6/6p:8 6/5:4 6/5~:2`,
  },
]
