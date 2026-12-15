import type { Lick } from '../../theory/lick'

export const majorPentatonic: Lick[] = [
  {
    id: 'majorPentatonic-victory-call',
    title: 'Victory call', scale: 'majorPentatonic', style: 'Heavy metal', difficulty: 'Easy', tempo: 92,
    why: 'Root, 3, 5, root: a major arpeggio played like a fanfare. This is the heroic side of power metal.',
    tab: `
      4/7:4 3/6:4 2/5:4 1/5:4 |
      1/7:8 1/5:8 2/7:4 1/5~:2`,
  },
  {
    id: 'majorPentatonic-sunlit-sequence',
    title: 'Sunlit sequence', scale: 'majorPentatonic', style: 'Shred', difficulty: 'Medium', tempo: 80,
    why: 'Descending groups of four, each starting one scale note lower. With no half steps in the scale, it sounds open even at speed.',
    tab: `
      1/7:16 1/5p:16 2/7:16 2/5p:16 1/5:16 2/7:16 2/5p:16 3/6:16 2/7:16 2/5p:16 3/6:16 3/4p:16 2/5:16 3/6:16 3/4p:16 4/7:16 |
      4/7:4 3/6:4 2/5~:2`,
  },
  {
    id: 'majorPentatonic-porch-swing',
    title: 'Porch swing', scale: 'majorPentatonic', style: 'Other styles', difficulty: 'Easy', tempo: 96,
    why: 'The hammer-on from 2 to 3 is the classic country sound. The 3 is the note that says "major".',
    tab: `
      3/4:8 3/6h:8 2/5:4 2/7:8 2/5:8 3/6:4 |
      3/4:8 3/6:8 3/4:8 4/7:8 4/4:4 4/7:4`,
  },
  {
    id: 'majorPentatonic-sweet-bend',
    title: 'Sweet bend', scale: 'majorPentatonic', style: 'Other styles', difficulty: 'Medium', tempo: 78, swing: true,
    why: 'Bending the 2 up to the 3 gives the sweeter side of blues, with no minor notes at all.',
    tab: `
      3/4b2:8 2/5:8 1/5:4 2/7:8 2/5:8 3/6:4 |
      3/6:8t 3/4p:8t 4/7:8t 4/4:4 4/7~:2`,
  },
  {
    id: 'majorPentatonic-double-stop-slide',
    title: 'Double-stop slide', scale: 'majorPentatonic', style: 'Other styles', difficulty: 'Medium', tempo: 92,
    why: 'Two notes at once outline the chord without strumming it. The slide connects the 2 and 3 under a held 5.',
    tab: `
      3/6+2/5:4 3/6+2/5:8 2/7+1/7:8 2/5+1/5:4 3/6+2/5:4 |
      3/4:8 3/6s+2/5:8 4/7:4 4/4:8 4/7:8 4/7:4`,
  },
  {
    id: 'majorPentatonic-climb-to-the-chorus',
    title: 'Climb to the chorus', scale: 'majorPentatonic', style: 'Other styles', difficulty: 'Easy', tempo: 88,
    why: 'One steady climb from root to root. It overshoots by a step and settles back, which makes the ending feel earned.',
    tab: `
      4/7:8 3/4:8 3/6:8 2/5:8 2/7:4 1/5:4 |
      2/7:8 1/5:8 1/7:4 1/5~:2`,
  },
]
