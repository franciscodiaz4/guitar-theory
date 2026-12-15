import { bandLayer, type Feel } from '../audio/band'
import type { NoteEvent } from '../audio/engine'
import { lickLayer } from '../audio/layers'
import { chordsInKey, type Chord } from '../theory/chords'
import { midiAt, threePerString } from '../theory/fretboard'
import { BAR, DURATIONS, TICKS, type Difficulty, type LickNote } from '../theory/lick'
import { mod, pitchClass } from '../theory/notes'
import type { Scale } from '../theory/scales'

export type Picking = 'Alternate' | 'Economy'

/**
 * Solos written as finger patterns, so they work in every key and scale.
 *
 * `4b:8t` is the second of the three notes (a, b, c) on string 4, as an eighth triplet.
 * h and p are hammer-on and pull-off, ~ is vibrato. Half notes and longer
 * move to the nearest chord tone, so phrases land well whatever the scale.
 */
export interface Drill {
  id: string
  title: string
  difficulty: Difficulty
  picking: Picking
  skipping: boolean
  tempo: number
  feel: Feel
  about: string
  /** Chords built on these scale steps, one per bar. */
  chords: number[]
  phrases: { name: string; tip: string; tab: string }[]
}

const ALL = [6, 5, 4, 3, 2, 1].flatMap((s) => ['a', 'b', 'c'].map((n) => s + n))
const at = (note: string) => ALL.indexOf(note)

/** Every note from one place to another, in either direction. */
function run(from: string, to: string, length: string): string {
  const [a, b] = [at(from), at(to)]
  const list = a <= b ? ALL.slice(a, b + 1) : ALL.slice(b, a + 1).reverse()
  return list.map((n) => `${n}:${length}`).join(' ')
}
/** Groups of `size` notes, each group starting one note further along. */
function sequence(from: string, size: number, groups: number, step: 1 | -1, length: string): string {
  return Array.from({ length: groups }, (_, g) =>
    Array.from({ length: size }, (_, i) => `${ALL[at(from) + step * (g + i)]}:${length}`)).flat().join(' ')
}
const each = (notes: string, length: string) => notes.split(' ').map((n) => `${n}:${length}`).join(' ')

