import { useEffect, useState } from 'react'
import { bandLayer } from '../audio/band'
import { player } from '../audio/engine'
import { lickLayer } from '../audio/layers'
import { Choice } from '../components/Choice'
import { Fretboard } from '../components/Fretboard'
import { lickMarkers } from '../components/markers'
import { TabView } from '../components/TabView'
import { useActiveTick, usePlaying } from '../components/usePlayer'
import { useApp } from '../state'
import { makeChord } from '../theory/chords'
import { spotKey } from '../theory/fretboard'
import { parseTab } from '../theory/lick'
import { getScale } from '../theory/scales'
import { Demo, TryIt } from './parts'

const TOOLS: [string, string, string][] = [
  ['Raised 7', '2/5:8 2/6:8 1/4:8 1/5:8 1/4:4 1/5~:4', 'Harmonic minor lifts the 7 so it pulls up to the root. The three-fret jump from ♭6 to 7 is the colour you recognise.'],
  ['Pedal point', '1/5:8 2/5:8 1/4:8 2/5:8 1/5:8 2/5:8 1/7:8 2/5:8', 'One note, here the 5, keeps returning under a moving line. One guitar sounds like two players.'],
  ['Arpeggio', '3/5:8t 2/5:8t 1/5:8t 1/8:8t 1/5:8t 2/5:8t 3/5:8t 2/5:8t 1/5:8t 1/8:4', 'The notes of a chord one at a time. Swept with one motion of the pick, it becomes the famous cascading sound.'],
  ['Sequence', '1/8:16 1/7:16 1/5:16 1/4:16 1/7:16 1/5:16 1/4:16 2/6:16 1/5:16 1/4:16 2/6:16 2/5:16 1/5~:4', 'A short pattern repeated from the next scale note down. Most fast runs are built this way, not memorised note by note.'],
]

export function NeoclassicalTools() {
  const { set, go } = useApp()
  const [n, setN] = useState(0)
  const [notes, setNotes] = useState(() => parseTab(TOOLS[0][1]).notes)
  const playing = usePlaying()
  const active = useActiveTick(notes, 192)
  const scale = getScale('harmonicMinor')
  useEffect(() => player.stop, [])
  const choose = (i: number) => { player.stop(); setN(i); setNotes(parseTab(TOOLS[i][1]).notes) }
  const play = () => {
    const layer = lickLayer(notes, 192)
    player.start({
      melody: { ...layer, events: layer.events.map((e) => ({ ...e, voice: 'lead' })) },
      backing: bandLayer([[makeChord('A', '1', 'min')]], 'ballad'), tempo: 66, click: false, countIn: false, loop: true,
    })
  }
  return (
    <>
      <p>Neoclassical metal borrows from Bach, Vivaldi and Paganini and plays it through a loud amplifier. Underneath the speed there are only a few ideas, and each one is learnable slowly.</p>
      <Demo>
        <Choice label="Tool" value={n} onChange={choose} options={TOOLS.map((t, i) => [i, t[0]] as const)} />
        <TabView notes={notes} ticks={192} activeTick={active} />
        <Fretboard label={TOOLS[n][0]} from={2} to={12} markers={lickMarkers(notes, 9, scale, 'degrees')}
          active={new Set(notes.filter((x) => x.tick === active).map(spotKey))} />
        <p>{TOOLS[n][2]}</p>
        <button className="primary" onClick={() => playing ? player.stop() : play()}>{playing ? 'Stop' : 'Play'}</button>
      </Demo>
      <p>The other key sound is <b>Phrygian dominant</b>. It is harmonic minor started from its 5, and it fits the V chord. In A minor, play A harmonic minor over E7 and you are already using it.</p>
      <TryIt>Take the pedal point and move only the melody notes to other notes of the scale. Keep the repeated note the same. You have just written your own neoclassical line.</TryIt>
      <p><button className="link" onClick={() => { set({ keyPc: 9, scaleId: 'harmonicMinor' }); go('licks') }}>Open A harmonic minor licks</button>
        <button className="link" onClick={() => { set({ keyPc: 4, scaleId: 'phrygianDominant' }); go('scales') }}>See E Phrygian dominant</button></p>
    </>
  )
}
