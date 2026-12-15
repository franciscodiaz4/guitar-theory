import type { Layer, NoteEvent } from './engine'
import { midiAt, type Spot } from '../theory/fretboard'
import { TICKS, type LickNote } from '../theory/lick'
import type { Chord } from '../theory/chords'
import { degreeSemitones, mod, pitchClass } from '../theory/notes'

/** Swing delays only notes on the "and" of a beat, so triplets stay even. */
export function swingTick(tick: number, swing?: boolean) {
  return swing && tick % TICKS === TICKS / 2 ? tick + TICKS / 6 : tick
}

export function lickLayer(notes: LickNote[], ticks: number, swing?: boolean): Layer {
  const events = notes.map((n, i): NoteEvent => {
    const from = swingTick(n.tick, swing)
    const to = swingTick(n.tick + n.ticks, swing)
    const before = notes.slice(0, i).findLast((p) => p.string === n.string && p.tick < n.tick)
    return {
      beat: from / TICKS, beats: (to - from) / TICKS, midi: midiAt(n),
      bend: n.bend, release: n.release, vibrato: n.vibrato,
      soft: n.link === 'h' || n.link === 'p',
      slideFrom: n.link === 's' && before ? midiAt(before) : undefined,
    }
  })
  return { events, beats: ticks / TICKS }
}

/** Root up to the top, down to the bottom, then home, padded to whole bars. */
export function scaleRun(position: Spot[], keyPc: number): Spot[] {
  const root = Math.max(0, position.findIndex((s) => mod(midiAt(s), 12) === keyPc))
  return [...position.slice(root), ...position.slice(0, -1).reverse(), ...position.slice(1, root + 1)]
}

export function runLayer(spots: Spot[]): Layer {
  const events = spots.map((s, i): NoteEvent => ({ beat: i / 2, beats: i === spots.length - 1 ? 1 : 0.5, midi: midiAt(s) }))
  return { events, beats: Math.ceil((spots.length + 1) / 8) * 4 }
}

export function chordVoicing(chord: Chord): { bass: number; fifth: number; notes: number[] } {
  const root = pitchClass(chord.root)
  const up = (pc: number, from: number) => from + mod(pc - from, 12)
  const bass = up(root, 40)
  return {
    bass,
    fifth: bass + degreeSemitones(chord.quality.tones[2]),
    notes: chord.quality.tones.map((t) => up(root + degreeSemitones(t), 53)).sort((a, b) => a - b),
  }
}

/** One chord per bar: bass on 1 and 3, strums around it. */
export function backingLayer(chords: Chord[], swing?: boolean): Layer {
  const events: NoteEvent[] = []
  chords.forEach((chord, bar) => {
    const { bass, fifth, notes } = chordVoicing(chord)
    const at = bar * 4
    events.push({ beat: at, beats: 1.9, midi: bass, gain: 0.5 }, { beat: at + 2, beats: 1.9, midi: fifth, gain: 0.4 })
    const off = swing ? 2 / 3 : 0.5
    for (const [beat, beats, gain] of [[0, 1, 0.2], [1, 0.5, 0.26], [1 + off, 1, 0.16], [3, 0.6, 0.26]])
      notes.forEach((midi, i) => events.push({ beat: at + beat + i * 0.015, beats, midi, gain }))
  })
  return { events, beats: chords.length * 4 }
}
