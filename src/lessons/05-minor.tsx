import { useState } from 'react'
import { playNow } from '../audio/engine'
import { Choice } from '../components/Choice'
import { Fretboard } from '../components/Fretboard'
import { noteMarkers } from '../components/markers'
import { pitchClass, pretty } from '../theory/notes'
import { getScale, scaleNotes } from '../theory/scales'
import { Demo, TryIt } from './parts'

const PAIRS = [['C', 'A'], ['G', 'E'], ['D', 'B'], ['F', 'D']] as const

export function MinorScales() {
  const [pair, setPair] = useState(0)
  const [home, setHome] = useState<'major' | 'minor'>('major')
  const root = PAIRS[pair][home === 'major' ? 0 : 1]
  const notes = scaleNotes(pitchClass(root), getScale(home))
  const low = 48 + pitchClass(root) - (pitchClass(root) > 4 ? 12 : 0)
  const offsets = home === 'major' ? [0, 2, 4, 5, 7, 9, 11, 12] : [0, 2, 3, 5, 7, 8, 10, 12]
  return (
    <>
      <p>The natural minor scale lowers three notes of the major scale: the 3, 6 and 7. The <b>♭3</b> does most of the work, because it turns a happy chord into a sad one.</p>
      <p>Every major key also has a <b>relative minor</b> that uses exactly the same notes with a different home. Find it three frets below the major root. C major and A minor are one pair.</p>
      <Demo>
        <Choice label="Relative pair" value={pair} onChange={setPair} options={PAIRS.map(([a, b], i) => [i, `${a} / ${b}m`] as const)} />
        <Choice label="Home note" value={home} onChange={setHome} options={[['major', `Home is ${PAIRS[pair][0]}`], ['minor', `Home is ${PAIRS[pair][1]}`]]} />
        <Fretboard label={`${root} ${home}`} to={15} markers={noteMarkers(notes, notes, 15)} />
        <p>{pretty(root)} {home}: {notes.map(pretty).join(' ')}. Switch home and watch: the dots stay put and only the orange root moves.</p>
        <button onClick={() => playNow(offsets.map((o) => low + o), 0.35)}>Hear it from {pretty(root)}</button>
      </Demo>
      <p>Two variations fix a weakness of natural minor, which lacks a strong pull back home. <b>Harmonic minor</b> raises the 7, so it sits one fret under the root. <b>Melodic minor</b> raises the 6 as well, to smooth out the wide jump.</p>
      <TryIt>Strum Am and play the notes of C major over it, starting and ending on A. Then strum C and play the same notes, ending on C. Same notes, different mood.</TryIt>
    </>
  )
}
