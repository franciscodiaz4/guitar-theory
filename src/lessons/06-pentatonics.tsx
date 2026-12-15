import { useState } from 'react'
import { Choice } from '../components/Choice'
import { Fretboard } from '../components/Fretboard'
import { positions } from '../theory/fretboard'
import { midiAt } from '../theory/fretboard'
import { degreeOf, getScale } from '../theory/scales'
import { useApp } from '../state'
import { Demo, TryIt } from './parts'

type View = 'minor' | 'minorPentatonic' | 'blues' | 'major' | 'majorPentatonic'
const TEXT: Record<View, string> = {
  minor: 'Natural minor has seven notes. The faded ones, 2 and ♭6, are the first to clash with a chord.',
  minorPentatonic: 'Take out the 2 and ♭6 and five notes remain. This is the famous box, and nothing in it sounds badly wrong.',
  blues: 'Add the ♭5 between the 4 and 5. It is a passing colour, so keep moving through it.',
  major: 'The major scale. The faded 4 and 7 each sit a half step from a chord note.',
  majorPentatonic: 'Take out the 4 and 7 for an open, heroic sound.',
}

export function Pentatonics() {
  const { set, go } = useApp()
  const [view, setView] = useState<View>('minor')
  const scale = getScale(view)
  const spots = positions(9, scale)[0]
  const faded = view === 'minor' ? ['2', 'b6'] : view === 'major' ? ['4', '7'] : []
  return (
    <>
      <p>"Penta" means five. A pentatonic scale is a seven-note scale without the two notes most likely to clash. That is why it is the safest place to start improvising, and why so many metal solos begin there.</p>
      <Demo>
        <Choice label="Scale" value={view} onChange={setView} options={[
          ['minor', 'Minor'], ['minorPentatonic', 'Minor pentatonic'], ['blues', 'Blues'], ['major', 'Major'], ['majorPentatonic', 'Major pentatonic'],
        ]} />
        <Fretboard label={scale.name} from={2} to={13} markers={spots.map((s) => {
          const label = degreeOf(midiAt(s), 9, scale)!
          return { ...s, label, kind: label === '1' ? 'root' : faded.includes(label) ? 'ghost' : label === 'b5' ? 'passing' : 'tone' }
        })} />
        <p>{TEXT[view]}</p>
      </Demo>
      <p>The relative-key trick works here too. A minor pentatonic and C major pentatonic are the same five notes, so every box you learn counts twice.</p>
      <TryIt>Use only the top three strings of the minor pentatonic box. Play a short phrase, leave a gap the same length, then answer it.</TryIt>
      <p><button className="link" onClick={() => { set({ keyPc: 9, scaleId: 'minorPentatonic' }); go('licks') }}>Open A minor pentatonic licks</button></p>
    </>
  )
}
