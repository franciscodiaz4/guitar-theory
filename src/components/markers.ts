import { findAll, midiAt, spotKey, type Spot } from '../theory/fretboard'
import type { LickNote } from '../theory/lick'
import { mod, pitchClass, simpleName, spell } from '../theory/notes'
import { degreeOf, scaleRoot, semitonesOf, type Scale } from '../theory/scales'
import type { Marker } from './Fretboard'

export type Labels = 'notes' | 'degrees'

export function scaleMarkers(spots: Spot[], keyPc: number, scale: Scale, labels: Labels): Marker[] {
  const root = scaleRoot(keyPc, scale)
  return spots.map((s) => {
    const degree = degreeOf(midiAt(s), keyPc, scale) ?? ''
    return { ...s, label: labels === 'notes' ? spell(root, degree) : degree, kind: degree === '1' ? 'root' : 'tone' }
  })
}

export const wholeNeck = (keyPc: number, scale: Scale) =>
  findAll(semitonesOf(scale).map((n) => mod(n + keyPc, 12)))

/** Marks a set of named notes everywhere; the first is treated as the root. */
export function noteMarkers(names: string[], labels: string[] = names, maxFret?: number): Marker[] {
  const pcs = names.map(pitchClass)
  return findAll(pcs, maxFret).map((s) => {
    const i = pcs.indexOf(mod(midiAt(s), 12))
    return { ...s, label: labels[i], kind: i === 0 ? 'root' : 'tone' }
  })
}

/** One marker per fretboard spot that a lick uses. */
export function lickMarkers(notes: LickNote[], keyPc: number, scale: Scale, labels: Labels): Marker[] {
  const root = scaleRoot(keyPc, scale)
  return [...new Map(notes.map((n): [string, Marker] => {
    const degree = degreeOf(midiAt(n), keyPc, scale)
    const label = !degree ? (labels === 'notes' ? simpleName(midiAt(n)) : '·') : labels === 'notes' ? spell(root, degree) : degree
    return [spotKey(n), { string: n.string, fret: n.fret, label, kind: !degree ? 'passing' : degree === '1' ? 'root' : 'tone' }]
  })).values()]
}
