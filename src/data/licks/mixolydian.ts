import type { Lick } from '../../theory/lick'

export const mixolydian: Lick[] = [
  {
    id: 'mixolydian-highway-bend',
    title: 'Highway bend', scale: 'mixolydian', style: 'Heavy metal', difficulty: 'Medium', tempo: 92,
    why: 'Bending the 6 up to the ♭7 gives hard rock its grin. The major 3 keeps it from turning dark.',
    tab: `
      2/7b1:4 2/7:8 2/5:8 3/6:8 3/7:8 2/5:4 |
      3/7:8 3/6p:8 4/5:4 4/7~:2`,
  },
  {
    id: 'mixolydian-triplet-roller',
    title: 'Triplet roller', scale: 'mixolydian', style: 'Shred', difficulty: 'Medium', tempo: 88,
    why: 'Groups of three, each starting a scale step lower than the last, over a dominant chord.',
    tab: `
      2/8:8t 2/7p:8t 2/5p:8t 2/7:8t 2/5p:8t 3/7:8t 2/5:8t 3/7:8t 3/6p:8t 3/7:8t 3/6p:8t 3/4p:8t |
      3/4:8t 3/6h:8t 3/7h:8t 3/6:4 4/7~:2`,
  },
  {
    id: 'mixolydian-minor-to-major-nudge',
    title: 'Minor-to-major nudge', scale: 'mixolydian', style: 'Other styles', difficulty: 'Easy', tempo: 84, swing: true,
    why: 'The marked ♭3 is outside the scale, and hammering it into the 3 is a signature blues sound. The ♭7 matches the dominant 7 chord.',
    tab: `
      3/5x:8 3/6h:8 2/5:8 1/5:8 2/8:8 2/7:8 2/5:4 |
      3/7:8 3/6:8 3/4:8 4/5:8 4/7~:2`,
  },
  {
    id: 'mixolydian-snappy-pickin',
    title: "Snappy pickin'", scale: 'mixolydian', style: 'Other styles', difficulty: 'Hard', tempo: 88,
    why: 'Country lines over a 7 chord mix the ♭7 with a quick ♭3 to 3 hammer. Pick hard, and keep the notes short.',
    tab: `
      3/4:16 3/6h:16 2/5:16 2/7:16 2/8:8 2/7:8 2/5:8 3/7:8 3/6:4 |
      4/4:16 4/5h:16 4/7:16 3/4:16 3/5x:16 3/6h:16 4/7:8 4/7:2`,
  },
  {
    id: 'mixolydian-dominant-ladder',
    title: 'Dominant ladder', scale: 'mixolydian', style: 'Other styles', difficulty: 'Medium', tempo: 108, swing: true,
    why: 'It climbs through the chord from its 3: 3, 5, ♭7, 9. Starting on the 3 names the chord faster than starting on the root.',
    tab: `
      5/4:8 5/7:8 4/5:8 3/4:8 3/6:8 2/5:8 2/8:8 2/7:8 |
      2/5:8 3/7:8 3/6:8 3/4:8 4/5:4 5/4:4`,
  },
  {
    id: 'mixolydian-open-road-riff',
    title: 'Open-road riff', scale: 'mixolydian', style: 'Heavy metal', difficulty: 'Easy', tempo: 96,
    why: 'Root, ♭7, root is the backbone of many classic rock riffs. The 4 falling to the 3 keeps it major.',
    tab: `
      4/7:4 4/5:8 4/7:8 3/7:4 3/6:4 |
      4/5:8 4/4:8 4/5:4 4/7~:2`,
  },
]
