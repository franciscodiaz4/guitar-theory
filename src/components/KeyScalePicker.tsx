import { SCALES, getScale, scaleRoot, type ScaleId } from '../theory/scales'
import { pretty } from '../theory/notes'
import { useApp } from '../state'
import { Choice } from './Choice'

export function KeyScalePicker({ labels = true }: { labels?: boolean }) {
  const { settings, set } = useApp()
  const scale = getScale(settings.scaleId)
  return (
    <div className="picker">
      <Choice label="Key" value={settings.keyPc} onChange={(keyPc) => set({ keyPc })}
        options={Array.from({ length: 12 }, (_, pc) => [pc, pretty(scaleRoot(pc, scale))] as const)} />
      <label className="field">
        <span>Scale</span>
        <select value={settings.scaleId} onChange={(e) => set({ scaleId: e.target.value as ScaleId })}>
          {SCALES.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </label>
      {labels && <Choice label="Labels on the neck" value={settings.labels} onChange={(labels) => set({ labels })}
        options={[['notes', 'Notes'], ['degrees', 'Degrees']]} />}
    </div>
  )
}
