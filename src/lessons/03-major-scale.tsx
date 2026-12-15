import { useState } from 'react'
import { playNow } from '../audio/engine'
import { Fretboard } from '../components/Fretboard'
import { simpleName } from '../theory/notes'
import { Demo, TryIt } from './parts'

const TARGET = [2, 2, 1, 2, 2, 2, 1]

export function MajorScale() {
  const [steps, setSteps] = useState<number[]>([])
  const wrong = steps.findIndex((s, i) => s !== TARGET[i])
  const frets = steps.reduce((f, s) => [...f, f[f.length - 1] + s], [3])
  const done = steps.length === 7 && wrong < 0
  const add = (s: number) => {
    setSteps([...steps, s])
    playNow([40 + frets[frets.length - 1] + s])
  }
  return (
    <>
      <p>The major scale is one recipe of steps, and the rest of theory is measured against it:</p>
      <p className="formula">Whole, whole, half, whole, whole, whole, half</p>
      <p>Start on any note, follow the recipe, and you get that note's major scale. Number the results 1 to 7. Those numbers are <b>scale degrees</b>. A flat before a number, as in ♭3, means one fret lower than the major scale's version.</p>
      <Demo>
        <p>Build G major along one string. You start on G, fret 3 of the low E string.</p>
        <Fretboard label="Your scale on one string" from={1} to={17}
          markers={frets.map((fret, i) => ({
            string: 6, fret, label: simpleName(40 + fret),
            kind: wrong >= 0 && i > wrong ? 'passing' : i === 0 || (done && i === 7) ? 'root' : 'tone',
          }))} />
        <div className="buttons">
          <button disabled={steps.length === 7 || wrong >= 0} onClick={() => add(2)}>Whole step</button>
          <button disabled={steps.length === 7 || wrong >= 0} onClick={() => add(1)}>Half step</button>
          <button disabled={!steps.length} onClick={() => setSteps(steps.slice(0, -1))}>Undo</button>
          <button onClick={() => playNow(frets.map((f) => 40 + f), 0.35)}>Play it</button>
        </div>
        <p role="status">
          {done ? 'That is G major: G A B C D E F♯ G.'
            : wrong >= 0 ? `Step ${wrong + 1} should be a ${TARGET[wrong] === 2 ? 'whole' : 'half'} step. Undo it and try again.`
            : `Step ${steps.length + 1} of 7.`}
        </p>
      </Demo>
      <TryIt>Play the recipe along one string from the open A string: frets 0, 2, 4, 5, 7, 9, 11, 12. Sing "do re mi" as you go. Your ear already knows this scale.</TryIt>
    </>
  )
}
