import type { Lick } from '../../theory/lick'

export const locrian: Lick[] = [
  {
    id: 'locrian-tritone-march',
    title: 'Tritone march', scale: 'locrian', style: 'Heavy metal', difficulty: 'Easy', tempo: 92,
    why: 'Root to ♭5 is the tritone, the interval that opened the door to heavy metal.',
    tab: `
      6/5:8 5/6:8 6/5:8 5/5:8 6/5:8 6/8:8 6/6:4 |
      6/5:8 5/6:8 6/5:8 5/5:8 6/5:2`,
  },
  {
    id: 'locrian-falling-glass',
    title: 'Falling glass', scale: 'locrian', style: 'Shred', difficulty: 'Hard', tempo: 80,
    why: 'Descending fours in the most unstable mode. It ends by jumping to the ♭5 and back, so it resolves only just.',
    tab: `
      1/8:16 1/6p:16 1/5p:16 2/8:16 1/6:16 1/5p:16 2/8:16 2/6p:16 1/5:16 2/8:16 2/6p:16 2/4p:16 3/8:16 3/7p:16 3/5p:16 4/8:16 |
      4/7:4 3/8:4 4/7~:2`,
  },
  {
    id: 'locrian-half-diminished-climb',
    title: 'Half-diminished climb', scale: 'locrian', style: 'Other styles', difficulty: 'Medium', tempo: 96, swing: true,
    why: 'The first four notes spell a m7♭5 chord: 1, ♭3, ♭5, ♭7. This is the main place Locrian gets used.',
    tab: `
      4/7:8 3/5:8 3/8:8 2/8:8 1/6:8 1/5:8 2/8:8 2/6:8 |
      3/8:8 3/7:8 3/5:8 4/8:8 4/7:2`,
  },
  {
    id: 'locrian-broken-floor',
    title: 'Broken floor', scale: 'locrian', style: 'Heavy metal', difficulty: 'Easy', tempo: 88,
    why: 'It ends on the ♭5, the least restful note available. In a metal riff that lack of rest is the point.',
    tab: `
      6/5:8 6/5:8 6/6:8 6/5:8 5/6:4 5/5:4 |
      6/8:8 6/6:8 6/5:4 5/6:2`,
  },
  {
    id: 'locrian-two-bar-question',
    title: 'Two-bar question', scale: 'locrian', style: 'Other styles', difficulty: 'Easy', tempo: 80,
    why: 'Slow enough to hear each tense note. Try it over the m7♭5 backing and notice that the root never feels fully settled.',
    tab: `
      2/6:4 3/8:8 3/7:8 3/5:4 4/7:4 |
      4/8:4 3/5:8 4/8:8 4/7:2`,
  },
]
