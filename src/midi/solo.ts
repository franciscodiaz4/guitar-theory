import { soloEvents, type Solo } from '../data/solos'
import { writeMidi } from './midi'

/** Backing files repeat four times so there is room to practise; full versions play twice. */
export const soloMidi = (solo: Solo, withLead: boolean) =>
  writeMidi(solo.title, soloEvents(solo, withLead, withLead ? 2 : 4), solo.tempo)
