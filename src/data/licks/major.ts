import type { Lick } from '../../theory/lick'

export const major: Lick[] = [
  {
    id: 'major-power-metal-chorus',
    title: 'Power metal chorus', scale: 'major', style: 'Heavy metal', difficulty: 'Easy', tempo: 96,
    why: 'The 7 sits a half step below the root and keeps pushing up into it. That push gives power metal its lift.',
    tab: `
      1/5:4 1/4:8 1/5:8 1/7:4 2/5:4 |
      2/7:8 1/4:8 1/5:4 1/5~:2`,
  },
  {
    id: 'major-royal-sequence',
    title: 'Royal sequence', scale: 'major', style: 'Neoclassical', difficulty: 'Medium', tempo: 80,
    why: 'Each group dips below its starting note and comes back. Baroque composers decorated scales in the same way.',
    tab: `
      1/5:16 1/4p:16 2/7:16 1/4:16 1/4:16 2/7:16 2/5p:16 2/7h:16 2/7:16 2/5p:16 3/7:16 2/5:16 2/5:16 3/7:16 3/6p:16 3/7h:16 |
      3/6:4 2/5:4 1/5~:2`,
  },
  {
    id: 'major-three-note-climb',
    title: 'Three-note climb', scale: 'major', style: 'Shred', difficulty: 'Medium', tempo: 84,
    why: 'Three notes per string is the standard shred layout. Pick once per string and let your fingers do the rest.',
    tab: `
      4/4:8t 4/6h:8t 4/7h:8t 3/4:8t 3/6h:8t 3/7h:8t 2/5:8t 2/7h:8t 2/9h:8t 1/5:8t 1/7h:8t 1/9h:8t |
      1/9~:2 1/5:2`,
  },
  {
    id: 'major-first-melody',
    title: 'First melody', scale: 'major', style: 'Other styles', difficulty: 'Easy', tempo: 92,
    why: 'It starts on the 3 and steps down to the root at the end: 4, 3, 2, 1. That descent is the sound of arriving home.',
    tab: `
      3/6:4 3/7:8 2/5:8 2/7:4 2/5:4 |
      3/7:8 3/6:8 3/4:4 4/7~:2`,
  },
  {
    id: 'major-walking-thirds',
    title: 'Walking thirds', scale: 'major', style: 'Other styles', difficulty: 'Medium', tempo: 88,
    why: 'Skip one note, step back, repeat. These skips are thirds, the same distance used to build chords.',
    tab: `
      4/7:8 3/6:8 3/4:8 3/7:8 3/6:8 2/5:8 3/7:8 2/7:8 |
      2/5:8 1/4:8 2/7:8 1/5:8 1/5~:2`,
  },
  {
    id: 'major-chord-tone-arc',
    title: 'Chord-tone arc', scale: 'major', style: 'Other styles', difficulty: 'Medium', tempo: 104, swing: true,
    why: 'The first four notes are 3, 5, 7 and 9 of the home chord. The marked note is outside the key and slides you up into the 5.',
    tab: `
      5/4:8 5/7:8 4/6:8 3/4:8 4/7:8 4/4:8 5/7:8 5/5:8 |
      5/4:8 5/5:8 5/6x:8 5/7:8 4/7~:2`,
  },
  {
    id: 'major-ringing-sixths',
    title: 'Ringing sixths', scale: 'major', style: 'Other styles', difficulty: 'Medium', tempo: 84,
    why: 'Each pair is a sixth apart. Use two fingers, or pick and finger, and skip the string between them.',
    tab: `
      3/4+1/4:4 3/6+1/5:4 3/7+1/7:4 3/6+1/5:4 |
      3/4+1/4:8 3/4+1/4:8 3/6+1/5:2.`,
  },
]
