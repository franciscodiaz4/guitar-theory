import { useEffect, useMemo, useState } from 'react'
import { player } from '../audio/engine'
import { backingLayer, runLayer } from '../audio/layers'
import { Choice } from '../components/Choice'
import { Fretboard } from '../components/Fretboard'
import { positions, midiAt } from '../theory/fretboard'
import { usePlaying } from '../components/usePlayer'
import { makeChord } from '../theory/chords'
import { pretty } from '../theory/notes'
import { degreeOf, getScale, type ScaleId } from '../theory/scales'
import { useApp } from '../state'
import { Demo, TryIt } from './parts'

const MODES: [ScaleId, string, string, string, string][] = [
  // scale, short name, chord it suits, signature degree, description
  ['major', 'Ionian', 'maj7', '', 'The major scale itself.'],
  ['dorian', 'Dorian', 'm7', '6', 'Natural minor with a raised 6.'],
  ['phrygian', 'Phrygian', 'm7', 'b2', 'Natural minor with a lowered 2.'],
  ['lydian', 'Lydian', 'maj7', '#4', 'Major with a raised 4.'],
  ['mixolydian', 'Mixolydian', '7', 'b7', 'Major with a lowered 7.'],
  ['minor', 'Aeolian', 'm7', 'b6', 'The natural minor scale itself.'],
  ['locrian', 'Locrian', 'm7b5', 'b5', 'Natural minor with a lowered 2 and 5.'],
]

export function Modes() {
  const { set, go } = useApp()
  const [n, setN] = useState(1)
  const playing = usePlaying()
  const [id, name, quality, signature, text] = MODES[n]
  const scale = getScale(id)
  const spots = useMemo(() => positions(9, scale)[0], [scale])
  useEffect(() => player.stop, [])
  const play = () => player.start({
    melody: runLayer([...spots.slice(0, 8), ...spots.slice(0, 7).reverse()]),
    backing: backingLayer([makeChord('A', '1', quality)]), tempo: 92, click: false, countIn: false, loop: true,
  })
  return (
    <>
      <p>Play the notes of C major but treat D as home, and you get D Dorian. Each of the seven notes can be home, which gives seven <b>modes</b>.</p>
      <p>That explains where modes come from, but it is a slow way to use them. It is quicker to think of each as a major or minor scale with one note changed. That changed note is what you want people to hear.</p>
      <Demo>
        <Choice label="Mode" value={n} onChange={(i) => { player.stop(); setN(i) }} options={MODES.map((m, i) => [i, m[1]] as const)} />
        <p className="big"><b>A {name}</b> {text} {signature && <>Listen for the {pretty(signature)}.</>}</p>
        <Fretboard label={`A ${name}`} from={2} to={13} markers={spots.map((s) => {
          const label = degreeOf(midiAt(s), 9, scale)!
          return { ...s, label, kind: label === '1' ? 'root' : label === signature ? 'passing' : 'tone' }
        })} />
        <div className="buttons">
          <button className="primary" onClick={() => playing ? player.stop() : play()}>{playing ? 'Stop' : `Play over ${pretty(makeChord('A', '1', quality).symbol)}`}</button>
          <button onClick={() => { set({ keyPc: 9, scaleId: id }); go('licks') }}>Licks in this scale</button>
        </div>
      </Demo>
      <h3>Which scale over which chord?</h3>
      <table>
        <thead><tr><th>Chord</th><th>Start with</th><th>Then try</th></tr></thead>
        <tbody>
          <tr><td>Major, maj7</td><td>Major pentatonic</td><td>Major, Lydian</td></tr>
          <tr><td>Dominant 7</td><td>Blues, major pentatonic</td><td>Mixolydian</td></tr>
          <tr><td>Minor, m7</td><td>Minor pentatonic</td><td>Dorian, natural minor</td></tr>
          <tr><td>V7 in a minor key</td><td>The chord's own notes</td><td>Harmonic minor of the home key</td></tr>
          <tr><td>m7♭5</td><td>The chord's own notes</td><td>Locrian</td></tr>
        </tbody>
      </table>
      <p>If most chords belong to one key, a single scale covers them all. Aim for a chord's 3 as it arrives and your solo will follow the song.</p>
      <TryIt>Record yourself strumming Am7 for a minute. Solo with A minor pentatonic, then add F♯ for Dorian. Swap it for F to get natural minor, and decide which you prefer.</TryIt>
    </>
  )
}
