import type { ScaleId } from './scales'
import type { Spot } from './fretboard'

export type Style = 'Heavy metal' | 'Neoclassical' | 'Shred' | 'Other styles'
export const STYLES: Style[] = ['Heavy metal', 'Neoclassical', 'Shred', 'Other styles']
export type Difficulty = 'Easy' | 'Medium' | 'Hard'

/** 48 ticks per beat divides evenly into sixteenths and triplets. */
export const TICKS = 48
export const BAR = TICKS * 4
export const DURATIONS: Record<string, number> = {
  '1': 192, '2.': 144, '2': 96, '4.': 72, '4': 48, '8.': 36, '8': 24, '8t': 16, '4t': 32, '16': 12, '16t': 8,
}

export interface LickNote extends Spot {
  tick: number
  ticks: number
  /** How the note is reached from the previous one on the same string. */
  link?: 'h' | 'p' | 's'
  bend?: number
  release?: boolean
  vibrato?: boolean
  /** Pick stroke; `sweep` marks one that carries on through from the previous string. */
  pick?: 'down' | 'up'
  sweep?: boolean
  /** Deliberately outside the scale. */
  passing?: boolean
}

export interface Lick {
  id: string
  title: string
  scale: ScaleId
  style: Style
  difficulty: Difficulty
  tempo: number
  swing?: boolean
  why: string
  /** Written with the root on A. */
  tab: string
}

export const LICK_KEY = 9

/**
 * Tab shorthand: string/fret[flags]:duration, for example `3/7b2~:4`.
 * Flags: h hammer-on, p pull-off, s slide, b1/b2 bend by semitones, r release the bend,
 * ~ vibrato, x passing note. `3/7+2/8:8` plays two strings together; `r:4` is a rest; `|` is ignored.
 */
export function parseTab(tab: string): { notes: LickNote[]; ticks: number } {
  const notes: LickNote[] = []
  let tick = 0
  for (const token of tab.split(/\s+/).filter((t) => t && t !== '|')) {
    const [what, length] = token.split(':')
    const ticks = DURATIONS[length]
    if (!ticks) throw new Error(`Bad duration in "${token}"`)
    if (what !== 'r')
      for (const part of what.split('+')) {
        const m = /^([1-6])\/(\d+)([hps])?(?:b([12])(r)?)?(~)?(x)?$/.exec(part)
        if (!m) throw new Error(`Bad note "${token}"`)
        notes.push({
          string: +m[1], fret: +m[2], tick, ticks, link: m[3] as LickNote['link'],
          bend: m[4] ? +m[4] : undefined, release: !!m[5], vibrato: !!m[6], passing: !!m[7],
        })
      }
    tick += ticks
  }
  return { notes, ticks: tick }
}
