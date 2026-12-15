import type { Lick } from '../../theory/lick'

export const minorPentatonic: Lick[] = [
  {
    id: 'minorPentatonic-bend-and-cry',
    title: 'Bend and cry', scale: 'minorPentatonic', style: 'Heavy metal', difficulty: 'Easy', tempo: 72,
    why: 'One long bend held with vibrato says more than a fast run. The 4 becomes the 5, and the rest of the line falls home.',
    tab: `
      3/7b2~:2 2/5:4 3/7:4 |
      3/5:4 4/5:8 4/7:8 4/7~:2`,
  },
  {
    id: 'minorPentatonic-call-and-answer',
    title: 'Call and answer', scale: 'minorPentatonic', style: 'Other styles', difficulty: 'Easy', tempo: 80, swing: true,
    why: 'The opening bend pushes the 4 up to the 5, so one string sings two scale notes. Bar 2 answers bar 1 and comes home to the root.',
    tab: `
      3/7b2:4 2/5:8 1/5:8 2/8:8 2/5:8 3/7:4 |
      3/7:8 3/5p:8 4/7:4 4/5:8 4/7~:4.`,
  },
  {
    id: 'minorPentatonic-climbing-fours',
    title: 'Climbing fours', scale: 'minorPentatonic', style: 'Shred', difficulty: 'Medium', tempo: 84,
    why: 'Play four notes, go back three, repeat. Sequences like this turn a scale into a run, and the last bend lands on the 5.',
    tab: `
      6/5:16 6/8:16 5/5:16 5/7:16 6/8:16 5/5:16 5/7:16 4/5:16 5/5:16 5/7:16 4/5:16 4/7:16 5/7:16 4/5:16 4/7:16 3/5:16 |
      4/5:16 4/7:16 3/5:16 3/7:16 3/7b2~:2.`,
  },
  {
    id: 'minorPentatonic-pull-off-triplets',
    title: 'Pull-off triplets', scale: 'minorPentatonic', style: 'Shred', difficulty: 'Medium', tempo: 92,
    why: 'The same three-note shape falls across the strings. Pull-offs let the fretting hand do a third of the work.',
    tab: `
      1/8:8t 1/5p:8t 2/8:8t 2/8:8t 2/5p:8t 3/7:8t 3/7:8t 3/5p:8t 4/7:8t 4/7:8t 4/5p:8t 5/7:8t |
      4/5:8t 4/7h:8t 3/5:8t 4/7~:2.`,
  },
  {
    id: 'minorPentatonic-campfire-theme',
    title: 'Campfire theme', scale: 'minorPentatonic', style: 'Other styles', difficulty: 'Easy', tempo: 90,
    why: 'It moves mostly by one scale step at a time, which is why it feels like something you could sing. The ♭7 just before the end pulls up to the root.',
    tab: `
      4/7:4 3/5:8 3/7:8 2/5:4 3/7:4 |
      3/5:8 3/7:8 3/5:8 4/7:8 4/5:4 4/7:4`,
  },
  {
    id: 'minorPentatonic-low-string-strut',
    title: 'Low-string strut', scale: 'minorPentatonic', style: 'Other styles', difficulty: 'Easy', tempo: 88, swing: true,
    why: 'Repeating the root makes this a riff rather than a solo line. Everything else circles back to it.',
    tab: `
      6/5:8 6/5:8 6/8:8 6/5:8 5/5:8 5/7:8 5/5:8 6/8:8 |
      6/5:4 5/7:8 5/5:8 6/8:8 6/5~:4.`,
  },
]
