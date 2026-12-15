import { useCallback, useState } from 'react'
import { playNow } from '../audio/engine'
import { chordVoicing } from '../audio/layers'
import { ChordStack } from '../components/ChordStack'
import { Choice } from '../components/Choice'
import { Fretboard } from '../components/Fretboard'
import { noteMarkers } from '../components/markers'
import { Transport } from '../components/Transport'
import { usePlayhead } from '../components/usePlayer'
import { progressionChords, progressionsFor } from '../data/progressions'
import { useApp } from '../state'
import { chordScale, chordsInKey } from '../theory/chords'
import { pretty } from '../theory/notes'
import { getScale, inlineName, scaleRoot } from '../theory/scales'

export function Chords() {
  const { settings, set } = useApp()
  const { keyPc, labels, backing } = settings
  const scale = getScale(settings.scaleId)
  const source = chordScale(scale)
  const [size, setSize] = useState<3 | 4>(3)
  const [index, setIndex] = useState(0)
  const chords = chordsInKey(keyPc, scale, size)
  const chord = chords[index]
  const progressions = progressionsFor(scale.id)
  const current = progressions.find((p) => p.id === backing)
  const barCount = current?.bars.split(' ').length ?? 1
  const pick = useCallback((beat: number) => Math.floor(beat / 4) % barCount, [barCount])
  const bar = usePlayhead(pick, -1)

  return (
    <>
      <div className="title-row">
        <div>
          <h2>Chords from {pretty(scaleRoot(keyPc, source))} {inlineName(source)}</h2>
          <p className="lede">
            {scale === source
              ? 'Start on any scale note, then take every other note. Each start gives one chord.'
              : `${scale.name} has too few notes to stack full chords, so these come from ${inlineName(source)}, which contains ${scale.id === 'blues' ? 'all of it except the ♭5' : 'all of it'}.`}
          </p>
        </div>
        <Choice label="Chord size" value={size} onChange={setSize} options={[[3, 'Triads'], [4, '7th chords']]} />
      </div>
      <div className="chord-row">
        {chords.map((c, i) => (
          <button key={i} className="chord-card" aria-pressed={i === index}
            onClick={() => { setIndex(i); playNow(chordVoicing(c).notes) }}>
            <small>{pretty(c.roman)}</small><b>{pretty(c.symbol)}</b><span>{c.notes.map(pretty).join(' ')}</span>
          </button>
        ))}
      </div>
      <div className="chord-detail">
        <section>
          <h3>{pretty(chord.symbol)}</h3>
          <p className="meta">{chord.quality.name}</p>
          <ChordStack chord={chord} />
        </section>
        <section>
          <Fretboard label={`${chord.symbol} notes on the neck`} to={15}
            markers={noteMarkers(chord.notes, labels === 'notes' ? chord.notes : chord.quality.tones, 15)} />
          <p className="hint">Every place these notes appear. Orange is the chord's root; any nearby group holding all the notes is a playable version of the chord. Degrees here count from the chord's own root.</p>
        </section>
      </div>
      <section>
        <h3>Backing progressions</h3>
        <p>Pick one and press Play, then improvise with {pretty(scaleRoot(keyPc, scale))} {inlineName(scale)}. It stays selected on the Scales and Licks screens.</p>
        <div className="progressions">
          {progressions.map((p) => (
            <button key={p.id} className="progression" aria-pressed={p.id === backing} onClick={() => set({ backing: p.id })}>
              <b>{p.name}</b>
              <span className="bars">
                {progressionChords(p, keyPc, scale).map((c, i) => (
                  <span key={i} className={p.id === backing && i === bar ? 'bar on' : 'bar'}>
                    {pretty(c.symbol)}<small>{pretty(c.roman)}</small>
                  </span>
                ))}
              </span>
              <span className="tip">{p.tip}</span>
            </button>
          ))}
        </div>
      </section>
      <Transport />
    </>
  )
}
