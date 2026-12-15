import { QualityDemo } from './QualityDemo'
import { TryIt } from './parts'

export function Sevenths() {
  return (
    <>
      <p>Stack one more third on a triad and you have a <b>seventh chord</b>. The fourth note adds colour, and it tells you where the chord wants to go.</p>
      <p>The naming catches everyone once. Plain "7", as in C7, means a <b>♭7</b>. The chord with the natural 7 is written "maj7".</p>
      <QualityDemo root="C" options={[
        ['maj7', 'Major triad plus the natural 7. Warm and settled.'],
        ['7', 'Major triad plus the ♭7. It pushes to resolve, usually up a fourth: C7 to F. Blues uses it as home instead.'],
        ['m7', 'Minor triad plus the ♭7. Smooth and dark.'],
        ['m7b5', 'Diminished triad plus the ♭7. Often the first chord of a minor ii-V-i.'],
        ['dim7', 'All minor thirds. Every note is the same distance apart, so the shape repeats every three frets. A neoclassical favourite over the V chord.'],
        ['mMaj7', 'Minor triad with a natural 7. Dark and mysterious.'],
      ]} />
      <TryIt>Compare Cmaj7 (x32000) with C7 (x32310). Then play C7 and follow it with F. Hear how C7 leans forward and F lets it rest.</TryIt>
    </>
  )
}
