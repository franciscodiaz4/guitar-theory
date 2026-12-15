import { useApp } from '../state'
import { TryIt } from './parts'

export function LearnASolo() {
  const { go } = useApp()
  return (
    <>
      <p>Nobody learns a solo from start to finish. You learn four or five short phrases, then join them.</p>
      <ol className="method">
        <li><b>Listen until you can sing it.</b> If you cannot hum the phrase, your fingers are guessing.</li>
        <li><b>Take one phrase.</b> In the Solos section, pick phrase 1 and turn on Loop.</li>
        <li><b>Play it at 60%.</b> You want no mistakes and relaxed hands. If you tense up, slow down further.</li>
        <li><b>Turn on the speed trainer.</b> It adds 4 bpm each time round. Stop where it falls apart, and go back 10 bpm.</li>
        <li><b>Turn off the lead guitar.</b> Now you are the soloist and the band is behind you.</li>
        <li><b>Join it to the next phrase.</b> Practise the last two notes of one and the first two of the next. Joins are where solos break.</li>
        <li><b>Polish the long notes.</b> Bends in tune and even vibrato impress people more than speed.</li>
      </ol>
      <p>Fifteen focused minutes a day beats two hours on Sunday. Stop if your wrist or forearm hurts: speed comes from relaxed, accurate repetition, never from force.</p>
      <TryIt>Start with Ode to Joy for pure melody, then Iron Skyline for bends and vibrato. When you can play a solo three times in a row without a mistake, move on.</TryIt>
      <p><button className="link" onClick={() => go('solos')}>Open Solos</button></p>
    </>
  )
}
