import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { SOLOS, soloChords, soloEvents, soloPart } from '.'
import { MAX_FRET, midiAt } from '../../theory/fretboard'
import { BAR, parseTab } from '../../theory/lick'
import { mod, pitchClass } from '../../theory/notes'
import { degreeOf, getScale, scaleRoot } from '../../theory/scales'
import { readMidi, writeMidi } from '../../midi/midi'
import { soloMidi } from '../../midi/solo'

describe.each(SOLOS.map((s) => [s.id, s] as const))('%s', (_, solo) => {
  const { notes, ticks } = soloPart(solo, 0)
  const key = pitchClass(solo.key)

  it('has a chord for every bar', () => expect(soloChords(solo).length * BAR).toBe(ticks))
  it('has phrases that fill whole bars', () => {
    for (const p of solo.phrases) expect(parseTab(p.tab).ticks % BAR, p.name).toBe(0)
  })
  it('spells its key the way the scale does', () => expect(scaleRoot(key, getScale(solo.scale))).toBe(solo.key))
  it('stays on the neck and in the scale unless marked', () => {
    for (const n of notes) {
      expect(n.fret).toBeLessThanOrEqual(MAX_FRET)
      for (const p of [midiAt(n), midiAt(n) + (n.bend ?? 0)])
        expect(degreeOf(p, key, getScale(solo.scale)) === undefined, `tick ${n.tick} string ${n.string} fret ${n.fret}`).toBe(!!n.passing)
    }
  })
  it('links correctly', () => notes.forEach((n, i) => {
    if (!n.link) return
    const prev = notes.slice(0, i).findLast((p) => p.string === n.string && p.tick < n.tick)!
    expect(prev.tick + prev.ticks).toBe(n.tick)
    expect(Math.sign(n.fret - prev.fret)).toBe(n.link === 'h' ? 1 : n.link === 'p' ? -1 : Math.sign(n.fret - prev.fret))
  }))
  it('rests its long notes on chord tones', () => {
    const chords = soloChords(solo)
    for (const n of notes.filter((x) => x.ticks >= BAR / 2)) {
      const bar = chords[Math.floor(n.tick / BAR)]
      const chord = bar[Math.floor(((n.tick % BAR) / BAR) * bar.length)]
      expect(chord.notes.map(pitchClass), `tick ${n.tick} over ${chord.symbol}`).toContain(mod(midiAt(n) + (n.bend ?? 0), 12))
    }
  })
  it.each([[false, 'backing'], [true, 'with-lead']] as const)('has an up-to-date MIDI file (lead: %s)', (lead, name) => {
    const made = soloMidi(solo, lead)
    expect(Buffer.compare(readFileSync(`public/midi/${solo.id}-${name}.mid`), Buffer.from(made)), 'run `pnpm midi`').toBe(0)
    const song = readMidi(made.buffer)
    expect(song.tempo).toBe(solo.tempo)
    expect(song.tracks.map((t) => t.name).includes('Lead guitar')).toBe(lead)
    expect(song.tracks.reduce((n, t) => n + t.events.length, 0)).toBe(soloEvents(solo, lead, lead ? 2 : 4).length)
    expect(song.beats).toBe((ticks / 48) * (lead ? 2 : 4))
  })
})

describe('MIDI reading', () => {
  it('keeps pitch, position and length', () => {
    const song = readMidi(writeMidi('x', [{ voice: 'lead', beat: 1.5, beats: 2, midi: 64, gain: 0.8 }], 120).buffer)
    expect(song.tracks[0].events[0]).toMatchObject({ beat: 1.5, midi: 64 })
    expect(song.tracks[0].events[0].beats).toBeCloseTo(2, 2)
  })
  it('handles zero-velocity note-offs and tempo changes', () => {
    const body = [0, 0xff, 0x51, 3, 0x07, 0xa1, 0x20, 0, 0x90, 60, 100, 96, 60, 0, 0, 0xff, 0x51, 3, 0x0f, 0x42, 0x40, 0, 0x90, 62, 100, 96, 62, 0, 0, 0xff, 0x2f, 0]
    const song = readMidi(new Uint8Array([0x4d, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 0, 0, 1, 0, 96, 0x4d, 0x54, 0x72, 0x6b, 0, 0, 0, body.length, ...body]).buffer)
    expect(song.tempo).toBe(120)
    expect(song.tempoChanges).toBe(true)
    expect(song.tracks[0].events.map((e) => [e.beat, e.beats])).toEqual([[0, 1], [1, 2]])
  })
  it('rejects other files', () => expect(() => readMidi(new Uint8Array(40).buffer)).toThrow('not a MIDI file'))
})
