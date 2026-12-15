import { useEffect, useState } from 'react'
import { bandLayer, type Feel } from '../audio/band'
import { player } from '../audio/engine'
import { Choice } from '../components/Choice'
import { Fretboard } from '../components/Fretboard'
import { usePlaying } from '../components/usePlayer'
import { makeChord } from '../theory/chords'
import { Demo, TryIt } from './parts'

const FEELS: [Feel, string, string, number][] = [
  ['rock', 'Rock', 'Steady eighth notes: 1 & 2 & 3 & 4 &. Pick them all downwards.', 120],
  ['gallop', 'Gallop', 'One long and two short on every beat: 1 & a, 2 & a. Pick down, down, up.', 110],
  ['double', 'Double kick', 'Eighths again, with the bass drum under every one. The engine of power metal.', 150],
  ['ballad', 'Half-time', 'The snare falls only on beat 3, so everything feels slower and wider.', 76],
]

export function MetalRhythm() {
  const [n, setN] = useState(0)
  const playing = usePlaying()
  const [feel, , text, tempo] = FEELS[n]
  useEffect(() => player.stop, [])
  const start = (i: number) => {
    const bars = ['1:min', 'b6:maj', 'b7:maj', '1:min'].map((c) => [makeChord('A', ...(c.split(':') as [string, string]))])
    player.start({ backing: bandLayer(bars, FEELS[i][0]), tempo: FEELS[i][3], click: false, countIn: false, loop: true })
  }
  return (
    <>
      <p>A <b>power chord</b> is a root and a 5, often with the octave on top. It has no 3, so it is neither major nor minor. That is why it stays clear through heavy distortion, where full chords turn to mud.</p>
      <p><b>Palm muting</b> means resting the edge of your picking hand on the strings by the bridge. The contrast between open chords and muted low notes is what makes a riff feel heavy.</p>
      <Demo>
        <Choice label="Feel" value={n} onChange={(i) => { setN(i); if (playing) start(i) }} options={FEELS.map((f, i) => [i, f[1]] as const)} />
        <Fretboard label="A power chord" from={2} to={10} markers={[
          { string: 6, fret: 5, label: '1', kind: 'root' }, { string: 5, fret: 7, label: '5' }, { string: 4, fret: 7, label: '1', kind: 'root' },
        ]} />
        <p>{text} The band plays A5, F5, G5, A5 at {tempo} bpm{feel === 'gallop' ? ', a very familiar metal progression' : ''}.</p>
        <button className="primary" onClick={() => playing ? player.stop() : start(n)}>{playing ? 'Stop' : 'Play the band'}</button>
      </Demo>
      <TryIt>Slide the shape above to fret 1 for F5 and fret 3 for G5. Play along with each feel, one chord per bar. Solos sit on top of these rhythms, so feeling them first will fix most timing problems.</TryIt>
    </>
  )
}
