import { useMemo, useState } from 'react'
import type { Layer } from '../audio/engine'
import { readMidi, type MidiSong } from '../midi/midi'
import { useApp } from '../state'
import { Transport } from './Transport'

/** Plays a MIDI file from the user's computer. The file never leaves the browser. */
export function MidiPlayer() {
  const { set } = useApp()
  const [song, setSong] = useState<MidiSong & { file: string }>()
  const [error, setError] = useState('')
  const [muted, setMuted] = useState<Set<number>>(new Set())
  const [range, setRange] = useState<[number, number]>([1, 1])
  const bars = song ? song.beats / 4 : 1
  const [from, to] = range

  const load = async (file?: File) => {
    if (!file) return
    try {
      const next = readMidi(await file.arrayBuffer())
      setSong({ ...next, file: file.name })
      setMuted(new Set())
      setRange([1, next.beats / 4])
      setError('')
      set({ tempo: Math.max(40, Math.min(240, next.tempo)) })
    } catch (e) {
      setSong(undefined)
      setError(e instanceof RangeError ? 'This MIDI file is damaged or incomplete.' : (e as Error).message)
    }
  }
  const layer = useMemo((): Layer | undefined => {
    if (!song) return
    const start = (from - 1) * 4
    const end = to * 4
    return {
      beats: end - start,
      events: song.tracks.filter((_, i) => !muted.has(i)).flatMap((t) => t.events)
        .filter((e) => e.beat >= start - 1e-6 && e.beat < end - 1e-6)
        .map((e) => ({ ...e, beat: Math.max(0, e.beat - start) })),
    }
  }, [song, muted, from, to])
  const bar = (v: string) => Math.max(1, Math.min(bars, Math.round(+v) || 1))

  return (
    <>
      <p className="lede">Load a backing track of any song you are learning. Switch off its lead guitar, loop the hard bars and slow it down. The file stays on your computer.</p>
      <label className="drop" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); void load(e.dataTransfer.files[0]) }}>
        <input type="file" accept=".mid,.midi,audio/midi" onChange={(e) => void load(e.target.files?.[0])} />
        <span>or drop a .mid file here</span>
      </label>
      {error && <p role="alert" className="error">{error}</p>}
      {song && layer && (
        <>
          <h3>Instruments</h3>
          <div className="checks">
            {song.tracks.map((t, i) => (
              <label key={i} className="check">
                <input type="checkbox" checked={!muted.has(i)} onChange={() => setMuted((m) => {
                  const next = new Set(m)
                  if (!next.delete(i)) next.add(i)
                  return next
                })} />{t.name}
              </label>
            ))}
          </div>
          <div className="filters">
            <label className="field"><span>From bar</span>
              <input type="number" min={1} max={bars} value={from} onChange={(e) => { const v = bar(e.target.value); setRange([v, Math.max(v, to)]) }} /></label>
            <label className="field"><span>to bar</span>
              <input type="number" min={1} max={bars} value={to} onChange={(e) => { const v = bar(e.target.value); setRange([Math.min(v, from), v]) }} /></label>
            <span className="hint">of {bars}, counting four beats to a bar</span>
          </div>
          {song.tempoChanges && <p className="hint">This file changes tempo, so the click may drift away from it. Turn Click off if it does.</p>}
          <Transport key={song.file} band={layer} fullTempo={Math.max(40, Math.min(240, song.tempo))} />
        </>
      )}
    </>
  )
}
