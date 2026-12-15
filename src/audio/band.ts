import type { Layer, NoteEvent } from './engine'
import { chordVoicing } from './layers'
import type { Chord } from '../theory/chords'
import { degreeSemitones } from '../theory/notes'

export type Feel = 'ballad' | 'rock' | 'gallop' | 'double' | 'shuffle'

const KICK = 36, SNARE = 38, HAT = 42, RIDE = 51, CRASH = 49
const eighths = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5]
const gallop = [0, 1, 2, 3].flatMap((b) => [b, b + 0.5, b + 0.75])
const shuffle = [0, 1, 2, 3].flatMap((b) => [b, b + 2 / 3])

/** Beats within a bar where each part plays. */
const FEELS: Record<Feel, { kick: number[]; snare: number[]; hat: number[]; chug: number[]; cymbal: number }> = {
  ballad: { kick: [0, 2.5], snare: [2], hat: eighths, chug: [], cymbal: HAT },
  rock: { kick: [0, 1.5, 2], snare: [1, 3], hat: eighths, chug: eighths, cymbal: HAT },
  gallop: { kick: gallop, snare: [1, 3], hat: [0, 1, 2, 3], chug: gallop, cymbal: RIDE },
  double: { kick: [...eighths, 3.75], snare: [1, 3], hat: [0, 1, 2, 3], chug: eighths, cymbal: RIDE },
  shuffle: { kick: [0, 2, 2 + 2 / 3], snare: [1, 3], hat: shuffle, chug: shuffle, cymbal: HAT },
}

/** Drums, bass, rhythm guitar and strings. Each bar holds one or more equally long chords. */
export function bandLayer(bars: Chord[][], feel: Feel): Layer {
  const events: NoteEvent[] = []
  const f = FEELS[feel]
  const hit = (beat: number, midi: number, gain: number) => events.push({ voice: 'drum', beat, beats: 0.1, midi, gain })

  bars.forEach((chords, bar) => {
    const at = bar * 4
    const fill = bars.length >= 4 && bar === bars.length - 1
    const keep = (b: number) => !fill || b < 3
    f.kick.filter(keep).forEach((b) => hit(at + b, KICK, 0.8))
    f.snare.filter(keep).forEach((b) => hit(at + b, SNARE, 0.75))
    f.hat.filter(keep).forEach((b) => hit(at + b, f.cymbal, b % 1 ? 0.45 : 0.7))
    if (bar === 0) hit(at, CRASH, 0.7)
    if (fill) [50, 47, 45, 41].forEach((n, i) => hit(at + 3 + i / 4, n, 0.7))

    const length = 4 / chords.length
    chords.forEach((chord, i) => {
      const start = i * length
      const { bass, notes } = chordVoicing(chord)
      const fifth = bass + degreeSemitones(chord.quality.tones[2])
      const chug = f.chug.filter((b) => b >= start && b < start + length)
      const held = chug.length ? 0.9 : length - 0.05
      for (const midi of [bass, fifth, bass + 12]) events.push({ voice: 'rhythm', beat: at + start, beats: held, midi, gain: 0.5 })
      chug.filter((b) => b >= start + 1).forEach((b) =>
        events.push({ voice: 'rhythm', beat: at + b, beats: 0.24, midi: bass, gain: 0.7, muted: true }))
      const low = bass - 12
      if (chug.length) chug.forEach((b, k) => events.push({ voice: 'bass', beat: at + b, beats: Math.max(0.2, ((chug[k + 1] ?? start + length) - b) * 0.9), midi: low, gain: 0.6 }))
      else events.push({ voice: 'bass', beat: at + start, beats: length - 0.1, midi: low, gain: 0.65 })
      notes.forEach((midi) => events.push({ voice: 'pad', beat: at + start, beats: length - 0.05, midi, gain: 0.6 }))
    })
  })
  events.sort((a, b) => a.beat - b.beat)
  return { events, beats: bars.length * 4 }
}
