import type { Lick } from '../../theory/lick'

export const blues: Lick[] = [
  {
    id: 'blues-siren-bends',
    title: 'Siren bends', scale: 'blues', style: 'Heavy metal', difficulty: 'Medium', tempo: 78,
    why: 'Two bends from the same fret: first to the ♭5, then to the 5. The tension of the first makes the second feel like a release.',
    tab: `
      3/7b1:4 3/7b2:4 2/8:8 2/5p:8 3/7:4 |
      3/8:8 3/7p:8 3/5p:8 4/7:8 4/7~:2`,
  },
  {
    id: 'blues-box-shape-burner',
    title: 'Box-shape burner', scale: 'blues', style: 'Shred', difficulty: 'Medium', tempo: 88,
    why: 'A three-note loop repeated until it becomes rhythm. The way out goes through the ♭5.',
    tab: `
      2/8:8t 2/5p:8t 3/7:8t 2/8:8t 2/5p:8t 3/7:8t 2/8:8t 2/5p:8t 3/7:8t 2/8:8t 2/5p:8t 3/7:8t |
      2/8:8t 2/5p:8t 3/8:8t 4/7~:2.`,
  },
  {
    id: 'blues-crawl-through-the-blue-note',
    title: 'Crawl through the blue note', scale: 'blues', style: 'Other styles', difficulty: 'Easy', tempo: 76, swing: true,
    why: 'The ♭5 is touched once between two 4s. It works because it keeps moving.',
    tab: `
      3/5:8 3/7:8 3/8:8 3/7:8 3/5:4 4/7:4 |
      4/5:8 4/7:8 3/5:8 4/7:8 4/7~:2`,
  },
  {
    id: 'blues-garage-riff',
    title: 'Garage riff', scale: 'blues', style: 'Heavy metal', difficulty: 'Medium', tempo: 90,
    why: 'The quick 4, ♭5, 5 climb adds snarl to a riff that is otherwise plain minor pentatonic.',
    tab: `
      6/5:8 6/5:16 6/8:16 5/5:8 5/6:16 5/7h:16 5/5:8 6/8:8 6/5:4 |
      6/5:8 6/8:8 5/5:16 5/6h:16 5/5p:16 6/8:16 6/5:2`,
  },
  {
    id: 'blues-triplet-tumble',
    title: 'Triplet tumble', scale: 'blues', style: 'Other styles', difficulty: 'Medium', tempo: 72,
    why: 'You pass the ♭5 twice going down, then use it to climb to the 5. Ending on the 5 leaves room for another phrase.',
    tab: `
      2/8:8t 2/5p:8t 3/8:8t 3/7:8t 3/5p:8t 4/7:8t 3/5:8t 4/7:8t 4/5:8t 5/7:8t 5/6:8t 5/5:8t |
      4/7:4 3/5:8t 3/7:8t 3/8:8t 2/5~:2`,
  },
  {
    id: 'blues-bend-then-bite',
    title: 'Bend, then bite', scale: 'blues', style: 'Other styles', difficulty: 'Hard', tempo: 70,
    why: 'The first bend goes a half step to the ♭5 and the second a whole step to the 5. Hearing the gap between them is the real exercise.',
    tab: `
      3/7b1r:4 3/5:8 4/7:8 3/7b2:4 2/5:8 2/8:8 |
      1/5:8t 2/8:8t 2/5:8t 3/8:8t 3/7p:8t 3/5p:8t 4/7~:2`,
  },
  {
    id: 'blues-late-set-line',
    title: 'Late-set line', scale: 'blues', style: 'Other styles', difficulty: 'Medium', tempo: 110, swing: true,
    why: 'Even eighth notes walk up and down through the ♭5. Swing and steady flow make a blues scale sound like jazz.',
    tab: `
      4/7:8 3/5:8 3/7:8 3/8:8 2/5:8 2/8:8 2/5:8 3/8:8 |
      3/7:8 3/5:8 4/7:8 4/5:8 5/7:8 4/5:8 4/7:4`,
  },
]
