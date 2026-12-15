import { degreeSemitones, parseDegree, spell } from './notes'
import { getScale, scaleRoot, type Scale } from './scales'

export interface Quality {
  id: string
  name: string
  suffix: string
  /** Intervals above the chord root, as degrees. */
  tones: string[]
  romanSuffix: string
  minorCase: boolean
}

const q = (id: string, name: string, suffix: string, tones: string, romanSuffix: string, minorCase: boolean): Quality =>
  ({ id, name, suffix, tones: tones.split(' '), romanSuffix, minorCase })

export const QUALITIES: Quality[] = [
  q('maj', 'major', '', '1 3 5', '', false),
  q('min', 'minor', 'm', '1 b3 5', '', true),
  q('dim', 'diminished', 'dim', '1 b3 b5', '°', true),
  q('aug', 'augmented', 'aug', '1 3 #5', '+', false),
  q('maj7', 'major 7', 'maj7', '1 3 5 7', 'maj7', false),
  q('7', 'dominant 7', '7', '1 3 5 b7', '7', false),
  q('m7', 'minor 7', 'm7', '1 b3 5 b7', '7', true),
  q('m7b5', 'half-diminished', 'm7b5', '1 b3 b5 b7', 'ø7', true),
  q('dim7', 'diminished 7', 'dim7', '1 b3 b5 bb7', '°7', true),
  q('mMaj7', 'minor-major 7', 'm(maj7)', '1 b3 5 7', 'maj7', true),
  q('maj7#5', 'augmented major 7', 'maj7#5', '1 3 #5 7', '+maj7', false),
]
export const getQuality = (id: string) => QUALITIES.find((x) => x.id === id)!

export interface Chord {
  /** Degree of the chord root within the key. */
  degree: string
  quality: Quality
  root: string
  symbol: string
  roman: string
  notes: string[]
}

const NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']

export function makeChord(keyRoot: string, degree: string, qualityId: string): Chord {
  const quality = getQuality(qualityId)
  const root = spell(keyRoot, degree)
  const { number } = parseDegree(degree)
  const numeral = NUMERALS[number - 1]
  return {
    degree, quality, root,
    symbol: root + quality.suffix,
    roman: degree.replace(/\d/g, '') + (quality.minorCase ? numeral.toLowerCase() : numeral) + quality.romanSuffix,
    notes: quality.tones.map((t) => spell(root, t)),
  }
}

export const chordScale = (scale: Scale) => (scale.chordSource ? getScale(scale.chordSource) : scale)

/** Builds a chord on every note by stacking every other scale note. */
export function chordsInKey(keyPc: number, scale: Scale, size: 3 | 4): Chord[] {
  const source = chordScale(scale)
  const root = scaleRoot(keyPc, source)
  const semis = source.degrees.map(degreeSemitones)
  return source.degrees.map((degree, i) => {
    const shape = Array.from({ length: size }, (_, k) => {
      const j = i + k * 2
      return semis[j % 7] + 12 * Math.floor(j / 7) - semis[i]
    }).join()
    const quality = QUALITIES.find((x) => x.tones.map(degreeSemitones).join() === shape)
    if (!quality) throw new Error(`No chord name for ${shape}`)
    return makeChord(root, degree, quality.id)
  })
}
