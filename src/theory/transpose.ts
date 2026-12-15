import { LICK_KEY, parseTab, type Lick, type LickNote } from './lick'

export const LICK_MAX_FRET = 17

/** Slides the whole shape along the neck, staying as close as possible to where it was written. */
export function transposeLick(lick: Lick, keyPc: number): { notes: LickNote[]; ticks: number } {
  const { notes, ticks } = parseTab(lick.tab)
  const frets = notes.map((n) => n.fret)
  const min = Math.min(...frets)
  const max = Math.max(...frets)
  const shifts = [-24, -12, 0, 12]
    .map((o) => keyPc - LICK_KEY + o)
    .filter((s) => min + s >= 1 && max + s <= LICK_MAX_FRET)
    .sort((a, b) => Math.abs(a) - Math.abs(b))
  if (!shifts.length) throw new Error(`"${lick.title}" does not fit the neck in this key`)
  return { notes: notes.map((n) => ({ ...n, fret: n.fret + shifts[0] })), ticks }
}
