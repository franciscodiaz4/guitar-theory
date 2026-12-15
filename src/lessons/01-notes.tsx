import { useState } from 'react'
import { Choice } from '../components/Choice'
import { Fretboard } from '../components/Fretboard'
import { noteMarkers } from '../components/markers'
import { Demo, TryIt } from './parts'

const NATURALS = ['C', 'D', 'E', 'F', 'G', 'A', 'B']

export function NotesOnTheNeck() {
  const [note, setNote] = useState('All')
  return (
    <>
      <p>Every fast solo rests on knowing where the notes are. Music uses 12 notes, then starts again. Seven have plain letter names: A B C D E F G. The other five sit between them and use a sharp (♯, one fret higher) or a flat (♭, one fret lower). C♯ and D♭ are the same fret with two names.</p>
      <p>Each fret is one note. Most letters are two frets apart, but <b>B to C</b> and <b>E to F</b> are only one. After 12 frets every string repeats, which is why fret 12 has the double dot.</p>
      <Demo>
        <Choice label="Note to find" value={note} onChange={setNote} options={[['All', 'All letters'], ...NATURALS.map((n) => [n, n] as const)]} />
        <Fretboard label="Letter notes" to={12}
          markers={note === 'All' ? noteMarkers(NATURALS, NATURALS, 12).map((m) => ({ ...m, kind: 'tone' })) : noteMarkers([note], [note], 12)} />
      </Demo>
      <TryIt>Choose one letter. Say its name and play it on all six strings, from thick to thin, without stopping. One letter a day covers them all in a week.</TryIt>
    </>
  )
}
