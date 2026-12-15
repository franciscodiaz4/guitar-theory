import { useCallback, useMemo, useState } from 'react'
import { runLayer, scaleRun } from '../audio/layers'
import { Choice } from '../components/Choice'
import { Fretboard } from '../components/Fretboard'
import { scaleMarkers, wholeNeck } from '../components/markers'
import { Transport } from '../components/Transport'
import { usePlayhead } from '../components/usePlayer'
import { useApp } from '../state'
import { positions, spotKey } from '../theory/fretboard'
import { pretty } from '../theory/notes'
import { getScale, inlineName, scaleNotes, scaleRoot, stepName, steps } from '../theory/scales'

export function Scales() {
  const { settings, go } = useApp()
  const { keyPc, labels } = settings
  const scale = getScale(settings.scaleId)
  const [chosen, setChosen] = useState(0)
  const all = useMemo(() => positions(keyPc, scale), [keyPc, scale])
  // 0 is the whole neck; a smaller scale may have fewer positions than the last one did.
  const pos = chosen > all.length ? 0 : chosen
  const shown = pos ? all[pos - 1] : wholeNeck(keyPc, scale)
  const run = useMemo(() => scaleRun(all[Math.max(0, pos - 1)], keyPc), [all, pos, keyPc])
  const melody = useMemo(() => runLayer(run), [run])
  const pick = useCallback((beat: number) => Math.floor((beat % melody.beats) * 2 + 1e-6), [melody])
  const index = usePlayhead(pick, -1)
  const active = new Set(run[index] ? [spotKey(run[index])] : [])
  const notes = scaleNotes(keyPc, scale)
  const gaps = steps(scale)

  return (
    <>
      <div className="title-row">
        <div>
          <h2>{pretty(scaleRoot(keyPc, scale))} {inlineName(scale)}</h2>
          <p className="lede">{scale.sound}</p>
        </div>
        <Choice label="Position" value={pos} onChange={setChosen}
          options={[[0, 'Whole neck'], ...all.map((_, i) => [i + 1, String(i + 1)] as const)]} />
      </div>
      <Fretboard label="Scale on the neck" markers={scaleMarkers(shown, keyPc, scale, labels)} active={active} />
      <p className="hint">
        {pos
          ? `Position ${pos} starts on the ${pretty(scale.degrees[pos - 1])}. Play runs from its lowest root up, down and home.`
          : 'Click any note to hear it. Pick a position to learn one hand-sized piece at a time; Play uses position 1.'}
      </p>
      <div className="two-col">
        <section>
          <h3>How it is built</h3>
          <div className="steps">
            {[...notes, notes[0]].map((n, i) => (
              <div key={i} className="step">
                <div className={i === 0 || i === notes.length ? 'pill root' : 'pill'}>
                  <b>{pretty(n)}</b><small>{i === notes.length ? '1' : pretty(scale.degrees[i])}</small>
                </div>
                {i < gaps.length && <span className="gap">{stepName(gaps[i])}</span>}
              </div>
            ))}
          </div>
          <p className="hint">H is a half step (1 fret), W a whole step (2 frets) and W+H three frets.</p>
        </section>
        <section>
          <h3>When to use it</h3>
          <p>{scale.use}</p>
          <p>
            <button className="link" onClick={() => go('licks')}>Licks in this scale</button>
            <button className="link" onClick={() => go('chords')}>Chords that go with it</button>
          </p>
        </section>
      </div>
      <Transport melody={melody} melodyName="Scale" />
    </>
  )
}
