import { describe, expect, it } from 'vitest'
import { chordsInKey, makeChord } from './chords'
import { MAX_FRET, midiAt, positions } from './fretboard'
import { degreeSemitones, pitchClass } from './notes'
import { SCALES, degreeOf, getScale, scaleNotes, stepName, steps } from './scales'

const notes = (key: string, id: Parameters<typeof getScale>[0]) =>
  scaleNotes(pitchClass(key), getScale(id)).join(' ')

describe('scale spelling', () => {
  it.each([
    ['C', 'major', 'C D E F G A B'],
    ['F#', 'major', 'F# G# A# B C# D# E#'],
    ['Db', 'major', 'Db Eb F Gb Ab Bb C'],
    ['Eb', 'minor', 'Eb F Gb Ab Bb Cb Db'],
    ['C#', 'minor', 'C# D# E F# G# A B'],
    ['A', 'minorPentatonic', 'A C D E G'],
    ['A', 'blues', 'A C D Eb E G'],
    ['A', 'harmonicMinor', 'A B C D E F G#'],
    ['F', 'lydian', 'F G A B C D E'],
    ['E', 'phrygian', 'E F G A B C D'],
    ['B', 'locrian', 'B C D E F G A'],
    ['G', 'mixolydian', 'G A B C D E F'],
  ] as const)('%s %s', (key, id, expected) => expect(notes(key, id)).toBe(expected))

  it('uses each letter once in every seven-note scale and key', () => {
    for (const s of SCALES.filter((x) => x.degrees.length === 7))
      for (let k = 0; k < 12; k++)
        expect(new Set(scaleNotes(k, s).map((n) => n[0])).size).toBe(7)
  })
  it('gives the major step formula', () =>
    expect(steps(getScale('major')).map(stepName).join('-')).toBe('W-W-H-W-W-W-H'))
})

describe('chords', () => {
  const list = (key: string, id: Parameters<typeof getScale>[0], n: 3 | 4) => chordsInKey(pitchClass(key), getScale(id), n)
  it('harmonises C major', () => {
    expect(list('C', 'major', 3).map((c) => c.symbol)).toEqual(['C', 'Dm', 'Em', 'F', 'G', 'Am', 'Bdim'])
    expect(list('C', 'major', 4).map((c) => c.symbol)).toEqual(['Cmaj7', 'Dm7', 'Em7', 'Fmaj7', 'G7', 'Am7', 'Bm7b5'])
    expect(list('C', 'major', 3).map((c) => c.roman)).toEqual(['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'])
  })
  it('harmonises A minor and A harmonic minor', () => {
    expect(list('A', 'minor', 3).map((c) => c.roman)).toEqual(['i', 'ii°', 'bIII', 'iv', 'v', 'bVI', 'bVII'])
    expect(list('A', 'harmonicMinor', 4).map((c) => c.symbol)).toEqual(
      ['Am(maj7)', 'Bm7b5', 'Cmaj7#5', 'Dm7', 'E7', 'Fmaj7', 'G#dim7'])
  })
  it('builds every scale in every key', () => {
    for (const s of SCALES) for (let k = 0; k < 12; k++) for (const n of [3, 4] as const)
      expect(chordsInKey(k, s, n)).toHaveLength(7)
  })
  it('spells chord tones', () => expect(makeChord('D', '1', 'maj').notes).toEqual(['D', 'F#', 'A']))
})

describe('positions', () => {
  it('matches the familiar A minor pentatonic box', () =>
    expect(positions(9, getScale('minorPentatonic'))[0].map((s) => s.fret)).toEqual([5, 8, 5, 7, 5, 7, 5, 7, 5, 8, 5, 8]))
  it('is on the neck, in the scale and climbing, in every key', () => {
    for (const s of SCALES) for (let k = 0; k < 12; k++) {
      const all = positions(k, s)
      expect(all).toHaveLength(s.id === 'blues' ? 5 : s.degrees.length)
      for (const p of all) p.forEach((spot, i) => {
        expect(spot.fret).toBeGreaterThanOrEqual(0)
        expect(spot.fret).toBeLessThanOrEqual(MAX_FRET)
        expect(degreeOf(midiAt(spot), k, s)).toBeDefined()
        if (i) expect(midiAt(spot)).toBeGreaterThan(midiAt(p[i - 1]))
      })
    }
  })
  it('includes every blue note inside the blues box', () =>
    expect(positions(9, getScale('blues'))[0].filter((s) => (midiAt(s) - 9) % 12 === degreeSemitones('b5'))).toEqual(
      [{ string: 5, fret: 6 }, { string: 3, fret: 8 }]))
})
