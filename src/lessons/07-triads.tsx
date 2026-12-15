import { QualityDemo } from './QualityDemo'
import { TryIt } from './parts'

export function Triads() {
  return (
    <>
      <p>A <b>triad</b> is three notes: a root, a third and a fifth. Take a scale note, skip one, take the next, skip one, take the next. In C major that gives C, E, G: a C chord.</p>
      <p>The gaps between the notes are thirds, either major (4 frets) or minor (3 frets). Stacking two of them in different orders gives four kinds of triad.</p>
      <QualityDemo root="C" options={[
        ['maj', 'Major third, then minor third. Bright and stable.'],
        ['min', 'Minor third, then major third. Only the middle note moved, by one fret.'],
        ['dim', 'Two minor thirds. The fifth has shrunk, so it sounds tense.'],
        ['aug', 'Two major thirds. The fifth has stretched, so it sounds strange and unfinished.'],
      ]} />
      <p>Your open chords are triads with some notes repeated. An open E major uses all six strings but only three different notes: E, G♯ and B.</p>
      <TryIt>Play open E, then lift your first finger to get Em. That finger is on G♯, the 3. Lifting it gives G, the ♭3. Do the same between A and Am, and find which finger holds the 3.</TryIt>
    </>
  )
}
