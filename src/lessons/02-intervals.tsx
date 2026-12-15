import { useState } from 'react'
import { playNow } from '../audio/engine'
import { Fretboard } from '../components/Fretboard'
import { midiAt, type Spot } from '../theory/fretboard'
import { Demo, TryIt } from './parts'

const INTERVALS: [string, string, string][] = [
  ['1', 'Unison', 'The same note.'],
  ['b2', 'Minor second', 'One half step. Tense and close.'],
  ['2', 'Major second', 'One whole step. The usual gap between scale notes.'],
  ['b3', 'Minor third', 'The note that makes a chord minor.'],
  ['3', 'Major third', 'The note that makes a chord major.'],
  ['4', 'Perfect fourth', 'The distance between most neighbouring guitar strings.'],
  ['b5', 'Tritone', 'Restless. The blue note in the blues scale.'],
  ['5', 'Perfect fifth', 'Strong and hollow. A power chord is a root and a fifth.'],
  ['b6', 'Minor sixth', 'Dark and yearning.'],
  ['6', 'Major sixth', 'Sweet and open.'],
  ['b7', 'Minor seventh', 'Bluesy. It wants to keep moving.'],
  ['7', 'Major seventh', 'One fret below the octave, and pulling up to it.'],
  ['8', 'Octave', 'The same note name, higher.'],
]

export function Intervals() {
  const [n, setN] = useState(4)
  const root: Spot = { string: 6, fret: 5 }
  // Use the nearest comfortable string for the size of the jump.
  const string = n < 4 ? 6 : n < 9 ? 5 : 4
  const top: Spot = { string, fret: 5 + n - (6 - string) * 5 }
  const [degree, name, text] = INTERVALS[n]
  const play = (gap: number) => playNow([midiAt(root), midiAt(top)], gap)
  return (
    <>
      <p>A <b>half step</b> is one fret. A <b>whole step</b> is two. An <b>interval</b> is the distance between any two notes, and every one has its own character.</p>
      <p>Intervals matter more than note names. Scales, chords and licks are all patterns of intervals, so a shape that works in one key works in all of them.</p>
      <Demo>
        <label className="field wide"><span>Distance: {n} {n === 1 ? 'fret' : 'frets'}</span>
          <input type="range" min={0} max={12} value={n} onChange={(e) => setN(+e.target.value)} />
        </label>
        <p className="big"><b>{name}</b> {text}</p>
        <Fretboard label={name} from={1} to={12}
          markers={[...(n ? [{ ...top, label: degree === '8' ? '1' : degree }] : []), { ...root, label: '1', kind: 'root' as const }]} />
        <div className="buttons"><button onClick={() => play(0.55)}>One after the other</button><button onClick={() => play(0)}>Together</button></div>
      </Demo>
      <TryIt>From any fret on the low E string, find the 5 one string over and two frets up. Then find the octave two strings over and two frets up. Move both shapes around the neck.</TryIt>
    </>
  )
}
