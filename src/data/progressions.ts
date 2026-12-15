import type { Feel } from '../audio/band'
import { makeChord, type Chord } from '../theory/chords'
import { scaleRoot, type Scale, type ScaleId } from '../theory/scales'

export interface Progression {
  id: string
  name: string
  scales: ScaleId[]
  /** One chord per bar, written degree:quality. */
  bars: string
  feel: Feel
  /** True when some chord tones sit outside the scale, as blues does on purpose. */
  outside?: boolean
  tip: string
}

export const PROGRESSIONS: Progression[] = [
  { id: 'gallop', feel: 'gallop', name: 'Heavy metal gallop', scales: ['minor', 'minorPentatonic', 'blues'],
    bars: '1:min 1:min b6:maj b7:maj', tip: 'The classic metal engine. Play long notes over it first, so the gallop does the work.' },
  { id: 'powerAnthem', feel: 'double', name: 'Power metal anthem', scales: ['major', 'majorPentatonic'],
    bars: '4:maj 5:maj 3:min 6:min', tip: 'A favourite in Japanese rock and metal. It never lands on the I, so it keeps flying.' },
  { id: 'fifthsMinor', feel: 'double', name: 'Neoclassical circle', scales: ['harmonicMinor', 'minor'], outside: true,
    bars: '1:min 4:min b7:maj b3:maj b6:maj 2:dim 5:7 1:min', tip: 'Roots move round the circle of fifths, as in Vivaldi. Use natural minor until the V7, then harmonic minor.' },
  { id: 'phrygianDominantVamp', feel: 'gallop', name: 'Phrygian dominant march', scales: ['phrygianDominant'],
    bars: '1:maj 1:maj b2:maj 1:maj', tip: 'Two major chords a half step apart. Target the 3 on the first and the ♭2 on the second.' },
  { id: 'phrygianDominantPull', feel: 'ballad', name: 'Waiting for minor', scales: ['phrygianDominant'],
    bars: '1:7 b7:min 4:min 1:7', tip: 'The IV chord here is the real home key. Hear how the first chord pulls towards it.' },
  { id: 'blues12', feel: 'shuffle', name: '12-bar blues rock', scales: ['blues', 'minorPentatonic', 'mixolydian'], outside: true,
    bars: '1:7 1:7 1:7 1:7 4:7 4:7 1:7 1:7 5:7 4:7 1:7 5:7',
    tip: 'All three chords are dominant 7s. Minor notes rubbing against these major chords are what make it blues.' },
  { id: 'minorBlues', feel: 'shuffle', name: 'Minor blues', scales: ['blues', 'minorPentatonic', 'minor'],
    bars: '1:m7 1:m7 1:m7 1:m7 4:m7 4:m7 1:m7 1:m7 5:m7 4:m7 1:m7 1:m7',
    tip: 'The same 12 bars with minor chords, so the scale fits without friction.' },
  { id: 'minorRock', feel: 'rock', name: 'Minor rock loop', scales: ['minor', 'minorPentatonic', 'blues'],
    bars: '1:min b6:maj b3:maj b7:maj', tip: 'Used in a huge number of rock and pop songs. Try landing on the root of each chord as it changes.' },
  { id: 'pop4', feel: 'ballad', name: 'Major power ballad', scales: ['major', 'majorPentatonic'],
    bars: '1:maj 5:maj 6:min 4:maj', tip: 'Four chords behind countless rock ballads. Aim for the 3 of each chord.' },
  { id: 'dorianVamp', feel: 'rock', name: 'Dorian vamp', scales: ['dorian'],
    bars: '1:m7 4:7', tip: 'The major IV chord contains the natural 6. Play that note when the chord changes.' },
  { id: 'phrygianVamp', feel: 'gallop', name: 'Phrygian vamp', scales: ['phrygian'],
    bars: '1:min 1:min b2:maj 1:min', tip: 'The ♭II chord is the darkest moment. Lean on the ♭2 there, then fall to the root.' },
  { id: 'lydianVamp', feel: 'ballad', name: 'Lydian float', scales: ['lydian'],
    bars: '1:maj7 1:maj7 2:maj 2:maj', tip: 'The major II chord contains the ♯4. Hold that note over it.' },
  { id: 'mixoRock', feel: 'rock', name: 'Classic rock loop', scales: ['mixolydian'],
    bars: '1:maj b7:maj 4:maj 1:maj', tip: 'The ♭VII chord is what separates this from a plain major key.' },
  { id: 'mixoDrone', feel: 'rock', name: 'One-chord dominant groove', scales: ['mixolydian'],
    bars: '1:7 1:7', tip: 'One chord, so you have to make the interest yourself.' },
  { id: 'locrianVamp', feel: 'double', name: 'Half-diminished vamp', scales: ['locrian'],
    bars: '1:m7b5 1:m7b5 b2:maj7 1:m7b5', tip: 'Notice how the home chord never quite feels like home.' },
  { id: 'harmonicMinorLoop', feel: 'ballad', name: 'Dramatic minor', scales: ['harmonicMinor'],
    bars: '1:min 4:min 5:7 1:min', tip: 'Save the raised 7 for the V7 chord, where it is a chord tone.' },
  { id: 'minorTwoFive', feel: 'ballad', name: 'Minor ii-V-i ballad', scales: ['harmonicMinor'],
    bars: '2:m7b5 5:7 1:min 1:min', tip: 'Move away, build tension, come home. The V7 is where the raised 7 belongs.' },
  { id: 'melodicVamp', feel: 'ballad', name: 'Minor-major vamp', scales: ['melodicMinor'],
    bars: '1:mMaj7 1:mMaj7 4:7 4:7', tip: 'Both the natural 6 and natural 7 get their moment: the 7 on the first chord, the 6 on the second.' },
]

export const progressionsFor = (scale: ScaleId) => PROGRESSIONS.filter((p) => p.scales.includes(scale))
export const progressionChords = (p: Progression, keyPc: number, scale: Scale): Chord[] => {
  const root = scaleRoot(keyPc, scale)
  return p.bars.split(' ').map((bar) => makeChord(root, ...(bar.split(':') as [string, string])))
}
