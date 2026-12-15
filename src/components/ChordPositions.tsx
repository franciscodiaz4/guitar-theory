import { useState } from 'react'
import { playNow } from '../audio/engine'
import type { Chord } from '../theory/chords'
import { midiAt } from '../theory/fretboard'
import { mod, pitchClass } from '../theory/notes'
import { voicings } from '../theory/voicings'
import { Choice } from './Choice'
import { Fretboard } from './Fretboard'
import type { Labels } from './markers'

/** One playable shape at a time. Give it a `key` per chord so it starts at the lowest position. */
export function ChordPositions({ chord, labels }: { chord: Chord; labels: Labels }) {
  const [n, setN] = useState(0)
  const all = voicings(chord)
  const { spots, muted, rootString } = all[n]
  const pcs = chord.notes.map(pitchClass)
  const frets = spots.map((s) => s.fret)
  const pressed = frets.filter((f) => f > 0)
  const low = Math.min(...pressed)
  const high = Math.max(...pressed)
  const from = Math.min(...frets) === 0 ? 0 : Math.max(1, low - 2)
  const strum = (i: number, gap = 0) => playNow(all[i].spots.map(midiAt), gap)

  return (
    <div className="positions">
      <Choice label="Position" value={n} onChange={(i) => { setN(i); strum(i) }}
        options={all.map((_, i) => [i, `Position ${i + 1}`] as const)} />
      <Fretboard label={`${chord.symbol}, position ${n + 1}`} from={from} to={Math.max(from + 7, high + 1)} muted={muted}
        markers={spots.map((s) => {
          const i = pcs.indexOf(mod(midiAt(s), 12))
          return { ...s, label: labels === 'notes' ? chord.notes[i] : chord.quality.tones[i], kind: i === 0 ? 'root' : 'tone' }
        })} />
      <p className="hint">
        {low === high ? `Fret ${low}` : `Frets ${low} to ${high}`}, with the root on string {rootString}.
        {muted.length > 0 && ' Do not play the strings marked ×.'}
      </p>
      <div className="buttons">
        <button onClick={() => strum(n)}>Strum</button>
        <button onClick={() => strum(n, 0.35)}>One by one</button>
      </div>
    </div>
  )
}
