import { mod } from './notes'
import { getScale, semitonesOf, type Scale } from './scales'

/** String numbers follow tab convention: 1 = thin high E, 6 = thick low E. */
export const OPEN_MIDI: Record<number, number> = { 6: 40, 5: 45, 4: 50, 3: 55, 2: 59, 1: 64 }
export const MAX_FRET = 21

export interface Spot { string: number; fret: number }

export const midiAt = (s: Spot) => OPEN_MIDI[s.string] + s.fret
export const spotKey = (s: Spot) => `${s.string}-${s.fret}`

/** Every place on the neck whose pitch class is in the list. */
export function findAll(pcs: number[], maxFret = MAX_FRET): Spot[] {
  const out: Spot[] = []
  for (let string = 6; string >= 1; string--)
    for (let fret = 0; fret <= maxFret; fret++)
      if (pcs.includes(mod(OPEN_MIDI[string] + fret, 12))) out.push({ string, fret })
  return out
}

function pattern(keyPc: number, semis: number[], startIndex: number, perString: number): Spot[] {
  const n = semis.length
  const lowest = mod(keyPc + semis[startIndex] - OPEN_MIDI[6], 12)
  const spots: Spot[] = []
  for (let i = 0; i < perString * 6; i++) {
    const j = startIndex + i
    const rise = semis[j % n] + 12 * Math.floor(j / n) - semis[startIndex]
    const string = 6 - Math.floor(i / perString)
    spots.push({ string, fret: OPEN_MIDI[6] + lowest + rise - OPEN_MIDI[string] })
  }
  const min = Math.min(...spots.map((s) => s.fret))
  const shift = min < 0 ? 12 : min >= 12 ? -12 : 0
  return spots.map((s) => ({ ...s, fret: s.fret + shift }))
}

/**
 * Three notes on every string for any scale, low to high, avoiding open strings.
 * Seven-note scales start on the root. Five and six-note scales climb the neck much
 * faster, so they start on whichever scale note sits lowest.
 */
export function threePerString(keyPc: number, scale: Scale): Spot[] {
  const semis = semitonesOf(scale)
  const starts = semis.length === 7 ? [0] : semis.map((_, i) => i)
  const options = starts.flatMap((i) => {
    const shape = pattern(keyPc, semis, i, 3)
    return [0, 12].map((up) => shape.map((s) => ({ ...s, fret: s.fret + up })))
  })
  const edge = (shape: Spot[], pick: (...n: number[]) => number) => pick(...shape.map((s) => s.fret))
  const fits = options
    .filter((s) => edge(s, Math.min) >= 1 && edge(s, Math.max) <= MAX_FRET)
    .sort((a, b) => edge(a, Math.min) - edge(b, Math.min))
  if (!fits.length) throw new Error(`No three-note pattern for ${scale.name}`)
  return fits[0]
}

/**
 * Playable patterns, low string to high. Position N starts on the Nth scale note.
 * Pentatonics: two notes per string. Seven-note scales: three per string.
 * Blues: the minor pentatonic boxes with the b5 added.
 */
export function positions(keyPc: number, scale: Scale): Spot[][] {
  if (scale.id === 'blues') {
    const blue = mod(keyPc + 6, 12)
    return positions(keyPc, getScale('minorPentatonic')).map((box) => {
      const min = Math.min(...box.map((s) => s.fret))
      const max = Math.max(...box.map((s) => s.fret))
      const byPitch = new Map(box.map((s) => [midiAt(s), s]))
      for (const spot of findAll([blue]))
        if (spot.fret >= min && spot.fret <= max && !byPitch.has(midiAt(spot))) byPitch.set(midiAt(spot), spot)
      return [...byPitch.values()].sort((a, b) => midiAt(a) - midiAt(b))
    })
  }
  const semis = semitonesOf(scale)
  return semis.map((_, i) => pattern(keyPc, semis, i, semis.length === 5 ? 2 : 3))
}
