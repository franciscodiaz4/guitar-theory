import type { Lick } from '../../theory/lick'

export const lydian: Lick[] = [
  {
    id: 'lydian-flying-lead',
    title: 'Flying lead', scale: 'lydian', style: 'Heavy metal', difficulty: 'Easy', tempo: 80,
    why: 'The ♯4 brushes up against the 5 in bar 1. It is a favourite colour for soaring instrumental guitar.',
    tab: `
      4/7:8 3/6:8 2/5:4 2/4:8 2/5:8 2/7:4 |
      1/4:4 2/7:8 2/5:8 3/6~:2`,
  },
  {
    id: 'lydian-skyward-legato',
    title: 'Skyward legato', scale: 'lydian', style: 'Shred', difficulty: 'Medium', tempo: 84,
    why: 'Three strings up with hammer-ons, then back down. The ♯4 resolves to the 5 at the end.',
    tab: `
      3/4:8t 3/6h:8t 3/8h:8t 2/4:8t 2/5h:8t 2/7h:8t 1/4:8t 1/5h:8t 1/7h:8t 1/7:8t 1/5p:8t 1/4p:8t |
      2/7:4 2/4:4 2/5~:2`,
  },
  {
    id: 'lydian-space-pedal',
    title: 'Space pedal', scale: 'lydian', style: 'Shred', difficulty: 'Medium', tempo: 80,
    why: 'The high root keeps returning while a melody moves under it. That repeated note is called a pedal.',
    tab: `
      1/5:16 2/7:16 1/5:16 2/5:16 1/5:16 2/4:16 1/5:16 2/5:16 1/4:4 2/7:4 |
      2/5:4 2/4:4 3/6~:2`,
  },
  {
    id: 'lydian-slow-sunrise',
    title: 'Slow sunrise', scale: 'lydian', style: 'Other styles', difficulty: 'Easy', tempo: 72,
    why: 'You step 1, 2, 3 and expect the 4, but the ♯4 arrives instead. Ending on the 3 keeps it hanging in the air.',
    tab: `
      4/7:4 3/4:4 3/6:4 3/8:4 |
      2/5:2 3/8:4 3/6:4`,
  },
  {
    id: 'lydian-floating-fourths',
    title: 'Floating fourths', scale: 'lydian', style: 'Other styles', difficulty: 'Medium', tempo: 96, swing: true,
    why: 'Every pair is a fourth apart, which avoids the usual chord shapes. It stops on the 7, not the root.',
    tab: `
      4/6:8 3/6:8 4/4:8 3/4:8 3/4:8 2/5:8 3/6:8 2/7:8 |
      2/4:8 1/4:8 2/5:8 1/5:8 1/4~:2`,
  },
  {
    id: 'lydian-raised-four-slide',
    title: 'Raised-four slide', scale: 'lydian', style: 'Other styles', difficulty: 'Easy', tempo: 84,
    why: 'Slide from the 3 up to the ♯4 and back. In bar 2 the ♯4 resolves up by a half step to the 5.',
    tab: `
      3/6:4 3/8s:8 3/6s:8 2/5:4 2/7:8 2/5:8 |
      2/4:8 2/5h:8 3/6:4 4/7~:2`,
  },
]
