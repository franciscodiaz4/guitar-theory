import { describe, expect, it } from 'vitest'
import { DRILLS, drillEvents, drillPart } from './drills'
import { MAX_FRET, midiAt, threePerString } from '../theory/fretboard'
import { BAR } from '../theory/lick'
import { mod, pitchClass } from '../theory/notes'
import { SCALES, degreeOf } from '../theory/scales'
import { readMidi, writeMidi } from '../midi/midi'

const everywhere = SCALES.flatMap((s) => Array.from({ length: 12 }, (_, k) => [s, k] as const))

describe('three-note shapes', () => {
  it('fit the neck and the hand in every key and scale', () => {
    for (const [scale, key] of everywhere) {
      const shape = threePerString(key, scale)
      expect(shape).toHaveLength(18)
      for (let s = 0; s < 6; s++) {
        const frets = shape.slice(s * 3, s * 3 + 3).map((x) => x.fret)
        expect(shape[s * 3].string).toBe(6 - s)
        expect(Math.min(...frets)).toBeGreaterThanOrEqual(1)
        expect(Math.max(...frets)).toBeLessThanOrEqual(MAX_FRET)
        expect(frets[2] - frets[0], `${scale.name} ${key}`).toBeLessThanOrEqual(5)
      }
      for (const x of shape) expect(degreeOf(midiAt(x), key, scale)).toBeDefined()
    }
  })
})

describe.each(DRILLS.map((d) => [d.id, d] as const))('%s', (_, drill) => {
  it('has whole-bar phrases and a chord per bar', () => {
    const sizes = drill.phrases.map((_, i) => drillPart(drill, 9, SCALES[0], i + 1))
    for (const p of sizes) {
      expect(p.ticks % BAR).toBe(0)
      expect(p.chords).toHaveLength(p.ticks / BAR)
    }
    expect(drill.chords).toHaveLength(sizes.reduce((n, p) => n + p.ticks, 0) / BAR)
  })
  it('lands long notes on chord tones and links correctly in every key and scale', () => {
    for (const [scale, key] of everywhere) {
      const { notes, chords } = drillPart(drill, key, scale, 0)
      notes.forEach((n, i) => {
        if (n.ticks >= BAR / 2)
          expect(chords[Math.floor(n.tick / BAR)][0].notes.map(pitchClass)).toContain(mod(midiAt(n), 12))
        if (n.link) {
          expect(notes[i - 1].string).toBe(n.string)
          expect(Math.sign(n.fret - notes[i - 1].fret)).toBe(n.link === 'h' ? 1 : -1)
        } else expect(n.pick).toBeDefined()
      })
    }
  })
  it('matches its description', () => {
    const { notes } = drillPart(drill, 9, SCALES[4], 0)
    const jumps = notes.slice(1).filter((n, i) => notes[i].ticks < BAR / 2 && n.ticks <= 24 && notes[i].ticks <= 24 && Math.abs(n.string - notes[i].string) === 2)
    expect(jumps.length > 0).toBe(drill.skipping)
    expect(notes.some((n) => n.sweep)).toBe(drill.picking === 'Economy')
    if (drill.picking === 'Alternate')
      notes.slice(1).forEach((n, i) => { if (notes[i].ticks < BAR / 2) expect(n.pick).not.toBe(notes[i].pick) })
  })
  it('exports readable MIDI', () => {
    const song = readMidi(writeMidi('x', drillEvents(drill, 3, SCALES[4], true, 2), drill.tempo).buffer)
    expect(song.beats).toBe(drill.chords.length * 8)
    expect(song.tracks).toHaveLength(5)
  })
})

it('economy picking sweeps down into thinner strings', () => {
  const { notes } = drillPart(DRILLS.find((d) => d.id === 'one-way-street')!, 9, SCALES[4], 3)
  expect(notes.slice(0, 7).map((n) => n.pick)).toEqual(['down', 'up', 'down', 'down', 'up', 'down', 'down'])
})

it('economy picking sweeps up into thicker strings from the very first change', () => {
  const { notes } = drillPart(DRILLS.find((d) => d.id === 'one-way-street')!, 9, SCALES[4], 2)
  expect(notes.slice(0, 4).map((n) => n.pick)).toEqual(['up', 'down', 'up', 'up'])
  expect(notes[3].sweep).toBe(true)
})
