import type { ComponentType } from 'react'
import { NotesOnTheNeck } from './01-notes'
import { Intervals } from './02-intervals'
import { MajorScale } from './03-major-scale'
import { Keys } from './04-keys'
import { MinorScales } from './05-minor'
import { Pentatonics } from './06-pentatonics'
import { Triads } from './07-triads'
import { Sevenths } from './08-sevenths'
import { ChordsInAKey } from './09-chords-in-key'
import { Modes } from './10-modes'
import { MetalRhythm } from './11-metal-rhythm'
import { NeoclassicalTools } from './12-neoclassical'
import { LearnASolo } from './13-learn-a-solo'

export const LESSONS: { title: string; Body: ComponentType }[] = [
  { title: 'Notes on the neck', Body: NotesOnTheNeck },
  { title: 'Steps and intervals', Body: Intervals },
  { title: 'Building the major scale', Body: MajorScale },
  { title: 'Keys and the circle of fifths', Body: Keys },
  { title: 'Minor scales and relative keys', Body: MinorScales },
  { title: 'Pentatonics and blues', Body: Pentatonics },
  { title: 'Building triads', Body: Triads },
  { title: 'Seventh chords', Body: Sevenths },
  { title: 'Chords in a key', Body: ChordsInAKey },
  { title: 'Modes, and scales over chords', Body: Modes },
  { title: 'Power chords and metal rhythm', Body: MetalRhythm },
  { title: 'Neoclassical tools', Body: NeoclassicalTools },
  { title: 'How to learn a solo', Body: LearnASolo },
]
