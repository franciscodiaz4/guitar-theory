import { useCallback, useEffect, useMemo, useState } from 'react'
import { player, type Layer } from '../audio/engine'
import { bandLayer } from '../audio/band'
import { PROGRESSIONS, progressionChords, progressionsFor } from '../data/progressions'
import { getScale } from '../theory/scales'
import { useApp } from '../state'
import { usePlayhead, usePlaying } from './usePlayer'

/** Playback bar. It stops when it leaves the screen; give it a `key` to stop on a new lick. */
export function Transport({ melody, melodyName, fullTempo, band }: {
  melody?: Layer
  melodyName?: string
  fullTempo?: number
  /** A fixed backing band, used in place of the progression menu. */
  band?: Layer
}) {
  const { settings, set } = useApp()
  const { tempo, click, countIn, loop, backing, keyPc, scaleId, distortion } = settings
  const [melodyOn, setMelodyOn] = useState(true)
  const [bandOn, setBandOn] = useState(true)
  const [trainer, setTrainer] = useState(false)
  const playing = usePlaying()

  const backingData = useMemo(() => {
    const p = PROGRESSIONS.find((x) => x.id === backing)
    return p && bandLayer(progressionChords(p, keyPc, getScale(scaleId)).map((c) => [c]), p.feel)
  }, [backing, keyPc, scaleId])
  // The lead keeps its length when silenced, so phrases still end and loop in the same place.
  const heard = useMemo((): Layer | undefined => melody && {
    beats: melody.beats,
    events: melodyOn ? melody.events.map((e) => ({ ...e, voice: distortion ? 'lead' : 'clean' })) : [],
  }, [melody, melodyOn, distortion])
  const under = band ? (bandOn ? band : undefined) : backingData
  const options = useMemo(
    () => ({ melody: heard, backing: under, tempo, click, countIn, loop }),
    [heard, under, tempo, click, countIn, loop],
  )
  useEffect(() => player.update(options), [options])

  // Speed trainer: a little faster each time the phrase comes round, up to full tempo.
  const length = melody?.beats ?? 4
  const round = usePlayhead(useCallback((beat: number) => Math.floor(beat / length), [length]), 0)
  const [lastRound, setLastRound] = useState(0)
  useEffect(() => {
    if (round === lastRound) return
    setLastRound(round)
    if (trainer && loop && fullTempo && round > lastRound && tempo < fullTempo) set({ tempo: Math.min(fullTempo, tempo + 4) })
  }, [round, lastRound, trainer, loop, fullTempo, tempo, set])
  useEffect(() => player.stop, [])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || (e.target as HTMLElement).closest('button, select, input')) return
      e.preventDefault()
      if (player.playing) player.stop()
      else player.start(options)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [options])

  const toggle = (name: string, on: boolean, change: (v: boolean) => void) => (
    <label className="check"><input type="checkbox" checked={on} onChange={(e) => change(e.target.checked)} />{name}</label>
  )

  return (
    <section className="transport" aria-label="Playback">
      <button className="play" onClick={() => (playing ? player.stop() : player.start(options))}>
        {playing ? 'Stop' : 'Play'}
      </button>
      <label className="field tempo">
        <span>Tempo</span>
        <input type="range" min={40} max={240} value={tempo} onChange={(e) => set({ tempo: +e.target.value })} />
        <output>{tempo} bpm</output>
      </label>
      {fullTempo && (
        <div className="speeds">
          {[0.6, 0.8, 1].map((x) => (
            <button key={x} aria-pressed={tempo === Math.round(fullTempo * x)}
              onClick={() => set({ tempo: Math.round(fullTempo * x) })}>{x * 100}%</button>
          ))}
        </div>
      )}
      {!band && <label className="field">
        <span>Backing</span>
        <select value={backing} onChange={(e) => set({ backing: e.target.value })}>
          <option value="">None</option>
          {progressionsFor(scaleId).map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </label>}
      <div className="checks">
        {melodyName && toggle(melodyName, melodyOn, setMelodyOn)}
        {band && toggle('Band', bandOn, setBandOn)}
        {toggle('Click', click, (v) => set({ click: v }))}
        {toggle('Count-in', countIn, (v) => set({ countIn: v }))}
        {melodyName && toggle('Loop', loop, (v) => set({ loop: v }))}
        {melodyName && toggle('Distortion', distortion, (v) => set({ distortion: v }))}
        {fullTempo && loop && toggle('Speed trainer', trainer, (v) => {
          setTrainer(v)
          if (v && tempo >= fullTempo) set({ tempo: Math.round(fullTempo * 0.6) })
        })}
      </div>
    </section>
  )
}
