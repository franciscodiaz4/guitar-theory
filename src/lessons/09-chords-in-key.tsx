import { useCallback, useEffect, useState } from 'react'
import { player, playNow } from '../audio/engine'
import { backingLayer, chordVoicing } from '../audio/layers'
import { usePlayhead, usePlaying } from '../components/usePlayer'
import { chordsInKey } from '../theory/chords'
import { pretty } from '../theory/notes'
import { getScale } from '../theory/scales'
import { Demo, TryIt } from './parts'

const PRESETS: [string, number[]][] = [['I-V-vi-IV', [0, 4, 5, 3]], ['I-IV-V-I', [0, 3, 4, 0]], ['ii-V-I', [1, 4, 0, 0]], ['vi-IV-I-V', [5, 3, 0, 4]]]

export function ChordsInAKey() {
  const chords = chordsInKey(7, getScale('major'), 3)
  const [bars, setBars] = useState<number[]>([0, 4, 5, 3])
  const playing = usePlaying()
  const pick = useCallback((beat: number) => Math.floor(beat / 4) % Math.max(1, bars.length), [bars.length])
  const current = usePlayhead(pick, -1)
  useEffect(() => player.stop, [])
  const change = (next: number[]) => { player.stop(); setBars(next) }
  return (
    <>
      <p>Build a triad on each note of a major scale and you always get the same pattern: major, minor, minor, major, major, minor, diminished. Those seven chords are the key's natural family.</p>
      <p>Roman numerals name them by position. Capitals are major and small letters are minor. Because the numbers do not depend on the key, I-V-vi-IV is the same song in G as in C.</p>
      <Demo>
        <p>The chords of G major. Click them to build a progression of up to eight bars.</p>
        <div className="chord-row">
          {chords.map((c, i) => (
            <button key={i} className="chord-card" disabled={bars.length >= 8 && !playing}
              onClick={() => { playNow(chordVoicing(c).notes); if (bars.length < 8) change([...bars, i]) }}>
              <small>{pretty(c.roman)}</small><b>{pretty(c.symbol)}</b><span>{c.notes.map(pretty).join(' ')}</span>
            </button>
          ))}
        </div>
        <div className="bars" aria-label="Your progression">
          {bars.map((b, i) => <span key={i} className={i === current ? 'bar on' : 'bar'}>{pretty(chords[b].symbol)}<small>{pretty(chords[b].roman)}</small></span>)}
          {!bars.length && <span className="hint">Your progression is empty.</span>}
        </div>
        <div className="buttons">
          <button className="primary" disabled={!bars.length} onClick={() => playing ? player.stop()
            : player.start({ backing: backingLayer(bars.map((b) => chords[b])), tempo: 96, click: false, countIn: false, loop: true })}>
            {playing ? 'Stop' : 'Play'}
          </button>
          <button disabled={!bars.length} onClick={() => change([])}>Clear</button>
          {PRESETS.map(([name, p]) => <button key={name} onClick={() => change(p)}>{name}</button>)}
        </div>
      </Demo>
      <p>Think of three jobs. <b>I</b> is home. <b>IV</b> steps away from it. <b>V</b> builds tension that wants to return home. The minor chords are softer stand-ins that share notes with these.</p>
      <TryIt>Play G, D, Em, C with one bar each. Then move it to the key of C using the numbers I-V-vi-IV. You should land on C, G, Am, F.</TryIt>
    </>
  )
}