export const DRILLS: Drill[] = [
  {
    id: 'three-step-march', title: 'Three-Step March', difficulty: 'Easy', picking: 'Alternate', skipping: false, tempo: 84, feel: 'rock',
    about: 'Your first three-notes-per-string solo. Triplets fit the shape perfectly: every beat is one string. Strict alternate picking means the stroke flips on each new string.',
    chords: [1, 6, 4, 1, 6, 4, 5, 1],
    phrases: [
      { name: 'Up the low strings', tip: 'Down, up, down on one string, then up, down, up on the next. Do not let two downs sneak in.',
        tab: `${run('6a', '3c', '8t')} 3c:4 3b:4 4b:2~` },
      { name: 'Back down', tip: 'Place all three fingers as you reach each string, then lift them one at a time. Keep them close to the neck.',
        tab: `${run('3c', '6a', '8t')} 5a:4 5b:4 4b:2~` },
      { name: 'Up the high strings', tip: 'The same motion, one hand-shift higher. Accent the first note of each string.',
        tab: `${run('4a', '1c', '8t')} 1c:4 1b:4 2c:2~` },
      { name: 'Final descent', tip: 'One clean fall, then let the last note sing for the whole bar.',
        tab: `${run('1c', '4a', '8t')} 4b:1~` },
    ],
  },
  {
    id: 'one-way-street', title: 'One-Way Street', difficulty: 'Easy', picking: 'Economy', skipping: false, tempo: 84, feel: 'double',
    about: 'Economy picking: when you move to the next string, the pick keeps travelling the same way. Going up, every string is down, up, down, and the last down falls straight into the next string.',
    chords: [1, 1, 6, 4, 6, 4, 5, 1],
    phrases: [
      { name: 'Two strings up', tip: 'Rest the pick on the next string for an instant after each orange stroke. It should feel like one push.',
        tab: `${run('6a', '5c', '8t')} 4a:4 4b:4 ${run('5a', '4c', '8t')} 3a:2~` },
      { name: 'Two strings down', tip: 'Going down it reverses: up, down, up, with the last up pulling into the thicker string.',
        tab: `${run('1c', '2a', '8t')} 3c:4 3b:4 ${run('2c', '3a', '8t')} 4c:2~` },
      { name: 'All six', tip: 'Five string changes in one go. The sweep must stay in time, so do not rush the crossings.',
        tab: `${run('6a', '3c', '8t')} ${run('2a', '1c', '8t')} 1b:2~` },
      { name: 'All the way home', tip: 'The same road back. Watch the orange strokes at each crossing.',
        tab: `${run('1c', '4a', '8t')} ${run('5c', '6a', '8t')} 5a:2~` },
    ],
  },
  {
    id: 'mind-the-gap', title: 'Mind the Gap', difficulty: 'Easy', picking: 'Alternate', skipping: true, tempo: 88, feel: 'rock',
    about: 'A gentle start to string skipping, in eighth notes. Jumping over a string makes a plain scale sound wide and surprising.',
    chords: [1, 1, 4, 4, 6, 5, 4, 1],
    phrases: [
      { name: 'First jump', tip: 'Skip string 3. Mute it lightly with the underside of your fretting fingers.',
        tab: `${each('4a 4b 4c 2a 2b 2a 4c 4b', '8')} 4c:4 2a:4 2c:2~` },
      { name: 'One string higher', tip: 'The same jump from string 3 to string 1. Look at the string you are going to, not the one you leave.',
        tab: `${each('3a 3b 3c 1a 1b 1a 3c 3b', '8')} 3c:4 1a:4 1b:2~` },
      { name: 'Low jumps', tip: 'Thicker strings need a slightly bigger pick motion. Keep it as small as you can.',
        tab: `${each('5a 5b 5c 3a 3b 3a 5c 5b', '8')} ${each('4a 4b 4c 2a 2b 2a 4c 4b', '8')}` },
      { name: 'Landing', tip: 'All three notes on both strings, then a stepwise ending.',
        tab: `${each('3a 3b 3c 1a 1b 1c 1b 1a', '8')} 3c:4 3b:4 4b:2~` },
    ],
  },
  {
    id: 'rolling-fours', title: 'Rolling Fours', difficulty: 'Medium', picking: 'Alternate', skipping: false, tempo: 76, feel: 'double',
    about: 'Groups of four over a shape built in threes. The string changes keep moving to a new place in the beat, which is what makes this sequence sound so fluid and takes patience to learn.',
    chords: [1, 6, 4, 5, 1, 6, 5, 1],
    phrases: [
      { name: 'Climbing', tip: 'Each group of four starts one note higher than the last. Accent the first of each group to keep your place.',
        tab: `${sequence('6a', 4, 4, 1, '16')} ${sequence('5b', 4, 2, 1, '16')} 4b:2~` },
      { name: 'Climbing higher', tip: 'The same sequence on the middle strings, ending on a held high note.',
        tab: `${sequence('4a', 4, 4, 1, '16')} ${sequence('3b', 4, 2, 1, '16')} 2b:2~` },
      { name: 'Falling', tip: 'Now in reverse from the top. Most players find this direction harder, so start slower.',
        tab: `${sequence('1c', 4, 4, -1, '16')} ${sequence('2b', 4, 2, -1, '16')} 3b:2~` },
      { name: 'Falling home', tip: 'Keep the picking hand relaxed right to the final note.',
        tab: `${sequence('3c', 4, 4, -1, '16')} ${sequence('4b', 4, 2, -1, '16')} 4b:2~` },
    ],
  },
  {
    id: 'silk-and-steel', title: 'Silk and Steel', difficulty: 'Medium', picking: 'Economy', skipping: true, tempo: 84, feel: 'ballad',
    about: 'String skipping with hammer-ons and pull-offs. You pick only once per string, so the picking hand has time to find the next one.',
    chords: [1, 4, 6, 5, 4, 6, 5, 1],
    phrases: [
      { name: 'Hammered jump', tip: 'Pick, hammer, hammer, jump. The hammered notes should be as loud as the picked one.',
        tab: `${each('4a 4bh 4ch 2a 2bh 2ch', '8t')} 2b:4 2a:4 ${each('3a 3bh 3ch 1a 1bh 1ch', '8t')} 1b:2~` },
      { name: 'Pulled jump', tip: 'Place all three fingers before you pick, then pull off two of them in turn.',
        tab: `${each('1c 1bp 1ap 3c 3bp 3ap', '8t')} 3b:4 3c:4 ${each('2c 2bp 2ap 4c 4bp 4ap', '8t')} 4b:2~` },
      { name: 'Wide waves', tip: 'Up one string and down another, without a pause between them.',
        tab: `${each('5a 5bh 5ch 3a 3bh 3ch 3c 3bp 3ap 5c 5bp 5ap', '8t')} ${each('4a 4bh 4ch 2a 2bh 2ch 2c 2bp 2ap 4c 4bp 4ap', '8t')}` },
      { name: 'Last wave', tip: 'The highest jump, then settle.',
        tab: `${each('3a 3bh 3ch 1a 1bh 1ch 1c 1bp 1ap 3c 3bp 3ap', '8t')} 2a:4 3c:4 3b:2~` },
    ],
  },
  {
    id: 'split-decision', title: 'Split Decision', difficulty: 'Medium', picking: 'Economy', skipping: true, tempo: 80, feel: 'gallop',
    about: 'Economy picking and string skipping together. You sweep through neighbouring strings, then leap over one just when the ear expects the next step.',
    chords: [1, 6, 4, 5, 6, 4, 5, 1],
    phrases: [
      { name: 'Sweep, sweep, leap', tip: 'Three neighbouring strings, then jump over string 3. The jump uses the same downward motion, only longer.',
        tab: `${run('6a', '4c', '8t')} ${each('2a 2b 2c', '8t')} 1a:4 2c:4 2b:2~` },
      { name: 'Leap first', tip: 'The jump comes right away, then the run fills in the string you skipped.',
        tab: `${each('1c 1b 1a 3c 3b 3a 2c 2b 2a 4c 4b 4a', '8t')} 3a:4 3b:4 3c:2~` },
      { name: 'Criss-cross', tip: 'Out one string, back one, out again. Say the string numbers aloud: 5, 3, 4, 2.',
        tab: `${each('5a 5b 5c 3a 3b 3c 4a 4b 4c 2a 2b 2c', '8t')} ${each('3a 3b 3c 1a 1b 1c', '8t')} 1b:2~` },
      { name: 'Split ending', tip: 'Two jumps down, then a run up to the resolution.',
        tab: `${each('1c 1b 1a 3c 3b 3a 5c 5b 5a', '8t')} 5b:4 ${run('5a', '4c', '8t')} 3a:2~` },
    ],
  },
  {
    id: 'pedal-jumper', title: 'Pedal Jumper', difficulty: 'Medium', picking: 'Alternate', skipping: true, tempo: 72, feel: 'rock',
    about: 'A neoclassical pedal point played across a skipped string. A melody moves on one string while another note keeps answering it.',
    chords: [1, 6, 4, 5, 1, 4, 5, 1],
    phrases: [
      { name: 'Melody on top', tip: 'Down on the melody, up on the pedal, every time. The pedal note should be quieter.',
        tab: `${each('1a 3c 1b 3c 1c 3c 1b 3c', '16')} ${each('1a 3c 1b 3c', '16')} 1a:4 ${each('1b 3c 1a 3c 1b 3c 1c 3c', '16')} 1b:2~` },
      { name: 'One pair lower', tip: 'The same movement on strings 2 and 4. The shape of your hand barely changes.',
        tab: `${each('2a 4c 2b 4c 2c 4c 2b 4c', '16')} ${each('2a 4c 2b 4c', '16')} 2a:4 ${each('2b 4c 2a 4c 2b 4c 2c 4c', '16')} 2b:2~` },
      { name: 'Melody below', tip: 'Now the high note repeats and the low notes move. Let the low line lead.',
        tab: `${each('1a 3a 1a 3b 1a 3c 1a 3b', '16')} ${each('1a 3a 1a 3b', '16')} 1a:4 ${each('2a 4a 2a 4b 2a 4c 2a 4b', '16')} 2a:2~` },
      { name: 'Cadence', tip: 'Drop the pedal and finish with a plain scale run. The contrast is the point.',
        tab: `${each('1c 3c 1b 3c 1a 3c 1b 3c', '16')} ${run('2c', '3a', '8t')} 4c:4 4b:4 4b:2~` },
    ],
  },
  {
    id: 'full-arsenal', title: 'Full Arsenal', difficulty: 'Medium', picking: 'Economy', skipping: true, tempo: 70, feel: 'double',
    about: 'Everything at once: economy runs, skips, legato and short bursts of sextuplets, which are six notes to a beat. Learn the other solos first.',
    chords: [1, 6, 4, 5, 6, 4, 5, 1],
    phrases: [
      { name: 'Burst and hold', tip: 'A burst is two strings of three in one beat. Play it, rest, and check that your hands stayed loose.',
        tab: `${run('6a', '5c', '16t')} 4a:4 ${run('5a', '4c', '16t')} 3a:4 ${run('4a', '3c', '16t')} 2a:4 2b:2~` },
      { name: 'Skipping burst', tip: 'The same speed with a string missing in the middle. The legato buys you time to jump.',
        tab: `${each('1c 1bp 1ap 3c 3bp 3ap', '16t')} 3b:4 ${each('2c 2bp 2ap 4c 4bp 4ap', '16t')} 4b:4 ${each('3a 3bh 3ch 1a 1bh 1ch', '16t')} 1a:4 1b:2~` },
      { name: 'Long run', tip: 'Four strings up in two beats, then a melodic answer. Aim for the first note after the run.',
        tab: `${run('6a', '3c', '16t')} 2a:4 2b:4 ${run('1c', '4a', '16t')} 4b:2~` },
      { name: 'Finale', tip: 'Skip up, sweep down, and hold the last note as if the crowd were watching.',
        tab: `${each('4a 4b 4c 2a 2b 2c', '8t')} ${each('3a 3b 3c 1a 1b 1c', '8t')} ${run('1c', '4a', '16t')} 4b:2~` },
    ],
  },
]

