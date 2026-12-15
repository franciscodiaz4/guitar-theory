import { useCallback, useState } from 'react'
import { Choice } from '../components/Choice'
import { Drills } from '../components/Drills'
import { MidiPlayer } from '../components/MidiPlayer'
import { SoloDetail } from '../components/SoloDetail'
import { SONGS } from '../data/songs'
import { SOLOS, soloPart, type Solo } from '../data/solos'
import { pitchClass } from '../theory/notes'
import { getScale } from '../theory/scales'

type Tab = 'solos' | 'drills' | 'songs' | 'midi'

export function Solos() {
  const [tab, setTab] = useState<Tab>('solos')
  const [id, setId] = useState(SOLOS[0].id)
  const solo = SOLOS.find((s) => s.id === id)!
  const groups = [['Classical melodies', 'classic'], ['In the style of', 'etude']] as const

  return (
    <>
      <div className="title-row">
        <h2>Learn to solo</h2>
        <Choice label="View" value={tab} onChange={setTab}
          options={[['solos', 'Practice solos'], ['drills', '3 notes per string'], ['songs', 'Songs to aim for'], ['midi', 'Your MIDI files']]} />
      </div>
      {tab === 'solos' && (
        <div className="lick-layout">
          <div>
            {groups.map(([name, kind]) => (
              <section key={kind} className="solo-group">
                <h3>{name}</h3>
                <ul className="lick-list">
                  {SOLOS.filter((s) => s.kind === kind).map((s) => (
                    <li key={s.id}>
                      <button aria-current={s === solo ? 'true' : undefined} onClick={() => setId(s.id)}>
                        <b>{kind === 'etude' ? s.by : s.title}</b>
                        <small>{kind === 'etude' ? s.title : s.by} · {s.difficulty}</small>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <PracticeSolo key={solo.id} solo={solo} />
        </div>
      )}
      {tab === 'drills' && <Drills />}
      {tab === 'songs' && (
        <>
          <p className="lede">Real songs to work towards, roughly from most to least approachable. Their tabs are copyrighted, so they are not included here: use an official tab book or licensed site. If you have a MIDI backing track, load it under Your MIDI files.</p>
          <ul className="songs">
            {SONGS.map((s) => (
              <li key={s.player}>
                <div><b>{s.song}</b><small>{s.player}{s.band === 'Solo' ? '' : `, ${s.band}`}</small></div>
                <p>{s.note}</p>
                <button onClick={() => { setId(s.study); setTab('solos') }}>Prepare with {SOLOS.find((x) => x.id === s.study)!.title}</button>
              </li>
            ))}
          </ul>
        </>
      )}
      {tab === 'midi' && <MidiPlayer />}
    </>
  )
}

function PracticeSolo({ solo }: { solo: Solo }) {
  const part = useCallback((phrase: number) => soloPart(solo, phrase), [solo])
  return (
    <SoloDetail title={solo.title} about={solo.about} phrases={solo.phrases} part={part} tempo={solo.tempo} feel={solo.feel}
      keyPc={pitchClass(solo.key)} scale={getScale(solo.scale)}
      meta={`${solo.kind === 'etude' ? `Original study in the style of ${solo.by}` : `${solo.by}, simplified metal arrangement`} · ${solo.difficulty}`}
      files={<><a href={`${import.meta.env.BASE_URL}midi/${solo.id}-backing.mid`} download>band only</a> or <a href={`${import.meta.env.BASE_URL}midi/${solo.id}-with-lead.mid`} download>band with lead guitar</a></>} />
  )
}
