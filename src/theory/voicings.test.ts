import { expect, it } from 'vitest'
import { QUALITIES, makeChord } from './chords'
import { MAX_FRET, midiAt } from './fretboard'
import { mod, pitchClass } from './notes'
import { voicings } from './voicings'

const ROOTS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B']
const frets = (root: string, q: string) =>
  voicings(makeChord(root, '1', q)).map((v) => [6, 5, 4, 3, 2, 1].map((s) => v.spots.find((x) => x.string === s)?.fret ?? 'x').join(' '))

it('every shape holds exactly the chord, with the root lowest, within reach', () => {
  for (const root of ROOTS) for (const q of QUALITIES) {
    const chord = makeChord(root, '1', q.id)
    for (const v of voicings(chord)) {
      const name = `${chord.symbol} root on ${v.rootString}`
      const pcs = new Set(v.spots.map((s) => mod(midiAt(s), 12)))
      expect([...pcs].sort(), name).toEqual([...new Set(chord.notes.map(pitchClass))].sort())
      expect(mod(midiAt(v.spots[0]), 12), name).toBe(pitchClass(root))
      const f = v.spots.map((s) => s.fret)
      expect(Math.min(...f), name).toBeGreaterThanOrEqual(0)
      expect(Math.max(...f), name).toBeLessThanOrEqual(MAX_FRET)
      const pressed = f.filter((x) => x > 0)
      expect(Math.max(...pressed) - Math.min(...pressed), name).toBeLessThanOrEqual(3)
    }
  }
})
it('finds the chords every guitarist knows', () => {
  expect(frets('C', 'maj')[0]).toBe('x 3 2 0 1 0')
  expect(frets('G', 'maj')[0]).toBe('3 2 0 0 0 3')
  expect(frets('E', 'maj')[0]).toBe('0 2 2 1 0 0')
  expect(frets('A', 'min')).toEqual(['x 0 2 2 1 0', '5 7 7 5 5 5', 'x x 7 9 10 8'])
  expect(frets('D', 'min')[0]).toBe('x x 0 2 3 1')
})
