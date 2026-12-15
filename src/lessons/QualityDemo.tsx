import { useState } from 'react'
import { playNow } from '../audio/engine'
import { chordVoicing } from '../audio/layers'
import { ChordStack } from '../components/ChordStack'
import { Choice } from '../components/Choice'
import { Fretboard } from '../components/Fretboard'
import { noteMarkers } from '../components/markers'
import { getQuality, makeChord } from '../theory/chords'
import { Demo } from './parts'

/** Compares chord types on one root. */
export function QualityDemo({ root, options }: { root: string; options: [id: string, text: string][] }) {
  const [id, setId] = useState(options[0][0])
  const chord = makeChord(root, '1', id)
  const notes = chordVoicing(chord).notes
  return (
    <Demo>
      <Choice label="Chord type" value={id} onChange={(v) => { setId(v); playNow(chordVoicing(makeChord(root, '1', v)).notes) }}
        options={options.map(([q]) => [q, getQuality(q).name] as const)} />
      <div className="chord-detail">
        <div>
          <ChordStack chord={chord} />
          <div className="buttons"><button onClick={() => playNow(notes)}>Strum</button><button onClick={() => playNow(notes, 0.4)}>One by one</button></div>
        </div>
        <div>
          <Fretboard label={chord.symbol} to={12} markers={noteMarkers(chord.notes, chord.quality.tones, 12)} />
          <p>{options.find(([q]) => q === id)![1]}</p>
        </div>
      </div>
    </Demo>
  )
}
