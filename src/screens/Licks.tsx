import { useEffect, useMemo, useState } from 'react'
import { lickLayer } from '../audio/layers'
import { Choice } from '../components/Choice'
import { Fretboard } from '../components/Fretboard'
import { lickMarkers } from '../components/markers'
import { TabKey, TabView } from '../components/TabView'
import { Transport } from '../components/Transport'
import { useActiveTick } from '../components/usePlayer'
import { LICKS } from '../data/licks'
import { useApp } from '../state'
import { spotKey } from '../theory/fretboard'
import { STYLES, type Difficulty, type Lick, type Style } from '../theory/lick'
import { pretty } from '../theory/notes'
import { getScale, inlineName, scaleRoot } from '../theory/scales'
import { transposeLick } from '../theory/transpose'

const LEVELS: Difficulty[] = ['Easy', 'Medium', 'Hard']

export function Licks() {
  const { settings } = useApp()
  const scale = getScale(settings.scaleId)
  const [style, setStyle] = useState<Style | 'Metal' | 'All'>('Metal')
  const [level, setLevel] = useState<Difficulty | 'All'>('All')
  const [id, setId] = useState('')
  const inScale = LICKS.filter((l) => l.scale === scale.id)
  const list = inScale.filter((l) => (style === 'All' || (style === 'Metal' ? l.style !== 'Other styles' : l.style === style)) && (level === 'All' || l.difficulty === level))
  const lick = list.find((l) => l.id === id) ?? list[0]

  return (
    <>
      <div className="title-row">
        <h2>{pretty(scaleRoot(settings.keyPc, scale))} {inlineName(scale)} licks</h2>
        <div className="filters">
          <label className="field"><span>Style</span>
            <select value={style} onChange={(e) => setStyle(e.target.value as Style)}>
              <option value="Metal">All metal</option>
              {STYLES.map((s) => <option key={s} disabled={!inScale.some((l) => l.style === s)}>{s}</option>)}
              <option value="All">Everything</option>
            </select>
          </label>
          <Choice label="Difficulty" value={level} onChange={setLevel}
            options={[['All', 'All'], ...LEVELS.map((l) => [l, l] as const)]} />
        </div>
      </div>
      {lick ? (
        <div className="lick-layout">
          <ul className="lick-list">
            {list.map((l) => (
              <li key={l.id}>
                <button aria-current={l === lick ? 'true' : undefined} onClick={() => setId(l.id)}>
                  <b>{l.title}</b><small>{l.style} · {l.difficulty}</small>
                </button>
              </li>
            ))}
          </ul>
          <LickDetail key={lick.id} lick={lick} />
        </div>
      ) : (
        <div className="empty">
          <p>No licks match these filters for {inlineName(scale)}.</p>
          <button onClick={() => { setStyle('All'); setLevel('All') }}>Show all {inScale.length}</button>
        </div>
      )}
    </>
  )
}

function LickDetail({ lick }: { lick: Lick }) {
  const { settings, set } = useApp()
  const { keyPc, labels } = settings
  const scale = getScale(lick.scale)
  const { notes, ticks } = useMemo(() => transposeLick(lick, keyPc), [lick, keyPc])
  const melody = useMemo(() => lickLayer(notes, ticks, lick.swing), [notes, ticks, lick])
  useEffect(() => set({ tempo: lick.tempo }), [lick, set])

  const activeTick = useActiveTick(notes, ticks, lick.swing)
  const markers = lickMarkers(notes, keyPc, scale, labels)
  const frets = markers.map((m) => m.fret)
  const active = new Set(notes.filter((n) => n.tick === activeTick).map(spotKey))

  return (
    <article className="lick">
      <h3>{lick.title}</h3>
      <p className="meta">{lick.style} · {lick.difficulty} · {lick.tempo} bpm{lick.swing ? ' · swing feel' : ''}</p>
      <TabView notes={notes} ticks={ticks} activeTick={activeTick} />
      <Fretboard label="Lick on the neck" markers={markers} active={active}
        from={Math.max(0, Math.min(...frets) - 3)} to={Math.max(...frets) + 4} />
      <p className="why"><b>Why it works.</b> {lick.why}</p>
      <TabKey notes={notes} />
      <Transport melody={melody} melodyName="Lick" fullTempo={lick.tempo} />
    </article>
  )
}