/** Alternate flips every stroke. Economy follows the pick's path whenever the string changes. */
function addStrokes(notes: LickNote[], picking: Picking) {
  let last: LickNote | undefined
  // For a fresh start, choose the stroke that leaves this string heading towards the next one.
  const opening = (i: number): LickNote['pick'] => {
    let j = i + 1
    let picked = 1
    for (; j < notes.length && notes[j].string === notes[i].string; j++) if (!notes[j].link) picked++
    const descending = j < notes.length && notes[j].string > notes[i].string
    return descending === (picked % 2 === 1) ? 'up' : 'down'
  }
  for (const [i, n] of notes.entries()) {
    if (!n.link) {
      const flipped = last?.pick === 'down' ? 'up' : 'down'
      if (picking === 'Economy' && last && n.string !== last.string) {
        n.pick = n.string < last.string ? 'down' : 'up'
        n.sweep = n.pick === last.pick
      } else n.pick = picking === 'Economy' && !last ? opening(i) : flipped
      // A long note gives the hand time to reset to a downstroke.
      last = n.ticks >= BAR / 2 ? undefined : n
    } else if (last) last = { ...n, pick: last.pick }
  }
}

/** Notes and chords for the whole solo (phrase 0) or one numbered phrase. */
export function drillPart(d: Drill, keyPc: number, scale: Scale, phrase: number): { notes: LickNote[]; ticks: number; chords: Chord[][] } {
  const shape = threePerString(keyPc, scale)
  const family = chordsInKey(keyPc, scale, 3)
  const bars = d.chords.map((step) => family[step - 1])
  const notes: LickNote[] = []
  let tick = 0
  let start = 0
  let end = 0
  d.phrases.forEach((p, i) => {
    if (i + 1 === phrase) start = tick
    for (const token of p.tab.split(' ')) {
      const m = /^([1-6])([abc])([hp])?:([\d.t]+)(~)?$/.exec(token)
      if (!m || !DURATIONS[m[4]]) throw new Error(`Bad note "${token}"`)
      const ticks = DURATIONS[m[4]]
      let index = at(m[1] + m[2])
      if (ticks >= BAR / 2) {
        const tones = bars[Math.floor(tick / BAR)].notes.map(pitchClass)
        const good = shape.map((_, j) => j).filter((j) => tones.includes(mod(midiAt(shape[j]), 12)))
        index = good.reduce((best, j) => (Math.abs(j - index) < Math.abs(best - index) ? j : best))
      }
      notes.push({ ...shape[index], tick, ticks, link: m[3] as LickNote['link'], vibrato: !!m[5] })
      tick += ticks
    }
    if (i + 1 === phrase) end = tick
  })
  if (!phrase) end = tick
  const mine = notes.filter((n) => n.tick >= start && n.tick < end).map((n) => ({ ...n, tick: n.tick - start }))
  addStrokes(mine, d.picking)
  return { notes: mine, ticks: end - start, chords: bars.slice(start / BAR, end / BAR).map((c) => [c]) }
}

export function drillEvents(d: Drill, keyPc: number, scale: Scale, withLead: boolean, times: number): NoteEvent[] {
  const { notes, ticks, chords } = drillPart(d, keyPc, scale, 0)
  const lead = withLead ? lickLayer(notes, ticks).events.map((e): NoteEvent => ({ ...e, voice: 'lead' })) : []
  const once = [...bandLayer(chords, d.feel).events, ...lead]
  return Array.from({ length: times }, (_, i) => once.map((e) => ({ ...e, beat: e.beat + (i * ticks) / TICKS }))).flat()
}
