import { createContext, useContext } from 'react'
import type { ScaleId } from './theory/scales'

export type Screen = 'solos' | 'scales' | 'licks' | 'chords' | 'learn'
export interface Settings {
  keyPc: number
  scaleId: ScaleId
  labels: 'notes' | 'degrees'
  tempo: number
  click: boolean
  countIn: boolean
  loop: boolean
  distortion: boolean
  /** Progression id, or '' for none. */
  backing: string
}
export const DEFAULTS: Settings = {
  keyPc: 9, scaleId: 'minorPentatonic', labels: 'notes', tempo: 80, click: true, countIn: true, loop: true, distortion: true, backing: '',
}
export interface App {
  settings: Settings
  set: (patch: Partial<Settings>) => void
  go: (screen: Screen) => void
}
export const AppContext = createContext<App>(null!)
export const useApp = () => useContext(AppContext)
