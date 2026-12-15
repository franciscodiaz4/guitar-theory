import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { bandLayer, type Feel } from '../audio/band'
import { lickLayer } from '../audio/layers'
import { useApp } from '../state'
import type { Chord } from '../theory/chords'
import { spotKey } from '../theory/fretboard'
import type { LickNote } from '../theory/lick'
import { pretty } from '../theory/notes'
import { inlineName, scaleRoot, type Scale } from '../theory/scales'
import { Choice } from './Choice'
import { Fretboard } from './Fretboard'
import { lickMarkers } from './markers'
import { TabKey, TabView } from './TabView'
import { Transport } from './Transport'
import { useActiveTick, usePlayhead } from './usePlayer'

const barAt = (beat: number) => Math.floor(beat / 4)

interface Props {
  title: string
  meta: string
  about: string
  phrases: { name: string; tip: string }[]
  /** Notes and chords for one phrase, or the whole solo for 0. Must be a stable function. */
  part: (phrase: number) => { notes: LickNote[]; ticks: number; chords: Chord[][] }
  tempo: number
  feel: Feel
  keyPc: number
  scale: Scale
  files: ReactNode
}

export function SoloDetail({ title, meta, about, phrases, part, tempo, feel, keyPc, scale, files }: Props) {
  const { settings, set, go } = useApp()
  const [phrase, setPhrase] = useState(1)
  const { notes, ticks, chords } = useMemo(() => part(phrase), [part, phrase])
  const melody = useMemo(() => lickLayer(notes, ticks), [notes, ticks])
  const band = useMemo(() => bandLayer(chords, feel), [chords, feel])
  // Begin at a learning speed, not at full tempo.
  useEffect(() => set({ tempo: Math.round(tempo * 0.6) }), [tempo, set])

  const activeTick = useActiveTick(notes, ticks)
  const bar = usePlayhead(barAt, -1)
  const markers = lickMarkers(notes, keyPc, scale, settings.labels)
  const frets = markers.map((m) => m.fret)
  const active = new Set(notes.filter((n) => n.tick === activeTick).map(spotKey))
  const step = phrase ? phrases[phrase - 1] : undefined
  const use = (screen: 'licks' | 'scales') => { set({ keyPc, scaleId: scale.id }); go(screen) }

  return (
    <article className="lick">
      <h3>{title}</h3>
      <p className="meta">{meta} · {pretty(scaleRoot(keyPc, scale))} {inlineName(scale)} · {tempo} bpm</p>
      <p className="why">{about}</p>
      <div className="title-row">
        <Choice label="Phrase" value={phrase} onChange={setPhrase}
          options={[...phrases.map((_, i) => [i + 1, `Phrase ${i + 1}`] as const), [0, 'Whole solo']]} />
        <Choice label="Labels on the neck" value={settings.labels} onChange={(labels) => set({ labels })}
          options={[['notes', 'Notes'], ['degrees', 'Degrees']]} />
      </div>
      <p className="why">
        {step ? <><b>{step.name}.</b> {step.tip}</> : <><b>All together.</b> Turn off Lead guitar when you are ready to play it alone with the band.</>}
      </p>
      <div className="bars" aria-label="Chords">
        {chords.map((c, i) => (
          <span key={i} className={bar >= 0 && i === bar % chords.length ? 'bar on' : 'bar'}>{c.map((x) => pretty(x.symbol)).join('  ')}</span>
        ))}
      </div>
      <TabView notes={notes} ticks={ticks} activeTick={activeTick} />
      <Fretboard label="Solo on the neck" markers={markers} active={active}
        from={Math.max(0, Math.min(...frets) - 3)} to={Math.min(21, Math.max(...frets) + 3)} />
      <TabKey notes={notes} />
      <p className="why"><b>Backing track files: </b>{files} (.mid)</p>
      <p>
        <button className="link" onClick={() => use('licks')}>Licks in this scale</button>
        <button className="link" onClick={() => use('scales')}>See the scale</button>
      </p>
      <Transport melody={melody} melodyName="Lead guitar" fullTempo={tempo} band={band} />
    </article>
  )
}
