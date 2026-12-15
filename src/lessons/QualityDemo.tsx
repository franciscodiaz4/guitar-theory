import { useState } from 'react'
import { playNow } from '../audio/engine'
import { ChordPositions } from '../components/ChordPositions'
import { ChordStack } from '../components/ChordStack'
import { Choice } from '../components/Choice'
import { getQuality, makeChord } from '../theory/chords'
import { midiAt } from '../theory/fretboard'
import { voicings } from '../theory/voicings'
import { Demo } from './parts'

/** Compares chord types on one root. */
export function QualityDemo({ root, options }: { root: string; options: [id: string, text: string][] }) {
  const [id, setId] = useState(options[0][0])
  const chord = makeChord(root, '1', id)
  return (
    <Demo>
      <Choice label="Chord type" value={id}
        onChange={(v) => { setId(v); playNow(voicings(makeChord(root, '1', v))[0].spots.map(midiAt)) }}
        options={options.map(([q]) => [q, getQuality(q).name] as const)} />
      <p>{options.find(([q]) => q === id)![1]}</p>
      <div className="chord-detail">
        <ChordStack chord={chord} />
        <ChordPositions key={id} chord={chord} labels="degrees" />
      </div>
    </Demo>
  )
}
