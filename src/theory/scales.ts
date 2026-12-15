import { degreeSemitones, mod, rootName, spell } from './notes'

export type ScaleId =
  | 'minorPentatonic' | 'majorPentatonic' | 'blues' | 'major' | 'minor' | 'dorian'
  | 'phrygian' | 'lydian' | 'mixolydian' | 'locrian' | 'harmonicMinor' | 'melodicMinor' | 'phrygianDominant'

export interface Scale {
  id: ScaleId
  name: string
  degrees: string[]
  /** Seven-note scale used to build chords when this scale has fewer notes. */
  chordSource?: ScaleId
  sound: string
  use: string
}

export const SCALES: Scale[] = [
  { id: 'minorPentatonic', name: 'Minor pentatonic', degrees: ['1', 'b3', '4', '5', 'b7'], chordSource: 'minor',
    sound: 'Tough, vocal and hard to play wrong.',
    use: 'The first scale for blues and rock solos. Use it over minor chords, or over a major blues for grit.' },
  { id: 'majorPentatonic', name: 'Major pentatonic', degrees: ['1', '2', '3', '5', '6'], chordSource: 'major',
    sound: 'Open, sunny and singable.',
    use: 'Bright rock and power metal leads, and bluesy solos. Use it over major chords.' },
  { id: 'blues', name: 'Blues', degrees: ['1', 'b3', '4', 'b5', '5', 'b7'], chordSource: 'minor',
    sound: 'Minor pentatonic with one extra, tense note: the ♭5.',
    use: 'Pass through the ♭5 on the way to the 4 or the 5. Resting on it sounds unresolved.' },
  { id: 'major', name: 'Major', degrees: ['1', '2', '3', '4', '5', '6', '7'],
    sound: 'Bright, settled and familiar.',
    use: 'The reference for all other theory. Use it over songs in a major key.' },
  { id: 'minor', name: 'Natural minor', degrees: ['1', '2', 'b3', '4', '5', 'b6', 'b7'],
    sound: 'Dark and serious.',
    use: 'Minor-key rock, metal and pop. It is the minor pentatonic plus the 2 and ♭6.' },
  { id: 'dorian', name: 'Dorian', degrees: ['1', '2', 'b3', '4', '5', '6', 'b7'],
    sound: 'Minor, but with a lift from the natural 6.',
    use: 'Melodic and progressive metal, and fusion. Try it over a minor chord that stays put.' },
  { id: 'phrygian', name: 'Phrygian', degrees: ['1', 'b2', 'b3', '4', '5', 'b6', 'b7'],
    sound: 'Dark and Spanish, because the ♭2 sits right above the root.',
    use: 'Metal riffs and flamenco colours. Lean on the ♭2 falling to the root.' },
  { id: 'lydian', name: 'Lydian', degrees: ['1', '2', '3', '#4', '5', '6', '7'],
    sound: 'Major, but floating and dreamy.',
    use: 'Film-score moods, and major 7 chords. The ♯4 is the note that gives it away.' },
  { id: 'mixolydian', name: 'Mixolydian', degrees: ['1', '2', '3', '4', '5', '6', 'b7'],
    sound: 'Major with a bluesy edge.',
    use: 'Dominant 7 chords, classic rock, country and funk.' },
  { id: 'locrian', name: 'Locrian', degrees: ['1', 'b2', 'b3', '4', 'b5', 'b6', 'b7'],
    sound: 'Unstable: even its home chord is diminished.',
    use: 'Tense metal riffs, and half-diminished (m7♭5) chords.' },
  { id: 'harmonicMinor', name: 'Harmonic minor', degrees: ['1', '2', 'b3', '4', '5', 'b6', '7'],
    sound: 'Classical and dramatic, with a wide jump from ♭6 to 7.',
    use: 'Minor keys when the V chord is major or a dominant 7. Common in neoclassical metal.' },
  { id: 'phrygianDominant', name: 'Phrygian dominant', degrees: ['1', 'b2', '3', '4', '5', 'b6', 'b7'],
    sound: 'Exotic and menacing: a major 3 sitting above a ♭2.',
    use: 'Neoclassical metal, over the V chord of a minor key. It is harmonic minor started from its 5, so A harmonic minor over E7 is E Phrygian dominant.' },
  { id: 'melodicMinor', name: 'Melodic minor', degrees: ['1', '2', 'b3', '4', '5', '6', '7'],
    sound: 'A minor third below, a major scale above.',
    use: 'Baroque-style lines climbing to the root, and fusion-flavoured metal.' },
]

/** Scale name inside a sentence or heading; modes are proper names and keep their capital. */
export const inlineName = (scale: Scale) =>
  ['dorian', 'phrygian', 'lydian', 'mixolydian', 'locrian', 'phrygianDominant'].includes(scale.id) ? scale.name : scale.name.toLowerCase()

export const getScale = (id: ScaleId) => SCALES.find((s) => s.id === id)!
export const semitonesOf = (scale: Scale) => scale.degrees.map(degreeSemitones)
export const scaleRoot = (keyPc: number, scale: Scale) => rootName(keyPc, scale.degrees)
export const scaleNotes = (keyPc: number, scale: Scale) =>
  scale.degrees.map((d) => spell(scaleRoot(keyPc, scale), d))

/** Gaps between neighbouring notes, ending back at the octave. */
export function steps(scale: Scale): number[] {
  const s = [...semitonesOf(scale), 12]
  return s.slice(1).map((v, i) => v - s[i])
}
export const stepName = (n: number) => ({ 1: 'H', 2: 'W', 3: 'W+H' })[n] ?? String(n)

/** The degree a pitch has in a scale, or undefined if it is outside it. */
export function degreeOf(pc: number, keyPc: number, scale: Scale): string | undefined {
  const i = semitonesOf(scale).indexOf(mod(pc - keyPc, 12))
  return i < 0 ? undefined : scale.degrees[i]
}
