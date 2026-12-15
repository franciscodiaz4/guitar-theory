import { useCallback, useState } from 'react'
import { DRILLS, drillEvents, drillPart, type Drill } from '../data/drills'
import { writeMidi } from '../midi/midi'
import { useApp } from '../state'
import { scaleRoot, getScale } from '../theory/scales'
import { Choice } from './Choice'
import { KeyScalePicker } from './KeyScalePicker'
import { SoloDetail } from './SoloDetail'

const tags = (d: Drill) => `${d.picking} picking${d.skipping ? ' + skipping' : ''}`
type Filter = 'All' | 'Alternate' | 'Economy' | 'Skipping'

export function Drills() {
  const { settings } = useApp()
  const [id, setId] = useState(DRILLS[0].id)
  const [filter, setFilter] = useState<Filter>('All')
  const scale = getScale(settings.scaleId)
  const { keyPc } = settings
  const list = DRILLS.filter((d) => filter === 'All' || (filter === 'Skipping' ? d.skipping : d.picking === filter))
  const drill = list.find((d) => d.id === id) ?? list[0]
  const part = useCallback((phrase: number) => drillPart(drill, keyPc, scale, phrase), [drill, keyPc, scale])

  const save = (lead: boolean) => {
    const bytes = writeMidi(drill.title, drillEvents(drill, keyPc, scale, lead, lead ? 2 : 4), drill.tempo)
    const url = URL.createObjectURL(new Blob([bytes], { type: 'audio/midi' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `${drill.id}-${scaleRoot(keyPc, scale).replace('#', '-sharp')}-${scale.id}-${lead ? 'with-lead' : 'backing'}.mid`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <>
      <p className="lede">Eight solos on three-notes-per-string shapes. Choose any key and scale: the tab, the band and the MIDI files all change with it.</p>
      <KeyScalePicker labels={false} />
      {scale.degrees.length < 7 && (
        <p className="hint">{scale.name} has only {scale.degrees.length} notes, so three per string means wide stretches and a shape that climbs the neck. Learn these in a seven-note scale first, and stop if your hand hurts.</p>
      )}
      <div className="lick-layout">
        <div>
          <div className="drill-filter">
            <Choice label="Technique" value={filter} onChange={setFilter}
              options={[['All', 'All'], ['Alternate', 'Alternate'], ['Economy', 'Economy'], ['Skipping', 'Skipping']]} />
          </div>
          <ul className="lick-list">
            {list.map((d) => (
              <li key={d.id}>
                <button aria-current={d === drill ? 'true' : undefined} onClick={() => setId(d.id)}>
                  <b>{d.title}</b><small>{d.difficulty} · {tags(d)}</small>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <SoloDetail key={drill.id} title={drill.title} about={drill.about} phrases={drill.phrases} part={part} tempo={drill.tempo}
          feel={drill.feel} keyPc={keyPc} scale={scale} meta={`${drill.difficulty} · ${tags(drill)}`}
          files={<><button className="link inline" onClick={() => save(false)}>band only</button> or <button className="link inline" onClick={() => save(true)}>band with lead guitar</button></>} />
      </div>
    </>
  )
}
