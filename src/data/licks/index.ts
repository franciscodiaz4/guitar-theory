import { minorPentatonic } from './minorPentatonic'
import { majorPentatonic } from './majorPentatonic'
import { blues } from './blues'
import { major } from './major'
import { minor } from './minor'
import { dorian } from './dorian'
import { phrygian } from './phrygian'
import { lydian } from './lydian'
import { mixolydian } from './mixolydian'
import { locrian } from './locrian'
import { harmonicMinor } from './harmonicMinor'
import { phrygianDominant } from './phrygianDominant'
import { melodicMinor } from './melodicMinor'

export const LICKS = [
  ...minorPentatonic,
  ...majorPentatonic,
  ...blues,
  ...major,
  ...minor,
  ...dorian,
  ...phrygian,
  ...lydian,
  ...mixolydian,
  ...locrian,
  ...harmonicMinor,
  ...phrygianDominant,
  ...melodicMinor,
]
