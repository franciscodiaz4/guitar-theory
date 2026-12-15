import type { Chord } from '../theory/chords'
import { degreeSemitones, pretty } from '../theory/notes'

/** Shows a chord as notes piled in thirds, with the size of each gap. */
export function ChordStack({ chord }: { chord: Chord }) {
  const semis = chord.quality.tones.map(degreeSemitones)
  return (
    <ol className="stack" aria-label={`${pretty(chord.symbol)}, from the root up`}>
      {chord.notes.map((n, i) => (
        <li key={i}>
          {i > 0 && <span className="third">{semis[i] - semis[i - 1] === 4 ? 'major third, 4 frets' : 'minor third, 3 frets'}</span>}
          <span className={i ? 'pill' : 'pill root'}><b>{pretty(n)}</b><small>{pretty(chord.quality.tones[i])}</small></span>
        </li>
      ))}
    </ol>
  )
}
