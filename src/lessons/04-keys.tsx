import { useState } from 'react'
import { playNow } from '../audio/engine'
import { pitchClass, pretty } from '../theory/notes'
import { getScale, scaleNotes } from '../theory/scales'
import { mod } from '../theory/notes'
import { Demo, TryIt } from './parts'

const CIRCLE = ['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'Db', 'Ab', 'Eb', 'Bb', 'F']

export function Keys() {
  const [i, setI] = useState(0)
  const name = CIRCLE[i]
  const notes = scaleNotes(pitchClass(name), getScale('major'))
  const marks = notes.filter((n) => n.length > 1)
  const near = [mod(i - 1, 12), mod(i + 1, 12)]
  const choose = (k: number) => {
    setI(k)
    const root = 52 + mod(pitchClass(CIRCLE[k]) - 52, 12)
    playNow([root, root + 4, root + 7])
  }
  return (
    <>
      <p>A song's <b>key</b> is its home note plus the scale it mostly uses. In the key of G major, G feels like home and most notes come from the G major scale.</p>
      <p>The circle of fifths puts all 12 keys in order. Each step clockwise goes up a fifth and changes just one note. That means neighbours share six of their seven notes, so moving between them sounds smooth.</p>
      <Demo>
        <div className="circle-wrap">
          <svg viewBox="-160 -160 320 320" className="circle" role="group" aria-label="Circle of fifths">
            {CIRCLE.map((k, n) => {
              const a = (n / 12) * 2 * Math.PI - Math.PI / 2
              return (
                <g key={k} role="button" tabIndex={0} aria-label={`${pretty(k)} major`} aria-pressed={n === i}
                  className={n === i ? 'key on' : near.includes(n) ? 'key near' : 'key'}
                  transform={`translate(${Math.cos(a) * 125} ${Math.sin(a) * 125})`}
                  onClick={() => choose(n)}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(n) } }}>
                  <circle r="27" /><text y="6">{pretty(k)}</text>
                </g>
              )
            })}
          </svg>
          <div>
            <h3>{pretty(name)} major</h3>
            <p className="formula">{notes.map(pretty).join(' ')}</p>
            <p>{marks.length
              ? `${marks.length} ${marks[0].includes('#') ? 'sharp' : 'flat'}${marks.length > 1 ? 's' : ''}: ${marks.map(pretty).join(', ')}.`
              : 'No sharps or flats.'}</p>
            <p>Closest keys: {near.map((n) => pretty(CIRCLE[n])).join(' and ')}. Their home chords are also this key's IV and V chords.</p>
          </div>
        </div>
      </Demo>
      <TryIt>Strum G, then the chords either side of it on the circle: C and D. Those three chords are enough to play thousands of songs. Try the same with A.</TryIt>
    </>
  )
}
