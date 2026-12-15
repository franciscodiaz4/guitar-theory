import type { Feel } from '../../audio/band'
import type { NoteEvent } from '../../audio/engine'
import { bandLayer } from '../../audio/band'
import { lickLayer } from '../../audio/layers'
import { makeChord, type Chord } from '../../theory/chords'
import { parseTab, type Difficulty } from '../../theory/lick'
import type { ScaleId } from '../../theory/scales'
import { CLASSICS } from './classics'
import { ETUDES } from './etudes'

export interface Phrase { name: string; tip: string; tab: string }
export interface Solo {
  id: string
  title: string
  /** The guitarist whose style an original solo studies, or the composer of a classical piece. */
  by: string
  kind: 'etude' | 'classic'
  difficulty: Difficulty
  key: string
  scale: ScaleId
  tempo: number
  feel: Feel
  about: string
  /** One item per bar, written degree:quality. `+` splits a bar into equal parts. */
  chords: string
  phrases: Phrase[]
}

export const SOLOS: Solo[] = [...CLASSICS, ...ETUDES]

export const soloChords = (s: Solo): Chord[][] =>
  s.chords.split(' ').map((bar) => bar.split('+').map((c) => makeChord(s.key, ...(c.split(':') as [string, string]))))

/** Notes and chords for the whole solo (phrase 0) or one numbered phrase. */
export function soloPart(s: Solo, phrase: number) {
  const tabs = s.phrases.map((p) => p.tab)
  const { notes, ticks } = parseTab(phrase ? tabs[phrase - 1] : tabs.join(' '))
  const before = phrase ? parseTab(tabs.slice(0, phrase - 1).join(' ')).ticks / 192 : 0
  return { notes, ticks, chords: soloChords(s).slice(before, before + ticks / 192) }
}

/** Everything needed for a MIDI file, with or without the lead guitar. */
export function soloEvents(s: Solo, withLead: boolean, times = 1): NoteEvent[] {
  const { notes, ticks, chords } = soloPart(s, 0)
  const lead = lickLayer(notes, ticks).events.map((e): NoteEvent => ({ ...e, voice: 'lead' }))
  const once = [...bandLayer(chords, s.feel).events, ...(withLead ? lead : [])]
  return Array.from({ length: times }, (_, i) => once.map((e) => ({ ...e, beat: e.beat + (i * ticks) / 48 }))).flat()
}
