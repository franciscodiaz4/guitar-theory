import type { Lick } from '../../theory/lick'

export const dorian: Lick[] = [
  {
    id: 'dorian-raised-six-hook',
    title: 'Raised-six hook', scale: 'dorian', style: 'Heavy metal', difficulty: 'Easy', tempo: 84,
    why: 'It opens on the natural 6, so the ear knows straight away that this is not plain minor.',
    tab: `
      2/7:4 2/8:8 2/7:8 2/5:4 3/7:4 |
      3/5:8 3/7:8 4/4:4 4/7~:2`,
  },
  {
    id: 'dorian-fusion-fire',
    title: 'Fusion fire', scale: 'dorian', style: 'Shred', difficulty: 'Hard', tempo: 84,
    why: 'Three notes per string played in groups of four, so the accents keep shifting between strings.',
    tab: `
      4/4:16 4/5h:16 4/7h:16 3/4:16 3/5h:16 3/7h:16 2/5:16 2/7h:16 2/8h:16 1/5:16 1/7h:16 1/8h:16 1/7p:16 1/5p:16 2/8:16 2/7p:16 |
      2/5:4 3/7:4 4/7~:2`,
  },
  {
    id: 'dorian-pocket-groove',
    title: 'Pocket groove', scale: 'dorian', style: 'Other styles', difficulty: 'Easy', tempo: 88,
    why: 'The natural 6 appears high in bar 1 and low in bar 2. The rest matters as much as the notes.',
    tab: `
      4/7:8 4/5:16 4/7:16 r:8 3/5:16 3/7:16 2/7:8 2/5:8 3/7:4 |
      3/5:8 4/7:8 4/4:8 4/5h:8 4/7~:2`,
  },
  {
    id: 'dorian-natural-six-bend',
    title: 'Natural-six bend', scale: 'dorian', style: 'Other styles', difficulty: 'Medium', tempo: 76, swing: true,
    why: 'A half-step bend from 6 to ♭7. Minor blues players add this 6 when the IV chord comes around, because it is the 3 of that chord.',
    tab: `
      2/7b1:4 2/5:8 3/7:8 2/5:4 2/7:8 2/5:8 |
      3/7:8t 3/5p:8t 4/7:8t 4/4:4 4/7~:2`,
  },
  {
    id: 'dorian-minor-seven-stairway',
    title: 'Minor-seven stairway', scale: 'dorian', style: 'Other styles', difficulty: 'Medium', tempo: 108, swing: true,
    why: 'It climbs 1, ♭3, 5, ♭7, 9: a minor 9 chord one note at a time. The way down fills in the scale.',
    tab: `
      4/7:8 3/5:8 2/5:8 2/8:8 1/7:8 1/5:8 2/7:8 2/5:8 |
      3/7:8 2/7:8 2/5:8 3/5:8 3/4:4 4/7:4`,
  },
  {
    id: 'dorian-organ-rock-run',
    title: 'Organ-rock run', scale: 'dorian', style: 'Shred', difficulty: 'Hard', tempo: 88,
    why: 'Fast pull-offs down the scale. The natural 6 keeps it from sounding like plain natural minor.',
    tab: `
      1/8:16 1/7p:16 1/5p:16 2/8:16 1/5:16 2/8:16 2/7p:16 2/5p:16 2/7:16 2/5p:16 3/7:16 3/5p:16 3/7:16 3/5p:16 3/4p:16 4/7:16 |
      4/5:16 4/7h:16 3/4:16 3/5h:16 3/7b2:4 4/7~:2`,
  },
]
