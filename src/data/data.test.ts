import { describe, expect, it } from 'vitest'
import { LICKS } from './licks'
import { PROGRESSIONS, progressionChords, progressionsFor } from './progressions'
import { midiAt } from '../theory/fretboard'
import { BAR, LICK_KEY, STYLES } from '../theory/lick'
import { mod, pitchClass } from '../theory/notes'
import { SCALES, degreeOf, getScale } from '../theory/scales'
import { LICK_MAX_FRET, transposeLick } from '../theory/transpose'
import { chordScale } from '../theory/chords'
import { lickLayer } from '../audio/layers'

describe.each(LICKS.map((l) => [l.id, l] as const))('%s', (_, lick) => {
  const scale = getScale(lick.scale)
  const { notes, ticks } = transposeLick(lick, LICK_KEY)

  it('uses only scale notes unless marked as passing', () => {
    for (const n of notes) {
      const pitches = n.bend ? [midiAt(n), midiAt(n) + n.bend] : [midiAt(n)]
      for (const p of pitches)
        expect(degreeOf(p, LICK_KEY, scale) === undefined, `string ${n.string} fret ${n.fret}`).toBe(!!n.passing)
    }
  })
  it('fills whole bars', () => expect(ticks % BAR).toBe(0))
  it('links only to an earlier note on the same string, in the right direction', () => {
    notes.forEach((n, i) => {
      if (!n.link) return
      const prev = notes.slice(0, i).findLast((p) => p.string === n.string && p.tick < n.tick)!
      expect(prev).toBeDefined()
      expect(prev.tick + prev.ticks).toBe(n.tick)
      if (n.link === 'h') expect(n.fret).toBeGreaterThan(prev.fret)
      if (n.link === 'p') expect(n.fret).toBeLessThan(prev.fret)
    })
  })
  it('fits the neck without open strings in all 12 keys', () => {
    for (let k = 0; k < 12; k++) {
      const moved = transposeLick(lick, k).notes
      for (const n of moved) {
        expect(n.fret).toBeGreaterThanOrEqual(1)
        expect(n.fret).toBeLessThanOrEqual(LICK_MAX_FRET)
      }
      expect(mod(midiAt(moved[0]) - midiAt(notes[0]), 12)).toBe(mod(k - LICK_KEY, 12))
    }
  })
  it('becomes playable audio events', () => {
    for (const e of lickLayer(notes, ticks, lick.swing).events) expect(e.beats).toBeGreaterThan(0)
  })
})

describe('library', () => {
  it('has unique ids', () => expect(new Set(LICKS.map((l) => l.id)).size).toBe(LICKS.length))
  it('has at least 3 licks per scale, 2 of them metal', () => {
    for (const s of SCALES) {
      const mine = LICKS.filter((l) => l.scale === s.id)
      expect(mine.length).toBeGreaterThanOrEqual(3)
      expect(mine.filter((l) => l.style !== 'Other styles').length, s.id).toBeGreaterThanOrEqual(2)
    }
  })
  it('has at least 8 licks per style', () => {
    for (const s of STYLES) expect(LICKS.filter((l) => l.style === s).length, s).toBeGreaterThanOrEqual(8)
  })
})

describe('progressions', () => {
  it('gives every scale at least one', () => {
    for (const s of SCALES) expect(progressionsFor(s.id).length).toBeGreaterThan(0)
  })
  it('stays inside the scale unless marked', () => {
    for (const p of PROGRESSIONS.filter((x) => !x.outside)) for (const id of p.scales) for (let k = 0; k < 12; k++)
      for (const c of progressionChords(p, k, getScale(id))) for (const n of c.notes)
        expect(degreeOf(pitchClass(n), k, chordScale(getScale(id))), `${p.id} ${c.symbol}`).toBeDefined()
  })
})
