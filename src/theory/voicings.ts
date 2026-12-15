import type { Chord } from './chords'
import { OPEN_MIDI, type Spot } from './fretboard'
import { mod, pitchClass } from './notes'

export interface Voicing {
  /** Low string to high. */
  spots: Spot[]
  rootString: number
  muted: number[]
}

/**
 * Movable shapes by the string that holds the root. Each entry is a fret relative to the
 * root, from the root string to string 1, with x for a string that is not played.
 */
const SHAPES: Record<string, Record<4 | 5 | 6, string>> = {
  maj: { 6: '0 2 2 1 0 0', 5: '0 2 2 2 0', 4: '0 2 3 2' },
  min: { 6: '0 2 2 0 0 0', 5: '0 2 2 1 0', 4: '0 2 3 1' },
  dim: { 6: '0 1 2 0 x x', 5: '0 1 2 1 x', 4: '0 1 3 1' },
  aug: { 6: '0 x 2 1 1 x', 5: '0 x 2 2 1', 4: '0 3 3 2' },
  maj7: { 6: '0 x 1 1 0 x', 5: '0 2 1 2 0', 4: '0 2 2 2' },
  '7': { 6: '0 2 0 1 0 0', 5: '0 2 0 2 0', 4: '0 2 1 2' },
  m7: { 6: '0 2 0 0 0 0', 5: '0 2 0 1 0', 4: '0 2 1 1' },
  m7b5: { 6: '0 x 0 0 -1 x', 5: '0 1 0 1 x', 4: '0 1 1 1' },
  dim7: { 6: '0 x -1 0 -1 x', 5: '0 1 -1 1 x', 4: '0 1 0 1' },
  mMaj7: { 6: '0 2 1 0 0 0', 5: '0 2 1 1 0', 4: '0 2 2 1' },
  'maj7#5': { 6: '0 x 1 1 1 x', 5: '0 3 1 2 x', 4: '0 3 2 2' },
}
/** The familiar open C and G, which the movable shapes do not cover. */
const OPEN: Record<string, [5 | 6, string]> = { C: [5, '0 -1 -3 -2 -3'], G: [6, '0 -1 -3 -3 -3 0'] }

function build(rootPc: number, rootString: number, shape: string): Voicing {
  const offsets = shape.split(' ')
  const lowest = Math.min(...offsets.filter((o) => o !== 'x').map(Number))
  let root = mod(rootPc - OPEN_MIDI[rootString], 12)
  if (root + lowest < 0) root += 12
  const spots = offsets.flatMap((o, i) => (o === 'x' ? [] : [{ string: rootString - i, fret: root + Number(o) }]))
  return { spots, rootString, muted: [6, 5, 4, 3, 2, 1].filter((s) => !spots.some((x) => x.string === s)) }
}

const lowestFret = (v: Voicing) => Math.min(...v.spots.map((s) => s.fret))

/** Playable ways to hold a chord, from the nut upwards. */
export function voicings(chord: Chord): Voicing[] {
  const pc = pitchClass(chord.root)
  const open = chord.quality.id === 'maj' ? OPEN[chord.root] : undefined
  return [
    ...(open ? [build(pc, ...open)] : []),
    ...([6, 5, 4] as const).map((s) => build(pc, s, SHAPES[chord.quality.id][s])),
  ].sort((a, b) => lowestFret(a) - lowestFret(b))
}
